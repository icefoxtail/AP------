/* 24_금당고_1학기_중간_고2_수학II_유사 */
window.examTitle = "24_금당고_1학기_중간_고2_수학II_유사";
window.examDisplayTitle = "24_금당고_1학기_중간_고2_수학II_유사";
window.examMeta = {
  "stem": "24_금당고_1학기_중간_고2_수학II_유사",
  "sourceArchiveFile": "original/high/h2/1mid/24_금당고_1학기_중간_고2_수학II.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학II",
  "curriculum": "2015",
  "questionCount": 19,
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
    "score": 3.5,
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
    "content": "다음 중 극한값이 틀린 것은?",
    "choices": [
      "$\\displaystyle\\lim_{x\\to 3} (2x+1)=7$",
      "$\\displaystyle\\lim_{x\\to 1} \\frac{x^2+2x-3}{x-1}=4$",
      "$\\displaystyle\\lim_{x\\to \\infty} \\left(\\frac{2}{x}+\\frac{3}{x+1}\\right)=0$",
      "$\\displaystyle\\lim_{x\\to 7} \\frac{\\sqrt{x+2}-3}{x-7}=\\frac{1}{3}$",
      "$\\displaystyle\\lim_{x\\to \\infty} \\frac{3x^2-x+1}{x^2+2x-3}=3$"
    ],
    "answer": "④",
    "solution": "① $2(3)+1=7$ (옳다)\n② $\\dfrac{(x-1)(x+3)}{x-1}=x+3\\to 4$ (옳다)\n③ $\\dfrac{2}{x}\\to 0, \\dfrac{3}{x+1}\\to 0$이므로 극한은 $0$이다. (옳다)\n④ 분자를 유리화하면 $\\dfrac{1}{\\sqrt{x+2}+3}\\to\\dfrac{1}{6}$이므로 $\\dfrac{1}{3}$은 틀렸다.\n⑤ 최고차항 계수의 비이므로 $3$이다. (옳다)\n따라서 정답은 ④이다.",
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
    "difficultyReason": "기본적인 다섯 가지 유형의 극한값을 계산해 틀린 보기를 고르는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "다항·유리·무리식 극한 5개 선지를 대입, 인수분해, 유리화, 차수비교로 판별",
    "decisiveStep": "④번 식 분자 유리화 후 1/(sqrt(x+2)+3) -> 1/6 확인",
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
        "유리화",
        "인수분해"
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
    "score": 3.5,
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
    "content": "두 함수 $f(x), g(x)$가 $\\displaystyle\\lim_{x\\to 0}\\frac{f(x)}{x^2}=2$, $\\displaystyle\\lim_{x\\to 0}\\frac{g(x)}{x}=3$을 만족시킬 때, 극한값 $\\displaystyle\\lim_{x\\to 0}\\frac{f(x)+x}{g(x)+x}$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$\\displaystyle\\lim_{x\\to 0}\\frac{f(x)}{x}=\\lim_{x\\to 0}\\left(\\frac{f(x)}{x^2}\\cdot x\\right)=2\\cdot 0=0$이다.\n분자와 분모를 $x$로 나누면\n$$\\lim_{x\\to 0}\\frac{\\dfrac{f(x)}{x}+1}{\\dfrac{g(x)}{x}+1}=\\frac{0+1}{3+1}=\\frac{1}{4}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "수렴하는 극한 꼴을 만들기 위해 분자·분모를 x로 나누고 극한의 성질을 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "f(x)/x=(f(x)/x^2)*x -> 0을 유도하고 분자·분모를 x로 나누어 극한 1/4 계산",
    "decisiveStep": "lim_{x->0} f(x)/x = 0 도출 후 (0+1)/(3+1)=1/4 산출",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "극한"
      ],
      "goal": [
        "극한"
      ],
      "method": [
        "극한의성질"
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
    "content": "함수 $f(x)=\\begin{cases} \\dfrac{x^2-mx+4}{x-4} & (x \\ne 4) \\\\ n & (x = 4) \\end{cases}$가 실수 전체의 집합에서 연속이 되도록 하는 상수 $m, n$에 대하여 $m+n$의 값은?",
    "choices": [
      "$8$",
      "$2$",
      "$3$",
      "$5$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$x=4$에서 연속이어야 하므로 분자가 $x=4$일 때 $0$이어야 한다.\n$$4^2-4m+4=0 \\implies m=5$$\n따라서 $x\\ne 4$에서 $f(x)=\\dfrac{(x-4)(x-1)}{x-4}=x-1$이고, $n=f(4)=\\displaystyle\\lim_{x\\to 4}(x-1)=3$이다.\n그러므로 $m+n=5+3=8$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "0/0 꼴 극한과 연속 정의를 연립해 두 미정계수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "x=4 연속 조건으로 분자 0에서 m=5, 약분 극한에서 n=3을 구해 m+n=8 산출",
    "decisiveStep": "16-4m+4=0에서 m=5 결정 후 lim_{x->4}(x-1)=3=n 도출",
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
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CONTINUITY",
    "category": "함수의 연속",
    "tags": [
      "H15-M2-02",
      "H15-M2-02-CONTINUITY",
      "CONTINUITY"
    ],
    "content": "$x \\ge 1$인 모든 실수 $x$에서 연속인 함수 $f(x)$가 $(x-5)f(x)=\\sqrt{x-1}-2$를 만족시킬 때, $f(5)$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{5}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$x\\ne 5$에서 분자를 유리화하면\n$$f(x)=\\frac{\\sqrt{x-1}-2}{x-5}=\\frac{(x-1)-4}{(x-5)(\\sqrt{x-1}+2)}=\\frac{1}{\\sqrt{x-1}+2}$$\n$f(x)$가 $x=5$에서 연속이므로 $f(5)=\\displaystyle\\lim_{x\\to 5}f(x)=\\frac{1}{\\sqrt{4}+2}=\\frac{1}{4}$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "항등식에서 나눗셈과 유리화를 이용해 불연속 후보점의 함숫값을 극한으로 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "x!=5에서 (x-5)로 나눈 뒤 분자 유리화를 거쳐 x=5 극한값 1/4로 f(5) 산출",
    "decisiveStep": "유리화 후 1/(sqrt(x-1)+2)에 x=5 대입해 1/4 도출",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "함수",
        "무리식"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "유리화",
        "극한"
      ],
      "condition": [
        "연속"
      ]
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "Q05",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "DIFFERENTIABILITY",
    "category": "미분계수와 도함수",
    "tags": [
      "H15-M2-04",
      "H15-M2-04-DERIVATIVE",
      "DIFFERENTIABILITY"
    ],
    "content": "함수 $f(x)=\\begin{cases} \\dfrac{x^2+4x-12}{x-2} & (x \\ne 2) \\\\ m-1 & (x = 2) \\end{cases}$가 $x=2$에서 미분가능할 때, 상수 $m$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$x=2$에서 미분가능하면 연속이므로 $\\displaystyle\\lim_{x\\to 2}f(x)=f(2)$이다.\n$$\\lim_{x\\to 2}\\frac{(x-2)(x+6)}{x-2}=\\lim_{x\\to 2}(x+6)=8$$\n따라서 $m-1=8$에서 $m=9$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "x=2에서 미분가능 조건으로부터 연속성을 먼저 적용해 상수를 결정하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "미분가능이면 연속임을 이용해 인수분해 극한값 8=m-1에서 m=9 산출",
    "decisiveStep": "lim_{x->2}(x+6)=8=m-1 계산",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
      "why": "미분가능성과 연속 > 미분가능 조건"
    },
    "crossConceptKeys": [
      "CONTINUITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "유리함수"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "인수분해",
        "극한"
      ],
      "condition": [
        "미분가능"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "Q06",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "content": "함수 $f(x)$가 $x=0$에서 연속이고 $\\displaystyle\\lim_{x\\to 0-}f(x)=2-3k$, $\\displaystyle\\lim_{x\\to 0+}f(x)=k-6$을 만족시킬 때, $k+f(0)$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$x=0$에서 연속이므로 좌극한, 우극한, 함숫값이 모두 같다.\n$$2-3k=k-6 \\implies 4k=8 \\implies k=2$$\n따라서 $f(0)=2-3(2)=-4$이고 $k+f(0)=2+(-4)=-2$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "한 점에서의 연속 정의(좌극한=우극한=함숫값)를 일차방정식에 바로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "x=0 연속 조건 좌극한=우극한=f(0)으로 k=2, f(0)=-4를 구해 합 -2 계산",
    "decisiveStep": "2-3k=k-6에서 k=2, f(0)=-4 산출",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "좌극한",
        "우극한"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "극한"
      ],
      "condition": [
        "연속"
      ]
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "Q07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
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
    "content": "곡선 $y=x^2-3x+7$에 접하고 기울기가 $3$인 접선의 방정식은?",
    "choices": [
      "$y=3x-4$",
      "$y=3x-2$",
      "$y=3x$",
      "$y=3x+2$",
      "$y=3x+4$"
    ],
    "answer": "②",
    "solution": "$f(x)=x^2-3x+7$이라 하면 $f'(x)=2x-3$이다.\n$2x-3=3 \\implies x=3$이고 $f(3)=9-9+7=7$이므로 접점은 $(3, 7)$이다.\n따라서 접선의 방정식은 $y-7=3(x-3)$, 즉 $y=3x-2$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "접선의 기울기 조건으로부터 접점의 좌표를 구해 접선의 방정식을 세우는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "도함수 f'(x)=2x-3=3에서 접점 (3,7)을 구해 접선 y=3x-2 산출",
    "decisiveStep": "2x-3=3에서 접점 (3,7) 도출 후 직선식 작성",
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
    "id": 8,
    "sourceQid": "Q08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4,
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
    "content": "함수 $f(x)=-3x^2+2x+1$에 대하여 닫힌구간 $[1, 3]$에서 평균값 정리를 만족시키는 실수 $c$의 값은?",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{7}{4}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "$f(1)=-3+2+1=0$, $f(3)=-27+6+1=-20$이므로 구간 $[1, 3]$에서의 평균변화율은 $\\dfrac{-20-0}{3-1}=-10$이다.\n$f'(x)=-6x+2$이므로 $-6c+2=-10 \\implies c=2$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "이차함수의 닫힌구간에서 평균값 정리를 만족하는 c를 직접 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "구간 [1,3] 평균변화율 -10과 f'(c)=-6c+2를 같게 놓아 c=2 계산",
    "decisiveStep": "-6c+2=-10에서 c=2 산출",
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
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "Q09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.3,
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
    "content": "두 함수 $f(x), g(x)$에 대하여 다음 <보기> 중 옳은 것을 모두 고른 것은?\n\n\n> **<보기>**\n> ㄱ. $\\displaystyle\\lim_{x\\to a}\\{f(x)+3g(x)\\}$와 $\\displaystyle\\lim_{x\\to a}\\{3g(x)\\}$의 값이 존재하면 $\\displaystyle\\lim_{x\\to a}f(x)$의 값도 존재한다.\n> ㄴ. $\\displaystyle\\lim_{x\\to a}f(x)$와 $\\displaystyle\\lim_{x\\to a}g(x)$의 값이 존재하면 $\\displaystyle\\lim_{x\\to a}g(f(x))$의 값도 존재한다.\n> ㄷ. $\\displaystyle\\lim_{x\\to a}\\{f(x)+g(x)\\}$와 $\\displaystyle\\lim_{x\\to a}\\{f(x)-g(x)\\}$의 값이 존재하면 $\\displaystyle\\lim_{x\\to a}\\frac{g(x)}{f(x)-g(x)}$의 값도 존재한다. (단, $f(x)\\ne g(x)$)\n> ㄹ. $\\displaystyle\\lim_{x\\to a}f(x)$와 $\\displaystyle\\lim_{x\\to a}g(x)$의 값이 모두 존재하지 않으면 $\\displaystyle\\lim_{x\\to a}\\{f(x)+g(x)\\}$의 값도 존재하지 않는다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $f(x)=\\{f(x)+3g(x)\\}-3g(x)$이므로 수렴하는 두 극한의 차는 수렴한다. (참)\nㄴ. 반례: $a=0$, $f(x)=x+1$, $g(t)=\\begin{cases} 1 & (t>1) \\\\ -1 & (t\\le 1) \\end{cases}$이면 $x\\to 0$일 때 $f(x)\\to 1$, $g(x)\\to -1$이지만 $g(f(x))$는 $x\\to 0+$에서 $1$, $x\\to 0-$에서 $-1$로 극한이 존재하지 않는다. (거짓)\nㄷ. 반례: $a=0$, $f(x)=1+x$, $g(x)=1$이면 $f(x)+g(x)=2+x\\to 2$, $f(x)-g(x)=x\\to 0$이지만 $\\dfrac{g(x)}{f(x)-g(x)}=\\dfrac{1}{x}$은 발산한다. (거짓)\nㄹ. 반례: $a=0$, $f(x)=\\dfrac{1}{x}$, $g(x)=-\\dfrac{1}{x}$이면 각각의 극한은 없으나 $f(x)+g(x)=0$은 수렴한다. (거짓)\n따라서 옳은 것은 ㄱ뿐이므로 정답은 ③이다.",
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
    "difficultyReason": "함수의 극한 성질에 대한 진위 판정 문제로 합성극한과 분모 0 발산 반례를 정확히 찾아야 하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "극한의 선형성과 합성·나눗셈·발산 반례를 이용해 4개 보기의 참·거짓 판별",
    "decisiveStep": "선형결합 ㄱ 참, 합성 ㄴ·0분모 ㄷ·상쇄 발산 ㄹ 거짓 판별",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "극한"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "극한의성질",
        "반례"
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
    "questionType": "단답형",
    "score": 4.3,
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
    "content": "함수 $f(x)=x^3+mx^2-5x+2$가 $\\displaystyle\\lim_{h\\to 0}\\frac{f(1+h)-f(1-2h)}{3h}=4$를 만족시킬 때, 상수 $m$의 값은?",
    "choices": [],
    "answer": "3",
    "solution": "미분계수의 정의에 의해\n$$\\lim_{h\\to 0}\\frac{f(1+h)-f(1-2h)}{3h}=\\frac{1-(-2)}{3}f'(1)=f'(1)=4$$\n$f'(x)=3x^2+2mx-5$이므로 $f'(1)=3+2m-5=2m-2=4$에서 $m=3$이다.",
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
    "difficultyReason": "미분계수 정의 변형 극한을 f'(1)로 정리해 삼차함수의 미정계수를 구하는 표준 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "차분 극한을 f'(1)로 환원한 뒤 도함수 f'(1)=2m-2=4를 풀어 m=3 산출",
    "decisiveStep": "lim_{h->0} (f(1+h)-f(1-2h))/(3h) = f'(1) 변환",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼차함수",
        "극한"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "미분계수",
        "도함수"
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
    "score": 4.3,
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
    "content": "미분가능한 함수 $f(x)$가 모든 실수 $x, y$에 대하여\n$$f(x+y)=f(x)+f(y)+8xy$$\n를 만족시키고 $f'(0)=3$일 때, $f'(x)$는?",
    "choices": [
      "$4x+3$",
      "$6x+3$",
      "$8x+1$",
      "$8x-3$",
      "$8x+3$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식의 양변을 $y$를 고정하고 $x$에 대하여 미분하면 $f'(x+y)=f'(x)+8y$이다.\n$x=0$을 대입하면 $f'(y)=f'(0)+8y=8y+3$이므로 $f'(x)=8x+3$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "이변수 함수방정식에 미분을 적용해 도함수 식을 유도하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "함수방정식 f(x+y)=f(x)+f(y)+8xy를 x에 대해 미분하고 x=0을 대입해 f'(x)=8x+3 산출",
    "decisiveStep": "f'(x+y)=f'(x)+8y에 x=0 대입",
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
        "도함수"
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
    "score": 4.5,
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
    "content": "곡선 $y=x^3-6x^2+11x+1$에 접하고 직선 $2x-y+5=0$에 평행한 두 직선 사이의 거리는?",
    "choices": [
      "$\\dfrac{2}{\\sqrt{5}}$",
      "$\\dfrac{3}{\\sqrt{5}}$",
      "$\\dfrac{4}{\\sqrt{5}}$",
      "$\\sqrt{5}$",
      "$\\dfrac{6}{\\sqrt{5}}$"
    ],
    "answer": "③",
    "solution": "$f(x)=x^3-6x^2+11x+1$이라 하면 $f'(x)=3x^2-12x+11=3(x-2)^2-1$이다.\n직선 $2x-y+5=0$의 기울기가 $2$이므로 $3(x-2)^2-1=2 \\implies (x-2)^2=1 \\implies x=1$ 또는 $x=3$이다.\n$f(1)=7$, $f(3)=7$이므로 두 접점은 $(1, 7), (3, 7)$이고 접선은 각각\n$$y-7=2(x-1) \\implies 2x-y+5=0,\\quad y-7=2(x-3) \\implies 2x-y+1=0$$\n따라서 두 평행선 사이의 거리는 $\\dfrac{|5-1|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{4}{\\sqrt{5}}$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "평행 조건으로 두 접선을 모두 구한 뒤 평행한 두 직선 사이의 거리 공식을 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "기울기 2인 접점 (1,7), (3,7)에서 두 접선 2x-y+5=0, 2x-y+1=0을 구해 거리 4/sqrt(5) 계산",
    "decisiveStep": "3(x-2)^2-1=2에서 x=1,3 도출 후 평행선 거리 4/sqrt(5) 산출",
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
    "conditionKeys": [
      "COND_PARALLEL"
    ],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "삼차함수",
        "직선"
      ],
      "goal": [
        "거리"
      ],
      "method": [
        "접선의방정식"
      ],
      "condition": [
        "평행"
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
    "score": 4.5,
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
    "content": "다항함수 $y=f(x)$의 그래프가 다음과 같을 때, 닫힌구간 $[-2, 5]$에서 평균값 정리를 만족시키는 상수 $c$의 개수는?",
    "choices": [
      "$4$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "①",
    "solution": "닫힌구간 $[-2, 5]$에서 평균값 정리를 만족시키는 $c$는 양 끝점 $(-2, f(-2))$, $(5, f(5))$를 잇는 직선(할선)과 접선의 기울기가 같아지는 점의 $x$좌표이다.\n그래프에서 두 끝점을 잇는 할선은 우상향하는 직선이고, 구간 $(-2, 5)$ 안에서 그래프가 증가하다가 감소하고 다시 증가·감소·증가하는 구간에 걸쳐 이 할선과 평행한 접선이 각 증가 구간마다 차례로 $1$개, $2$개, $1$개씩 나타난다.\n따라서 상수 $c$의 개수는 $1+2+1=4$개이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "MVT_SECANT_TANGENT_GRAPH",
      "spec": "닫힌구간 [-2, 5]에서 양 끝점 (-2, f(-2))와 (5, f(5))를 잇는 할선이 우상향하며, 증가·감소가 반복되어 할선과 평행한 접선을 갖는 내부 점 c가 4개 나타나는 매끄러운 다항함수 곡선을 그린다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "MVT_SECANT_TANGENT_GRAPH",
      "spec": "해설용으로 양 끝점을 잇는 할선(점선)과 그에 평행한 4개의 접선 및 접점 c1, c2, c3, c4를 표시한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 평균값 정리의 기하적 의미(할선과 평행한 접선 개수)를 정확히 판독하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "양 끝점을 잇는 할선의 기울기와 평행한 접선의 개수를 그래프에서 판독해 4개 산출",
    "decisiveStep": "할선과 평행한 접선이 각 증가 구간에 1+2+1=4개 존재함을 판독",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "도함수의 활용(1)",
      "l3": "평균값 정리 기초",
      "l4": "기울기 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
      "templateKey": "TPL_MVT_ROLLE_DIRECT",
      "why": "평균값 정리 기초 > 기울기 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "그래프",
        "닫힌구간"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "평균값정리"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "Q14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 5.5,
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
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$에 대하여 함수 $y=f(x)$의 그래프를 $x$축 방향으로 $p$만큼 평행이동시킨 함수를 $y=g(x)$라 하자.\n$$\\lim_{x\\to 0}\\frac{f(x)}{xg(x)}=\\frac{p}{4}, \\quad \\lim_{x\\to p}\\frac{g(x)}{(x-p)f(x)}=0$$\n일 때, $g(3)$의 값은? (단, $p>0$이다.)",
    "choices": [
      "$1$",
      "$3$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$g(x)=f(x-p)$이다. 첫째 극한이 유한하므로 $f(0)=0$이다.\n둘째 극한에서 $t=x-p$로 치환하면 $\\displaystyle\\lim_{t\\to 0}\\frac{f(t)}{t f(t+p)}=0$이다.\n만약 $f(p)=0$이라면 원점과 $p$에서의 영점 차수 $m, n\\ge 1$에 대해 $m+n\\le 3$인데 극한이 $0$이려면 $m>n+1$, 즉 $m+n\\ge 4$가 되어 모순이다.\n따라서 $f(p)\\ne 0$이고 둘째 극한이 $0$이려면 $f'(0)=0$이어야 하므로 $f(x)=x^2(x-a)$ 꼴이다.\n첫째 극한에서 $\\displaystyle\\lim_{x\\to 0}\\frac{x^2(x-a)}{x(x-p)^2(x-p-a)}$가 $0$이 아닌 양수 $\\dfrac{p}{4}$가 되려면 $x-p-a$가 $x=0$에서 $0$이어야 하므로 $a=-p$, 즉 $f(x)=x^2(x+p)$이다.\n이때 첫째 극한은 $\\displaystyle\\lim_{x\\to 0}\\frac{x+p}{(x-p)^2}=\\frac{1}{p}=\\frac{p}{4}$이므로 $p>0$에서 $p=2$이다.\n따라서 $f(x)=x^2(x+2)$, $g(x)=f(x-2)$이므로 $g(3)=f(1)=1^2(1+2)=3$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "평행이동된 삼차함수의 두 극한 조건에서 인수 차수를 추론해 식을 결정하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동 g(x)=f(x-p)와 두 0/0 극한의 차수 분석으로 f(x)=x^2(x+p), 1/p=p/4에서 p=2 산출",
    "decisiveStep": "f(p)!=0, f'(0)=0, f(-p)=0 도출 후 1/p=p/4에서 p=2 결정",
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
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "삼차함수",
        "극한"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "평행이동",
        "인수분해"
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
    "content": "좌표평면 위의 세 점 $\\mathrm{O}(0, 0)$, $\\mathrm{A}(8, 0)$, $\\mathrm{B}(0, 6)$을 꼭짓점으로 하는 삼각형의 세 변과 원 $x^2+y^2=r^2$ ($r>0$)이 만나는 서로 다른 점의 개수를 $f(r)$라 할 때, 함수 $f(r)$의 불연속점들의 $r$값들의 합은?",
    "choices": [
      "$\\dfrac{74}{5}$",
      "$\\dfrac{79}{5}$",
      "$\\dfrac{84}{5}$",
      "$\\dfrac{89}{5}$",
      "$\\dfrac{94}{5}$"
    ],
    "answer": "⑤",
    "solution": "변 $\\mathrm{AB}$의 직선의 방정식은 $6x+8y=48$, 즉 $3x+4y=24$이고 원점에서의 거리는 $\\dfrac{24}{\\sqrt{3^2+4^2}}=\\dfrac{24}{5}$이다.\n수선의 발이 선분 $\\mathrm{AB}$ 위에 놓이므로 원 $x^2+y^2=r^2$과의 교점 개수 $f(r)$은 변 $\\mathrm{AB}$에 접할 때($r=\\dfrac{24}{5}$), 꼭짓점 $\\mathrm{B}$를 지날 때($r=6$), 꼭짓점 $\\mathrm{A}$를 지날 때($r=8$) 불연속이 된다.\n따라서 불연속점 $r$값들의 합은 $\\dfrac{24}{5}+6+8=\\dfrac{94}{5}$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "원의 반지름 변화에 따른 삼각형과의 교점 개수 불연속점을 기하적 거리로 모두 찾아 합산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 OAB 빗변 AB까지 거리 24/5와 두 꼭짓점 거리 6, 8에서 교점 개수 함수 f(r)의 불연속점 합 94/5 산출",
    "decisiveStep": "불연속 반지름 r=24/5, 6, 8 도출 및 합산",
    "rpm": {
      "majorUnit": "함수의 극한과 연속",
      "midUnit": "함수의 연속",
      "l3": "연속의 뜻",
      "l4": "구간에서의 연속"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
      "templateKey": null,
      "why": "연속의 뜻 > 구간에서의 연속"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "given": [
        "삼각형",
        "원"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "점과직선사이의거리",
        "경우분류"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "Q16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "DIFFERENTIABILITY",
    "category": "미분계수와 도함수",
    "tags": [
      "H15-M2-04",
      "H15-M2-04-DERIVATIVE",
      "DIFFERENTIABILITY"
    ],
    "content": "두 양수 $p, q$에 대하여 실수 전체의 집합에서 미분가능한 함수\n$$f(x)=\\begin{cases} x^2+ax+b & (x \\le -2) \\\\ -x^2+cx+d & (x > -2) \\end{cases}$$\n가 다음 조건을 만족시킨다.\n\n\n> (가) 함수 $|f(x)-p|$는 실수 전체의 집합에서 미분가능하다.\n> (나) 함수 $|f(x+q)|$는 $x=0$에서만 미분가능하지 않다.\n\n\n$f(p)=-112$일 때, $f'(q)$의 값은? (단, $a, b, c, d$는 상수)",
    "choices": [
      "$6$",
      "$2$",
      "$-2$",
      "$-6$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "$x=-2$에서 미분가능하므로 좌우 도함수값이 같아 $-4+a=4+c \\implies a-c=8$이다.\n조건 (가)에서 $f(x)-p$가 $x\\to -\\infty$에서 양수, $x\\to\\infty$에서 음수이므로 부호가 바뀌는 영점이 이음점 $x=-2$여야 하고 $f(-2)=p$, $f'(-2)=0$이다.\n따라서 $a=4, c=-4, b=p+4, d=p-4$이므로\n$$f(x)=\\begin{cases} (x+2)^2+p & (x \\le -2) \\\\ -(x+2)^2+p & (x > -2) \\end{cases}$$\n조건 (나)에서 $f(x)=0$의 유일한 해는 $x>-2$에서 $x=-2+\\sqrt{p}$이므로 $q=-2+\\sqrt{p}$ ($p>4$)이다.\n$p>0>-2$이므로 $f(p)=-(p+2)^2+p=-p^2-3p-4=-112 \\implies p^2+3p-108=(p+12)(p-9)=0$에서 $p=9$이다.\n그러므로 $q=-2+3=1$이고 $f'(q)=-2(1+2)=-6$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "구간별 이차함수의 이음점 미분가능성과 절댓값 함수의 첨점 소거 조건을 연립해 푸는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "x=-2 이음점 미분가능성과 |f(x)-p| 미분가능성으로 f(x)를 확정하고 f(p)=-112에서 p=9, q=1, f'(q)=-6 산출",
    "decisiveStep": "f(-2)=p, f'(-2)=0 도출 후 p^2+3p-108=0에서 p=9 결정",
    "rpm": {
      "majorUnit": "미분",
      "midUnit": "미분계수와 도함수",
      "l3": "미분가능성과 연속",
      "l4": "미분가능 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
      "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
      "why": "미분가능성과 연속 > 미분가능 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "이차함수",
        "절댓값"
      ],
      "goal": [
        "미분계수"
      ],
      "method": [
        "도함수",
        "평행이동"
      ],
      "condition": [
        "미분가능"
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "Q17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "서술형",
    "score": 6,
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
    "content": "<서·논술형1> 함수 $f(x)=3x^3+2x-1$에 대하여 $f'(2)$의 값을 미분계수의 정의를 이용하여 서술하시오.",
    "choices": [],
    "answer": "38",
    "solution": "미분계수의 정의에 의해\n$$\\begin{aligned}\nf'(2) &= \\lim_{h\\to 0}\\frac{f(2+h)-f(2)}{h} \\\\\n&= \\lim_{h\\to 0}\\frac{\\{3(2+h)^3+2(2+h)-1\\}-(24+4-1)}{h} \\\\\n&= \\lim_{h\\to 0}\\frac{3(12h+6h^2+h^3)+2h}{h} \\\\\n&= \\lim_{h\\to 0}(38+18h+3h^2) = 38\n\\end{aligned}$$",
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
    "difficultyReason": "미분계수의 정의 극한식으로 삼차함수의 x=2 순간변화율을 직접 전개해 구하는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "미분계수 정의식 lim_{h->0}(f(2+h)-f(2))/h에 f(x)=3x^3+2x-1을 대입·전개해 38 계산",
    "decisiveStep": "분자 전개 후 h 약분하여 극한 38 산출",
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
    "id": 18,
    "sourceQid": "Q18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서술형",
    "score": 12,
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
    "content": "<서·논술형2> 다음 조건을 만족시키는 모든 다항함수 $f(x)$에 대하여 $f(2)$의 최댓값과 최솟값의 합을 풀이과정과 함께 상세하게 서술하시오.\n\n\n> (가) 함수 $f(x)$의 모든 항의 계수는 정수이다.\n> (나) $\\displaystyle\\lim_{x\\to \\infty}\\frac{f(x)-2x^2}{x}=f(-4)$\n> (다) 함수 $\\dfrac{x}{f(x)}$은 실수 전체의 집합에서 연속이다.",
    "choices": [],
    "answer": "232",
    "solution": "조건 (나)의 극한이 유한하므로 $f(x)-2x^2$은 일차 이하의 다항식이고, 조건 (가)에 의해 정수 $a, b$에 대하여 $f(x)=2x^2+ax+b$로 놓을 수 있다.\n조건 (나)에 대입하면 $a=f(-4)=32-4a+b \\implies b=5a-32$이다.\n조건 (다)에서 $\\dfrac{x}{f(x)}$이 실수 전체에서 연속이려면 분모 $f(x)=0$이 실근을 갖지 않아야 하므로 판별식 $D<0$이어야 한다.\n$$D=a^2-4(2)(5a-32)=a^2-40a+256=(a-8)(a-32)<0$$\n따라서 $8<a<32$이고 $a$는 정수이므로 $9\\le a\\le 31$이다.\n$f(2)=8+2a+b=8+2a+(5a-32)=7a-24$이므로\n- 최솟값 ($a=9$): $7(9)-24=39$\n- 최댓값 ($a=31$): $7(31)-24=193$\n따라서 최댓값과 최솟값의 합은 $39+193=232$이다.",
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
    "difficultyReason": "무한대 극한 차수 결정, 유리함수 연속(판별식 음수), 정수 조건 최적화를 결합한 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "무한대 극한으로 f(x)=2x^2+ax+b 결정 후 연속 조건 D<0에서 9<=a<=31을 구해 f(2) 최대·최소 합 232 산출",
    "decisiveStep": "(a-8)(a-32)<0에서 정수 a 범위 결정 후 7a-24의 최대·최소 합산",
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
    "crossConceptKeys": [
      "CONTINUITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "다항식",
        "극한"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "판별식",
        "극한"
      ],
      "condition": [
        "정수",
        "연속"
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
    "score": 12,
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
    "content": "<서·논술형3> 실수 전체의 집합에서 미분가능한 함수 $f(x)$에 대하여 곡선 $y=(x^2-4)f(x)$ 위의 점 $\\mathrm{P}(1, 3)$에서의 접선을 $l$이라 하고 점 $\\mathrm{P}$를 지나고 직선 $l$과 $x$축에 동시에 접하며 중심이 제1사분면에 있는 원을 $\\mathrm{C}$라 하자. $f'(1)=-1$일 때, 원 $\\mathrm{C}$의 넓이를 풀이과정과 함께 상세하게 서술하시오.",
    "choices": [],
    "answer": "$\\pi(54-36\\sqrt{2})$",
    "solution": "곡선 $y=(x^2-4)f(x)$가 점 $\\mathrm{P}(1, 3)$을 지나므로 $(1-4)f(1)=3 \\implies f(1)=-1$이다.\n곱의 미분법에 의해 $y'=2xf(x)+(x^2-4)f'(x)$이므로 $x=1$에서의 접선 $l$의 기울기는\n$$2(1)f(1)+(1-4)f'(1)=2(-1)-3(-1)=1$$\n따라서 접선 $l$의 방정식은 $y-3=1(x-1)$, 즉 $y=x+2$이다.\n원 $\\mathrm{C}$가 점 $\\mathrm{P}(1, 3)$에서 직선 $l$에 접하므로 중심은 $\\mathrm{P}$를 지나고 $l$에 수직인 직선 위의 점 $(1+t, 3-t)$이다.\n원 $\\mathrm{C}$가 $x$축에 접하고 중심이 제1사분면에 있으므로 반지름 $r=3-t>0$이고 $\\overline{\\mathrm{CP}}=r$에서\n$$\\sqrt{t^2+(-t)^2}=\\sqrt{2}|t|=3-t$$\n- $t<0$이면 $-\\sqrt{2}t=3-t \\implies t=-\\dfrac{3}{\\sqrt{2}-1}=-3(\\sqrt{2}+1)$인데, 이때 중심의 $x$좌표 $1+t<0$이므로 제1사분면 조건에 모순이다.\n- $t>0$이면 $\\sqrt{2}t=3-t \\implies t=\\dfrac{3}{\\sqrt{2}+1}=3(\\sqrt{2}-1)$이고 $1+t>0, 3-t>0$으로 조건을 만족한다.\n따라서 반지름은 $r=3-t=6-3\\sqrt{2}$이고 원 $\\mathrm{C}$의 넓이는 $\\pi r^2=\\pi(6-3\\sqrt{2})^2=\\pi(54-36\\sqrt{2})$이다.",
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
    "difficultyReason": "곱의 미분 접선과 제1사분면 내 접선·x축 동시 접원의 기하 방정식을 결합한 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "곱의 미분으로 접선 l: y=x+2를 구한 뒤 법선 위 중심 (1+t, 3-t)의 x축 접점 조건으로 넓이 pi(54-36sqrt(2)) 계산",
    "decisiveStep": "법선 매개변수 t=3(sqrt(2)-1) 결정 후 r=6-3sqrt(2) 도출",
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
    "crossConceptKeys": [
      "DERIVATIVE"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "given": [
        "곡선",
        "원"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "곱의미분법",
        "접선의방정식"
      ],
      "condition": []
    },
    "hold": ""
  }
];
