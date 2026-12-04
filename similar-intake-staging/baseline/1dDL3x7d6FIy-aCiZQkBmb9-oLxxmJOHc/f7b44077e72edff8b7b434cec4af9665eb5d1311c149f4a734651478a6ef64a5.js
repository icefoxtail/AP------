/* 23_중앙여고_1학기_중간_고2_수학I_유사2 */
window.examTitle = "23_중앙여고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "23_중앙여고_1학기_중간_고2_수학I_유사2";
window.examMeta = {
  "stem": "23_중앙여고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/23_중앙여고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 5,
  "totalScore": 21.1,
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "$a > 0$, $a \\neq 1$이고 $\\sqrt[5]{a^4} = \\sqrt{a\\sqrt[5]{a^m}}$일 때, 상수 $m$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$\\frac{5}{2}$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "양변을 유리수 지수로 나타내면 $$\\begin{aligned} (\\text{좌변}) &= \\sqrt[5]{a^4} = a^{\\frac{4}{5}} \\ (\\text{우변}) &= \\sqrt{a\\sqrt[5]{a^m}} = \\left(a \\cdot a^{\\frac{m}{5}}\\right)^{\\frac{1}{2}} = \\left(a^{1 + \\frac{m}{5}}\\right)^{\\frac{1}{2}} = a^{\\frac{5 + m}{10}} \\end{aligned}$$ 이다. $a > 0$, $a \\neq 1$이므로 지수가 서로 같아야 한다. $$\\frac{4}{5} = \\frac{5 + m}{10} \\implies 8 = 5 + m \\implies m = 3$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "이중 근호를 유리수 지수로 변환해 지수법칙으로 정리한 뒤 일차방정식을 푸는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "양변의 거듭제곱근을 유리수 지수 a^(4/5)와 a^((5+m)/10)으로 고친 뒤 지수를 비교해 m=3을 구한다.",
    "decisiveStep": "4/5 = (5+m)/10에서 m = 3을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): 중첩 거듭제곱근을 유리수 지수로 바꾸어 지수 비교로 미지수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "등식"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "양수"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-NTH-ROOT-NAT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT-NAT"
    ],
    "content": "$20 \\le a \\le 40$, $20 \\le b \\le 30$일 때, $\\sqrt[3]{a}$와 $\\sqrt{b}$가 모두 자연수가 되도록 하는 두 자연수 $a, b$에 대하여 $a - b$의 값은?",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$\\sqrt[3]{a}$와 $\\sqrt{b}$가 각각 자연수이므로 $a$는 자연수의 세제곱수, $b$는 자연수의 제곱수이다. $20 \\le a \\le 40$에서 $2^3 = 8$, $3^3 = 27$, $4^3 = 64$이므로 $a = 27$이다. $20 \\le b \\le 30$에서 $4^2 = 16$, $5^2 = 25$, $6^2 = 36$이므로 $b = 25$이다. 따라서 $a - b = 27 - 25 = 2$이다. 정답은 ③이다.",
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
    "difficultyReason": "닫힌구간 내에서 세제곱수와 제곱수를 각각 찾아 차를 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "범위 [20, 40]의 세제곱수 a=27과 범위 [20, 30]의 제곱수 b=25를 찾아 차 a-b를 구한다.",
    "decisiveStep": "a = 3^3 = 27과 b = 5^2 = 25를 각각 특정해 차 2를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-001 (RPM_ONLY): 주어진 범위에서 세제곱근과 제곱근이 자연수가 되는 수를 찾는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "범위",
        "자연수"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-001: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-EXP",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-EXP"
    ],
    "content": "$1$이 아닌 두 양수 $m, n$과 두 실수 $x, y$에 대하여 다음 두 조건이 성립할 때, $\\log_m(x^2y + xy^2)$의 값은?\n\n\n(가) $xy$의 $n$제곱근 중 실수인 것은 $m^5$이다. (나) $n^{x+y}$의 제곱근 중 양수인 것은 $n^{\\frac{m^3}{2}}$이다.",
    "choices": [
      "$5n + 1$",
      "$5n + 3$",
      "$3n + 5$",
      "$3m + 5n$",
      "$5n + 2$"
    ],
    "answer": "②",
    "solution": "조건 (가)에 의하여 $(m^5)^n = xy$이므로 $$xy = m^{5n}$$ 이다. 조건 (나)에 의하여 $\\left(n^{\\frac{m^3}{2}}\\right)^2 = n^{x+y}$이므로 $$n^{m^3} = n^{x+y} \\implies x + y = m^3$$ 이다. 구하는 식의 진수를 인수분해하여 대입하면 $$\\begin{aligned} \\log_m(x^2y + xy^2) &= \\log_m{xy(x + y)} \\ &= \\log_m(m^{5n} \\cdot m^3) \\ &= \\log_m(m^{5n+3}) \\ &= 5n + 3 \\end{aligned}$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "거듭제곱근의 정의를 두 조건에 적용하고 대칭식 인수분해와 로그 성질을 결합해야 한다.",
    "level": "중",
    "primaryMethod": "거듭제곱근 정의로 xy=m^(5n)과 x+y=m^3을 유도한 뒤 xy(x+y)로 인수분해해 log_m 값을 구한다.",
    "decisiveStep": "log_m{xy(x+y)} = log_m(m^(5n+3)) = 5n + 3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-007 (RPM_ONLY): 거듭제곱근 조건에서 xy와 x+y를 구해 로그 식의 값을 계산하는 문항"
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
        "식의값"
      ],
      "method": [
        "인수분해",
        "로그"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-007: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "H15-M1-04-LOG-INEQ-PARAM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-PARAM"
    ],
    "content": "$x > 0$에서 부등식 $x^{\\log_2 x} \\ge k x^4$이 항상 성립하도록 하는 양수 $k$의 값의 범위는?",
    "choices": [
      "$0 < k \\le \\frac{1}{2}$",
      "$0 < k \\le \\frac{1}{4}$",
      "$0 < k \\le \\frac{1}{8}$",
      "$0 < k \\le \\frac{1}{16}$",
      "$0 < k \\le \\frac{1}{32}$"
    ],
    "answer": "④",
    "solution": "$x > 0$, $k > 0$이므로 부등식 $x^{\\log_2 x} \\ge k x^4$의 양변에 밑이 $2$인 로그를 취하면 $$(\\log_2 x)^2 \\ge \\log_2 k + 4\\log_2 x$$ 이다. $t = \\log_2 x$라 하면 $x > 0$일 때 $t$는 모든 실수 값을 가지므로 모든 실수 $t$에 대하여 $$t^2 - 4t - \\log_2 k \\ge 0$$ 이 성립해야 한다. 이차부등식이 항상 성립하려면 판별식 $D \\le 0$이어야 하므로 $$\\frac{D}{4} = (-2)^2 - (-\\log_2 k) \\le 0 \\implies 4 + \\log_2 k \\le 0 \\implies \\log_2 k \\le -4$$ 이다. 따라서 $k \\le 2^{-4} = \\frac{1}{16}$이고 $k > 0$이므로 구하는 범위는 $$0 < k \\le \\frac{1}{16}$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "양변 로그 취하기와 치환된 이차부등식의 판별식 조건, k>0 조건을 연쇄 적용해야 한다.",
    "level": "중",
    "primaryMethod": "양변에 밑 2의 로그를 취해 t=log_2 x에 대한 절대이차부등식 t^2-4t-log_2 k >= 0의 판별식 D<=0을 적용한다.",
    "decisiveStep": "4 + log_2 k <= 0에서 양수 조건을 결합해 0 < k <= 1/16을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-026 (RPM_ONLY): 지수에 로그가 포함된 부등식에 양변 로그를 취해 절대이차부등식으로 푸는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식",
        "로그"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "로그",
        "치환",
        "판별식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-026: NO_ACTIVE_MAPPING)"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-04-LOG-QUAD-LOC",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOG-QUAD-LOC"
    ],
    "content": "[서술형 3] $(\\log_5 x)^2 - 4\\log_5 x + k = 0$의 한 근이 $5x^2 - 6x + 1 = 0$의 두 근 사이에 있을 때, 방정식 $(\\log_5 x)^2 - 4\\log_5 x + k = 0$의 두 근의 곱과 상수 $k$의 값의 범위를 구하시오.",
    "choices": [],
    "answer": "$625$, $-5 < k < 0$",
    "solution": "방정식 $(\\log_5 x)^2 - 4\\log_5 x + k = 0$의 두 근을 $\\alpha, \\beta$라 하면 $t = \\log_5 x$에 대한 이차방정식 $$t^2 - 4t + k = 0$$ 의 두 근은 $\\log_5 \\alpha$, $\\log_5 \\beta$이다. 근과 계수의 관계에 의해 $$\\log_5 \\alpha + \\log_5 \\beta = 4 \\implies \\log_5(\\alpha\\beta) = 4 \\implies \\alpha\\beta = 5^4 = 625$$ 이다. 한편 이차방정식 $5x^2 - 6x + 1 = 0$을 풀면 $(5x - 1)(x - 1) = 0$이므로 두 근은 $x = \\frac{1}{5}$과 $x = 1$이다. $\\frac{1}{5} < x < 1$은 $t = \\log_5 x$에 대하여 $-1 < t < 0$에 대응된다. 이차함수 $f(t) = t^2 - 4t + k = (t - 2)^2 + k - 4$의 대칭축은 $t = 2$이므로 구간 $[-1, 0]$에서 순감소한다. 따라서 $f(t) = 0$의 한 근만 열린구간 $(-1, 0)$ 사이에 있으려면 양 끝점의 함숫값의 부호가 서로 달라야 한다. $$f(-1)f(0) < 0 \\implies (1 + 4 + k) \\cdot k < 0 \\implies k(k + 5) < 0 \\implies -5 < k < 0$$ (이때 $f(0) = k < 0$이고 $t^2-4t+k=0$의 판별식 $D/4 = 4 - k > 0$이므로 서로 다른 두 실근을 가지며, 두 근의 곱 $625$도 유효하다.) 따라서 두 근의 곱은 $625$, 상수 $k$의 값의 범위는 $-5 < k < 0$이다.",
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
    "difficultyReason": "로그방정식의 두 근의 곱을 구하고 이차방정식의 근의 분리 조건 f(-1)f(0)<0을 정확히 적용해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "근과 계수의 관계로 두 근의 곱 625를 구하고, 치환된 이차방정식 근의 분리 f(-1)f(0)<0으로 k 범위를 구한다.",
    "decisiveStep": "1/5 < x < 1을 -1 < log_5 x < 0으로 변환해 f(-1)f(0) < 0으로부터 -5 < k < 0을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-024 (RPM_ONLY): 치환된 로그이차방정식의 두 근의 곱과 근의 분리 조건을 묻는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그방정식",
        "이차방정식"
      ],
      "goal": [
        "곱",
        "범위"
      ],
      "method": [
        "치환",
        "근과계수의관계",
        "근의분리"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-024: NO_ACTIVE_MAPPING)"
  }
];
