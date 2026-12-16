window.examTitle = "백발백중_대수_로그함수_삼각함수_P108-117_유사";
window.examDisplayTitle = "백발백중_대수_로그함수_삼각함수_P108-117_유사";
window.examMeta = {
  "stem": "백발백중_대수_로그함수_삼각함수_P108-117_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P108-117",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "generationMode": "STRICT_VARIANT",
  "questionCount": 24,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P108-Q11",
    "sourceLocation": "P108 #11",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "지수함수",
      "로그함수",
      "대입",
      "최댓값",
      "최솟값"
    ],
    "content": "정의역이 $\\{x \\mid -4 \\le x \\le -1\\}$인 함수 $y = \\left(\\dfrac{1}{4}\\right)^{x+1} - 14$의 최댓값을 $M$, 정의역이 $\\{x \\mid 11 \\le x \\le 27\\}$인 함수 $y = \\log_4(x + 5) + 6$의 최솟값을 $m$이라 할 때, $M + m$의 값은?",
    "choices": [
      "$54$",
      "$56$",
      "$60$",
      "$58$",
      "$62$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\left(\\dfrac{1}{4}\\right)^{x+1} - 14$는 밑이 $\\dfrac{1}{4} < 1$인 감소함수이므로 $-4 \\le x \\le -1$에서 $x = -4$일 때 최댓값\n$$M = \\left(\\dfrac{1}{4}\\right)^{-4+1} - 14 = 4^3 - 14 = 64 - 14 = 50$$\n을 갖는다.\n함수 $y = \\log_4(x + 5) + 6$은 밑이 $4 > 1$인 증가함수이므로 $11 \\le x \\le 27$에서 $x = 11$일 때 최솟값\n$$m = \\log_4(11 + 5) + 6 = \\log_4 16 + 6 = 2 + 6 = 8$$\n을 갖는다. 따라서\n$$M + m = 50 + 8 = 58$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서 지수함수의 최댓값과 로그함수의 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 크기에 따른 증가·감소 성질로 구간의 끝점을 대입해 M=50, m=8을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단조감소 지수함수와 단조증가 로그함수의 구간 끝점 함숫값을 대입해 최대·최소를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "감소 지수함수는 왼쪽 끝점 x=-4에서 M=50을 갖고 증가 로그함수는 왼쪽 끝점 x=11에서 m=8을 가지므로 M+m=58을 구한다.",
    "decisiveStep": "두 함수의 밑 1/4 < 1(감소)과 4 > 1(증가)을 구분해 각각 구간의 왼쪽 끝점을 대입하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 2,
    "sourceQid": "P108-Q12",
    "sourceLocation": "P108 #12",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "로그방정식",
      "진수",
      "판별식",
      "실근",
      "자연수",
      "개수"
    ],
    "content": "방정식 $\\log_2(x - 2) + \\log_2(-x + k + 2) = 4$가 실근을 갖지 않도록 하는 자연수 $k$의 개수는?",
    "choices": [
      "$5$",
      "$7$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "진수의 조건에서 $x - 2 > 0$, $-x + k + 2 > 0$이므로\n$$2 < x < k + 2 \\quad (\\because k\\text{는 자연수})$$\n이다. 주어진 방정식에서\n$$\\log_2\\{(x - 2)(-x + k + 2)\\} = \\log_2 16$$\n이므로\n$$(x - 2)(-x + k + 2) = 16 \\implies x^2 - (k + 4)x + 2k + 20 = 0$$\n이다. $f(x) = x^2 - (k + 4)x + 2k + 20$이라 하면 이차함수 $y = f(x)$의 그래프의 축은 $x = \\dfrac{k + 4}{2}$이고, 자연수 $k$에 대하여 $2 < \\dfrac{k + 4}{2} < k + 2$이며 $f(2) = f(k + 2) = 16 > 0$이다.\n따라서 주어진 방정식이 $2 < x < k + 2$에서 실근을 갖지 않으려면 꼭짓점의 $y$좌표가 양수(즉, 판별식 $D < 0$)이어야 하므로\n$$D = (k + 4)^2 - 4(2k + 20) = k^2 - 64 < 0 \\implies -8 < k < 8$$\n이다. 그러므로 자연수 $k$는 $1$, $2$, $3$, $4$, $5$, $6$, $7$의 **$7$개**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그방정식이 실근을 갖지 않을 자연수 k의 개수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0.5,
        9
      ],
      "yRange": [
        -2,
        20
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(x - 4.5)^2 + 9.75",
          "domain": [
            1.5,
            7.5
          ],
          "style": "solid",
          "label": "y=f(x)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 2,
          "style": "dotted",
          "label": "x=2"
        },
        {
          "type": "vertical",
          "x": 4.5,
          "style": "dashed",
          "label": "축 x=(k+4)/2"
        },
        {
          "type": "vertical",
          "x": 7,
          "style": "dotted",
          "label": "x=k+2"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 16,
          "style": "filled",
          "label": "(2, 16)"
        },
        {
          "x": 7,
          "y": 16,
          "style": "filled",
          "label": "(k+2, 16)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 범위 안에서 이차방정식이 실근을 갖지 않을 조건을 이차함수의 축·경계값·판별식으로 판정하는 3단계 문항이다.",
    "primaryMethod": "진수 조건 2<x<k+2에서 f(x)=x^2-(k+4)x+2k+20의 축이 (k+4)/2로 구간 내부에 있고 양 끝값이 16>0이므로 실근이 없을 조건 D=k^2-64<0에서 자연수 k 7개를 구한다.",
    "decisiveStep": "이차함수 f(x)의 축이 진수 구간 (2, k+2)의 한가운데에 있고 양 끝 함숫값이 양수이므로 구간 내 무근 조건이 곧 D < 0과 동치임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_089",
    "rpmPrimaryRecordId": "H2-M1-RPM-089"
  },
  {
    "id": 3,
    "sourceQid": "P108-Q13",
    "sourceLocation": "P108 #13",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "로그함수",
      "지수함수",
      "그래프",
      "점근선",
      "실근",
      "실수"
    ],
    "content": "함수 $f(x) = \\begin{cases} \\log_3 x^2 & (x < 3) \\\\ 3^{-x+5} - 7 & (x \\ge 3) \\end{cases}$에 대하여 방정식 $f(x) = t$의 서로 다른 실근의 개수가 $2$가 되도록 하는 실수 $t$의 값의 범위는?",
    "choices": [
      "$t < -7$",
      "$-7 < t \\le 2$",
      "$0 < t < 2$",
      "$0 < t < 2$ 또는 $t \\ge 2$",
      "$t \\le -7$ 또는 $t = 2$"
    ],
    "answer": "⑤",
    "solution": "1. $x < 3$ ($x \\ne 0$)일 때:\n   $y = \\log_3 x^2 = 2\\log_3 |x|$이므로 $y$축에 대하여 대칭이고, $x = 3$에 가까워질 때 함숫값은 $\\log_3 9 = 2$에 가까워진다.\n   따라서 직선 $y = t$와의 교점의 개수는 $t < 2$일 때 $2$개, $t \\ge 2$일 때 $1$개이다.\n2. $x \\ge 3$일 때:\n   $y = 3^{-x+5} - 7 = \\left(\\dfrac{1}{3}\\right)^{x-5} - 7$은 점 $(3,\\, 2)$에서 시작하여 점근선 $y = -7$을 향해 감소하는 함수이다.\n   따라서 직선 $y = t$와의 교점의 개수는 $-7 < t \\le 2$일 때 $1$개, 그 외의 값에서는 $0$개이다.\n\n두 구간을 합치면 방정식 $f(x) = t$의 서로 다른 실근의 개수는\n- $t > 2$일 때: $1 + 0 = 1$개\n- $t = 2$일 때: $1 + 1 = 2$개\n- $-7 < t < 2$일 때: $2 + 1 = 3$개\n- $t \\le -7$일 때: $2 + 0 = 2$개\n\n따라서 서로 다른 실근의 개수가 $2$가 되도록 하는 실수 $t$의 값의 범위는 **$t \\le -7$ 또는 $t = 2$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별로 정의된 로그·지수함수의 그래프와 상수함수 y=t의 교점 개수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -5,
        7.5
      ],
      "yRange": [
        -9,
        4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2*ln(-x)/ln(3)",
          "domain": [
            -4.8,
            -0.05
          ],
          "style": "solid",
          "label": "y=log_3 x^2"
        },
        {
          "expr": "2*ln(x)/ln(3)",
          "domain": [
            0.05,
            3
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "3^(-x + 5) - 7",
          "domain": [
            3,
            7.2
          ],
          "style": "solid",
          "label": "y=3^(-x+5)-7"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 2,
          "style": "dashed",
          "label": "y=2"
        },
        {
          "type": "horizontal",
          "y": -7,
          "style": "dashed",
          "label": "y=-7"
        }
      ],
      "points": [
        {
          "x": 3,
          "y": 2,
          "style": "filled",
          "label": "(3, 2)"
        },
        {
          "x": -3,
          "y": 2,
          "style": "filled",
          "label": "(-3, 2)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 로그함수(y축 대칭 두 가지)와 감소 지수함수의 그래프를 종합해 y=t와의 교점 개수를 분류하는 3단계 문항이다.",
    "primaryMethod": "구간별 함수 y=log_3(x^2)(x<3, x!=0)와 y=3^(-x+5)-7(x>=3)의 그래프를 그려 직선 y=t와의 교점이 2개인 범위 t<=-7 또는 t=2를 구한다.",
    "decisiveStep": "x<3에서 log_3(x^2)이 x!=0인 양쪽 가지를 모두 가지므로 t<2일 때 이미 교점이 2개이고 x>=3의 치역 (-7, 2]와 겹치는 구간에서 3개가 됨을 구분하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 4,
    "sourceQid": "P108-Q14",
    "sourceLocation": "P108 #14",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "로그부등식",
      "진수",
      "일차부등식",
      "정수",
      "개수",
      "자연수"
    ],
    "content": "부등식 $\\log_5(x - 1) \\le \\log_5\\left(\\dfrac{1}{3}x + k\\right)$를 만족시키는 정수 $x$의 개수가 $5$일 때, 자연수 $k$의 값은?",
    "choices": [
      "$3$",
      "$2$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "진수의 조건에서 $x - 1 > 0$, $\\dfrac{1}{3}x + k > 0$이고 $k$가 자연수이므로\n$$x > 1 \\quad \\cdots\\cdots\\;\\text{㉠}$$\n이다. 밑이 $5 > 1$이므로 주어진 부등식에서\n$$x - 1 \\le \\dfrac{1}{3}x + k \\implies \\dfrac{2}{3}x \\le k + 1 \\implies x \\le \\dfrac{3}{2}k + \\dfrac{3}{2} \\quad \\cdots\\cdots\\;\\text{㉡}$$\n㉠, ㉡의 공통 범위 $1 < x \\le \\dfrac{3}{2}k + \\dfrac{3}{2}$에 속하는 정수 $x$의 개수가 $5$이려면 정수 $x$가 $2$, $3$, $4$, $5$, $6$이어야 하므로\n$$6 \\le \\dfrac{3}{2}k + \\dfrac{3}{2} < 7 \\implies 12 \\le 3k + 3 < 14 \\implies 9 \\le 3k < 11 \\implies 3 \\le k < \\dfrac{11}{3}$$\n따라서 자연수 $k$의 값은 **$3$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그부등식의 정수 해의 개수가 5가 되도록 자연수 k를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1 < x <= (3/2)k + 3/2에 정수 2, 3, 4, 5, 6이 들어가도록 6 <= (3/2)k + 3/2 < 7을 푸는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그부등식의 해 구간에 포함되는 정수 개수가 5개가 되도록 경계 부등식을 세워 자연수 k를 구하는 2단계 문항이다.",
    "primaryMethod": "진수 조건 x>1과 일차부등식 해 x<=(3/2)k+3/2의 공통 범위에 정수 2, 3, 4, 5, 6만 포함되도록 6<=(3/2)k+3/2<7을 풀어 자연수 k=3을 구한다.",
    "decisiveStep": "정수 해가 2, 3, 4, 5, 6의 5개가 되기 위한 상한 경계 조건을 6 <= (3/2)k + 3/2 < 7(등호 포함·미포함 구분)로 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 5,
    "sourceQid": "P108-Q15",
    "sourceLocation": "P108 #15",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "이차함수",
      "로그부등식",
      "진수",
      "밑변환",
      "해"
    ],
    "content": "그래프의 꼭짓점이 $y$축에 있는 이차함수 $y = f(x)$의 그래프와 직선 $y = g(x)$가 다음 조건을 만족한다. $f(x)=x^2-4$, $g(x)=2-x$이다. 이때 부등식 $\\log_9\\{f(x)g(x)\\} + \\dfrac{1}{2}\\log_{\\frac{1}{3}} g(x) < 1$의 해는?",
    "choices": [
      "$-\\sqrt{13} < x < -3$",
      "$-\\sqrt{13} < x < 0$",
      "$-\\sqrt{13} < x < -2$",
      "$-\\sqrt{13} < x < 2$",
      "$-\\sqrt{13} < x < \\sqrt{13}$"
    ],
    "answer": "③",
    "solution": "진수의 조건에서 $f(x)g(x) > 0$, $g(x) > 0$이어야 하므로 $f(x) > 0$이고 $g(x) > 0$이다.\n주어진 그래프에서\n- $f(x) > 0 \\implies x < -2$ 또는 $x > 2$\n- $g(x) > 0 \\implies x < 2$\n\n이므로 진수 조건의 공통 범위는\n$$x < -2 \\quad \\cdots\\cdots\\;\\text{㉠}$$\n이다. 주어진 부등식의 밑을 $3$으로 통일하면\n$$\\begin{aligned}\n\\dfrac{1}{2}\\log_3\\{f(x)g(x)\\} - \\dfrac{1}{2}\\log_3 g(x) &< 1 \\\\\n\\log_3 \\dfrac{f(x)g(x)}{g(x)} &< 2 = \\log_3 9 \\\\\nf(x) &< 9\n\\end{aligned}$$\n이다. 한편 이차함수 $y = f(x)$의 그래프가 두 점 $(-2,\\, 0)$, $(2,\\, 0)$을 지나고 점 $(-3,\\, 5)$를 지나므로 $f(x) = a(x + 2)(x - 2)$에 $(-3,\\, 5)$를 대입하면\n$$5 = a(-1)(-5) \\implies a = 1 \\implies f(x) = x^2 - 4$$\n이다. 따라서 $f(x) < 9$에서\n$$x^2 - 4 < 9 \\implies x^2 < 13 \\implies -\\sqrt{13} < x < \\sqrt{13} \\quad \\cdots\\cdots\\;\\text{㉡}$$\n㉠, ㉡의 공통 범위는\n$$-\\sqrt{13} < x < -2$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -4.2,
        3.8
      ],
      "yRange": [
        -4.8,
        6.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "x^2 - 4",
          "domain": [
            -3.3,
            3.3
          ],
          "style": "solid",
          "label": "y=f(x)"
        },
        {
          "expr": "-x + 2",
          "domain": [
            -3.8,
            3.4
          ],
          "style": "solid",
          "label": "y=g(x)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -3,
            0
          ],
          "to": [
            -3,
            5
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            -3,
            5
          ],
          "to": [
            0,
            5
          ],
          "style": "dotted",
          "label": ""
        }
      ],
      "points": [
        {
          "x": -3,
          "y": 0,
          "style": "filled",
          "label": "-3"
        },
        {
          "x": -2,
          "y": 0,
          "style": "filled",
          "label": "-2"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "2"
        },
        {
          "x": 0,
          "y": 5,
          "style": "filled",
          "label": "5"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 진수 조건 x<-2와 이차함수 식 f(x)=x^2-4를 읽어 f(x)<9와 연립하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 이차함수 식과 두 진수의 양수 조건을 모두 추출해 로그부등식과 연립하는 3단계 문항이다.",
    "primaryMethod": "진수 조건 f(x)>0, g(x)>0에서 x<-2를 구하고 밑을 3으로 통일해 얻은 f(x)<9에 그래프에서 구한 f(x)=x^2-4를 대입해 -sqrt(13)<x<-2를 얻는다.",
    "decisiveStep": "로그의 성질로 g(x)가 약분되어 f(x)<9만 남지만 진수 조건 g(x)>0과 f(x)>0에 의해 x<-2가 유지됨을 놓치지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 6,
    "sourceQid": "P109-Q16",
    "sourceLocation": "P109 #16",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "연립부등식",
      "지수부등식",
      "로그부등식",
      "진수",
      "이차부등식",
      "해"
    ],
    "content": "연립부등식 $\\begin{cases} \\left(\\dfrac{1}{4}\\right)^{-x^2} > 2^{10x} \\\\ \\log_{\\frac{1}{2}}\\left(x^2 + 2x + 2\\right) < \\log_{\\frac{1}{2}}(-2x + 14) \\end{cases}$의 해는?",
    "choices": [
      "$x < -6$ 또는 $x > 5$",
      "$x < -6$ 또는 $5 < x < 7$",
      "$-6 < x < 0$ 또는 $x > 5$",
      "$-6 < x < 0$ 또는 $2 < x < 7$",
      "$0 < x < 2$"
    ],
    "answer": "②",
    "solution": "1. 첫째 부등식 $\\left(\\dfrac{1}{4}\\right)^{-x^2} > 2^{10x}$에서\n   $$2^{2x^2} > 2^{10x} \\implies 2x^2 > 10x \\implies 2x(x - 5) > 0 \\implies x < 0\\;\\text{ 또는 }\\; x > 5 \\quad \\cdots\\cdots\\;\\text{㉠}$$\n2. 둘째 부등식 $\\log_{\\frac{1}{2}}\\left(x^2 + 2x + 2\\right) < \\log_{\\frac{1}{2}}(-2x + 14)$에서:\n   - 진수의 조건: $x^2 + 2x + 2 = (x + 1)^2 + 1 > 0$은 모든 실수에서 성립하고, $-2x + 14 > 0$에서 $x < 7$이다.\n   - 밑이 $\\dfrac{1}{2} < 1$이므로 부등호 방향이 바뀌어\n     $$x^2 + 2x + 2 > -2x + 14 \\implies x^2 + 4x - 12 > 0 \\implies (x + 6)(x - 2) > 0$$\n     즉, $x < -6$ 또는 $x > 2$이다.\n   - 진수 조건 $x < 7$과의 공통 범위는\n     $$x < -6\\;\\text{ 또는 }\\; 2 < x < 7 \\quad \\cdots\\cdots\\;\\text{㉡}$$\n\n㉠, ㉡의 공통 범위는 **$x < -6$ 또는 $5 < x < 7$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식과 로그부등식으로 이루어진 연립부등식의 해를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x<0 또는 x>5와 x<-6 또는 2<x<7의 공통 범위를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수부등식과 밑이 1보다 작은 로그부등식의 해를 각각 구해 교집합을 찾는 2단계 문항이다.",
    "primaryMethod": "지수부등식에서 x<0 또는 x>5를 구하고 로그부등식의 진수 조건 x<7과 이차부등식 해 x<-6 또는 x>2를 연립해 x<-6 또는 5<x<7을 얻는다.",
    "decisiveStep": "밑이 1/2 < 1인 로그부등식의 부등호 방향을 바꾸어 푼 해에 반드시 진수 조건 -2x+14>0(x<7)을 결합하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 7,
    "sourceQid": "P109-Q17",
    "sourceLocation": "P109 #17",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "상용로그",
      "대입",
      "값"
    ],
    "content": "별의 겉보기 등급 $m$과 별의 밝기 $I$ 사이에는 $m = C - \\dfrac{5}{2}\\log I$ ($C$는 상수)인 관계가 성립한다고 한다. 겉보기 등급이 $1$인 별 $\\mathrm{P}$의 밝기가 어떤 천체 $\\mathrm{Q}$의 밝기의 $1.6 \\times 10^8$배일 때, 천체 $\\mathrm{Q}$의 겉보기 등급은? (단, $\\log 2 = 0.3$으로 계산한다.)",
    "choices": [
      "$20$",
      "$20.5$",
      "$21$",
      "$21.5$",
      "$22$"
    ],
    "answer": "④",
    "solution": "별 $\\mathrm{P}$와 천체 $\\mathrm{Q}$의 밝기를 각각 $I_{\\mathrm{P}}$, $I_{\\mathrm{Q}}$라 하면 $I_{\\mathrm{P}} = 1.6 \\times 10^8 I_{\\mathrm{Q}}$이므로\n$$I_{\\mathrm{Q}} = 1.6^{-1} \\times 10^{-8} I_{\\mathrm{P}}$$\n이다. 별 $\\mathrm{P}$의 겉보기 등급이 $1$이므로 $C - \\dfrac{5}{2}\\log I_{\\mathrm{P}} = 1$이고, 천체 $\\mathrm{Q}$의 겉보기 등급을 $m_{\\mathrm{Q}}$라 하면\n$$\\begin{aligned}\nm_{\\mathrm{Q}} &= C - \\dfrac{5}{2}\\log\\left(1.6^{-1} \\times 10^{-8} I_{\\mathrm{P}}\\right) \\\\[4pt]\n&= \\left(C - \\dfrac{5}{2}\\log I_{\\mathrm{P}}\\right) + \\dfrac{5}{2}(\\log 1.6 + 8) \\\\[4pt]\n&= 1 + \\dfrac{5}{2}\\left(\\log\\left(2^4 \\times 10^{-1}\\right) + 8\\right) \\\\[4pt]\n&= 1 + \\dfrac{5}{2}(4\\log 2 - 1 + 8) \\\\[4pt]\n&= 1 + \\dfrac{5}{2}(4 \\times 0.3 + 7) = 1 + \\dfrac{5}{2} \\times 8.2 = 1 + 20.5 = 21.5\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "별의 겉보기 등급과 밝기 사이의 상용로그 관계식을 계산하는 문장제 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "I_Q = 1.6^(-1) * 10^(-8) * I_P를 대입해 log 1.6 = 4*log 2 - 1 = 0.2로 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 상용로그 관계식에서 밝기 배율 조건을 대입해 상수 C를 소거하고 등급을 구하는 2단계 활용 문항이다.",
    "primaryMethod": "I_Q = 1.6^(-1)*10^(-8)*I_P를 m=C-(5/2)log I에 대입해 m_Q = 1 + (5/2)(4*log 2 - 1 + 8) = 21.5를 계산한다.",
    "decisiveStep": "log 1.6 = log(2^4 * 10^(-1)) = 4*log 2 - 1 = 0.2로 변환하여 주어진 상용로그 값 log 2 = 0.3을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 8,
    "sourceQid": "P109-Q18",
    "sourceLocation": "P109 #18",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "지수함수",
      "로그함수",
      "절댓값",
      "역함수",
      "점과직선사이의거리",
      "삼각형",
      "넓이"
    ],
    "content": "두 함수 $y = a^x$, $y = |\\log_a x|$ ($0 < a < 1$)의 그래프의 두 교점 중 $x$좌표가 더 작은 점을 $\\mathrm{A}$라 하고, 함수 $y = |\\log_a x|$의 그래프가 $x$축, 직선 $y = \\dfrac{3}{2}$과 만나는 점 중 $x$좌표가 $1$ 이상인 점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 하자. 점 $\\mathrm{A}$의 $x$좌표가 $\\dfrac{1}{2}$일 때, 삼각형 $\\mathrm{ABC}$의 넓이를 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{17}{8}$",
    "solution": "두 함수 $y = a^x$과 $y = \\log_a x$ ($0 < a < 1$)는 서로 역함수 관계이므로 두 그래프의 유일한 교점 $\\mathrm{A}$는 직선 $y = x$ 위의 점이다.\n점 $\\mathrm{A}$의 $x$좌표가 $\\dfrac{1}{2}$이므로 $\\mathrm{A}\\left(\\dfrac{1}{2},\\, \\dfrac{1}{2}\\right)$이고, 점 $\\mathrm{A}$가 곡선 $y = a^x$ 위의 점이므로\n$$a^{\\frac{1}{2}} = \\dfrac{1}{2} \\implies a = \\dfrac{1}{4}$$\n이다. 점 $\\mathrm{B}$는 $x$절편이므로 $\\mathrm{B}(1,\\, 0)$이다.\n또한 $x > 1$일 때 $y = \\left|\\log_{\\frac{1}{4}} x\\right| = -\\log_{\\frac{1}{4}} x = \\log_4 x$이므로 점 $\\mathrm{C}$의 $x$좌표는\n$$\\log_4 x = \\dfrac{3}{2} \\implies x = 4^{\\frac{3}{2}} = 8 \\implies \\mathrm{C}\\left(8,\\, \\dfrac{3}{2}\\right)$$\n이다. 직선 $\\mathrm{BC}$의 방정식은\n$$y = \\dfrac{\\frac{3}{2} - 0}{8 - 1}(x - 1) = \\dfrac{3}{14}(x - 1) \\implies 3x - 14y - 3 = 0$$\n이고, $\\overline{\\mathrm{BC}} = \\sqrt{(8 - 1)^2 + \\left(\\dfrac{3}{2} - 0\\right)^2} = \\dfrac{\\sqrt{205}}{2}$, 점 $\\mathrm{A}\\left(\\dfrac{1}{2},\\, \\dfrac{1}{2}\\right)$에서 직선 $\\mathrm{BC}$까지의 거리는\n$$d = \\dfrac{\\left|3 \\times \\frac{1}{2} - 14 \\times \\frac{1}{2} - 3\\right|}{\\sqrt{3^2 + (-14)^2}} = \\dfrac{\\frac{17}{2}}{\\sqrt{205}} = \\dfrac{17}{2\\sqrt{205}}$$\n이다. 따라서 삼각형 $\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{BC}} \\times d = \\dfrac{1}{2} \\times \\dfrac{\\sqrt{205}}{2} \\times \\dfrac{17}{2\\sqrt{205}} = \\dfrac{17}{8}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.2
      ],
      "yRange": [
        -0.4,
        2.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(1/4)^x",
          "domain": [
            -0.35,
            8.8
          ],
          "style": "solid",
          "label": "y=a^x"
        },
        {
          "expr": "-ln(x)/ln(4)",
          "domain": [
            0.08,
            1
          ],
          "style": "solid",
          "label": "y=|log_a x|"
        },
        {
          "expr": "ln(x)/ln(4)",
          "domain": [
            1,
            8.8
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0.5,
            0.5
          ],
          "to": [
            1,
            0
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            1,
            0
          ],
          "to": [
            8,
            1.5
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            8,
            1.5
          ],
          "to": [
            0.5,
            0.5
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "horizontal",
          "y": 1.5,
          "style": "dashed",
          "label": "y=3/2"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "1"
        },
        {
          "x": 0.5,
          "y": 0.5,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 8,
          "y": 1.5,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 교점 A(1/2, 1/2)로부터 a=1/4, B(1, 0), C(8, 3/2)를 구해 점과 직선 사이의 거리로 넓이 17/8을 계산하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 교점의 y=x 성질로 밑 a=1/4을 구하고 절댓값 로그함수의 교점 C를 찾아 삼각형 넓이를 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "0<a<1인 두 역함수의 교점 A(1/2, 1/2)에서 a=1/4을 구하고 B(1, 0), C(8, 3/2)를 찾아 점과 직선 사이의 거리 공식으로 삼각형 ABC의 넓이 17/8을 구한다.",
    "decisiveStep": "0<a<1일 때 y=a^x와 y=log_a x의 교점 A가 직선 y=x 위에 있음을 이용해 A(1/2, 1/2)에서 a=1/4을 확정하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 9,
    "sourceQid": "P109-Q19",
    "sourceLocation": "P109 #19",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "로그부등식",
      "밑변환",
      "치환",
      "판별식",
      "정수",
      "개수"
    ],
    "content": "부등식 $(\\log_3 x)^2 + a\\log_{27} x + 4 \\ge 0$이 모든 양수 $x$에 대하여 성립하도록 하는 정수 $a$의 개수를 구하시오.",
    "choices": [],
    "answer": "$25$",
    "solution": "$\\log_{27} x = \\log_{3^3} x = \\dfrac{1}{3}\\log_3 x$이므로 주어진 부등식은\n$$(\\log_3 x)^2 + \\dfrac{a}{3}\\log_3 x + 4 \\ge 0$$\n이다. $\\log_3 x = t$로 놓으면 $x > 0$일 때 $t$는 모든 실수이고,\n$$t^2 + \\dfrac{a}{3}t + 4 \\ge 0$$\n이 모든 실수 $t$에 대하여 성립해야 한다.\n따라서 $t$에 대한 이차방정식 $t^2 + \\dfrac{a}{3}t + 4 = 0$의 판별식을 $D$라 하면 $D \\le 0$이어야 하므로\n$$D = \\left(\\dfrac{a}{3}\\right)^2 - 4 \\times 1 \\times 4 = \\dfrac{a^2}{9} - 16 \\le 0 \\implies a^2 \\le 144 \\implies -12 \\le a \\le 12$$\n이다. 그러므로 정수 $a$의 개수는\n$$12 - (-12) + 1 = 25$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모든 양수 x에서 성립하는 치환형 로그이차부등식의 정수 계수 개수를 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_3 x=t로 치환한 이차부등식의 판별식 D=(a/3)^2-16 <= 0을 푸는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 변환과 로그 치환을 통해 절대이차부등식의 판별식 조건(D<=0)으로 정수 개수를 구하는 2단계 서술형 문항이다.",
    "primaryMethod": "log_27 x = (1/3)log_3 x로 바꾸고 log_3 x=t(모든 실수)로 치환해 이차부등식 t^2+(a/3)t+4>=0의 판별식 D=(a/3)^2-16<=0에서 -12<=a<=12, 정수 25개를 구한다.",
    "decisiveStep": "log_27 x = (1/3)log_3 x로 밑을 통일한 뒤 모든 양수 x에 대해 t=log_3 x가 모든 실수임을 이용해 D<=0을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALWAYS_TRUE_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "rpmPrimaryRecordId": "H2-M1-RPM-092"
  },
  {
    "id": 10,
    "sourceQid": "P110-Q01",
    "sourceLocation": "P110 #01",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "로그함수",
      "삼각형",
      "넓이",
      "중점",
      "거리",
      "길이"
    ],
    "content": "곡선 $y = \\log_5 x$ 위의 점 $\\mathrm{A}$와 곡선 $y = -\\log_5(x + 1)$ 위의 점 $\\mathrm{B}$가 있다. 점 $\\mathrm{A}$의 $y$좌표가 $1$이고, $x$축이 삼각형 $\\mathrm{OAB}$의 넓이를 이등분할 때, 선분 $\\mathrm{OB}$의 길이는? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$\\sqrt{17}$",
      "$\\sqrt{13}$",
      "$\\sqrt{15}$",
      "$3\\sqrt{2}$",
      "$\\sqrt{19}$"
    ],
    "answer": "①",
    "solution": "$x$축이 원점 $\\mathrm{O}$를 지나는 직선이고 삼각형 $\\mathrm{OAB}$의 넓이를 이등분하므로 선분 $\\mathrm{AB}$의 중점이 $x$축 위에 있다.\n따라서 점 $\\mathrm{A}$의 $y$좌표가 $1$이므로 점 $\\mathrm{B}$의 $y$좌표는 $-1$이다.\n점 $\\mathrm{B}$가 곡선 $y = -\\log_5(x + 1)$ 위의 점이므로\n$$-1 = -\\log_5(x + 1) \\implies \\log_5(x + 1) = 1 \\implies x + 1 = 5 \\implies x = 4$$\n이다. 즉, $\\mathrm{B}(4,\\, -1)$이므로\n$$\\overline{\\mathrm{OB}} = \\sqrt{4^2 + (-1)^2} = \\sqrt{17}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.8,
        6
      ],
      "yRange": [
        -1.8,
        1.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(5)",
          "domain": [
            0.15,
            5.6
          ],
          "style": "solid",
          "label": "y=log_5 x"
        },
        {
          "expr": "-ln(x + 1)/ln(5)",
          "domain": [
            -0.75,
            5.6
          ],
          "style": "solid",
          "label": "y=-log_5(x+1)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            5,
            1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            4,
            -1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            5,
            1
          ],
          "to": [
            4,
            -1
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "style": "filled",
          "label": "O"
        },
        {
          "x": 5,
          "y": 1,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 4,
          "y": -1,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선분 AB의 중점이 x축 위에 있어 점 B의 y좌표가 -1임을 이용해 B(4, -1)과 OB=sqrt(17)을 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 이등분 조건으로 점 B의 y좌표를 구하고 로그함수 식에 대입해 선분 OB의 길이를 구하는 2단계 문항이다.",
    "primaryMethod": "x축이 삼각형 OAB의 넓이를 이등분하므로 선분 AB의 중점이 x축 위에 있어 점 B의 y좌표가 -1임을 얻고 B(4, -1)에서 OB=sqrt(17)을 구한다.",
    "decisiveStep": "원점 O를 지나는 x축이 삼각형 OAB의 넓이를 이등분할 조건이 선분 AB의 중점의 y좌표=0, 즉 y_B = -y_A = -1임을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 11,
    "sourceQid": "P110-Q02",
    "sourceLocation": "P110 #02",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "로그함수",
      "삼각형",
      "중점",
      "거리",
      "길이"
    ],
    "content": "곡선 $y = \\log_2 x$ 위의 점 $\\mathrm{A}$와 곡선 $y = -\\log_2(x + 1)$ 위의 점 $\\mathrm{B}$가 있다. 점 $\\mathrm{A}$의 $y$좌표가 $3$이고, $x$축이 삼각형 $\\mathrm{OAB}$의 넓이를 이등분할 때, 선분 $\\mathrm{AB}$의 길이는? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$6$",
      "$\\sqrt{38}$",
      "$\\sqrt{39}$",
      "$2\\sqrt{10}$",
      "$\\sqrt{37}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{A}$는 곡선 $y = \\log_2 x$ 위의 점이고 $y$좌표가 $3$이므로\n$$3 = \\log_2 x \\implies x = 2^3 = 8 \\implies \\mathrm{A}(8,\\, 3)$$\n이다. 또한 $x$축이 삼각형 $\\mathrm{OAB}$의 넓이를 이등분하므로 선분 $\\mathrm{AB}$의 중점이 $x$축 위에 있어 점 $\\mathrm{B}$의 $y$좌표는 $-3$이다.\n점 $\\mathrm{B}$는 곡선 $y = -\\log_2(x + 1)$ 위의 점이므로\n$$-3 = -\\log_2(x + 1) \\implies x + 1 = 2^3 = 8 \\implies x = 7 \\implies \\mathrm{B}(7,\\, -3)$$\n이다. 따라서 두 점 $\\mathrm{A}(8,\\, 3)$, $\\mathrm{B}(7,\\, -3)$ 사이의 거리는\n$$\\overline{\\mathrm{AB}} = \\sqrt{(8 - 7)^2 + \\{3 - (-3)\\}^2} = \\sqrt{1 + 36} = \\sqrt{37}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.8,
        9.2
      ],
      "yRange": [
        -3.6,
        3.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(2)",
          "domain": [
            0.12,
            8.8
          ],
          "style": "solid",
          "label": "y=log_2 x"
        },
        {
          "expr": "-ln(x + 1)/ln(2)",
          "domain": [
            -0.8,
            8.8
          ],
          "style": "solid",
          "label": "y=-log_2(x+1)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            8,
            3
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            7,
            -3
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            8,
            3
          ],
          "to": [
            7,
            -3
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "style": "filled",
          "label": "O"
        },
        {
          "x": 8,
          "y": 3,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 7,
          "y": -3,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A(8, 3)과 중점 조건에서 구한 B(7, -3) 사이의 거리를 계산하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 이등분 조건으로 두 로그곡선 위의 점 A, B의 좌표를 각각 구해 선분 AB의 길이를 구하는 2단계 문항이다.",
    "primaryMethod": "점 A(8, 3)을 구하고 삼각형 OAB 넓이 이등분 조건에서 y_B=-3, B(7, -3)을 얻어 두 점 사이의 거리 AB=sqrt(37)을 계산한다.",
    "decisiveStep": "두 점 A(8, 3)과 B(7, -3)의 좌표를 모두 구해 두 점 사이의 거리 공식에 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 12,
    "sourceQid": "P111-Q03",
    "sourceLocation": "P111 #03",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "지수함수",
      "평행이동",
      "로그함수",
      "역함수",
      "합"
    ],
    "content": "함수 $y = 2^x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $5$만큼 평행이동한 그래프가 함수 $y = \\log_2(8x - b)$의 그래프와 직선 $y = x$에 대하여 대칭일 때, $a + b$의 값을 구하시오. (단, $a$와 $b$는 상수이다.)",
    "choices": [],
    "answer": "$43$",
    "solution": "함수 $y = 2^x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $5$만큼 평행이동한 그래프의 식은\n$$y = 2^{x-a} + 5 \\quad \\cdots\\cdots\\;\\text{㉠}$$\n이다. ㉠의 그래프가 함수 $y = \\log_2(8x - b)$의 그래프와 직선 $y = x$에 대하여 대칭이므로 ㉠은 함수 $y = \\log_2(8x - b)$의 역함수이다.\n$y = \\log_2(8x - b)$에서\n$$8x - b = 2^y \\implies 8x = 2^y + b \\implies x = 2^{y-3} + \\dfrac{b}{8}$$\n이고 $x$와 $y$를 서로 바꾸면\n$$y = 2^{x-3} + \\dfrac{b}{8} \\quad \\cdots\\cdots\\;\\text{㉡}$$\n이다. ㉠과 ㉡이 일치하므로\n$$a = 3, \\quad \\dfrac{b}{8} = 5 \\implies b = 40$$\n따라서\n$$a + b = 3 + 40 = 43$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 지수함수와 로그함수가 y=x 대칭일 조건으로 상수 a, b를 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=log_2(8x-b)의 역함수 y=2^(x-3)+b/8을 구해 y=2^(x-a)+5와 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 역함수를 지수법칙으로 정리해 평행이동된 지수함수와 계수를 비교하는 2단계 서술형 문항이다.",
    "primaryMethod": "y=log_2(8x-b)의 역함수 y=2^(x-3)+b/8을 구해 평행이동 식 y=2^(x-a)+5와 계수를 비교하여 a=3, b=40, a+b=43을 얻는다.",
    "decisiveStep": "8x=2^y+b의 양변을 8=2^3으로 나누어 x=2^(y-3)+b/8로 정리하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 13,
    "sourceQid": "P111-Q04",
    "sourceLocation": "P111 #04",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "지수함수",
      "평행이동",
      "로그함수",
      "역함수",
      "곱"
    ],
    "content": "함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프가 함수 $y = \\log_3(9x - b)$의 그래프와 직선 $y = x$에 대하여 대칭일 때, $ab$의 값을 구하시오. (단, $a$, $b$는 상수이다.)",
    "choices": [],
    "answer": "$54$",
    "solution": "함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프의 식은\n$$y = 3^{x-a} + 3 \\quad \\cdots\\cdots\\;\\text{㉠}$$\n이다. ㉠이 함수 $y = \\log_3(9x - b)$의 역함수이므로 $y = \\log_3(9x - b)$에서\n$$9x - b = 3^y \\implies 9x = 3^y + b \\implies x = 3^{y-2} + \\dfrac{b}{9}$$\n이고 $x$와 $y$를 서로 바꾸면\n$$y = 3^{x-2} + \\dfrac{b}{9} \\quad \\cdots\\cdots\\;\\text{㉡}$$\n이다. ㉠과 ㉡이 일치하므로\n$$a = 2, \\quad \\dfrac{b}{9} = 3 \\implies b = 27$$\n따라서\n$$ab = 2 \\times 27 = 54$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 밑 3 지수함수와 로그함수가 y=x 대칭일 조건으로 ab를 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=log_3(9x-b)의 역함수 y=3^(x-2)+b/9를 구해 y=3^(x-a)+3과 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 3인 로그함수의 역함수를 구해 평행이동된 지수함수와 계수를 비교하는 2단계 서술형 문항이다.",
    "primaryMethod": "y=log_3(9x-b)의 역함수 y=3^(x-2)+b/9를 구해 평행이동 식 y=3^(x-a)+3과 비교하여 a=2, b=27, ab=54를 얻는다.",
    "decisiveStep": "9x=3^y+b의 양변을 9=3^2으로 나누어 x=3^(y-2)+b/9로 정리하고 x와 y를 바꾸는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 14,
    "sourceQid": "P112-Q05",
    "sourceLocation": "P112 #05",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "직선",
      "기울기",
      "로그함수",
      "연립방정식",
      "수선의발",
      "삼각형",
      "넓이"
    ],
    "content": "기울기가 $\\dfrac{1}{2}$인 직선 $l$이 곡선 $y = \\log_2 4x$와 서로 다른 두 점에서 만날 때, 만나는 두 점 중 $x$좌표가 큰 점을 $\\mathrm{A}$라 하고, 직선 $l$이 곡선 $y = \\log_2 8x$와 만나는 두 점 중 $x$좌표가 큰 점을 $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 3\\sqrt{5}$일 때, 점 $\\mathrm{A}$에서 $x$축에 내린 수선의 발 $\\mathrm{C}$에 대하여 삼각형 $\\mathrm{ACB}$의 넓이는?",
    "choices": [
      "$6$",
      "$9$",
      "$\\dfrac{15}{2}$",
      "$\\dfrac{21}{2}$",
      "$12$"
    ],
    "answer": "②",
    "solution": "두 점 $\\mathrm{A}$, $\\mathrm{B}$의 좌표를 $\\mathrm{A}(a,\\, \\log_2 4a)$, $\\mathrm{B}(b,\\, \\log_2 8b)$ ($a < b$)라 하자.\n직선 $\\mathrm{AB}$의 기울기가 $\\dfrac{1}{2}$이고 $\\overline{\\mathrm{AB}} = 3\\sqrt{5}$이므로\n$$\\begin{aligned}\n\\overline{\\mathrm{AB}} &= \\sqrt{(b - a)^2 + \\left\\{\\dfrac{1}{2}(b - a)\\right\\}^2} = \\dfrac{\\sqrt{5}}{2}(b - a) = 3\\sqrt{5} \\\\[4pt]\n&\\implies b - a = 6 \\quad \\cdots\\cdots\\;\\text{㉠}\n\\end{aligned}$$\n이다. 또한 두 점의 $y$좌표의 차는 $\\dfrac{1}{2}(b - a) = 3$이므로\n$$\\log_2 8b - \\log_2 4a = 3 \\implies \\log_2 \\dfrac{2b}{a} = 3 \\implies \\dfrac{2b}{a} = 8 \\implies b = 4a \\quad \\cdots\\cdots\\;\\text{㉡}$$\n㉠, ㉡을 연립하여 풀면 $3a = 6 \\implies a = 2$, $b = 8$이다.\n따라서 $\\mathrm{A}(2,\\, \\log_2 8) = \\mathrm{A}(2,\\, 3)$, $\\mathrm{B}(8,\\, 6)$, $\\mathrm{C}(2,\\, 0)$이므로 삼각형 $\\mathrm{ACB}$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{AC}} \\times (b - a) = \\dfrac{1}{2} \\times 3 \\times 6 = 9$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.5
      ],
      "yRange": [
        -0.6,
        6.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(4*x)/ln(2)",
          "domain": [
            0.2,
            9
          ],
          "style": "solid",
          "label": "y=log_2 4x"
        },
        {
          "expr": "ln(8*x)/ln(2)",
          "domain": [
            0.15,
            9
          ],
          "style": "solid",
          "label": "y=log_2 8x"
        },
        {
          "expr": "0.5*x + 2",
          "domain": [
            -0.2,
            9
          ],
          "style": "solid",
          "label": "l"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            2,
            0
          ],
          "to": [
            2,
            3
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            2,
            0
          ],
          "to": [
            8,
            6
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 3,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 8,
          "y": 6,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 1/2과 AB=3*sqrt(5)에서 b-a=6, y좌표 차 3에서 b=4a를 연립해 A(2, 3), B(8, 6)을 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기와 선분 길이로부터 두 로그곡선 교점의 x, y좌표 차를 구해 연립하고 삼각형 넓이를 계산하는 3단계 문항이다.",
    "primaryMethod": "기울기 1/2과 거리 AB=3*sqrt(5)에서 b-a=6과 y좌표 차 3을 구하고 log_2(8b)-log_2(4a)=3에서 b=4a와 연립해 A(2, 3), B(8, 6), 삼각형 넓이 9를 얻는다.",
    "decisiveStep": "기울기 1/2인 직선 위의 두 점 사이 거리 3*sqrt(5)로부터 x좌표 차 b-a=6과 y좌표 차 3을 바로 분리해 내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 15,
    "sourceQid": "P112-Q06",
    "sourceLocation": "P112 #06",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "직선",
      "기울기",
      "로그함수",
      "연립방정식",
      "수선의발",
      "삼각형",
      "넓이"
    ],
    "content": "기울기가 $-\\dfrac{1}{4}$인 직선 $l$이 두 곡선 $y = \\log_2 2x$, $y = \\log_2 8x$와 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = \\sqrt{17}$일 때, 점 $\\mathrm{A}$에서 $x$축에 내린 수선의 발 $\\mathrm{C}$에 대하여 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$4\\sqrt{2}$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "두 점 $\\mathrm{A}$, $\\mathrm{B}$의 좌표를 $\\mathrm{A}(a,\\, \\log_2 2a)$, $\\mathrm{B}(b,\\, \\log_2 8b)$ ($a > b$)라 하자.\n직선 $\\mathrm{AB}$의 기울기가 $-\\dfrac{1}{4}$이고 $\\overline{\\mathrm{AB}} = \\sqrt{17}$이므로\n$$\\begin{aligned}\n\\overline{\\mathrm{AB}} &= \\sqrt{(a - b)^2 + \\left\\{-\\dfrac{1}{4}(a - b)\\right\\}^2} = \\dfrac{\\sqrt{17}}{4}(a - b) = \\sqrt{17} \\\\[4pt]\n&\\implies a - b = 4 \\quad \\cdots\\cdots\\;\\text{㉠}\n\\end{aligned}$$\n이다. 또한 두 점의 $y$좌표의 차는 $\\log_2 2a - \\log_2 8b = -\\dfrac{1}{4}(a - b) = -1$이므로\n$$\\log_2 \\dfrac{2a}{8b} = -1 \\implies \\dfrac{a}{4b} = \\dfrac{1}{2} \\implies a = 2b \\quad \\cdots\\cdots\\;\\text{㉡}$$\n㉠, ㉡을 연립하여 풀면 $b = 4$, $a = 8$이다.\n따라서 $\\mathrm{A}(8,\\, \\log_2 16) = \\mathrm{A}(8,\\, 4)$, $\\mathrm{B}(4,\\, 5)$, $\\mathrm{C}(8,\\, 0)$이므로 삼각형 $\\mathrm{ABC}$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{AC}} \\times (a - b) = \\dfrac{1}{2} \\times 4 \\times 4 = 8$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.5
      ],
      "yRange": [
        -0.6,
        6.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(2*x)/ln(2)",
          "domain": [
            0.3,
            9
          ],
          "style": "solid",
          "label": "y=log_2 2x"
        },
        {
          "expr": "ln(8*x)/ln(2)",
          "domain": [
            0.12,
            9
          ],
          "style": "solid",
          "label": "y=log_2 8x"
        },
        {
          "expr": "-0.25*x + 6",
          "domain": [
            0.5,
            9
          ],
          "style": "solid",
          "label": "l"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            8,
            0
          ],
          "to": [
            8,
            4
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            8,
            0
          ],
          "to": [
            4,
            5
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 8,
          "y": 4,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 4,
          "y": 5,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 8,
          "y": 0,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 -1/4과 AB=sqrt(17)에서 a-b=4, y좌표 차 -1에서 a=2b를 연립해 A(8, 4), B(4, 5)를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 기울기를 갖는 직선과 두 로그곡선의 교점 거리 조건을 연립방정식으로 풀어 삼각형 넓이를 구하는 3단계 문항이다.",
    "primaryMethod": "기울기 -1/4과 AB=sqrt(17)에서 a-b=4와 y좌표 차 -1을 얻고 log_2(2a)-log_2(8b)=-1에서 a=2b와 연립해 A(8, 4), B(4, 5), 삼각형 넓이 8을 구한다.",
    "decisiveStep": "음의 기울기 -1/4과 거리 sqrt(17)로부터 a-b=4와 log_2(2a)-log_2(8b)=-1(즉 a=2b)을 이끌어 내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 16,
    "sourceQid": "P113-Q07",
    "sourceLocation": "P113 #07",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "직선",
      "로그함수",
      "지수함수",
      "역함수",
      "대칭이동",
      "길이",
      "상수"
    ],
    "content": "상수 $k$ ($6 < k < 7$)에 대하여 직선 $y = -x + k$가 두 곡선 $y = -\\log_2 x + 5$, $y = 2^{-x+5}$과 만나는 네 점을 $x$좌표가 작은 점부터 차례로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$라 하자. $\\overline{\\mathrm{AD}} - \\overline{\\mathrm{BC}} = 4\\sqrt{2}$일 때, $k$의 값은?",
    "choices": [
      "$\\dfrac{14}{3} + \\log_2 3$",
      "$\\dfrac{13}{3} + \\log_2 3$",
      "$\\dfrac{14}{3} + 2\\log_2 3$",
      "$\\dfrac{16}{3} + \\log_2 3$",
      "$5 + \\log_2 3$"
    ],
    "answer": "①",
    "solution": "함수 $y = -\\log_2 x + 5$에서 $\\log_2 x = -y + 5 \\implies x = 2^{-y+5}$이므로 두 곡선 $y = -\\log_2 x + 5$와 $y = 2^{-x+5}$는 서로 역함수 관계이고 직선 $y = x$에 대하여 대칭이다.\n직선 $y = -x + k$도 직선 $y = x$에 대칭이므로 점 $\\mathrm{A}$와 점 $\\mathrm{D}$, 점 $\\mathrm{B}$와 점 $\\mathrm{C}$는 직선 $y = x$에 대하여 각각 대칭이고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이다.\n$$\\overline{\\mathrm{AD}} - \\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}} = 2\\overline{\\mathrm{AB}} = 4\\sqrt{2} \\implies \\overline{\\mathrm{AB}} = 2\\sqrt{2}$$\n두 점 $\\mathrm{A}$, $\\mathrm{B}$는 기울기가 $-1$인 직선 $y = -x + k$ 위의 점이므로 점 $\\mathrm{A}$의 $x$좌표를 $a$ ($a > 0$)라 하면 점 $\\mathrm{B}$의 $x$좌표는 $a + 2$이다.\n두 점 $\\mathrm{A}$, $\\mathrm{B}$가 직선 $y = -x + k$와 곡선 $y = -\\log_2 x + 5$의 교점이므로\n$$\\begin{aligned}\n-a + k &= -\\log_2 a + 5 \\quad \\cdots\\cdots\\;\\text{㉠} \\\\\n-(a + 2) + k &= -\\log_2(a + 2) + 5 \\quad \\cdots\\cdots\\;\\text{㉡}\n\\end{aligned}$$\n㉠에서 ㉡을 빼면\n$$2 = \\log_2(a + 2) - \\log_2 a = \\log_2 \\dfrac{a + 2}{a} \\implies \\dfrac{a + 2}{a} = 4 \\implies 3a = 2 \\implies a = \\dfrac{2}{3}$$\n이것을 ㉠에 대입하면\n$$k = \\dfrac{2}{3} - \\log_2 \\dfrac{2}{3} + 5 = \\dfrac{17}{3} - (1 - \\log_2 3) = \\dfrac{14}{3} + \\log_2 3$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        7.2
      ],
      "yRange": [
        -0.5,
        7.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-ln(x)/ln(2) + 5",
          "domain": [
            0.22,
            6.8
          ],
          "style": "solid",
          "label": "y=-log_2 x+5"
        },
        {
          "expr": "2^(-x + 5)",
          "domain": [
            2.2,
            6.8
          ],
          "style": "solid",
          "label": "y=2^(-x+5)"
        },
        {
          "expr": "-x + 6.25",
          "domain": [
            -0.2,
            6.6
          ],
          "style": "solid",
          "label": "y=-x+k"
        }
      ],
      "points": [
        {
          "x": 0.667,
          "y": 5.585,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2.667,
          "y": 3.585,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 3.585,
          "y": 2.667,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 5.585,
          "y": 0.667,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대칭성으로 AB=CD=2*sqrt(2)에서 x_B-x_A=2를 얻어 log_2((a+2)/a)=2를 푸는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 관계인 두 곡선과 기울기 -1인 직선의 네 교점 대칭성으로 AB 길이를 구해 로그방정식을 푸는 3단계 문항이다.",
    "primaryMethod": "두 곡선이 역함수 대칭이므로 AB=CD=2*sqrt(2), 즉 x_B-x_A=2를 얻고 log_2((a+2)/a)=2에서 a=2/3, k=14/3+log_2 3을 구한다.",
    "decisiveStep": "AD-BC=AB+CD=2*AB=4*sqrt(2)와 직선의 기울기 -1로부터 두 교점 A, B의 x좌표 차가 2임을 도출하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 17,
    "sourceQid": "P113-Q08",
    "sourceLocation": "P113 #08",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "직선",
      "로그함수",
      "지수함수",
      "역함수",
      "길이",
      "상수"
    ],
    "content": "직선 $y = -x + k$가 두 곡선 $y = -\\log_2 x + 8$, $y = 2^{-x+8}$과 네 점에서 만날 때, 이 네 점을 $x$좌표가 작은 점부터 차례로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$라 하자. $\\overline{\\mathrm{AD}} - \\overline{\\mathrm{BC}} = 2\\sqrt{2}$일 때, 상수 $k$의 값은?",
    "choices": [
      "$7$",
      "$8$",
      "$10$",
      "$9$",
      "$6 + 2\\log_2 3$"
    ],
    "answer": "④",
    "solution": "두 함수 $y = -\\log_2 x + 8$과 $y = 2^{-x+8}$은 서로 역함수 관계이므로 두 그래프는 직선 $y = x$에 대하여 대칭이다.\n따라서 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{CD}}$이고\n$$\\overline{\\mathrm{AD}} - \\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{CD}} = 2\\overline{\\mathrm{AB}} = 2\\sqrt{2} \\implies \\overline{\\mathrm{AB}} = \\sqrt{2}$$\n이다. 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 기울기가 $-1$인 직선 $y = -x + k$ 위의 점이므로 점 $\\mathrm{A}$의 $x$좌표를 $a$ ($a > 0$)라 하면 점 $\\mathrm{B}$의 $x$좌표는 $a + 1$이다.\n두 점 $\\mathrm{A}$, $\\mathrm{B}$가 곡선 $y = -\\log_2 x + 8$ 위의 점이므로\n$$\\begin{aligned}\n-a + k &= -\\log_2 a + 8 \\quad \\cdots\\cdots\\;\\text{㉠} \\\\\n-(a + 1) + k &= -\\log_2(a + 1) + 8 \\quad \\cdots\\cdots\\;\\text{㉡}\n\\end{aligned}$$\n㉠에서 ㉡을 빼면\n$$1 = \\log_2 \\dfrac{a + 1}{a} \\implies \\dfrac{a + 1}{a} = 2 \\implies a = 1$$\n이것을 ㉠에 대입하면\n$$-1 + k = -\\log_2 1 + 8 = 8 \\implies k = 9$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.5
      ],
      "yRange": [
        -0.5,
        9.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-ln(x)/ln(2) + 8",
          "domain": [
            0.4,
            9
          ],
          "style": "solid",
          "label": "y=-log_2 x+8"
        },
        {
          "expr": "2^(-x + 8)",
          "domain": [
            4.8,
            9
          ],
          "style": "solid",
          "label": "y=2^(-x+8)"
        },
        {
          "expr": "-x + 9",
          "domain": [
            0.2,
            8.8
          ],
          "style": "solid",
          "label": "y=-x+k"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 8,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2,
          "y": 7,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 7,
          "y": 2,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 8,
          "y": 1,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대칭성으로 AB=sqrt(2), x_B-x_A=1을 구하고 log_2((a+1)/a)=1에서 a=1, k=9를 얻는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 대칭성으로 네 교점의 간격을 찾고 로그방정식에서 정수해 a=1과 상수 k=9를 결정하는 3단계 문항이다.",
    "primaryMethod": "두 역함수 곡선의 대칭성으로 AB=sqrt(2), 즉 x_B-x_A=1을 얻고 log_2((a+1)/a)=1에서 a=1, k=9를 구한다.",
    "decisiveStep": "AB=sqrt(2)와 직선 기울기 -1에서 점 B의 x좌표를 a+1로 놓고 뺄셈으로 log_2((a+1)/a)=1을 얻는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 18,
    "sourceQid": "P114-Q09",
    "sourceLocation": "P114 #09",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "지수함수",
      "로그함수",
      "평행이동",
      "원",
      "반지름",
      "값"
    ],
    "content": "$a > 2$인 실수 $a$에 대하여 기울기가 $-1$인 직선이 두 곡선 $y = a^x + 3$, $y = \\log_a x + 3$과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 선분 $\\mathrm{AB}$를 지름으로 하는 원의 중심의 $y$좌표가 $\\dfrac{21}{2}$이고 넓이가 $\\dfrac{81}{2}\\pi$일 때, $a^3$의 값을 구하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "두 곡선 $y = a^x + 3$, $y = \\log_a x + 3$을 $y$축의 방향으로 $-3$만큼 평행이동한 두 곡선 $y = a^x$, $y = \\log_a x$는 직선 $y = x$에 대하여 대칭이다.\n선분 $\\mathrm{AB}$의 중점(원의 중심)을 $\\mathrm{C}\\left(k,\\, \\dfrac{21}{2}\\right)$라 하면, 점 $\\mathrm{C}$를 $y$축의 방향으로 $-3$만큼 평행이동한 점 $\\mathrm{C}'\\left(k,\\, \\dfrac{15}{2}\\right)$는 직선 $y = x$ 위의 점이므로\n$$k = \\dfrac{15}{2} \\implies \\mathrm{C}\\left(\\dfrac{15}{2},\\, \\dfrac{21}{2}\\right)$$\n이다. 또한 선분 $\\mathrm{AB}$를 지름으로 하는 원의 넓이가 $\\dfrac{81}{2}\\pi$이므로 반지름의 길이는\n$$\\overline{\\mathrm{AC}} = \\sqrt{\\dfrac{81}{2}} = \\dfrac{9}{\\sqrt{2}} = \\dfrac{9\\sqrt{2}}{2}$$\n이다. 두 점 $\\mathrm{A}$, $\\mathrm{C}$는 기울기가 $-1$인 직선 위의 점이므로 점 $\\mathrm{A}$는 점 $\\mathrm{C}$를 $x$축의 방향으로 $-\\dfrac{9}{2}$만큼, $y$축의 방향으로 $\\dfrac{9}{2}$만큼 평행이동한 점이다.\n$$\\mathrm{A}\\left(\\dfrac{15}{2} - \\dfrac{9}{2},\\, \\dfrac{21}{2} + \\dfrac{9}{2}\\right) = \\mathrm{A}(3,\\, 15)$$\n점 $\\mathrm{A}(3,\\, 15)$가 곡선 $y = a^x + 3$ 위의 점이므로\n$$15 = a^3 + 3 \\implies a^3 = 12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 역함수 쌍과 기울기 -1인 직선의 교점을 지름으로 하는 원 조건으로 a^3을 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y축 방향 -3 평행이동으로 원의 중심 C(15/2, 21/2)을 구하고 반지름 9/sqrt(2)에서 A(3, 15)를 얻는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 y축 평행이동을 되돌려 역함수 대칭축 y=x 위에 원의 중심을 올리고 반지름과 기울기 -1로 교점 A를 역산하는 3단계 문항이다.",
    "primaryMethod": "두 곡선을 y축 방향으로 -3 평행이동한 역함수 대칭성으로 원의 중심 C(15/2, 21/2)을 구하고 반지름 9*sqrt(2)/2에서 A(3, 15), a^3=12를 얻는다.",
    "decisiveStep": "두 곡선을 y축 방향으로 -3만큼 내리면 원의 중심 C'(k, 15/2)가 직선 y=x 위에 놓이므로 k=15/2임을 확정하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 19,
    "sourceQid": "P114-Q10",
    "sourceLocation": "P114 #10",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "지수함수와 로그함수 > 로그함수",
    "tags": [
      "지수함수",
      "로그함수",
      "평행이동",
      "원",
      "반지름",
      "실수"
    ],
    "content": "$a > 2$인 실수 $a$에 대하여 기울기가 $-1$인 직선이 두 곡선 $y = a^x + 2$, $y = \\log_a x + 2$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 선분 $\\mathrm{AB}$를 지름으로 하는 원의 중심의 $y$좌표가 $\\dfrac{13}{2}$이고 넓이가 $\\dfrac{49}{2}\\pi$일 때, $a$의 값을 구하시오.",
    "choices": [],
    "answer": "$8$",
    "solution": "두 곡선 $y = a^x + 2$, $y = \\log_a x + 2$를 $y$축의 방향으로 $-2$만큼 평행이동한 두 곡선 $y = a^x$, $y = \\log_a x$는 직선 $y = x$에 대하여 대칭이다.\n원의 중심을 $\\mathrm{C}\\left(k,\\, \\dfrac{13}{2}\\right)$라 하면 점 $\\mathrm{C}$를 $y$축의 방향으로 $-2$만큼 평행이동한 점 $\\mathrm{C}'\\left(k,\\, \\dfrac{9}{2}\\right)$가 직선 $y = x$ 위의 점이므로\n$$k = \\dfrac{9}{2} \\implies \\mathrm{C}\\left(\\dfrac{9}{2},\\, \\dfrac{13}{2}\\right)$$\n이다. 원의 넓이가 $\\dfrac{49}{2}\\pi$이므로 반지름의 길이는\n$$\\overline{\\mathrm{AC}} = \\sqrt{\\dfrac{49}{2}} = \\dfrac{7\\sqrt{2}}{2}$$\n이고, 직선 $\\mathrm{AC}$의 기울기가 $-1$이므로 점 $\\mathrm{A}$의 좌표는\n$$\\mathrm{A}\\left(\\dfrac{9}{2} - \\dfrac{7}{2},\\, \\dfrac{13}{2} + \\dfrac{7}{2}\\right) = \\mathrm{A}(1,\\, 10)$$\n이다. 점 $\\mathrm{A}(1,\\, 10)$이 곡선 $y = a^x + 2$ 위의 점이므로\n$$10 = a^1 + 2 \\implies a = 8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 역함수 쌍과 원 조건으로 밑 a를 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y축 방향 -2 평행이동으로 중심 C(9/2, 13/2)을 구하고 반지름 7*sqrt(2)/2에서 A(1, 10), a=8을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수·로그함수의 대칭 중심과 원의 반지름으로 교점 A(1, 10)의 좌표를 구해 밑 a를 결정하는 3단계 문항이다.",
    "primaryMethod": "y축 방향 -2 평행이동으로 원의 중심 C(9/2, 13/2)을 찾고 반지름 7*sqrt(2)/2와 기울기 -1에서 A(1, 10)을 구해 10=a+2, a=8을 얻는다.",
    "decisiveStep": "중심 C(9/2, 13/2)에서 기울기 -1 방향으로 반지름 7*sqrt(2)/2만큼 이동한 점 A(1, 10)을 구하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 20,
    "sourceQid": "P117-Q01",
    "sourceLocation": "P117 #01",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수 > 삼각함수",
    "tags": [
      "각",
      "정수",
      "일반각"
    ],
    "content": "다음 각의 동경이 나타내는 일반각을 $360^\\circ \\times n + \\alpha^\\circ$ 꼴로 나타내시오. (단, $n$은 정수이고, $0^\\circ \\le \\alpha^\\circ < 360^\\circ$이다.)\n\n(1) $430^\\circ$  (2) $-290^\\circ$  (3) $1150^\\circ$  (4) $-850^\\circ$",
    "choices": [],
    "answer": "(1) $360^\\circ \\times n + 70^\\circ$ (단, $n$은 정수), (2) $360^\\circ \\times n + 70^\\circ$ (단, $n$은 정수), (3) $360^\\circ \\times n + 70^\\circ$ (단, $n$은 정수), (4) $360^\\circ \\times n + 230^\\circ$ (단, $n$은 정수)",
    "solution": "- (1) $430^\\circ = 360^\\circ \\times 1 + 70^\\circ$이므로 일반각은 $360^\\circ \\times n + 70^\\circ$ (단, $n$은 정수)\n- (2) $-290^\\circ = 360^\\circ \\times (-1) + 70^\\circ$이므로 일반각은 $360^\\circ \\times n + 70^\\circ$ (단, $n$은 정수)\n- (3) $1150^\\circ = 360^\\circ \\times 3 + 70^\\circ$이므로 일반각은 $360^\\circ \\times n + 70^\\circ$ (단, $n$은 정수)\n- (4) $-850^\\circ = 360^\\circ \\times (-3) + 230^\\circ$이므로 일반각은 $360^\\circ \\times n + 230^\\circ$ (단, $n$은 정수)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 육십분법 각을 360도*n + alpha도 꼴의 일반각으로 나타내는 기초 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "360도의 배수를 더하거나 빼어 0도 이상 360도 미만의 나머지 각을 구하는 계산 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법 각을 360도*n+alpha도 꼴의 일반각으로 표현하는 1단계 기초 문항이다.",
    "primaryMethod": "각 각도에서 360도의 정수배를 분리해 0도<=alpha<360도 범위의 각 70도, 70도, 70도, 230도를 구해 일반각으로 나타낸다.",
    "decisiveStep": "음의 각 -290도, -850도에 360도의 배수를 더해 0도 이상 360도 미만의 양의 각 70도, 230도로 맞추는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 21,
    "sourceQid": "P117-Q02",
    "sourceLocation": "P117 #02",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수 > 삼각함수",
    "tags": [
      "일반각",
      "각",
      "사분면"
    ],
    "content": "다음 각은 제몇 사분면의 각인지 말하시오.\n\n(1) $580^\\circ$  (2) $860^\\circ$  (3) $-410^\\circ$  (4) $-680^\\circ$",
    "choices": [],
    "answer": "(1) 제$3$사분면, (2) 제$2$사분면, (3) 제$4$사분면, (4) 제$1$사분면",
    "solution": "- (1) $580^\\circ = 360^\\circ \\times 1 + 220^\\circ$이고 $180^\\circ < 220^\\circ < 270^\\circ$이므로 **제$3$사분면**의 각이다.\n- (2) $860^\\circ = 360^\\circ \\times 2 + 140^\\circ$이고 $90^\\circ < 140^\\circ < 180^\\circ$이므로 **제$2$사분면**의 각이다.\n- (3) $-410^\\circ = 360^\\circ \\times (-2) + 310^\\circ$이고 $270^\\circ < 310^\\circ < 360^\\circ$이므로 **제$4$사분면**의 각이다.\n- (4) $-680^\\circ = 360^\\circ \\times (-2) + 40^\\circ$이고 $0^\\circ < 40^\\circ < 90^\\circ$이므로 **제$1$사분면**의 각이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 각의 동경이 속하는 사분면을 판별하는 기초 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "360도의 배수를 제거한 나머지 각 220도, 140도, 310도, 40도의 범위로 사분면을 판별하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반각 표현을 이용해 주어진 각의 동경이 속하는 사분면을 판별하는 1단계 기초 문항이다.",
    "primaryMethod": "각 각도에서 360도의 정수배를 빼어 220도(제3), 140도(제2), 310도(제4), 40도(제1)를 구해 사분면을 판별한다.",
    "decisiveStep": "주어진 각을 0도 이상 360도 미만의 동경 각으로 바꾼 뒤 90도 단위 구간과 비교해 사분면을 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 22,
    "sourceQid": "P117-Q03",
    "sourceLocation": "P117 #03",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수 > 삼각함수",
    "tags": [
      "호도법",
      "대입",
      "값"
    ],
    "content": "다음에서 육십분법으로 나타낸 각은 호도법으로, 호도법으로 나타낸 각은 육십분법으로 나타내시오.\n\n(1) $510^\\circ$  (2) $\\dfrac{5}{4}\\pi$  (3) $-315^\\circ$  (4) $-\\dfrac{14}{3}\\pi$",
    "choices": [],
    "answer": "(1) $\\dfrac{17}{6}\\pi$, (2) $225^\\circ$, (3) $-\\dfrac{7}{4}\\pi$, (4) $-840^\\circ$",
    "solution": "$1^\\circ = \\dfrac{\\pi}{180}$, $1\\text{ 라디안} = \\dfrac{180^\\circ}{\\pi}$이므로\n- (1) $510^\\circ = 510 \\times \\dfrac{\\pi}{180} = \\dfrac{17}{6}\\pi$\n- (2) $\\dfrac{5}{4}\\pi = \\dfrac{5}{4} \\times 180^\\circ = 225^\\circ$\n- (3) $-315^\\circ = -315 \\times \\dfrac{\\pi}{180} = -\\dfrac{7}{4}\\pi$\n- (4) $-\\dfrac{14}{3}\\pi = -\\dfrac{14}{3} \\times 180^\\circ = -840^\\circ$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "육십분법과 호도법 사이의 각도 단위 변환을 계산하는 기초 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "pi=180도 관계를 이용해 비례 환산하는 계산 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법과 호도법의 기본 환산 공식을 적용하는 1단계 기초 문항이다.",
    "primaryMethod": "180도=pi 관계를 이용해 육십분법 각에는 pi/180을 곱하고 호도법 각의 pi에 180도를 대입해 17pi/6, 225도, -7pi/4, -840도를 구한다.",
    "decisiveStep": "1도 = pi/180과 pi = 180도를 적용해 육십분법과 호도법을 상호 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 23,
    "sourceQid": "P117-Q04",
    "sourceLocation": "P117 #04",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수 > 삼각함수",
    "tags": [
      "호도법",
      "정수",
      "일반각"
    ],
    "content": "다음 각의 동경이 나타내는 일반각을 $2n\\pi + \\theta$ 꼴로 나타내시오. (단, $n$은 정수이고, $0 \\le \\theta < 2\\pi$이다.)\n\n(1) $\\dfrac{11}{4}\\pi$  (2) $-\\dfrac{19}{6}\\pi$",
    "choices": [],
    "answer": "(1) $2n\\pi + \\dfrac{3}{4}\\pi$ (단, $n$은 정수), (2) $2n\\pi + \\dfrac{5}{6}\\pi$ (단, $n$은 정수)",
    "solution": "- (1) $\\dfrac{11}{4}\\pi = 2\\pi \\times 1 + \\dfrac{3}{4}\\pi$이므로 일반각은 $2n\\pi + \\dfrac{3}{4}\\pi$ (단, $n$은 정수)\n- (2) $-\\dfrac{19}{6}\\pi = 2\\pi \\times (-2) + \\dfrac{5}{6}\\pi$이므로 일반각은 $2n\\pi + \\dfrac{5}{6}\\pi$ (단, $n$은 정수)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호도법 각을 2n*pi + theta 꼴의 일반각으로 나타내는 기초 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2pi의 정수배를 분리해 0 <= theta < 2pi 범위의 각을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법으로 주어진 각을 2n*pi+theta 꼴의 일반각으로 표현하는 1단계 기초 문항이다.",
    "primaryMethod": "11pi/4 = 2pi + 3pi/4와 -19pi/6 = -4pi + 5pi/6으로 2pi의 정수배를 분리해 일반각 2n*pi+3pi/4와 2n*pi+5pi/6을 구한다.",
    "decisiveStep": "음의 호도법 각 -19pi/6에 4pi = 24pi/6을 더해 0 <= theta < 2pi 범위의 5pi/6을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 24,
    "sourceQid": "P117-Q05",
    "sourceLocation": "P117 #05",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수 > 삼각함수",
    "tags": [
      "부채꼴",
      "반지름",
      "중심각",
      "대입",
      "호",
      "넓이"
    ],
    "content": "반지름의 길이가 $6$, 중심각의 크기가 $\\dfrac{\\pi}{3}$인 부채꼴의 호의 길이와 넓이를 각각 구하시오.",
    "choices": [],
    "answer": "호의 길이: $2\\pi$, 넓이: $6\\pi$",
    "solution": "부채꼴의 반지름의 길이가 $r = 6$, 중심각의 크기가 $\\theta = \\dfrac{\\pi}{3}$이므로 호의 길이 $l$과 넓이 $S$는 각각\n$$\\begin{aligned}\nl &= r\\theta = 6 \\times \\dfrac{\\pi}{3} = 2\\pi \\\\[4pt]\nS &= \\dfrac{1}{2}rl = \\dfrac{1}{2} \\times 6 \\times 2\\pi = 6\\pi\n\\end{aligned}$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "반지름과 중심각(호도법)이 주어진 부채꼴의 호의 길이와 넓이를 공식에 대입해 구하는 기초 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "l=r*theta=2pi, S=(1/2)rl=6pi에 직접 대입하는 계산 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름과 호도법 중심각이 주어진 부채꼴의 호의 길이와 넓이 공식을 직접 적용하는 1단계 기초 문항이다.",
    "primaryMethod": "호도법 부채꼴 공식 l=r*theta와 S=(1/2)rl에 r=6, theta=pi/3을 대입해 호의 길이 2pi와 넓이 6pi를 구한다.",
    "decisiveStep": "호도법에서 부채꼴의 호의 길이 l=r*theta와 넓이 S=(1/2)rl 공식을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  }
];
