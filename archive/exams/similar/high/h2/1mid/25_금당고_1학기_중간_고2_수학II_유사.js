/* 25_금당고_1학기_중간_고2_수학II_유사 */
window.examTitle = "25_금당고_1학기_중간_고2_수학II_유사";
window.examDisplayTitle = "25_금당고_1학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "25_금당고_1학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/1mid/25_금당고_1학기_중간_고2_수학II.js",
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
    "score": 3.8,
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
    "content": "곡선 $y=3x^2-2x+5$ 위의 점 $(1, 6)$에서의 접선의 기울기를 구하면?",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$f(x)=3x^2-2x+5$라 하면 도함수는 $f'(x)=6x-2$이다.\n점 $(1, 6)$에서의 접선의 기울기는 $f'(1)=6(1)-2=4$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 도함수에 접점의 x좌표 1을 바로 대입해 기울기를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수 y=3x^2-2x+5를 미분한 y'=6x-2에 x=1을 대입해 접선 기울기 4 산출",
    "decisiveStep": "f'(1)=6-2=4 계산",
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
        "곡선",
        "접점"
      ],
      "goal": [
        "기울기"
      ],
      "method": [
        "도함수"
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
    "score": 3.8,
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
    "content": "등식 $\\displaystyle\\lim_{x\\to 5} \\dfrac{\\sqrt{x+a}-b}{x-5} = \\dfrac{1}{4}$이 성립할 때, 상수 $a, b$의 값은?",
    "choices": [
      "$a=1, b=2$",
      "$a=-2, b=1$",
      "$a=2, b=-1$",
      "$a=-1, b=2$",
      "$a=-1, b=-2$"
    ],
    "answer": "④",
    "solution": "$x\\to 5$일 때 분모가 $0$으로 수렴하고 극한값이 존재하므로 분자도 $0$으로 수렴한다.\n$$\\sqrt{5+a}-b=0 \\implies b=\\sqrt{5+a}\\;(b>0)$$\n분자를 유리화하면\n$$\\lim_{x\\to 5}\\frac{(\\sqrt{x+a}-b)(\\sqrt{x+a}+b)}{(x-5)(\\sqrt{x+a}+b)}=\\lim_{x\\to 5}\\frac{x+a-(5+a)}{(x-5)(\\sqrt{x+a}+b)}=\\frac{1}{2b}=\\frac{1}{4}$$\n이므로 $b=2$이고 $b^2=5+a=4$에서 $a=-1$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리식이 포함된 0/0 부정형 극한에서 분자 유리화로 두 미정계수를 연립해 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "0/0 꼴 극한 조건 sqrt(5+a)=b와 분자 유리화 극한 1/(2b)=1/4를 연립해 a=-1, b=2 산출",
    "decisiveStep": "1/(2b)=1/4에서 b=2 결정 후 5+a=b^2=4로 a=-1 도출",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "given": [
        "무리식",
        "극한"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "유리화"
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
    "score": 3.8,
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
    "content": "함수 $f(x)=\\begin{cases} \\dfrac{x^2-3x+m}{x-2} & (x \\ne 2) \\\\ n-2 & (x=2) \\end{cases}$이 모든 실수 $x$에서 연속이 되도록 상수 $m, n$의 값을 정할 때, $m+n$의 값은?",
    "choices": [
      "$5$",
      "$3$",
      "$2$",
      "$1$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "$x=2$에서 연속이어야 하므로 $\\displaystyle\\lim_{x\\to 2} f(x)=f(2)$이다.\n분모 $x-2\\to 0$이므로 분자도 $0$으로 수렴해야 하여 $2^2-3(2)+m=0 \\implies m=2$이다.\n이때 $\\displaystyle\\lim_{x\\to 2}\\frac{x^2-3x+2}{x-2}=\\lim_{x\\to 2}(x-1)=1$이므로 $n-2=1$에서 $n=3$이다.\n따라서 $m+n=2+3=5$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 정의 함수의 x=2 연속성을 극한값=함숫값 조건으로 풀어 두 미정계수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "x=2 연속 조건으로 분자 0 조건에서 m=2, 약분 극한값 1=n-2에서 n=3을 구해 m+n=5 산출",
    "decisiveStep": "m=2 대입 약분 후 극한값 1=n-2에서 n=3 결정",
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
        "유리함수"
      ],
      "goal": [
        "합"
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
    "id": 4,
    "sourceQid": "Q04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "함수 $f(x)$에 대하여 $f'(2)=3$일 때, 극한값 $\\displaystyle\\lim_{h\\to 0} \\dfrac{f(2-3h)-f(2)}{-3h}$을 구하면?",
    "choices": [
      "$-9$",
      "$-3$",
      "$3$",
      "$6$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$k=-3h$로 치환하면 $h\\to 0$일 때 $k\\to 0$이므로\n$$\\lim_{h\\to 0}\\frac{f(2-3h)-f(2)}{-3h}=\\lim_{k\\to 0}\\frac{f(2+k)-f(2)}{k}=f'(2)=3$$\n이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미분계수의 정의 형태에서 증분 -3h를 치환해 f'(2) 값을 바로 읽는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "k=-3h 치환으로 미분계수 정의식 lim (f(2+k)-f(2))/k = f'(2)=3 적용",
    "decisiveStep": "분모와 증분이 -3h로 일치해 그대로 f'(2)=3임을 확인",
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
        "미분계수"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "치환",
        "미분계수"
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
    "content": "다음 중 극한값이 옳은 것은?",
    "choices": [
      "$\\displaystyle\\lim_{x\\to\\infty} \\left(\\dfrac{3}{x} - \\dfrac{1}{x+2}\\right) = 1$",
      "$\\displaystyle\\lim_{x\\to 1} \\dfrac{x^2+2x-3}{x-1} = 2$",
      "$\\displaystyle\\lim_{x\\to\\infty} \\dfrac{4x^2+x-1}{x^2+2x+3} = \\dfrac{1}{4}$",
      "$\\displaystyle\\lim_{x\\to\\infty} \\dfrac{3x^2+x+1}{x^3-2x+1} = 3$",
      "$\\displaystyle\\lim_{x\\to 7} \\dfrac{\\sqrt{x+2}-3}{x-7} = \\dfrac{1}{6}$"
    ],
    "answer": "⑤",
    "solution": "① $\\dfrac{3}{x}\\to 0$, $\\dfrac{1}{x+2}\\to 0$이므로 극한값은 $0$이다.\n② $\\dfrac{x^2+2x-3}{x-1}=x+3$이므로 $x\\to 1$일 때 극한값은 $4$이다.\n③ 최고차항 계수의 비이므로 극한값은 $4$이다.\n④ 분모의 차수가 더 크므로 극한값은 $0$이다.\n⑤ $\\dfrac{\\sqrt{x+2}-3}{x-7}=\\dfrac{1}{\\sqrt{x+2}+3}\\to\\dfrac{1}{6}$이므로 옳다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0/0 꼴과 무한대/무한대 꼴의 다섯 가지 기본 극한 계산을 모두 검증해야 하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "무한대 극한 차수 비교, 인수분해 약분, 유리화 극한을 5개 선지별로 판별",
    "decisiveStep": "⑤번 식 분자 유리화 후 1/(sqrt(x+2)+3) -> 1/6 확인",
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
        "극한"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "인수분해",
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
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "DERIVATIVE",
    "category": "미분계수와 도함수",
    "tags": [
      "H15-M2-04",
      "H15-M2-04-DERIVATIVE",
      "DERIVATIVE"
    ],
    "content": "함수 $y=(3x^2-2x)(x^2+5)$의 도함수는?",
    "choices": [
      "$y' = (6x-2)\\cdot 2x$",
      "$y' = (6x-2)(x^2+5) + (3x^2-2x)\\cdot 2x$",
      "$y' = 6x(x^2+5) + (3x^2-2x)\\cdot 2x$",
      "$y' = (6x-2)(x^2+5) - (3x^2-2x)\\cdot 2x$",
      "$y' = (3x-2)(x^2+5) + (3x^2-2x)x^2$"
    ],
    "answer": "②",
    "solution": "곱의 미분법 $(uv)'=u'v+uv'$을 적용하면\n$$y'=(3x^2-2x)'(x^2+5)+(3x^2-2x)(x^2+5)'=(6x-2)(x^2+5)+(3x^2-2x)\\cdot 2x$$\n이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 곱에 곱의 미분법 공식을 그대로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "곱의 미분법 (uv)'=u'v+uv'을 u=3x^2-2x, v=x^2+5에 직접 적용",
    "decisiveStep": "(6x-2)(x^2+5)+(3x^2-2x)*2x 도출",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "도함수",
      "l4": "미분법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
      "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
      "why": "도함수 > 미분법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "도함수"
      ],
      "method": [
        "곱의미분법"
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
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "TANGENT",
    "category": "도함수의 활용(1)",
    "tags": [
      "H15-M2-05",
      "H15-M2-05-TANGENT",
      "TANGENT"
    ],
    "content": "곡선 $y=x^2-3x+4$에 접하고 기울기가 $5$인 접선의 방정식은?",
    "choices": [
      "$y=5x-8$",
      "$y=5x-10$",
      "$y=5x-11$",
      "$y=5x-12$",
      "$y=5x-14$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2-3x+4$라 하면 $f'(x)=2x-3$이다.\n접선의 기울기가 $5$이므로 $2x-3=5 \\implies x=4$이다.\n$f(4)=16-12+4=8$이므로 접점은 $(4, 8)$이고 접선의 방정식은\n$$y-8=5(x-4) \\implies y=5x-12$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 주어진 접선 문제로 도함수 방정식을 풀어 접점을 찾은 뒤 직선식을 세우는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "기울기 조건 f'(x)=2x-3=5로 접점 (4,8)을 구해 접선 y=5x-12 산출",
    "decisiveStep": "2x-3=5에서 x=4, 접점 (4,8) 결정 후 접선식 완성",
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
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학II_유사/q07-solution.svg",
    "solutionImageCaption": "접점 (4,8)에서 포물선과 기울기 5인 직선이 만난다."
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
    "category": "도함수의 활용(1)",
    "tags": [
      "H15-M2-06",
      "H15-M2-06-DERIVATIVE_APPLICATION",
      "DERIVATIVE_APPLICATION"
    ],
    "content": "함수 $f(x)=x^2+2x$에 대하여 닫힌구간 $[1, 3]$에서 평균값 정리를 만족시키는 실수 $c$의 값은?",
    "choices": [
      "$2$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "①",
    "solution": "평균값 정리에 의해 $\\dfrac{f(3)-f(1)}{3-1}=f'(c)$인 $c\\in(1, 3)$가 존재한다.\n$$\\frac{15-3}{2}=6,\\quad f'(c)=2c+2$$\n따라서 $2c+2=6$에서 $c=2$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 주어진 닫힌구간에 평균값 정리 공식을 직접 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "구간 [1,3]의 평균변화율 6과 f'(c)=2c+2를 같게 두어 c=2 산출",
    "decisiveStep": "(f(3)-f(1))/2 = 6 = 2c+2에서 c=2 도출",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "이차함수",
        "닫힌구간"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "평균값정리"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학II_유사/q08-solution.svg",
    "solutionImageCaption": "할선 AB와 x=2에서의 접선은 모두 기울기가 6이어서 서로 평행하다."
  },
  {
    "id": 9,
    "sourceQid": "Q09",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "content": "연속함수 $y=f(x)$의 그래프가 여섯 점 $(-2, 5), (-1, 0), (0, -2), (1, 1), (2, 3), (3, 10)$을 지날 때, 방정식 $f(x)=x^2$은 열린구간 $(-2, 3)$에서 적어도 몇 개의 실근을 갖는지 구하면?",
    "choices": [
      "$2$개",
      "$4$개",
      "$3$개",
      "$5$개",
      "$6$개"
    ],
    "answer": "③",
    "solution": "$h(x)=f(x)-x^2$이라 두면 $h(x)$는 연속함수이고 각 점에서의 함숫값은 다음과 같다.\n- $h(-2)=5-4=1>0$\n- $h(-1)=0-1=-1<0$\n- $h(0)=-2-0=-2<0$\n- $h(1)=1-1=0$\n- $h(2)=3-4=-1<0$\n- $h(3)=10-9=1>0$\n사잇값 정리에 의해 열린구간 $(-2, -1)$과 $(2, 3)$에서 각각 적어도 $1$개의 실근이 존재하고, $x=1$도 방정식의 실근이다.\n따라서 열린구간 $(-2, 3)$에서 적어도 $3$개의 실근을 갖는다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 표에서 차함수를 만들어 사잇값 정리 부호 변화와 영점을 함께 세는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "차함수 h(x)=f(x)-x^2의 부호 변화 구간 (-2,-1), (2,3)과 영점 x=1로 최소 3개 실근 판정",
    "decisiveStep": "h(-2)h(-1)<0, h(1)=0, h(2)h(3)<0 확인으로 실근 3개 도출",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속함수의 성질",
      "l4": "사잇값 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
      "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
      "why": "연속함수의 성질 > 사잇값 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "함수",
        "방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "사잇값정리"
      ],
      "condition": [
        "열린구간"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학II_유사/q09-solution.svg",
    "solutionImageCaption": "차이 함수의 여섯 값을 모두 지나는 한 가지 연속 그래프이다. 처음과 마지막 부호 변화에서 한 번씩, 가운데의 표시된 점에서 한 번 x축과 만난다."
  },
  {
    "id": 10,
    "sourceQid": "Q10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 5.1,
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
    "content": "두 함수 $f(x), g(x)$가 $\\displaystyle\\lim_{x\\to\\infty} f(x)=\\infty$, $\\displaystyle\\lim_{x\\to\\infty} \\{g(x)-kf(x)\\}=2$를 만족시킬 때, $\\displaystyle\\lim_{x\\to\\infty} \\dfrac{2f(x)+3g(x)}{f(x)+2g(x)} = 1$이다. 상수 $k$를 구하면?",
    "choices": [
      "$-3$",
      "$-2$",
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{1}{2}$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "$h(x)=g(x)-kf(x)$라 두면 $\\displaystyle\\lim_{x\\to\\infty}h(x)=2$이고 $g(x)=kf(x)+h(x)$이다.\n$\\displaystyle\\lim_{x\\to\\infty}\\frac{h(x)}{f(x)}=0$이므로 분자와 분모를 $f(x)$로 나누면\n$$\\lim_{x\\to\\infty}\\frac{2+3\\left(k+\\dfrac{h(x)}{f(x)}\\right)}{1+2\\left(k+\\dfrac{h(x)}{f(x)}\\right)}=\\frac{2+3k}{1+2k}=1$$\n($1+2k=0$, 즉 $k=-\\dfrac{1}{2}$이면 분모가 유한하고 분자는 무한대로 발산하므로 극한값이 $1$이 될 수 없다.)\n$2+3k=1+2k$에서 $k=-1$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "발산 함수와 수렴 차이를 치환해 부정형 극한식의 미정계수를 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "h(x)=g(x)-kf(x) 치환 후 분자·분모를 f(x)로 나누어 (2+3k)/(1+2k)=1에서 k=-1 산출",
    "decisiveStep": "g(x)=kf(x)+h(x) 대입 후 (2+3k)/(1+2k)=1 풀이",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "극한의 성질 > 대수적 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "given": [
        "극한"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "치환",
        "극한"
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
    "score": 5.3,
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
    "content": "미분가능한 함수 $f(x)$가 모든 실수 $x, y$에 대하여\n$$f(2x+y)=f(2x)+f(y)-8xy$$\n를 만족시키고 $f'(0)=5$일 때, $f'(4)$의 값을 구하면?",
    "choices": [
      "$-15$",
      "$-13$",
      "$-12$",
      "$-11$",
      "$-9$"
    ],
    "answer": "④",
    "solution": "주어진 항등식에서 $x$를 고정하고 양변을 $y$에 대하여 미분하면\n$$f'(2x+y)=f'(y)-8x$$\n여기에 $y=0$을 대입하면 $f'(2x)=f'(0)-8x=5-8x$이다.\n$2x=4$, 즉 $x=2$를 대입하면 $f'(4)=5-8(2)=-11$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 함수방정식에서 한 변수로 미분하거나 미분계수 정의를 이용해 도함수 식을 유도해야 하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "함수방정식 f(2x+y)=f(2x)+f(y)-8xy를 y에 대해 미분해 f'(2x)=5-8x를 구하고 f'(4)=-11 계산",
    "decisiveStep": "y=0 대입으로 f'(2x)=5-8x 도출 후 x=2 대입",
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
    "integrationPattern": "REINTERPRETATION",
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
    "id": 12,
    "sourceQid": "Q12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 5.3,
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
    "content": "함수 $y=f(x)$는 $x=-2$, $x=2$를 제외한 모든 실수에서 연속이다. $x=-2$에서 좌극한은 $1$, 우극한은 $-1$이고 $f(-2)$는 정의되지 않는다. $x=2$에서 좌극한과 우극한은 모두 $3$이고 $f(2)=1$이다. 다음 보기에서 옳지 않은 것을 모두 고르면?\n\n> **<보기>**\n> ㄱ. $\\displaystyle\\lim_{x\\to -2} f(x)$의 값이 존재한다.\n> ㄴ. 함수 $f(x)$의 불연속점은 $2$개이다.\n> ㄷ. $\\displaystyle\\lim_{x\\to 2} f(x)$의 값이 존재한다.\n> ㄹ. $f(-2)$와 $f(2)$의 값이 모두 존재한다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "주어진 조건에서:\n- $x=-2$에서 좌극한($1$)과 우극한($-1$)이 다르므로 $\\displaystyle\\lim_{x\\to -2} f(x)$는 존재하지 않는다. (ㄱ: 거짓)\n- 불연속점은 $x=-2$와 $x=2$의 $2$곳이다. (ㄴ: 참)\n- $x=2$에서 좌극한과 우극한이 모두 $3$이므로 극한값이 존재한다. (ㄷ: 참)\n- $f(-2)$는 정의되어 있지 않고 $f(2)=1$이므로 모두 존재한다는 설명은 틀렸다. (ㄹ: 거짓)\n따라서 옳지 않은 것은 ㄱ, ㄹ이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "function_graph 도식 작도 지원",
      "spec": "x=-2에서 좌극한 1(빈 원), 우극한 -1(빈 원), 함숫값 미정의이고, x=2에서 좌극한·우극한 3(빈 원), 함숫값 f(2)=1(검은 점)인 함수 y=f(x) 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 도식이 제시되어 있고 풀이는 경우의 수·극한·접선 계산으로 완결되므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 극한 존재, 함숫값 존재, 불연속점 개수를 종합 판정하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 좌우극한과 함숫값 정의 여부를 x=-2, x=2에서 판독해 옳지 않은 보기 ㄱ, ㄹ 판별",
    "decisiveStep": "x=-2 좌우극한 불일치 및 함숫값 미정의 판독",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "한 점에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": "TPL_CONTINUITY_POINT_JUDGMENT",
      "why": "연속의 뜻 > 한 점에서의 연속"
    },
    "crossConceptKeys": [
      "LIMIT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "그래프"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "극한",
        "좌극한",
        "우극한"
      ],
      "condition": [
        "연속"
      ]
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학II_유사/q12-problem.svg",
    "imageAlt": "제시된 조건을 만족하는 예시 그림이다. x가 −2인 수직선의 두 점은 비어 있고, x가 2일 때 높이 3에는 빈 점, 높이 1에는 채운 점이 있다."
  },
  {
    "id": 13,
    "sourceQid": "Q13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 5.7,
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
    "content": "오른쪽 그림과 같이 곡선 $y=2x^3-5x$ 위의 점 $\\mathrm{A}(1, -3)$에서의 접선이 이 곡선과 다시 만나는 점을 $\\mathrm{B}$라 하고, 곡선 위의 점 $\\mathrm{P}$가 두 점 $\\mathrm{A}, \\mathrm{B}$ 사이를 움직일 때, 삼각형 $\\mathrm{PAB}$의 넓이의 최댓값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$f(x)=2x^3-5x$라 하면 $f'(x)=6x^2-5$이므로 점 $\\mathrm{A}(1, -3)$에서의 접선 기울기는 $f'(1)=1$이다.\n접선의 방정식은 $y+3=x-1$, 즉 $y=x-4$이다.\n곡선과 접선의 교점을 구하면\n$$2x^3-5x=x-4 \\implies 2x^3-6x+4=2(x-1)^2(x+2)=0$$\n이므로 다시 만나는 점은 $\\mathrm{B}(-2, -6)$이다.\n$-2\\le x\\le 1$에서 점 $\\mathrm{P}(x, 2x^3-5x)$와 직선 $\\mathrm{AB}$ 사이의 연직 거리는 $(x-4)-(2x^3-5x)=-2(x-1)^2(x+2)\\ge 0$? (구간 $[-2,1]$에서 $x+2\\ge 0$이므로 $2(x-1)^2(x+2)\\ge 0$, 즉 $(2x^3-5x)-(x-4)=2(x-1)^2(x+2)\\ge 0$이다.)\n삼각형 $\\mathrm{PAB}$의 넓이는\n$$S(x)=\\frac{1}{2}\\cdot\\{1-(-2)\\}\\cdot 2(x-1)^2(x+2)=3(x-1)^2(x+2)$$\n$F(x)=(x-1)^2(x+2)$라 두면 $F'(x)=2(x-1)(x+2)+(x-1)^2=3(x-1)(x+1)=0$이므로 구간 $(-2, 1)$에서 $x=-1$일 때 극대이자 최대이다.\n따라서 최댓값은 $3\\cdot F(-1)=3\\cdot (-2)^2\\cdot 1=12$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "curve_and_tangent 도식 작도 지원",
      "spec": "삼차함수 y=2x^3-5x와 그 위의 점 A(1,-3)에서의 접선이 B(-2,-6)에서 다시 만나며, A와 B 사이의 곡선 위에 점 P가 놓여 삼각형 PAB를 이룬 그림"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 도식이 제시되어 있고 풀이는 경우의 수·극한·접선 계산으로 완결되므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 방정식, 삼차방정식 교점, 삼각형 넓이의 미분 최대화를 3단계로 결합한 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "접선 y=x-4와 교점 B(-2,-6)을 구하고 삼각형 넓이 S(x)=3(x-1)^2(x+2)의 x=-1 최댓값 12 산출",
    "decisiveStep": "넓이식 3(x-1)^2(x+2) 도출 후 x=-1에서 최댓값 12 계산",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(2)",
      "l3": "최대·최소",
      "l4": "도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
      "templateKey": "TPL_MODELED_QUANTITY_OPTIMIZATION",
      "why": "최대·최소 > 도형 활용"
    },
    "crossConceptKeys": [
      "TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "삼차함수",
        "접선"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "접선의방정식",
        "도함수"
      ],
      "condition": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학II_유사/q13-problem.svg",
    "imageAlt": "곡선 위의 A를 지나는 접선은 다시 B에서 만난다. A와 B 사이의 곡선 위에 있는 점 P와 삼각형을 나타낸다."
  },
  {
    "id": 14,
    "sourceQid": "Q14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 5.8,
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
    "content": "$x$에 대한 다항식 $f(x)$가 $\\displaystyle\\lim_{x\\to 1} \\dfrac{f(x)}{x-1}=2$, $\\displaystyle\\lim_{x\\to 3} \\dfrac{f(x)}{x-3}=18$을 만족시킨다고 한다. 다항식 $f(x)$ 중에서 차수가 가장 낮은 다항식을 $g(x)$라 할 때, $\\displaystyle\\lim_{x\\to\\infty} \\dfrac{g(x)}{x^3}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "두 극한이 존재하므로 $f(1)=f(3)=0$이다.\n$f(x)=(x-1)(x-3)q(x)$라 두면\n- $\\displaystyle\\lim_{x\\to 1}\\frac{f(x)}{x-1}=-2q(1)=2 \\implies q(1)=-1$\n- $\\displaystyle\\lim_{x\\to 3}\\frac{f(x)}{x-3}=2q(3)=18 \\implies q(3)=9$\n차수가 가장 낮은 다항식 $g(x)$가 되려면 $q(x)=ax+b$인 일차식이어야 하므로\n$$a+b=-1,\\quad 3a+b=9$$\n두 식을 연립하면 $2a=10$, 즉 $a=5$ ($b=-6$)이다.\n따라서 $g(x)=(x-1)(x-3)(5x-6)$이므로 $\\displaystyle\\lim_{x\\to\\infty}\\frac{g(x)}{x^3}=5$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점의 0/0 극한 조건으로 다항식의 인수와 최소 차수를 결정한 뒤 무한대 극한으로 최고차항 계수를 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "0/0 꼴 극한으로 인수 (x-1)(x-3)을 추출하고 몫 q(x)=ax+b의 조건 q(1)=-1, q(3)=9로 최고차항 계수 5 산출",
    "decisiveStep": "q(1)=-1, q(3)=9 연립으로 일차식 최고차항 계수 a=5 결정",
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
        "인수분해",
        "계수비교"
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
    "score": 6,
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
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$와 실수 전체의 집합에서 정의된 함수 $g(x)$가 모든 실수 $x$에 대하여\n$$(x-3)g(x) = |f(x)|$$\n를 만족시킨다. 함수 $g(x)$가 $x=3$에서 연속이고 $g(6)=0$일 때, $f(8)$의 값은?",
    "choices": [
      "$50$",
      "$40$",
      "$32$",
      "$25$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$x\\ne 3$에서 $g(x)=\\dfrac{|f(x)|}{x-3}$이고 $g(x)$가 $x=3$에서 연속이므로 $\\displaystyle\\lim_{x\\to 3}\\dfrac{|f(x)|}{x-3}$이 존재해야 한다.\n따라서 $f(3)=0$이므로 $f(x)=(x-3)q(x)$라 하면\n$$g(x)=\\frac{|x-3|}{x-3}|q(x)|$$\n이때 $x\\to 3-$에서의 좌극한은 $-|q(3)|$, $x\\to 3+$에서의 우극한은 $|q(3)|$이므로 두 값이 같으려면 $q(3)=0$이어야 한다.\n즉 $f(x)$는 $(x-3)^2$을 인수로 갖고, $g(6)=0$에서 $f(6)=0$이므로\n$$f(x)=(x-3)^2(x-6)$$\n따라서 $f(8)=(8-3)^2(8-6)=25\\cdot 2=50$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 분수함수의 연속 조건으로 삼차함수의 중근 인수를 추론해야 하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "절댓값 함수 |f(x)|/(x-3)의 x=3 좌우극한 일치 조건으로 (x-3)^2 인수를 도출해 f(x)=(x-3)^2(x-6) 결정",
    "decisiveStep": "-|q(3)|=|q(3)|에서 q(3)=0, 즉 중근 (x-3)^2 확정",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "given": [
        "삼차함수",
        "절댓값"
      ],
      "goal": [
        "함숫값"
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
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "content": "[단답형 1] 함수 $f(x)$가 모든 실수 $x$에 대하여\n$$-3x^2+3x \\le f(x) \\le 3x^2+3x$$\n를 만족시킬 때, 극한값 $\\displaystyle\\lim_{x\\to 0+} \\dfrac{\\{f(x)\\}^2}{x\\{4x+f(x)\\}}$을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{9}{7}$",
    "solution": "$x>0$에서 부등식의 각 변을 $x$로 나누면\n$$-3x+3 \\le \\frac{f(x)}{x} \\le 3x+3$$\n$x\\to 0+$일 때 좌변과 우변이 모두 $3$으로 수렴하므로 함수의 극한의 대소 관계에 의해 $\\displaystyle\\lim_{x\\to 0+}\\frac{f(x)}{x}=3$이다.\n따라서\n$$\\lim_{x\\to 0+}\\frac{\\{f(x)\\}^2}{x\\{4x+f(x)\\}}=\\lim_{x\\to 0+}\\frac{\\left(\\dfrac{f(x)}{x}\\right)^2}{4+\\dfrac{f(x)}{x}}=\\frac{3^2}{4+3}=\\frac{9}{7}$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한의 대소 관계(샌드위치 정리)와 식 변형을 결합해 극한값을 구하는 표준 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "부등식을 x로 나누어 극한 lim_{x->0+} f(x)/x=3을 구한 뒤 분수식 분모·분자를 x^2으로 나누어 9/7 계산",
    "decisiveStep": "샌드위치 정리로 lim_{x->0+} f(x)/x = 3 도출",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 극한",
      "l3": "극한의 성질",
      "l4": "대수적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIMIT_VALUE_CALC",
      "templateKey": "TPL_LIMIT_OPERATION_LAWS",
      "why": "극한의 성질 > 대수적 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "부등식"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "극한의성질"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학II_유사/q16-solution.svg",
    "solutionImageCaption": "오른쪽에서 0에 가까워질 때 비교하는 두 직선의 높이가 모두 3에 가까워진다. 가운데 함수 f(x)/x는 그려 넣지 않았다."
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
    "content": "[단답형 2] 곡선 $y=\\sqrt{5x}$ 위의 점 $\\mathrm{A}(a, b)$에서 $x$축에 내린 수선의 발을 $\\mathrm{B}$라 하자. 원점 $\\mathrm{O}$가 중심이고 점 $\\mathrm{A}$를 지나는 원과 원점 $\\mathrm{O}$가 중심이고 점 $\\mathrm{B}$를 지나는 두 원의 반지름의 길이의 차를 $f(a)$라 할 때, $\\displaystyle\\lim_{a\\to\\infty} f(a)$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{5}{2}$",
    "solution": "점 $\\mathrm{A}(a, b)$가 $y=\\sqrt{5x}$ 위의 점이므로 $b=\\sqrt{5a}$ ($a>0$)이고, 점 $\\mathrm{B}$는 $(a, 0)$이다.\n두 원의 반지름의 길이는 $\\overline{\\mathrm{OA}}=\\sqrt{a^2+b^2}=\\sqrt{a^2+5a}$, $\\overline{\\mathrm{OB}}=a$이므로\n$$f(a)=\\sqrt{a^2+5a}-a=\\frac{5a}{\\sqrt{a^2+5a}+a}=\\frac{5}{\\sqrt{1+\\dfrac{5}{a}}+1}$$\n따라서 $\\displaystyle\\lim_{a\\to\\infty}f(a)=\\frac{5}{1+1}=\\frac{5}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 조건에서 반지름 차 함수를 세우고 무한대-무한대 부정형을 유리화해 푸는 표준 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "두 원 반지름 차 f(a)=sqrt(a^2+5a)-a를 유리화해 무한대 극한 5/2 계산",
    "decisiveStep": "f(a)=sqrt(a^2+5a)-a 유리화 후 5/(1+1)=5/2 도출",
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
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "given": [
        "곡선",
        "원"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "유리화"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학II_유사/q17-solution.svg",
    "solutionImageCaption": "곡선 위에서 a=5인 한 예로, 원점 중심인 두 원의 반지름은 직각삼각형 OBA의 빗변 OA와 밑변 OB이다."
  },
  {
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서술형",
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
    "content": "[서·논술형 1] 함수 $f(x)=(3x+1)^3$에 대한 $f'(1)$을 미분계수의 정의만 이용하여 풀이 과정을 서술하시오. (단, 도함수를 이용하여 풀이 시 점수 없음.)",
    "choices": [],
    "answer": "144",
    "solution": "미분계수의 정의에 의해\n$$f'(1)=\\lim_{h\\to 0}\\frac{f(1+h)-f(1)}{h}$$\n$f(1)=(3+1)^3=4^3=64$이고, $f(1+h)=\\{3(1+h)+1\\}^3=(4+3h)^3=64+144h+108h^2+27h^3$이므로\n$$\\begin{aligned}\nf'(1) &= \\lim_{h\\to 0}\\frac{(64+144h+108h^2+27h^3)-64}{h} \\\\\n&= \\lim_{h\\to 0}(144+108h+27h^2) = 144\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수 공식을 쓰지 않고 미분계수의 극한 정의로 삼차식을 직접 전개·약분하는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "미분계수의 정의 lim_{h->0} (f(1+h)-f(1))/h에 f(x)=(3x+1)^3을 전개·약분해 144 산출",
    "decisiveStep": "(4+3h)^3-64를 전개해 h를 약분하고 극한 144 계산",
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
        "삼차함수"
      ],
      "goal": [
        "미분계수"
      ],
      "method": [
        "미분계수"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "Q19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서술형",
    "score": 7,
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
    "content": "[서·논술형 2] 양수 $a$에 대하여 점 $(a, 0)$에서 곡선 $y=3x^3$에 그은 접선과 점 $(0, a)$에서 곡선 $y=3x^3$에 그은 접선이 서로 평행할 때, $9a$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "2",
    "solution": "$y=3x^3$에서 $y'=9x^2$이므로 접점 $(t, 3t^3)$에서의 접선의 방정식은\n$$y-3t^3=9t^2(x-t) \\implies y=9t^2x-6t^3$$\n1) 점 $(a, 0)$에서 그은 접선: $0=9t^2a-6t^3=3t^2(3a-2t)$.\n만약 $t=0$이면 접선의 기울기가 $0$이나, 점 $(0, a)$ ($a>0$)에서 $y=3x^3$에 그은 접선은 기울기가 $0$일 수 없으므로(접점 $s=0$이면 접선 $y=0$이 되어 $(0,a)$를 지나지 않음) $t=\\dfrac{3a}{2}>0$이다. 즉 $a=\\dfrac{2t}{3}$이다.\n2) 점 $(0, a)$에서 그은 접선의 접점을 $(s, 3s^3)$이라 하면 $a=-6s^3$이고 $a>0$이므로 $s<0$이다.\n두 접선이 서로 평행하므로 기울기가 같아 $9t^2=9s^2$이고, $t>0, s<0$이므로 $s=-t$이다.\n따라서 $a=-6(-t)^3=6t^3$이다.\n$6t^3=\\dfrac{2t}{3}$ ($t>0$)에서 $t^2=\\dfrac{1}{9}$, $t=\\dfrac{1}{3}$이다.\n그러므로 $a=\\dfrac{2}{3}\\cdot\\dfrac{1}{3}=\\dfrac{2}{9}$이고 $9a=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 밖 서로 다른 두 점에서 그은 접선의 평행 조건을 접점 매개변수로 연립해 푸는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "곡선 밖 두 점 (a,0), (0,a)의 접점 매개변수 t, s에 평행 조건 s=-t를 적용해 a=2/9, 9a=2 계산",
    "decisiveStep": "t=3a/2>0, s=-t<0에서 6t^3=2t/3을 풀어 t=1/3, 9a=2 도출",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "접선",
      "l4": "접점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DERIVATIVE",
      "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY",
      "why": "접선 > 접점 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PARALLEL"
    ],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "given": [
        "곡선",
        "접선"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "접선의방정식",
        "연립방정식"
      ],
      "condition": [
        "평행"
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
    "score": 8,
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
    "content": "[서·논술형 3] 실수 전체의 집합에서 정의된 함수\n$$f(x) = \\begin{cases} 4-x & (x < 1) \\\\ x-a & (x \\ge 1) \\end{cases}$$\n이 있다. 함수 $g(x)=f(x)\\{f(-x)+a\\}$가 $x=b$에서만 불연속일 때, $a \\times b$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "5",
    "solution": "$f(x)$는 $x=1$에서만 불연속일 가능성이 있고, $f(-x)$는 $x=-1$에서만 불연속일 가능성이 있으므로 $g(x)$가 불연속이 될 수 있는 후보는 $x=-1$과 $x=1$뿐이다.\n각 구간에서 $g(x)$를 구하면:\n- $x<-1$: $f(x)=4-x$, $f(-x)=-x-a$이므로 $g(x)=(4-x)(-x)$\n- $-1<x<1$: $f(x)=4-x$, $f(-x)=4+x$이므로 $g(x)=(4-x)(x+4+a)$\n- $x>1$: $f(x)=x-a$, $f(-x)=4+x$이므로 $g(x)=(x-a)(x+4+a)$\n1) $x=-1$에서의 연속 조건: $\\lim_{x\\to -1-}g(x)=5$, $\\lim_{x\\to -1+}g(x)=5(3+a)=15+5a$. 같으려면 $a=-2$이다.\n2) $x=1$에서의 연속 조건: $\\lim_{x\\to 1-}g(x)=3(5+a)=15+3a$, $\\lim_{x\\to 1+}g(x)=(1-a)(5+a)=5-4a-a^2$. 같으려면 $a^2+7a+10=(a+2)(a+5)=0$, 즉 $a=-2$ 또는 $a=-5$이다.\n$a=-2$이면 $x=-1$과 $x=1$ 모두에서 연속이 되어 불연속점이 없다.\n따라서 오직 한 점 $x=b$에서만 불연속이 되려면 $a=-5$이어야 하며, 이때 $x=1$에서는 연속이고 $x=-1$에서만 불연속이므로 $b=-1$이다.\n그러므로 $a\\times b=(-5)\\times(-1)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x)와 f(-x)의 곱으로 구성된 구간별 함수에서 두 경계점의 연속 조건을 동시에 판별하는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "x=-1과 x=1 경계별로 곱함수 g(x)의 좌우극한을 비교해 유일 불연속점 조건 a=-5, b=-1 산출",
    "decisiveStep": "x=-1 연속 조건 a=-2, x=1 연속 조건 (a+2)(a+5)=0에서 유일 불연속점 a=-5, b=-1 도출",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "given": [
        "함수"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "좌극한",
        "우극한"
      ],
      "condition": [
        "연속"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학II_유사/q20-solution.svg",
    "solutionImageCaption": "a가 −5이면 x=−1의 왼쪽 함수값은 5이고 오른쪽 극한은 −10이다. x=1에서는 두 쪽이 높이 0에서 이어진다."
  }
];
