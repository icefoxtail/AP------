/* 23_금당고_1학기_중간_고2_수학II_유사 */
window.examTitle = "23_금당고_1학기_중간_고2_수학II_유사";
window.examDisplayTitle = "23_금당고_1학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "23_금당고_1학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_금당고_1학기_중간_고2_수학II.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학II",
  "curriculum": "2015",
  "questionCount": 20,
  "totalScore": 100,
  "generatedAt": "2026-11-24",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "Q01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "LIMIT",
    "category": "함수의 극한",
    "tags": [
      "H15-M2-01",
      "H15-M2-01-LIMIT",
      "LIMIT"
    ],
    "content": "함수 $f(x)$에서 $x$가 $-1$보다 작은 쪽에서 $-1$로 가까워질 때 $f(x)$는 $-2$에 가까워지고, $x$가 $1$보다 큰 쪽에서 $1$로 가까워질 때 $f(x)$는 $4$에 가까워진다. $\\displaystyle\\lim_{x\\to-1^-} f(x)+\\lim_{x\\to1^+} f(x)$의 값은?",
    "choices": [
      "$-2$",
      "$2$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "발문의 조건에서 $\\displaystyle\\lim_{x\\to -1^-}f(x)=-2$이고 $\\displaystyle\\lim_{x\\to 1^+}f(x)=4$이다.\n따라서 구하는 값은 $-2+4=2$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "PIECEWISE_LIMIT_GRAPH",
      "spec": "x=-1에서 좌극한이 -2이고 x=1에서 우극한이 4인 함수 y=f(x)의 그래프를 좌표평면 위에 열린 점·닫힌 점과 함께 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 그래프에서 좌극한과 우극한 값을 읽어 합산하는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 그래프에서 좌극한과 우극한을 직접 읽어 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "그래프에서 좌극한 lim_{x->-1-}f(x)=-2와 우극한 lim_{x->1+}f(x)=4를 읽어 합산",
    "decisiveStep": "-2+4=2 산출",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "좌극한·우극한"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
      "why": "함수의 극한 > 좌극한·우극한"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "그래프"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "좌극한",
        "우극한"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "Q02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "LIMIT",
    "category": "함수의 극한",
    "tags": [
      "H15-M2-01",
      "H15-M2-01-LIMIT",
      "LIMIT"
    ],
    "content": "$\\displaystyle\\lim_{x \\to \\infty} \\frac{4x^2+x+3}{x^2-2x+5}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "분자와 분모를 $x^2$으로 나누면\n$$\\lim_{x\\to\\infty}\\frac{4+\\dfrac{1}{x}+\\dfrac{3}{x^2}}{1-\\dfrac{2}{x}+\\dfrac{5}{x^2}}=\\frac{4}{1}=4$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "동차 유리함수의 무한대 극한을 최고차항 계수의 비로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분자·분모를 최고차항 x^2으로 나누어 무한대 극한 4 산출",
    "decisiveStep": "최고차항 계수 비 4/1=4 계산",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "무한대에서의 극한",
      "l4": "다항·유리함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_INFINITY_LEADING_TERM",
      "why": "무한대에서의 극한 > 다항·유리함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "유리함수",
        "극한"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "극한"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "Q03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CONTINUITY",
    "category": "함수의 연속",
    "tags": [
      "H15-M2-02",
      "H15-M2-02-CONTINUITY",
      "CONTINUITY"
    ],
    "content": "함수 $f(x) = \\begin{cases} x^2-5x+a & (x < 1) \\\\ 4x-a & (x \\ge 1) \\end{cases}$가 $x=1$에서 연속일 때, 상수 $a$의 값은?",
    "choices": [
      "$4$",
      "$-4$",
      "$0$",
      "$2$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$x=1$에서 연속이므로 좌극한과 함숫값이 같아야 한다.\n$$1-5+a=4-a \\implies 2a=8 \\implies a=4$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "구간별 함수의 경계점 x=1에서 좌극한과 함숫값을 일치시켜 상수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "x=1에서 좌극한 a-4와 함숫값 4-a를 같게 두어 a=4 산출",
    "decisiveStep": "2a=8에서 a=4 도출",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "연속 조건 > 구간별 함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "함수"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "좌극한",
        "우극한"
      ],
      "condition": [
        "연속"
      ]
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "Q04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "DERIVATIVE",
    "category": "미분계수와 도함수",
    "tags": [
      "H15-M2-04",
      "H15-M2-04-DERIVATIVE",
      "DERIVATIVE"
    ],
    "content": "함수 $f(x)=3x^3-4x+2$에 대하여 $f'(1)$의 값은?",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$f'(x)=9x^2-4$이므로 $f'(1)=9(1)^2-4=5$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "다항함수 미분 공식으로 도함수를 구해 x=1을 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "삼차함수 f(x)=3x^3-4x+2를 미분한 f'(x)=9x^2-4에 x=1 대입해 5 계산",
    "decisiveStep": "f'(1)=9-4=5 산출",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "도함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "도함수 > 도함수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼차함수"
      ],
      "goal": [
        "미분계수"
      ],
      "method": [
        "도함수"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "Q05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "LIMIT",
    "category": "함수의 극한",
    "tags": [
      "H15-M2-01",
      "H15-M2-01-LIMIT",
      "LIMIT"
    ],
    "content": "$\\displaystyle\\lim_{x \\to -3} \\frac{x+3}{\\sqrt{x+12}-3}$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "분모를 유리화하면 $x\\ne -3$에서\n$$\\frac{(x+3)(\\sqrt{x+12}+3)}{(x+12)-9}=\\sqrt{x+12}+3$$\n따라서 $\\displaystyle\\lim_{x\\to -3}(\\sqrt{x+12}+3)=\\sqrt{9}+3=6$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "0/0 꼴 무리식 극한에서 분모를 유리화해 약분하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분모 유리화로 (x+3) 인수를 약분해 극한값 sqrt(9)+3=6 산출",
    "decisiveStep": "유리화 후 sqrt(x+12)+3에 x=-3 대입",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "함수의 극한 > 극한값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "무리식",
        "극한"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "유리화"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "Q06",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "LIMIT",
    "category": "함수의 극한",
    "tags": [
      "H15-M2-01",
      "H15-M2-01-LIMIT",
      "LIMIT"
    ],
    "content": "다항함수 $f(x)$가 다음 조건을 모두 만족시킬 때, $\\displaystyle\\lim_{x \\to 0} f(x)$의 값은?\n\n\n> (가) $\\displaystyle\\lim_{x \\to \\infty} \\frac{f(x)}{x^2-3x+2} = 3$\n> (나) $\\displaystyle\\lim_{x \\to 1} \\frac{f(x)}{x-1} = 4$",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $f(x)=3x^2+bx+c$ 꼴이다.\n조건 (나)에서 $f(1)=0$이고 $f'(1)=4$이므로\n$f'(x)=6x+b$에서 $f'(1)=6+b=4 \\implies b=-2$이고, $f(1)=3-2+c=0 \\implies c=-1$이다.\n따라서 $\\displaystyle\\lim_{x\\to 0}f(x)=f(0)=c=-1$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "무한대 극한 차수 결정과 0/0 꼴 미정계수 결정을 결합해 상수항을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한으로 이차식 f(x)=3x^2+bx+c를 세우고 x=1 미분계수 조건으로 b=-2, c=-1 산출",
    "decisiveStep": "f'(1)=6+b=4, f(1)=0 연립으로 상수항 c=-1 결정",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
      "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
      "why": "극한의 성질 > 미정계수"
    },
    "crossConceptKeys": [
      "DERIVATIVE_DEFINITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "다항식",
        "극한"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "계수비교",
        "미분계수"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "Q07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CONTINUITY",
    "category": "함수의 연속",
    "tags": [
      "H15-M2-02",
      "H15-M2-02-CONTINUITY",
      "CONTINUITY"
    ],
    "content": "모든 실수 $x$에서 연속인 함수 $f(x)$가 $(x-3)f(x)=x^2+ax+b$를 만족시키고 $f(5)=4$일 때, $f(3)$의 값은? (단, $a, b$는 상수)",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$x=3$에서 좌변이 $0$이므로 $9+3a+b=0$이다.\n또한 $f(5)=4$를 대입하면 $2\\cdot 4=25+5a+b \\implies 25+5a+b=8$이다.\n두 식을 연립하면 $16+2a=8 \\implies a=-4$, $b=3$이다.\n따라서 $x\\ne 3$에서 $f(x)=\\dfrac{x^2-4x+3}{x-3}=x-1$이고, 연속성에 의해 $f(3)=3-1=2$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "항등식과 함숫값 조건으로 이차식 계수를 구한 뒤 연속성으로 f(3)을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "x=3 항등 조건과 f(5)=4를 연립해 a=-4, b=3을 구하고 약분 극한으로 f(3)=2 산출",
    "decisiveStep": "9+3a+b=0, 25+5a+b=8 연립 후 (x-1)에 x=3 대입",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": null,
      "why": "연속 조건 > 미정계수"
    },
    "crossConceptKeys": [
      "LIMIT"
    ],
    "conditionKeys": [],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "given": [
        "함수",
        "함숫값"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "연립방정식",
        "극한"
      ],
      "condition": [
        "연속"
      ]
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "Q08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "DERIVATIVE_APPLICATION",
    "category": "도함수의 활용(2)",
    "tags": [
      "H15-M2-06",
      "H15-M2-06-DERIVATIVE_APPLICATION",
      "DERIVATIVE_APPLICATION"
    ],
    "content": "닫힌구간 $[1, 5]$에서 함수 $f(x)=\\sqrt{3x+1}$의 최댓값을 $M$, 함수 $g(x)=\\dfrac{4x-2}{x+1}$의 최솟값을 $m$이라 할 때, $M+m$의 값은?",
    "choices": [
      "$5$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$f(x)=\\sqrt{3x+1}$은 구간 $[1, 5]$에서 증가하므로 최댓값은 $M=f(5)=\\sqrt{16}=4$이다.\n$g(x)=4-\\dfrac{6}{x+1}$은 $g'(x)=\\dfrac{6}{(x+1)^2}>0$으로 증가하므로 최솟값은 $m=g(1)=\\dfrac{4-2}{1+1}=1$이다.\n따라서 $M+m=4+1=5$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "닫힌구간에서 두 증가함수의 최댓값과 최솟값을 각각 구해 더하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "닫힌구간 [1,5]에서 무리함수·분수함수의 단조증가성을 판정해 양 끝값으로 M=4, m=1 산출",
    "decisiveStep": "M=f(5)=4, m=g(1)=1 결정 후 합 5 계산",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
      "templateKey": "TPL_FUNCTION_DOMAIN_OPTIMIZATION",
      "why": "최대·최소 > 구간 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "무리함수",
        "유리함수",
        "닫힌구간"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "증가감소"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "Q09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "DERIVATIVE_DEFINITION",
    "category": "미분계수와 도함수",
    "tags": [
      "H15-M2-03",
      "H15-M2-03-DERIVATIVE_DEFINITION",
      "DERIVATIVE_DEFINITION"
    ],
    "content": "함수 $f(x)=x^2-2x+3$에 대하여 $x$의 값이 $a$에서 $a+1$까지 변할 때의 평균변화율이 $7$일 때, 상수 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "평균변화율은\n$$\\frac{f(a+1)-f(a)}{(a+1)-a}=\\{(a+1)^2-2(a+1)+3\\}-(a^2-2a+3)=2a-1$$\n$2a-1=7$이므로 $a=4$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "이차함수의 주어진 구간 평균변화율 식을 정리해 일차방정식을 푸는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "구간 [a, a+1] 평균변화율 2a-1=7을 풀어 상수 a=4 계산",
    "decisiveStep": "2a-1=7에서 a=4 산출",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "평균변화율·순간변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
      "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
      "why": "미분계수 > 평균변화율·순간변화율"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "이차함수",
        "평균변화율"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "평균변화율"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "Q10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "TANGENT",
    "category": "도함수의 활용(1)",
    "tags": [
      "H15-M2-05",
      "H15-M2-05-TANGENT",
      "TANGENT"
    ],
    "content": "곡선 $y=-x^2+5x-4$에 접하고 기울기가 $1$인 접선의 방정식은?",
    "choices": [
      "$y=x-2$",
      "$y=x-1$",
      "$y=x$",
      "$y=x+1$",
      "$y=x+2$"
    ],
    "answer": "③",
    "solution": "$f(x)=-x^2+5x-4$라 하면 $f'(x)=-2x+5$이다.\n$-2x+5=1 \\implies x=2$이고 $f(2)=-4+10-4=2$이므로 접점은 $(2, 2)$이다.\n따라서 접선의 방정식은 $y-2=1(x-2)$, 즉 $y=x$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "기울기가 주어진 이차함수 접선의 방정식을 도함수로 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "도함수 -2x+5=1로 접점 (2,2)를 구해 접선 y=x 산출",
    "decisiveStep": "-2x+5=1에서 접점 (2,2) 도출",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENT_CONSTRUCTION",
      "why": "접선 > 접선의 방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "곡선",
        "기울기"
      ],
      "goal": [
        "접선의방정식"
      ],
      "method": [
        "도함수",
        "접선의방정식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "Q11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "LIMIT",
    "category": "함수의 극한",
    "tags": [
      "H15-M2-01",
      "H15-M2-01-LIMIT",
      "LIMIT"
    ],
    "content": "함수 $f$는 구간 $[-3,3]$을 포함하는 열린 구간에서 연속이다. 구간 $[-3,3]$에서 $y=f(x)$의 그래프는 점 $(-3,3),(-2,2),(-1,1),(0,1),(1,0),(2,1),(3,0)$을 이 순서대로 선분으로 이은 것이다. 정수 $a\\,(-3\\le a\\le3)$에 대하여 $\\displaystyle\\lim_{x\\to a}\\frac{x}{f(x)}$의 값이 존재하도록 하는 모든 $a$의 개수는?",
    "choices": [
      "$3$",
      "$5$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "연속 조건 및 주어진 값으로 각 정수 $a$에 대해 $\\displaystyle\\lim_{x\\to a}\\frac{x}{f(x)}$를 조사하면:\n- $a=-3$: $f(x)\\to 3$이므로 $\\dfrac{-3}{3}=-1$ (존재)\n- $a=-2$: $f(x)\\to 2$이므로 $\\dfrac{-2}{2}=-1$ (존재)\n- $a=-1$: 좌·우극한 모두 $f(x)\\to 1$이므로 $\\dfrac{-1}{1}=-1$ (존재)\n- $a=0$: $f(x)\\to 1$이므로 $\\dfrac{0}{1}=0$ (존재)\n- $a=1$: $f(x)\\to 0$이고 분자 $x\\to 1\\ne 0$이므로 극한이 존재하지 않는다.\n- $a=2$: $f(x)\\to 1$이므로 $\\dfrac{2}{1}=2$ (존재)\n- $a=3$: $f(x)\\to 0$이고 분자 $x\\to 3\\ne 0$이므로 극한이 존재하지 않는다.\n따라서 조건을 만족시키는 정수는 $-3, -2, -1, 0, 2$의 $5$개이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "PIECEWISE_LINEAR_CONTINUITY_GRAPH",
      "spec": "구간 [-3, 3]에서 (-3,3)-(-2,2)-(-1,1)-(0,1)-(1,0)-(2,1)-(3,0)을 지나는 구간별 직선 그래프 y=f(x)를 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수와 곱함수의 연속 조건을 극한값 비교로 판정하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 정수 지점별 분모의 좌우극한과 0 여부를 모두 점검해야 하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "정수 -3..3에서 그래프 극한값을 판독해 분모가 0이 아닌 점 5개 산출",
    "decisiveStep": "a=1, 3에서 분모 0 발산 제외 후 5개 도출",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "함수의 극한 > 극한값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "given": [
        "그래프",
        "유리식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "극한",
        "경우분류"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "Q12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CONTINUITY",
    "category": "함수의 연속",
    "tags": [
      "H15-M2-02",
      "H15-M2-02-CONTINUITY",
      "CONTINUITY"
    ],
    "content": "다항함수 $f(x)$는 $\\displaystyle\\lim_{x \\to \\infty} \\frac{f(x)}{x^2-3x+5} = 1$을 만족시킨다. 함수 $g(x) = \\begin{cases} \\dfrac{1}{x-4} & (x \\ne 4) \\\\ 1 & (x = 4) \\end{cases}$에 대하여 함수 $f(x)g(x)$가 실수 전체의 집합에서 연속일 때, $f(2)$의 값은?",
    "choices": [
      "$-4$",
      "$-1$",
      "$0$",
      "$4$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$\\displaystyle\\lim_{x\\to\\infty}\\frac{f(x)}{x^2-3x+5}=1$이므로 $f(x)$는 최고차항의 계수가 $1$인 이차함수이다.\n$f(x)g(x)$가 $x=4$에서 연속이려면 $\\displaystyle\\lim_{x\\to 4}\\frac{f(x)}{x-4}=f(4)g(4)=f(4)$가 존재해야 하므로 $f(4)=0$이다.\n$f(x)=(x-4)(x-r)$이라 두면 $\\displaystyle\\lim_{x\\to 4}\\frac{f(x)}{x-4}=4-r=f(4)=0$이므로 $r=4$이다.\n따라서 $f(x)=(x-4)^2$이므로 $f(2)=(2-4)^2=4$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "분수형 불연속 함수와의 곱이 연속이 되기 위한 다항식 중근 조건을 추론하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "차수·계수 결정 후 x=4 연속 조건으로 중근 (x-4)^2을 도출해 f(2)=4 산출",
    "decisiveStep": "lim_{x->4} f(x)/(x-4) = f(4) = 0에서 f(x)=(x-4)^2 확정",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "연속 조건 > 구간별 함수"
    },
    "crossConceptKeys": [
      "LIMIT"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "다항식",
        "유리함수"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "극한",
        "인수분해"
      ],
      "condition": [
        "연속"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "Q13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "DERIVATIVE_APPLICATION",
    "category": "도함수의 활용(3)",
    "tags": [
      "H15-M2-06",
      "H15-M2-06-DERIVATIVE_APPLICATION",
      "DERIVATIVE_APPLICATION"
    ],
    "content": "모든 자연수 $k$에 대하여 두 곡선 $y=x^3+k$, $y=3x^2-6x$는 한 점에서만 만난다. 두 곡선의 교점의 $x$좌표가 열린구간 $(-2, -1)$에 속하게 하는 모든 자연수 $k$의 개수는?",
    "choices": [
      "$21$",
      "$19$",
      "$20$",
      "$22$",
      "$23$"
    ],
    "answer": "①",
    "solution": "교점의 $x$좌표는 $x^3+k=3x^2-6x \\implies k=-x^3+3x^2-6x$를 만족시킨다.\n$F(x)=-x^3+3x^2-6x$라 하면 $F'(x)=-3x^2+6x-6=-3(x-1)^2-3<0$이므로 $F(x)$는 실수 전체에서 감소한다.\n따라서 $x\\in(-2, -1)$일 때 $F(-1)<k<F(-2)$이다.\n$F(-1)=1+3+6=10$, $F(-2)=8+12+12=32$이므로 $10<k<32$이다.\n자연수 $k$는 $11, 12, \\dots, 31$로 모두 $31-11+1=21$개이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "상수 분리를 통해 삼차함수의 단조성을 보이고 열린구간 근 존재를 함숫값 부등식으로 푸는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "k=-x^3+3x^2-6x의 단조감소성을 도함수로 보이고 (-2,-1) 함숫값 범위 10<k<32에서 21개 산출",
    "decisiveStep": "F'=-3(x-1)^2-3<0 확인 후 F(-1)=10 < k < F(-2)=32 도출",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(3)",
      "l3": "방정식과 부등식",
      "l4": "근의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_EQUATION_INEQUALITY",
      "templateKey": "TPL_ROOT_COUNT_BY_EXTREMA",
      "why": "방정식과 부등식 > 근의 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INEQUALITY_SOLVE",
    "item4slot": {
      "given": [
        "곡선",
        "열린구간"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "도함수",
        "증가감소"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "Q14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "DERIVATIVE_DEFINITION",
    "category": "미분계수와 도함수",
    "tags": [
      "H15-M2-03",
      "H15-M2-03-DERIVATIVE_DEFINITION",
      "DERIVATIVE_DEFINITION"
    ],
    "content": "곡선 $y=f(x)$ 위의 점 $(3, f(3))$에서 접선의 기울기가 $4$일 때, $\\displaystyle\\lim_{h \\to 0} \\frac{f(3+h)-f(3-5h)}{2h}$의 값은?",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$f'(3)=4$이고\n$$\\lim_{h\\to 0}\\frac{f(3+h)-f(3-5h)}{2h}=\\frac{1-(-5)}{2}f'(3)=3\\cdot 4=12$$\n따라서 정답은 ③이다.",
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
    "difficultyReason": "접선 기울기 조건을 f'(3)=4로 바꾸고 대칭 차분 극한을 정리하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "미분계수 정의 변형으로 극한을 3f'(3)으로 정리하고 f'(3)=4를 대입해 12 산출",
    "decisiveStep": "(1-(-5))/2 * f'(3) = 3*4 = 12 계산",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 > 정의로 미분계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "접선",
        "기울기"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "미분계수"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "Q15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "DERIVATIVE",
    "category": "미분계수와 도함수",
    "tags": [
      "H15-M2-04",
      "H15-M2-04-DERIVATIVE",
      "DERIVATIVE"
    ],
    "content": "미분가능한 함수 $f(x)$가 모든 실수 $x, y$에 대하여\n$$f(x+y)=f(x)+f(y)+2xy$$\n를 만족시킨다. $f'(1)=5$일 때, $f'(10)$의 값은?",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 $y$에 대하여 미분하면 $f'(x+y)=f'(y)+2x$이다.\n$y=0$을 대입하면 $f'(x)=f'(0)+2x$이고, $f'(1)=f'(0)+2=5$에서 $f'(0)=3$이다.\n따라서 $f'(10)=3+2(10)=23$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "함수방정식에서 도함수 식을 유도하고 주어진 미분계수로 상수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "함수방정식을 y로 미분해 f'(x)=f'(0)+2x를 얻고 f'(1)=5로 f'(0)=3을 구해 f'(10)=23 계산",
    "decisiveStep": "f'(0)=3 결정 후 f'(10)=23 산출",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
      "templateKey": "TPL_LOCAL_DERIVATIVE_CONSTRAINT_FUNCTION_DETERMINE",
      "why": "도함수 > 미분법"
    },
    "crossConceptKeys": [
      "DERIVATIVE_DEFINITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "함수방정식",
        "미분계수"
      ],
      "goal": [
        "미분계수"
      ],
      "method": [
        "도함수"
      ],
      "condition": [
        "미분가능"
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "DERIVATIVE_APPLICATION",
    "category": "도함수의 활용(1)",
    "tags": [
      "H15-M2-06",
      "H15-M2-06-DERIVATIVE_APPLICATION",
      "DERIVATIVE_APPLICATION"
    ],
    "content": "함수 $f(x)=x^2-4x$에 대하여 닫힌구간 $[1, a]$에서 평균값의 정리를 만족시키는 상수 $c$의 값이 $4$일 때, 실수 $a$의 값은? (단, $a>1$)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$f'(x)=2x-4$이므로 $f'(4)=8-4=4$이다.\n평균값 정리에 의해 $\\dfrac{f(a)-f(1)}{a-1}=f'(4)=4$이므로\n$$\\frac{(a^2-4a)-(-3)}{a-1}=\\frac{(a-1)(a-3)}{a-1}=a-3=4 \\implies a=7$$\n따라서 정답은 ③이다.",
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
    "difficultyReason": "평균값 정리의 상수 c가 주어졌을 때 구간의 오른쪽 끝점 a를 역산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "평균값 정리 c=4 조건에서 평균변화율 (a-3)=f'(4)=4를 풀어 구간 끝점 a=7 산출",
    "decisiveStep": "a-3=4에서 a=7 계산",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "변화율"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "평균값 정리 기초 > 변화율"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "given": [
        "이차함수",
        "닫힌구간"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "평균값정리",
        "인수분해"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "Q17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "단답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "LIMIT",
    "category": "함수의 극한",
    "tags": [
      "H15-M2-01",
      "H15-M2-01-LIMIT",
      "LIMIT"
    ],
    "content": "<단답형 1> $t>0$인 실수 $t$에 대하여 직선 $y=x+t$와 곡선 $y=3x^2$이 만나는 두 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하자. 점 $\\mathrm{A}$를 지나고 $x$축에 평행한 직선이 곡선 $y=3x^2$와 만나는 점 중 점 $\\mathrm{A}$가 아닌 점을 $\\mathrm{C}$, 점 $\\mathrm{B}$에서 선분 $\\mathrm{AC}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\displaystyle\\lim_{t \\to 0^+} \\frac{\\overline{\\mathrm{AH}}-\\overline{\\mathrm{CH}}}{6t}$의 값을 구하시오. (단, 점 $\\mathrm{A}$의 $x$좌표는 양수이다.)",
    "choices": [],
    "answer": "$\\dfrac{1}{3}$",
    "solution": "$3x^2-x-t=0$의 두 근은 $x_A=\\dfrac{1+\\sqrt{1+12t}}{6}>0$, $x_B=\\dfrac{1-\\sqrt{1+12t}}{6}<0$이다.\n대칭성에 의해 $x_C=-x_A$, $x_H=x_B$이므로\n$\\overline{\\mathrm{AH}}=x_A-x_B$, $\\overline{\\mathrm{CH}}=x_B-(-x_A)=x_A+x_B$이다.\n따라서 $\\overline{\\mathrm{AH}}-\\overline{\\mathrm{CH}}=-2x_B=\\dfrac{\\sqrt{1+12t}-1}{3}$이므로\n$$\\lim_{t\\to 0^+}\\frac{\\overline{\\mathrm{AH}}-\\overline{\\mathrm{CH}}}{6t}=\\lim_{t\\to 0^+}\\frac{\\sqrt{1+12t}-1}{18t}=\\lim_{t\\to 0^+}\\frac{12}{18(\\sqrt{1+12t}+1)}=\\frac{12}{36}=\\frac{1}{3}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "PARABOLA_CHORD_PERPENDICULAR_FOOT",
      "spec": "포물선 y=3x^2과 직선 y=x+t의 두 교점 A(x_A>0), B(x_B<0), 점 A와 y축 대칭인 점 C, 그리고 B에서 선분 AC에 내린 수선의 발 H를 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 좌표의 근과 계수의 관계 및 직각삼각형 비례식으로 극한값을 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 교점 근의 공식을 대칭 선분 길이 차로 정리해 유리화 극한을 구하는 상 난이도 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "교점 근의 공식 x_B=(1-sqrt(1+12t))/6을 구해 AH-CH=-2x_B의 유리화 극한 1/3 산출",
    "decisiveStep": "AH-CH=-2x_B 정리 후 분자 유리화로 1/3 계산",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "함수의 극한 > 극한값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "포물선",
        "직선"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "근의공식",
        "유리화"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "단답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "DERIVATIVE_DEFINITION",
    "category": "미분계수와 도함수",
    "tags": [
      "H15-M2-03",
      "H15-M2-03-DERIVATIVE_DEFINITION",
      "DERIVATIVE_DEFINITION"
    ],
    "content": "<단답형 2> 미분가능한 두 함수 $f(x), g(x)$가 다음 조건을 모두 만족시킬 때, $f(1)f'(1) + g(1)g'(1)$의 값을 구하시오.\n\n\n> (가) $f(x)+g(x) = 4x^2-2x+3$\n> (나) $\\displaystyle\\lim_{h \\to 0} \\frac{f(1+h)g(1+h)-f(1)g(1)}{h} = -7$",
    "choices": [],
    "answer": "37",
    "solution": "조건 (가)에서 $f(1)+g(1)=4-2+3=5$, 양변을 미분하면 $f'(x)+g'(x)=8x-2$이므로 $f'(1)+g'(1)=6$이다.\n조건 (나)는 곱 $f(x)g(x)$의 $x=1$에서의 미분계수이므로 $f'(1)g(1)+f(1)g'(1)=-7$이다.\n따라서\n$$f(1)f'(1)+g(1)g'(1)=\\{f(1)+g(1)\\}\\{f'(1)+g'(1)\\}-\\{f'(1)g(1)+f(1)g'(1)\\}=5\\cdot 6-(-7)=37$$",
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
    "difficultyReason": "미분계수 극한을 곱의 미분법으로 해석해 대칭식 변형으로 값을 구하는 표준 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "곱의 미분계수 -7과 합 식의 함숫값·도함숫값을 곱셈공식으로 변형해 37 산출",
    "decisiveStep": "(f(1)+g(1))(f'(1)+g'(1)) - (f'(1)g(1)+f(1)g'(1)) = 37 계산",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분계수",
      "l4": "정의로 미분계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
      "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
      "why": "미분계수 > 정의로 미분계수"
    },
    "crossConceptKeys": [
      "DERIVATIVE"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "given": [
        "함수",
        "극한"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "곱의미분법",
        "미분계수"
      ],
      "condition": [
        "미분가능"
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "Q19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서술형",
    "score": 10,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CONTINUITY",
    "category": "함수의 연속",
    "tags": [
      "H15-M2-02",
      "H15-M2-02-CONTINUITY",
      "CONTINUITY"
    ],
    "content": "<서술형 1> $a>3$인 상수 $a$에 대하여 함수 $f(x)$를\n$$f(x) = \\begin{cases} x^2-6x+5 & (x \\le 3) \\\\ -x^2+ax & (x > 3) \\end{cases}$$\n라 하자. 최고차항의 계수가 $1$인 삼차함수 $g(x)$에 대하여 함수 $h(x)$가 다음 조건을 모두 만족시킬 때, $4 \\times h(1)$의 값을 풀이과정과 함께 상세하게 서술하시오.\n\n\n> (가) $h(x)$는 실수 전체의 집합에서 연속이다.\n> (나) $x \\ne 1, x \\ne a$일 때, $h(x) = \\dfrac{g(x)}{f(x)}$\n> (다) $h(1) = h(a)$",
    "choices": [],
    "answer": "-10",
    "solution": "$f(1)=0$이고 $f(a)=-a^2+a^2=0$ ($a>3$)이므로 $h(x)$가 연속이려면 $g(1)=g(a)=0$이어야 한다.\n또한 $x=3$에서 $f(x)$의 좌극한은 $9-18+5=-4$, 우극한은 $-9+3a$이고 $a>3$에서 $-9+3a>0\\ne -4$이므로 $h(x)=\\dfrac{g(x)}{f(x)}$가 $x=3$에서 연속이려면 $g(3)=0$이어야 한다.\n최고차항의 계수가 $1$인 삼차함수이므로 $g(x)=(x-1)(x-a)(x-3)$이다.\n- $h(1)=\\displaystyle\\lim_{x\\to 1}\\frac{(x-1)(x-a)(x-3)}{(x-1)(x-5)}=\\frac{(1-a)(-2)}{-4}=-\\frac{a-1}{2}$\n- $h(a)=\\displaystyle\\lim_{x\\to a}\\frac{(x-1)(x-a)(x-3)}{-x(x-a)}=-\\frac{(a-1)(a-3)}{a}$\n조건 (다)에서 $h(1)=h(a)$이고 $a>3$이므로 $\\dfrac{1}{2}=\\dfrac{a-3}{a} \\implies a=2a-6 \\implies a=6$이다.\n따라서 $h(1)=-\\dfrac{6-1}{2}=-\\dfrac{5}{2}$이므로 $4\\times h(1)=-10$이다.",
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
    "difficultyReason": "분모의 영점과 이음점 불연속을 모두 상쇄하는 삼차함수 인수를 추론해 방정식을 푸는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "분모 영점 1, a와 불연속점 3에서 g(x)=(x-1)(x-a)(x-3)을 확정하고 h(1)=h(a)로 a=6, 4h(1)=-10 산출",
    "decisiveStep": "불연속점 x=3에서 g(3)=0 도출 후 h(1)=h(a)에서 a=6 계산",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속 조건",
      "l4": "구간별 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_CONDITION",
      "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
      "why": "연속 조건 > 구간별 함수"
    },
    "crossConceptKeys": [
      "LIMIT"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "삼차함수",
        "유리함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "인수분해",
        "극한"
      ],
      "condition": [
        "연속"
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "Q20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "score": 10,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "LIMIT",
    "category": "함수의 극한",
    "tags": [
      "H15-M2-01",
      "H15-M2-01-LIMIT",
      "LIMIT"
    ],
    "content": "<서술형 2> 그림과 같이 점 $(0, k)$에서 곡선 $y=2x^2$에 그은 두 접선을 각각 $l, m$이라 하자. $x$축과 두 직선 $l, m$으로 만들어지는 삼각형에 내접하는 원의 반지름을 $r(k)$라 할 때, $\\displaystyle\\lim_{k \\to 0^-} \\frac{3r(k)}{k}$의 값을 풀이과정과 함께 상세하게 서술하시오. (단, $k<0$)",
    "choices": [],
    "answer": "$-\\dfrac{3}{2}$",
    "solution": "곡선 $y=2x^2$ 위의 두 접점의 $x$좌표를 $p, -p$ ($p>0$)라 하면 도함수 $y'=4x$로부터 두 접선은\n$$y=4px-2p^2,\\quad y=-4px-2p^2$$\n두 접선이 점 $(0, k)$를 지나므로 $k=-2p^2$ ($p=\\sqrt{-k/2}$)이다.\n두 접선의 $x$절편은 $\\pm\\dfrac{p}{2}$이므로 $x$축과 두 접선이 만드는 삼각형의 밑변은 $p$, 높이는 $2p^2$, 빗변은 $\\sqrt{\\left(\\dfrac{p}{2}\\right)^2+(2p^2)^2}=p\\sqrt{\\dfrac{1}{4}+4p^2}$이다.\n삼각형의 넓이 $S=\\dfrac{1}{2}\\cdot p\\cdot 2p^2=p^3$, 반둘레 $s=\\dfrac{p}{2}+p\\sqrt{\\dfrac{1}{4}+4p^2}$이므로 내접원의 반지름은\n$$r(k)=\\frac{S}{s}=\\frac{p^2}{\\dfrac{1}{2}+\\sqrt{\\dfrac{1}{4}+4p^2}}$$\n$k\\to 0-$일 때 $p\\to 0+$이므로\n$$\\lim_{k\\to 0^-}\\frac{3r(k)}{k}=\\lim_{p\\to 0^+}\\frac{3r(k)}{-2p^2}=\\lim_{p\\to 0^+}\\frac{-3}{2\\left(\\dfrac{1}{2}+\\sqrt{\\dfrac{1}{4}+4p^2}\\right)}=\\frac{-3}{2\\left(\\dfrac{1}{2}+\\dfrac{1}{2}\\right)}=-\\frac{3}{2}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "PARABOLA_TANGENTS_INSCRIBED_CIRCLE",
      "spec": "점 (0,k)(k<0)에서 포물선 y=2x^2에 그은 두 접선 l, m과 x축이 이루는 이등변삼각형 및 그 안에 내접하는 반지름 r(k)의 원을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 방정식과 내접원 반지름 공식으로 r(k)의 극한값을 구하는 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 밖 점의 접선, 이등변삼각형 내접원 반지름, 도형 극한을 결합한 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "접점 매개변수 p로 k=-2p^2과 내접원 반지름 r(k)를 표현해 p->0+ 극한 -3/2 산출",
    "decisiveStep": "S=r*s로 r(k)를 p^2/(1/2+sqrt(1/4+4p^2))로 나타낸 뒤 k=-2p^2 대입",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "함수의 극한",
      "l4": "극한값 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": null,
      "why": "함수의 극한 > 극한값 계산"
    },
    "crossConceptKeys": [
      "TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "포물선",
        "접선",
        "원"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "접선의방정식",
        "극한"
      ],
      "condition": []
    },
    "hold": ""
  }
];
