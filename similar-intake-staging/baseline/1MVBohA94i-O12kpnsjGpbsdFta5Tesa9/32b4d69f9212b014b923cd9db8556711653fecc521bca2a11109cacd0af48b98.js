/* 23_매산고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_매산고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_매산고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_매산고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_매산고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 20,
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-MUL",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-MUL"
    ],
    "content": "$5^6 \\times 5^{-5}$의 값은?",
    "choices": [
      "$\\frac{1}{5}$",
      "$5$",
      "$25$",
      "$\\frac{1}{25}$",
      "$1$"
    ],
    "answer": "②",
    "solution": "밑이 같은 거듭제곱의 곱에서는 지수를 더한다.\n$$5^6 \\times 5^{-5} = 5^{6 + (-5)} = 5^1 = 5$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "정수 지수법칙을 한 번만 적용하면 바로 계산되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "같은 밑 5의 거듭제곱 곱셈에서 지수법칙 5^6 * 5^(-5) = 5^(6-5)를 적용한다.",
    "decisiveStep": "지수 6과 -5를 더하여 5^1을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): 지수법칙을 적용해 거듭제곱 식의 값을 계산하는 문항"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-BASIC",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-BASIC"
    ],
    "content": "$\\log_3 81$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$81 = 3^4$이므로 로그의 정의에 의해\n$$\\log_3 81 = \\log_3 3^4 = 4$$\n이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "로그의 기본 정의만으로 즉시 답을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "진수 81을 밑 3의 거듭제곱 3^4로 고쳐 로그 값을 구한다.",
    "decisiveStep": "81=3^4으로부터 log_3 81=4를 바로 읽는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-007 (RPM_ONLY): 로그의 정의(로그와 지수 관계)로 값을 구하는 문항으로 현재 ACTIVE 대응 키 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-007: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-QUADRANT-SIGN",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-QUADRANT-SIGN"
    ],
    "content": "$\\sin\\theta > 0$, $\\cos\\theta > 0$을 만족시키는 각 $\\theta$는 제몇 사분면의 각인가?",
    "choices": [
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$4$사분면",
      "제$5$사분면"
    ],
    "answer": "①",
    "solution": "단위원 위에서 $\\cos\\theta$의 부호는 $x$좌표의 부호, $\\sin\\theta$의 부호는 $y$좌표의 부호와 같다.\n$\\cos\\theta > 0$, $\\sin\\theta > 0$이므로 동경 위의 점은 $x > 0$, $y > 0$인 제$1$사분면에 있다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인·코사인 부호 조건으로 동경의 사분면을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "단위원 및 제1사분면 동경 (cosθ>0, sinθ>0)"
      ],
      "reason": "제1사분면에서 x>0, y>0임을 단위원으로 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 사분면별 부호 정의만으로 바로 판정되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "sin theta > 0, cos theta > 0의 부호 조건에 대응하는 사분면을 판정한다.",
    "decisiveStep": "사인·코사인이 모두 양수인 사분면이 제1사분면임을 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "단위원"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-031 (RPM_ONLY): 단위원 위 삼각함수의 부호로 사분면을 판정하는 문항으로 현재 ACTIVE 대응 키 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "삼각함수"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-031: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-GRAPH-PROP",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-GRAPH-PROP"
    ],
    "content": "구간 $\\{x \\mid 0 \\le x < 2\\pi\\}$에서 정의된 세 함수 $y=\\sin x$, $y=\\cos x$, $y=\\tan x$의 그래프에 대한 설명으로 옳은 것은?",
    "choices": [
      "$y=\\sin x$의 그래프는 점 $(0, 1)$을 지난다.",
      "$y=\\cos x$의 그래프는 직선 $x=\\frac{\\pi}{2}$에 대하여 대칭이다.",
      "$y=\\tan x$의 그래프의 점근선은 직선 $x=n\\pi$ ($n$은 정수)이다.",
      "세 함수 중 주기가 $\\pi$인 함수는 $y=\\sin x$이다.",
      "$y=\\tan x$의 그래프는 원점을 지나고, 직선 $x=\\frac{\\pi}{2}$와 $x=\\frac{3\\pi}{2}$를 점근선으로 갖는다."
    ],
    "answer": "⑤",
    "solution": "각 선지를 세 삼각함수 그래프의 성질로 확인한다.\n\n\n① $x=0$일 때 $\\sin 0 = 0$이므로 $y=\\sin x$는 원점 $(0, 0)$을 지난다. (거짓)\n\n\n② $y=\\cos x$는 $x=\\pi$에 대하여 선대칭이고, 점 $\\left(\\frac{\\pi}{2}, 0\\right)$에 대하여 점대칭이다. (거짓)\n\n\n③ $y=\\tan x$의 점근선은 $x = n\\pi + \\frac{\\pi}{2}$ ($n$은 정수)이다. (거짓)\n\n\n④ $y=\\sin x$의 주기는 $2\\pi$이고, 주기가 $\\pi$인 함수는 $y=\\tan x$이다. (거짓)\n\n\n⑤ $\\tan 0 = 0$이므로 원점을 지나고, 구간 $[0, 2\\pi)$에서 점근선은 $x = \\frac{\\pi}{2}$와 $x = \\frac{3\\pi}{2}$이다. (참)\n\n\n따라서 옳은 것은 ⑤이다.",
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
    "difficultyReason": "세 기본 삼각함수 그래프의 핵심 특징을 선지별로 점검하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "사인·코사인·탄젠트 함수 그래프의 지나는 점, 대칭성, 주기, 점근선을 비교해 옳은 설명을 고른다.",
    "decisiveStep": "tan x의 원점 통과와 점근선 x=pi/2, 3pi/2 조건을 구별해 참을 판정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "기본 그래프",
      "l4": "tan"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "H2-M1-RPM-038 (DIRECT_BINDING_GAP): 기본 삼각함수 그래프의 점근선·대칭성·주기 성질을 판정하는 문항 (bindingStatus: MISSING)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "그래프"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "삼각함수",
        "주기",
        "점근선",
        "대칭성"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-038: bindingStatus MISSING / RPM_PRIMARY_MIGRATION_GAP)"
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-COMMONLOG-VAL",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMONLOG-VAL"
    ],
    "content": "$\\log 3.7 = 0.5682$일 때, $\\log 3700$의 값은?",
    "choices": [
      "$-2.4318$",
      "$1.5682$",
      "$3.5682$",
      "$2.5682$",
      "$4.5682$"
    ],
    "answer": "③",
    "solution": "$3700 = 3.7 \\times 10^3$이므로 상용로그의 성질을 적용하면\n$$\\log 3700 = \\log(3.7 \\times 10^3) = \\log 3.7 + \\log 10^3 = 0.5682 + 3 = 3.5682$$\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "상용로그의 자릿수와 정수 부분 성질만으로 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "3700을 3.7 * 10^3으로 분리한 뒤 상용로그의 정수 부분 3을 더해 계산한다.",
    "decisiveStep": "log 3700 = log 3.7 + 3으로 분해해 소수 부분을 보존하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 상용로그의 자릿수·정수 부분 성질을 적용하는 문항으로 현재 ACTIVE 대응 키 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "상용로그",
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-CHAIN",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-CHAIN"
    ],
    "content": "$\\log_3 7 \\times \\log_7 10 \\times \\log_{10} 81$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "밑변환 공식을 차례로 적용하면 다음과 같다.\n$$\\begin{aligned}\n\\log_3 7 \\times \\log_7 10 \\times \\log_{10} 81 &= \\frac{\\log 7}{\\log 3} \\times \\frac{\\log 10}{\\log 7} \\times \\frac{\\log 81}{\\log 10} \\\\\n&= \\frac{\\log 81}{\\log 3} = \\log_3 81 = \\log_3 3^4 = 4\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "밑변환 공식의 연쇄 약분 구조를 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "밑변환 공식으로 세 로그의 곱을 연쇄 약분해 log_3 81을 계산한다.",
    "decisiveStep": "상용로그 밑변환 후 분모·분자를 연쇄 약분해 log_3 81=4를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_CHANGE_BASE_TELESCOPING",
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 밑변환 공식으로 로그의 곱을 연쇄 약분해 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-ARC-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-ARC-ANGLE"
    ],
    "content": "반지름의 길이가 $4$이고 호의 길이가 $3$인 부채꼴의 중심각의 크기는?",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$",
      "$\\frac{4}{3}$"
    ],
    "answer": "④",
    "solution": "호도법에서 부채꼴의 반지름의 길이 $r$, 호의 길이 $l$, 중심각의 크기 $\\theta$ 사이에는 $l = r\\theta$가 성립한다.\n$r = 4$, $l = 3$을 대입하면\n$$3 = 4\\theta \\implies \\theta = \\frac{3}{4}$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 호의 길이로 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=4",
        "호의 길이 l=3",
        "중심각 θ=3/4 표기"
      ],
      "reason": "부채꼴의 호의 길이 공식 l=rθ의 대응 요소를 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 공식에 주어진 두 값을 바로 대입해 중심각을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "호의 길이 공식 l = r*theta에 r=4, l=3을 대입해 중심각 theta를 구한다.",
    "decisiveStep": "theta = l/r = 3/4을 직접 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "H2-M1-RPM-030 (DIRECT_ACTIVE): 호도법 공식 l=r*theta로 부채꼴 중심각을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "호",
        "길이"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-PROD",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-PROD"
    ],
    "content": "$\\sin\\theta + \\cos\\theta = \\frac{3}{4}$일 때, $32\\sin\\theta\\cos\\theta$의 값은?",
    "choices": [
      "$-14$",
      "$-7$",
      "$7$",
      "$14$",
      "$25$"
    ],
    "answer": "②",
    "solution": "주어진 등식의 양변을 제곱하고 $\\sin^2\\theta + \\cos^2\\theta = 1$을 이용한다.\n\n\n$$\\begin{aligned}\n(\\sin\\theta + \\cos\\theta)^2 &= \\left(\\frac{3}{4}\\right)^2 \\\\\n\\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta &= \\frac{9}{16} \\\\\n1 + 2\\sin\\theta\\cos\\theta &= \\frac{9}{16} \\\\\n2\\sin\\theta\\cos\\theta &= -\\frac{7}{16}\n\\end{aligned}$$\n\n\n따라서\n$$32\\sin\\theta\\cos\\theta = 16(2\\sin\\theta\\cos\\theta) = 16 \\times \\left(-\\frac{7}{16}\\right) = -7$$\n이다. 정답은 ②이다.",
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
    "difficultyReason": "삼각함수의 합을 제곱하여 곱을 구하는 전형적 중위 문항이다.",
    "level": "중",
    "primaryMethod": "sin theta + cos theta = 3/4의 양변을 제곱해 2 sin theta cos theta = -7/16을 구한다.",
    "decisiveStep": "sin^2 theta + cos^2 theta = 1을 대입해 곱의 값을 끌어내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): sin+cos 값에서 sin^2+cos^2=1을 이용해 sin*cos 곱을 구하는 문항"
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
        "삼각함수의상호관계",
        "곱셈공식"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-COS-PROP",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-COS-PROP"
    ],
    "content": "함수 $y = \\frac{1}{3}\\cos 4\\left(x - \\frac{\\pi}{6}\\right) + 2$의 주기를 $a$, 최댓값을 $M$, 최솟값을 $m$이라 할 때, $a \\times M \\times m$의 값은?",
    "choices": [
      "$\\frac{25}{18}\\pi$",
      "$\\frac{14}{9}\\pi$",
      "$\\frac{31}{18}\\pi$",
      "$\\frac{11}{6}\\pi$",
      "$\\frac{35}{18}\\pi$"
    ],
    "answer": "⑤",
    "solution": "$x$의 계수가 $4$이므로 함수의 주기 $a$는\n$$a = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$$\n이다. 또한 $-1 \\le \\cos 4\\left(x - \\frac{\\pi}{6}\\right) \\le 1$이므로\n$$\\begin{aligned}\nM &= \\frac{1}{3}(1) + 2 = \\frac{7}{3} \\\\\nm &= \\frac{1}{3}(-1) + 2 = \\frac{5}{3}\n\\end{aligned}$$\n이다. 따라서 구하는 곱은\n$$a \\times M \\times m = \\frac{\\pi}{2} \\times \\frac{7}{3} \\times \\frac{5}{3} = \\frac{35}{18}\\pi$$\n이다. 정답은 ⑤이다.",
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
    "difficultyReason": "평행이동된 코사인함수의 주기와 최대·최소를 읽어 곱하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "y=(1/3)cos 4(x-pi/6)+2에서 x 계수 4로 주기를, 진폭 1/3과 중심선 2로 최댓값·최솟값을 구한다.",
    "decisiveStep": "주기 a=pi/2와 M=7/3, m=5/3을 각각 구해 곱하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "H2-M1-RPM-039 (DIRECT_BINDING_GAP): 평행이동된 코사인함수의 주기·최대·최소를 구하는 문항 (bindingStatus: MISSING)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "곱",
        "주기",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "삼각함수",
        "주기"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-039: bindingStatus MISSING / RPM_PRIMARY_MIGRATION_GAP)"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXPFUNC-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-MAXMIN"
    ],
    "content": "정의역이 $\\{x \\mid -1 \\le x \\le 2\\}$일 때, 함수 $y = 2^{x-1} - 1$의 최댓값과 최솟값을 각각 $M$, $m$이라 하자. 이때 $8(M+m)$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "밑이 $2 > 1$이므로 함수 $y = 2^{x-1} - 1$은 정의역 $-1 \\le x \\le 2$에서 증가함수이다.\n따라서 오른쪽 끝 $x=2$에서 최댓값, 왼쪽 끝 $x=-1$에서 최솟값을 갖는다.\n\n\n$$\\begin{aligned}\nM &= 2^{2-1} - 1 = 2 - 1 = 1 \\\\\nm &= 2^{-1-1} - 1 = \\frac{1}{4} - 1 = -\\frac{3}{4}\n\\end{aligned}$$\n\n\n그러므로 $8(M+m) = 8\\left(1 - \\frac{3}{4}\\right) = 8 \\times \\frac{1}{4} = 2$이다. 정답은 ③이다.",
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
    "difficultyReason": "단일 지수함수의 닫힌구간 최대·최소를 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "밑이 2인 지수함수의 증가성을 이용해 구간 [-1, 2]의 양 끝점에서 최댓값 M과 최솟값 m을 구한다.",
    "decisiveStep": "x=2에서 M=1, x=-1에서 m=-3/4을 구해 8(M+m)을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-019 (FAMILY_BINDING_GAP): 닫힌구간 양 끝점에서 지수함수의 최댓값·최솟값을 구하는 문항 (bindingStatus: MISSING)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "정의역"
      ],
      "goal": [
        "식의값",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "지수함수"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": "FAMILY_BINDING_GAP (H2-M1-RPM-019: bindingStatus MISSING / RPM_PRIMARY_MIGRATION_GAP)"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "H15-M1-01-RADICAL-COUNT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-COUNT"
    ],
    "content": "$2 \\le n \\le 9$인 자연수 $n$과 $|m| \\le 4$인 정수 $m$에 대하여 $m$의 $n$제곱근 중 실수인 것의 개수를 $f(m, n)$이라 할 때, $f(m, n) = 1$을 만족시키는 모든 순서쌍 $(m, n)$의 개수는?",
    "choices": [
      "$34$",
      "$36$",
      "$38$",
      "$40$",
      "$42$"
    ],
    "answer": "④",
    "solution": "$n \\ge 2$일 때 실수 $m$의 $n$제곱근 중 실수인 것의 개수 $f(m, n)$은 다음과 같다.\n- $n$이 홀수이면 모든 실수 $m$에 대하여 $f(m, n) = 1$이다.\n- $n$이 짝수이면 $m > 0$일 때 $2$개, $m = 0$일 때 $1$개, $m < 0$일 때 $0$개이다.\n\n\n$2 \\le n \\le 9$인 자연수 $n$ 중 홀수는 $3, 5, 7, 9$ ($4$개), 짝수는 $2, 4, 6, 8$ ($4$개)이고, $|m| \\le 4$인 정수 $m$은 $-4, -3, \\ldots, 4$ ($9$개)이다.\n- $n$이 홀수일 때: 모든 $m$에 대해 $f(m, n) = 1$이므로 $4 \\times 9 = 36$개\n- $n$이 짝수일 때: $m = 0$일 때만 $f(0, n) = 1$이므로 $4 \\times 1 = 4$개\n\n\n따라서 구하는 순서쌍 $(m, n)$의 개수는 $36 + 4 = 40$개이다. 정답은 ④이다.",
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
    "difficultyReason": "n의 홀짝과 m의 부호·0 여부에 따라 실수 거듭제곱근 개수를 경우 분류해 세는 문항이다.",
    "level": "상",
    "primaryMethod": "n의 홀짝성과 m의 부호에 따른 실수인 n제곱근의 개수 표를 적용해 f(m,n)=1인 순서쌍을 센다.",
    "decisiveStep": "n이 홀수일 때 9개 전부, n이 짝수일 때 m=0만 1개씩 대응함을 분류해 합산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
      "templateKey": "TPL_ROOT_INTEGER_EXPONENT_CASE_COUNT",
      "why": "H2-M1-RPM-002 (DIRECT_ACTIVE): n의 홀짝성과 m의 부호에 따라 실수 거듭제곱근 개수를 분류해 세는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "순서쌍",
        "개수"
      ],
      "method": [
        "거듭제곱근",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-SYM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-SYM"
    ],
    "content": "$k > 0$인 실수 $k$에 대하여 두 함수 $y = \\log_2(x-k)$와 $y = \\log_2(-x-k)$의 그래프가 직선 $y=3$과 만나는 두 교점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 24$일 때, 실수 $k$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "직선 $y = 3$과 두 곡선의 교점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표를 각각 구하면 다음과 같다.\n\n\n$$\\begin{aligned}\n\\log_2(x_A - k) = 3 &\\implies x_A - k = 2^3 = 8 \\implies x_A = k + 8 \\\\\n\\log_2(-x_B - k) = 3 &\\implies -x_B - k = 2^3 = 8 \\implies x_B = -k - 8\n\\end{aligned}$$\n\n\n$k > 0$이므로 $x_A > 0 > x_B$이고, 두 점의 $y$좌표가 모두 $3$이므로\n$$\\overline{\\mathrm{AB}} = x_A - x_B = (k+8) - (-k-8) = 2k + 16$$\n이다. $\\overline{\\mathrm{AB}} = 24$이므로\n$$2k + 16 = 24 \\implies 2k = 8 \\implies k = 4$$\n이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 대칭인 두 로그곡선과 수평선의 교점 거리로 상수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_2(x-k), y=log_2(-x-k) (y축 대칭)",
        "수평선 y=3과 교점 A(k+8, 3), B(-k-8, 3)",
        "선분 AB=24 표기"
      ],
      "reason": "y축 대칭인 두 교점의 x좌표 차 2(k+8)=24임을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수평선과 두 대칭 로그함수의 교점 거리를 방정식으로 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "직선 y=3과의 두 교점 x좌표 x_A=k+8, x_B=-k-8을 구해 거리 2k+16=24에서 k를 구한다.",
    "decisiveStep": "두 로그함수의 y축 대칭성에서 선분 AB의 길이가 2k+16임을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 두 로그함수 그래프와 직선 y=3의 교점 거리를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "교점",
        "로그"
      ],
      "condition": [
        "실수",
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-NAT",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-NAT"
    ],
    "content": "자연수 $n$에 대하여 $\\log_4 \\frac{2n^4}{\\sqrt{n}}$의 값이 $40$ 이하의 자연수가 되도록 하는 자연수 $n$의 개수는?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$\\log_4 \\frac{2n^4}{\\sqrt{n}} = k$ ($k$는 $1 \\le k \\le 40$인 자연수)라 두면\n$$\\frac{2n^4}{n^{\\frac{1}{2}}} = 4^k \\implies 2n^{\\frac{7}{2}} = 2^{2k} \\implies n^{\\frac{7}{2}} = 2^{2k-1}$$\n이다. 양변을 제곱하면\n$$n^7 = 2^{4k-2}$$\n이므로 $n$은 $2$의 거듭제곱이어야 한다. $n = 2^t$ ($t$는 자연수)라 놓으면\n$$2^{7t} = 2^{4k-2} \\implies 7t = 4k - 2$$\n이다. $4k - 2$가 $7$의 배수여야 하므로 $k$를 $7$로 나눈 나머지에 따라 확인하면\n$$4k \\equiv 2 \\pmod{7} \\implies 2k \\equiv 1 \\equiv 8 \\pmod{7} \\implies k \\equiv 4 \\pmod{7}$$\n이다. $1 \\le k \\le 40$인 자연수 $k$는\n$$k = 4, 11, 18, 25, 32, 39$$\n로 모두 $6$개이며, 각 $k$에 대해 자연수 $t = \\frac{4k-2}{7}$와 $n = 2^t$가 유일하게 결정된다.\n\n\n따라서 구하는 자연수 $n$의 개수는 $6$개이다. 정답은 ⑤이다.",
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
    "difficultyReason": "로그 방정식을 지수 항등식으로 바꾼 뒤 배수·나머지 조건을 적용해야 하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "로그값을 자연수 k로 두고 n^7=2^(4k-2)를 얻은 뒤 4k-2가 7의 배수인 k<=40의 개수를 구한다.",
    "decisiveStep": "n=2^t를 대입해 7t=4k-2로부터 k ≡ 4 (mod 7)인 40 이하 자연수를 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-007 (RPM_ONLY): 로그와 지수 관계로 지수 등식 n^7=2^(4k-2)를 세워 자연수 개수를 구하는 문항으로 현재 ACTIVE 대응 키 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "지수법칙",
        "나머지",
        "배수"
      ],
      "condition": [
        "자연수",
        "범위"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-007: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-SIN-SYM-SUM",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-SIN-SYM-SUM"
    ],
    "content": "함수 $f(x) = \\sin\\pi x$ ($x \\ge 0$)의 그래프와 직선 $y = \\frac{3}{5}$이 만나는 점의 $x$좌표를 작은 것부터 차례로 $x_1, x_2, x_3, x_4, x_5$라 할 때, $f(x_1 + 2x_2 + 3x_3 + 4x_4 + 3x_5)$의 값은?",
    "choices": [
      "$\\frac{3}{5}$",
      "$-\\frac{3}{5}$",
      "$0$",
      "$\\frac{4}{5}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "함수 $f(x) = \\sin\\pi x$의 주기는 $\\frac{2\\pi}{\\pi} = 2$이다.\n$0 < \\alpha < \\frac{1}{2}$이고 $\\sin\\pi\\alpha = \\frac{3}{5}$인 $\\alpha$에 대하여, $x \\ge 0$에서 직선 $y = \\frac{3}{5}$과 만나는 처음 다섯 점의 $x$좌표는 주기와 대칭성에 의해 다음과 같다.\n$$x_1 = \\alpha, \\quad x_2 = 1 - \\alpha, \\quad x_3 = 2 + \\alpha, \\quad x_4 = 3 - \\alpha, \\quad x_5 = 4 + \\alpha$$\n\n\n이를 대입하여 가중합을 계산하면\n$$\\begin{aligned}\nx_1 + 2x_2 + 3x_3 + 4x_4 + 3x_5 &= \\alpha + 2(1-\\alpha) + 3(2+\\alpha) + 4(3-\\alpha) + 3(4+\\alpha) \\\\\n&= (2 + 6 + 12 + 12) + (1 - 2 + 3 - 4 + 3)\\alpha \\\\\n&= 32 + \\alpha\n\\end{aligned}$$\n이다. 따라서 구하는 값은\n$$f(32 + \\alpha) = \\sin(32\\pi + \\pi\\alpha) = \\sin\\pi\\alpha = \\frac{3}{5}$$\n이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인곡선과 수평선의 교점 x좌표들의 대칭성과 주기성을 이용하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=sin(πx) (주기 2, x>=0)",
        "수평선 y=3/5와 교점 x_1, x_2, x_3, x_4, x_5",
        "대칭축 x=1/2 및 주기 2 표기"
      ],
      "reason": "x_1+x_2=1 및 주기 2를 이용해 x_3, x_4, x_5를 표현함을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "사인함수의 주기와 대칭성을 이용한 다중 교점 가중합을 계산하는 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "주기 2인 y=sin(pi*x)와 y=3/5의 교점들을 alpha를 써서 표현하고 가중합 32+alpha의 함숫값을 구한다.",
    "decisiveStep": "x_1~x_5를 alpha와 1-alpha의 주기 이동으로 나타내어 가중합이 32+alpha로 간단히 되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-041 (DIRECT_BINDING_GAP): 사인함수 그래프와 직선의 교점 대칭성을 이용하는 문항 (bindingStatus: MISSING)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "교점"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "주기",
        "대칭성"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-041: bindingStatus MISSING / RPM_PRIMARY_MIGRATION_GAP)"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGINEQ-ABS",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGINEQ-ABS"
    ],
    "content": "부등식\n$$\\log_2(3-x)^2 - \\log_{\\sqrt{2}}(13-2x) \\le 0$$\n을 만족시키는 자연수 $x$의 값의 합은?",
    "choices": [
      "$9$",
      "$11$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "먼저 로그의 진수 조건을 구하면\n$$(3-x)^2 > 0 \\text{ 이고 } 13 - 2x > 0 \\implies x \\ne 3, \\; x < \\frac{13}{2}$$\n이다. $\\log_{\\sqrt{2}}(13-2x) = 2\\log_2(13-2x) = \\log_2(13-2x)^2$이므로 주어진 부등식은\n$$\\log_2(3-x)^2 \\le \\log_2(13-2x)^2$$\n이다. 밑이 $2 > 1$이므로 진수 사이의 부등식은 $(3-x)^2 \\le (13-2x)^2$이고, 양변의 진수 밑이 모두 양수일 때 즉 $|3-x| \\le 13-2x$와 같다. ($13-2x > 0$)\n\n\n자연수 $x$ ($x < \\frac{13}{2}, \\; x \\ne 3$)에 대해 경우를 나누어 확인하면:\n- $x < 3$일 때: $3 - x \\le 13 - 2x \\implies x \\le 10$ (자연수 $x = 1, 2$ 가능)\n- $x > 3$일 때: $x - 3 \\le 13 - 2x \\implies 3x \\le 16 \\implies x \\le \\frac{16}{3}$ (자연수 $x = 4, 5$ 가능)\n\n\n따라서 조건을 만족하는 자연수 $x$는 $1, 2, 4, 5$이고 그 합은 $1 + 2 + 4 + 5 = 12$이다. 정답은 ③이다.",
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
    "difficultyReason": "짝수 거듭제곱 진수의 조건(x!=3) 누락 여부가 정답을 가르는 로그부등식 문항이다.",
    "level": "상",
    "primaryMethod": "진수 조건 x!=3, x<13/2를 먼저 구한 뒤 밑 2로 통일해 |3-x|<=13-2x의 자연수 해를 찾는다.",
    "decisiveStep": "(3-x)^2 > 0에서 x=3을 제외하고 3<x<13/2 구간에서 x<=16/3을 풀어 4, 5를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 진수 조건과 밑 통일 부등식의 교집합으로 자연수 해를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "진수조건",
        "밑변환",
        "절댓값"
      ],
      "condition": [
        "자연수"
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
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-REAL",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-REAL"
    ],
    "content": "$16$의 네제곱근 중 실수인 것을 모두 구하시오.",
    "choices": [],
    "answer": "$-2, 2$",
    "solution": "$16$의 네제곱근 중 실수인 것은 방정식 $x^4 = 16$의 실근이다.\n$$x^4 - 16 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4) = 0$$\n이므로 실근은 $x = -2$ 또는 $x = 2$이다. 따라서 구하는 값은 $-2, 2$이다.",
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
    "difficultyReason": "짝수 거듭제곱근 중 실수인 것을 묻는 단답형 기초 문항이다.",
    "level": "하",
    "primaryMethod": "x^4=16을 인수분해하여 실수인 네제곱근 -2, 2를 모두 구한다.",
    "decisiveStep": "짝수 제곱근이므로 양수와 음수 두 개의 실근을 모두 적는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-001 (RPM_ONLY): n제곱근 중 실수인 것을 구하는 문항으로 현재 ACTIVE 대응 키 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "실근"
      ],
      "method": [
        "인수분해"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-001: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-RECIP-EQ",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-RECIP-EQ"
    ],
    "content": "$1$이 아닌 두 양수 $a, b$에 대하여 $\\log a = k\\log b$이고 $\\log_b a^3 + \\log_a b^6 = 11$을 만족시키는 모든 실수 $k$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$\\frac{11}{3}$",
    "solution": "$a, b$는 $1$이 아닌 양수이므로 $\\log a \\ne 0$, $\\log b \\ne 0$이고 밑변환 공식에 의해\n$$\\log_b a = \\frac{\\log a}{\\log b} = k \\quad (k \\ne 0)$$\n이다. 따라서 $\\log_a b = \\frac{1}{k}$이므로 주어진 방정식은 다음과 같다.\n\n\n$$\\begin{aligned}\n\\log_b a^3 + \\log_a b^6 &= 11 \\\\\n3\\log_b a + 6\\log_a b &= 11 \\\\\n3k + \\frac{6}{k} &= 11 \\\\\n3k^2 - 11k + 6 &= 0 \\\\\n(3k - 2)(k - 3) &= 0\n\\end{aligned}$$\n\n\n그러므로 $k = \\frac{2}{3}$ 또는 $k = 3$이다. 따라서 모든 실수 $k$의 값의 합은\n$$\\frac{2}{3} + 3 = \\frac{11}{3}$$\n이다.",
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
    "difficultyReason": "로그의 역수 관계 치환과 이차방정식 근의 합을 결합한 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "log_b a = k로 치환해 3k + 6/k = 11의 이차방정식을 풀어 모든 실수 k의 합을 구한다.",
    "decisiveStep": "log_a b = 1/k의 역수 관계를 이용해 k에 관한 이차방정식 3k^2-11k+6=0을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 밑변환 후 log_b a = k로 치환해 이차방정식을 푸는 문항"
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
        "합"
      ],
      "method": [
        "밑변환",
        "치환",
        "이차방정식"
      ],
      "condition": [
        "양수",
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGFUNC-ISO",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-ISO"
    ],
    "content": "제$1$사분면 위의 점 $\\mathrm{A}$의 $x$축 위로의 수선의 발을 점 $\\mathrm{B}(2, 0)$이라 하고, 함수 $f(x) = \\log_a x$ ($a > 1$)의 그래프 위의 한 점 $\\mathrm{C}$에 대하여 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$를 만족시킨다. 두 점 $\\mathrm{B}$, $\\mathrm{C}$의 중점 $\\mathrm{M}$에 대하여 $\\overline{\\mathrm{AM}} = 3$, $\\overline{\\mathrm{AB}} = 6$일 때, $a^{18}$의 값을 구하시오.",
    "choices": [],
    "answer": "$31 + 12\\sqrt{3}$",
    "solution": "점 $\\mathrm{A}$는 제$1$사분면 위에서 $\\mathrm{B}(2, 0)$을 수선의 발로 하고 $\\overline{\\mathrm{AB}} = 6$이므로 $\\mathrm{A}(2, 6)$이다.\n\n\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$인 이등변삼각형 $\\mathrm{ABC}$에서 $\\mathrm{M}$은 밑변 $\\mathrm{BC}$의 중점이므로 $\\mathrm{AM} \\perp \\mathrm{BC}$이다. 직각삼각형 $\\mathrm{ABM}$에서 피타고라스 정리에 의해\n$$\\overline{\\mathrm{BM}} = \\sqrt{\\overline{\\mathrm{AB}}^2 - \\overline{\\mathrm{AM}}^2} = \\sqrt{6^2 - 3^2} = \\sqrt{27} = 3\\sqrt{3}$$\n이다. 점 $\\mathrm{M}$의 좌표를 $(u, v)$라 하면 $\\overline{\\mathrm{AM}} = 3$, $\\overline{\\mathrm{BM}} = 3\\sqrt{3}$이므로\n$$\\begin{cases} (u-2)^2 + (v-6)^2 = 9 \\\\ (u-2)^2 + v^2 = 27 \\end{cases}$$\n이다. 아래 식에서 위 식을 빼면\n$$v^2 - (v-6)^2 = 18 \\implies 12v - 36 = 18 \\implies 12v = 54 \\implies v = \\frac{9}{2}$$\n이고, 이를 대입하면 $(u-2)^2 = 27 - \\frac{81}{4} = \\frac{27}{4}$이므로 $u = 2 \\pm \\frac{3\\sqrt{3}}{2}$이다.\n\n\n$\\mathrm{M}$은 $\\mathrm{B}(2, 0)$과 $\\mathrm{C}$의 중점이므로 점 $\\mathrm{C}$의 좌표는 $(2u-2, 2v) = (2 \\pm 3\\sqrt{3}, 9)$이다.\n점 $\\mathrm{C}$는 곡선 $y = \\log_a x$ ($a > 1$) 위에 있고 $y_C = 9 > 0$이므로 $x_C > 1$이어야 한다. ($2 - 3\\sqrt{3} < 0$이므로 불가능)\n따라서 $\\mathrm{C}(2 + 3\\sqrt{3}, 9)$이고,\n$$9 = \\log_a(2 + 3\\sqrt{3}) \\implies a^9 = 2 + 3\\sqrt{3}$$\n이다. 그러므로 구하는 값은\n$$a^{18} = \\left(a^9\\right)^2 = (2 + 3\\sqrt{3})^2 = 4 + 12\\sqrt{3} + 27 = 31 + 12\\sqrt{3}$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제1사분면 점과 로그곡선 위 점으로 이룬 이등변삼각형 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_a(x)",
        "점 A(2, 6), 수선의 발 B(2, 0)",
        "곡선 위 점 C (AB=AC=6)",
        "변 BC 중점 M 표시"
      ],
      "reason": "이등변삼각형 ABC와 수선의 발 B(2,0), 중점 M의 기하학적 배치를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형 중선 성질, 두 원의 교점 좌표 연립, 로그함수 치역 부호를 종합해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "이등변삼각형 ABC의 중선 AM 수직 성질로 BM=3sqrt(3)을 구한 뒤 M의 좌표 연립방정식에서 C의 좌표를 결정한다.",
    "decisiveStep": "y_C=9>0과 밑 a>1로부터 x_C>1을 판별해 C=(2+3sqrt(3), 9)를 유일 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 로그함수 그래프 위 점의 좌표를 기하 조건과 연립해 결정하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "given": [
        "로그함수",
        "점",
        "중점"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "이등변삼각형",
        "피타고라스정리",
        "연립이차방정식"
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
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-06-TRIG-MOD4",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIG-MOD4"
    ],
    "content": "$10 \\le n \\le 99$인 자연수 $n$과 $1 \\le x \\le n$인 실수 $x$에 대하여 방정식 $\\sin\\frac{x\\pi}{2} = 0$을 만족시키는 서로 다른 실근의 개수를 $f(n)$이라 하고, 연립방정식\n$$\\begin{cases} \\sin\\frac{x\\pi}{2} = 0 \\\\ \\cos\\frac{x\\pi}{2} = 1 \\end{cases}$$\n을 만족시키는 서로 다른 실근의 개수를 $g(n)$이라 하자. $f(n) = 2g(n)$일 때, 자연수 $n$의 최댓값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$97$",
    "solution": "$1 \\le x \\le n$에서 $\\sin\\frac{x\\pi}{2} = 0$이 되려면 $\\frac{x\\pi}{2} = k\\pi$ ($k$는 자연수), 즉 $x = 2k$이어야 한다. 따라서 $2k \\le n$인 자연수 $k$의 개수는\n$$f(n) = \\left\\lfloor\\frac{n}{2}\\right\\rfloor$$\n이다. (여기서 $\\lfloor t \\rfloor$는 $t$보다 크지 않은 최대의 정수이다.)\n\n\n한편 연립방정식에서는 $x = 2k$일 때 $\\cos(k\\pi) = 1$이어야 하므로 $k$는 짝수이어야 한다. 즉 $x = 4m$ ($m$은 자연수) 꼴이므로 $4m \\le n$인 자연수 $m$의 개수는\n$$g(n) = \\left\\lfloor\\frac{n}{4}\\right\\rfloor$$\n이다.\n\n\n자연수 $n$을 $4$로 나눈 나머지에 따라 $n = 4q, 4q+1, 4q+2, 4q+3$ ($q$는 정수)으로 나누어 $f(n)$과 $2g(n)$을 비교하면:\n- $n = 4q$: $f(n) = 2q$, $2g(n) = 2q$ (성립)\n- $n = 4q+1$: $f(n) = 2q$, $2g(n) = 2q$ (성립)\n- $n = 4q+2$: $f(n) = 2q+1$, $2g(n) = 2q$ (불성립)\n- $n = 4q+3$: $f(n) = 2q+1$, $2g(n) = 2q$ (불성립)\n\n\n따라서 $f(n) = 2g(n)$이 성립하려면 $n$을 $4$로 나눈 나머지가 $0$ 또는 $1$이어야 한다. $10 \\le n \\le 99$ 범위에서 $99 = 4 \\times 24 + 3$이므로 조건을 만족하는 가장 큰 자연수 $n$은 $4 \\times 24 + 1 = 97$이다.",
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
    "difficultyReason": "삼각방정식의 해집합을 정수 배수로 환원한 뒤 나머지 분류로 최댓값을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "두 방정식의 실근 개수 f(n)=[n/2], g(n)=[n/4]를 구한 뒤 n을 4로 나눈 나머지 4가지 경우로 f(n)=2g(n)을 판별한다.",
    "decisiveStep": "n=4q, 4q+1, 4q+2, 4q+3으로 분류해 나머지가 0 또는 1일 때만 등식이 성립함을 보이는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-036 (RPM_ONLY): 주기 구간 [1, n]에서 삼각방정식 실근 개수를 세는 문항으로 현재 ACTIVE 대응 키 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "삼각방정식"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "삼각방정식",
        "경우분류",
        "가우스기호"
      ],
      "condition": [
        "자연수",
        "범위"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-036: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-COS-MIN-PROD",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-COS-MIN-PROD"
    ],
    "content": "점 $(0, 0)$을 지나는 함수 $y = a\\cos(bx+c)$의 그래프의 일부분과 $x$축에 평행한 직선 $l$이 제$1$사분면에서 만나는 두 점의 $x$좌표가 $3$, $9$이다. 네 직선 $l$, $x=3$, $x=9$, $y=0$으로 둘러싸인 영역의 넓이가 $18\\sqrt{2}$일 때, 세 양수 $a, b, c$의 곱 $abc$의 최솟값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\frac{3\\pi^2}{4}$",
    "solution": "네 직선 $l$, $x=3$, $x=9$, $y=0$으로 둘러싸인 도형은 가로의 길이가 $9 - 3 = 6$인 직사각형이다. 직선 $l$을 $y = h$ ($h > 0$)라 하면 넓이가 $18\\sqrt{2}$이므로\n$$6h = 18\\sqrt{2} \\implies h = 3\\sqrt{2}$$\n이다.\n\n\n함수 $y = a\\cos(bx+c)$의 그래프가 원점 $(0, 0)$을 지나고 $a > 0$이므로 $\\cos c = 0$이다. $c > 0$이므로\n$$c = \\frac{(2m+1)\\pi}{2} \\quad (m\\text{은 음이 아닌 정수})$$\n이다. 또한 $x = 3$과 $x = 9$에서 함숫값이 모두 $h = 3\\sqrt{2} > 0$으로 같으므로 $\\cos(3b+c) = \\cos(9b+c) = \\frac{3\\sqrt{2}}{a} > 0$이다.\n\n\n$u = 3b+c$, $v = 9b+c$라 하면 $\\cos u = \\cos v$에서 $v - u = 2r\\pi$ 또는 $u + v = 2r\\pi$ ($r$은 정수)이다.\n- 만약 $v - u = 6b = 2r\\pi$이면 $3b = r\\pi$이므로 $\\cos(3b+c) = \\cos(r\\pi+c) = \\pm\\cos c = 0$이 되어 $h > 0$에 모순이다.\n- 따라서 $u + v = 2c + 12b = 2r\\pi$, 즉 $c + 6b = r\\pi$ ($r$은 정수)이어야 한다.\n\n\n$c = \\frac{(2m+1)\\pi}{2}$를 대입하면\n$$6b = r\\pi - \\frac{(2m+1)\\pi}{2} = \\frac{(2r - 2m - 1)\\pi}{2} \\implies b = \\frac{(2k-1)\\pi}{12} \\quad (k = r - m)$$\n이고 $b > 0$이므로 $k$는 양의 정수이다. 이때 $3b + c = r\\pi - 3b$이므로\n$$\\cos(3b+c) = \\cos(r\\pi - 3b) = (-1)^r \\cos\\left(\\frac{(2k-1)\\pi}{4}\\right) > 0$$\n이어야 한다. 어느 경우든 $|\\cos 3b| = \\frac{\\sqrt{2}}{2}$이므로\n$$a \\cdot \\frac{\\sqrt{2}}{2} = 3\\sqrt{2} \\implies a = 6$$\n이다. 이제 $k$의 값에 따라 $abc = 6bc$의 최솟값을 구하면:\n\n\n**(i) $k = 1$일 때**\n$b = \\frac{\\pi}{12}$이고 $\\cos\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2} > 0$이므로 $(-1)^r > 0$, 즉 $r$은 짝수이다.\n$m = r - k = r - 1$은 홀수이고 $m \\ge 0$이므로 $m$의 최솟값은 $m = 1$이다.\n따라서 $c$의 최솟값은 $\\frac{3\\pi}{2}$이고 이때\n$$abc = 6 \\times \\frac{\\pi}{12} \\times \\frac{3\\pi}{2} = \\frac{3\\pi^2}{4}$$\n이다.\n\n\n**(ii) $k \\ge 2$일 때**\n$b \\ge \\frac{3\\pi}{12} = \\frac{\\pi}{4}$이고 $c \\ge \\frac{\\pi}{2}$이므로 ($k=2$일 때도 $\\cos\\frac{3\\pi}{4} < 0$에서 $r$이 홀수, $m=r-2$가 홀수가 되어 $c \\ge \\frac{3\\pi}{2}$)\n$$abc = 6bc \\ge 6 \\times \\frac{\\pi}{4} \\times \\frac{\\pi}{2} = \\frac{3\\pi^2}{4}$$\n이다. ($k=2$에서는 $abc \\ge \\frac{9\\pi^2}{4}$, $k \\ge 3$에서는 $b \\ge \\frac{5\\pi}{12}$이므로 $abc \\ge \\frac{5\\pi^2}{4} > \\frac{3\\pi^2}{4}$)\n\n\n따라서 구하는 $abc$의 최솟값은 $\\frac{3\\pi^2}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인 그래프와 수평선으로 둘러싸인 직사각형 넓이 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "원점 통과 코사인 곡선 y=a*cos(bx+c)",
        "수평선 y=h와 제1사분면 교점 x=3, x=9",
        "직사각형 (x=3, x=9, y=0, y=h) 넓이 18sqrt(2) 표시"
      ],
      "reason": "대칭축 x=6과 교점 x=3, 9, 높이 h=3sqrt(2)의 관계를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 위상 조건, 대칭성 방정식, 정수 부호 제한을 모두 추적해 최솟값을 증명해야 하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "원점 통과 조건으로 c=(2m+1)pi/2를 얻고 x=3, 9의 대칭성 c+6b=r*pi로 b와 a=6을 결정해 k별 abc의 최솟값을 비교한다.",
    "decisiveStep": "cos(3b+c)>0의 부호 조건으로 k=1일 때 r이 짝수, m=r-1이 홀수여서 최소 c=3pi/2가 됨을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-041 (DIRECT_BINDING_GAP): 코사인함수 그래프와 수평 직선의 교점 대칭성으로 최솟값을 구하는 문항 (bindingStatus: MISSING)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "직사각형"
      ],
      "goal": [
        "최솟값",
        "곱"
      ],
      "method": [
        "대칭성",
        "삼각방정식",
        "경우분류"
      ],
      "condition": [
        "양수",
        "정수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-041: bindingStatus MISSING / RPM_PRIMARY_MIGRATION_GAP)"
  }
];
