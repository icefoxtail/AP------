window.examTitle = "24_조대부고_2학기_중간_고2_수학II_유사";
window.examDisplayTitle = "24_조대부고_2학기_중간_고2_수학II_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_ONE_SIDED_QUOTIENT_LIMIT",
    "category": "함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "좌극한·우극한"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}x-2&(x\\lt 2)\\\\ 3&(x\\ge 2)\\end{cases}$, $g(x)=x-5$에 대하여 $\\displaystyle\\lim_{x\\to 2-}\\dfrac{f(x)}{g(x)}$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$x\\to 2-$일 때 $f(x)=x-2\\to 0$이고 $g(x)=x-5\\to -3\\ne 0$이므로\n\n\n$$\\begin{aligned} \\lim_{x\\to 2-}\\frac{f(x)}{g(x)} &= \\frac{0}{-3} = 0 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 식에서 좌극한을 바로 대입해 $0/(-3)=0$을 얻는 1단계 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "subUnit": "함수의 극한",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 극한",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "H2-M2-RPM-001",
    "originalCategory": ""
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_FACTOR_CANCEL_PARAM_LIMIT",
    "category": "함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "$\\displaystyle\\lim_{x\\to k}\\dfrac{1}{x^2+kx-2k^2}\\left(1-\\dfrac{k}{x}\\right)=\\dfrac{1}{36}$을 만족시키는 실수 $k$에 대하여 $k^2$의 값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$x^2+kx-2k^2=(x-k)(x+2k)$이고 $1-\\frac{k}{x}=\\frac{x-k}{x}$이므로 $x\\ne k$에서 $x-k$를 약분하면\n\n\n$$\\begin{aligned} \\lim_{x\\to k}\\frac{1}{(x-k)(x+2k)}\\cdot\\frac{x-k}{x} &= \\lim_{x\\to k}\\frac{1}{x(x+2k)} = \\frac{1}{3k^2} = \\frac{1}{36} \\\\ \\therefore; k^2 &= 12 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "통분과 인수분해로 공통인수 $x-k$를 약분하면 $k^2$이 바로 구해진다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
    "subUnit": "함수의 극한",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 극한",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "H2-M2-RPM-004",
    "originalCategory": ""
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_RATIONALIZE_DENOM_PARAM",
    "category": "함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "미정계수"
    ],
    "content": "$\\displaystyle\\lim_{x\\to 3}\\dfrac{\\sqrt{x^2+16}-5}{ax+b}=\\dfrac{3}{5}$일 때, 상수 $a+b$의 값은?",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "③",
    "solution": "$x\\to 3$일 때 분자 $\\sqrt{x^2+16}-5\\to 0$이고 극한값이 $0$이 아니므로 분모도 $0$이어야 한다. 즉 $3a+b=0 \\implies b=-3a$이다.\n\n\n$$\\begin{aligned} \\lim_{x\\to 3}\\frac{\\sqrt{x^2+16}-5}{a(x-3)} &= \\lim_{x\\to 3}\\frac{(x-3)(x+3)}{a(x-3)(\\sqrt{x^2+16}+5)} \\\\ &= \\frac{6}{10a} = \\frac{3}{5a} = \\frac{3}{5} \\implies a = 1,; b = -3 \\end{aligned}$$\n\n\n따라서 $a+b = 1+(-3) = -2$이다. 그러므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수렴 조건과 분자 유리화 약분을 차례로 적용하면 된다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
    "subUnit": "함수의 극한",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 극한",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "H2-M2-RPM-004",
    "originalCategory": ""
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SUBSTITUTION_AND_DIVIDE_X",
    "category": "함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "함수 $f(x)$가 $\\displaystyle\\lim_{x\\to a}\\dfrac{f(x-a)}{x-a}=4$를 만족시킬 때, $\\displaystyle\\lim_{x\\to 0}\\dfrac{4x+3f(x)}{7x^2+2f(x)}$의 값은? (단, $a$는 상수)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$t=x-a$로 치환하면 $\\lim_{t\\to 0}\\frac{f(t)}{t}=4$이므로, 구하는 식의 분자와 분모를 $x$로 나누어 극한을 계산한다.\n\n\n$$\\begin{aligned} \\lim_{x\\to 0}\\frac{4x+3f(x)}{7x^2+2f(x)} &= \\lim_{x\\to 0}\\frac{4 + 3\\cdot\\frac{f(x)}{x}}{7x + 2\\cdot\\frac{f(x)}{x}} \\\\ &= \\frac{4 + 3\\times 4}{0 + 2\\times 4} = \\frac{16}{8} = 2 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 치환과 $x$로 나누는 극한 성질 적용 두 단계를 거친다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_LIMIT_OPERATION_LAWS",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "subUnit": "함수의 극한",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 극한",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "H2-M2-RPM-003",
    "originalCategory": ""
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_SQUARED_SHIFT_CONTINUITY",
    "category": "함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "한 점에서의 연속"
    ],
    "content": "함수 $f$에 대하여 $\\lim_{x\\to0^-}f(x)=5$이고 $\\lim_{x\\to0^+}f(x)=f(0)=-3$이다. 함수 $(f(x)-a)^2$이 $x=0$에서 연속일 때, 상수 $a$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "주어진 조건에서 $\\lim_{x\\to 0-}f(x) = 5$이고 $f(0) = \\lim_{x\\to 0+}f(x) = -3$이다. 함수 $(f(x)-a)^2$이 $x=0$에서 연속이려면 좌극한과 우극한(함숫값)이 같아야 하므로\n\n\n$$\\begin{aligned} (5-a)^2 &= (-3-a)^2 \\\\ 25 - 10a + a^2 &= 9 + 6a + a^2 \\\\ 16a &= 16 \\implies a = 1 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": null,
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·기하 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q05",
        "legacyPlan": {
          "capability": "piecewise-polynomial-spike-v1",
          "graphPlan": {
            "family": "piecewise-polynomial",
            "pieces": [
              {
                "fromX": "-2",
                "toX": "0",
                "leftClosed": false,
                "rightClosed": false,
                "coefficients": [
                  "5",
                  "-1"
                ]
              },
              {
                "fromX": "0",
                "toX": "4",
                "leftClosed": true,
                "rightClosed": false,
                "coefficients": [
                  "-3",
                  "1"
                ]
              }
            ],
            "breakpoints": [
              {
                "x": "0",
                "y": "-3"
              }
            ],
            "sourceDomain": {
              "kind": "INTERVAL",
              "range": [
                "-2",
                "4"
              ],
              "states": [
                "OPEN",
                "OPEN"
              ]
            },
            "functionName": "f",
            "domain": [
              -2,
              4
            ],
            "viewport": [
              -2.5,
              4.5,
              -4,
              8
            ]
          },
          "caption": "x=0에서 좌극한이 5이고 함숫값과 우극한이 -3인 함수 y=f(x)의 그래프",
          "sourceConditions": [
            "x=0에서의 좌극한 5",
            "x=0에서의 함숫값 및 우극한 -3"
          ],
          "newVisualInformation": [
            "두 직선 조각의 기울기와 x=0에서의 불연속점 좌표"
          ]
        }
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌우 극한값을 그래프에서 읽고 제곱 등식을 풀면 바로 답이 나온다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_CONTINUITY_ABSOLUTE_SQUARE_TRANSFORM",
    "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
    "subUnit": "함수의 연속",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 연속",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "H2-M2-RPM-007",
    "originalCategory": ""
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_H_INCREMENT_DERIVATIVE_LIMIT",
    "category": "미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "함수 $f(x)$에 대하여 $\\displaystyle\\lim_{h\\to 0}\\dfrac{f(1+4h)-f(1)}{h}=8$일 때, $\\displaystyle\\lim_{h\\to 0}\\dfrac{f(1+2h)-f(1-3h)}{h}$의 값은?",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 조건에서 $4f'(1) = 8$이므로 $f'(1) = 2$이다.\n\n\n$$\\begin{aligned} \\lim_{h\\to 0}\\frac{f(1+2h)-f(1-3h)}{h} &= \\lim_{h\\to 0}\\left{2\\cdot\\frac{f(1+2h)-f(1)}{2h} + 3\\cdot\\frac{f(1-3h)-f(1)}{-3h}\\right} \\\\ &= 2f'(1) + 3f'(1) = 5f'(1) = 5\\times 2 = 10 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미분계수 정의의 증분 맞추기를 두 번 적용하면 바로 계산된다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
    "subUnit": "미분계수",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "미분계수",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "H2-M2-RPM-014",
    "originalCategory": ""
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PRODUCT_DIFF_CONTINUITY_CHECK",
    "category": "함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속의 뜻",
      "한 점에서의 연속"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}1&(x\\lt -1)\\\\ -1&(-1\\le x\\lt 0)\\\\ 1&(0\\le x\\lt 1)\\\\ -1&(x\\ge 1)\\end{cases}$, $g(x)=\\begin{cases}-1&(x\\lt 1)\\\\ 1&(x\\ge 1)\\end{cases}$에 대하여 옳은 것만을 <보기>에서 있는 대로 고른 것은?\n\n\nㄱ. $\\displaystyle\\lim_{x\\to 1}f(x)g(x)=-1$ ㄴ. 함수 $f(x)-g(x)$는 $x=1$에서 연속이다. ㄷ. $\\displaystyle\\lim_{x\\to -1}f(x)g(x)=f(-1)$",
    "choices": [
      "ㄴ",
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "* ㄱ. $x\\to 1-$일 때 $f(x)g(x)\\to 1\\times(-1)=-1$, $x\\to 1+$일 때 $f(x)g(x)\\to (-1)\\times 1=-1$이므로 $\\lim_{x\\to 1}f(x)g(x)=-1$이다. (참)\n* ㄴ. $x=1$에서 $f(x)-g(x)$의 좌극한은 $1-(-1)=2$, 우극한은 $-1-1=-2$이므로 연속이 아니다. (거짓)\n* ㄷ. $x=-1$에서 $f(x)g(x)$의 좌극한은 $1\\times(-1)=-1$, 우극한은 $(-1)\\times(-1)=1$로 극한값이 존재하지 않는다. (거짓)\n\n\n따라서 옳은 것은 ㄱ뿐이다. 그러므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속의 뜻 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 명제마다 좌극한과 우극한을 대입해 비교하면 진위를 판별할 수 있다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_CONTINUOUS_OPERATION_JUDGMENT",
    "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
    "subUnit": "함수의 연속",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 연속",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "H2-M2-RPM-008",
    "originalCategory": ""
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_QUADRATIC_EXTERNAL_TANGENT",
    "category": "접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "점 $(1, 5)$에서 곡선 $y=-x^2+2x+3$에 그은 접선의 방정식을 $y=px+q;(p\\lt 0)$이라고 할 때, $p\\times q$의 값은?",
    "choices": [
      "$-6$",
      "$-8$",
      "$-10$",
      "$-12$",
      "$-14$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=-x^2+2x+3$이라 하면 $f'(x)=-2x+2$이다. 접점을 $(t, -t^2+2t+3)$이라 두면 접선이 $(1, 5)$를 지나므로\n\n\n$$\\begin{aligned} 5 - (-t^2+2t+3) &= (-2t+2)(1-t) \\\\ t^2 - 2t + 2 &= 2t^2 - 4t + 2 \\\\ t(t-2) &= 0 \\implies t = 0 \\text{ 또는 } t = 2 \\end{aligned}$$\n\n\n기울기 $p=f'(t)$가 음수($p<0$)이므로 $t=2$이고 $p=f'(2)=-2$, 접점은 $(2, 3)$이다. 접선은 $y = -2(x-2)+3 = -2x+7$이므로 $p=-2, q=7$이고 $pq=-14$이다.\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 점 조건으로 이차방정식을 풀어 $t$를 구하고 부호 조건으로 하나를 고르면 된다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_TANGENT_CONSTRUCTION",
    "problemTypeKey": "PT_TANGENT_DERIVATIVE",
    "subUnit": "접선의 방정식",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "접선의 방정식",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-M2-RPM-019",
    "originalCategory": ""
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_MVT_ALL_K_PRODUCT",
    "category": "도함수의 활용",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "평균값 정리 기초",
      "변화율"
    ],
    "content": "함수 $f(x)=3x^3+ax+2$에 대하여 닫힌구간 $[-2, 2]$에서 평균값 정리를 만족시키는 모든 상수 $k$의 값의 곱은?",
    "choices": [
      "$-2$",
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{4}{3}$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "닫힌구간 $[-2, 2]$에서의 평균변화율은 $\\frac{f(2)-f(-2)}{2-(-2)} = \\frac{(26+2a)-(-22-2a)}{4} = 12 + a$이다. $f'(x) = 9x^2 + a$이므로 평균값 정리에 의해 $9k^2 + a = 12 + a$, 즉 $k^2 = \\frac{4}{3}$이다. $k = \\pm\\frac{2}{\\sqrt{3}}$ 모두 열린구간 $(-2, 2)$에 속하므로 모든 $k$의 곱은 $\\left(\\frac{2}{\\sqrt{3}}\\right)\\left(-\\frac{2}{\\sqrt{3}}\\right) = -\\frac{4}{3}$이다.\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평균값 정리 기초 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균변화율과 도함수를 같게 놓으면 미지수 $a$가 소거되어 $k^2$이 바로 나온다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_MVT_ROLLE_DIRECT",
    "problemTypeKey": "PT_MEAN_VALUE_THEOREM",
    "subUnit": "도함수의 활용",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 6,
    "rpmPrimaryRecordId": "H2-M2-RPM-021",
    "originalCategory": ""
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_SQUEEZE_FACTOR_CANCEL",
    "category": "함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한의 성질",
      "대수적 계산"
    ],
    "content": "함수 $f(x)$가 $x\\gt 1$인 모든 실수 $x$에 대하여 $\\dfrac{x^2-1}{x-1}\\le\\dfrac{f(x)}{x+5}\\le\\dfrac{x^3-x^2+x-1}{x-1}$이고 $\\displaystyle\\lim_{x\\to 1}f(x)=a$일 때, 상수 $a$의 값은?",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$x>1$에서 $\\frac{x^2-1}{x-1}=x+1$, $\\frac{x^3-x^2+x-1}{x-1}=x^2+1$이므로 $x+1 \\le \\frac{f(x)}{x+5} \\le x^2+1$이다. $x\\to 1+$일 때 $\\lim_{x\\to 1+}(x+1)=2$, $\\lim_{x\\to 1+}(x^2+1)=2$이므로 극한의 대소 관계에 의해 $\\lim_{x\\to 1+}\\frac{f(x)}{x+5}=2$이다. 따라서 $a = \\lim_{x\\to 1}f(x) = \\lim_{x\\to 1+}(x+5)\\frac{f(x)}{x+5} = 6 \\times 2 = 12$이다.\n\n\n그러므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "극한의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "약분 후 샌드위치 정리를 적용하고 $x+5$의 극한 $6$을 곱하면 된다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_LIMIT_SQUEEZE",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "subUnit": "함수의 극한",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 극한",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "H2-M2-RPM-003",
    "originalCategory": ""
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-01",
    "subUnitKey": "H15-M2-01-LIMIT",
    "conceptClusterKey": "CC_INVERSE_RADICAL_LIMIT",
    "category": "함수의 극한",
    "tags": [
      "함수의 극한과 연속",
      "함수의 극한",
      "극한값 계산"
    ],
    "content": "정의역이 ${x\\mid x\\ge -2}$인 함수 $f(x)=x^2+4x+5$의 역함수를 $g(x)$라 할 때, $\\displaystyle\\lim_{x\\to 5}\\dfrac{g(x)}{f(x)+x-55}$의 값은?",
    "choices": [
      "$\\dfrac{1}{60}$",
      "$\\dfrac{1}{50}$",
      "$\\dfrac{1}{40}$",
      "$\\dfrac{1}{30}$",
      "$\\dfrac{1}{20}$"
    ],
    "answer": "①",
    "solution": "$y=(x+2)^2+1$ ($x\\ge -2$)에서 $x$와 $y$를 바꾸어 $x$에 대해 풀면 $g(x) = \\sqrt{x-1}-2$이다. 분모는 $f(x)+x-55 = x^2+5x-50 = (x-5)(x+10)$이다. 분자를 유리화하여 $x-5$를 약분하면\n\n\n$$\\begin{aligned} \\lim_{x\\to 5}\\frac{\\sqrt{x-1}-2}{(x-5)(x+10)} &= \\lim_{x\\to 5}\\frac{x-5}{(x-5)(x+10)(\\sqrt{x-1}+2)} \\\\ &= \\frac{1}{(5+10)(2+2)} = \\frac{1}{60} \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 극한 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 도출, 다항식 인수분해, 무리식 유리화를 연속으로 수행해야 한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_LIMIT_RATIONALIZATION",
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "subUnit": "함수의 극한",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 극한",
    "standardUnitOrder": 1,
    "rpmPrimaryRecordId": "H2-M2-RPM-002",
    "originalCategory": ""
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_SHIFTED_PRODUCT_CONTINUITY",
    "category": "함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $f(x)=\\begin{cases}2x+4&(x\\le 0)\\\\ -\\dfrac{1}{2}(x-2)^2+1&(0\\lt x\\le 4)\\\\ x-6&(x\\gt 4)\\end{cases}$가 주어져 있다. 함수 $f(x)f(x-k)$가 $x=k$에서 연속이 되도록 하는 모든 상수 $k$의 값의 합은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$f$는 $x=0,4$에서 불연속이고 나머지 점에서는 연속이다. $u\\to0^-$이면 $f(u)\\to4$, $u\\to0^+$이면 $f(u)\\to-1$이며 $f(0)=4$이다.\n$k\\notin\\{0,4\\}$인 경우, $f(x)f(x-k)$의 $x=k$에서 좌극한과 우극한은 각각 $4f(k)$, $-f(k)$이다. 곱이 연속일 필요충분조건은 $f(k)=0$이고, 주어진 식에서 $k=-2,\\,2-\\sqrt2,\\,2+\\sqrt2,\\,6$이다.\n$k=0$이면 곱은 $f(x)^2$이고 좌·우극한은 각각 $16,1$이므로 제외한다. $k=4$이면 좌극한은 $(-1)\\cdot4=-4$, 우극한은 $(-2)\\cdot(-1)=2$이므로 제외한다.\n따라서 모든 $k$의 합은 $-2+(2-\\sqrt2)+(2+\\sqrt2)+6=8$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 이차·일차함수 y=f(x)의 그래프와 불연속점 개형 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12",
        "legacyPlan": {
          "capability": "piecewise-polynomial-spike-v1",
          "graphPlan": {
            "family": "piecewise-polynomial",
            "pieces": [
              {
                "fromX": "-3",
                "toX": "0",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "4",
                  "2"
                ]
              },
              {
                "fromX": "0",
                "toX": "4",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "-1",
                  "2",
                  "-0.5"
                ]
              },
              {
                "fromX": "4",
                "toX": "7",
                "leftClosed": false,
                "rightClosed": false,
                "coefficients": [
                  "-6",
                  "1"
                ]
              }
            ],
            "breakpoints": [
              {
                "x": "0",
                "y": "4"
              },
              {
                "x": "4",
                "y": "-1"
              }
            ],
            "sourceDomain": {
              "kind": "INTERVAL",
              "range": [
                "-3",
                "7"
              ],
              "states": [
                "OPEN",
                "OPEN"
              ]
            },
            "functionName": "f",
            "domain": [
              -3,
              7
            ],
            "viewport": [
              -3.5,
              7.5,
              -3,
              5
            ]
          },
          "caption": "x=0에서 좌극한 4, 우극한 -1로 불연속이고 x=-2, 2±√2, 6에서 x축과 만나는 함수 y=f(x)",
          "sourceConditions": [
            "x<=0에서 2x+4",
            "0<x<=4에서 -1/2(x-2)^2+1",
            "x>4에서 x-6"
          ],
          "newVisualInformation": [
            "각 구간별 그래프의 개형과 x절편의 위치"
          ]
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·기하 위치 관계 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12",
        "legacyPlan": {
          "capability": "piecewise-polynomial-spike-v1",
          "graphPlan": {
            "family": "piecewise-polynomial",
            "pieces": [
              {
                "fromX": "-3",
                "toX": "0",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "4",
                  "2"
                ]
              },
              {
                "fromX": "0",
                "toX": "4",
                "leftClosed": false,
                "rightClosed": true,
                "coefficients": [
                  "-1",
                  "2",
                  "-0.5"
                ]
              },
              {
                "fromX": "4",
                "toX": "7",
                "leftClosed": false,
                "rightClosed": false,
                "coefficients": [
                  "-6",
                  "1"
                ]
              }
            ],
            "breakpoints": [
              {
                "x": "0",
                "y": "4"
              },
              {
                "x": "4",
                "y": "-1"
              }
            ],
            "sourceDomain": {
              "kind": "INTERVAL",
              "range": [
                "-3",
                "7"
              ],
              "states": [
                "OPEN",
                "OPEN"
              ]
            },
            "functionName": "f",
            "domain": [
              -3,
              7
            ],
            "viewport": [
              -3.5,
              7.5,
              -3,
              5
            ]
          },
          "caption": "x=0에서 좌극한 4, 우극한 -1로 불연속이고 x=-2, 2±√2, 6에서 x축과 만나는 함수 y=f(x)",
          "sourceConditions": [
            "x<=0에서 2x+4",
            "0<x<=4에서 -1/2(x-2)^2+1",
            "x>4에서 x-6"
          ],
          "newVisualInformation": [
            "각 구간별 그래프의 개형과 x절편의 위치"
          ]
        }
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 곱의 연속 조건에서 $k=0$과 $k\\ne 0$을 분리하고 구간별 방정식의 근을 모두 찾아야 한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_CONTINUITY_PRODUCT_ZERO_CANCELLATION",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "subUnit": "함수의 연속",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 연속",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "H2-M2-RPM-010",
    "originalCategory": ""
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_POLY_DERIVATIVE_IDENTITY",
    "category": "도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "도함수",
      "미분법"
    ],
    "content": "다항함수 $f(x)$가 모든 실수 $x$에 대하여 $f(x)=2xf'(x)+3x^2+2x+5$를 만족시킬 때, $f(3)$의 값은?",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$"
    ],
    "answer": "②",
    "solution": "$f(x)$의 최고차항을 $Ax^n$ ($n>2, A\\ne 0$)이라 하면 좌변과 우변의 $x^n$ 계수 비교에서 $A=2nA \\implies n=\\frac{1}{2}$로 모순이므로 $\\deg f \\le 2$이다. $f(x)=Ax^2+Bx+C$로 두고 항등식에 대입하면\n\n\n$$\\begin{aligned} Ax^2+Bx+C &= 2x(2Ax+B) + 3x^2 + 2x + 5 \\\\ &= (4A+3)x^2 + (2B+2)x + 5 \\end{aligned}$$\n\n\n계수 비교에서 $A=-1, B=-2, C=5$이므로 $f(x)=-x^2-2x+5$이고 $f(3)=-9-6+5=-10$이다.\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차수 판별 후 이차식의 미정계수를 비교하면 바로 풀린다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_DERIVATIVE_RELATION_FUNCTION_DETERMINE",
    "problemTypeKey": "PT_DERIVATIVE_FUNCTION_DETERMINATION",
    "subUnit": "도함수",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "도함수",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "H2-M2-RPM-108",
    "originalCategory": ""
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_THREE_BRANCH_CONTINUITY_PARAM",
    "category": "함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "함수 $f(x)=\\begin{cases}\\dfrac{x^2+ax+b}{x-2}&(x\\lt 2)\\\\ c&(x=2)\\\\ \\dfrac{\\sqrt{x+7}-d}{x-2}&(x\\gt 2)\\end{cases}$가 $x=2$에서 연속일 때, $a+b+c+d$의 값은? (단, $a,b,c,d$는 상수이다.)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "④",
    "solution": "$x\\to 2+$일 때 분모 $x-2\\to 0$이므로 $\\sqrt{9}-d=0 \\implies d=3$이다. 유리화하면 우극한은 $\\lim_{x\\to 2+}\\frac{x-2}{(x-2)(\\sqrt{x+7}+3)} = \\frac{1}{6}$이므로 $c=\\frac{1}{6}$이다. 한편 $x\\to 2-$에서 $4+2a+b=0 \\implies b=-2a-4$이므로 분자는 $(x-2)(x+a+2)$로 인수분해된다. 좌극한 $a+4 = \\frac{1}{6}$에서 $a=-\\frac{23}{6}$, $b=\\frac{11}{3}$이다.\n\n\n$$\\begin{aligned} a + b + c + d &= -\\frac{23}{6} + \\frac{22}{6} + \\frac{1}{6} + 3 = 3 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우극한 유리화와 좌극한 인수분해를 모두 수행해 네 상수를 구해야 한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "subUnit": "함수의 연속",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 연속",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "H2-M2-RPM-010",
    "originalCategory": ""
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-05",
    "subUnitKey": "H15-M2-05-TANGENT",
    "conceptClusterKey": "CC_LIMIT_CUBIC_AND_TANGENT",
    "category": "접선의 방정식",
    "tags": [
      "미분",
      "도함수의 활용(1)",
      "접선",
      "접선의 방정식"
    ],
    "content": "다항함수 $f(x)$가 $\\displaystyle\\lim_{x\\to\\infty}\\dfrac{f(x)}{x^3}=\\dfrac{1}{2}$, $\\displaystyle\\lim_{x\\to -1}\\dfrac{f(x)}{(x+1)^2}=1$을 만족시킨다. 곡선 $y=f(x)$ 위의 점 $(1,f(1))$에서의 접선이 $(2,a)$를 지날 때, 상수 $a$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "조건에서 $f(x)=\\frac{1}{2}(x+1)^2(x-r)$로 둘 수 있고, $\\lim_{x\\to -1}\\frac{f(x)}{(x+1)^2}=\\frac{1}{2}(-1-r)=1$에서 $r=-3$이다. 따라서 $f(x)=\\frac{1}{2}(x+1)^2(x+3)$이므로 $f(1)=\\frac{1}{2}\\cdot 4\\cdot 4=8$이다. $f'(x)=\\frac{1}{2}{2(x+1)(x+3)+(x+1)^2}$에서 $f'(1)=\\frac{1}{2}(16+4)=10$이므로 점 $(1,8)$에서의 접선은 $y=10(x-1)+8=10x-2$이다. $x=2$를 대입하면 $a = 10(2)-2 = 18$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극한을 통한 삼차식 결정과 접선 방정식 구하기를 결합한 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_TANGENT_CONSTRUCTION",
    "problemTypeKey": "PT_TANGENT_DERIVATIVE",
    "subUnit": "접선의 방정식",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "접선의 방정식",
    "standardUnitOrder": 5,
    "rpmPrimaryRecordId": "H2-M2-RPM-019",
    "originalCategory": ""
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_Y_INTERCEPT_SMOOTH_JOIN",
    "category": "도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "함수 $f(x)=x^3-4x^2+3x$ 위의 점 $(t,f(t));(t\\lt 2)$에서의 접선의 $y$절편을 $g(t)$라 하자. 함수 $h(t)=\\begin{cases}g(t)&(t\\lt 2)\\\\ 2at+b&(t\\ge 2)\\end{cases}$가 실수 전체의 집합에서 미분가능하도록 하는 두 상수 $a,b$에 대하여 $a+b$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$f'(t)=3t^2-8t+3$이므로 접선의 $y$절편은 $g(t)=f(t)-tf'(t)=(t^3-4t^2+3t)-(3t^3-8t^2+3t)=-2t^3+4t^2$이다. $g(2) = -16+16 = 0$, $g'(t) = -6t^2+8t$이므로 $g'(2) = -24+16 = -8$이다. $t=2$에서 미분가능하려면 $4a+b=0$이고 $2a=-8$이어야 하므로 $a=-4$, $b=16$이다. 따라서 $a+b=12$이다.\n\n\n그러므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 절편 함수를 직접 세운 후 경계에서의 연속성과 미분가능성을 연립해야 하는 상 난도 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "subUnit": "도함수",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "도함수",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "H2-M2-RPM-017",
    "originalCategory": ""
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_PIECEWISE_TANGENT_COUNT_DISC",
    "category": "함수의 연속",
    "tags": [
      "미분",
      "도함수의 활용(3)",
      "방정식과 부등식",
      "근의 개수"
    ],
    "content": "함수 $f(x)=\\begin{cases}-(x-1)^2+1&(x\\lt 1)\\\\ \\dfrac{1}{3}(x-1)^2+1&(x\\ge 1)\\end{cases}$과 직선 $y=tx$의 교점의 개수를 $g(t)$라 하자. 함수 $f(x), g(t)$가 다음 조건을 만족시킬 때, 상수 $a, b$에 대하여 $a\\times b$의 값은?\n\n\n(가) $\\dfrac{f(7)-f(1)}{6}=f'(k)$를 만족시키는 모든 실수 $k$의 값의 합은 $a$이다. (나) 함수 $g$가 $t=k$에서 불연속이 되는 서로 다른 $k$의 값의 합은 $b$이다.",
    "choices": [
      "$\\dfrac{32}{3}$",
      "$\\dfrac{34}{3}$",
      "$12$",
      "$\\dfrac{38}{3}$",
      "$\\dfrac{40}{3}$"
    ],
    "answer": "①",
    "solution": "(가) $f(1)=1, f(7)=13$이므로 평균변화율은 $\\frac{13-1}{6}=2$이다. $k<1$이면 $-2(k-1)=2 \\implies k=0$, $k>1$이면 $\\frac{2}{3}(k-1)=2 \\implies k=4$이므로 $a=0+4=4$이다.\n\n\n(나) $x<1$에서 $-x^2+2x=tx$의 해는 $x=0$ (항상 성립)과 $x=2-t$ ($2-t<1$이고 $2-t\\ne 0$, 즉 $t>1, t\\ne 2$일 때 유효)이다. $x\\ge 1$에서 $\\frac{1}{3}(x-1)^2+1=tx \\iff x^2-(2+3t)x+4=0$의 판별식 $D=(2+3t)^2-16$에서 $t=\\frac{2}{3}$일 때 $x=2\\ge 1$에서 접하고, $t=1$일 때 근이 $x=1, 4$가 된다. 따라서 $g(t)$는 $t<\\frac{2}{3}$일 때 $1$, $t=\\frac{2}{3}$일 때 $2$, $\\frac{2}{3}<t<2$일 때 $3$, $t=2$일 때 $2$, $t>2$일 때 $3$이므로 불연속점은 $t=\\frac{2}{3}, 2$이다.\n\n\n$$\\begin{aligned} b &= \\frac{2}{3} + 2 = \\frac{8}{3} \\implies a \\times b = 4 \\times \\frac{8}{3} = \\frac{32}{3} \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "방정식과 부등식 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계 조건과 판별식을 모두 추적해 매개변수 $t$에 따른 교점 개수 함수의 불연속점을 찾아야 한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "templateKey": "TPL_COUNT_FUNCTION_DISCONTINUITY_FIND",
    "problemTypeKey": "PT_CONTINUITY_JUDGMENT",
    "subUnit": "함수의 연속",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 연속",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "H2-M2-RPM-008",
    "originalCategory": ""
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-04",
    "subUnitKey": "H15-M2-04-DERIVATIVE",
    "conceptClusterKey": "CC_ABS_QUADRATIC_NONDIFF",
    "category": "도함수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분가능성과 연속",
      "미분가능 조건"
    ],
    "content": "[서술형 1] 함수 $f(x)=-|x(x-4)|$가 $x=4$에서 연속이지만, 미분 가능하지 않음을 보이시오. [5점]",
    "choices": [],
    "answer": "$f(4)=0$, 좌미분계수 $4$, 우미분계수 $-4$",
    "solution": "$x=4$ 근방에서 $0<x<4$일 때 $f(x)=x^2-4x$, $x\\ge 4$일 때 $f(x)=-x^2+4x$이고 $f(4)=0$이다. (1) 연속성: $\\lim_{x\\to 4-}f(x)=16-16=0$, $\\lim_{x\\to 4+}f(x)=-16+16=0$, $f(4)=0$이므로 $x=4$에서 연속이다. (2) 미분가능성: 좌미분계수와 우미분계수를 각각 구하면\n\n\n$$\\begin{aligned} \\lim_{h\\to 0-}\\frac{f(4+h)-f(4)}{h} &= \\lim_{h\\to 0-}\\frac{(4+h)^2-4(4+h)}{h} = \\lim_{h\\to 0-}(4+h) = 4 \\\\ \\lim_{h\\to 0+}\\frac{f(4+h)-f(4)}{h} &= \\lim_{h\\to 0+}\\frac{-(4+h)^2+4(4+h)}{h} = \\lim_{h\\to 0+}(-4-h) = -4 \\end{aligned}$$\n\n\n좌미분계수와 우미분계수가 $4\\ne -4$로 서로 다르므로 $x=4$에서 미분 가능하지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분가능성과 연속 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 구간 분리 후 연속 정의와 좌우 미분계수 극한을 서술하면 된다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "subUnit": "도함수",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "도함수",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "H2-M2-RPM-018",
    "originalCategory": ""
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-02",
    "subUnitKey": "H15-M2-02-CONTINUITY",
    "conceptClusterKey": "CC_DISCONTINUOUS_PRODUCT_ZERO",
    "category": "함수의 연속",
    "tags": [
      "함수의 극한과 연속",
      "함수의 연속",
      "연속 조건",
      "구간별 함수"
    ],
    "content": "[서술형 2] 두 함수 $f(x)=\\begin{cases}x+1&(x\\lt 2)\\\\ x-1&(x\\ge 2)\\end{cases}$, $g(x)=x+a$에 대하여 함수 $f(x)g(x)$가 $x=2$에서 연속일 때, 상수 $a$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "-2",
    "solution": "$x=2$에서 $f(x)$의 좌극한은 $3$, 우극한과 함숫값은 $1$이며 $g(x)$는 연속이므로 $\\lim_{x\\to 2}g(x)=g(2)=2+a$이다. $f(x)g(x)$가 $x=2$에서 연속이려면 좌극한과 우극한이 같아야 하므로\n\n\n$$\\begin{aligned} 3(2+a) &= 1(2+a)\\\\ implies 2(2+a) = 0 \\implies a = -2 \\end{aligned}$$\n\n\n따라서 상수 $a$의 값은 $-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조건 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌우 극한 곱 등식 $3(2+a)=2+a$를 세우면 바로 풀린다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_CONTINUITY_PRODUCT_ZERO_CANCELLATION",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "subUnit": "함수의 연속",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "함수의 연속",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "H2-M2-RPM-010",
    "originalCategory": ""
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_CUBIC_EXTREMA_SIGN_TABLE",
    "category": "도함수의 활용",
    "tags": [
      "미분",
      "도함수의 활용(2)",
      "증가·감소와 극값",
      "증감표"
    ],
    "content": "[서술형 3] 삼차함수 $f(x)=x^3-12x+k$가 극댓값 $10$을 가질 때, $f(x)$는 $x=a$에서 극솟값 $b$를 갖는다. [7점]\n\n\n(1) $a, b, k$의 값을 구하시오. (단, $k$는 상수이다.) (2) 이를 바탕으로 증감표를 작성하시오.",
    "choices": [],
    "answer": "a=2, b=-22, k=-6",
    "solution": "(1) $f'(x)=3x^2-12=3(x+2)(x-2)$이므로 $x=-2$에서 극대, $x=2$에서 극소이다. 극댓값이 $10$이므로 $f(-2)=-8+24+k=16+k=10 \\implies k=-6$이다. 따라서 극솟값 위치는 $a=2$이고, 극솟값은 $b=f(2)=8-24-6=-22$이다.\n\n\n(2) 증감표는 다음과 같다.\n\n\n$x$\n\t$\\cdots$\n\t$-2$\n\t$\\cdots$\n\t$2$\n\t$\\cdots$\n\t$f'(x)$\n\t$+$\n\t$0$\n\t$-$\n\t$0$\n\t$+$\n\t$f(x)$\n\t$\\nearrow$\n\t$10$\n\t$\\searrow$\n\t$-22$\n\t$\\nearrow$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가·감소와 극값 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도함수 인수분해 후 극값을 구하고 증감표를 채우는 표준 문항이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "subUnit": "도함수의 활용",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 6,
    "rpmPrimaryRecordId": "H2-M2-RPM-024",
    "originalCategory": ""
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_TANGENT_SUM_LINEAR_POLY",
    "category": "미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "[서술형 4] 일차함수 $f(x)$와 다항함수 $g(x)$가 다음 조건을 만족시킬 때, $f(1)\\times g(1)$의 값을 구하시오. [7점]\n\n\n(가) $\\displaystyle\\lim_{x\\to 3}\\dfrac{f(x)-g(x)}{x-3}=0$ (나) $f(x)+g(x)=2x^2-4x+12$",
    "choices": [],
    "answer": "9",
    "solution": "(가)에서 $x\\to 3$일 때 분모가 $0$이므로 $f(3)-g(3)=0 \\implies f(3)=g(3)$이고, 미분계수 정의에 의해 $f'(3)-g'(3)=0 \\implies f'(3)=g'(3)$이다. (나)에서 $x=3$을 대입하면 $f(3)+g(3)=18-12+12=18$이므로 $f(3)=g(3)=9$이다. 양변을 미분하면 $f'(x)+g'(x)=4x-4$이므로 $f'(3)+g'(3)=8 \\implies f'(3)=g'(3)=4$이다. $f(x)$는 기울기가 $4$이고 $(3,9)$를 지나는 일차함수이므로 $f(x)=4(x-3)+9=4x-3$이다. $g(x)=2x^2-4x+12-(4x-3)=2x^2-8x+15$이므로 $f(1)=1$, $g(1)=9$이고 $f(1)g(1)=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 일치와 미분계수 일치 두 정보를 추출하여 합의 식과 연립해야 한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
    "subUnit": "미분계수",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "미분계수",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "H2-M2-RPM-014",
    "originalCategory": ""
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-06",
    "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION",
    "conceptClusterKey": "CC_CUBIC_TWO_ROOTS_EXTREMUM",
    "category": "도함수의 활용",
    "tags": [
      "미분",
      "도함수의 활용(3)",
      "방정식과 부등식",
      "근의 개수"
    ],
    "content": "[서술형 5] 함수 $f(x)=x^3+ax^2+bx$ (단, $a,b$는 실수)가 다음 조건을 만족시킬 때, $f(x)$의 극댓값을 구하시오. [8점]\n\n\n(가) 함수 $f(x)$는 $x=2$에서 극값을 갖는다. (나) 방정식 $f(x)-20x=0$의 서로 다른 실근의 개수는 $2$이다.",
    "choices": [],
    "answer": "16",
    "solution": "(가)에서 $f'(x)=3x^2+2ax+b$이므로 $f'(2)=12+4a+b=0 \\implies b=-12-4a$이다. (나)에서 $f(x)-20x = x{x^2+ax+(b-20)} = 0$이 서로 다른 $2$개의 실근을 가져야 한다. 이차방정식 $x^2+ax+(b-20)=0$의 판별식은 $D = a^2-4(-12-4a-20) = a^2+16a+128 = (a+8)^2+64 > 0$이므로 중근을 가질 수 없다. 따라서 이차방정식이 $x=0$을 한 근으로 가져야 하므로 $b-20=0 \\implies b=20$이고, $a=-8$이다. 이때 $f(x)=x^3-8x^2+20x$, $f'(x)=3x^2-16x+20=(3x-10)(x-2)$이므로 $x=2$에서 극대이다. 따라서 구하는 극댓값은 $f(2) = 8 - 32 + 40 = 16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "방정식과 부등식 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 $2$개 조건에서 중근 가능성을 판별식으로 배제하고 $x=0$ 중근을 찾아야 하는 상 난도 서술형이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_ROOT_COUNT_BY_EXTREMA",
    "problemTypeKey": "PT_DERIVATIVE_EQUATION_INEQUALITY",
    "subUnit": "도함수의 활용",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 6,
    "rpmPrimaryRecordId": "H2-M2-RPM-027",
    "originalCategory": ""
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학II",
    "courseKey": "H15-M2",
    "curriculum": "2015",
    "standardUnitKey": "H15-M2-03",
    "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION",
    "conceptClusterKey": "CC_DERIVATIVE_QUADRATIC_VIETA",
    "category": "미분계수",
    "tags": [
      "미분",
      "미분계수와 도함수",
      "미분계수",
      "정의로 미분계수"
    ],
    "content": "[서술형 6] 두 다항함수 $f(x)$, $g(x)$가 다음 조건을 만족시킬 때, 상수 $k$의 값을 구하시오. [8점]\n\n\n(가) $f(0)=0$, $g(0)=0$ (나) $f'(0)=\\displaystyle\\lim_{x\\to 0}\\dfrac{f(x)+6kx}{f(x)+3kx}$, $g'(0)=\\displaystyle\\lim_{x\\to 0}\\dfrac{g(x)+6kx}{g(x)+3kx}$ (다) $f'(0)g'(0)=-1$",
    "choices": [],
    "answer": "$\\dfrac{1}{6}$",
    "solution": "$f(0)=g(0)=0$이므로 $A=f'(0)=\\lim_{x\\to 0}\\frac{f(x)}{x}$, $B=g'(0)=\\lim_{x\\to 0}\\frac{g(x)}{x}$라 하자. (나)의 분자·분모를 $x$로 나누면 $A = \\frac{A+6k}{A+3k}$ ($A+3k\\ne 0$)이므로 $A^2 + (3k-1)A - 6k = 0$이다. 마찬가지로 $B^2 + (3k-1)B - 6k = 0$이다. (다)에서 $AB=-1$이므로 $A\\ne B$이고, 따라서 $A, B$는 이차방정식 $t^2+(3k-1)t-6k=0$의 서로 다른 두 실근이다. 근과 계수의 관계에 의하여 $AB = -6k = -1$이므로 $k = \\frac{1}{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미분계수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 극한을 미분계수에 관한 이차방정식으로 변환하고 근과 계수의 관계를 적용해야 한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "templateKey": "TPL_DERIVATIVE_LIMIT_INFORMATION_SYSTEM",
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
    "subUnit": "미분계수",
    "subUnitClassificationDepth": "SUBUNIT",
    "standardUnit": "미분계수",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "H2-M2-RPM-014",
    "originalCategory": ""
  }
];
