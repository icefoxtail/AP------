/* 22_순천고_1학기_중간_고2_수학I_유사 */
window.examTitle = "22_순천고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "22_순천고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "22_순천고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/22_순천고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-20",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.3,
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
    "content": "$(2^{-\\frac{5}{4}})^2 \\times \\sqrt{2} \\div 2^{\\frac{1}{4}}$의 값은? [3.3점]",
    "choices": [
      "$2^{-\\frac{11}{4}}$",
      "$2^{-\\frac{9}{4}}$",
      "$2^{-\\frac{7}{4}}$",
      "$2^{-\\frac{3}{4}}$",
      "$2^{\\frac{1}{4}}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n(2^{-\\frac{5}{4}})^2 \\times \\sqrt{2} \\div 2^{\\frac{1}{4}}\n&= 2^{-\\frac{5}{2}} \\times 2^{\\frac{1}{2}} \\div 2^{\\frac{1}{4}} \\\\\n&= 2^{-\\frac{5}{2} + \\frac{1}{2} - \\frac{1}{4}} \\\\\n&= 2^{-2 - \\frac{1}{4}} = 2^{-\\frac{9}{4}}\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수법칙을 직접 적용해 밑이 같은 거듭제곱을 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "모든 항을 밑 $2$의 유리수 지수로 고쳐 지수법칙으로 지수를 덧셈·뺄셈한다.",
    "decisiveStep": "$2^{-\\frac{5}{2}+\\frac{1}{2}-\\frac{1}{4}}=2^{-\\frac{9}{4}}$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "H2-M1-RPM-005(FAMILY_ACTIVE): 유리수 지수로 통일해 지수법칙으로 식의 값을 계산하는 문항"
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
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.7,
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
    "content": "$\\log_3 \\sqrt{5} + 3\\log_3 \\frac{1}{3} - \\log_3 \\sqrt{15}$의 값은? [3.7점]",
    "choices": [
      "$-5$",
      "$-\\frac{9}{2}$",
      "$-4$",
      "$-\\frac{7}{2}$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned}\n\\log_3 \\sqrt{5} + 3\\log_3 \\frac{1}{3} - \\log_3 \\sqrt{15}\n&= \\frac{1}{2}\\log_3 5 + 3(-1) - \\frac{1}{2}\\log_3 15 \\\\\n&= \\frac{1}{2}\\log_3 \\frac{5}{15} - 3 \\\\\n&= \\frac{1}{2}\\log_3 \\frac{1}{3} - 3 \\\\\n&= -\\frac{1}{2} - 3 = -\\frac{7}{2}\n\\end{aligned}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 거듭제곱과 뺄셈 성질을 적용해 값을 구하는 기초 연산 문항이다.",
    "level": "하",
    "primaryMethod": "무리수 진수 로그항을 $\\frac{1}{2}\\log_3\\frac{5}{15}=-\\frac{1}{2}$로 묶고 상수항 $3\\log_3\\frac{1}{3}=-3$과 합산한다.",
    "decisiveStep": "$\\frac{1}{2}\\log_3\\frac{1}{3}-3 = -\\frac{1}{2}-3 = -\\frac{7}{2}$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "H2-M1-RPM-009(DIRECT_ACTIVE): 로그의 거듭제곱과 합·차 성질을 적용해 값을 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "지수"
      ],
      "coreConcepts": [
        "로그",
        "지수법칙"
      ],
      "skill": [
        "대입",
        "지수법칙"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": ""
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "세 수 $\\sqrt[3]{\\sqrt{130}}$, $\\sqrt[3]{11}$, $\\sqrt{5}$의 대소 관계를 바르게 나타낸 것은? [3.4점]",
    "choices": [
      "$\\sqrt[3]{11} < \\sqrt{5} < \\sqrt[3]{\\sqrt{130}}$",
      "$\\sqrt{5} < \\sqrt[3]{11} < \\sqrt[3]{\\sqrt{130}}$",
      "$\\sqrt{5} < \\sqrt[3]{\\sqrt{130}} < \\sqrt[3]{11}$",
      "$\\sqrt[3]{\\sqrt{130}} < \\sqrt{5} < \\sqrt[3]{11}$",
      "$\\sqrt[3]{\\sqrt{130}} < \\sqrt[3]{11} < \\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "세 수를 모두 $6$제곱근 형태로 통일하면\n$$\\begin{aligned}\n\\sqrt[3]{\\sqrt{130}} &= 130^{\\frac{1}{6}} \\\\\n\\sqrt[3]{11} &= (11^2)^{\\frac{1}{6}} = 121^{\\frac{1}{6}} \\\\\n\\sqrt{5} &= (5^3)^{\\frac{1}{6}} = 125^{\\frac{1}{6}}\n\\end{aligned}$$\n$121 < 125 < 130$이므로 $\\sqrt[3]{11} < \\sqrt{5} < \\sqrt[3]{\\sqrt{130}}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 거듭제곱근의 차수를 최소공배수 $6$으로 맞추어 대소를 비교하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "세 거듭제곱근의 지수를 분모 $6$으로 통일해 $121^{\\frac{1}{6}}, 125^{\\frac{1}{6}}, 130^{\\frac{1}{6}}$의 밑을 비교한다.",
    "decisiveStep": "$121 < 125 < 130$이므로 $\\sqrt[3]{11} < \\sqrt{5} < \\sqrt[3]{\\sqrt{130}}$이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-003(RPM_ONLY): 유리수 지수로 거듭제곱근의 대소를 비교하는 문항으로 활성 PT/TPL 미매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "거듭제곱근"
      ],
      "coreConcepts": [
        "거듭제곱근",
        "대소비교"
      ],
      "skill": [
        "대소비교",
        "지수법칙"
      ],
      "conditions": [
        "양수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.5,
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
    "content": "다음 중 함수 $y = 3^{x+2} - 5$에 대한 설명으로 옳지 않은 것은? [3.5점]",
    "choices": [
      "정의역은 실수 전체의 집합이다.",
      "치역은 $\\{y \\mid y > -5\\}$이다.",
      "그래프의 점근선은 직선 $x = -5$이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "그래프는 함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다."
    ],
    "answer": "③",
    "solution": "함수 $y = 3^{x+2} - 5$는 $y = 3^x$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다.\n따라서 정의역은 실수 전체의 집합, 치역은 $\\{y \\mid y > -5\\}$이고, 밑 $3 > 1$이므로 증가함수이며 점근선은 직선 $y = -5$이다.\n그러므로 점근선을 $x = -5$라 한 ③이 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수함수의 기본 그래프 성질을 바로 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수의 평행이동 식 $y=3^{x+2}-5$의 정의역·치역·증감·점근선($y=-5$)을 확인해 ③을 판별한다.",
    "decisiveStep": "점근선은 $x=-5$가 아니라 수평선 $y=-5$이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "H2-M1-RPM-013(DIRECT_BINDING_GAP): 평행이동된 지수함수의 정의역·치역·점근선·증감 성질을 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "그래프"
      ],
      "coreConcepts": [
        "지수함수",
        "점근선"
      ],
      "skill": [
        "평행이동",
        "그래프"
      ],
      "conditions": [
        "점근선"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "부등식 $\\log_{\\frac{1}{4}} x > 2$를 풀면? [3.8점]",
    "choices": [
      "$x > \\frac{1}{8}$",
      "$x < \\frac{1}{8}$",
      "$x < \\frac{1}{16}$",
      "$0 < x < \\frac{1}{8}$",
      "$0 < x < \\frac{1}{16}$"
    ],
    "answer": "⑤",
    "solution": "진수 조건에서 $x > 0$이다.\n밑 $\\frac{1}{4}$은 $0 < \\frac{1}{4} < 1$이므로 부등호 방향이 바뀌어\n$$x < \\left(\\frac{1}{4}\\right)^2 = \\frac{1}{16}$$\n따라서 해는 $0 < x < \\frac{1}{16}$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 $0$과 $1$ 사이인 로그부등식에서 부등호 방향 전환과 진수 조건 $x>0$을 함께 챙겨야 한다.",
    "level": "중",
    "primaryMethod": "진수 조건 $x>0$과 밑 $\\frac{1}{4}\\in(0,1)$에 따른 부등호 반전을 함께 적용해 해를 구한다.",
    "decisiveStep": "$x>0$이고 $x < \\left(\\frac{1}{4}\\right)^2 = \\frac{1}{16}$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "H2-M1-RPM-025(DIRECT_ACTIVE): 밑 조건과 진수 조건을 적용해 로그부등식의 해를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그부등식",
        "로그함수"
      ],
      "coreConcepts": [
        "로그부등식",
        "진수조건"
      ],
      "skill": [
        "부등식",
        "진수조건"
      ],
      "conditions": [
        "진수조건",
        "밑"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.6,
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
    "content": "부등식 $\\sin\\theta > 0$, $\\tan\\theta < 0$을 모두 만족시키는 크기가 $\\theta$인 각은 제몇 사분면의 각인가? [3.6점]",
    "choices": [
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$4$사분면",
      "존재하지 않음"
    ],
    "answer": "②",
    "solution": "$\\sin\\theta > 0$인 사분면은 제$1$사분면과 제$2$사분면이다.\n$\\tan\\theta < 0$인 사분면은 제$2$사분면과 제$4$사분면이다.\n두 조건을 모두 만족시키는 각은 제$2$사분면의 각이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분면별 삼각함수의 부호 조건 두 개를 교집합으로 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sin\\theta>0$(1,2사분면)과 $\\tan\\theta<0$(2,4사분면)의 교집합으로 제2사분면을 판정한다.",
    "decisiveStep": "$\\sin\\theta>0$이고 $\\tan\\theta<0$이면 제2사분면이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "H2-M1-RPM-032(DIRECT_ACTIVE): 사분면별 삼각함수의 부호 조건으로 각의 사분면을 판정하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "사분면"
      ],
      "coreConcepts": [
        "사분면",
        "삼각함수"
      ],
      "skill": [
        "사분면",
        "분류"
      ],
      "conditions": [
        "부호",
        "사분면"
      ]
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "다음 <보기> 중 옳은 것의 개수는? (단, $n$은 자연수이고 거듭제곱근은 복소수 범위에서 생각한다.) [4.0점]\n\n\n<보기>\nㄱ. $27$의 세제곱근은 $\\sqrt[3]{27}$뿐이다.\nㄴ. $n$이 짝수일 때, $x^n = 5$를 만족시키는 실수 $x$는 $2$개이다.\nㄷ. $-9$의 제곱근 중 실수인 것은 $-3$이다.\nㄹ. $n$이 짝수일 때, $\\sqrt[n]{(-5)^n} = -5$이다.\nㅁ. $16$의 네제곱근 중 실수인 것은 $\\sqrt[4]{16}$이다.",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "①",
    "solution": "- ㄱ. $27$의 세제곱근은 복소수 범위에서 $3$개($3$ 및 허근 $2$개)이므로 거짓이다.\n- ㄴ. $n$이 짝수이고 $5 > 0$이므로 $x^n = 5$의 실수해는 $\\pm\\sqrt[n]{5}$의 $2$개이다. (참)\n- ㄷ. 음수 $-9$의 실수 제곱근은 존재하지 않으므로 거짓이다.\n- ㄹ. $n$이 짝수이면 $\\sqrt[n]{(-5)^n} = |-5| = 5 \\ne -5$이므로 거짓이다.\n- ㅁ. $16$의 네제곱근 중 실수인 것은 $\\pm\\sqrt[4]{16}$의 $2$개이므로 거짓이다.\n\n\n따라서 옳은 것은 ㄴ의 $1$개이며 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 한정 여부, 허근 존재, 짝수 제곱근 절댓값 등 거듭제곱근 오개념 포인트를 모두 판별해야 한다.",
    "level": "중",
    "primaryMethod": "거듭제곱근의 복소수·실수 범위 구분과 짝수 거듭제곱근의 절댓값 성질로 다섯 보기를 검산한다.",
    "decisiveStep": "ㄴ만 참이고 나머지 ㄱ(허근 누락), ㄷ(음수 짝수근), ㄹ(절댓값 부호), ㅁ(음의 실근 누락)은 거짓이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-001(RPM_ONLY): n제곱근의 정의와 실근 개수·부호 진위를 판별하는 문항으로 활성 PT/TPL 미매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "거듭제곱근"
      ],
      "coreConcepts": [
        "거듭제곱근",
        "실근"
      ],
      "skill": [
        "경우분류",
        "분류"
      ],
      "conditions": [
        "실수",
        "정수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.5,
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
    "content": "다음 <보기> 중 그 값이 $-2$인 것의 개수는? [4.5점]\n\n\n<보기>\nㄱ. $\\sqrt[3]{(-2)^3}$\nㄴ. $\\sqrt[3]{-8}$\nㄷ. $-\\sqrt[4]{16}$\nㄹ. $\\sqrt[4]{-16}$\nㅁ. $-\\sqrt[5]{32}$",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "④",
    "solution": "- ㄱ. $\\sqrt[3]{(-2)^3} = -2$\n- ㄴ. $\\sqrt[3]{-8} = -2$\n- ㄷ. $-\\sqrt[4]{16} = -2$\n- ㄹ. $\\sqrt[4]{-16}$은 실수가 아니다.\n- ㅁ. $-\\sqrt[5]{32} = -2$\n\n\n따라서 값이 $-2$인 것은 ㄱ, ㄴ, ㄷ, ㅁ의 $4$개이며 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 범위 거듭제곱근 기호의 정의 조건과 부호를 다섯 개 보기에 대해 판별해야 한다.",
    "level": "중",
    "primaryMethod": "음수의 홀수 거듭제곱근과 짝수 거듭제곱근의 실수 정의 여부를 구별해 $-2$인 항을 센다.",
    "decisiveStep": "$\\sqrt[4]{-16}$만 실수가 아니고 나머지 $4$개는 모두 $-2$이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-001(RPM_ONLY): 거듭제곱근 기호의 실수 정의 여부와 부호를 판별하는 문항으로 활성 PT/TPL 미매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "거듭제곱근"
      ],
      "coreConcepts": [
        "거듭제곱근",
        "실수"
      ],
      "skill": [
        "분류",
        "개수"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.6,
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
    "content": "두 함수 $f(x) = 3^x - 2$, $g(x) = 3^{x-1}$의 그래프가 점 $\\mathrm{P}$에서 만난다. 서로 다른 두 실수 $a, b$에 대하여 두 점 $\\mathrm{A}(a, f(a))$, $\\mathrm{B}(b, g(b))$의 중점이 $\\mathrm{P}$일 때, 선분 $\\mathrm{AB}$의 길이는? [4.6점]",
    "choices": [
      "$\\sqrt{13}$",
      "$\\sqrt{17}$",
      "$\\sqrt{20}$",
      "$\\sqrt{26}$",
      "$\\sqrt{29}$"
    ],
    "answer": "③",
    "solution": "교점 $\\mathrm{P}$의 $x$좌표는 $3^x - 2 = 3^{x-1}$에서\n$$2 \\cdot 3^{x-1} = 2 \\implies 3^{x-1} = 1 \\implies x = 1$$\n이므로 $\\mathrm{P}(1, 1)$이다.\n두 점 $\\mathrm{A}(a, 3^a - 2)$, $\\mathrm{B}(b, 3^{b-1})$의 중점이 $\\mathrm{P}(1, 1)$이므로\n$$\\frac{a + b}{2} = 1 \\implies b = 2 - a$$\n$$\\frac{(3^a - 2) + 3^{b-1}}{2} = 1 \\implies 3^a + 3^{1-a} = 4$$\n$u = 3^a$ ($u > 0$)이라 두면 $u + \\frac{3}{u} = 4 \\implies u^2 - 4u + 3 = (u - 1)(u - 3) = 0$이다.\n$u = 3$이면 $a = 1, b = 1$이 되어 서로 다른 두 실수 조건에 어긋나므로 $u = 1$, 즉 $a = 0, b = 2$이다.\n따라서 $\\mathrm{A}(0, -1)$, $\\mathrm{B}(2, 3)$이므로\n$$\\overline{\\mathrm{AB}} = \\sqrt{(2 - 0)^2 + (3 - (-1))^2} = \\sqrt{4 + 16} = \\sqrt{20}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점, 중점 방정식, 역수 지수방정식의 무연근($a=b$) 배제, 두 점 사이 거리까지 연결해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "교점 $\\mathrm{P}(1,1)$과 중점 조건 $a+b=2$로 $3^a+3^{1-a}=4$를 세워 $a\\ne b$인 해 $(0, 2)$를 구한 뒤 두 점 사이 거리를 계산한다.",
    "decisiveStep": "$u+\\frac{3}{u}=4$에서 $u=3$($a=b=1$)을 제외하고 $u=1$($a=0,b=2$)을 택한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-020(DIRECT_BINDING_GAP): 두 지수함수의 교점과 중점 조건으로 좌표를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "지수방정식"
      ],
      "coreConcepts": [
        "지수함수",
        "중점"
      ],
      "skill": [
        "교점",
        "치환"
      ],
      "conditions": [
        "실수",
        "교점"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 3.9,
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
    "content": "함수 $y = \\log_5 x$의 그래프를 평행이동과 $x$축·$y$축 또는 직선 $y=x$에 대한 대칭이동을 필요한 만큼 적용하여 그 그래프를 얻을 수 있는 것만을 <보기>에서 있는 대로 고른 것은? [3.9점]\n\n\n<보기>\nㄱ. $y = \\log_5 \\frac{3}{x}$\nㄴ. $y = \\log_5 (2 - 3x)$\nㄷ. $y = 2\\log_5 x$\nㄹ. $y = \\log_{25} x$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "③",
    "solution": "- ㄱ. $y = \\log_5 \\frac{3}{x} = -\\log_5 x + \\log_5 3$이므로 $y = \\log_5 x$를 $x$축에 대하여 대칭이동한 뒤 $y$축의 방향으로 $\\log_5 3$만큼 평행이동하면 얻어진다. (가능)\n- ㄴ. $y = \\log_5(2 - 3x) = \\log_5\\left(-3\\left(x - \\frac{2}{3}\\right)\\right) = \\log_5\\left(-\\left(x - \\frac{2}{3}\\right)\\right) + \\log_5 3$이므로 $y$축에 대하여 대칭이동한 뒤 $x$축의 방향으로 $\\frac{2}{3}$만큼, $y$축의 방향으로 $\\log_5 3$만큼 평행이동하면 얻어진다. (가능)\n- ㄷ. $y = 2\\log_5 x$는 $y$축 방향으로 $2$배 확대한 것이므로 평행이동이나 대칭이동만으로 얻을 수 없다. (불가능)\n- ㄹ. $y = \\log_{25} x = \\frac{1}{2}\\log_5 x$는 $y$축 방향으로 $\\frac{1}{2}$배 축소한 것이므로 평행이동이나 대칭이동만으로 얻을 수 없다. (불가능)\n\n\n따라서 옳은 것은 ㄱ, ㄴ이며 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 진수의 실수배와 밑 변환으로 인한 로그 앞 계수의 기하적 차이를 정확히 판별해야 한다.",
    "level": "중",
    "primaryMethod": "진수의 곱·나눗셈을 로그의 상수항 덧셈(평행이동)으로 분리하고 계수 $2$, 밑 $25$에 따른 세로 배율 변화를 구분한다.",
    "decisiveStep": "진수의 계수는 $y$축 평행이동으로 흡수되지만 로그 앞의 계수($2, \\frac{1}{2}$)는 대칭·평행이동으로 바꿀 수 없다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "H2-M1-RPM-022(DIRECT_BINDING_GAP): 로그함수의 평행이동·대칭이동 가능 여부를 판별하는 문항"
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
        "대칭이동"
      ],
      "skill": [
        "평행이동",
        "대칭이동"
      ],
      "conditions": [
        "밑"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.3,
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
    "content": "두 곡선 $y = \\log_9 x$, $y = \\log_3 x$가 두 직선 $x = 3$, $x = 5$와 만나는 네 점을 꼭짓점으로 하는 사각형의 넓이는? [4.3점]",
    "choices": [
      "$\\log_3 5$",
      "$\\frac{1}{2}(1 + \\log_3 5)$",
      "$\\frac{1}{2}(1 + \\log_9 5)$",
      "$\\frac{1}{2} + \\log_3 5$",
      "$\\frac{1}{2} + \\log_9 5$"
    ],
    "answer": "⑤",
    "solution": "$x > 1$에서 $\\log_3 x > \\log_9 x$이고, 두 직선 $x = 3$과 $x = 5$는 서로 평행하므로 네 점이 이루는 사각형은 사다리꼴이다.\n- $x = 3$에서 평행한 한 변의 길이: $\\log_3 3 - \\log_9 3 = 1 - \\frac{1}{2} = \\frac{1}{2}$\n- $x = 5$에서 평행한 다른 한 변의 길이: $\\log_3 5 - \\log_9 5 = \\log_3 5 - \\frac{1}{2}\\log_3 5 = \\frac{1}{2}\\log_3 5 = \\log_9 5$\n- 높이: $5 - 3 = 2$\n\n\n따라서 사각형의 넓이는\n$$\\frac{1}{2}\\left(\\frac{1}{2} + \\log_9 5\\right) \\times 2 = \\frac{1}{2} + \\log_9 5$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 로그 곡선과 수직선이 만드는 사다리꼴을 인식하고 밑변환으로 $y$좌표 차를 정리해야 한다.",
    "level": "중",
    "primaryMethod": "두 수직선 $x=3, x=5$에서의 $y$좌표 차를 윗변·아랫변으로 보고 사다리꼴 넓이 공식에 대입한다.",
    "decisiveStep": "$\\log_3 5 - \\log_9 5 = \\log_9 5$이므로 넓이는 $\\frac{1}{2}(\\frac{1}{2}+\\log_9 5)\\cdot 2 = \\frac{1}{2}+\\log_9 5$이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028(DIRECT_ACTIVE): 두 로그 곡선과 직선의 교점으로 사다리꼴 넓이를 구하는 문항"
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
        "넓이"
      ],
      "skill": [
        "교점",
        "밑변환"
      ],
      "conditions": [
        "넓이"
      ]
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.7,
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
    "content": "모든 실수 $x$에 대하여 부등식 $4^x + 2^{x+2} + k > 7$이 성립하도록 하는 정수 $k$의 최솟값은? [4.7점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$t = 2^x$라 두면 $t > 0$이고 주어진 부등식은\n$$t^2 + 4t + k > 7 \\iff t^2 + 4t > 7 - k$$\n$t > 0$일 때 함수 $g(t) = t^2 + 4t$는 $t > 0$에서 증가하므로 치역은 $\\{y \\mid y > 0\\}$이다.\n따라서 모든 $t > 0$에 대하여 $t^2 + 4t > 7 - k$가 성립하려면\n$$7 - k \\le 0 \\implies k \\ge 7$$\n이어야 하므로 정수 $k$의 최솟값은 $7$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린구간 $t>0$에서 최솟값이 아닌 하한(극한값 $0$)과 엄격한 부등호 $>$의 등호 포함 여부를 판정해야 한다.",
    "level": "중",
    "primaryMethod": "$t=2^x>0$ 치환 후 $t>0$에서의 $t^2+4t$ 하한($0$)을 이용해 $7-k\\le 0$을 구한다.",
    "decisiveStep": "$t>0$에서 $t^2+4t>0$이므로 $7-k\\le 0$, 즉 $k\\ge 7$이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-018(RPM_ONLY): t=2^x 치환을 이용한 절대 지수부등식 문항으로 활성 PT/TPL 미매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수부등식",
        "이차부등식"
      ],
      "coreConcepts": [
        "지수부등식",
        "치역"
      ],
      "skill": [
        "치환",
        "부등식"
      ],
      "conditions": [
        "정수",
        "최솟값"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.2,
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
    "content": "$100$ 이하의 자연수 $n$에 대하여 $\\frac{n}{4}\\pi$가 제$3$사분면의 각이 되도록 하는 $n$의 최솟값을 $m$, $\\frac{n}{6}\\pi$가 제$2$사분면의 각이 되도록 하는 $n$의 최댓값을 $M$이라 할 때, $M - m$의 값은? [4.2점]",
    "choices": [
      "$92$",
      "$93$",
      "$94$",
      "$95$",
      "$96$"
    ],
    "answer": "④",
    "solution": "1. $\\frac{n}{4}\\pi$가 제$3$사분면의 각이 되려면 $\\pi < \\frac{n}{4}\\pi < \\frac{3}{2}\\pi$ (또는 $2k\\pi$를 더한 범위)이므로 가장 작은 자연수는\n$$4 < n < 6 \\implies m = 5$$\n2. $\\frac{n}{6}\\pi$가 제$2$사분면의 각이 되려면 정수 $k$에 대하여\n$$2k\\pi + \\frac{\\pi}{2} < \\frac{n}{6}\\pi < 2k\\pi + \\pi \\implies 12k + 3 < n < 12k + 6$$\n즉 $n = 12k + 4$ 또는 $n = 12k + 5$이다. $n \\le 100$인 최댓값은 $k = 8$일 때 $n = 12(8) + 4 = 100$이므로 $M = 100$이다.\n\n\n따라서 $M - m = 100 - 5 = 95$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 각의 주기 $2k\\pi$를 자연수 $n$의 나머지 조건으로 전환해 경계 내 최대·최소를 찾아야 한다.",
    "level": "중",
    "primaryMethod": "각 사분면의 일반각 부등식을 $n$의 잉여류 조건으로 바꾸어 최솟값 $m=5$와 $100$ 이하 최댓값 $M=100$을 구한다.",
    "decisiveStep": "$12k+3 < n < 12k+6$에서 $100$ 이하 최댓값은 $k=8$일 때 $M=100$이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
      "templateKey": "TPL_OPPOSITE_RAYS_GENERAL_ANGLE",
      "why": "H2-M1-RPM-029(DIRECT_ACTIVE): 호도법 각을 일반각 범위로 표현해 사분면 조건을 만족하는 자연수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "일반각"
      ],
      "coreConcepts": [
        "일반각",
        "사분면"
      ],
      "skill": [
        "부등식",
        "분류"
      ],
      "conditions": [
        "자연수",
        "최댓값"
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "$\\pi < \\theta < \\frac{3}{2}\\pi$일 때, $|1 - \\sin\\theta| + \\sqrt{\\cos^2\\theta} - \\sqrt{(\\cos\\theta + \\sin\\theta)^2}$을 간단히 하면? [4.4점]",
    "choices": [
      "$\\sin^2\\theta+\\cos^2\\theta$",
      "$1 - 2\\sin\\theta$",
      "$1 - 2\\cos\\theta$",
      "$1 + 2\\sin\\theta$",
      "$1 + 2\\cos\\theta$"
    ],
    "answer": "①",
    "solution": "$\\pi < \\theta < \\frac{3}{2}\\pi$이므로 $\\theta$는 제$3$사분면의 각이고 $\\sin\\theta < 0$, $\\cos\\theta < 0$이다.\n따라서 $1 - \\sin\\theta > 0$, $\\cos\\theta < 0$, $\\cos\\theta + \\sin\\theta < 0$이므로\n$$\\begin{aligned}\n|1 - \\sin\\theta| &= 1 - \\sin\\theta \\\\\n\\sqrt{\\cos^2\\theta} &= |\\cos\\theta| = -\\cos\\theta \\\\\n\\sqrt{(\\cos\\theta + \\sin\\theta)^2} &= |\\cos\\theta + \\sin\\theta| = -(\\cos\\theta + \\sin\\theta)\n\\end{aligned}$$\n주어진 식에 대입하면\n$$(1 - \\sin\\theta) + (-\\cos\\theta) - \\{-(\\cos\\theta + \\sin\\theta)\\} = 1 - \\sin\\theta - \\cos\\theta + \\cos\\theta + \\sin\\theta = 1$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면 부호 판정과 $\\sqrt{A^2}=|A|$ 성질을 세 항에 모두 정확히 적용해야 한다.",
    "level": "중",
    "primaryMethod": "제3사분면에서 $\\sin\\theta<0, \\cos\\theta<0$임을 이용해 세 절댓값·제곱근의 부호를 벗겨 동류항을 소거한다.",
    "decisiveStep": "$(1-\\sin\\theta)-\\cos\\theta+(\\cos\\theta+\\sin\\theta)=1$",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "H2-M1-RPM-032(DIRECT_ACTIVE): 제3사분면 삼각함수의 부호를 판정해 절댓값·제곱근 식을 간단히 하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "절댓값"
      ],
      "coreConcepts": [
        "절댓값",
        "사분면"
      ],
      "skill": [
        "사분면",
        "대입"
      ],
      "conditions": [
        "열린구간",
        "부호"
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.1,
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
    "content": "$x$에 대한 이차방정식 $5x^2 + 2x - p = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, 실수 $p$의 값은? [4.1점]",
    "choices": [
      "$\\frac{19}{10}$",
      "$\\frac{21}{10}$",
      "$\\frac{11}{5}$",
      "$\\frac{23}{10}$",
      "$\\frac{12}{5}$"
    ],
    "answer": "②",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n$$\\sin\\theta + \\cos\\theta = -\\frac{2}{5}, \\quad \\sin\\theta\\cos\\theta = -\\frac{p}{5}$$\n$(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta$이므로\n$$\\begin{aligned}\n\\left(-\\frac{2}{5}\\right)^2 &= 1 + 2\\left(-\\frac{p}{5}\\right) \\\\\n\\frac{4}{25} &= 1 - \\frac{2p}{5} \\\\\n\\frac{2p}{5} &= \\frac{21}{25} \\implies p = \\frac{21}{10}\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근과 계수의 관계와 삼각함수 항등식 $\\sin^2\\theta+\\cos^2\\theta=1$을 결합한 기본 응용 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 $\\sin\\theta+\\cos\\theta=-\\frac{2}{5}$, $\\sin\\theta\\cos\\theta=-\\frac{p}{5}$를 구해 제곱 항등식에 대입한다.",
    "decisiveStep": "$\\frac{4}{25}=1-\\frac{2p}{5}$에서 $p=\\frac{21}{10}$을 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY",
      "why": "H2-M1-RPM-034(FAMILY_ACTIVE): 이차방정식의 두 근과 삼각함수 항등식 sin²θ+cos²θ=1을 결합한 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "이차방정식"
      ],
      "coreConcepts": [
        "근과계수의관계",
        "삼각함수의상호관계"
      ],
      "skill": [
        "대입",
        "일차방정식"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.8,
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
    "content": "세 양수 $a, b, c$가 다음 조건을 만족시킨다. [4.8점]\n\n\n(가) $\\sqrt{a} = \\sqrt[3]{b} = \\sqrt[4]{c}$\n(나) $\\log_3 \\frac{bc}{a} = 5$\n\n\n$1$보다 큰 두 실수 $m, n$이 $\\log_3 a \\times \\log_m b \\times \\log_n c = 2$를 만족시킬 때, $\\log_3 m \\times \\log_3 n$의 값은?",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "조건 (가)의 공통값을 $r$ ($r > 0$)이라 두면 $a = r^2$, $b = r^3$, $c = r^4$이다.\n조건 (나)에 대입하면\n$$\\log_3 \\frac{r^3 \\cdot r^4}{r^2} = \\log_3(r^5) = 5 \\implies 5\\log_3 r = 5 \\implies \\log_3 r = 1$$\n따라서 $\\log_3 a = 2$, $\\log_3 b = 3$, $\\log_3 c = 4$이다.\n밑 변환 공식을 적용하면\n$$\\begin{aligned}\n\\log_3 a \\times \\frac{\\log_3 b}{\\log_3 m} \\times \\frac{\\log_3 c}{\\log_3 n} &= 2 \\\\\n2 \\times \\frac{3}{\\log_3 m} \\times \\frac{4}{\\log_3 n} &= 2 \\\\\n\\log_3 m \\times \\log_3 n &= 12\n\\end{aligned}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근 연립비례식을 로그로 풀고 밑 변환 공식으로 세 로그 곱을 정리해야 한다.",
    "level": "상",
    "primaryMethod": "공통 거듭제곱근을 $r$로 두어 $\\log_3 a=2, \\log_3 b=3, \\log_3 c=4$를 구한 뒤 밑 변환으로 $\\log_3 m \\cdot \\log_3 n$을 구한다.",
    "decisiveStep": "$2\\cdot\\frac{3}{\\log_3 m}\\cdot\\frac{4}{\\log_3 n}=2$에서 $\\log_3 m\\cdot\\log_3 n=12$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "H2-M1-RPM-010(FAMILY_ACTIVE): 밑 변환 공식을 적용해 미지수 로그의 곱을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "밑변환"
      ],
      "coreConcepts": [
        "밑변환",
        "거듭제곱근"
      ],
      "skill": [
        "치환",
        "밑변환"
      ],
      "conditions": [
        "양수",
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.9,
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
    "content": "서로 다른 두 실수 $a, b$에 대하여 $\\log x^a = \\log y^b = \\log \\frac{y}{x}$를 만족시키는 $1$이 아닌 서로 다른 두 양수 $x, y$가 존재한다. $\\frac{a^2 + b^2}{a - b} = 7$일 때, $a - b$의 값은? [4.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$u = \\log x$, $v = \\log y$라 두면 $x, y \\ne 1$이므로 $u \\ne 0, v \\ne 0$이다.\n주어진 등식에서 $au = v - u$이고 $bv = v - u$이므로\n$$v = (a + 1)u$$\n이를 두 번째 식에 대입하면 $b(a + 1)u = au$, 즉 $u \\ne 0$이므로\n$$b(a + 1) = a \\implies ab + b = a \\implies ab = a - b$$\n$d = a - b$라 두면 $ab = d$이고, 조건식에서\n$$\\frac{a^2 + b^2}{a - b} = \\frac{(a - b)^2 + 2ab}{a - b} = \\frac{d^2 + 2d}{d} = d + 2 = 7$$\n($a \\ne b$이므로 $d \\ne 0$) 따라서 $a - b = d = 5$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 항등식에서 $u, v$를 소거해 $ab=a-b$ 관계식을 이끌어낸 뒤 곱셈공식 변형과 연결해야 한다.",
    "level": "상",
    "primaryMethod": "$u=\\log x, v=\\log y$로 두고 연립방정식을 소거해 $ab=a-b$를 얻은 뒤 대칭식 $\\frac{(a-b)^2+2ab}{a-b}=7$에 대입한다.",
    "decisiveStep": "$b(a+1)=a$에서 $ab=a-b$를 얻어 $(a-b)+2=7$을 푼다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "H2-M1-RPM-009(DIRECT_ACTIVE): 로그의 몫·거듭제곱 성질로 관계식 ab=a-b를 도출해 대칭식을 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "다항식"
      ],
      "coreConcepts": [
        "로그",
        "곱셈공식"
      ],
      "skill": [
        "치환",
        "연립방정식"
      ],
      "conditions": [
        "양수",
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 5.1,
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
    "content": "함수 $f(x) = \\log_2 x$에 대하여 두 양수 $a, b$가 다음 조건을 만족시킨다. [5.1점]\n\n\n(가) $|f(a) - f(b)| \\le 2$\n(나) $f(a + b) = 3$\n\n\n$ab$의 최솟값을 $m$이라 할 때, $f(m) = 8 - \\log_2 k$이다. 자연수 $k$의 값은?",
    "choices": [
      "$25$",
      "$36$",
      "$49$",
      "$64$",
      "$81$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $\\log_2(a + b) = 3$이므로 $a + b = 8$이다.\n조건 (가)에서 $\\left|\\log_2 \\frac{a}{b}\\right| \\le 2$이므로\n$$-2 \\le \\log_2 \\frac{a}{b} \\le 2 \\implies \\frac{1}{4} \\le \\frac{a}{b} \\le 4$$\n$a + b = 8$로 일정할 때 $ab = a(8 - a)$는 $a = b = 4$에서 멀어질수록 작아지므로 비율 $\\frac{a}{b}$가 끝값 $4$ 또는 $\\frac{1}{4}$일 때 최소이다.\n$a = 4b$라 두면 $5b = 8$에서 $b = \\frac{8}{5}$, $a = \\frac{32}{5}$이므로 최솟값은\n$$m = ab = \\frac{32}{5} \\cdot \\frac{8}{5} = \\frac{256}{25}$$\n따라서 $f(m) = \\log_2 \\frac{256}{25} = 8 - \\log_2 25$이므로 $k = 25$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 절댓값 부등식을 비율 구간으로 바꾸고 합이 일정할 때 곱의 최솟값이 구간 끝점에서 발생함을 판단해야 한다.",
    "level": "상",
    "primaryMethod": "$a+b=8$과 $\\frac{1}{4}\\le\\frac{a}{b}\\le 4$에서 곱 $ab$의 최솟값이 끝값 $a=4b$일 때 나옴을 이용해 $m=\\frac{256}{25}$를 구한다.",
    "decisiveStep": "$a+b=8$과 $a=4b$에서 $m=\\frac{256}{25}$를 얻어 $\\log_2 m=8-\\log_2 25$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-027(FAMILY_ACTIVE): 로그부등식 비율 구간의 끝점에서 곱 ab의 최솟값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그부등식",
        "이차함수"
      ],
      "coreConcepts": [
        "로그부등식",
        "최솟값"
      ],
      "skill": [
        "부등식",
        "대입"
      ],
      "conditions": [
        "양수",
        "최솟값"
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 5.2,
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
    "content": "공기의 온도가 $20\\,{}^\\circ\\mathrm{C}$로 항상 일정한 실험실에서 처음 온도가 $100\\,{}^\\circ\\mathrm{C}$인 어떤 물체를 공기 중에서 냉각시켰을 때, 이 물체의 $t$분 후의 온도를 $T({}^\\circ\\mathrm{C})$라 하면 다음 관계식이 성립한다고 한다.\n$$T = 20 + ka^t \\quad (t \\ge 0,\\; a, k\\text{는 상수})$$\n이 물체의 온도가 $100\\,{}^\\circ\\mathrm{C}$에서 $80\\,{}^\\circ\\mathrm{C}$가 될 때까지 $1$분이 걸렸을 때, 이 물체의 온도가 $100\\,{}^\\circ\\mathrm{C}$에서 $65\\,{}^\\circ\\mathrm{C}$가 될 때까지 걸리는 시간은? [5.2점]",
    "choices": [
      "$1$분 $10$초",
      "$1$분 $20$초",
      "$1$분 $30$초",
      "$1$분 $40$초",
      "$2$분 $0$초"
    ],
    "answer": "⑤",
    "solution": "$t = 0$일 때 $T = 100$이므로 $100 = 20 + k \\implies k = 80$이다.\n$t = 1$일 때 $T = 80$이므로\n$$80 = 20 + 80a \\implies 80a = 60 \\implies a = \\frac{3}{4}$$\n이제 $T = 65$가 되는 시간 $t$를 구하면\n$$\\begin{aligned}\n65 &= 20 + 80\\left(\\frac{3}{4}\\right)^t \\\\\n80\\left(\\frac{3}{4}\\right)^t &= 45 \\\\\n\\left(\\frac{3}{4}\\right)^t &= \\frac{45}{80} = \\frac{9}{16} = \\left(\\frac{3}{4}\\right)^2\n\\end{aligned}$$\n따라서 $t = 2$분이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 냉각 공식에 초기값과 1분 후 값을 대입해 미지수를 정하고 지수방정식을 푸는 표준 응용 문항이다.",
    "level": "중",
    "primaryMethod": "$t=0$과 $t=1$ 조건을 대입해 $k=80, a=\\frac{3}{4}$을 구한 뒤 $T=65$에 대한 지수방정식을 푼다.",
    "decisiveStep": "$\\left(\\frac{3}{4}\\right)^t=\\frac{9}{16}$에서 $t=2$분을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑 통일"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-015(RPM_ONLY): 실생활 지수함수 모델에서 밑을 통일해 지수방정식을 푸는 문항으로 활성 PT/TPL 미매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "지수방정식"
      ],
      "coreConcepts": [
        "지수감쇠",
        "지수방정식"
      ],
      "skill": [
        "대입",
        "지수법칙"
      ],
      "conditions": [
        "상수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 6,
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
    "content": "<서술형 1>\n이차방정식 $x^2 - 30x + 81 = 0$의 두 근이 $\\alpha, \\beta$일 때, $\\log_3 \\alpha + \\log_3 \\beta$의 값을 구하는 풀이 과정과 답을 서술하시오. [6점, 부분점수 있음.]",
    "choices": [],
    "answer": "$4$",
    "solution": "이차방정식 $x^2 - 30x + 81 = 0$에서 $(x - 3)(x - 27) = 0$이므로 두 근 $\\alpha, \\beta$는 모두 양수이고, 근과 계수의 관계에 의하여 $\\alpha\\beta = 81$이다.\n따라서\n$$\\log_3 \\alpha + \\log_3 \\beta = \\log_3(\\alpha\\beta) = \\log_3 81 = \\log_3 3^4 = 4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계와 로그 덧셈 성질을 바로 결합하는 기초 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "두 근의 양수성을 확인한 뒤 근과 계수의 관계 $\\alpha\\beta=81$을 로그 합 $\\log_3(\\alpha\\beta)$에 대입한다.",
    "decisiveStep": "$\\log_3\\alpha+\\log_3\\beta=\\log_3(\\alpha\\beta)=\\log_3 81=4$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "H2-M1-RPM-009(DIRECT_ACTIVE): 근과 계수의 관계와 로그의 곱 성질을 결합해 값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "이차방정식"
      ],
      "coreConcepts": [
        "로그",
        "근과계수의관계"
      ],
      "skill": [
        "대입",
        "지수법칙"
      ],
      "conditions": [
        "실근"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 7,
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
    "content": "<서술형 2>\n함수 $f(x) = \\log_2(x^2 - 4x + 5)$에 대하여 $[f(1)] + [f(2)] + [f(3)] + \\cdots + [f(11)] + [f(12)]$의 값을 구하는 풀이 과정과 답을 서술하시오.\n(단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [7점, 부분점수 있음.]",
    "choices": [],
    "answer": "$43$",
    "solution": "$x^2 - 4x + 5 = (x - 2)^2 + 1$이므로 자연수 $n$ ($1 \\le n \\le 12$)에 대하여 $k = |n - 2|$라 두면 $[f(n)] = \\left[\\log_2(k^2 + 1)\\right]$이다.\n각 $n$에 대응하는 $k$와 $[f(n)]$의 값은 다음과 같다.\n- $n = 2$ ($k = 0$): $[\\log_2 1] = 0$\n- $n = 1, 3$ ($k = 1$): $[\\log_2 2] = 1$ (2개)\n- $n = 4$ ($k = 2$): $[\\log_2 5] = 2$\n- $n = 5$ ($k = 3$): $[\\log_2 10] = 3$\n- $n = 6, 7$ ($k = 4, 5$): $[\\log_2 17] = [\\log_2 26] = 4$ (2개)\n- $n = 8, 9$ ($k = 6, 7$): $[\\log_2 37] = [\\log_2 50] = 5$ (2개)\n- $n = 10, 11, 12$ ($k = 8, 9, 10$): $[\\log_2 65] = [\\log_2 82] = [\\log_2 101] = 6$ (3개)\n\n\n따라서 구하는 합은\n$$0 + (1 \\times 2) + 2 + 3 + (4 \\times 2) + (5 \\times 2) + (6 \\times 3) = 0 + 2 + 2 + 3 + 8 + 10 + 18 = 43$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 가우스 함숫값을 $2$의 거듭제곱 경계로 정확히 분류하고 대칭항($n=1, 3$)을 빠짐없이 합산해야 한다.",
    "level": "상",
    "primaryMethod": "진수를 완전제곱식 $(x-2)^2+1$로 고쳐 $k=|n-2|$별로 $2^m \\le k^2+1 < 2^{m+1}$ 구간을 나누어 가우스 값을 합산한다.",
    "decisiveStep": "$k=0,\\dots,10$별 가우스 값 $0, 1, 2, 3, 4, 5, 6$의 개수를 세어 합 $43$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-027(FAMILY_ACTIVE): 이차식 진수의 최솟값과 구간 경계 2^m을 기준으로 가우스 함숫값을 합산하는 문항"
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
        "로그함수",
        "정수부분"
      ],
      "skill": [
        "분류",
        "대입"
      ],
      "conditions": [
        "자연수",
        "대칭성"
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 7,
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
    "content": "<서술형 3>\n$\\log_2\\sin\\theta + \\log_2\\cos\\theta = -3$일 때, $\\log_2(\\sin\\theta + \\cos\\theta) = \\frac{1}{2}(\\log_2 x - 4)$를 만족하는 $x$의 값을 구하는 풀이 과정과 답을 서술하시오. [7점, 부분점수 있음.]",
    "choices": [],
    "answer": "$20$",
    "solution": "로그의 진수 조건에 의하여 $\\sin\\theta > 0$, $\\cos\\theta > 0$이므로 $\\sin\\theta + \\cos\\theta > 0$이다.\n첫 번째 식에서\n$$\\log_2(\\sin\\theta\\cos\\theta) = -3 \\implies \\sin\\theta\\cos\\theta = 2^{-3} = \\frac{1}{8}$$\n따라서\n$$(\\sin\\theta + \\cos\\theta)^2 = \\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta = 1 + 2 \\cdot \\frac{1}{8} = \\frac{5}{4}$$\n$\\sin\\theta + \\cos\\theta > 0$이므로 $\\sin\\theta + \\cos\\theta = \\frac{\\sqrt{5}}{2}$이다.\n이를 두 번째 식에 대입하면\n$$\\begin{aligned}\n\\log_2 \\frac{\\sqrt{5}}{2} &= \\frac{1}{2}(\\log_2 x - 4) \\\\\n\\frac{1}{2}\\log_2 5 - 1 &= \\frac{1}{2}\\log_2 x - 2 \\\\\n\\frac{1}{2}\\log_2 x &= \\frac{1}{2}\\log_2 5 + 1 \\\\\n\\log_2 x &= \\log_2 5 + 2 = \\log_2(5 \\times 4) = \\log_2 20\n\\end{aligned}$$\n따라서 $x = 20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 진수 조건으로 삼각비 부호를 확정하고 곱셈공식과 로그방정식을 순차 연결해야 하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건으로 $\\sin\\theta+\\cos\\theta>0$을 확인하고 $\\sin\\theta\\cos\\theta=\\frac{1}{8}$에서 $\\sin\\theta+\\cos\\theta=\\frac{\\sqrt{5}}{2}$를 구해 로그방정식을 푼다.",
    "decisiveStep": "$\\log_2\\frac{\\sqrt{5}}{2}=\\frac{1}{2}(\\log_2 x-4)$에서 $\\log_2 x=\\log_2 20$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
      "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER",
      "why": "H2-M1-RPM-023(DIRECT_ACTIVE): 로그의 진수 조건으로 삼각비 부호를 확정하고 삼각함수 항등식과 로그방정식을 푸는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "로그방정식"
      ],
      "coreConcepts": [
        "삼각함수의상호관계",
        "로그방정식"
      ],
      "skill": [
        "곱셈공식",
        "대입"
      ],
      "conditions": [
        "진수조건",
        "양수"
      ]
    },
    "hold": ""
  }
];
