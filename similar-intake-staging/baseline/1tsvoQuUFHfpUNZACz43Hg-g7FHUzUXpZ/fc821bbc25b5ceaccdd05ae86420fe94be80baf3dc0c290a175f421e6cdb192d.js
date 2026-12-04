/* 23_중앙여고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_중앙여고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_중앙여고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_중앙여고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_중앙여고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 5,
  "totalScore": 21.1,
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$a > 0, a \\ne 1$이고 $\\sqrt[4]{a^3} = \\sqrt{a\\sqrt[4]{a^m}}$일 때, 상수 $m$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$\\frac{5}{2}$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "양변을 유리수 지수로 나타내면\n$$\\begin{aligned}\n\\text{좌변} &= \\sqrt[4]{a^3} = a^{\\frac{3}{4}} \\\\\n\\text{우변} &= \\sqrt{a\\sqrt[4]{a^m}} = \\left(a \\cdot a^{\\frac{m}{4}}\\right)^{\\frac{1}{2}} = \\left(a^{1+\\frac{m}{4}}\\right)^{\\frac{1}{2}} = a^{\\frac{4+m}{8}}\n\\end{aligned}$$\n$a > 0, a \\ne 1$이므로 지수가 서로 같아야 한다.\n$$\\begin{aligned}\n\\frac{3}{4} &= \\frac{4 + m}{8} \\\\\n6 &= 4 + m \\\\\nm &= 2\n\\end{aligned}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "이중 근호를 유리수 지수로 바꾸어 지수법칙으로 정리하고 일차방정식을 푸는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "양변의 거듭제곱근을 유리수 지수 $a^{\\frac{3}{4}}$과 $a^{\\frac{4+m}{8}}$로 변환한 뒤 지수를 비교해 $m=2$를 구한다.",
    "decisiveStep": "$\\frac{3}{4}=\\frac{4+m}{8}$에서 $m=2$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "이중 거듭제곱근을 유리수 지수로 변환한 뒤 지수법칙으로 지수를 비교해 m을 구하는 계산 문항 (H2-M1-RPM-005, FAMILY_ACTIVE)"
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
        "일차방정식"
      ],
      "conditions": [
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$50 \\le a \\le 80$, $10 \\le b \\le 20$일 때, $\\sqrt[3]{a} + \\sqrt{b}$의 값이 자연수가 되도록 하는 두 자연수 $a, b$에 대하여 $a - b$의 값은? [4.3점]",
    "choices": [
      "$42$",
      "$44$",
      "$46$",
      "$48$",
      "$50$"
    ],
    "answer": "④",
    "solution": "$\\sqrt[3]{a}$와 $\\sqrt{b}$가 각각 자연수가 되어야 하므로 $a$는 자연수의 세제곱수, $b$는 자연수의 제곱수이다.\n$$\\begin{aligned}\n50 \\le a \\le 80 &\\implies a = 4^3 = 64 \\quad (3^3=27, \\; 5^3=125) \\\\\n10 \\le b \\le 20 &\\implies b = 4^2 = 16 \\quad (3^2=9, \\; 5^2=25) \\\\\na - b &= 64 - 16 = 48\n\\end{aligned}$$\n따라서 정답은 ④이다.",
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
    "primaryMethod": "주어진 범위 $[50, 80]$과 $[10, 20]$ 안에서 $\\sqrt[3]{a}$와 $\\sqrt{b}$가 자연수가 되는 세제곱수 $a=64$와 제곱수 $b=16$을 찾는다.",
    "decisiveStep": "$a=4^3=64, b=4^2=16$을 구해 $a-b=48$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-001(거듭제곱근 > n제곱근)은 high2-math1-algebra.json에서 RPM_ONLY(NO_ACTIVE_MAPPING)로 분류되어 억지 매핑 금지"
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
        "자연수"
      ],
      "skill": [
        "대입",
        "분류"
      ],
      "conditions": [
        "자연수",
        "닫힌구간"
      ]
    },
    "hold": "RPM_ONLY"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$1$이 아닌 두 양수 $m, n$과 두 실수 $x, y$에 대하여 다음 두 조건이 성립할 때, $\\log_m(x^2 y + x y^2)$의 값은? [4.2점]\n\n\n(가) $xy$의 $n$제곱근 중 실수인 것은 $m^4$이다.\n(나) $n^{x+y}$의 제곱근 중 양수인 것은 $n^{\\frac{m^2}{2}}$이다.",
    "choices": [
      "$4n+2$",
      "$4n+1$",
      "$2n+4$",
      "$m+4n$",
      "$2m+4n$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의하여 $(m^4)^n = xy$이므로\n$$xy = m^{4n}$$\n조건 (나)에 의하여 $\\left(n^{\\frac{m^2}{2}}\\right)^2 = n^{x+y}$이므로\n$$n^{m^2} = n^{x+y} \\implies x + y = m^2$$\n구하는 식을 인수분해해 대입하면\n$$\\begin{aligned}\n\\log_m(x^2 y + x y^2) &= \\log_m\\{xy(x + y)\\} \\\\\n&= \\log_m(m^{4n} \\cdot m^2) \\\\\n&= \\log_m(m^{4n+2}) \\\\\n&= 4n + 2\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "거듭제곱근 조건 두 개를 지수식으로 번역하고 인수분해된 진수에 대입해 로그를 정리해야 한다.",
    "level": "상",
    "primaryMethod": "거듭제곱근의 정의로 $xy=m^{4n}$과 $x+y=m^2$을 유도한 뒤 $x^2y+xy^2=xy(x+y)$로 인수분해해 로그값을 구한다.",
    "decisiveStep": "$\\log_m\\{xy(x+y)\\}=\\log_m(m^{4n}\\cdot m^2)=4n+2$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-007(로그의 뜻 > 로그와 지수 관계)은 high2-math1-algebra.json에서 RPM_ONLY(NO_ACTIVE_MAPPING)로 분류되어 억지 매핑 금지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "로그"
      ],
      "coreConcepts": [
        "거듭제곱근",
        "로그"
      ],
      "skill": [
        "인수분해",
        "대입"
      ],
      "conditions": [
        "양수",
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "$x > 0$에서 부등식 $x^{\\log_3 x} \\ge k x^4$이 항상 성립하도록 하는 양수 $k$의 범위는? [4.1점]",
    "choices": [
      "$0 < k \\le \\frac{1}{9}$",
      "$0 < k \\le \\frac{1}{27}$",
      "$0 < k \\le \\frac{1}{81}$",
      "$0 < k \\le \\frac{1}{243}$",
      "$k \\ge 81$"
    ],
    "answer": "③",
    "solution": "$x > 0$이므로 양변에 밑이 $3$인 로그를 취하면\n$$\\begin{aligned}\n\\log_3\\left(x^{\\log_3 x}\\right) &\\ge \\log_3(k x^4) \\\\\n(\\log_3 x)^2 &\\ge \\log_3 k + 4\\log_3 x\n\\end{aligned}$$\n$t = \\log_3 x$라 두면 $x > 0$일 때 $t$는 모든 실수 값을 가지므로 모든 실수 $t$에 대하여\n$$t^2 - 4t - \\log_3 k \\ge 0$$\n이 항상 성립해야 한다. 이차식의 판별식 $D \\le 0$이어야 하므로\n$$\\begin{aligned}\n\\frac{D}{4} = (-2)^2 - (-\\log_3 k) &\\le 0 \\\\\n4 + \\log_3 k &\\le 0 \\\\\n\\log_3 k &\\le -4 \\implies k \\le 3^{-4} = \\frac{1}{81}\n\\end{aligned}$$\n$k$는 양수이므로 $0 < k \\le \\frac{1}{81}$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "지수에 로그가 포함된 절대부등식을 로그 치환 후 판별식 조건과 양수 하한으로 연결해야 한다.",
    "level": "상",
    "primaryMethod": "양변에 밑이 $3$인 로그를 취해 $t=\\log_3 x$의 모든 실수 이차부등식 $t^2-4t-\\log_3 k\\ge 0$으로 바꾼 뒤 판별식 $\\frac{D}{4}\\le 0$을 적용한다.",
    "decisiveStep": "$4+\\log_3 k\\le 0$에서 $k\\le\\frac{1}{81}$을 얻고 양수 조건으로 $0<k\\le\\frac{1}{81}$을 확정한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
      "why": "지수에 로그가 포함된 부등식 양변에 로그를 취해 이차부등식으로 환원하는 문항 (H2-M1-RPM-017, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수부등식",
        "로그부등식",
        "이차부등식"
      ],
      "coreConcepts": [
        "로그부등식",
        "판별식"
      ],
      "skill": [
        "치환",
        "절대부등식"
      ],
      "conditions": [
        "양수",
        "실수"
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
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": null,
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04"
    ],
    "content": "[서술형3] $(\\log_2 x)^2 - 3\\log_2 x + k = 0$의 한 근이 $4x^2 - 5x + 1 = 0$의 두 근 사이에 있을 때, 두 근의 곱과 상수 $k$의 범위를 구하시오. [5점]",
    "choices": [],
    "answer": "$8,\\; -10 < k < 0$",
    "solution": "먼저 $4x^2 - 5x + 1 = 0$을 풀면\n$$(4x - 1)(x - 1) = 0 \\implies x = \\frac{1}{4} \\text{ 또는 } x = 1$$\n주어진 로그방정식에서 $t = \\log_2 x$라 치환하면\n$$t^2 - 3t + k = 0$$\n한 근 $x$가 $\\frac{1}{4} < x < 1$에 속해야 하므로\n$$\\log_2\\frac{1}{4} < t < \\log_2 1 \\implies -2 < t < 0$$\n에 근이 존재해야 한다.\n\n\n첫째, $t^2 - 3t + k = 0$의 두 근을 $t_1 = \\log_2 x_1$, $t_2 = \\log_2 x_2$라 하면 근과 계수의 관계에 의하여\n$$\\begin{aligned}\nt_1 + t_2 &= 3 \\\\\n\\log_2 x_1 + \\log_2 x_2 &= 3 \\\\\n\\log_2(x_1 x_2) &= 3 \\implies x_1 x_2 = 2^3 = 8\n\\end{aligned}$$\n둘째, $f(t) = t^2 - 3t + k$라 하면 대칭축이 $t = \\frac{3}{2}$이므로 구간 $(-2, 0)$에 한 근이 존재할 필요충분조건은 $f(-2)f(0) < 0$이다.\n$$\\begin{aligned}\nf(-2) &= (-2)^2 - 3(-2) + k = k + 10 \\\\\nf(0) &= k \\\\\n(k + 10)k &< 0 \\implies -10 < k < 0\n\\end{aligned}$$\n따라서 두 근의 곱은 $8$, 상수 $k$의 범위는 $-10 < k < 0$이다.",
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
    "difficultyReason": "로그방정식의 두 근의 곱(근과 계수의 관계)과 치환된 이차방정식의 근의 분리 조건을 동시에 해결해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "기준 이차방정식의 두 근 $\\frac{1}{4}, 1$을 $t=\\log_2 x$로 변환해 $-2<t<0$을 얻고, 근과 계수의 관계로 두 근의 곱을, $f(-2)f(0)<0$으로 $k$의 범위를 구한다.",
    "decisiveStep": "$t_1+t_2=3$에서 $x_1 x_2=8$을 구하고, 대칭축 $t=\\frac{3}{2}$ 바깥 구간 $(-2,0)$ 조건 $f(-2)f(0)<0$으로 $-10<k<0$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-024(로그방정식 > 치환)는 high2-math1-algebra.json에서 RPM_ONLY(NO_ACTIVE_MAPPING)로 분류되어 억지 매핑 금지"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그방정식",
        "이차방정식"
      ],
      "coreConcepts": [
        "로그방정식",
        "근과계수의관계"
      ],
      "skill": [
        "치환",
        "근의분리"
      ],
      "conditions": [
        "열린구간"
      ]
    },
    "hold": "RPM_ONLY"
  }
];
