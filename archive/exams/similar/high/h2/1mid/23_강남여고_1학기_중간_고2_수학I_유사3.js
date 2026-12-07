window.examTitle = "23_강남여고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_강남여고_1학기_중간_고2_수학I_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-CALC"
    ],
    "content": "${{(-4)^2}}^{\\frac{1}{2}} \\times {\\left(7^{\\frac{1}{2}}\\right)}^2$의 값은?",
    "choices": [
      "$14$",
      "$28$",
      "$35$",
      "$42$",
      "$56$"
    ],
    "answer": "②",
    "solution": "거듭제곱근과 유리수 지수의 성질을 적용한다.\n\n\n$$\\begin{aligned} {(-4)^2}^{\\frac{1}{2}} &= 16^{\\frac{1}{2}} = 4 \\\\ \\left(7^{\\frac{1}{2}}\\right)^2 &= 7 \\\\ \\therefore ; 4 \\times 7 &= 28 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "제곱과 제곱근을 차례로 정리하여 두 양수를 곱하는 1단계 기초 문항이다.",
    "primaryMethod": "음수의 제곱 $(-4)^2=16$의 양의 제곱근 $4$와 $(7^{1/2})^2=7$을 각각 구해 곱한다.",
    "decisiveStep": "$\\{(-4)^2\\}^{1/2}$을 $-4$가 아닌 양수 $4$로 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "지수"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-SIGN"
    ],
    "content": "각 $\\theta$가 제$3$사분면의 각이고 $\\sin\\theta = -\\frac{2}{5}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$-1$",
      "$-\\frac{\\sqrt{15}}{4}$",
      "$-\\frac{\\sqrt{21}}{5}$",
      "$-\\frac{3}{5}$",
      "$-\\frac{2}{5}$"
    ],
    "answer": "③",
    "solution": "$\\sin^2\\theta + \\cos^2\\theta = 1$을 이용하면\n\n\n$$\\begin{aligned} \\cos^2\\theta &= 1 - \\left(-\\frac{2}{5}\\right)^2 = 1 - \\frac{4}{25} = \\frac{21}{25} \\end{aligned}$$\n\n\n$\\theta$가 제$3$사분면의 각이므로 $\\cos\\theta < 0$이다. 따라서\n\n\n$$\\cos\\theta = -\\frac{\\sqrt{21}}{5}$$\n\n\n정답은 ③이다.",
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
    "difficultyReason": "제곱 항등식으로 절댓값을 구하고 사분면 부호만 판정하는 1단계 기초 문항이다.",
    "primaryMethod": "항등식 $\\sin^2\\theta+\\cos^2\\theta=1$에 $\\sin\\theta=-\\frac{2}{5}$를 대입한 뒤 제$3$사분면 부호 $\\cos\\theta<0$을 적용한다.",
    "decisiveStep": "$\\cos^2\\theta=\\frac{21}{25}$에서 제$3$사분면 음수 부호를 선택해 $-\\frac{\\sqrt{21}}{5}$를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수의 부호와 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "사분면"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수의성질",
        "부호"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR-ARC"
    ],
    "content": "반지름의 길이가 $18,\\mathrm{cm}$이고 중심각의 크기가 $\\frac{5}{6}\\pi$인 부채꼴의 호의 길이는?",
    "choices": [
      "$15\\pi$",
      "$18\\pi$",
      "$21\\pi$",
      "$24\\pi$",
      "$27\\pi$"
    ],
    "answer": "①",
    "solution": "반지름의 길이가 $r = 18$, 중심각의 크기가 $\\theta = \\frac{5}{6}\\pi$인 부채꼴의 호의 길이 $l$은\n\n\n$$\\begin{aligned} l &= r\\theta = 18 \\times \\frac{5}{6}\\pi = 15\\pi \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=18cm",
        "중심각 θ=5π/6",
        "호의 길이 l 표기"
      ],
      "reason": "발문에서 [그림]으로 제시된 부채꼴의 반지름과 중심각을 작도한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=18",
        "중심각 θ=5π/6",
        "호의 길이 l=15π 표기"
      ],
      "reason": "호의 길이 공식 l=rθ의 기하학적 대응을 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공식 $l=r\\theta$에 주어진 반지름과 중심각을 대입해 바로 답을 구하는 1단계 기초 문항이다.",
    "primaryMethod": "부채꼴의 호의 길이 공식 $l=r\\theta$에 $r=18$, $\\theta=\\frac{5}{6}\\pi$를 직접 대입해 $15\\pi$를 계산한다.",
    "decisiveStep": "$l=18\\times\\frac{5}{6}\\pi=15\\pi$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴의 호의 길이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "반지름",
        "각"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_FORMULA",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-BASE-CHANGE"
    ],
    "content": "$3^{\\log_3 5 \\times \\log_5 13}$의 값은?",
    "choices": [
      "$13$",
      "$15$",
      "$18$",
      "$21$",
      "$25$"
    ],
    "answer": "①",
    "solution": "로그의 밑의 변환 공식을 적용한다.\n\n\n$$\\begin{aligned} \\log_3 5 \\times \\log_5 13 &= \\log_3 5 \\times \\frac{\\log_3 13}{\\log_3 5} = \\log_3 13 \\\\ \\therefore ; 3^{\\log_3 5 \\times \\log_5 13} &= 3^{\\log_3 13} = 13 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "밑 변환 공식과 $a^{\\log_a b}=b$를 한 번씩 적용하는 기초 문항이다.",
    "primaryMethod": "지수의 $\\log_3 5\\times\\log_5 13$을 밑 변환 공식으로 $\\log_3 13$으로 줄인 뒤 $3^{\\log_3 13}=13$을 계산한다.",
    "decisiveStep": "밑 변환 연쇄 약분 $\\log_3 5\\times\\log_5 13=\\log_3 13$을 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수",
        "로그"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "밑변환"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_CHANGE_BASE_TELESCOPING",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-EVAL"
    ],
    "content": "함수 $f(x)=2^{x+k}$에서 $f(2)=32$일 때, $f(-4)$의 값은? (단, $k$는 실수)",
    "choices": [
      "$\\frac{1}{32}$",
      "$\\frac{1}{16}$",
      "$\\frac{1}{8}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$f(2) = 32$이므로 상수 $k$를 먼저 구한다.\n\n\n$$\\begin{aligned} 2^{2+k} &= 32 = 2^5 \\\\ 2 + k &= 5 \\implies k = 3 \\end{aligned}$$\n\n\n따라서 $f(x) = 2^{x+3}$이므로\n\n\n$$f(-4) = 2^{-4+3} = 2^{-1} = \\frac{1}{2}$$\n\n\n정답은 ⑤이다.",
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
    "difficultyReason": "주어진 함숫값으로 미정계수 $k$를 구해 다른 함숫값을 계산하는 1단계 기초 문항이다.",
    "primaryMethod": "$f(2)=2^{2+k}=32$에서 $k=3$을 구한 뒤 $f(-4)=2^{-1}$을 계산한다.",
    "decisiveStep": "지수 비교 $2+k=5$로 $k=3$을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 뜻",
      "l4": "함숫값 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "함숫값"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "대입"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-ASYMPTOTE-CROSS"
    ],
    "content": "함수 $y=\\log_2(2x-5)+3$의 그래프의 점근선이 함수 $y=\\log_2(4x-2)+1$의 그래프와 만나는 점의 좌표가 $(a, b)$일 때, $2ab$의 값은?",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$20$",
      "$25$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\log_2(2x-5) + 3$의 점근선은 진수 $2x - 5 = 0$에서 $x = \\frac{5}{2}$이므로 $a = \\frac{5}{2}$이다.\n\n\n이 직선 $x = \\frac{5}{2}$가 함수 $y = \\log_2(4x-2) + 1$의 그래프와 만나는 점의 $y$좌표 $b$는\n\n\n$$\\begin{aligned} b &= \\log_2\\left(4 \\cdot \\frac{5}{2} - 2\\right) + 1 \\\\ &= \\log_2 8 + 1 = 3 + 1 = 4 \\end{aligned}$$\n\n\n따라서 $2ab = 2 \\times \\frac{5}{2} \\times 4 = 20$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 점근선과 다른 로그함수 그래프의 교점 좌표를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "점근선 x=5/2 수직 점선",
        "곡선 y=log_2(4x-2)+1",
        "교점 (5/2, 4) 표시"
      ],
      "reason": "점근선 x=5/2와 로그곡선의 교점 좌표를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 방정식을 구한 뒤 다른 로그함수에 대입해 좌표를 계산하는 2단계 문항이다.",
    "primaryMethod": "첫 번째 로그함수의 점근선 $x=\\frac{5}{2}$를 구하고 이를 두 번째 로그함수에 대입해 교점 $(a,b)=(\\frac{5}{2}, 4)$를 얻는다.",
    "decisiveStep": "진수 $2x-5=0$에서 점근선 $a=\\frac{5}{2}$를 찾아 대입하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "점근선과 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "점근선"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "점근선",
        "대입"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-REDUCTION"
    ],
    "content": "$\\frac{\\tan\\left(-\\frac{7}{6}\\pi\\right)}{\\sin\\frac{4}{3}\\pi + \\cos\\frac{5}{6}\\pi}$의 값은?",
    "choices": [
      "$1$",
      "$\\frac{\\sqrt{3}}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{3}$"
    ],
    "answer": "⑤",
    "solution": "각 삼각함수의 값을 기준각으로 변환해 구한다.\n\n\n$$\\begin{aligned} \\tan\\left(-\\frac{7}{6}\\pi\\right) &= -\\tan\\left(\\pi + \\frac{\\pi}{6}\\right) = -\\tan\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{3} \\\\ \\sin\\frac{4}{3}\\pi &= \\sin\\left(\\pi + \\frac{\\pi}{3}\\right) = -\\sin\\frac{\\pi}{3} = -\\frac{\\sqrt{3}}{2} \\\\ \\cos\\frac{5}{6}\\pi &= \\cos\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2} \\end{aligned}$$\n\n\n주어진 식에 대입하면\n\n\n$$\\frac{-\\frac{\\sqrt{3}}{3}}{-\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{3}}{2}} = \\frac{-\\frac{\\sqrt{3}}{3}}{-\\sqrt{3}} = \\frac{1}{3}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "세 개의 삼각함수 값을 각각 각 변환해 대입·약분하는 2단계 문항이다.",
    "primaryMethod": "음각과 $\\pi\\pm\\theta$ 각 변환 공식을 이용해 세 특수각의 삼각함수 값을 구한 뒤 분수식을 계산한다.",
    "decisiveStep": "$\\tan(-\\frac{7}{6}\\pi)=-\\frac{\\sqrt{3}}{3}$과 분모 $-\\sqrt{3}$의 부호를 정확히 처리하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "각 변환 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-WORD-INEQ"
    ],
    "content": "어느 호수의 수면에서 빛의 세기를 $I_0,\\mathrm{W/m^2}$, 수심이 $x,\\mathrm{m}$인 곳에서 빛의 세기를 $I,\\mathrm{W/m^2}$라고 하면 $$I=I_0\\left(\\frac{1}{2}\\right)^{\\frac{x}{5}}$$ 이라고 한다. 빛의 세기가 수면에서 빛의 세기의 $12.5\\%$ 이하가 되려면 수심은 최소 몇 $\\mathrm{m}$인가?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$15$",
      "$20$"
    ],
    "answer": "④",
    "solution": "빛의 세기 $I$가 $I_0$의 $12.5\\%$, 즉 $\\frac{12.5}{100} = \\frac{1}{8}$ 이하가 되어야 하므로 ($I_0 > 0$)\n\n\n$$\\begin{aligned} I_0\\left(\\frac{1}{2}\\right)^{\\frac{x}{5}} &\\le \\frac{1}{8}I_0 \\\\ \\left(\\frac{1}{2}\\right)^{\\frac{x}{5}} &\\le \\left(\\frac{1}{2}\\right)^3 \\end{aligned}$$\n\n\n밑이 $\\frac{1}{2}$로 $0 < \\frac{1}{2} < 1$이므로 지수의 부등호 방향이 반대로 바뀐다.\n\n\n$$\\frac{x}{5} \\ge 3 \\implies x \\ge 15$$\n\n\n따라서 수심은 최소 $15,\\mathrm{m}$이다. 정답은 ④이다.",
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
    "difficultyReason": "주어진 식에 백분율 조건을 대입해 밑이 $1/2$인 일차 지수부등식을 푸는 2단계 문항이다.",
    "primaryMethod": "조건 $I \\le 0.125 I_0$에서 지수부등식 $(\\frac{1}{2})^{x/5} \\le (\\frac{1}{2})^3$을 세우고 밑이 $1$보다 작으므로 지수 부등호를 반전해 $x\\ge 15$를 푼다.",
    "decisiveStep": "$12.5\\%=\\frac{1}{8}=(\\frac{1}{2})^3$으로 밑을 맞춘 뒤 지수 부등호 방향을 바꾸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "실생활 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수",
        "비율"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "지수부등식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "PT_EXPONENTIAL_MONOTONIC_INEQUALITY",
    "templateKey": "TPL_EXP_BASE_BELOW_ONE_COMPARISON",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-IDENTITY-ALG"
    ],
    "content": "두 자연수 $a$, $b$에 대하여 $$\\frac{1+4\\sin\\theta}{1+\\sin\\theta} - \\frac{3}{1-\\sin\\theta} = a - \\frac{b}{\\cos^2\\theta}$$ 가 허용되는 모든 $\\theta$에 대하여 성립할 때, $ab$의 값은? (단, $\\theta \\neq \\frac{n\\pi}{2}$, $n$은 정수이다.)",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "④",
    "solution": "좌변을 통분하여 정리하고 $\\sin^2\\theta + \\cos^2\\theta = 1$을 이용한다.\n\n\n$$\\begin{aligned} \\frac{1+4\\sin\\theta}{1+\\sin\\theta} - \\frac{3}{1-\\sin\\theta} &= \\frac{(1+4\\sin\\theta)(1-\\sin\\theta) - 3(1+\\sin\\theta)}{1-\\sin^2\\theta} \\\\ &= \\frac{1 + 3\\sin\\theta - 4\\sin^2\\theta - 3 - 3\\sin\\theta}{\\cos^2\\theta} \\\\ &= \\frac{-4\\sin^2\\theta - 2}{\\cos^2\\theta} = \\frac{-4(1-\\cos^2\\theta) - 2}{\\cos^2\\theta} \\\\ &= \\frac{4\\cos^2\\theta - 6}{\\cos^2\\theta} = 4 - \\frac{6}{\\cos^2\\theta} \\end{aligned}$$\n\n\n따라서 $a = 4$, $b = 6$이므로 $ab = 24$이다. 정답은 ④이다.",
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
    "difficultyReason": "분수 통분, 사인 일차항 소거, $\\sin^2\\theta=1-\\cos^2\\theta$ 치환의 다단계 대수 변형이 필요한 문항이다.",
    "primaryMethod": "분수식 좌변을 $1-\\sin^2\\theta=\\cos^2\\theta$로 통분하고 분자의 $\\sin^2\\theta$를 $1-\\cos^2\\theta$로 바꾸어 항등식 계수 $a=4, b=6$을 찾는다.",
    "decisiveStep": "통분 후 소거된 분자 $-4\\sin^2\\theta-2$를 $4\\cos^2\\theta-6$으로 변형하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수 식의 변형"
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
        "곱"
      ],
      "method": [
        "통분",
        "삼각함수의성질"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-SYSTEM-INEQ"
    ],
    "content": "$0 \\le x < 2\\pi$일 때 두 부등식 $\\tan x < 0$, $2\\sin x - \\sqrt{3} > 0$을 모두 만족시키는 모든 $x$의 값의 범위가 $\\alpha < x < \\beta$이다. $\\beta - \\alpha$의 값은?",
    "choices": [
      "$\\frac{\\pi}{12}$",
      "$\\frac{\\pi}{8}$",
      "$\\frac{\\pi}{6}$",
      "$\\frac{\\pi}{4}$",
      "$\\frac{\\pi}{3}$"
    ],
    "answer": "③",
    "solution": "$0 \\le x < 2\\pi$에서 각 부등식의 해를 구한다.\n\n\n$$\\begin{aligned} \\tan x < 0 &\\implies \\frac{\\pi}{2} < x < \\pi \\text{ 또는 } \\frac{3}{2}\\pi < x < 2\\pi \\\\ 2\\sin x - \\sqrt{3} > 0 &\\implies \\sin x > \\frac{\\sqrt{3}}{2} \\implies \\frac{\\pi}{3} < x < \\frac{2}{3}\\pi \\end{aligned}$$\n\n\n두 범위의 공통 부분은 $\\frac{\\pi}{2} < x < \\frac{2}{3}\\pi$이므로 $\\alpha = \\frac{\\pi}{2}$, $\\beta = \\frac{2}{3}\\pi$이다. 따라서 $\\beta - \\alpha = \\frac{2}{3}\\pi - \\frac{\\pi}{2} = \\frac{\\pi}{6}$이다. 정답은 ③이다.",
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
    "difficultyReason": "두 종류의 삼각부등식을 각각 풀고 사분면별 공통 범위를 구해야 하는 3단계 문항이다.",
    "primaryMethod": "구간 $[0,2\\pi)$에서 $\\tan x<0$과 $\\sin x>\\frac{\\sqrt{3}}{2}$의 해집합을 각각 구한 뒤 교집합 $\\frac{\\pi}{2}<x<\\frac{2}{3}\\pi$를 찾는다.",
    "decisiveStep": "탄젠트 음수 구간과 $\\sin x > \\frac{\\sqrt{3}}{2}$ 구간의 교집합 $(\\frac{\\pi}{2}, \\frac{2}{3}\\pi)$를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식과 삼각부등식",
      "l4": "연립 삼각부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각부등식"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "삼각부등식",
        "연립부등식"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: H2-M1-RPM-036 ACTIVE PT/TPL 키 미확정",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각부등식"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-PARAMS"
    ],
    "content": "세 상수 $a$, $b$, $c$에 대하여 함수 $y=a\\cos{b\\pi(x-a)}+c$의 그래프가 최댓값이 $7$, 최솟값이 $-1$이고 주기가 $6$일 때, $a+b+c$의 값은? (단, $a>0$, $b>0$)",
    "choices": [
      "$7$",
      "$\\frac{22}{3}$",
      "$\\frac{23}{3}$",
      "$8$",
      "$\\frac{25}{3}$"
    ],
    "answer": "②",
    "solution": "$a > 0$이므로 최댓값과 최솟값 조건에서\n\n\n$$\\begin{aligned} a + c &= 7, \\quad -a + c = -1 \\\\ \\implies c &= 3, \\quad a = 4 \\end{aligned}$$\n\n\n또한 $b > 0$이고 주기가 $6$이므로\n\n\n$$\\frac{2\\pi}{b\\pi} = 6 \\implies b = \\frac{1}{3}$$\n\n\n따라서 $a + b + c = 4 + \\frac{1}{3} + 3 = \\frac{22}{3}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "코사인 곡선 y=a*cos(bπ(x-a))+c",
        "최댓값 y=7, 최솟값 y=-1 점선",
        "주기 6 표기"
      ],
      "reason": "발문에서 [그림]으로 제시된 코사인함수의 최댓값, 최솟값, 주기 그래프를 작도한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=4cos(π(x-4)/3)+3",
        "중심선 y=3, 진폭 4, 주기 6 표기"
      ],
      "reason": "최댓값·최솟값으로부터 진폭과 중심선, 주기를 읽는 과정을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값·최솟값·주기 세 조건을 모두 식에 연결해 세 상수의 합을 구하는 3단계 문항이다.",
    "primaryMethod": "코사인함수의 최댓값 $a+c=7$, 최솟값 $-a+c=-1$ 및 주기 $\\frac{2\\pi}{b\\pi}=6$을 연립해 $a, b, c$를 구한다.",
    "decisiveStep": "진폭과 평행이동으로 $a=4, c=3$을 먼저 구하고 주기 공식으로 $b=\\frac{1}{3}$을 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "최대·최소와 주기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
        "주기",
        "연립방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-037 DIRECT_BINDING_GAP",
    "rpmPrimaryRecordId": "H2-M1-RPM-039",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_GRAPH",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-ROOT-COUNT"
    ],
    "content": "$0 \\le x < \\pi$일 때, 방정식 $\\sin 10x = -\\frac{\\sqrt{3}}{2}$의 서로 다른 실근의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$t = 10x$라 하면 $0 \\le x < \\pi$에서 $0 \\le t < 10\\pi$이다. 방정식 $\\sin t = -\\frac{\\sqrt{3}}{2}$은 $0 \\le t < 2\\pi$의 한 주기마다 $t = \\frac{4}{3}\\pi, \\frac{5}{3}\\pi$의 $2$개의 실근을 갖는다.\n\n\n$0 \\le t < 10\\pi$는 $5$개의 주기 $[2k\\pi, 2(k+1)\\pi)$ ($k = 0, 1, 2, 3, 4$)로 이루어져 있으므로 서로 다른 실근의 개수는\n\n\n$$5 \\times 2 = 10$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "각 배수 $10x$에 따른 주기 축소로 구간 $[0,\\pi)$ 안의 근 개수를 세는 2단계 문항이다.",
    "primaryMethod": "$t=10x$ 치환으로 구간을 $0\\le t < 10\\pi$로 확장해 한 주기당 $2$개씩 총 $5$주기의 실근 개수를 센다.",
    "decisiveStep": "주기 수 $5$와 주기당 교점 수 $2$를 곱해 $10$개를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식과 삼각부등식",
      "l4": "삼각방정식의 근의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각방정식",
        "범위"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "치환",
        "주기"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: H2-M1-RPM-035 ACTIVE PT/TPL 키 미확정",
    "rpmPrimaryRecordId": "H2-M1-RPM-036",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_COUNT",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각방정식"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT-NATURAL"
    ],
    "content": "$2 \\le n \\le 80$인 자연수 $n$에 대하여 $\\sqrt[6]{25} \\times \\sqrt[5]{8}$이 어떤 자연수의 $n$제곱근이 되도록 하는 자연수 $n$의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$\\sqrt[6]{25} \\times \\sqrt[5]{8}$을 유리수 지수로 나타내면\n\n\n$$\\begin{aligned} \\sqrt[6]{25} \\times \\sqrt[5]{8} &= 5^{\\frac{2}{6}} \\times 2^{\\frac{3}{5}} = 5^{\\frac{1}{3}} \\times 2^{\\frac{3}{5}} \\end{aligned}$$\n\n\n이 수가 어떤 자연수 $M$의 $n$제곱근이 되려면 $\\left(5^{\\frac{1}{3}} \\times 2^{\\frac{3}{5}}\\right)^n = 5^{\\frac{n}{3}} \\times 2^{\\frac{3n}{5}}$이 자연수여야 한다. 따라서 $n$은 $3$과 $5$의 공배수, 즉 $15$의 배수여야 한다. $2 \\le n \\le 80$인 $15$의 배수는 $15, 30, 45, 60, 75$의 $5$개이다. 정답은 ①이다.",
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
    "difficultyReason": "약분 후 기약분수 지수 $\\frac{1}{3}, \\frac{3}{5}$에서 공배수 조건을 이끌어 내는 3단계 문항이다.",
    "primaryMethod": "$\\sqrt[6]{25}\\times\\sqrt[5]{8}=5^{1/3}\\cdot 2^{3/5}$의 $n$제곱이 자연수가 되도록 지수 분모 $3, 5$의 최소공배수 $15$의 배수를 센다.",
    "decisiveStep": "어떤 자연수의 $n$제곱근 조건을 $(5^{1/3}2^{3/5})^n \\in \\mathbb{N}$으로 해석해 $15\\mid n$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근의 성질",
      "l4": "자연수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "범위"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "지수법칙",
        "공배수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-002",
    "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
    "templateKey": "TPL_ROOT_INTEGER_FEASIBILITY_EXPONENT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-INTEGER-POWER"
    ],
    "content": "자연수 $N$ ($1 \\le N \\le 150$)과 음이 아닌 두 정수 $\\alpha$, $\\beta$가 $$\\frac{1}{2}\\log N = \\alpha\\log 2 + \\beta\\log 3$$ 을 만족시킬 때, 자연수 $N$의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "주어진 식의 양변에 $2$를 곱하면\n\n\n$$\\begin{aligned} \\log N &= 2\\alpha\\log 2 + 2\\beta\\log 3 = \\log(2^\\alpha \\cdot 3^\\beta)^2 \\\\ N &= (2^\\alpha \\cdot 3^\\beta)^2 \\end{aligned}$$\n\n\n$1 \\le N \\le 150$이므로 $2^\\alpha \\cdot 3^\\beta \\le 12$ ($\\alpha, \\beta \\ge 0$인 정수)여야 한다.\n\n\n$$\\begin{aligned} \\beta = 0 &: ; 2^\\alpha \\le 12 \\implies 1, ; 2, ; 4, ; 8 \\quad (4\\text{개}) \\\\ \\beta = 1 &: ; 3 \\cdot 2^\\alpha \\le 12 \\implies 3, ; 6, ; 12 \\quad (3\\text{개}) \\\\ \\beta = 2 &: ; 9 \\cdot 2^\\alpha \\le 12 \\implies 9 \\quad (1\\text{개}) \\end{aligned}$$\n\n\n$\\beta \\ge 3$이면 $3^\\beta \\ge 27 > 12$이므로 해가 없다. 따라서 자연수 $N$은 $4 + 3 + 1 = 8$개이다. 정답은 ⑤이다.",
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
    "difficultyReason": "로그식을 지수 표현 $N=(2^\\alpha 3^\\beta)^2$으로 바꾸고 상한 $12$ 이하의 정수해를 분류해 세는 3단계 문항이다.",
    "primaryMethod": "로그 등식을 $N=(2^\\alpha 3^\\beta)^2$으로 변환해 $2^\\alpha 3^\\beta \\le 12$인 음이 아닌 정수 순서쌍 $(\\alpha,\\beta)$를 $\\beta$별로 분류해 센다.",
    "decisiveStep": "$1\\le N\\le 150$을 $2^\\alpha 3^\\beta \\le 12$로 바꾸어 $\\beta=0,1,2$ 경우를 빠짐없이 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "정수 조건 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그",
        "등식",
        "범위"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그",
        "경우분류"
      ],
      "condition": [
        "자연수",
        "정수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_POWER",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-ORIGIN-SYMMETRY"
    ],
    "content": "제$1$사분면 위의 점 $\\mathrm{P}$에 대하여 점 $\\mathrm{P}$를 원점에 대하여 대칭이동한 점을 $\\mathrm{Q}$라 하자. 두 동경 $\\mathrm{OP}$, $\\mathrm{OQ}$가 나타내는 각을 각각 $\\alpha$, $\\beta$라 하자. $\\sin\\alpha = \\frac{\\sqrt{7}}{4}$일 때, $\\cos\\beta$의 값은? (단, $\\mathrm{O}$는 원점이고, 시초선은 $x$축의 양의 방향이다.)",
    "choices": [
      "$-\\frac{\\sqrt{7}}{3}$",
      "$-\\frac{4}{5}$",
      "$-\\frac{3}{4}$",
      "$-\\frac{\\sqrt{7}}{4}$",
      "$-\\frac{1}{2}$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{P}$가 제$1$사분면 위의 점이므로 $\\cos\\alpha > 0$이다.\n\n\n$$\\begin{aligned} \\cos\\alpha &= \\sqrt{1 - \\sin^2\\alpha} = \\sqrt{1 - \\frac{7}{16}} = \\frac{3}{4} \\end{aligned}$$\n\n\n점 $\\mathrm{Q}$는 점 $\\mathrm{P}$를 원점에 대하여 대칭이동한 점이므로 동경 $\\mathrm{OQ}$와 $\\mathrm{OP}$는 서로 일직선 위에서 반대 방향이다. 즉, $\\beta = \\alpha + (2n+1)\\pi$ ($n$은 정수)이므로\n\n\n$$\\cos\\beta = \\cos(\\alpha + \\pi) = -\\cos\\alpha = -\\frac{3}{4}$$\n\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "원점 대칭 동경의 각 관계와 제곱 항등식을 결합해 코사인 값을 구하는 2단계 문항이다.",
    "primaryMethod": "원점 대칭 동경의 관계 $\\beta=\\alpha+(2n+1)\\pi$에서 $\\cos\\beta=-\\cos\\alpha$를 얻고 $\\sin\\alpha=\\frac{\\sqrt{7}}{4}$로 $\\cos\\alpha=\\frac{3}{4}$을 구한다.",
    "decisiveStep": "원점 대칭 동경의 코사인 부호가 반대($\\cos\\beta=-\\cos\\alpha$)임을 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "동경의 대칭성과 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "일반각",
        "대칭성",
        "삼각함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "대칭성",
        "삼각함수의성질"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-COMP-LOG-QUAD"
    ],
    "content": "함수 $f(x)=\\log_a(x^2-8x+24)$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $a > 0$, $a \\ne 1$)\n\n\n<보기> (가) $a=2$일 때, $f(4)=3$이다. (나) $a \\ge 2$일 때, $a^3 \\le x^2-8x+24 \\le a^6$이면 함수 $f(x)$의 최댓값과 최솟값의 합은 $9$이다. (다) $a=\\frac{1}{2}$일 때, 함수 $f(x)$의 최댓값은 $3$이다.",
    "choices": [
      "(가), (나)",
      "(가)",
      "(가), (다)",
      "(나), (다)",
      "(가), (나), (다)"
    ],
    "answer": "①",
    "solution": "진수 $g(x) = x^2 - 8x + 24 = (x-4)^2 + 8$이므로 모든 실수 $x$에 대하여 $g(x) \\ge 8 > 0$이다.\n\n\n$$\\begin{aligned} \\text{(가) } & a=2\\text{일 때, } f(4) = \\log_2(16 - 32 + 24) = \\log_2 8 = 3 \\quad (\\text{참}) \\\\ \\text{(나) } & a \\ge 2 > 1\\text{이므로 } f(x) = \\log_a g(x)\\text{는 } g(x)\\text{가 증가할수록 커진다.} \\\\ & a^3 \\le g(x) \\le a^6\\text{이고 } a^3 \\ge 8\\text{이므로 최솟값은 } \\log_a a^3 = 3, \\text{ 최댓값은 } \\log_a a^6 = 6 \\\\ & \\text{따라서 최댓값과 최솟값의 합은 } 3 + 6 = 9 \\quad (\\text{참}) \\\\ \\text{(다) } & a = \\frac{1}{2} < 1\\text{이므로 } g(x)\\text{가 최소일 때 } f(x)\\text{가 최대이다.} \\\\ & g(x)\\text{의 최솟값이 } 8\\text{이므로 } f(x)\\text{의 최댓값은 } \\log_{\\frac{1}{2}} 8 = -3 \\ne 3 \\quad (\\text{거짓}) \\end{aligned}$$\n\n\n따라서 옳은 것은 (가), (나)이므로 정답은 ①이다.",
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
    "difficultyReason": "이차진수의 최솟값 $8$과 밑의 범위($a\\ge 2$ vs $a=1/2$)에 따른 최댓값·최솟값 변화를 모두 판별하는 3단계 문항이다.",
    "primaryMethod": "진수 $x^2-8x+24=(x-4)^2+8\\ge 8$의 치역을 구한 뒤 밑 $a>1$과 $0<a<1$일 때의 단조성을 구분해 세 보기를 판정한다.",
    "decisiveStep": "밑이 $\\frac{1}{2}$일 때 진수 최솟값 $8$에서 최댓값이 $\\log_{1/2}8=-3$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "합성 로그함수 진위 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "이차식"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "완전제곱식",
        "최댓값",
        "최솟값"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-027",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-SET-COMMONLOG"
    ],
    "content": "자연수 전체의 집합의 두 부분집합 $$A=\\left\\{15,\\ \\frac14+\\log\\sqrt[4]{a}\\right\\},\\quad B=\\{x\\in\\mathbb N\\mid x\\ge2\\log a\\}$$ 에 대하여 $n(A \\cap B)=1$이 되도록 하는 모든 양수 $a$의 값의 곱은?",
    "choices": [
      "$10^8$",
      "$10^9$",
      "$10^{10}$",
      "$10^{11}$",
      "$10^{12}$"
    ],
    "answer": "③",
    "solution": "$A$가 자연수 전체의 집합의 부분집합이므로 $\\frac{1}{4} + \\log\\sqrt[4]{a} = \\frac{1}{4} + \\frac{1}{4}\\log a$는 자연수여야 한다. 이 값을 자연수 $k$ ($k \\ge 1$)라 두면\n\n\n$$\\begin{aligned} \\frac{1}{4} + \\frac{1}{4}\\log a &= k \\\\ \\log a &= 4k - 1, \\quad 2\\log a = 8k - 2 \\end{aligned}$$\n\n\n이제 $n(A \\cap B) = 1$이 되는 자연수 $k$를 조사한다. 항상 $k < 8k - 2$ ($7k > 2$)이므로 원소 $k$는 $B$에 속하지 않는다. 따라서 원소 $15$만 $B$에 속해야 한다.\n\n\n$$\\begin{aligned} k = 1 &: ; 2\\log a = 6 \\le 15 \\implies A\\cap B = \\{15\\} \\quad (\\log a = 3) \\\\ k = 2 &: ; 2\\log a = 14 \\le 15 \\implies A\\cap B = \\{15\\} \\quad (\\log a = 7) \\\\ k \\ge 3 &: ; 2\\log a \\ge 22 > 15 \\implies A\\cap B = \\varnothing \\quad (\\text{불가}) \\end{aligned}$$\n\n\n따라서 가능한 $a$는 $10^3$, $10^7$이고, 모든 양수 $a$의 값의 곱은 $10^3 \\times 10^7 = 10^{10}$이다. 정답은 ③이다.",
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
    "difficultyReason": "부분집합 전제에서 로그식의 자연수 조건을 포착하고 교집합 원소 개수가 1이 되는 범위를 분류하는 심화 문항이다.",
    "primaryMethod": "$A\\subset\\mathbb{N}$ 조건에서 $k=\\frac{1}{4}+\\frac{1}{4}\\log a \\in \\mathbb{N}$으로 두고 $k < 8k-2 \\le 15$를 만족하는 $k=1, 2$를 찾는다.",
    "decisiveStep": "$A$가 자연수 집합의 부분집합이라는 조건으로 $\\log a=4k-1$을 이산화하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "집합과 상용로그"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "집합",
        "상용로그"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "경우분류",
        "부등식"
      ],
      "condition": [
        "자연수",
        "양수"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-011 ACTIVE PT/TPL 키 미확정",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_POWER",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-INV-TRIANGLE-AREA"
    ],
    "content": "$1 < 1+b < a$인 두 상수 $a$, $b$에 대하여 직선 $y=-x+a$가 두 곡선 $y=3^x+b$, $y=\\log_3(x-b)$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$, 직선 $y=-x+a$가 $x$축과 만나는 점을 $\\mathrm{C}$, 곡선 $y=3^x+b$가 $y$축과 만나는 점을 $\\mathrm{D}$, 곡선 $y=\\log_3(x-b)$가 $x$축과 만나는 점을 $\\mathrm{E}$라 하자. 점 $\\mathrm{B}$는 선분 $\\mathrm{AC}$를 $4:1$로 내분하고 삼각형 $\\mathrm{AOB}$의 넓이가 $48$일 때, 삼각형 $\\mathrm{DOE}$의 넓이는? (단, $\\mathrm{O}$는 원점)",
    "choices": [
      "$1$",
      "$\\frac{3}{2}$",
      "$2$",
      "$\\frac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "두 곡선 $y = 3^x + b$와 $y = \\log_3(x-b)$는 직선 $y = x$에 대하여 대칭이고, 직선 $y = -x + a$도 직선 $y = x$에 대하여 대칭이다. 점 $\\mathrm{A}(p, q)$ ($0 < p < q$)라 두면 $\\mathrm{B}(q, p)$, $\\mathrm{C}(a, 0)$이고 $p + q = a$이다.\n\n\n점 $\\mathrm{B}$가 선분 $\\mathrm{AC}$를 $4:1$로 내분하므로 $y$좌표의 내분식에서\n\n\n$$p = \\frac{4 \\cdot 0 + 1 \\cdot q}{4+1} = \\frac{q}{5} \\implies q = 5p$$\n\n\n삼각형 $\\mathrm{AOB}$의 넓이는 $\\frac{1}{2}|p^2 - q^2| = 48$이므로\n\n\n$$\\begin{aligned} \\frac{1}{2}(25p^2 - p^2) &= 12p^2 = 48 \\implies p = 2, ; q = 10, ; a = 12 \\end{aligned}$$\n\n\n점 $\\mathrm{A}(2, 10)$이 곡선 $y = 3^x + b$ 위의 점이므로 $10 = 3^2 + b \\implies b = 1$이다. ($1 < 2 < 12$ 만족) 따라서 $\\mathrm{D}(0, 3^0 + 1) = (0, 2)$, $\\mathrm{E}(2, 0)$이므로 삼각형 $\\mathrm{DOE}$의 넓이는\n\n\n$$\\frac{1}{2} \\times 2 \\times 2 = 2$$\n\n\n정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "지수곡선 y=3^x+b",
        "로그곡선 y=log_3(x-b)",
        "직선 y=-x+a",
        "교점 A, B, x절편 C, y절편 D, 원점 O"
      ],
      "reason": "발문에서 [그림]으로 제시된 지수·로그곡선과 직선의 교점 배치를 작도한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "대칭축 y=x 점선",
        "대칭 교점 A(p,q), B(q,p)",
        "x절편 C(a,0), y절편 D(0, 1+b)",
        "삼각형 넓이 관계 표기"
      ],
      "reason": "y=x 대칭성과 교점 A, B의 좌표를 이용해 넓이 비를 구하는 과정을 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 역함수 대칭성, 선분 내분점, 좌표 삼각형 넓이 공식을 모두 결합해 미지수를 역추적하는 최고난도 문항이다.",
    "primaryMethod": "역함수 대칭성으로 $\\mathrm{A}(p,q), \\mathrm{B}(q,p)$를 설정한 뒤 $4:1$ 내분 조건과 $\\triangle\\mathrm{AOB}=48$로 $p=2, q=10, b=1$을 구해 $\\triangle\\mathrm{DOE}$ 넓이를 계산한다.",
    "decisiveStep": "내분비 $q=5p$와 신발끈 공식 $12p^2=48$로 $\\mathrm{A}(2,10)$을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "역함수와 도형의 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "넓이"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "역함수",
        "대칭성",
        "내분"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP: H2-M1-RPM-020 high2-math1-algebra.json subUnitKey null",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-EQUILATERAL"
    ],
    "content": "$a > \\frac{9}{4}$인 실수 $a$와 양수 $b$에 대하여 $0 \\le x \\le 2a$에서 정의된 두 함수 $$f(x)=\\sin\\frac{\\pi x}{2a}, \\quad g(x)=b\\cos\\frac{\\pi\\left(x-\\frac{3}{2}\\right)}{a}$$ 이 있다. 직선 $y=-\\frac{b}{2}$가 곡선 $y=g(x)$와 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 곡선 $y=f(x)$ 위의 점 $\\mathrm{C}$에 대하여 삼각형 $\\mathrm{ABC}$가 한 변의 길이가 $3$인 정삼각형일 때, $a \\times b^2$의 값은?",
    "choices": [
      "$36$",
      "$54$",
      "$72$",
      "$81$",
      "$108$"
    ],
    "answer": "②",
    "solution": "방정식 $g(x) = -\\frac{b}{2}$에서 $\\cos\\frac{\\pi(x-\\frac{3}{2})}{a} = -\\frac{1}{2}$이다. $0 \\le x \\le 2a$에서 $-\\frac{3\\pi}{2a} \\le \\frac{\\pi(x-\\frac{3}{2})}{a} \\le 2\\pi - \\frac{3\\pi}{2a}$이고 $a > \\frac{9}{4}$이므로 두 교점 $\\mathrm{A}, \\mathrm{B}$는\n\n\n$$\\begin{aligned} \\frac{\\pi\\left(x - \\frac{3}{2}\\right)}{a} &= \\frac{2}{3}\\pi, ; \\frac{4}{3}\\pi \\\\ x_A &= \\frac{3}{2} + \\frac{2}{3}a, \\quad x_B = \\frac{3}{2} + \\frac{4}{3}a \\end{aligned}$$\n\n\n정삼각형 $\\mathrm{ABC}$의 한 변의 길이가 $3$이므로 $\\overline{\\mathrm{AB}} = \\frac{2}{3}a = 3 \\implies a = \\frac{9}{2}$이다. 이때 선분 $\\mathrm{AB}$의 중점의 $x$좌표는 $\\frac{3}{2} + a = 6$이므로 점 $\\mathrm{C}$의 $x$좌표는 $6$이다. 점 $\\mathrm{C}$가 곡선 $y = f(x)$ 위의 점이므로\n\n\n$$f(6) = \\sin\\frac{6\\pi}{9} = \\sin\\frac{2}{3}\\pi = \\frac{\\sqrt{3}}{2}$$\n\n\n정삼각형의 높이가 $\\frac{3\\sqrt{3}}{2}$이고 $\\mathrm{A}, \\mathrm{B}$의 $y$좌표가 $-\\frac{b}{2}$이므로\n\n\n$$\\frac{\\sqrt{3}}{2} - \\left(-\\frac{b}{2}\\right) = \\frac{3\\sqrt{3}}{2} \\implies b = 2\\sqrt{3}$$\n\n\n따라서 $a \\times b^2 = \\frac{9}{2} \\times 12 = 54$이다. 정답은 ②이다.",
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
    "difficultyReason": "주기·평행이동된 코사인 그래프의 교점 간격과 사인 그래프 위 꼭짓점의 높이 조건을 정삼각형 성질로 연결하는 고난도 문항이다.",
    "primaryMethod": "$\\cos\\frac{\\pi(x-3/2)}{a}=-\\frac{1}{2}$의 두 교점 간격 $\\frac{2}{3}a=3$으로 $a=\\frac{9}{2}$를 구하고 중점 $x=6$에서 $f(6)-(-\\frac{b}{2})=\\frac{3\\sqrt{3}}{2}$로 $b$를 결정한다.",
    "decisiveStep": "정삼각형의 대칭축 $x=6$에서 $f(6)$과 $y=-\\frac{b}{2}$의 높이 차가 $\\frac{3\\sqrt{3}}{2}$임을 세우는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "그래프와 도형 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "정삼각형"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "주기",
        "대칭성",
        "삼각방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-041",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_DERIVATION",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-EQUAL-SEGMENTS"
    ],
    "content": "양의 상수 $k$에 대하여 곡선 $y=\\log_2(-2x+k)$의 점근선을 $l_1$, 곡선 $y=\\log_4\\left(\\frac{x}{2}-2k\\right)$의 점근선을 $l_2$라 하자. 직선 $y=m$ ($m$은 상수)가 곡선 $y=\\log_2(-2x+k)$, 직선 $l_1$, 직선 $l_2$, 곡선 $y=\\log_4\\left(\\frac{x}{2}-2k\\right)$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$라 하자. $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}=\\overline{\\mathrm{CD}}$일 때, 두 수 $k$, $m$에 대하여 $k-m$의 값은?",
    "choices": [
      "$\\frac{55}{28}$",
      "$\\frac{57}{28}$",
      "$\\frac{59}{28}$",
      "$\\frac{15}{7}$",
      "$\\frac{61}{28}$"
    ],
    "answer": "②",
    "solution": "두 점근선은 각각 $l_1: x = \\frac{k}{2}$, $l_2: x = 4k$이므로 $\\overline{\\mathrm{BC}} = 4k - \\frac{k}{2} = \\frac{7}{2}k$이다. 직선 $y = m$과의 교점 $\\mathrm{A}, \\mathrm{D}$의 $x$좌표를 구하면\n\n\n$$\\begin{aligned} \\log_2(-2x_A + k) = m &\\implies x_A = \\frac{k - 2^m}{2} \\implies \\overline{\\mathrm{AB}} = \\frac{k}{2} - x_A = 2^{m-1} \\\\ \\log_4\\left(\\frac{x_D}{2} - 2k\\right) = m &\\implies x_D = 4k + 2 \\cdot 4^m \\implies \\overline{\\mathrm{CD}} = x_D - 4k = 2^{2m+1} \\end{aligned}$$\n\n\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$에서 $2^{m-1} = 2^{2m+1}$이므로 $m - 1 = 2m + 1$, 즉 $m = -2$이다. 이때 $\\overline{\\mathrm{AB}} = 2^{-3} = \\frac{1}{8}$이고 $\\overline{\\mathrm{BC}} = \\frac{7}{2}k = \\frac{1}{8}$이므로 $k = \\frac{1}{28}$이다.\n\n\n따라서 $k - m = \\frac{1}{28} - (-2) = \\frac{57}{28}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그곡선과 두 점근선으로 이루어진 사각형의 넓이 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "점근선 l_1: x=k/2, l_2: x=4k",
        "두 로그곡선과 수평선 y=m 교점 A, B, C, D",
        "가로 길이 BC=7k/2, AD 표기"
      ],
      "reason": "수평선 y=m과 두 점근선 및 곡선 교점들이 이루는 선분 길이를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 수평선 교점의 $x$좌표를 $m, k$로 표현해 지수방정식과 일차방정식을 연립하는 3단계 문항이다.",
    "primaryMethod": "두 점근선 간격 $\\frac{7}{2}k$와 $y=m$에서의 선분 길이 $\\overline{\\mathrm{AB}}=2^{m-1}$, $\\overline{\\mathrm{CD}}=2^{2m+1}$을 등치해 $m=-2, k=\\frac{1}{28}$을 구한다.",
    "decisiveStep": "$2^{m-1}=2^{2m+1}$에서 $m=-2$를 먼저 확정하고 $\\frac{7}{2}k=\\frac{1}{8}$로 $k$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "점근선과 선분 길이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "점근선",
        "직선"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "점근선",
        "지수방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SEMICIRCLE-LOG"
    ],
    "content": "선분 $\\mathrm{AB}$를 지름으로 하는 반원이 있다. 선분 $\\mathrm{AB}$의 중점을 $\\mathrm{O}$라 하고, 호 $\\mathrm{AB}$ 위의 한 점 $\\mathrm{P}$에 대하여 점 $\\mathrm{O}$에서 선분 $\\mathrm{AP}$에 내린 수선의 발을 $\\mathrm{Q}$, 점 $\\mathrm{P}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{R}$라 하자. $\\angle\\mathrm{PAB}=30^\\circ$이고 삼각형 $\\mathrm{QAO}$의 넓이가 $\\frac{3\\sqrt[4]{27}}{2}$일 때, $\\log_3(\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{BR}})$의 값은?",
    "choices": [
      "$\\frac{3}{2}$",
      "$\\frac{7}{4}$",
      "$2$",
      "$\\frac{9}{4}$",
      "$\\frac{5}{2}$"
    ],
    "answer": "④",
    "solution": "반원의 반지름을 $r$이라 하면 $\\overline{\\mathrm{AO}} = r$이고 직각삼각형 $\\mathrm{QAO}$에서 $\\angle\\mathrm{QAO} = 30^\\circ$이므로\n\n\n$$\\overline{\\mathrm{AQ}} = \\frac{\\sqrt{3}}{2}r, \\quad \\overline{\\mathrm{OQ}} = \\frac{1}{2}r$$\n\n\n삼각형 $\\mathrm{QAO}$의 넓이 조건에서\n\n\n$$\\begin{aligned} \\frac{1}{2} \\cdot \\frac{\\sqrt{3}}{2}r \\cdot \\frac{1}{2}r &= \\frac{\\sqrt{3}}{8}r^2 = \\frac{3\\sqrt[4]{27}}{2} = \\frac{3^{\\frac{7}{4}}}{2} \\\\ r^2 &= 4 \\cdot 3^{\\frac{5}{4}} \\end{aligned}$$\n\n\n한편 $\\mathrm{AB}$가 지름이므로 $\\angle\\mathrm{APB} = 90^\\circ$이고, 직각삼각형 $\\mathrm{APB}$의 닮음에서 $\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{BR}} = \\overline{\\mathrm{PR}}^2$이다. $\\overline{\\mathrm{AP}} = 2r\\cos 30^\\circ = \\sqrt{3}r$, $\\overline{\\mathrm{PR}} = \\overline{\\mathrm{AP}}\\sin 30^\\circ = \\frac{\\sqrt{3}}{2}r$이므로\n\n\n$$\\begin{aligned} \\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{BR}} &= \\overline{\\mathrm{PR}}^2 = \\frac{3}{4}r^2 = \\frac{3}{4} \\cdot 4 \\cdot 3^{\\frac{5}{4}} = 3^{\\frac{9}{4}} \\\\ \\therefore ; \\log_3(\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{BR}}) &= \\log_3 3^{\\frac{9}{4}} = \\frac{9}{4} \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_TRIANGLE",
      "elements": [
        "지름 AB와 중점 O인 반원",
        "호 AB 위 점 P (∠PAB=30°)",
        "O에서 AP에 내린 수선의 발 Q",
        "P에서 AB에 내린 수선의 발 R (직각 표식)"
      ],
      "reason": "발문에서 [그림]으로 제시된 반원과 수선의 발 Q, R 도형을 작도한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_TRIANGLE",
      "elements": [
        "반지름 AO=r",
        "직각삼각형 QAO (∠QAO=30°)",
        "직각삼각형 AQR (∠QRA=90°) 변의 길이 표기"
      ],
      "reason": "30°-60°-90° 직각삼각형 QAO와 AQR의 닮음 비로 선분 길이를 구한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원 지름의 원주각, $30^\\circ$ 직각삼각형 비, 닮음 $\\overline{\\mathrm{AR}}\\cdot\\overline{\\mathrm{BR}}=\\overline{\\mathrm{PR}}^2$과 유리수 지수 로그를 결합한 심화 문항이다.",
    "primaryMethod": "$\\triangle\\mathrm{QAO}$ 넓이에서 $r^2=4\\cdot 3^{5/4}$를 구하고 직각삼각형 $\\mathrm{APB}$의 닮음 관계 $\\overline{\\mathrm{AR}}\\cdot\\overline{\\mathrm{BR}}=\\overline{\\mathrm{PR}}^2=\\frac{3}{4}r^2$에 대입해 로그를 계산한다.",
    "decisiveStep": "직각삼각형 $\\mathrm{APB}$에서 $\\overline{\\mathrm{AR}}\\times\\overline{\\mathrm{BR}}=\\overline{\\mathrm{PR}}^2=\\frac{3}{4}r^2$을 포착하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "도형과 로그 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "반원",
        "직각삼각형",
        "넓이"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각비",
        "닮음",
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-INT"
    ],
    "content": "부등식 $2\\log_4(x-4) \\le \\frac{1}{2} + \\log_4(x+20)$를 만족시키는 모든 정수 $x$의 개수를 구하여라.",
    "choices": [],
    "answer": "$8$",
    "solution": "진수 조건에서 $x - 4 > 0$이고 $x + 20 > 0$이므로 $x > 4$이다. 주어진 부등식의 우변을 밑이 $4$인 하나의 로그로 합치면 $\\frac{1}{2} = \\log_4 2$이므로\n\n\n$$\\begin{aligned} \\log_4(x-4)^2 &\\le \\log_4{2(x+20)} \\end{aligned}$$\n\n\n밑이 $4 > 1$이므로 진수 사이의 부등식이 그대로 성립한다.\n\n\n$$\\begin{aligned} (x-4)^2 &\\le 2(x+20) \\\\ x^2 - 8x + 16 &\\le 2x + 40 \\\\ x^2 - 10x - 24 &\\le 0 \\\\ (x-12)(x+2) &\\le 0 \\implies -2 \\le x \\le 12 \\end{aligned}$$\n\n\n진수 조건 $x > 4$와의 공통 범위는 $4 < x \\le 12$이므로 정수 $x$는 $5, 6, 7, 8, 9, 10, 11, 12$의 $8$개이다.",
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
    "difficultyReason": "로그 계수 정리, 진수 조건, 이차부등식 해의 교집합과 정수 개수 세기를 모두 서술해야 하는 3단계 문항이다.",
    "primaryMethod": "진수 조건 $x>4$를 먼저 구한 뒤 $\\frac{1}{2}=\\log_4 2$로 우변을 합쳐 이차부등식 $(x-12)(x+2)\\le 0$을 푼다.",
    "decisiveStep": "이차부등식 해 $-2\\le x\\le 12$와 진수 조건 $x>4$의 교집합에서 정수 $8$개를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정수해 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "이차부등식",
        "연립부등식"
      ],
      "condition": [
        "정수",
        "진수조건"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-025",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RECIPROCAL-SYS"
    ],
    "content": "세 실수 $x$, $y$, $z$에 대하여 $5^x = 3$, $15^y = \\frac{1}{9}$, $\\frac{1}{p^z} = 27$이고 $\\frac{1}{x} + \\frac{2}{y} + \\frac{3}{z} = -2$일 때, 양수 $p$의 값을 구하여라.",
    "choices": [],
    "answer": "$3$",
    "solution": "$5^x = 3$, $15^y = 3^{-2}$, $p^{-z} = 3^3$에서 양변에 지수의 역수를 취하면\n\n\n$$\\begin{aligned} 5 &= 3^{\\frac{1}{x}} \\\\ 15^{-1} &= 3^{\\frac{2}{y}} \\\\ p^{-1} &= 3^{\\frac{3}{z}} \\end{aligned}$$\n\n\n세 식을 변끼리 모두 곱하면\n\n\n$$\\begin{aligned} 5 \\times \\frac{1}{15} \\times \\frac{1}{p} &= 3^{\\frac{1}{x} + \\frac{2}{y} + \\frac{3}{z}} = 3^{-2} \\\\ \\frac{1}{3p} &= \\frac{1}{9} \\implies p = 3 \\end{aligned}$$",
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
    "difficultyReason": "세 지수식의 우변을 공통 밑 $3$의 거듭제곱으로 통일해 지수의 합 조건을 대입하는 3단계 서술형 문항이다.",
    "primaryMethod": "세 등식을 각각 밑 $3$의 거듭제곱 $5=3^{1/x}, \\frac{1}{15}=3^{2/y}, \\frac{1}{p}=3^{3/z}$로 변형한 뒤 변끼리 곱해 $p=3$을 구한다.",
    "decisiveStep": "밑을 $3$으로 통일해 지수의 합 $\\frac{1}{x}+\\frac{2}{y}+\\frac{3}{z}=-2$를 곱셈으로 연결하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "지수 역수의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수",
        "등식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-005",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-QUAD-EXTREMUM"
    ],
    "content": "함수 $y = \\cos^2 x - \\sin x + 3$의 최댓값을 $M$, 최솟값을 $m$이라고 할 때, $M+m$의 값을 구하여라.",
    "choices": [],
    "answer": "$\\frac{25}{4}$",
    "solution": "$\\cos^2 x = 1 - \\sin^2 x$를 대입하고 $t = \\sin x$ ($-1 \\le t \\le 1$)로 치환한다.\n\n\n$$\\begin{aligned} y &= (1 - \\sin^2 x) - \\sin x + 3 \\\\ &= -t^2 - t + 4 = -\\left(t + \\frac{1}{2}\\right)^2 + \\frac{17}{4} \\end{aligned}$$\n\n\n$-1 \\le t \\le 1$에서 꼭짓점 $t = -\\frac{1}{2}$이 구간 안에 있으므로\n\n\n$$\\begin{aligned} M &= \\frac{17}{4} \\quad \\left(t = -\\frac{1}{2}\\text{일 때}\\right) \\\\ m &= -(1)^2 - 1 + 4 = 2 \\quad (t = 1\\text{일 때}) \\end{aligned}$$\n\n\n따라서 $M + m = \\frac{17}{4} + 2 = \\frac{25}{4}$이다.",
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
    "difficultyReason": "제곱 관계 치환 후 제한된 구간 $[-1,1]$에서 이차함수의 최댓값·최솟값을 구하는 2단계 문항이다.",
    "primaryMethod": "$\\cos^2 x=1-\\sin^2 x$로 통일하고 $t=\\sin x\\in[-1,1]$로 치환해 이차함수 $-(t+\\frac{1}{2})^2+\\frac{17}{4}$의 최댓값과 최솟값을 구한다.",
    "decisiveStep": "치환 구간 $[-1, 1]$에서 꼭짓점 $t=-\\frac{1}{2}$과 끝점 $t=1$의 함숫값을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "삼각함수의 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "합",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "치환",
        "완전제곱식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-042",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-LOG-COMB"
    ],
    "content": "등식 $\\log_5\\sin^2\\theta + \\log_{25}\\cos^4\\theta = \\log_5\\frac{1}{25}$이 성립할 때, $\\sin\\theta + \\cos\\theta$의 값을 구하여라. (단, $0 < \\theta < \\frac{\\pi}{2}$)",
    "choices": [],
    "answer": "$\\frac{\\sqrt{35}}{5}$",
    "solution": "$0 < \\theta < \\frac{\\pi}{2}$이므로 $\\sin\\theta > 0$, $\\cos\\theta > 0$이다. 밑을 $5$로 통일해 정리하면\n\n\n$$\\begin{aligned} \\log_5\\sin^2\\theta + \\log_{5^2}(\\cos^2\\theta)^2 &= \\log_5\\frac{1}{25} \\\\ \\log_5\\sin^2\\theta + \\log_5\\cos^2\\theta &= \\log_5\\frac{1}{25} \\\\ \\log_5(\\sin\\theta\\cos\\theta)^2 &= \\log_5\\frac{1}{25} \\end{aligned}$$\n\n\n따라서 $(\\sin\\theta\\cos\\theta)^2 = \\frac{1}{25}$이고 $\\sin\\theta\\cos\\theta > 0$이므로 $\\sin\\theta\\cos\\theta = \\frac{1}{5}$이다.\n\n\n$$\\begin{aligned} (\\sin\\theta + \\cos\\theta)^2 &= \\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta \\\\ &= 1 + 2 \\cdot \\frac{1}{5} = \\frac{7}{5} \\\\ \\therefore ; \\sin\\theta + \\cos\\theta &= \\sqrt{\\frac{7}{5}} = \\frac{\\sqrt{35}}{5} \\end{aligned}$$",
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
    "difficultyReason": "로그 밑 변환으로 $\\sin\\theta\\cos\\theta$ 값을 구한 뒤 제곱 항등식으로 $\\sin\\theta+\\cos\\theta$를 구하는 2단계 문항이다.",
    "primaryMethod": "밑이 $25=5^2$인 로그를 밑 $5$로 정리해 $\\sin\\theta\\cos\\theta=\\frac{1}{5}$을 구한 뒤 $(\\sin\\theta+\\cos\\theta)^2=1+2\\sin\\theta\\cos\\theta$에 대입한다.",
    "decisiveStep": "로그 합에서 $(\\sin\\theta\\cos\\theta)^2=\\frac{1}{25}$을 이끌어 내어 $\\sin\\theta+\\cos\\theta$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "로그와의 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "로그",
        "등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그",
        "곱셈공식"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  }
];
