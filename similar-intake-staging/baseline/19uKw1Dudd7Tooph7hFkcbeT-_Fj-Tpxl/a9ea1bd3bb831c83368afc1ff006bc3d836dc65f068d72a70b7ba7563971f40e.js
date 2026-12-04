/* 23_강남여고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_강남여고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_강남여고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_강남여고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_강남여고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-11-19",
  "round": 1
};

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
    "conceptClusterKey": "H15-M1-01-EXP-BASIC",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-BASIC"
    ],
    "content": "$\\{(-3)^2\\}^{\\frac{1}{2}} \\times \\left(5^{\\frac{1}{2}}\\right)^2$의 값은?",
    "choices": [
      "$-15$",
      "$15$",
      "$-5$",
      "$5$",
      "$45$"
    ],
    "answer": "②",
    "solution": "밑의 부호와 거듭제곱의 성질에 주의하여 각 인수를 계산한다.\n\n\n$$\\begin{aligned}\n\\{(-3)^2\\}^{\\frac{1}{2}} &= 9^{\\frac{1}{2}} = 3 \\\\\n\\left(5^{\\frac{1}{2}}\\right)^2 &= 5^1 = 5\n\\end{aligned}$$\n\n\n따라서 구하는 값은 $3 \\times 5 = 15$이다. 정답은 ②이다.",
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
    "difficultyReason": "기본적인 지수법칙 계산만으로 즉시 답을 구할 수 있는 문항이다.",
    "level": "하",
    "primaryMethod": "음수의 제곱을 양수로 먼저 계산한 뒤 유리수 지수법칙을 적용해 곱을 구한다.",
    "decisiveStep": "(-3)^2=9로 양수화한 뒤 9^(1/2)=3으로 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "high2-math1-algebra.json H2-M1-RPM-005 (FAMILY_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱"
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
    "conceptClusterKey": "H15-M1-05-TRIG-REL",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-REL"
    ],
    "content": "각 $\\theta$가 제$3$사분면의 각이고 $\\sin\\theta = -\\frac{3}{4}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$-\\frac{\\sqrt{7}}{3}$",
      "$-\\frac{3}{4}$",
      "$\\frac{\\sqrt{7}}{4}$",
      "$-\\frac{\\sqrt{7}}{4}$",
      "$\\frac{3}{4}$"
    ],
    "answer": "④",
    "solution": "각 $\\theta$가 제$3$사분면의 각이므로 $\\cos\\theta < 0$이다. 삼각함수의 상호관계 $\\sin^2\\theta + \\cos^2\\theta = 1$을 이용하면\n\n\n$$\\begin{aligned}\n\\cos^2\\theta &= 1 - \\sin^2\\theta = 1 - \\left(-\\frac{3}{4}\\right)^2 = 1 - \\frac{9}{16} = \\frac{7}{16} \\\\\n\\cos\\theta &= -\\sqrt{\\frac{7}{16}} = -\\frac{\\sqrt{7}}{4}\n\\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "삼각함수의 기본 항등식과 사분면 부호 판정만으로 해결되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "sin^2 theta + cos^2 theta = 1을 이용해 cos^2 theta를 구하고 제3사분면의 부호 조건으로 음의 값을 택한다.",
    "decisiveStep": "제3사분면에서 cos theta < 0임을 적용해 부호를 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "high2-math1-algebra.json H2-M1-RPM-032 (DIRECT_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-ARC-LEN",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-ARC-LEN"
    ],
    "content": "반지름의 길이가 $15\\,\\mathrm{cm}$이고 중심각의 크기가 $\\frac{3}{5}\\pi$인 부채꼴의 호의 길이는?",
    "choices": [
      "$9\\pi\\,\\mathrm{cm}$",
      "$10\\pi\\,\\mathrm{cm}$",
      "$11\\pi\\,\\mathrm{cm}$",
      "$12\\pi\\,\\mathrm{cm}$",
      "$15\\pi\\,\\mathrm{cm}$"
    ],
    "answer": "①",
    "solution": "반지름의 길이가 $r$, 중심각의 크기가 $\\theta$ (라디안)인 부채꼴의 호의 길이 $l$은 $l = r\\theta$이다.\n\n\n$$l = 15 \\times \\frac{3}{5}\\pi = 9\\pi\\,(\\mathrm{cm})$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 중심각으로 호의 길이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=15cm",
        "중심각 θ=3π/5",
        "호의 길이 l=9π 표기"
      ],
      "reason": "호의 길이 공식 l=rθ의 기하학적 대응을 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 호의 길이 공식에 수치를 직접 대입하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 호의 길이 공식 l = r*theta에 반지름 15와 중심각 3pi/5를 대입한다.",
    "decisiveStep": "호도법 공식 l = r*theta를 직접 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "high2-math1-algebra.json H2-M1-RPM-030 (DIRECT_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "호도법",
        "호"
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
    "conceptClusterKey": "H15-M1-02-LOG-BASE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-BASE"
    ],
    "content": "$7^{\\log_7 4 \\times \\log_4 11}$의 값은?",
    "choices": [
      "$4$",
      "$7$",
      "$8$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "지수의 곱을 로그의 밑변환 공식으로 정리하면 다음과 같다.\n\n\n$$\\begin{aligned}\n\\log_7 4 \\times \\log_4 11 &= \\log_7 4 \\times \\frac{\\log_7 11}{\\log_7 4} = \\log_7 11 \\\\\n7^{\\log_7 4 \\times \\log_4 11} &= 7^{\\log_7 11} = 11\n\\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그의 밑변환과 정의를 직접 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑변환 공식으로 log_7 4 * log_4 11을 log_7 11로 정리한 뒤 7^(log_7 11)=11을 적용한다.",
    "decisiveStep": "지수의 로그 곱을 밑 7인 단일 로그 log_7 11로 축약하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_CHANGE_BASE_TELESCOPING",
      "why": "high2-math1-algebra.json H2-M1-RPM-010 (FAMILY_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "거듭제곱"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "밑변환"
      ],
      "condition": []
    },
    "hold": ""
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
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXPFUNC-VAL",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-VAL"
    ],
    "content": "함수 $f(x)=3^{x+k}$에서 $f(2)=27$일 때, $f(-1)$의 값은? (단, $k$는 실수)",
    "choices": [
      "$\\frac{1}{9}$",
      "$\\frac{1}{3}$",
      "$1$",
      "$3$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$f(2) = 27$이므로 지수방정식을 풀면\n$$3^{2+k} = 27 = 3^3 \\implies 2 + k = 3 \\implies k = 1$$\n이다. 따라서 $f(x) = 3^{x+1}$이므로\n$$f(-1) = 3^{-1+1} = 3^0 = 1$$\n이다. 정답은 ③이다.",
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
    "difficultyReason": "주어진 함숫값 하나로 미정계수를 구해 다른 함숫값을 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "f(2)=27에서 지수 비교로 상수 k=1을 구한 뒤 x=-1을 대입해 함숫값을 계산한다.",
    "decisiveStep": "3^(2+k)=3^3으로부터 k=1을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑 통일"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-015 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-015 - 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-ASYMP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-ASYMP"
    ],
    "content": "함수 $y=\\log_2(3x-4)+5$의 그래프의 점근선이 함수 $y=\\log_2(3x-2)+1$의 그래프와 만나는 점의 좌표를 $(a, b)$라 할 때, $3ab$의 값은?",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "②",
    "solution": "함수 $y = \\log_2(3x-4) + 5$의 그래프의 점근선은 진수가 $0$이 되는 직선이므로\n$$3x - 4 = 0 \\implies x = \\frac{4}{3}$$\n이다. 이 직선과 함수 $y = \\log_2(3x-2) + 1$의 그래프가 만나는 점의 $y$좌표 $b$는\n$$b = \\log_2\\left(3 \\cdot \\frac{4}{3} - 2\\right) + 1 = \\log_2 2 + 1 = 1 + 1 = 2$$\n이다. 따라서 $(a, b) = \\left(\\frac{4}{3}, 2\\right)$이므로\n$$3ab = 3 \\times \\frac{4}{3} \\times 2 = 8$$\n이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 점근선과 다른 로그함수 그래프의 교점 좌표를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "점근선 x=4/3 수직 점선",
        "곡선 y=log_2(3x-2)+1",
        "교점 (4/3, 2) 표시"
      ],
      "reason": "점근선 x=4/3과 로그곡선의 교점 좌표를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 점근선 식과 교점 좌표를 연결하는 기본적인 중하위 문항이다.",
    "level": "하",
    "primaryMethod": "로그함수 y=log_2(3x-4)+5의 점근선 x=4/3을 구해 다른 로그함수에 대입하여 교점의 y좌표를 찾는다.",
    "decisiveStep": "진수 3x-4=0에서 점근선 x=4/3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json H2-M1-RPM-028 (DIRECT_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "식의값",
        "교점"
      ],
      "method": [
        "점근선"
      ],
      "condition": []
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-TRIG-VALUES",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-VALUES"
    ],
    "content": "$\\frac{\\tan\\left(-\\frac{7}{4}\\pi\\right)}{\\sin\\frac{4}{3}\\pi + \\cos\\frac{7}{6}\\pi}$의 값은?",
    "choices": [
      "$\\frac{\\sqrt{3}}{3}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$-\\frac{1}{3}$",
      "$-\\frac{\\sqrt{3}}{3}$",
      "$-\\frac{\\sqrt{2}}{2}$"
    ],
    "answer": "④",
    "solution": "각 삼각함수의 값을 각의 변환 성질로 계산하면 다음과 같다.\n\n\n$$\\begin{aligned}\n\\tan\\left(-\\frac{7}{4}\\pi\\right) &= \\tan\\left(-2\\pi + \\frac{\\pi}{4}\\right) = \\tan\\frac{\\pi}{4} = 1 \\\\\n\\sin\\frac{4}{3}\\pi &= \\sin\\left(\\pi + \\frac{\\pi}{3}\\right) = -\\sin\\frac{\\pi}{3} = -\\frac{\\sqrt{3}}{2} \\\\\n\\cos\\frac{7}{6}\\pi &= \\cos\\left(\\pi + \\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2}\n\\end{aligned}$$\n\n\n따라서 구하는 식의 값은\n$$\\frac{1}{-\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{3}}{2}} = \\frac{1}{-\\sqrt{3}} = -\\frac{\\sqrt{3}}{3}$$\n이다. 정답은 ④이다.",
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
    "difficultyReason": "세 개의 특수각 삼각함숫값을 각각 변환해 유리화까지 수행하는 표준 문항이다.",
    "level": "하",
    "primaryMethod": "일반각의 삼각함수 변환을 통해 tan(-7pi/4), sin(4pi/3), cos(7pi/6)의 특수각 값을 각각 계산한다.",
    "decisiveStep": "각 사분면 부호를 반영해 세 삼각함숫값을 정확히 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-033 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "유리화"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: H2-M1-RPM-033 - 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "conceptClusterKey": "H15-M1-03-EXPINEQ-APP",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPINEQ-APP"
    ],
    "content": "어느 호수의 수면에서 빛의 세기를 $I_0\\,\\mathrm{W/m^2}$, 수심이 $x\\,\\mathrm{m}$인 곳에서 빛의 세기를 $I\\,\\mathrm{W/m^2}$라 하면\n$$I = I_0\\left(\\frac{1}{2}\\right)^{\\frac{x}{5}}$$\n이 성립한다고 한다. 빛의 세기가 수면에서 빛의 세기의 $12.5\\%$ 이하가 되려면 수심은 최소 몇 $\\mathrm{m}$인가?",
    "choices": [
      "$15$",
      "$16$",
      "$18$",
      "$20$",
      "$25$"
    ],
    "answer": "①",
    "solution": "$I \\le 0.125 I_0 = \\frac{1}{8}I_0$이어야 하므로 양변을 $I_0$ ($>0$)으로 나누면\n\n\n$$\\begin{aligned}\n\\left(\\frac{1}{2}\\right)^{\\frac{x}{5}} &\\le \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3\n\\end{aligned}$$\n\n\n밑이 $\\frac{1}{2}$로 $0$과 $1$ 사이이므로 지수의 부등호 방향이 반대가 된다.\n$$\\frac{x}{5} \\ge 3 \\implies x \\ge 15$$\n따라서 수심은 최소 $15\\,\\mathrm{m}$이다. 정답은 ①이다.",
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
    "difficultyReason": "실생활 문장에서 지수부등식을 세우고 밑의 범위에 맞게 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "12.5%=1/8=(1/2)^3으로 변환한 뒤 밑이 1/2인 지수부등식의 부등호 방향을 반대로 바꿔 x의 최솟값을 구한다.",
    "decisiveStep": "밑 1/2 < 1이므로 x/5 >= 3으로 부등호 방향을 전환하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_EXPONENTIAL_DECAY_INVERSE_BOUND",
      "why": "high2-math1-algebra.json H2-M1-RPM-017 (FAMILY_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "지수부등식"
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
    "conceptClusterKey": "H15-M1-05-TRIG-IDENTITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-IDENTITY"
    ],
    "content": "두 자연수 $a$, $b$에 대하여\n$$\\frac{1+5\\sin\\theta}{1+\\sin\\theta} - \\frac{4}{1-\\sin\\theta} = a - \\frac{b}{\\cos^2\\theta}$$\n일 때, $ab$의 값은? (단, $\\theta \\ne \\frac{n\\pi}{2}$, $n$은 정수이다.)",
    "choices": [
      "$24$",
      "$32$",
      "$40$",
      "$48$",
      "$56$"
    ],
    "answer": "③",
    "solution": "$s = \\sin\\theta$라 두고 좌변을 통분하여 정리한다.\n\n\n$$\\begin{aligned}\n\\frac{1+5s}{1+s} - \\frac{4}{1-s} &= \\frac{(1+5s)(1-s) - 4(1+s)}{(1+s)(1-s)} \\\\\n&= \\frac{(1 + 4s - 5s^2) - (4 + 4s)}{1 - s^2} \\\\\n&= \\frac{-3 - 5s^2}{1 - s^2}\n\\end{aligned}$$\n\n\n$1 - s^2 = \\cos^2\\theta$이고 $s^2 = 1 - \\cos^2\\theta$이므로\n$$\\frac{-3 - 5(1 - \\cos^2\\theta)}{\\cos^2\\theta} = \\frac{5\\cos^2\\theta - 8}{\\cos^2\\theta} = 5 - \\frac{8}{\\cos^2\\theta}$$\n이다. 따라서 $a = 5$, $b = 8$이므로 $ab = 5 \\times 8 = 40$이다. 정답은 ③이다.",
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
    "difficultyReason": "통분 후 삼각함수의 제곱 관계를 이용해 식을 분리하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "분수식을 통분한 뒤 1-sin^2 theta = cos^2 theta를 적용해 분자를 cos^2 theta에 관한 식으로 정리한다.",
    "decisiveStep": "sin^2 theta = 1 - cos^2 theta를 대입해 상수항과 cos^2 theta 분수꼴로 분리하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "high2-math1-algebra.json H2-M1-RPM-034 (FAMILY_ACTIVE) 기준 매핑"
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
        "삼각함수의상호관계"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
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
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-06-TRIG-INEQ",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIG-INEQ"
    ],
    "content": "$0 \\le x < 2\\pi$일 때 두 부등식 $\\tan x > 0$, $2\\cos x + \\sqrt{3} < 0$을 모두 만족시키는 모든 $x$의 값의 범위가 $\\alpha < x < \\beta$이다. $\\beta - \\alpha$의 값은?",
    "choices": [
      "$\\frac{5}{6}\\pi$",
      "$\\frac{2}{3}\\pi$",
      "$\\frac{1}{2}\\pi$",
      "$\\frac{1}{3}\\pi$",
      "$\\frac{1}{6}\\pi$"
    ],
    "answer": "⑤",
    "solution": "$0 \\le x < 2\\pi$에서 각 부등식의 해를 구하면 다음과 같다.\n\n\n$$\\begin{aligned}\n\\tan x > 0 &\\implies 0 < x < \\frac{\\pi}{2} \\text{ 또는 } \\pi < x < \\frac{3\\pi}{2} \\\\\n2\\cos x + \\sqrt{3} < 0 &\\implies \\cos x < -\\frac{\\sqrt{3}}{2} \\implies \\frac{5\\pi}{6} < x < \\frac{7\\pi}{6}\n\\end{aligned}$$\n\n\n두 범위의 공통부분을 구하면\n$$\\pi < x < \\frac{7\\pi}{6}$$\n이므로 $\\alpha = \\pi$, $\\beta = \\frac{7\\pi}{6}$이다. 따라서\n$$\\beta - \\alpha = \\frac{7\\pi}{6} - \\pi = \\frac{\\pi}{6}$$\n이다. 정답은 ⑤이다.",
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
    "difficultyReason": "두 삼각부등식의 해를 구해 교집합 구간을 찾는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "0<=x<2pi 범위에서 tan x > 0과 cos x < -sqrt(3)/2의 해집합을 각각 구하고 교집합을 찾는다.",
    "decisiveStep": "제3사분면 범위 (pi, 3pi/2)와 (5pi/6, 7pi/6)의 교집합이 (pi, 7pi/6)임을 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-035 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각부등식"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "삼각부등식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-035 - 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-COS-PARAMS",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-COS-PARAMS"
    ],
    "content": "두 양수 $a$, $b$와 상수 $c$에 대하여 함수 $y=a\\cos\\{b\\pi(x-a)\\}+c$의 최댓값이 $5$, 최솟값이 $-1$이고 주기가 $4$일 때, $a+b+c$의 값은?",
    "choices": [
      "$5$",
      "$\\frac{11}{2}$",
      "$6$",
      "$\\frac{13}{2}$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$a > 0$이므로 함수 $y = a\\cos\\{b\\pi(x-a)\\} + c$의 최댓값과 최솟값은 각각 $a+c$, $-a+c$이다.\n\n\n$$\\begin{cases} a + c = 5 \\\\ -a + c = -1 \\end{cases}$$\n\n\n두 식을 연립하여 풀면 $2c = 4 \\implies c = 2$, $a = 3$이다.\n또한 $b > 0$이고 주기가 $4$이므로\n$$\\frac{2\\pi}{b\\pi} = \\frac{2}{b} = 4 \\implies b = \\frac{1}{2}$$\n이다. 따라서 $a + b + c = 3 + \\frac{1}{2} + 2 = \\frac{11}{2}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인함수의 최댓값, 최솟값, 주기로 계수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=3cos(π(x-3)/2)+2",
        "최댓값 y=5, 최솟값 y=-1, 중심선 y=2 점선",
        "주기 4 표기"
      ],
      "reason": "최댓값·최솟값으로부터 진폭과 중심선, 주기를 읽는 과정을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "원문의 그래프 읽기 단계를 최댓값·최솟값·주기 조건 해석으로 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "코사인 함수의 최댓값·최솟값 연립식에서 a, c를 구하고 주기 공식 2pi/(b*pi)=4에서 b를 결정한다.",
    "decisiveStep": "최댓값·최솟값에서 a=3, c=2를 얻고 주기에서 b=1/2를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high2-math1-algebra.json H2-M1-RPM-039 (DIRECT_BINDING_GAP): PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "주기"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각함수의성질",
        "연립일차방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-039 (DIRECT_BINDING_GAP) - exact curriculum+L1+L2 binding 없음"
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
    "conceptClusterKey": "H15-M1-06-TRIGEQ-COUNT",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIGEQ-COUNT"
    ],
    "content": "$0 \\le x < \\pi$일 때, 방정식 $\\cos 8x = \\frac{1}{2}$의 서로 다른 실근의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$t = 8x$로 치환하면 $0 \\le x < \\pi$에서 $0 \\le t < 8\\pi$이다.\n\n\n코사인함수 $y = \\cos t$의 주기는 $2\\pi$이므로 구간 $[0, 8\\pi)$에는 한 주기가 $4$번 반복된다.\n한 주기 $[0, 2\\pi)$ 안에서 방정식 $\\cos t = \\frac{1}{2}$의 해는 $t = \\frac{\\pi}{3}$, $\\frac{5\\pi}{3}$로 $2$개씩 존재한다.\n\n\n따라서 $0 \\le t < 8\\pi$에서 서로 다른 실근의 개수는 $4 \\times 2 = 8$개이다. 정답은 ④이다.",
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
    "difficultyReason": "치환 후 주기 개수로 삼각방정식의 실근 개수를 세는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "t=8x로 치환해 0<=t<8pi 범위에서 주기 2pi가 4번 반복됨을 이용해 cos t=1/2의 실근 개수를 구한다.",
    "decisiveStep": "구간 [0, 8pi)에 주기 2pi가 4개 들어있어 한 주기당 2개씩 총 8개임을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-036 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "치환",
        "주기"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-036 - 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "conceptClusterKey": "H15-M1-01-RADICAL-NAT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-NAT"
    ],
    "content": "$2 \\le n \\le 60$인 자연수 $n$에 대하여 $\\sqrt[4]{9} \\times \\sqrt[5]{16}$이 어떤 자연수의 $n$제곱근이 되도록 하는 자연수 $n$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "주어진 수를 소인수의 유리수 지수로 나타내면 다음과 같다.\n\n\n$$\\sqrt[4]{9} \\times \\sqrt[5]{16} = \\left(3^2\\right)^{\\frac{1}{4}} \\times \\left(2^4\\right)^{\\frac{1}{5}} = 3^{\\frac{1}{2}} \\cdot 2^{\\frac{4}{5}}$$\n\n\n이 값이 어떤 자연수 $M$의 $n$제곱근이 되려면 $\\left(3^{\\frac{1}{2}} \\cdot 2^{\\frac{4}{5}}\\right)^n = M$이 자연수여야 한다.\n$$3^{\\frac{n}{2}} \\cdot 2^{\\frac{4n}{5}} \\in \\mathbb{N}$$\n$2$와 $3$은 서로 다른 소수이므로 $\\frac{n}{2}$과 $\\frac{4n}{5}$가 모두 음이 아닌 정수여야 하고, $n \\ge 2$이므로 $n$은 $2$와 $5$의 공배수, 즉 $10$의 배수이어야 한다.\n\n\n$2 \\le n \\le 60$인 $10$의 배수는 $10, 20, 30, 40, 50, 60$으로 모두 $6$개이다. 정답은 ①이다.",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "유리수 지수 변환과 배수 판정을 결합하는 표준 중위 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 거듭제곱근의 곱을 3^(1/2)*2^(4/5)로 고친 뒤 n제곱이 자연수가 되도록 하는 공배수 조건을 구한다.",
    "decisiveStep": "n/2와 4n/5가 모두 정수가 되려면 n이 2와 5의 최소공배수 10의 배수여야 함을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
      "templateKey": "TPL_ROOT_INTEGER_EXPONENT_CASE_COUNT",
      "why": "high2-math1-algebra.json H2-M1-RPM-002 (DIRECT_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "지수법칙",
        "공배수"
      ],
      "condition": [
        "자연수",
        "범위"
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
    "conceptClusterKey": "H15-M1-02-LOG-COUNT",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-COUNT"
    ],
    "content": "자연수 $N$ ($1 \\le N \\le 100$)과 음이 아닌 두 정수 $\\alpha$, $\\beta$가\n$$\\frac{1}{2}\\log N = \\alpha\\log 2 + \\beta\\log 3$$\n을 만족시킬 때, 자연수 $N$의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "로그의 성질을 이용해 양변을 정리하면\n$$\\log \\sqrt{N} = \\log \\left(2^{\\alpha} \\cdot 3^{\\beta}\\right) \\implies \\sqrt{N} = 2^{\\alpha} 3^{\\beta}$$\n이므로 $N = \\left(2^{\\alpha} 3^{\\beta}\\right)^2$이다. $1 \\le N \\le 100$이므로 $1 \\le 2^{\\alpha} 3^{\\beta} \\le 10$을 만족하는 음이 아닌 정수 쌍 $(\\alpha, \\beta)$를 $\\beta$의 값에 따라 나누어 세면 다음과 같다.\n\n\n$$\\begin{aligned}\n\\beta = 0 \\text{일 때: } & 2^{\\alpha} \\le 10 \\implies \\alpha = 0, 1, 2, 3 \\quad (4\\text{개}) \\\\\n\\beta = 1 \\text{일 때: } & 3 \\cdot 2^{\\alpha} \\le 10 \\implies \\alpha = 0, 1 \\quad (2\\text{개}) \\\\\n\\beta = 2 \\text{일 때: } & 9 \\cdot 2^{\\alpha} \\le 10 \\implies \\alpha = 0 \\quad (1\\text{개})\n\\end{aligned}$$\n\n\n($\\beta \\ge 3$이면 $3^{\\beta} \\ge 27 > 10$이므로 불가능하다.) 각 쌍 $(\\alpha, \\beta)$에 대응하는 $N$의 값이 모두 다르므로 구하는 자연수 $N$의 개수는 $4 + 2 + 1 = 7$개이다. 정답은 ③이다.",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "로그 방정식 변형 후 지수 부등식을 만족하는 정수 쌍을 빠짐없이 세어야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "로그 등식을 N=(2^alpha * 3^beta)^2로 정리한 뒤 2^alpha * 3^beta <= 10인 음이 아닌 정수 쌍을 분류해 센다.",
    "decisiveStep": "sqrt(N) = 2^alpha * 3^beta <= 10으로 범위를 축소해 beta=0, 1, 2별 경우를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "high2-math1-algebra.json H2-M1-RPM-009 (DIRECT_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그",
        "성질",
        "경우분류"
      ],
      "condition": [
        "자연수",
        "정수",
        "범위"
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
    "conceptClusterKey": "H15-M1-05-RAY-ORIGIN-SYM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RAY-ORIGIN-SYM"
    ],
    "content": "제$1$사분면 위의 점 $\\mathrm{P}$에 대하여 점 $\\mathrm{P}$를 원점에 대하여 대칭이동한 점을 $\\mathrm{Q}$라 하자. 두 동경 $\\mathrm{OP}$, $\\mathrm{OQ}$가 나타내는 각을 각각 $\\alpha$, $\\beta$라 할 때, $\\sin\\alpha = \\frac{\\sqrt{5}}{5}$이면 $\\cos\\beta$의 값은? (단, $\\mathrm{O}$는 원점이고, 시초선은 $x$축의 양의 방향이다.)",
    "choices": [
      "$-\\frac{\\sqrt{5}}{5}$",
      "$-\\frac{\\sqrt{10}}{5}$",
      "$-\\frac{\\sqrt{15}}{5}$",
      "$-\\frac{3\\sqrt{5}}{5}$",
      "$-\\frac{2\\sqrt{5}}{5}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{P}$가 제$1$사분면 위에 있으므로 $\\cos\\alpha > 0$이다.\n$$\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\sqrt{1 - \\frac{5}{25}} = \\sqrt{\\frac{20}{25}} = \\frac{2\\sqrt{5}}{5}$$\n점 $\\mathrm{Q}$는 점 $\\mathrm{P}$를 원점에 대하여 대칭이동한 점이므로 동경 $\\mathrm{OQ}$가 나타내는 각 $\\beta$는 $\\beta = \\alpha + (2n+1)\\pi$ ($n$은 정수) 꼴이다. 따라서\n$$\\cos\\beta = \\cos(\\alpha + \\pi) = -\\cos\\alpha = -\\frac{2\\sqrt{5}}{5}$$\n이다. 정답은 ⑤이다.",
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
    "difficultyReason": "사분면 부호 판별과 원점 대칭 동경의 삼각함수 변환을 연결한 문항이다.",
    "level": "하",
    "primaryMethod": "원점 대칭인 두 동경의 관계 beta = alpha + (2n+1)pi를 이용해 cos beta = -cos alpha를 구한다.",
    "decisiveStep": "원점 대칭 동경에서 cos beta = -cos alpha가 성립함을 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
      "templateKey": "TPL_OPPOSITE_RAYS_GENERAL_ANGLE",
      "why": "high2-math1-algebra.json H2-M1-RPM-029 (DIRECT_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "점",
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "원점대칭",
        "삼각함수의상호관계"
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-COMP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGFUNC-COMP"
    ],
    "content": "함수 $f(x)=\\log_a(x^2-6x+18)$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $a > 0$, $a \\ne 1$)\n\n\n<보기>\n(가) $a=3$일 때, $f(3)=2$이다.\n(나) $a \\ge 3$일 때, $a^2 \\le x^2-6x+18 \\le a^4$이면 함수 $f(x)$의 최댓값과 최솟값의 합은 $6$이다.\n(다) $a=\\frac{1}{3}$일 때, 함수 $f(x)$의 최댓값은 $2$이다.",
    "choices": [
      "(가)",
      "(가), (나)",
      "(가), (다)",
      "(나), (다)",
      "(가), (나), (다)"
    ],
    "answer": "②",
    "solution": "진수 $x^2 - 6x + 18 = (x-3)^2 + 9 \\ge 9$이므로 모든 실수 $x$에서 함수 $f(x)$가 정의된다.\n\n\n(가) $a = 3$일 때 $f(3) = \\log_3(9 - 18 + 18) = \\log_3 9 = 2$이므로 참이다.\n\n\n(나) $a \\ge 3$이면 밑이 $1$보다 크므로 로그함수 $y = \\log_a t$는 증가함수이고, $a^2 \\ge 9$이므로 $x^2-6x+18$은 구간 $[a^2, a^4]$의 모든 값을 취할 수 있다. 따라서 $\\log_a(a^2) \\le f(x) \\le \\log_a(a^4)$, 즉 $2 \\le f(x) \\le 4$이므로 최댓값과 최솟값의 합은 $4 + 2 = 6$이다. 참이다.\n\n\n(다) $a = \\frac{1}{3}$이면 밑이 $0$과 $1$ 사이이므로 감소함수이다. 따라서 진수 $(x-3)^2+9$가 최솟값 $9$를 가질 때 함수 $f(x)$는 최댓값 $\\log_{\\frac{1}{3}} 9 = -2$를 갖는다. 그러므로 $2$가 아니어서 거짓이다.\n\n\n따라서 옳은 것은 (가), (나)이므로 정답은 ②이다.",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "이차식이 합성된 로그함수의 정의역과 단조성을 보기형으로 점검하는 문항이다.",
    "level": "중",
    "primaryMethod": "진수 x^2-6x+18=(x-3)^2+9 >= 9임을 확인하고 밑 a>1 및 0<a<1의 단조성에 따라 각 보기를 판별한다.",
    "decisiveStep": "a=1/3일 때 진수 최솟값 9에서 최댓값 log_(1/3) 9 = -2를 가짐을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
      "why": "high2-math1-algebra.json H2-M1-RPM-027 (FAMILY_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "이차함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "완전제곱식",
        "로그함수",
        "최댓값",
        "최솟값"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-02-SET-COMMONLOG",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-SET-COMMONLOG"
    ],
    "content": "자연수 전체의 집합의 두 부분집합\n$$A = \\left\\{10,\\, \\frac{1}{2}+\\log\\sqrt{a}\\right\\}, \\quad B = \\{x \\mid x \\ge 2\\log a\\}$$\n에 대하여 $n(A \\cap B) = 1$이 되도록 하는 모든 양수 $a$의 값의 곱은?",
    "choices": [
      "$10^6$",
      "$10^7$",
      "$10^8$",
      "$10^9$",
      "$10^{10}$"
    ],
    "answer": "④",
    "solution": "집합 $A$는 자연수 전체의 집합의 부분집합이므로 $n = \\frac{1}{2} + \\log\\sqrt{a}$는 자연수($n \\ge 1$)이어야 한다.\n\n\n$$\\begin{aligned}\n\\frac{1}{2} + \\frac{1}{2}\\log a &= n \\implies \\log a = 2n - 1 \\\\\n2\\log a &= 4n - 2\n\\end{aligned}$$\n\n\n$n(A \\cap B) = 1$이 되려면 $A$의 두 원소 중 정확히 하나만 $B$에 속해야 한다.\n만약 $n \\in B$라면 $n \\ge 4n - 2 \\implies 3n \\le 2$이므로 $n \\ge 1$인 자연수 $n$이 존재하지 않는다.\n\n\n따라서 $n \\notin B$이고 반드시 $10 \\in B$이어야 하며, 동시에 $n \\ne 10$이어야 한다.\n$$10 \\ge 2\\log a = 4n - 2 \\implies 4n \\le 12 \\implies n \\le 3$$\n가능한 자연수 $n$은 $n = 1, 2, 3$이고 모두 $10$과 다르다. 각각에 대응하는 $\\log a = 2n - 1$의 값은 $1, 3, 5$이므로 $a = 10^1, 10^3, 10^5$이다.\n\n\n따라서 모든 양수 $a$의 값의 곱은 $10^{1+3+5} = 10^9$이다. 정답은 ④이다.",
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
    "difficultyReason": "집합 조건과 자연수 조건을 결합해 상용로그 미지수 범위를 좁혀야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "A가 자연수 집합의 부분집합이므로 두 번째 원소를 자연수 n으로 두고 10 in B, n notin B 조건을 부등식으로 푼다.",
    "decisiveStep": "n >= 4n-2가 불가능함을 확인해 교집합 원소가 10뿐이어야 함을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-011 (RPM_ONLY): 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "집합",
        "상용로그"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "상용로그",
        "부등식"
      ],
      "condition": [
        "자연수",
        "양수"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-011 - 현재 ACTIVE에 안전한 대응 machine key 미확정"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-EXPLOG-LINE-AREA",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-EXPLOG-LINE-AREA"
    ],
    "content": "$2 < 2+b < a$인 두 상수 $a$, $b$에 대하여 직선 $y=-x+a$가 두 곡선 $y=2^x+b$, $y=\\log_2(x-b)$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$, 직선 $y=-x+a$가 $x$축과 만나는 점을 $\\mathrm{C}$, 곡선 $y=2^x+b$가 $y$축과 만나는 점을 $\\mathrm{D}$, 곡선 $y=\\log_2(x-b)$가 $x$축과 만나는 점을 $\\mathrm{E}$라 하자. 점 $\\mathrm{B}$는 선분 $\\mathrm{AC}$를 $5:2$로 내분하고 삼각형 $\\mathrm{AOB}$의 넓이가 $\\frac{45}{2}$일 때, 삼각형 $\\mathrm{DOE}$의 넓이는? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$8$",
      "$\\frac{17}{2}$",
      "$9$",
      "$\\frac{19}{2}$",
      "$10$"
    ],
    "answer": "①",
    "solution": "점 $\\mathrm{A}$의 $y$좌표를 $s$ ($s > 0$)라 하면 직선 $y = -x + a$ 위에 있으므로 $\\mathrm{A}(a-s, s)$이고, $\\mathrm{C}(a, 0)$이다.\n점 $\\mathrm{B}$는 선분 $\\mathrm{AC}$를 $5:2$로 내분하므로\n$$\\mathrm{B}\\left(\\frac{5a + 2(a-s)}{7},\\, \\frac{5 \\cdot 0 + 2s}{7}\\right) = \\left(a - \\frac{2}{7}s,\\, \\frac{2}{7}s\\right)$$\n이다. 삼각형 $\\mathrm{AOB}$의 넓이는 삼각형 $\\mathrm{AOC}$의 넓이의 $\\frac{5}{7}$이므로\n$$\\triangle\\mathrm{AOB} = \\frac{5}{7} \\times \\frac{1}{2} a s = \\frac{45}{2} \\implies a s = 63$$\n이다. 한편 점 $\\mathrm{A}$는 곡선 $y = 2^x + b$ 위에 있고 점 $\\mathrm{B}$는 곡선 $y = \\log_2(x-b)$ 위에 있으므로\n\n\n$$\\begin{aligned}\nb &= s - 2^{a-s} \\\\\na - \\frac{2}{7}s - b &= 2^{\\frac{2}{7}s}\n\\end{aligned}$$\n\n\n두 식을 변변 더하고 $a = \\frac{63}{s}$을 대입하면\n$$\\frac{63}{s} - \\frac{9}{7}s + 2^{\\frac{63}{s} - s} - 2^{\\frac{2}{7}s} = 0$$\n이다. $s > 0$에서 $\\frac{63}{s}$, $-\\frac{9}{7}s$, $2^{\\frac{63}{s}-s}$, $-2^{\\frac{2}{7}s}$은 모두 $s$가 증가할 때 감소하는 함수이므로 좌변 전체는 엄밀히 감소한다. 따라서 방정식의 양의 실근은 오직 하나뿐이다.\n$s = 7$을 대입하면 $9 - 9 + 2^2 - 2^2 = 0$이 성립하므로 $s = 7$, $a = 9$, $b = 7 - 2^2 = 3$이다. (조건 $2 < 2+3 < 9$도 만족한다.)\n\n\n따라서 $\\mathrm{D}(0, 2^0+3) = (0, 4)$, $\\mathrm{E}(3+2^0, 0) = (4, 0)$이므로 삼각형 $\\mathrm{DOE}$의 넓이는\n$$\\triangle\\mathrm{DOE} = \\frac{1}{2} \\times 4 \\times 4 = 8$$\n이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그 역함수 곡선과 직선의 교점 내분 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=2^x+b, y=log_2(x-b)",
        "직선 y=-x+a와 교점 A, B, x절편 C, y절편 D",
        "선분 AC 내분비 5:2 표기"
      ],
      "reason": "y=x 대칭성과 교점 A, B의 5:2 내분 조건을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점, 삼각형 넓이비, 지수·로그 연립방정식 및 단조성을 종합해야 하는 킬러 문항이다.",
    "level": "상",
    "primaryMethod": "선분 AC의 5:2 내분비와 삼각형 AOB의 넓이로 as=63을 얻고, 지수·로그함수의 단조성으로 방정식의 유일한 해 s=7을 구한다.",
    "decisiveStep": "좌변의 모든 항이 s>0에서 감소함수임을 이용해 s=7이 유일해임을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json H2-M1-RPM-028 (DIRECT_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "내분",
        "넓이",
        "대소비교"
      ],
      "condition": [
        "범위"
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
    "conceptClusterKey": "H15-M1-06-TRIG-EQUILATERAL",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-EQUILATERAL"
    ],
    "content": "$a > 3$인 실수 $a$와 양수 $b$에 대하여 $0 \\le x \\le 2a$에서 정의된 두 함수\n$$f(x)=\\sin\\frac{\\pi x}{2a}, \\quad g(x)=b\\cos\\frac{\\pi(x-2)}{a}$$\n가 있다. 직선 $y=-\\frac{b}{2}$가 곡선 $y=g(x)$와 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 곡선 $y=f(x)$ 위의 점 $\\mathrm{C}$에 대하여 삼각형 $\\mathrm{ABC}$가 한 변의 길이가 $4$인 정삼각형일 때, $a \\times b^2$의 값은?",
    "choices": [
      "$108$",
      "$135$",
      "$162$",
      "$189$",
      "$216$"
    ],
    "answer": "③",
    "solution": "$g(x) = -\\frac{b}{2}$에서 $b > 0$이므로 $\\cos\\frac{\\pi(x-2)}{a} = -\\frac{1}{2}$이다.\n$0 \\le x \\le 2a$ ($a > 3$)에서 $-\\frac{2\\pi}{a} \\le \\frac{\\pi(x-2)}{a} \\le 2\\pi - \\frac{2\\pi}{a}$이고, $a > 3$이므로 $\\frac{2\\pi}{a} < \\frac{2\\pi}{3}$이다. 따라서 두 교점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표는\n\n\n$$\\frac{\\pi(x-2)}{a} = \\frac{2\\pi}{3}, \\; \\frac{4\\pi}{3} \\implies x = 2 + \\frac{2a}{3}, \\; 2 + \\frac{4a}{3}$$\n\n\n이다. 선분 $\\mathrm{AB}$의 길이가 정삼각형의 한 변의 길이 $4$와 같으므로\n$$\\overline{\\mathrm{AB}} = \\left(2 + \\frac{4a}{3}\\right) - \\left(2 + \\frac{2a}{3}\\right) = \\frac{2a}{3} = 4 \\implies a = 6$$\n이다. 정삼각형 $\\mathrm{ABC}$의 꼭짓점 $\\mathrm{C}$의 $x$좌표는 선분 $\\mathrm{AB}$의 중점의 $x$좌표 $2 + a = 8$이고, 정삼각형의 높이는 $\\frac{\\sqrt{3}}{2} \\times 4 = 2\\sqrt{3}$이다.\n$f(8) = \\sin\\frac{8\\pi}{12} = \\sin\\frac{2\\pi}{3} = \\frac{\\sqrt{3}}{2} > 0$이고 $-\\frac{b}{2} < 0$이므로 점 $\\mathrm{C}$는 직선 $y = -\\frac{b}{2}$ 위쪽에 있다.\n$$f(8) = -\\frac{b}{2} + 2\\sqrt{3} = \\frac{\\sqrt{3}}{2} \\implies \\frac{b}{2} = \\frac{3\\sqrt{3}}{2} \\implies b = 3\\sqrt{3}$$\n\n\n따라서 $a \\times b^2 = 6 \\times (3\\sqrt{3})^2 = 6 \\times 27 = 162$이다. 정답은 ③이다.",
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
    "difficultyReason": "삼각함수의 대칭성과 정삼각형의 기하적 높이를 결합해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "g(x)=-b/2의 두 교점 거리 2a/3=4에서 a=6을 구하고, AB 중점의 x좌표 8에서의 f(8) 값과 정삼각형 높이 2sqrt(3)으로 b를 구한다.",
    "decisiveStep": "정삼각형의 대칭성에 의해 C의 x좌표가 AB의 중점 2+a=8임을 이용해 f(8)=-b/2+2sqrt(3) 식을 세우는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json H2-M1-RPM-041 (DIRECT_BINDING_GAP): PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "given": [
        "삼각함수",
        "정삼각형",
        "직선"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각방정식",
        "대칭성",
        "정삼각형"
      ],
      "condition": [
        "양수",
        "범위"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-041 (DIRECT_BINDING_GAP) - exact curriculum+L1+L2 binding 없음"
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-SEG",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-SEG"
    ],
    "content": "양의 상수 $k$에 대하여 곡선 $y=\\log_3(-3x+k)$의 점근선을 $l_1$, 곡선 $y=\\log_9\\left(\\frac{x}{3}-k\\right)$의 점근선을 $l_2$라 하자. 직선 $y=m$ ($m$은 상수)가 곡선 $y=\\log_3(-3x+k)$, 직선 $l_1$, 직선 $l_2$, 곡선 $y=\\log_9\\left(\\frac{x}{3}-k\\right)$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$라 하자. $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}=\\overline{\\mathrm{CD}}$일 때, 두 수 $k$, $m$에 대하여 $k-m$의 값은?",
    "choices": [
      "$\\frac{137}{72}$",
      "$\\frac{139}{72}$",
      "$\\frac{141}{72}$",
      "$\\frac{143}{72}$",
      "$\\frac{145}{72}$"
    ],
    "answer": "⑤",
    "solution": "두 곡선의 점근선은 각각 진수가 $0$이 되는 직선이므로\n$$l_1 : x = \\frac{k}{3}, \\quad l_2 : x = 3k$$\n이다. 직선 $y = m$과의 교점의 $x$좌표를 구하면\n$$\\begin{aligned}\n\\log_3(-3x + k) = m &\\implies -3x + k = 3^m \\implies x_A = \\frac{k}{3} - 3^{m-1} \\\\\n\\log_9\\left(\\frac{x}{3} - k\\right) = m &\\implies \\frac{x}{3} - k = 9^m \\implies x_D = 3k + 3 \\cdot 9^m = 3k + 3^{2m+1}\n\\end{aligned}$$\n이다. 또한 $x_B = \\frac{k}{3}$, $x_C = 3k$이므로 세 선분의 길이가 같다는 조건 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = \\overline{\\mathrm{CD}}$는 다음과 같다.\n$$3^{m-1} = 3k - \\frac{k}{3} = 3^{2m+1}$$\n$3^{m-1} = 3^{2m+1}$에서 $m - 1 = 2m + 1$, 즉 $m = -2$이다. 이를 $\\frac{8k}{3} = 3^{m-1}$에 대입하면\n$$\\frac{8k}{3} = 3^{-3} = \\frac{1}{27} \\implies k = \\frac{1}{72}$$\n이다. 따라서 $k - m = \\frac{1}{72} - (-2) = \\frac{145}{72}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그곡선과 두 점근선으로 이루어진 사각형의 넓이 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "점근선 l_1: x=k/3, l_2: x=3k",
        "두 로그곡선과 수평선 y=m 교점 A, B, C, D",
        "가로 길이 표기"
      ],
      "reason": "수평선 y=m과 두 점근선 및 곡선 교점들이 이루는 선분 길이를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 수평선 교점 좌표를 문자로 세워 지수방정식으로 m, k를 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 로그함수의 점근선과 수평선 y=m의 교점 x좌표를 구해 세 선분 길이 등식 3^(m-1)=8k/3=3^(2m+1)을 푼다.",
    "decisiveStep": "AB=CD 등식 3^(m-1)=3^(2m+1)로부터 m=-2를 먼저 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json H2-M1-RPM-028 (DIRECT_ACTIVE) 기준 매핑"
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
        "교점",
        "지수방정식"
      ],
      "condition": [
        "양수"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-05-CIRCLE-TRIG-LOG",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-05-CIRCLE-TRIG-LOG"
    ],
    "content": "선분 $\\mathrm{AB}$를 지름으로 하는 반원이 있다. 선분 $\\mathrm{AB}$의 중점을 $\\mathrm{O}$라 하고, 호 $\\mathrm{AB}$ 위의 한 점 $\\mathrm{P}$에 대하여 점 $\\mathrm{O}$에서 선분 $\\mathrm{AP}$에 내린 수선의 발을 $\\mathrm{Q}$, 점 $\\mathrm{P}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{R}$라 하자. $\\angle\\mathrm{PAB}=30^\\circ$이고 삼각형 $\\mathrm{QAO}$의 넓이가 $\\frac{3\\sqrt[4]{27}}{2}$일 때, $\\log_3(\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{BR}})$의 값은?",
    "choices": [
      "$\\frac{7}{4}$",
      "$2$",
      "$\\frac{9}{4}$",
      "$\\frac{5}{2}$",
      "$\\frac{11}{4}$"
    ],
    "answer": "③",
    "solution": "반원의 반지름의 길이를 $r$이라 하자. 직각삼각형 $\\mathrm{QAO}$에서 $\\overline{\\mathrm{OA}} = r$, $\\angle\\mathrm{QAO} = 30^\\circ$이므로\n$$\\overline{\\mathrm{AQ}} = r\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}r, \\quad \\overline{\\mathrm{OQ}} = r\\sin 30^\\circ = \\frac{1}{2}r$$\n이다. 삼각형 $\\mathrm{QAO}$의 넓이 조건을 적용하면\n\n\n$$\\begin{aligned}\n\\triangle\\mathrm{QAO} &= \\frac{1}{2} \\times \\frac{\\sqrt{3}}{2}r \\times \\frac{1}{2}r = \\frac{\\sqrt{3}}{8}r^2 = \\frac{3\\sqrt[4]{27}}{2} = \\frac{3 \\cdot 3^{\\frac{3}{4}}}{2} = \\frac{3^{\\frac{7}{4}}}{2} \\\\\nr^2 &= 4 \\cdot 3^{\\frac{7}{4} - \\frac{1}{2}} = 4 \\cdot 3^{\\frac{5}{4}}\n\\end{aligned}$$\n\n\n이다. 한편 이등변삼각형 $\\mathrm{OAP}$에서 $\\angle\\mathrm{OAP} = 30^\\circ$이므로 $\\angle\\mathrm{POB} = 60^\\circ$이고, 직각삼각형 $\\mathrm{OPR}$에서 $\\overline{\\mathrm{OR}} = r\\cos 60^\\circ = \\frac{1}{2}r$이다. 따라서\n$$\\overline{\\mathrm{AR}} = r + \\frac{1}{2}r = \\frac{3}{2}r, \\quad \\overline{\\mathrm{BR}} = r - \\frac{1}{2}r = \\frac{1}{2}r$$\n이므로\n$$\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{BR}} = \\frac{3}{4}r^2 = \\frac{3}{4} \\times 4 \\cdot 3^{\\frac{5}{4}} = 3^{\\frac{9}{4}}$$\n이다. 그러므로 $\\log_3(\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{BR}}) = \\log_3 3^{\\frac{9}{4}} = \\frac{9}{4}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_TRIANGLE",
      "elements": [
        "지름 AB와 중점 O인 반원",
        "호 AB 위 점 P (∠PAB=30°)",
        "O에서 AP에 내린 수선의 발 Q",
        "Q에서 AB에 내린 수선의 발 R (직각 표식)"
      ],
      "reason": "반원 위의 점 P와 수선의 발 Q, R 도형 조건을 제시한다."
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
    "difficultyReason": "원 안의 직각삼각형 삼각비와 거듭제곱근·로그 계산을 연계해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "반지름 r을 두고 직각삼각형 QAO의 넓이에서 r^2을 3의 거듭제곱으로 구한 뒤 AR*BR을 로그로 계산한다.",
    "decisiveStep": "r^2=4*3^(5/4)를 구한 뒤 AR*BR=(3/4)r^2=3^(9/4)로 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "high2-math1-algebra.json H2-M1-RPM-005 (FAMILY_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "반원",
        "삼각형",
        "수선의발"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각비",
        "로그",
        "지수법칙"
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
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGINEQ-BASIC",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGINEQ-BASIC"
    ],
    "content": "부등식 $2\\log_9(x-2) \\le \\frac{1}{2} + \\log_9(x+4)$를 만족시키는 모든 정수 $x$의 개수를 구하여라.",
    "choices": [],
    "answer": "$6$",
    "solution": "로그의 진수 조건에 의해 $x - 2 > 0$이고 $x + 4 > 0$이므로 $x > 2$이다.\n\n\n주어진 부등식의 밑을 $3$으로 통일하여 정리하면\n$$\\begin{aligned}\n2\\log_{3^2}(x-2) &\\le \\frac{1}{2} + \\log_{3^2}(x+4) \\\\\n\\log_3(x-2) &\\le \\log_3\\sqrt{3} + \\frac{1}{2}\\log_3(x+4) \\\\\n\\log_3(x-2) &\\le \\log_3\\sqrt{3(x+4)}\n\\end{aligned}$$\n이다. 밑이 $3 > 1$이므로 진수 사이의 부등식은\n$$x - 2 \\le \\sqrt{3(x+4)}$$\n이고, $x > 2$에서 양변이 모두 양수이므로 양변을 제곱해도 부등호 방향이 유지된다.\n$$\\begin{aligned}\n(x-2)^2 &\\le 3x + 12 \\\\\nx^2 - 4x + 4 &\\le 3x + 12 \\\\\nx^2 - 7x - 8 &\\le 0 \\\\\n(x-8)(x+1) &\\le 0 \\implies -1 \\le x \\le 8\n\\end{aligned}$$\n\n\n진수 조건 $x > 2$와 연립하면 $2 < x \\le 8$이다. 이 범위에 속하는 정수 $x$는 $3, 4, 5, 6, 7, 8$로 모두 $6$개이다.",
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
    "difficultyReason": "로그부등식의 밑 통일, 진수 조건, 이차부등식 풀이를 순서대로 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 x>2를 확인하고 밑 3으로 통일해 얻은 무리부등식을 양변 제곱해 이차부등식으로 푼다.",
    "decisiveStep": "밑 3으로 통일한 뒤 x>2 조건 아래 양변 제곱으로 x^2-7x-8<=0을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "high2-math1-algebra.json H2-M1-RPM-025 (DIRECT_ACTIVE) 기준 매핑"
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
        "밑변환",
        "진수조건",
        "이차부등식"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-RECIP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RECIP"
    ],
    "content": "세 실수 $x$, $y$, $z$에 대하여 $3^x = 7$, $21^y = \\frac{1}{49}$, $\\frac{1}{p^z} = 343$이고 $\\frac{1}{x} + \\frac{2}{y} + \\frac{3}{z} = -2$일 때, 양수 $p$의 값을 구하여라.",
    "choices": [],
    "answer": "$7$",
    "solution": "주어진 세 등식을 각각 밑이 $7$인 거듭제곱으로 나타내면 다음과 같다. ($343 = 7^3$)\n\n\n$$\\begin{aligned}\n3^x &= 7 \\implies 3 = 7^{\\frac{1}{x}} \\\\\n21^y &= 7^{-2} \\implies 21 = 7^{-\\frac{2}{y}} \\implies \\frac{1}{21} = 7^{\\frac{2}{y}} \\\\\np^{-z} &= 7^3 \\implies \\frac{1}{p} = 7^{\\frac{3}{z}}\n\\end{aligned}$$\n\n\n세 식을 변변 곱하면\n$$3 \\times \\frac{1}{21} \\times \\frac{1}{p} = 7^{\\frac{1}{x} + \\frac{2}{y} + \\frac{3}{z}} = 7^{-2} = \\frac{1}{49}$$\n이므로\n$$\\frac{1}{7p} = \\frac{1}{49} \\implies p = 7$$\n이다.",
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
    "difficultyReason": "역수 지수의 합을 만들기 위해 지수 식을 변형해 곱하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "세 지수 등식을 각각 밑 7의 역수 지수 꼴로 고친 뒤 변변 곱해 1/(7p)=7^(-2)에서 p를 구한다.",
    "decisiveStep": "21=7^(-2/y)와 1/p=7^(3/z)로 정리해 변변 곱으로 지수 합을 만드는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
      "why": "high2-math1-algebra.json H2-M1-RPM-006 (FAMILY_ACTIVE) 기준 매핑"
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
        "매개변수"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "실수",
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "H15-M1-06-TRIG-QUAD",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-QUAD"
    ],
    "content": "함수 $y = \\sin^2 x - \\cos x + 2$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값을 구하여라.",
    "choices": [],
    "answer": "$\\frac{17}{4}$",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$를 대입하고 $t = \\cos x$로 치환하면 $-1 \\le t \\le 1$이다.\n\n\n$$\\begin{aligned}\ny &= (1 - t^2) - t + 2 \\\\\n&= -t^2 - t + 3 \\\\\n&= -\\left(t + \\frac{1}{2}\\right)^2 + \\frac{13}{4}\n\\end{aligned}$$\n\n\n$-1 \\le t \\le 1$에서 꼭짓점 $t = -\\frac{1}{2}$이 구간에 포함되므로\n$$\\begin{aligned}\n\\text{최댓값 } M &= \\frac{13}{4} \\quad \\left(t = -\\frac{1}{2}\\text{일 때}\\right) \\\\\n\\text{최솟값 } m &= -(1)^2 - 1 + 3 = 1 \\quad (t = 1\\text{일 때})\n\\end{aligned}$$\n이다. 따라서 $M + m = \\frac{13}{4} + 1 = \\frac{17}{4}$이다.",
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
    "difficultyReason": "삼각함수 치환과 제한 범위 이차함수의 최대·최소를 결합한 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "sin^2 x = 1 - cos^2 x로 통일한 뒤 t=cos x (-1<=t<=1)로 치환해 이차함수의 최대·최소를 구한다.",
    "decisiveStep": "치환 범위 [-1, 1]에서 꼭짓점 t=-1/2과 양 끝점 t=1을 비교해 M, m을 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "high2-math1-algebra.json H2-M1-RPM-042 (DIRECT_BINDING_GAP): PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 없음"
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
        "완전제곱식",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP: H2-M1-RPM-042 (DIRECT_BINDING_GAP) - exact curriculum+L1+L2 binding 없음"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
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
    "conceptClusterKey": "H15-M1-05-TRIG-LOG-SUM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-LOG-SUM"
    ],
    "content": "등식 $\\log_3 \\sin^2\\theta + \\log_9 \\cos^4\\theta = \\log_3 \\frac{1}{9}$이 성립할 때, $\\sin\\theta + \\cos\\theta$의 값을 구하여라. (단, $0 < \\theta < \\frac{\\pi}{2}$)",
    "choices": [],
    "answer": "$\\frac{\\sqrt{15}}{3}$",
    "solution": "로그의 밑을 $3$으로 통일해 좌변을 정리하면\n$$\\log_3 \\sin^2\\theta + \\log_{3^2} \\cos^4\\theta = \\log_3 \\sin^2\\theta + \\log_3 \\cos^2\\theta = \\log_3\\left(\\sin^2\\theta \\cos^2\\theta\\right)$$\n이다. 따라서 주어진 등식은\n$$\\log_3\\left(\\sin^2\\theta \\cos^2\\theta\\right) = \\log_3 \\frac{1}{9} \\implies \\sin^2\\theta \\cos^2\\theta = \\frac{1}{9}$$\n이 된다. $0 < \\theta < \\frac{\\pi}{2}$이므로 $\\sin\\theta > 0$, $\\cos\\theta > 0$이고\n$$\\sin\\theta \\cos\\theta = \\frac{1}{3}$$\n이다. 따라서\n$$(\\sin\\theta + \\cos\\theta)^2 = \\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta = 1 + 2 \\times \\frac{1}{3} = \\frac{5}{3}$$\n이고, $\\sin\\theta + \\cos\\theta > 0$이므로\n$$\\sin\\theta + \\cos\\theta = \\sqrt{\\frac{5}{3}} = \\frac{\\sqrt{15}}{3}$$\n이다.",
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
    "difficultyReason": "로그의 밑변환과 삼각함수의 합·곱 관계식을 순차 연결하는 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "밑 3으로 로그를 합쳐 sin theta * cos theta = 1/3을 구한 뒤 (sin theta + cos theta)^2 = 1 + 2 sin theta cos theta에 대입한다.",
    "decisiveStep": "로그 등식에서 sin^2 theta cos^2 theta = 1/9을 얻고 1사분면 부호로 sin theta cos theta = 1/3을 택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "high2-math1-algebra.json H2-M1-RPM-034 (FAMILY_ACTIVE) 기준 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그",
        "삼각함수",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "삼각함수의상호관계",
        "곱셈공식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  }
];
