window.examTitle = "백발백중 대수 1학기말기출 삼각함수의그래프 P030-034 유사";
window.examDisplayTitle = "백발백중 대수 1학기말 기출문제집 수능형 기출·변형 P030-034 유사 10문항";
window.examMeta = {
  "stem": "백발백중_대수_1학기말기출_삼각함수의그래프_P030-034_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "22개정 대수 백발백중 1학기말 기출문제집 본문.pdf",
  "sourcePdfFileId": "1yckwOwjLKmIesR3_X6AlQ0zK995J_tDs",
  "pageRange": "P030-034",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 10,
  "generatedAt": "2026-12-03"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P030-Q01",
    "sourceLocation": "P030 #01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "사인함수",
      "최댓값",
      "최솟값",
      "기울기"
    ],
    "content": "닫힌구간 $[0, 2\\pi]$에서 정의된 함수 $f(x) = -2\\sin x$가 $x = a$에서 최댓값을 갖고 $x = b$에서 최솟값을 갖는다. 곡선 $y = f(x)$ 위의 두 점 $(a, f(a))$, $(b, f(b))$를 지나는 직선의 기울기는?",
    "choices": [
      "$\\dfrac{4}{\\pi}$",
      "$\\dfrac{5}{\\pi}$",
      "$\\dfrac{6}{\\pi}$",
      "$\\dfrac{7}{\\pi}$",
      "$\\dfrac{8}{\\pi}$"
    ],
    "answer": "①",
    "solution": "함수 $f(x) = -2\\sin x$의 주기는 $2\\pi$이고, $y = \\sin x$의 그래프를 $x$축에 대하여 대칭이동한 후 실수배한 그래프이다.\n따라서 $0 \\le x \\le 2\\pi$에서 함수 $f(x)$는 $x = \\dfrac{3}{2}\\pi$일 때 최댓값 $2$를 갖고, $x = \\dfrac{\\pi}{2}$일 때 최솟값 $-2$를 갖는다.\n즉, $a = \\dfrac{3}{2}\\pi$, $b = \\dfrac{\\pi}{2}$이므로 두 점 $\\left(\\dfrac{3}{2}\\pi, 2\\right)$, $\\left(\\dfrac{\\pi}{2}, -2\\right)$를 지나는 직선의 기울기는\n$$\\dfrac{-2 - 2}{\\dfrac{\\pi}{2} - \\dfrac{3}{2}\\pi} = \\dfrac{-4}{-\\pi} = \\dfrac{4}{\\pi}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 사인함수 최대·최소점 기울기 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.6
      ],
      "yRange": [
        -2.6,
        2.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-2*sin(x)",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=-2sin x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            1.571,
            -2
          ],
          "to": [
            4.712,
            2
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 1.571,
          "y": -2,
          "style": "filled",
          "label": "(π/2, -2)"
        },
        {
          "x": 4.712,
          "y": 2,
          "style": "filled",
          "label": "(3π/2, 2)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 부호가 붙은 사인함수의 최댓값·최솟값 위치를 정확히 판별해 두 점 사이의 기울기를 구하는 문항이다.",
    "primaryMethod": "f(x)=-2 sin x의 그래프 개형에서 최댓값 점 (3π/2, 2)와 최솟값 점 (π/2, -2)를 찾아 기울기를 계산한다.",
    "decisiveStep": "-sin x이므로 최댓값과 최솟값의 x좌표가 기본 사인함수와 뒤바뀜을 정확히 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-108"
  },
  {
    "id": 2,
    "sourceQid": "P030-Q02",
    "sourceLocation": "P030 #02",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "사인함수",
      "최댓값",
      "최솟값",
      "두 점 사이의 거리"
    ],
    "content": "$0 \\le x \\le 8$에서 정의된 함수 $f(x) = 3\\sin\\dfrac{\\pi}{4}x$가 $x = a$에서 최댓값을 갖고 $x = b$에서 최솟값을 갖는다. 곡선 $y = f(x)$ 위의 두 점 $(a, f(a))$, $(b, f(b))$ 사이의 거리는?",
    "choices": [
      "$2\\sqrt{13}$",
      "$\\sqrt{53}$",
      "$3\\sqrt{6}$",
      "$\\sqrt{55}$",
      "$2\\sqrt{14}$"
    ],
    "answer": "①",
    "solution": "함수 $f(x) = 3\\sin\\dfrac{\\pi}{4}x$의 주기는 $\\dfrac{2\\pi}{\\frac{\\pi}{4}} = 8$이고, 최댓값은 $3$, 최솟값은 $-3$이다.\n$0 \\le x \\le 8$에서 함수 $f(x)$는 $x = 2$일 때 최댓값 $3$을 갖고, $x = 6$일 때 최솟값 $-3$을 가지므로 $a = 2$, $b = 6$이다.\n따라서 두 점 $(2, 3)$, $(6, -3)$ 사이의 거리는\n$$\\sqrt{(6 - 2)^2 + (-3 - 3)^2} = \\sqrt{16 + 36} = \\sqrt{52} = 2\\sqrt{13}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 사인함수 최대·최소점 거리 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        8.5
      ],
      "yRange": [
        -3.8,
        3.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3*sin(pi*x/4)",
          "domain": [
            0,
            8
          ],
          "style": "solid",
          "label": "y=f(x)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            2,
            3
          ],
          "to": [
            6,
            -3
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 3,
          "style": "filled",
          "label": "(2, 3)"
        },
        {
          "x": 6,
          "y": -3,
          "style": "filled",
          "label": "(6, -3)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 8인 사인함수에서 최댓값·최솟값의 좌표를 찾고 두 점 사이의 거리 공식을 적용하는 문항이다.",
    "primaryMethod": "주기 8을 구해 한 주기 내 최댓값 점 (2, 3)과 최솟값 점 (6, -3) 사이의 거리를 계산한다.",
    "decisiveStep": "주기의 1/4 지점인 x=2에서 최댓값 3, 3/4 지점인 x=6에서 최솟값 -3이 됨을 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-108"
  },
  {
    "id": 3,
    "sourceQid": "P031-Q03",
    "sourceLocation": "P031 #03",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "사인함수",
      "대칭성",
      "주기성"
    ],
    "content": "곡선 $y = \\sin\\dfrac{\\pi}{3}x$ ($0 \\le x \\le \\dfrac{15}{2}$)가 직선 $y = k$ ($0 < k < 1$)과 만나는 서로 다른 세 점을 $y$축에서 가까운 순서대로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$라 하자. 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$의 $x$좌표의 합이 $\\dfrac{19}{2}$일 때, 선분 $\\mathrm{AB}$의 길이는?",
    "choices": [
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$의 $x$좌표를 각각 $x_1$, $x_2$, $x_3$이라 하자.\n함수 $y = \\sin\\dfrac{\\pi}{3}x$의 주기는 $\\dfrac{2\\pi}{\\frac{\\pi}{3}} = 6$이므로 $0 \\le x \\le \\dfrac{15}{2}$에서 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $x = \\dfrac{3}{2}$에 대하여 대칭이고, 점 $\\mathrm{C}$는 점 $\\mathrm{A}$를 $x$축 방향으로 한 주기 $6$만큼 평행이동한 점이다.\n따라서 $\\dfrac{x_1 + x_2}{2} = \\dfrac{3}{2}$에서 $x_2 = 3 - x_1$이고, $x_3 = x_1 + 6$이다.\n세 $x$좌표의 합이 $\\dfrac{19}{2}$이므로\n$$x_1 + (3 - x_1) + (x_1 + 6) = \\dfrac{19}{2} \\implies x_1 + 9 = \\dfrac{19}{2} \\quad \\therefore x_1 = \\dfrac{1}{2}$$\n그러므로 $x_2 = 3 - \\dfrac{1}{2} = \\dfrac{5}{2}$이고, $\\overline{\\mathrm{AB}} = x_2 - x_1 = \\dfrac{5}{2} - \\dfrac{1}{2} = 2$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.4,
        8
      ],
      "yRange": [
        -1.4,
        1.4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sin(pi*x/3)",
          "domain": [
            0,
            7.5
          ],
          "style": "solid",
          "label": "y=sin(πx/3)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            0.5
          ],
          "to": [
            7.5,
            0.5
          ],
          "style": "solid",
          "label": "y=k"
        }
      ],
      "points": [
        {
          "x": 0.5,
          "y": 0.5,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2.5,
          "y": 0.5,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 6.5,
          "y": 0.5,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭축 x=3/2와 주기 6으로 x1, x2, x3 관계를 세우는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 k를 구하지 않고 사인 그래프의 대칭축과 주기를 이용해 세 교점 좌표를 x1 하나로 표현하는 수능형 문항이다.",
    "primaryMethod": "x2 = 3 - x1과 x3 = x1 + 6을 세 교점의 합 19/2에 대입해 x1을 먼저 구한다.",
    "decisiveStep": "세 교점 x1, x2, x3을 모두 x1로 나타내어 x1 + 9 = 19/2를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-107"
  },
  {
    "id": 4,
    "sourceQid": "P031-Q04",
    "sourceLocation": "P031 #04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "코사인함수",
      "대칭성",
      "주기성"
    ],
    "content": "곡선 $y = \\cos\\dfrac{\\pi}{2}x$ ($0 \\le x \\le 10$)가 직선 $y = k$ ($0 < k < 1$)과 만나는 서로 다른 다섯 개의 점을 $y$축에서 가까운 순서대로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$, $\\mathrm{E}$라 하자. 다섯 개의 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$, $\\mathrm{E}$의 $x$좌표의 합이 $\\dfrac{97}{4}$일 때, 선분 $\\mathrm{CD}$의 길이는?",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$"
    ],
    "answer": "②",
    "solution": "다섯 개의 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$, $\\mathrm{E}$의 $x$좌표를 각각 $x_1$, $x_2$, $x_3$, $x_4$, $x_5$라 하자.\n함수 $y = \\cos\\dfrac{\\pi}{2}x$의 주기는 $\\dfrac{2\\pi}{\\frac{\\pi}{2}} = 4$이고, 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $x = 2$에 대하여 대칭이므로\n$$x_2 = 4 - x_1$$\n또 주기 $4$에 의하여 $x_3 = x_1 + 4$, $x_4 = x_2 + 4 = 8 - x_1$, $x_5 = x_1 + 8$이다.\n다섯 $x$좌표의 합이 $\\dfrac{97}{4}$이므로\n$$x_1 + (4 - x_1) + (x_1 + 4) + (8 - x_1) + (x_1 + 8) = x_1 + 24 = \\dfrac{97}{4} \\quad \\therefore x_1 = \\dfrac{1}{4}$$\n따라서 $x_3 = \\dfrac{1}{4} + 4 = \\dfrac{17}{4}$, $x_4 = 8 - \\dfrac{1}{4} = \\dfrac{31}{4}$이므로\n$$\\overline{\\mathrm{CD}} = x_4 - x_3 = \\dfrac{31}{4} - \\dfrac{17}{4} = \\dfrac{7}{2}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        10.5
      ],
      "yRange": [
        -1.4,
        1.4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "cos(pi*x/2)",
          "domain": [
            0,
            10
          ],
          "style": "solid",
          "label": "y=cos(πx/2)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            0.924
          ],
          "to": [
            10,
            0.924
          ],
          "style": "solid",
          "label": "y=k"
        }
      ],
      "points": [
        {
          "x": 0.25,
          "y": 0.924,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 3.75,
          "y": 0.924,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 4.25,
          "y": 0.924,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 7.75,
          "y": 0.924,
          "style": "filled",
          "label": "D"
        },
        {
          "x": 8.25,
          "y": 0.924,
          "style": "filled",
          "label": "E"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 4와 대칭축 x=2를 이용해 5개 교점의 x좌표를 x1로 표현해 연립하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개의 교점 좌표를 코사인함수의 대칭축과 주기 4를 이용해 x1에 대한 일차식으로 바꾸어 푸는 문항이다.",
    "primaryMethod": "x2=4-x1, x3=x1+4, x4=8-x1, x5=x1+8을 합산해 x1을 구한 뒤 x4-x3을 계산한다.",
    "decisiveStep": "5개 좌표의 합에서 ±x1이 상쇄되어 x1 + 24 = 97/4가 됨을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-107"
  },
  {
    "id": 5,
    "sourceQid": "P032-Q05",
    "sourceLocation": "P032 #05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "사인함수",
      "삼각형 넓이",
      "미정계수"
    ],
    "content": "두 상수 $a$, $b$에 대하여 함수 $f(x) = a\\sin\\dfrac{\\pi x}{b} + 2$ ($0 \\le x \\le \\dfrac{5}{2}b$)의 그래프와 직선 $y = 6$이 만나는 점을 $x$좌표가 작은 것부터 차례로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$라 하자. $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}} + 4$이고 삼각형 $\\mathrm{AOB}$의 넓이가 $6$일 때, $a^2 + b^2$의 값은? (단, $a > 4$, $b > 0$이고, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$44$",
      "$46$",
      "$48$",
      "$50$",
      "$52$"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{AOB}$의 넓이가 $6$이고 밑변 $\\mathrm{AB}$에 대한 높이가 $6$이므로\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times 6 = 6 \\quad \\therefore \\overline{\\mathrm{AB}} = 2$$\n조건에서 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}} + 4 = 2 + 4 = 6$이다.\n이때 함수 $f(x)$의 주기는 $\\dfrac{2\\pi}{\\frac{\\pi}{b}} = 2b$ ($b > 0$)이고 $\\overline{\\mathrm{AC}}$의 길이가 한 주기와 같으므로\n$$2b = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} = 2 + 6 = 8 \\quad \\therefore b = 4$$\n따라서 $f(x) = a\\sin\\dfrac{\\pi}{4}x + 2$ ($0 \\le x \\le 10$)이며, 주기가 $8$이므로 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $x = 2$에 대하여 대칭이다.\n두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표를 각각 $x_1$, $x_2$라 하면 $x_1 + x_2 = 4$, $x_2 - x_1 = 2$이므로 $x_1 = 1$, $x_2 = 3$이다.\n점 $\\mathrm{A}(1, 6)$이 곡선 $y = f(x)$ 위의 점이므로\n$$f(1) = a\\sin\\dfrac{\\pi}{4} + 2 = 6 \\implies \\dfrac{\\sqrt{2}}{2}a = 4 \\quad \\therefore a = 4\\sqrt{2}$$\n$$\\therefore a^2 + b^2 = (4\\sqrt{2})^2 + 4^2 = 32 + 16 = 48$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        10.8
      ],
      "yRange": [
        -4.5,
        8.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "4*sqrt(2)*sin(pi*x/4) + 2",
          "domain": [
            0,
            10
          ],
          "style": "solid",
          "label": "y=f(x)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            6
          ],
          "to": [
            10,
            6
          ],
          "style": "solid",
          "label": "y=6"
        },
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            1,
            6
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
            3,
            6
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
          "x": 1,
          "y": 6,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 3,
          "y": 6,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 9,
          "y": 6,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 AOB 넓이로 AB=2를 구하고 AC=2b로 b=4, 대칭성으로 A(1,6)을 대입해 a를 구하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 넓이에서 AB의 길이를 먼저 구하고 AC가 한 주기임을 이용해 b와 a를 차례로 결정하는 문항이다.",
    "primaryMethod": "삼각형 AOB 넓이로부터 AB=2, BC=6, 주기 2b=8을 순차적으로 구한 뒤 대칭축 x=2로 점 A(1, 6)을 찾아 대입한다.",
    "decisiveStep": "AC가 함수 f(x)의 한 주기 2b와 같음을 파악해 b=4를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-107"
  },
  {
    "id": 6,
    "sourceQid": "P032-Q06",
    "sourceLocation": "P032 #06",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "코사인함수",
      "직각삼각형",
      "수직 조건"
    ],
    "content": "두 양수 $a$, $b$에 대하여 곡선 $y = a\\cos b\\pi x$ ($0 \\le x \\le \\dfrac{2}{b}$)가 직선 $y = a$와 만나는 서로 다른 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 직선 $y = -a$와 만나는 점을 $\\mathrm{C}$라 하자. $\\angle\\mathrm{ACB} = \\dfrac{\\pi}{2}$인 직각삼각형 $\\mathrm{ACB}$의 넓이가 $64$일 때, $a + b$의 값은?",
    "choices": [
      "$\\dfrac{31}{8}$",
      "$4$",
      "$\\dfrac{33}{8}$",
      "$\\dfrac{17}{4}$",
      "$\\dfrac{35}{8}$"
    ],
    "answer": "③",
    "solution": "함수 $y = a\\cos b\\pi x$의 주기는 $\\dfrac{2\\pi}{b\\pi} = \\dfrac{2}{b}$이므로 $0 \\le x \\le \\dfrac{2}{b}$에서 세 점의 좌표는\n$$\\mathrm{A}(0, a), \\quad \\mathrm{B}\\left(\\dfrac{2}{b}, a\\right), \\quad \\mathrm{C}\\left(\\dfrac{1}{b}, -a\\right)$$\n$\\overline{\\mathrm{AC}} \\perp \\overline{\\mathrm{BC}}$이므로 두 직선 $\\mathrm{AC}$, $\\mathrm{BC}$의 기울기의 곱은 $-1$이다.\n$$\\dfrac{-a - a}{\\dfrac{1}{b} - 0} \\times \\dfrac{-a - a}{\\dfrac{1}{b} - \\dfrac{2}{b}} = (-2ab) \\times (2ab) = -4a^2b^2 = -1$$\n$a > 0$, $b > 0$이므로 $a = \\dfrac{1}{2b}$이다.\n또한 직각삼각형 $\\mathrm{ACB}$의 넓이가 $64$이므로\n$$\\dfrac{1}{2} \\times \\dfrac{2}{b} \\times \\{a - (-a)\\} = \\dfrac{2a}{b} = 64 \\implies a = 32b$$\n따라서 $32b = \\dfrac{1}{2b}$에서 $b^2 = \\dfrac{1}{64}$이므로 $b = \\dfrac{1}{8}$, $a = 4$이고, $a + b = 4 + \\dfrac{1}{8} = \\dfrac{33}{8}$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        17.5
      ],
      "yRange": [
        -5,
        5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "4*cos(pi*x/8)",
          "domain": [
            0,
            16
          ],
          "style": "solid",
          "label": "y=a cos bπx"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            4
          ],
          "to": [
            16,
            4
          ],
          "style": "solid",
          "label": "y=a"
        },
        {
          "type": "segment",
          "from": [
            0,
            -4
          ],
          "to": [
            16,
            -4
          ],
          "style": "solid",
          "label": "y=-a"
        },
        {
          "type": "segment",
          "from": [
            0,
            4
          ],
          "to": [
            8,
            -4
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            16,
            4
          ],
          "to": [
            8,
            -4
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 4,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 16,
          "y": 4,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 8,
          "y": -4,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 점 A, B, C 좌표를 구해 기울기 곱 -1과 삼각형 넓이 64를 연립하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인의 최대·최소점 좌표로 만든 직각이등변삼각형에서 수직 조건과 넓이 식을 연립해 a, b를 구하는 문항이다.",
    "primaryMethod": "A(0,a), B(2/b,a), C(1/b,-a)에 대하여 기울기 곱 -1과 넓이 2a/b=64를 연립한다.",
    "decisiveStep": "4a²b² = 1과 2a/b = 64를 연립해 b = 1/8, a = 4를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-107"
  },
  {
    "id": 7,
    "sourceQid": "P033-Q07",
    "sourceLocation": "P033 #07",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 그래프",
    "tags": [
      "음각 공식",
      "사분면 부호",
      "탄젠트"
    ],
    "content": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$인 $\\theta$에 대하여 $\\sin(-\\theta) = \\dfrac{1}{4}$일 때, $\\tan\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{15}}{3}$",
      "$-\\dfrac{\\sqrt{15}}{5}$",
      "$-\\dfrac{\\sqrt{15}}{10}$",
      "$-\\dfrac{\\sqrt{15}}{15}$",
      "$\\dfrac{\\sqrt{15}}{15}$"
    ],
    "answer": "④",
    "solution": "$\\sin(-\\theta) = \\dfrac{1}{4}$에서 $-\\sin\\theta = \\dfrac{1}{4}$이므로 $\\sin\\theta = -\\dfrac{1}{4}$이다.\n$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$에서 $\\cos\\theta > 0$이므로\n$$\\cos\\theta = \\sqrt{1 - \\sin^2\\theta} = \\sqrt{1 - \\left(-\\dfrac{1}{4}\\right)^2} = \\dfrac{\\sqrt{15}}{4}$$\n$$\\therefore \\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{-\\dfrac{1}{4}}{\\dfrac{\\sqrt{15}}{4}} = -\\dfrac{1}{\\sqrt{15}} = -\\dfrac{\\sqrt{15}}{15}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 음각 변환 및 삼각함수 값 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sin(-θ)=-sinθ로 sinθ를 구하고 제4사분면 부호로 cosθ, tanθ를 계산하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음각 공식 sin(-θ)=-sinθ와 제4사분면에서의 cosθ>0 부호 판별을 적용하는 기본 문항이다.",
    "primaryMethod": "sinθ = -1/4를 구한 뒤 sin²θ + cos²θ = 1과 제4사분면 부호로 cosθ와 tanθ를 계산한다.",
    "decisiveStep": "제4사분면에서 cosθ > 0임을 이용해 tanθ의 부호가 음수임을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 8,
    "sourceQid": "P033-Q08",
    "sourceLocation": "P033 #08",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 그래프",
    "tags": [
      "각의 변환",
      "사분면 부호",
      "삼각함수 관계"
    ],
    "content": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$인 $\\theta$에 대하여 $\\cos(\\pi - \\theta) + \\sin\\left(\\dfrac{3}{2}\\pi - \\theta\\right) = -\\dfrac{2}{3}$일 때, $-\\dfrac{1}{\\tan\\theta}$의 값은?",
    "choices": [
      "$\\dfrac{\\sqrt{2}}{8}$",
      "$\\dfrac{\\sqrt{2}}{6}$",
      "$\\dfrac{\\sqrt{2}}{5}$",
      "$\\dfrac{\\sqrt{2}}{4}$",
      "$\\dfrac{\\sqrt{2}}{2}$"
    ],
    "answer": "④",
    "solution": "$\\cos(\\pi - \\theta) + \\sin\\left(\\dfrac{3}{2}\\pi - \\theta\\right) = -\\cos\\theta - \\cos\\theta = -2\\cos\\theta = -\\dfrac{2}{3}$이므로 $\\cos\\theta = \\dfrac{1}{3}$이다.\n$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$에서 $\\sin\\theta < 0$이므로\n$$\\sin\\theta = -\\sqrt{1 - \\cos^2\\theta} = -\\sqrt{1 - \\left(\\dfrac{1}{3}\\right)^2} = -\\dfrac{2\\sqrt{2}}{3}$$\n$$\\therefore -\\dfrac{1}{\\tan\\theta} = -\\dfrac{\\cos\\theta}{\\sin\\theta} = -\\dfrac{\\dfrac{1}{3}}{-\\dfrac{2\\sqrt{2}}{3}} = \\dfrac{1}{2\\sqrt{2}} = \\dfrac{\\sqrt{2}}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 각 변환 및 역수 탄젠트 계산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환으로 cosθ=1/3을 구한 뒤 제4사분면 sinθ<0 부호로 -cosθ/sinθ를 계산하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항의 각 변환 결과를 합쳐 cosθ를 구하고 제4사분면에서 sinθ의 음수 부호를 적용해 -1/tanθ를 계산하는 문항이다.",
    "primaryMethod": "cos(π-θ)=-cosθ, sin(3π/2-θ)=-cosθ로 정리해 cosθ=1/3을 구하고 -cosθ/sinθ를 계산한다.",
    "decisiveStep": "제4사분면에서 sinθ < 0이므로 -cosθ/sinθ가 양수임을 정확히 처리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 9,
    "sourceQid": "P034-Q09",
    "sourceLocation": "P034 #09",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "삼각부등식",
      "연립조건"
    ],
    "content": "$0 < x \\le 2\\pi$일 때, 방정식 $\\sin^2 x = \\cos^2 x - \\cos x$와 부등식 $\\sin x < \\cos x$를 동시에 만족시키는 모든 $x$의 값의 합은?",
    "choices": [
      "$2\\pi$",
      "$\\dfrac{7}{3}\\pi$",
      "$\\dfrac{8}{3}\\pi$",
      "$3\\pi$",
      "$\\dfrac{10}{3}\\pi$"
    ],
    "answer": "⑤",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$를 방정식에 대입하면\n$$1 - \\cos^2 x = \\cos^2 x - \\cos x \\implies 2\\cos^2 x - \\cos x - 1 = 0$$\n$$(2\\cos x + 1)(\\cos x - 1) = 0 \\quad \\therefore \\cos x = -\\dfrac{1}{2} \\text{ 또는 } \\cos x = 1$$\n$0 < x \\le 2\\pi$에서 방정식의 해는 $x = \\dfrac{2}{3}\\pi$, $\\dfrac{4}{3}\\pi$, $2\\pi$이다.\n한편 $0 < x \\le 2\\pi$에서 부등식 $\\sin x < \\cos x$의 해는 $0 < x < \\dfrac{\\pi}{4}$ 또는 $\\dfrac{5}{4}\\pi < x \\le 2\\pi$이다.\n방정식과 부등식을 동시에 만족시키는 $x$의 값은 $\\dfrac{4}{3}\\pi$, $2\\pi$이므로 모든 $x$의 값의 합은\n$$\\dfrac{4}{3}\\pi + 2\\pi = \\dfrac{10}{3}\\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각방정식과 삼각부등식의 공통해 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.6
      ],
      "yRange": [
        -1.4,
        1.4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sin(x)",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=sin x"
        },
        {
          "expr": "cos(x)",
          "domain": [
            0,
            6.283
          ],
          "style": "dashed",
          "label": "y=cos x"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 4.189,
          "y": -0.5,
          "style": "filled",
          "label": "4π/3"
        },
        {
          "x": 6.283,
          "y": 1,
          "style": "filled",
          "label": "2π"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 삼각방정식을 풀어 구한 세 근 중에서 sin x < cos x를 만족시키는 근만 걸러내는 문항이다.",
    "primaryMethod": "sin²x=1-cos²x로 치환해 방정식의 근을 구한 뒤 각 근에서 sin x < cos x 성립 여부를 판별한다.",
    "decisiveStep": "구간 (0, 2π]에서 x=2π를 포함해 sin x < cos x인 범위와 교집합을 정확히 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 10,
    "sourceQid": "P034-Q10",
    "sourceLocation": "P034 #10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "삼각부등식",
      "각의 변환"
    ],
    "content": "$0 < x \\le 3\\pi$일 때, 방정식 $2\\sin^2 x - \\cos x - 1 = 0$과 부등식 $\\cos x > \\sin\\left(\\dfrac{3}{2}\\pi + x\\right)$를 동시에 만족시키는 모든 $x$의 값의 합은?",
    "choices": [
      "$4\\pi$",
      "$\\dfrac{13}{3}\\pi$",
      "$\\dfrac{14}{3}\\pi$",
      "$5\\pi$",
      "$\\dfrac{16}{3}\\pi$"
    ],
    "answer": "②",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$를 대입하면\n$$2(1 - \\cos^2 x) - \\cos x - 1 = 0 \\implies 2\\cos^2 x + \\cos x - 1 = 0$$\n$$(2\\cos x - 1)(\\cos x + 1) = 0 \\quad \\therefore \\cos x = \\dfrac{1}{2} \\text{ 또는 } \\cos x = -1$$\n한편 부등식 $\\cos x > \\sin\\left(\\dfrac{3}{2}\\pi + x\\right)$에서 $\\sin\\left(\\dfrac{3}{2}\\pi + x\\right) = -\\cos x$이므로\n$$\\cos x > -\\cos x \\implies 2\\cos x > 0 \\quad \\therefore \\cos x > 0$$\n따라서 두 조건을 동시에 만족시키려면 $\\cos x = \\dfrac{1}{2}$이어야 한다.\n$0 < x \\le 3\\pi$에서 $\\cos x = \\dfrac{1}{2}$인 $x$의 값은 $x = \\dfrac{\\pi}{3}$, $\\dfrac{5}{3}\\pi$, $\\dfrac{7}{3}\\pi$이므로 모든 $x$의 값의 합은\n$$\\dfrac{\\pi}{3} + \\dfrac{5}{3}\\pi + \\dfrac{7}{3}\\pi = \\dfrac{13}{3}\\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 (0, 3π] 범위 삼각방정식·부등식 연립 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        9.8
      ],
      "yRange": [
        -1.4,
        1.4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "cos(x)",
          "domain": [
            0,
            9.425
          ],
          "style": "solid",
          "label": "y=cos x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            0.5
          ],
          "to": [
            9.425,
            0.5
          ],
          "style": "solid",
          "label": "y=1/2"
        }
      ],
      "points": [
        {
          "x": 1.047,
          "y": 0.5,
          "style": "filled",
          "label": "π/3"
        },
        {
          "x": 5.236,
          "y": 0.5,
          "style": "filled",
          "label": "5π/3"
        },
        {
          "x": 7.33,
          "y": 0.5,
          "style": "filled",
          "label": "7π/3"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 부등식으로 cos x > 0 조건을 이끌어내어 2차 삼각방정식의 해 중 양수인 경우만 0 < x ≤ 3π에서 찾는 문항이다.",
    "primaryMethod": "sin(3π/2 + x) = -cos x로부터 cos x > 0을 얻고, 방정식의 두 근 중 cos x = 1/2만 선택해 (0, 3π]에서 해를 구한다.",
    "decisiveStep": "구간 (0, 3π]가 1.5주기이므로 cos x = 1/2의 해가 3개 존재함을 놓치지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  }
];
