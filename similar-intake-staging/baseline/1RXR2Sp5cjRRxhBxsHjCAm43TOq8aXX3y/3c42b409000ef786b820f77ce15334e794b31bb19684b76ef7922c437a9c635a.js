/* 23_매산고_1학기_중간_고2_수학I_유사2 */
window.examTitle = "23_매산고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "23_매산고_1학기_중간_고2_수학I_유사2";
window.examMeta = {
  "stem": "23_매산고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/23_매산고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 20,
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
    "content": "$7^5 \\times 7^{-4}$의 값은?",
    "choices": [
      "$\\frac{1}{7^9}$",
      "$\\frac{1}{7^4}$",
      "$\\frac{1}{7}$",
      "$1$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "같은 밑을 갖는 거듭제곱의 곱에서는 지수를 더한다. $$\\begin{aligned} 7^5 \\times 7^{-4} &= 7^{5 + (-4)} \\ &= 7^1 \\ &= 7 \\end{aligned}$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "정수 지수의 덧셈만으로 즉시 값이 구해지는 기초 계산 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 7로 같은 거듭제곱의 곱셈에서 지수법칙 7^5 × 7^(-4) = 7^(5-4)를 적용한다.",
    "decisiveStep": "지수 5와 -4를 더하여 7^1 = 7을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): 정수 지수법칙을 적용해 거듭제곱 곱의 값을 구하는 문항"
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
    "content": "$\\log_5 125$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$\\frac{5}{2}$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$125 = 5^3$이므로 로그의 정의에 의해 $$\\begin{aligned} \\log_5 125 &= \\log_5 5^3 \\ &= 3 \\end{aligned}$$ 이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "진수를 밑의 거듭제곱으로 고치면 바로 답이 나오는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "진수 125를 밑 5의 거듭제곱 5^3으로 바꾸어 로그의 값을 구한다.",
    "decisiveStep": "125 = 5^3으로부터 log_5 125 = 3임을 바로 읽는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-007 (RPM_ONLY): 로그의 정의를 이용해 값을 구하는 기초 문항"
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
    "content": "$\\sin\\theta < 0$, $\\cos\\theta > 0$을 만족시키는 각 $\\theta$는 제몇 사분면의 각인가?",
    "choices": [
      "제$4$사분면",
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$5$사분면"
    ],
    "answer": "①",
    "solution": "단위원 위에서 $\\cos\\theta$의 부호는 $x$좌표의 부호, $\\sin\\theta$의 부호는 $y$좌표의 부호와 같다. $\\cos\\theta > 0$, $\\sin\\theta < 0$이므로 동경 위의 점은 $x > 0$, $y < 0$인 제$4$사분면에 있다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인·코사인 부호 조건으로 동경의 사분면을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "단위원 및 제4사분면 동경 (cosθ>0, sinθ<0)"
      ],
      "reason": "제4사분면에서 x>0, y<0임을 단위원으로 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분면별 삼각함수의 부호 정의만으로 바로 판별되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "sin theta < 0, cos theta > 0인 부호 조건에 해당하는 사분면을 판정한다.",
    "decisiveStep": "코사인이 양수이고 사인이 음수인 사분면이 제4사분면임을 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "단위원"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-031 (RPM_ONLY): 삼각함수의 부호로 동경의 사분면을 판정하는 문항"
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
        "사분면"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-BASIC-GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-BASIC-GRAPH"
    ],
    "content": "구간 ${x \\mid 0 \\le x < 2\\pi}$에서 정의된 세 함수 $y=\\sin x$, $y=\\cos x$, $y=\\tan x$의 그래프에 대한 설명으로 옳은 것은?",
    "choices": [
      "$y=\\sin x$의 그래프는 직선 $x=\\pi$에 대하여 대칭이다.",
      "$y=\\cos x$의 그래프는 원점을 지난다.",
      "$y=\\tan x$의 치역은 ${y \\mid -1 \\le y \\le 1}$이다.",
      "$세 함수 중 주기가 $\\pi$인 함수는 $y=\\cos x$이다.$",
      "$y=\\cos x$의 그래프는 직선 $x=\\pi$에 대하여 대칭이고, 최댓값은 $1$, 최솟값은 $-1$이다."
    ],
    "answer": "⑤",
    "solution": "각 선지를 세 삼각함수 그래프의 성질로 확인한다. ① $y=\\sin x$의 그래프는 점 $(\\pi, 0)$에 대하여 대칭이다. (거짓) ② $x=0$일 때 $\\cos 0 = 1$이므로 $y=\\cos x$는 점 $(0, 1)$을 지난다. (거짓) ③ $y=\\tan x$의 치역은 실수 전체의 집합이다. (거짓) ④ $y=\\cos x$의 주기는 $2\\pi$이고, 주기가 $\\pi$인 함수는 $y=\\tan x$이다. (거짓) ⑤ $y=\\cos x$의 그래프는 직선 $x=\\pi$에 대하여 대칭이며, 최댓값 $1$, 최솟값 $-1$을 갖는다. (참) 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "세 기본 삼각함수의 그래프 개형과 기본 성질만 알면 즉시 판정할 수 있다.",
    "level": "하",
    "primaryMethod": "세 기본 삼각함수 y=sin x, y=cos x, y=tan x의 대칭성·주기·치역을 비교하여 참인 진술을 고른다.",
    "decisiveStep": "y=cos x가 직선 x=pi 대칭이고 치역이 [-1, 1]임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "기본 그래프",
      "l4": "sin·cos"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-037 (DIRECT_BINDING_GAP): 기본 삼각함수 그래프의 성질을 판별하는 문항"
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
        "대칭성",
        "주기"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-037)"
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
    "conceptClusterKey": "H15-M1-02-COMMON-LOG",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG"
    ],
    "content": "$\\log 6.4 = 0.8062$일 때, $\\log 6400$의 값은?",
    "choices": [
      "$2.8062$",
      "$3.8062$",
      "$1.8062$",
      "$0.8062$",
      "$-2.1938$"
    ],
    "answer": "②",
    "solution": "$6400 = 6.4 \\times 10^3$이므로 상용로그의 성질에 의해 $$\\begin{aligned} \\log 6400 &= \\log(6.4 \\times 10^3) \\ &= \\log 6.4 + \\log 10^3 \\ &= 0.8062 + 3 \\ &= 3.8062 \\end{aligned}$$ 이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "진수를 유효숫자와 10의 거듭제곱으로 분리하는 단일 연산 문항이다.",
    "level": "하",
    "primaryMethod": "6400을 6.4 × 10^3으로 분해하여 log 6400 = log 6.4 + 3을 계산한다.",
    "decisiveStep": "10^3에 해당하는 정수 부분 3을 소수 부분 0.8062에 더하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 상용로그의 정수 부분과 소수 부분을 이용해 값을 구하는 문항"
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
    "conceptClusterKey": "H15-M1-02-BASE-CHANGE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-BASE-CHANGE"
    ],
    "content": "$\\log_2 3 \\times \\log_3 11 \\times \\log_{11} 32$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "밑의 변환 공식을 적용해 상용로그로 바꾸어 약분한다. $$\\begin{aligned} \\log_2 3 \\times \\log_3 11 \\times \\log_{11} 32 &= \\frac{\\log 3}{\\log 2} \\times \\frac{\\log 11}{\\log 3} \\times \\frac{\\log 32}{\\log 11} \\ &= \\frac{\\log 32}{\\log 2} \\ &= \\log_2 32 \\ &= \\log_2 2^5 = 5 \\end{aligned}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "밑의 변환 공식을 적용해 약분하고 거듭제곱을 계산하는 2단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "밑의 변환 공식으로 세 로그를 분수로 바꾸어 연쇄 약분한 뒤 log_2 32를 구한다.",
    "decisiveStep": "log 3과 log 11이 소거되어 log_2 32 = 5로 정리되는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 밑의 변환 공식을 적용한 연쇄 곱 계산 문항"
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
    "conceptClusterKey": "H15-M1-05-RADIAN-ARC",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-ARC"
    ],
    "content": "반지름의 길이가 $5$이고 호의 길이가 $4$인 부채꼴의 중심각의 크기는?",
    "choices": [
      "$\\frac{4}{5}$",
      "$\\frac{3}{5}$",
      "$1$",
      "$\\frac{5}{4}$",
      "$2$"
    ],
    "answer": "①",
    "solution": "반지름의 길이가 $r$, 중심각의 크기가 $\\theta$ (라디안)인 부채꼴의 호의 길이 $l$은 $l = r\\theta$이다. $r = 5$, $l = 4$를 대입하면 $$\\begin{aligned} 4 &= 5\\theta \\ \\theta &= \\frac{4}{5} \\end{aligned}$$ 이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 호의 길이로 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=5",
        "호의 길이 l=4",
        "중심각 θ=4/5 표기"
      ],
      "reason": "부채꼴의 호의 길이 공식 l=rθ의 대응 요소를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 공식 l = r*theta에 주어진 값을 대입해 바로 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 호의 길이 공식 l = r*theta에 r=5, l=4를 대입해 중심각 theta를 구한다.",
    "decisiveStep": "theta = l / r = 4 / 5를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-030 (DIRECT_ACTIVE): 호도법에서 호의 길이 공식으로 중심각을 구하는 문항"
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
    "conceptClusterKey": "H15-M1-05-IDENTITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-IDENTITY"
    ],
    "content": "$\\sin\\theta + \\cos\\theta = \\frac{2}{5}$일 때, $50\\sin\\theta\\cos\\theta$의 값은?",
    "choices": [
      "$-25$",
      "$-21$",
      "$-14$",
      "$14$",
      "$21$"
    ],
    "answer": "②",
    "solution": "주어진 식의 양변을 제곱하고 $\\sin^2\\theta + \\cos^2\\theta = 1$을 이용한다. $$\\begin{aligned} (\\sin\\theta + \\cos\\theta)^2 &= \\left(\\frac{2}{5}\\right)^2 \\ \\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta &= \\frac{4}{25} \\ 1 + 2\\sin\\theta\\cos\\theta &= \\frac{4}{25} \\ 2\\sin\\theta\\cos\\theta &= -\\frac{21}{25} \\end{aligned}$$ 양변에 $25$를 곱하면 $$50\\sin\\theta\\cos\\theta = 25 \\times \\left(-\\frac{21}{25}\\right) = -21$$ 이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "합의 제곱 전개와 항등식 sin^2 + cos^2 = 1을 결합하는 전형적인 2단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "sin theta + cos theta = 2/5의 양변을 제곱하고 sin^2 theta + cos^2 theta = 1을 대입해 sin theta cos theta를 구한다.",
    "decisiveStep": "1 + 2 sin theta cos theta = 4/25로부터 50 sin theta cos theta = -21을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 삼각함수의 상호관계를 이용해 곱의 값을 구하는 문항"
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
    "conceptClusterKey": "H15-M1-06-PERIOD-AMP",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-PERIOD-AMP"
    ],
    "content": "함수 $y = \\frac{1}{2}\\cos 3\\left(x - \\frac{\\pi}{4}\\right) + \\frac{3}{2}$의 주기를 $a$, 최댓값을 $M$, 최솟값을 $m$이라 할 때, $a \\times M \\times m$의 값은?",
    "choices": [
      "$\\frac{2}{3}\\pi$",
      "$\\pi$",
      "$\\frac{4}{3}\\pi$",
      "$\\frac{5}{3}\\pi$",
      "$2\\pi$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\frac{1}{2}\\cos 3\\left(x - \\frac{\\pi}{4}\\right) + \\frac{3}{2}$에서 $x$의 계수가 $3$이므로 주기 $a$는 $$a = \\frac{2\\pi}{|3|} = \\frac{2\\pi}{3}$$ 이다. 또 $-1 \\le \\cos 3\\left(x - \\frac{\\pi}{4}\\right) \\le 1$이므로 최댓값 $M$과 최솟값 $m$은 $$\\begin{aligned} M &= \\frac{1}{2} \\times 1 + \\frac{3}{2} = 2 \\ m &= \\frac{1}{2} \\times (-1) + \\frac{3}{2} = 1 \\end{aligned}$$ 이다. 따라서 $$a \\times M \\times m = \\frac{2\\pi}{3} \\times 2 \\times 1 = \\frac{4}{3}\\pi$$ 이므로 정답은 ③이다.",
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
    "difficultyReason": "주기와 진폭·상수항으로부터 최댓값과 최솟값을 각각 구해 곱하는 기본 변환 문항이다.",
    "level": "중",
    "primaryMethod": "cos 3(x - pi/4)의 x 계수 3과 진폭 1/2, 평행이동 3/2로 주기 a=2pi/3, M=2, m=1을 구한다.",
    "decisiveStep": "a = 2pi/3, M = 2, m = 1을 각각 구해 곱 aMm = 4pi/3을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-039 (DIRECT_BINDING_GAP): 코사인 함수의 주기와 최대·최솟값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "주기",
        "최댓값",
        "최솟값"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-039)"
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
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXP-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-MAXMIN"
    ],
    "content": "정의역이 ${x \\mid -1 \\le x \\le 2}$일 때, 함수 $y = 4^{x-1} - 1$의 최댓값과 최솟값을 각각 $M$, $m$이라 하자. 이때 $16(M+m)$의 값은?",
    "choices": [
      "$31$",
      "$32$",
      "$33$",
      "$34$",
      "$35$"
    ],
    "answer": "③",
    "solution": "함수 $y = 4^{x-1} - 1$은 밑이 $4 > 1$이므로 정의역 ${x \\mid -1 \\le x \\le 2}$에서 증가함수이다. 따라서 $x = 2$일 때 최댓값 $M$, $x = -1$일 때 최솟값 $m$을 갖는다. $$\\begin{aligned} M &= 4^{2-1} - 1 = 4 - 1 = 3 \\ m &= 4^{-1-1} - 1 = 4^{-2} - 1 = \\frac{1}{16} - 1 = -\\frac{15}{16} \\end{aligned}$$ 그러므로 $$16(M + m) = 16\\left(3 - \\frac{15}{16}\\right) = 48 - 15 = 33$$ 이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "밑의 크기로 증감을 판정한 뒤 양 끝점 함숫값을 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "밑이 4 > 1인 지수함수의 단조증가 성질을 이용해 구간 [-1, 2]의 양 끝점에서 M과 m을 구한다.",
    "decisiveStep": "M = 3과 m = -15/16을 구하여 16(M+m) = 33을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-019 (FAMILY_BINDING_GAP): 제한된 범위에서 지수함수의 최대·최소를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "범위"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "증가감소",
        "최댓값",
        "최솟값"
      ],
      "condition": []
    },
    "hold": "FAMILY_BINDING_GAP (H2-M1-RPM-019)"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-NTH-ROOT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "$2 \\le n \\le 7$인 자연수 $n$과 $|m| \\le 5$인 정수 $m$에 대하여 $m$의 $n$제곱근 중 실수인 것의 개수를 $f(m, n)$이라 할 때, $f(m, n) = 1$을 만족시키는 모든 순서쌍 $(m, n)$의 개수는?",
    "choices": [
      "$33$",
      "$34$",
      "$35$",
      "$36$",
      "$39$"
    ],
    "answer": "④",
    "solution": "$m$의 $n$제곱근 중 실수인 것의 개수 $f(m, n)$을 $n$의 홀짝에 따라 나눈다. (i) $n$이 홀수일 때 ($n \\in {3, 5, 7}$, $3$개) 모든 실수 $m$에 대하여 $f(m, n) = 1$이다. $|m| \\le 5$인 정수 $m$은 $-5, -4, \\dots, 5$로 $11$개이므로 순서쌍의 개수는 $$3 \\times 11 = 33$$ 이다. (ii) $n$이 짝수일 때 ($n \\in {2, 4, 6}$, $3$개) $m > 0$이면 $f(m, n) = 2$, $m = 0$이면 $f(m, n) = 1$, $m < 0$이면 $f(m, n) = 0$이다. 따라서 $f(m, n) = 1$을 만족시키는 정수는 $m = 0$뿐이므로 순서쌍의 개수는 $$3 \\times 1 = 3$$ 이다. (i), (ii)에서 구하는 순서쌍 $(m, n)$의 개수는 $33 + 3 = 36$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "n의 홀짝과 m의 부호 케이스를 누락 없이 분류해 순서쌍을 세어야 하는 중난도 문항이다.",
    "level": "중",
    "primaryMethod": "n이 홀수(3, 5, 7)인 경우와 짝수(2, 4, 6)인 경우로 나누어 f(m, n) = 1이 되는 정수 m의 개수를 센다.",
    "decisiveStep": "n이 짝수일 때 m=0만 실근 1개이고, 홀수일 때 모든 11개 정수가 실근 1개임을 구분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-002 (DIRECT_ACTIVE): n의 홀짝과 m의 부호에 따른 실수인 n제곱근의 개수를 세는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "정수",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "분류",
        "실근"
      ],
      "condition": []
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
    "conceptClusterKey": "H15-M1-04-GRAPH-INTERSECT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-GRAPH-INTERSECT"
    ],
    "content": "$k > 0$인 실수 $k$에 대하여 두 함수 $y = \\log_3(x-k)$와 $y = \\log_3(-x-k)$의 그래프가 직선 $y=2$와 만나는 두 교점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 30$일 때, 실수 $k$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "직선 $y=2$와 두 곡선의 교점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표를 각각 구한다. $\\log_3(x-k) = 2$에서 $x - k = 3^2 = 9$이므로 $$x_A = k + 9$$ 이고, $\\log_3(-x-k) = 2$에서 $-x - k = 3^2 = 9$이므로 $$x_B = -k - 9$$ 이다. $k > 0$이므로 $x_A > x_B$이고 선분 $\\mathrm{AB}$의 길이는 $$\\begin{aligned} \\overline{\\mathrm{AB}} &= (k + 9) - (-k - 9) \\ &= 2k + 18 \\end{aligned}$$ 이다. $\\overline{\\mathrm{AB}} = 30$이므로 $$2k + 18 = 30 \\implies 2k = 12 \\implies k = 6$$ 이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 대칭인 두 로그곡선과 수평선의 교점 거리로 상수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_3(x-k), y=log_3(-x-k) (y축 대칭)",
        "수평선 y=2와 교점 A(k+9, 2), B(-k-9, 2)",
        "선분 AB=30 표기"
      ],
      "reason": "y축 대칭인 두 교점의 x좌표 차 2(k+9)=30임을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=2에 대응하는 두 x좌표를 지수로 변환해 거리를 세우면 바로 풀리는 문항이다.",
    "level": "중",
    "primaryMethod": "y=2를 두 로그함수 y=log_3(x-k), y=log_3(-x-k)에 대입해 교점의 x좌표를 k로 나타낸다.",
    "decisiveStep": "두 교점의 거리 2k + 18 = 30으로부터 k = 6을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 로그함수와 수평선의 교점 사이 거리로 미정계수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "길이"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "교점",
        "로그방정식"
      ],
      "condition": [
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
    "conceptClusterKey": "H15-M1-02-LOG-NATURAL",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-NATURAL"
    ],
    "content": "자연수 $n$에 대하여 $\\log_8 \\frac{2n^4}{\\sqrt{n}}$의 값이 $70$ 이하의 자연수가 되도록 하는 자연수 $n$의 개수는?",
    "choices": [
      "$10$",
      "$9$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$\\log_8 \\frac{2n^4}{\\sqrt{n}} = k$ ($k$는 $1 \\le k \\le 70$인 자연수)라 두면 $$\\begin{aligned} \\frac{2n^4}{\\sqrt{n}} &= 8^k \\ 2n^{\\frac{7}{2}} &= 2^{3k} \\ n^{\\frac{7}{2}} &= 2^{3k-1} \\ n &= 2^{\\frac{2(3k-1)}{7}} \\end{aligned}$$ 이다. $n$이 자연수가 되려면 지수 $\\frac{2(3k-1)}{7}$이 $0$ 이상의 정수여야 하고, $k \\ge 1$이므로 $3k - 1$이 $7$의 양의 배수여야 한다. $3k \\equiv 1 \\pmod{7}$에서 $k \\equiv 5 \\pmod{7}$이므로 $k = 7m + 5$ ($m$은 음이 아닌 정수) 꼴이다. $1 \\le 7m + 5 \\le 70$에서 $$0 \\le 7m \\le 65 \\implies 0 \\le m \\le 9$$ 이므로 조건을 만족시키는 $k$는 $5, 12, 19, \\dots, 68$의 $10$개이고, 각 $k$마다 자연수 $n$이 하나씩 대응된다. 따라서 구하는 자연수 $n$의 개수는 $10$이므로 정답은 ①이다.",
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
    "difficultyReason": "지수 정리 후 분수 지수가 정수가 되기 위한 합동 조건 3k-1 ≡ 0 (mod 7)을 해석해야 한다.",
    "level": "중",
    "primaryMethod": "log_8(2n^4 / sqrt(n)) = k로 두고 n = 2^(2(3k-1)/7)이 자연수가 되는 k의 배수 조건을 찾는다.",
    "decisiveStep": "3k - 1이 7의 배수(k ≡ 5 mod 7)가 되도록 1 <= k <= 70 범위의 k 개수를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-009 (DIRECT_ACTIVE): 로그 식의 값이 자연수가 되도록 하는 자연수 개수를 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "로그",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "지수법칙",
        "배수"
      ],
      "condition": []
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-06-SYM-SUM",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-SYM-SUM"
    ],
    "content": "함수 $f(x) = \\sin\\pi x$ ($x \\ge 0$)의 그래프와 직선 $y = \\frac{2}{5}$가 만나는 점의 $x$좌표를 작은 것부터 차례로 $x_1, x_2, x_3, x_4, x_5$라 할 때, $f(2x_1 + 3x_2 + 3x_3 + 4x_4 + 3x_5)$의 값은?",
    "choices": [
      "$-1$",
      "$0$",
      "$\\frac{2}{5}$",
      "$1$",
      "$-\\frac{2}{5}$"
    ],
    "answer": "⑤",
    "solution": "함수 $f(x) = \\sin\\pi x$의 주기는 $\\frac{2\\pi}{\\pi} = 2$이다. $x \\ge 0$에서 직선 $y = \\frac{2}{5}$와의 교점의 $x$좌표는 대칭성과 주기성에 의해 $$x_1 + x_2 = 1, \\quad x_3 = x_1 + 2, \\quad x_4 = x_2 + 2, \\quad x_5 = x_1 + 4$$ 를 만족한다. 이를 구하는 식의 괄호 안에 대입해 정리하면 $$\\begin{aligned} 2x_1 + 3x_2 + 3x_3 + 4x_4 + 3x_5 &= 2x_1 + 3x_2 + 3(x_1 + 2) + 4(x_2 + 2) + 3(x_1 + 4) \\ &= 8x_1 + 7x_2 + 26 \\ &= 7(x_1 + x_2) + x_1 + 26 \\ &= 7(1) + 26 + x_1 \\ &= 33 + x_1 \\end{aligned}$$ 이다. 따라서 $$\\begin{aligned} f(33 + x_1) &= \\sin\\pi(33 + x_1) \\ &= \\sin(33\\pi + \\pi x_1) \\ &= -\\sin(\\pi x_1) \\ &= -f(x_1) = -\\frac{2}{5} \\end{aligned}$$ 이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인곡선과 수평선의 교점 x좌표들의 대칭성과 주기성을 이용하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=sin(πx) (주기 2, x>=0)",
        "수평선 y=2/5와 교점 x_1, x_2, x_3, x_4, x_5",
        "대칭축 x=1/2 및 주기 2 표기"
      ],
      "reason": "x_1+x_2=1 및 주기 2를 이용해 x_3, x_4, x_5를 표현함을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기성과 대칭성을 연쇄 적용해 5개 교점의 선형결합을 단일 변수 x_1과 홀수 평행이동으로 바꾸는 문항이다.",
    "level": "상",
    "primaryMethod": "f(x) = sin(pi*x)의 주기 2와 x=1/2 대칭을 이용해 x_3, x_4, x_5를 x_1, x_2로 표현하고 33 + x_1로 축약한다.",
    "decisiveStep": "가중합이 33 + x_1로 정리되어 sin(33pi + pi*x_1) = -sin(pi*x_1) = -2/5가 되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-041 (DIRECT_BINDING_GAP): 사인함수 그래프의 주기와 대칭성을 이용해 교점 좌표의 선형결합 함숫값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-041)"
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
    "conceptClusterKey": "H15-M1-04-LOG-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ"
    ],
    "content": "부등식 $$\\log_2(4-x)^2 - \\log_{\\sqrt{2}}(14-2x) \\le 0$$ 을 만족시키는 자연수 $x$의 값의 합은?",
    "choices": [
      "$15$",
      "$17$",
      "$18$",
      "$21$",
      "$14$"
    ],
    "answer": "②",
    "solution": "먼저 진수 조건에 의해 $$(4-x)^2 > 0 \\implies x \\neq 4, \\qquad 14 - 2x > 0 \\implies x < 7$$ 이다. 이제 밑을 $2$로 통일하면 $\\log_{\\sqrt{2}}(14-2x) = 2\\log_2(14-2x) = \\log_2(14-2x)^2$이므로 주어진 부등식은 $$\\log_2(4-x)^2 \\le \\log_2(14-2x)^2$$ 이다. 밑 $2 > 1$이므로 부등호 방향이 유지되어 $$\\begin{aligned} (4-x)^2 &\\le (14-2x)^2 \\ (4-x)^2 - (14-2x)^2 &\\le 0 \\ {(4-x) - (14-2x)}{(4-x) + (14-2x)} &\\le 0 \\ (x - 10)(18 - 3x) &\\le 0 \\ 3(x - 10)(x - 6) &\\ge 0 \\end{aligned}$$ 에서 $x \\le 6$ 또는 $x \\ge 10$이다. 진수 조건 $x < 7$, $x \\neq 4$와 연립하면 $x \\le 6$ ($x \\neq 4$)이다. 따라서 조건을 만족시키는 자연수 $x$는 $1, 2, 3, 5, 6$이고, 그 합은 $$1 + 2 + 3 + 5 + 6 = 17$$ 이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "밑이 sqrt(2)인 로그의 지수 처리와 (4-x)^2 > 0 진수 조건 x != 4를 함께 챙겨야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 x < 7, x != 4를 먼저 구한 뒤 밑을 2로 통일해 이차부등식 (4-x)^2 <= (14-2x)^2을 푼다.",
    "decisiveStep": "진수 조건 x != 4를 빠뜨리지 않고 x <= 6 범위에서 자연수 1, 2, 3, 5, 6을 추출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 밑 변환과 진수 조건을 결합해 로그부등식의 자연수 해를 구하는 문항"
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
        "합"
      ],
      "method": [
        "밑변환",
        "진수조건"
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
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-NTH-ROOT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "$625$의 네제곱근 중 실수인 것을 모두 구하시오.",
    "choices": [],
    "answer": "$-5, 5$",
    "solution": "$625$의 네제곱근을 $x$라 하면 방정식 $x^4 = 625$를 만족시킨다. $$\\begin{aligned} x^4 - 625 &= 0 \\ (x^2 - 25)(x^2 + 25) &= 0 \\ (x + 5)(x - 5)(x^2 + 25) &= 0 \\end{aligned}$$ 여기서 $x^2 + 25 > 0$이므로 실수 $x$는 $$x = -5 \\quad \\text{또는} \\quad x = 5$$ 이다.",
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
    "difficultyReason": "x^4 = 625의 실근 두 개를 부호까지 빠뜨리지 않고 구하는 기초 단답형이다.",
    "level": "하",
    "primaryMethod": "x^4 = 625를 인수분해하여 실수해 x = -5, 5를 구한다.",
    "decisiveStep": "짝수 거듭제곱근에서 양수 625의 실수 네제곱근이 +-5 두 개임을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-001 (RPM_ONLY): 양수의 짝수 제곱근 중 실수를 모두 구하는 문항"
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
      "condition": []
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
    "conceptClusterKey": "H15-M1-02-BASE-CHANGE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-BASE-CHANGE"
    ],
    "content": "$1$이 아닌 두 양수 $a, b$에 대하여 $\\log a = k\\log b$이고 $\\log_b a^4 + \\log_a b^8 = 15$를 만족시키는 모든 실수 $k$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$\\frac{15}{4}$",
    "solution": "$a, b$가 $1$이 아닌 양수이므로 $\\log a \\neq 0$, $\\log b \\neq 0$이고 밑의 변환 공식에 의해 $$\\log_b a = \\frac{\\log a}{\\log b} = k, \\qquad \\log_a b = \\frac{\\log b}{\\log a} = \\frac{1}{k}$$ 이다. 이를 주어진 등식에 대입하면 $$\\begin{aligned} \\log_b a^4 + \\log_a b^8 &= 4\\log_b a + 8\\log_a b \\ &= 4k + \\frac{8}{k} = 15 \\end{aligned}$$ 양변에 $k$를 곱하여 정리하면 $$4k^2 - 15k + 8 = 0$$ 이다. 이 이차방정식의 판별식을 $D$라 하면 $$D = (-15)^2 - 4 \\times 4 \\times 8 = 225 - 128 = 97 > 0$$ 이므로 서로 다른 두 실근을 갖는다. ($k \\neq 0$) 따라서 이차방정식의 근과 계수의 관계에 의해 모든 실수 $k$의 값의 합은 $$\\frac{15}{4}$$ 이다.",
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
    "difficultyReason": "로그의 밑 변환으로 역수 관계를 파악하고 실근 존재 여부(D > 0)까지 검증해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "log_b a = k와 log_a b = 1/k를 대입해 4k + 8/k = 15를 이차방정식으로 정리하고 실근 판별 후 합을 구한다.",
    "decisiveStep": "판별식 D = 97 > 0임을 확인한 뒤 근과 계수의 관계로 합 15/4를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 역수 관계의 두 로그를 치환해 이차방정식의 실근의 합을 구하는 문항"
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
        "근과계수의관계"
      ],
      "condition": [
        "양수"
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
    "conceptClusterKey": "H15-M1-04-GRAPH-GEOM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-GRAPH-GEOM"
    ],
    "content": "제$1$사분면 위의 점 $\\mathrm{A}$의 $x$축 위로의 수선의 발을 점 $\\mathrm{B}(3, 0)$이라 하고, 함수 $f(x)=\\log_a x$ ($a>1$)의 그래프 위의 한 점 $\\mathrm{C}$에 대하여 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$를 만족시킨다. 두 점 $\\mathrm{B}$, $\\mathrm{C}$의 중점 $\\mathrm{M}$에 대하여 $\\overline{\\mathrm{AM}}=4$, $\\overline{\\mathrm{AB}}=8$일 때, $a^{24}$의 값을 구하시오.",
    "choices": [],
    "answer": "$57 + 24\\sqrt{3}$",
    "solution": "점 $\\mathrm{A}$는 제$1$사분면 위의 점이고 $x$축 위로의 수선의 발이 $\\mathrm{B}(3, 0)$이므로 $\\mathrm{A}(3, 8)$이다. 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}} = 8$이고 점 $\\mathrm{M}$이 변 $\\mathrm{BC}$의 중점이므로 $\\overline{\\mathrm{AM}} \\perp \\overline{\\mathrm{BC}}$이다. 직각삼각형 $\\mathrm{ABM}$에서 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{AM}} = 4$이므로 $$\\sin(\\angle\\mathrm{ABM}) = \\frac{\\overline{\\mathrm{AM}}}{\\overline{\\mathrm{AB}}} = \\frac{4}{8} = \\frac{1}{2} \\implies \\angle\\mathrm{ABM} = 30^\\circ$$ 이고, 피타고라스 정리에 의해 $$\\overline{\\mathrm{BM}} = \\sqrt{8^2 - 4^2} = 4\\sqrt{3} \\implies \\overline{\\mathrm{BC}} = 2\\overline{\\mathrm{BM}} = 8\\sqrt{3}$$ 이다. 선분 $\\mathrm{AB}$는 $x$축과 수직이므로 직선 $\\mathrm{BC}$가 $x$축의 양의 방향과 이루는 각의 크기는 $90^\\circ - 30^\\circ = 60^\\circ$이다. 점 $\\mathrm{C}$가 제$1$사분면(또는 $y > 0$) 방향에 있을 때 점 $\\mathrm{C}$의 좌표를 구하면 $$\\begin{aligned} x_C &= 3 + \\overline{\\mathrm{BC}}\\cos 60^\\circ = 3 + 8\\sqrt{3} \\times \\frac{1}{2} = 3 + 4\\sqrt{3} \\ y_C &= 0 + \\overline{\\mathrm{BC}}\\sin 60^\\circ = 8\\sqrt{3} \\times \\frac{\\sqrt{3}}{2} = 12 \\end{aligned}$$ 이다. (참고로 $x_C < 3$ 방향인 경우 $x_C = 3 - 4\\sqrt{3} < 0$이므로 $f(x)=\\log_a x$의 정의역 $x > 0$을 만족시키지 못한다.) 점 $\\mathrm{C}(3+4\\sqrt{3}, 12)$가 $y = \\log_a x$의 그래프 위의 점이므로 $$\\log_a(3 + 4\\sqrt{3}) = 12 \\implies a^{12} = 3 + 4\\sqrt{3}$$ 이다. 따라서 구하는 값은 $$\\begin{aligned} a^{24} &= (a^{12})^2 \\ &= (3 + 4\\sqrt{3})^2 \\ &= 9 + 24\\sqrt{3} + 48 \\ &= 57 + 24\\sqrt{3} \\end{aligned}$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제1사분면 점과 로그곡선 위 점으로 이룬 이등변삼각형 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_a(x)",
        "점 A(3, 8), 수선의 발 B(3, 0)",
        "곡선 위 점 C (AB=AC=8)",
        "변 BC 중점 M 표시"
      ],
      "reason": "이등변삼각형 ABC와 수선의 발 B(3,0), 중점 M의 기하학적 배치를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하 조건에서 특수각 60°를 이끌어 내 좌표 (3+4sqrt(3), 12)를 구하고 정의역(x>0)까지 확인하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "이등변삼각형 ABC의 중선 AM ⊥ BC로 직각삼각형 ABM의 각 30°와 변의 길이를 구해 점 C의 좌표를 결정한다.",
    "decisiveStep": "C(3+4sqrt(3), 12)를 log_a x에 대입해 a^12 = 3+4sqrt(3)을 얻고 제곱해 a^24를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 도형의 길이·각 조건으로 로그함수 위의 점 좌표를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "로그함수",
        "삼각형",
        "중점",
        "길이"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "피타고라스정리",
        "삼각비",
        "로그"
      ],
      "condition": [
        "사분면"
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
    "conceptClusterKey": "H15-M1-07-TRIG-EQ-COUNT",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-EQ-COUNT"
    ],
    "content": "$10 \\le n \\le 85$인 자연수 $n$과 $1 \\le x \\le n$인 실수 $x$에 대하여 방정식 $\\sin\\frac{x\\pi}{3} = 0$을 만족시키는 서로 다른 실근의 개수를 $f(n)$이라 하고, 연립방정식 $$\\begin{cases} \\sin\\frac{x\\pi}{3} = 0 \\ \\cos\\frac{x\\pi}{3} = -1 \\end{cases}$$ 을 만족시키는 서로 다른 실근의 개수를 $g(n)$이라 하자. $f(n) = 2g(n)$일 때, 자연수 $n$의 최댓값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$85$",
    "solution": "방정식 $\\sin\\frac{x\\pi}{3} = 0$의 해는 $\\frac{x\\pi}{3} = k\\pi$ ($k$는 정수)이므로 $x = 3k$이다. $1 \\le x \\le n$인 실수 $x$는 $3, 6, 9, \\dots$이므로 $$f(n) = \\left\\lfloor \\frac{n}{3} \\right\\rfloor$$ 이다. 다음으로 연립방정식 $\\sin\\frac{x\\pi}{3} = 0$, $\\cos\\frac{x\\pi}{3} = -1$의 해는 $\\frac{x\\pi}{3} = (2m-1)\\pi$ ($m$은 정수)이므로 $x = 6m - 3$이다. $1 \\le x \\le n$인 실수 $x$는 $3, 9, 15, \\dots$이므로 $$g(n) = \\left\\lfloor \\frac{n+3}{6} \\right\\rfloor$$ 이다. 이제 $n = 6q + r$ ($q$는 정수, $r \\in {0, 1, 2, 3, 4, 5}$)로 나누어 $f(n) = 2g(n)$이 성립하는 경우를 조사한다. (i) $r \\in {0, 1, 2}$일 때 $f(n) = 2q$이고, $g(n) = \\left\\lfloor q + \\frac{r+3}{6} \\right\\rfloor = q$이므로 $f(n) = 2g(n)$이 성립한다. (ii) $r \\in {3, 4, 5}$일 때 $f(n) = 2q + 1$이고, $g(n) = \\left\\lfloor q + \\frac{r+3}{6} \\right\\rfloor = q + 1$이므로 $f(n) = 2q + 1 \\neq 2q + 2 = 2g(n)$이다. 따라서 $f(n) = 2g(n)$을 만족시키는 자연수 $n$은 $n \\equiv 0, 1, 2 \\pmod{6}$인 수이다. $10 \\le n \\le 85$에서 $85 = 6 \\times 14 + 1$이므로 조건을 만족시키는 자연수 $n$의 최댓값은 $85$이다.",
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
    "difficultyReason": "실근 개수를 일반화하고 6으로 나눈 나머지 6가지 경우를 분류해 최댓값을 논증해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "f(n)=[n/3], g(n)=[(n+3)/6]을 구한 뒤 n을 6으로 나눈 나머지에 따라 f(n)=2g(n)이 되는 조건을 판별한다.",
    "decisiveStep": "n ≡ 0, 1, 2 (mod 6)일 때만 f(n) = 2g(n)이 성립함을 보여 n=85를 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-036 (RPM_ONLY): 삼각방정식과 연립방정식의 실근 개수를 나머지 분류로 비교하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각방정식",
        "연립방정식",
        "자연수"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "주기",
        "분류"
      ],
      "condition": []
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
    "conceptClusterKey": "H15-M1-06-GRAPH-PARAM",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-GRAPH-PARAM"
    ],
    "content": "점 $(0, 0)$을 지나는 함수 $y = a\\cos(bx+c)$의 그래프의 일부분과 $x$축에 평행한 직선 $l$이 제$1$사분면에서 만나는 두 점의 $x$좌표가 $5$, $15$이다. 네 직선 $l$, $x=5$, $x=15$, $y=0$으로 둘러싸인 영역의 넓이가 $20\\sqrt{2}$일 때, 세 양수 $a, b, c$의 곱 $abc$의 최솟값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\frac{3\\pi^2}{10}$",
    "solution": "직선 $l$의 방정식을 $y = k$ ($k > 0$)라 하면 네 직선 $y = k$, $x = 5$, $x = 15$, $y = 0$으로 둘러싸인 직사각형의 넓이가 $20\\sqrt{2}$이므로 $$(15 - 5)k = 20\\sqrt{2} \\implies k = 2\\sqrt{2}$$ 이다. 한편 곡선 $y = a\\cos(bx+c)$가 점 $(0, 0)$을 지나고 $a > 0$이므로 $\\cos c = 0$이다. 양수 $c$는 $c = \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\frac{5\\pi}{2}, \\dots$ 중 하나이다. $x > 0$에서 제$1$사분면의 두 점 $(5, 2\\sqrt{2})$, $(15, 2\\sqrt{2})$를 지나면서 $b > 0$, $c > 0$이 최소가 되려면, 곡선이 $x=0$에서 양의 방향으로 올라가 첫 번째 봉우리를 이루어야 한다. 만약 $c = \\frac{\\pi}{2}$이면 $y = a\\cos\\left(bx + \\frac{\\pi}{2}\\right) = -a\\sin(bx)$이므로 $x > 0$에서 첫 번째 양의 봉우리는 $\\pi < bx < 2\\pi$에 놓여 대칭축 $bx = \\frac{3\\pi}{2}$가 $x = \\frac{5+15}{2} = 10$일 때 $b = \\frac{3\\pi}{20}$이고, $5b = \\frac{3\\pi}{4}$에서 $y = -a\\sin\\frac{3\\pi}{4}$이 음수가 되어 불가능하다(그 다음 봉우리에서는 $b$가 더 커진다). 따라서 $c$의 최솟값은 $c = \\frac{3\\pi}{2}$이며, 이때 함수는 $$y = a\\cos\\left(bx + \\frac{3\\pi}{2}\\right) = a\\sin(bx)$$ 이다. $y = a\\sin(bx)$가 제$1$사분면의 두 점 $(5, 2\\sqrt{2})$, $(15, 2\\sqrt{2})$를 지나면서 $b$가 최소가 되려면 두 점이 첫 번째 양의 봉우리($0 < bx < \\pi$)의 대칭축 $bx = \\frac{\\pi}{2}$에 대하여 대칭이어야 한다. 두 점의 $x$좌표의 중점이 $\\frac{5+15}{2} = 10$이므로 $$10b = \\frac{\\pi}{2} \\implies b = \\frac{\\pi}{20}$$ 이다. 이제 점 $(5, 2\\sqrt{2})$가 곡선 위의 점이므로 $$a\\sin\\left(\\frac{\\pi}{20} \\times 5\\right) = 2\\sqrt{2} \\implies a\\sin\\frac{\\pi}{4} = 2\\sqrt{2} \\implies \\frac{\\sqrt{2}}{2}a = 2\\sqrt{2} \\implies a = 4$$ 이다. 그러므로 $a = 4$, $b = \\frac{\\pi}{20}$, $c = \\frac{3\\pi}{2}$일 때 $abc$가 최소가 되며, 최솟값은 $$abc = 4 \\times \\frac{\\pi}{20} \\times \\frac{3\\pi}{2} = \\frac{3\\pi^2}{10}$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인 그래프와 수평선으로 둘러싸인 직사각형 넓이 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "원점 통과 코사인 곡선 y=a*cos(bx+c)",
        "수평선 y=k와 제1사분면 교점 x=5, x=15",
        "직사각형 (x=5, x=15, y=0, y=k) 넓이 20sqrt(2) 표시"
      ],
      "reason": "대칭축 x=10과 교점 x=5, 15, 높이 k=2sqrt(2)의 관계를 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 위상 c의 부호 검증과 주기·대칭축 최소 조건을 결합해 세 양수 곱의 최솟값을 추론하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "직사각형 넓이로 높이 2sqrt(2)를 구하고, (0,0) 통과 조건 cos c = 0과 제1사분면 교점 대칭축 x=10으로 c=3pi/2, b=pi/20, a=4의 최솟값을 결정한다.",
    "decisiveStep": "c = pi/2일 때 첫 봉우리 부호가 맞지 않음을 배제해 c = 3pi/2, b = pi/20, a = 4를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-042 (DIRECT_BINDING_GAP): 코사인 평행이동 그래프와 직사각형 넓이 조건에서 미정계수 곱의 최솟값을 구하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "넓이"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "대칭성",
        "주기",
        "평행이동"
      ],
      "condition": [
        "양수",
        "사분면"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-042)"
  }
];
