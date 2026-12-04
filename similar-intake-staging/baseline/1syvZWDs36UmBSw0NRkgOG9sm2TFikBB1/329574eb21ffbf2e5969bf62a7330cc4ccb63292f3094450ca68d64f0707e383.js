/* 23_중앙여고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "23_중앙여고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_중앙여고_1학기_중간_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_중앙여고_1학기_중간_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/23_중앙여고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 5,
  "totalScore": 21.1,
  "generatedAt": "2026-12-02",
  "round": 3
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
    "content": "$a > 0$, $a \\ne 1$이고 $\\sqrt[6]{a^5} = \\sqrt{a\\sqrt[6]{a^m}}$일 때, 상수 $m$의 값은?",
    "choices": [
      "$4$",
      "$2$",
      "$3$",
      "$\\frac{7}{2}$",
      "$5$"
    ],
    "answer": "①",
    "solution": "양변을 유리수 지수로 나타내면 다음과 같다.\n$$\n\\begin{aligned}\n(\\text{좌변}) &= \\sqrt[6]{a^5} = a^{\\frac{5}{6}} \\\\\n(\\text{우변}) &= \\sqrt{a\\sqrt[6]{a^m}} = \\left(a \\cdot a^{\\frac{m}{6}}\\right)^{\\frac{1}{2}} = \\left(a^{1 + \\frac{m}{6}}\\right)^{\\frac{1}{2}} = a^{\\frac{6 + m}{12}}\n\\end{aligned}\n$$\n$a > 0$, $a \\ne 1$이므로 지수가 서로 같아야 한다.\n$$\\frac{5}{6} = \\frac{6 + m}{12} \\implies 10 = 6 + m \\implies m = 4$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중첩 거듭제곱근을 유리수 지수로 변환해 미지수 지수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수 변환과 일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 근호를 유리수 지수로 정확히 변환해 일차방정식을 푸는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "양변의 거듭제곱근을 유리수 지수 a^(5/6)와 a^((6+m)/12)로 고쳐 지수를 비교한다.",
    "decisiveStep": "5/6 = (6+m)/12에서 m = 4를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이중 거듭제곱근을 유리수 지수로 변환해 지수 비교로 미지수를 구하는 문항"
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
        "상수"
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
    "content": "$200 \\le a \\le 250$, $30 \\le b \\le 40$일 때, $\\sqrt[3]{a} + \\sqrt{b}$의 값이 자연수가 되도록 하는 두 자연수 $a, b$에 대하여 $a - b$의 값은?",
    "choices": [
      "$172$",
      "$176$",
      "$178$",
      "$184$",
      "$180$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt[3]{a}$와 $\\sqrt{b}$가 각각 자연수가 되려면 $a$는 자연수의 세제곱수, $b$는 자연수의 제곱수여야 한다.\n$200 \\le a \\le 250$에서 $5^3 = 125$, $6^3 = 216$, $7^3 = 343$이므로 $a = 216$이다.\n$30 \\le b \\le 40$에서 $5^2 = 25$, $6^2 = 36$, $7^2 = 49$이므로 $b = 36$이다.\n따라서 $a - b = 216 - 36 = 180$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 범위에서 세제곱수와 제곱수를 찾아 차를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "범위 내 세제곱수·제곱수 탐색만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 닫힌구간에서 각각의 거듭제곱수를 찾으면 바로 풀리는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "구간 [200, 250]의 세제곱수 a=216과 [30, 40]의 제곱수 b=36을 찾아 차를 구한다.",
    "decisiveStep": "a = 6^3 = 216, b = 6^2 = 36을 특정하여 216 - 36 = 180을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주어진 범위 안에서 세제곱근과 제곱근이 자연수가 되게 하는 두 수의 차를 구하는 문항"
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
    "hold": ""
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
    "content": "$1$이 아닌 두 양수 $m, n$과 두 실수 $x, y$에 대하여 다음 두 조건이 성립할 때, $\\log_m(x^2y + xy^2)$의 값은?\n\n\n(가) $xy$의 $n$제곱근 중 실수인 것은 $m^6$이다.\n(나) $n^{x+y}$의 제곱근 중 양수인 것은 $n^{\\frac{m^4}{2}}$이다.",
    "choices": [
      "$6n + 2$",
      "$4n + 6$",
      "$6n + 4$",
      "$4m + 6n$",
      "$6n + 1$"
    ],
    "answer": "③",
    "solution": "조건 (가)에 의하여 $(m^6)^n = xy$이므로 $xy = m^{6n}$이다.\n조건 (나)에 의하여 $\\left(n^{\\frac{m^4}{2}}\\right)^2 = n^{x+y}$이므로 $n^{m^4} = n^{x+y}$이고, $n \\ne 1$인 양수이므로 $x + y = m^4$이다.\n구하는 식의 진수를 인수분해하여 대입하면 다음과 같다.\n$$\n\\begin{aligned}\n\\log_m(x^2y + xy^2) &= \\log_m\\{xy(x + y)\\} \\\\\n&= \\log_m\\left(m^{6n} \\cdot m^4\\right) \\\\\n&= \\log_m\\left(m^{6n+4}\\right) \\\\\n&= 6n + 4\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 조건에서 xy와 x+y를 구해 대칭식 로그 값을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 방정식 변환과 인수분해 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근 정의를 두 조건에 적용하고 대칭식 인수분해와 로그 성질을 결합해야 한다.",
    "level": "상",
    "primaryMethod": "거듭제곱근 정의로 xy=m^(6n), x+y=m^4를 구한 뒤 xy(x+y)로 묶어 log_m 값을 구한다.",
    "decisiveStep": "log_m{xy(x+y)} = log_m(m^(6n+4)) = 6n + 4를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 조건을 지수 등식으로 바꾸고 인수분해된 로그 식의 값을 구하는 문항"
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
        "거듭제곱근",
        "인수분해"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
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
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-POWER-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-POWER-INEQ"
    ],
    "content": "$x > 0$에서 부등식 $x^{\\log_3 x} \\ge k x^2$이 항상 성립하도록 하는 양수 $k$의 값의 범위는?",
    "choices": [
      "$0 < k \\le \\frac{1}{9}$",
      "$0 < k \\le 3$",
      "$0 < k \\le \\frac{1}{2}$",
      "$0 < k \\le \\frac{1}{3}$",
      "$0 < k \\le 9$"
    ],
    "answer": "④",
    "solution": "$x > 0$, $k > 0$이므로 양변에 밑이 $3$인 로그를 취하면 밑 $3 > 1$에 의해 부등호 방향이 유지된다.\n$$(\\log_3 x)^2 \\ge \\log_3 k + 2\\log_3 x$$\n$t = \\log_3 x$라 치환하면 $x > 0$일 때 $t$는 실수 전체의 값을 가지므로, 모든 실수 $t$에 대하여 다음 이차부등식이 성립해야 한다.\n$$t^2 - 2t - \\log_3 k \\ge 0$$\n판별식 $D \\le 0$이어야 하므로\n$$\\frac{D}{4} = (-1)^2 - (-\\log_3 k) = 1 + \\log_3 k \\le 0 \\implies \\log_3 k \\le -1 \\implies k \\le \\frac{1}{3}$$\n$k > 0$이므로 구하는 양수 $k$의 값의 범위는 $0 < k \\le \\frac{1}{3}$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 로그가 있는 절대부등식의 상수 범위를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 밑 3 로그 취하기와 판별식 D/4 <= 0 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 로그를 취해 실수 전체에서 성립하는 이차부등식으로 바꾼 뒤 판별식 조건까지 연결해야 한다.",
    "level": "상",
    "primaryMethod": "양변에 밑 3 로그를 취해 이차절대부등식 t^2 - 2t - log_3 k >= 0의 판별식 D/4 <= 0을 푼다.",
    "decisiveStep": "1 + log_3 k <= 0에서 0 < k <= 1/3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "양변에 로그를 취하는 절대부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x^(log_3 x) >= k x^2 절대부등식을 양변 로그와 판별식으로 푸는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [],
    "integrationPattern": "DISCRIMINANT_LOG_INEQ",
    "item4slot": {
      "given": [
        "부등식",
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
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-EQ-ROOTLOC",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-EQ-ROOTLOC"
    ],
    "content": "[서술형 3] 방정식 $(\\log_7 x)^2 - 2\\log_7 x + k = 0$의 한 근이 $7x^2 - 8x + 1 = 0$의 두 근 사이에 있을 때, 방정식 $(\\log_7 x)^2 - 2\\log_7 x + k = 0$의 두 근의 곱과 상수 $k$의 값의 범위를 구하시오.",
    "choices": [],
    "answer": "두 근의 곱: $49$, $k$의 범위: $-3 < k < 0$",
    "solution": "$t = \\log_7 x$라 치환하면 방정식 $(\\log_7 x)^2 - 2\\log_7 x + k = 0$은 $t^2 - 2t + k = 0$이 된다.\n이 방정식의 두 근을 $t_1 = \\log_7 x_1$, $t_2 = \\log_7 x_2$라 하면 근과 계수의 관계에 의하여 $t_1 + t_2 = 2$이므로\n$$\\log_7 x_1 + \\log_7 x_2 = \\log_7(x_1 x_2) = 2 \\implies x_1 x_2 = 7^2 = 49$$\n따라서 두 근의 곱은 $49$이다.\n\n\n한편 이차방정식 $7x^2 - 8x + 1 = 0$에서 $(7x - 1)(x - 1) = 0$이므로 두 근은 $x = \\frac{1}{7}$과 $x = 1$이다.\n로그방정식의 한 근이 $\\frac{1}{7} < x < 1$에 속한다는 것은 $t = \\log_7 x$가 $-1 < t < 0$에 속하는 근을 갖는 것과 같다.\n이차함수 $h(t) = t^2 - 2t + k = (t - 1)^2 + k - 1$의 그래프는 축이 $t = 1$이므로 구간 $[-1, 0]$에서 감소한다.\n따라서 구간 $(-1, 0)$ 사이에 한 근이 존재할 필요충분조건은 $h(-1)h(0) < 0$이다.\n(이때 축 $t = 1$은 $0$보다 오른쪽에 있으므로 나머지 한 근은 $t > 2$에 놓여 자동으로 두 근이 서로 다르고 한 근만 $(-1, 0)$에 속한다.)\n$$h(-1) = 1 + 2 + k = k + 3, \\quad h(0) = k$$\n이므로 $k(k + 3) < 0$, 즉 $-3 < k < 0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그방정식의 근의 위치 분리와 두 근의 곱을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "QUAD_ROOT_SEPARATION",
      "domain": "[-2, 4]",
      "elements": [
        "h(t) = t^2 - 2t + k (축 t=1) 포물선",
        "구간 (-1, 0) 표시",
        "h(-1) > 0, h(0) < 0 표시"
      ],
      "reason": "축 t=1이 (-1, 0)의 오른쪽에 있으므로 h(-1)>0, h(0)<0만으로 유일한 근 분리가 됨을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x의 구간 (1/7, 1)을 t = log_7 x의 구간 (-1, 0)으로 변환하고 이차함수 근의 분리 조건을 적용해야 한다.",
    "level": "상",
    "primaryMethod": "t=log_7 x로 치환해 근과 계수로 곱 49를 구하고, 1/7 < x < 1을 -1 < t < 0으로 바꾸어 근의 분리 h(-1)h(0)<0을 푼다.",
    "decisiveStep": "7x^2-8x+1=0의 두 근 1/7, 1을 t = log_7 x의 구간 (-1, 0)으로 변환해 k(k+3) < 0을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "로그방정식의 근의 분리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그방정식의 두 근의 곱과 이차방정식 두 근 사이의 근의 분리 조건을 결합한 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [],
    "integrationPattern": "ROOT_SEPARATION",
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
        "근과계수의관계",
        "치환",
        "이차부등식"
      ],
      "condition": []
    },
    "hold": ""
  }
];
