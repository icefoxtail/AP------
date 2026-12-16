window.examTitle = "백발백중 대수(상) 삼각함수 P147-154 유사 23문항";
window.examDisplayTitle = "백발백중 대수(상) 삼각함수 (P147~154) 1:1 유사문항 23제";
window.examMeta = {
  "stem": "백발백중_대수_삼각함수_P147-154_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P147-154",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 23,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P147-Q17",
    "sourceLocation": "P147 #17",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "그래프교점"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\cos 2x = \\sin 4x$의 서로 다른 실근의 개수는?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "방정식 $\\cos 2x = \\sin 4x$의 실근은 두 함수 $y = \\cos 2x$, $y = \\sin 4x$의 그래프의 교점의 $x$좌표와 같다.\n함수 $y = \\cos 2x$의 주기는 $\\dfrac{2\\pi}{2} = \\pi$, 최댓값은 $1$, 최솟값은 $-1$이고, 함수 $y = \\sin 4x$의 주기는 $\\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$, 최댓값은 $1$, 최솟값은 $-1$이다.\n$0 \\le x < 2\\pi$에서 두 그래프를 그리면 $[0,\\, \\pi)$에서 $4$개, $[\\pi,\\, 2\\pi)$에서 $4$개의 교점이 생긴다.\n따라서 서로 다른 실근의 개수는 $8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식 cos2x=sin4x의 실근의 개수를 두 그래프의 교점으로 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        6.5
      ],
      "yRange": [
        -1.3,
        1.3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "cos(2*x)",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=cos 2x"
        },
        {
          "expr": "sin(4*x)",
          "domain": [
            0,
            6.283
          ],
          "style": "dashed",
          "label": "y=sin 4x"
        }
      ],
      "lines": [],
      "points": []
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기가 각각 π와 π/2인 cos2x와 sin4x 그래프를 [0, 2π)에서 그려 교점 개수를 세는 3단계 문항이다.",
    "primaryMethod": "cos2x(주기 π)와 sin4x(주기 π/2)의 [0, 2π) 그래프 교점을 한 주기당 4개씩 총 8개로 센다.",
    "decisiveStep": "두 함수의 주기 비율 2:1을 이용해 [0, π) 구간 내 교점 4개를 먼저 세고 주기로 2배하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 2,
    "sourceQid": "P147-Q18",
    "sourceLocation": "P147 #18",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "실근조건"
    ],
    "content": "$x$에 대한 방정식 $-3\\cos^2 x + 2\\sin x - a = 0$이 실근을 갖도록 하는 실수 $a$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M + m$의 값은?",
    "choices": [
      "$-2$",
      "$-\\dfrac{5}{3}$",
      "$-1$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{4}{3}$"
    ],
    "answer": "⑤",
    "solution": "$-3\\cos^2 x + 2\\sin x - a = 0$에서 $\\cos^2 x = 1 - \\sin^2 x$이므로\n$$-3(1 - \\sin^2 x) + 2\\sin x - a = 0 \\implies 3\\sin^2 x + 2\\sin x - 3 = a$$\n이 방정식이 실근을 가지려면 함수 $y = 3\\sin^2 x + 2\\sin x - 3$의 그래프와 직선 $y = a$의 교점이 존재해야 한다.\n이때 $\\sin x = t$로 놓으면 $-1 \\le t \\le 1$이고\n$$y = 3t^2 + 2t - 3 = 3\\left(t + \\dfrac{1}{3}\\right)^2 - \\dfrac{10}{3}$$\n$-1 \\le t \\le 1$에서 이 이차함수는 $t = -\\dfrac{1}{3}$일 때 최솟값 $-\\dfrac{10}{3}$, $t = 1$일 때 최댓값 $2$를 갖는다.\n따라서 $-\\dfrac{10}{3} \\le a \\le 2$이므로 $M = 2$, $m = -\\dfrac{10}{3}$이고 $M + m = 2 + \\left(-\\dfrac{10}{3}\\right) = -\\dfrac{4}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식이 실근을 가질 실수 a의 최대·최소 합을 치환 이차함수의 치역으로 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.4,
        1.4
      ],
      "yRange": [
        -4,
        2.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3*t^2 + 2*t - 3",
          "domain": [
            -1,
            1
          ],
          "style": "solid",
          "label": "y=3t^2+2t-3"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": -0.3333,
          "y": -3.3333,
          "style": "filled",
          "label": "(-1/3, -10/3)"
        },
        {
          "x": 1,
          "y": 2,
          "style": "filled",
          "label": "(1, 2)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos^2x=1-sin^2x 대입 후 sinx=t(-1<=t<=1)로 치환해 이차함수의 치역 [-10/3, 2]를 구하는 2단계 문항이다.",
    "primaryMethod": "3t^2+2t-3=a(-1<=t<=1)에서 m=-10/3, M=2를 구해 M+m=-4/3을 얻는다.",
    "decisiveStep": "꼭짓점 t=-1/3이 [-1, 1] 안에 포함되므로 최솟값은 꼭짓점에서, 최댓값은 t=1에서 나옴을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 3,
    "sourceQid": "P147-Q19",
    "sourceLocation": "P147 #19",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각부등식"
    ],
    "content": "부등식 $2\\cos\\left(x - \\dfrac{\\pi}{6}\\right) \\le -\\sqrt{3}$의 해가 $\\alpha \\le x \\le \\beta$일 때, $\\beta - \\alpha$의 값은? (단, $0 < x \\le 2\\pi$)",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\pi$"
    ],
    "answer": "①",
    "solution": "$2\\cos\\left(x - \\dfrac{\\pi}{6}\\right) \\le -\\sqrt{3}$에서 $\\cos\\left(x - \\dfrac{\\pi}{6}\\right) \\le -\\dfrac{\\sqrt{3}}{2}$이다.\n$x - \\dfrac{\\pi}{6} = t$로 놓으면 $0 < x \\le 2\\pi$에서 $-\\dfrac{\\pi}{6} < t \\le \\dfrac{11}{6}\\pi$이고 $\\cos t \\le -\\dfrac{\\sqrt{3}}{2}$이다.\n$-\\dfrac{\\pi}{6} < t \\le \\dfrac{11}{6}\\pi$에서 부등식 $\\cos t \\le -\\dfrac{\\sqrt{3}}{2}$의 해는\n$$\\dfrac{5}{6}\\pi \\le t \\le \\dfrac{7}{6}\\pi \\implies \\dfrac{5}{6}\\pi \\le x - \\dfrac{\\pi}{6} \\le \\dfrac{7}{6}\\pi \\implies \\pi \\le x \\le \\dfrac{4}{3}\\pi$$\n따라서 $\\alpha = \\pi$, $\\beta = \\dfrac{4}{3}\\pi$이므로 $\\beta - \\alpha = \\dfrac{4}{3}\\pi - \\pi = \\dfrac{\\pi}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 일차 코사인부등식의 해 구간의 길이를 치환으로 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.8,
        6.2
      ],
      "yRange": [
        -1.2,
        1.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "cos(t)",
          "domain": [
            -0.524,
            5.76
          ],
          "style": "solid",
          "label": "y=cos t"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -0.866,
          "style": "solid",
          "label": "y=-√3/2"
        }
      ],
      "points": [
        {
          "x": 2.618,
          "y": -0.866,
          "style": "filled",
          "label": "5π/6"
        },
        {
          "x": 3.665,
          "y": -0.866,
          "style": "filled",
          "label": "7π/6"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x-π/6=t로 치환한 구간에서 cost<=-√3/2의 해를 구해 구간 길이 β-α=π/3을 구하는 2단계 문항이다.",
    "primaryMethod": "t∈(-π/6, 11π/6]에서 5π/6<=t<=7π/6을 얻어 π<=x<=4π/3, β-α=π/3을 구한다.",
    "decisiveStep": "치환된 각 t의 범위 (-π/6, 11π/6]에서 y=-√3/2 이하인 구간 [5π/6, 7π/6]을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 4,
    "sourceQid": "P147-Q20",
    "sourceLocation": "P147 #20",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각부등식",
      "탄젠트"
    ],
    "content": "$-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2}$에서 부등식 $\\sqrt{3}\\tan^2 x + 2\\tan x \\le \\sqrt{3}$을 만족시키는 $x$의 값의 범위는 $\\alpha \\le x \\le \\beta$이다. $\\alpha + \\beta$의 값은?",
    "choices": [
      "$-\\dfrac{\\pi}{2}$",
      "$-\\dfrac{\\pi}{3}$",
      "$-\\dfrac{\\pi}{4}$",
      "$-\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{6}$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{3}\\tan^2 x + 2\\tan x \\le \\sqrt{3}$에서\n$$\\sqrt{3}\\tan^2 x + 2\\tan x - \\sqrt{3} \\le 0 \\implies (\\sqrt{3}\\tan x - 1)(\\tan x + \\sqrt{3}) \\le 0$$\n따라서 $-\\sqrt{3} \\le \\tan x \\le \\dfrac{\\sqrt{3}}{3}$이다.\n$-\\dfrac{\\pi}{2} < x < \\dfrac{\\pi}{2}$에서 이 부등식을 만족시키는 $x$의 값의 범위는 $-\\dfrac{\\pi}{3} \\le x \\le \\dfrac{\\pi}{6}$이므로 $\\alpha = -\\dfrac{\\pi}{3}$, $\\beta = \\dfrac{\\pi}{6}$이다.\n그러므로 $\\alpha + \\beta = -\\dfrac{\\pi}{3} + \\dfrac{\\pi}{6} = -\\dfrac{\\pi}{6}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트 이차부등식을 인수분해하여 (-π/2, π/2)에서 해 범위를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.7,
        1.7
      ],
      "yRange": [
        -2.5,
        2.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "tan(x)",
          "domain": [
            -1.35,
            1.35
          ],
          "style": "solid",
          "label": "y=tan x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.5774,
          "style": "solid",
          "label": "y=√3/3"
        },
        {
          "type": "horizontal",
          "y": -1.732,
          "style": "solid",
          "label": "y=-√3"
        }
      ],
      "points": [
        {
          "x": -1.047,
          "y": -1.732,
          "style": "filled",
          "label": "-π/3"
        },
        {
          "x": 0.5236,
          "y": 0.5774,
          "style": "filled",
          "label": "π/6"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 이차부등식을 인수분해해 -√3<=tanx<=√3/3의 해 구간 [-π/3, π/6]을 구하는 2단계 문항이다.",
    "primaryMethod": "(√3tanx-1)(tanx+√3)<=0에서 -π/3<=x<=π/6을 얻어 α+β=-π/6을 구한다.",
    "decisiveStep": "이차부등식을 인수분해해 -√3<=tanx<=√3/3 사잇값 범위를 얻고 주기에 맞는 (-π/2, π/2) 구간에서 해를 읽는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 5,
    "sourceQid": "P147-Q21",
    "sourceLocation": "P147 #21",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "이차방정식판별식",
      "삼각부등식"
    ],
    "content": "$x$에 대한 이차방정식 $2x^2 + 4(\\cos\\theta)x + \\sqrt{2}\\sin\\theta = 0$이 실근을 갖지 않도록 하는 $\\theta$의 값의 범위는 $\\alpha < \\theta < \\beta$이다. $\\beta - \\alpha$의 값은? (단, $0 \\le \\theta < 2\\pi$)",
    "choices": [
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{\\pi}{2}$",
      "$\\pi$"
    ],
    "answer": "④",
    "solution": "이차방정식 $2x^2 + 4(\\cos\\theta)x + \\sqrt{2}\\sin\\theta = 0$이 실근을 갖지 않아야 하므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4} = (2\\cos\\theta)^2 - 2\\sqrt{2}\\sin\\theta < 0$$\n$$4(1 - \\sin^2\\theta) - 2\\sqrt{2}\\sin\\theta < 0 \\implies 4\\sin^2\\theta + 2\\sqrt{2}\\sin\\theta - 4 > 0$$\n$$2\\sin^2\\theta + \\sqrt{2}\\sin\\theta - 2 > 0 \\implies (\\sqrt{2}\\sin\\theta - 1)(\\sqrt{2}\\sin\\theta + 2) > 0$$\n이때 $\\sqrt{2}\\sin\\theta + 2 > 0$이므로 $\\sqrt{2}\\sin\\theta - 1 > 0$, 즉 $\\sin\\theta > \\dfrac{\\sqrt{2}}{2}$이다.\n$0 \\le \\theta < 2\\pi$에서 이 부등식을 만족시키는 $\\theta$의 값의 범위는 $\\dfrac{\\pi}{4} < \\theta < \\dfrac{3}{4}\\pi$이므로 $\\alpha = \\dfrac{\\pi}{4}$, $\\beta = \\dfrac{3}{4}\\pi$이다.\n따라서 $\\beta - \\alpha = \\dfrac{3}{4}\\pi - \\dfrac{\\pi}{4} = \\dfrac{\\pi}{2}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식 D/4<0 조건을 삼각부등식으로 풀어 θ의 범위를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        6.5
      ],
      "yRange": [
        -1.2,
        1.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "θ",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sin(t)",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=sin θ"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.7071,
          "style": "solid",
          "label": "y=√2/2"
        }
      ],
      "points": [
        {
          "x": 0.7854,
          "y": 0.7071,
          "style": "filled",
          "label": "π/4"
        },
        {
          "x": 2.3562,
          "y": 0.7071,
          "style": "filled",
          "label": "3π/4"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 D/4<0을 sinθ의 이차부등식으로 정리해 sinθ>√2/2의 해 구간 (π/4, 3π/4)를 구하는 3단계 문항이다.",
    "primaryMethod": "2sin^2θ+√2sinθ-2>0에서 sinθ>√2/2를 얻어 π/4<θ<3π/4, β-α=π/2를 구한다.",
    "decisiveStep": "√2sinθ+2>0이 항상 성립함을 이용해 일차 삼각부등식 sinθ>√2/2로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 6,
    "sourceQid": "P148-Q1-1",
    "sourceLocation": "P148 #1-1",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "규칙성"
    ],
    "content": "중심이 점 $\\mathrm{O}$인 원을 $8$등분하는 $8$개의 점을 차례로 $\\mathrm{P}_1$, $\\mathrm{P}_2$, $\\mathrm{P}_3$, $\\dots$, $\\mathrm{P}_8$이라 하고 $\\angle\\mathrm{P}_2\\mathrm{OP}_1 = \\theta$라 하자. $\\sin\\theta + \\sin 2\\theta + \\sin 3\\theta + \\cdots + \\sin 7\\theta = a$, $\\cos\\theta + \\cos 2\\theta + \\cos 3\\theta + \\cdots + \\cos 7\\theta = b$라 할 때, $a + b$의 값을 구하시오.",
    "choices": [],
    "answer": "$-1$",
    "solution": "$8\\theta = 2\\pi$이므로 $\\sin 7\\theta = \\sin(8\\theta - \\theta) = \\sin(2\\pi - \\theta) = -\\sin\\theta$이고, 같은 방법으로 $\\sin 6\\theta = -\\sin 2\\theta$, $\\sin 5\\theta = -\\sin 3\\theta$, $\\sin 4\\theta = \\sin\\pi = 0$이다.\n따라서\n$$a = \\sin\\theta + \\sin 2\\theta + \\sin 3\\theta + \\sin 4\\theta + (-\\sin 3\\theta) + (-\\sin 2\\theta) + (-\\sin\\theta) = 0$$\n또, $4\\theta = \\pi$이므로 $\\cos 7\\theta = \\cos(4\\theta + 3\\theta) = \\cos(\\pi + 3\\theta) = -\\cos 3\\theta$이고, 같은 방법으로 $\\cos 6\\theta = -\\cos 2\\theta$, $\\cos 5\\theta = -\\cos\\theta$, $\\cos 4\\theta = \\cos\\pi = -1$이다.\n따라서\n$$b = \\cos\\theta + \\cos 2\\theta + \\cos 3\\theta + \\cos 4\\theta + (-\\cos 3\\theta) + (-\\cos 2\\theta) + (-\\cos\\theta) = \\cos 4\\theta = -1$$\n그러므로 $a + b = 0 + (-1) = -1$이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P1",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "5"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P2",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "7",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "7",
                  "denominator": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P3",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P4",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "-7",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "7",
                  "denominator": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P5",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "-5"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P6",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "-7",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "-7",
                  "denominator": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P7",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "-5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P8",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "7",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "-7",
                  "denominator": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "O",
        "P1",
        "P2",
        "P3",
        "P4",
        "P5",
        "P6",
        "P7",
        "P8"
      ],
      "displaySegments": [
        {
          "id": "OP1",
          "refs": [
            "O",
            "P1"
          ]
        },
        {
          "id": "OP2",
          "refs": [
            "O",
            "P2"
          ]
        }
      ],
      "planeMarks": {
        "circles": [
          {
            "id": "c1",
            "center": "O",
            "through": "P1"
          }
        ],
        "angles": [
          {
            "id": "ang1",
            "vertex": "O",
            "from": "P1",
            "to": "P2",
            "label": "θ"
          }
        ]
      },
      "caption": "원을 8등분하는 점 P_1~P_8과 중심각 θ"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "8θ=2π, 4θ=π 관계로 대칭항들이 소거되고 cos4θ=-1만 남는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 8등분 각 θ=2π/8에서 sin과 cos의 대칭 소거 후 마지막 항이 빠져 b=cosπ=-1이 남는 3단계 서답형 문항이다.",
    "primaryMethod": "8θ=2π, 4θ=π로 대칭항을 소거해 a=sin4θ=0, b=cos4θ=-1을 구하고 a+b=-1을 얻는다.",
    "decisiveStep": "7항까지만 더해지므로 sin4θ=0, cos4θ=-1이 쌍을 이루지 않고 남음을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 7,
    "sourceQid": "P148-Q1-2",
    "sourceLocation": "P148 #1-2",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "삼각비"
    ],
    "content": "중심이 점 $\\mathrm{O}$이고 반지름의 길이가 $2$인 사분원 $\\mathrm{POQ}$의 호 $\\mathrm{PQ}$를 $11$등분하는 $10$개의 점을 차례로 $\\mathrm{P}_1$, $\\mathrm{P}_2$, $\\mathrm{P}_3$, $\\dots$, $\\mathrm{P}_{10}$이라 하고 이 $10$개의 점에서 선분 $\\mathrm{OP}$에 내린 수선의 발을 각각 $\\mathrm{Q}_1$, $\\mathrm{Q}_2$, $\\mathrm{Q}_3$, $\\dots$, $\\mathrm{Q}_{10}$이라 할 때, $\\overline{\\mathrm{OQ}_1}^2 + \\overline{\\mathrm{OQ}_2}^2 + \\overline{\\mathrm{OQ}_3}^2 + \\cdots + \\overline{\\mathrm{OQ}_{10}}^2$의 값을 구하시오.",
    "choices": [],
    "answer": "$20$",
    "solution": "$\\angle\\mathrm{P}_1\\mathrm{OP} = \\angle\\mathrm{P}_2\\mathrm{OP}_1 = \\cdots = \\angle\\mathrm{QOP}_{10} = \\dfrac{\\pi}{22}$이므로 $\\theta = \\dfrac{\\pi}{22}$라 하면 $11\\theta = \\dfrac{\\pi}{2}$이다.\n$\\overline{\\mathrm{OP}_1} = \\overline{\\mathrm{OP}_2} = \\cdots = \\overline{\\mathrm{OP}_{10}} = 2$이므로\n$$\\overline{\\mathrm{OQ}_k} = 2\\cos k\\theta \\quad (k = 1,\\, 2,\\, \\dots,\\, 10)$$\n이때 $11\\theta = \\dfrac{\\pi}{2}$이므로 $\\cos\\left(\\dfrac{\\pi}{2} - \\alpha\\right) = \\sin\\alpha$에 의하여\n$$\\cos 10\\theta = \\sin\\theta,\\quad \\cos 9\\theta = \\sin 2\\theta,\\quad \\dots,\\quad \\cos 6\\theta = \\sin 5\\theta$$\n따라서 구하는 값은\n$$\\begin{aligned}\n\\overline{\\mathrm{OQ}_1}^2 + \\overline{\\mathrm{OQ}_2}^2 + \\cdots + \\overline{\\mathrm{OQ}_{10}}^2\n&= 4(\\cos^2\\theta + \\cos^2 2\\theta + \\cdots + \\cos^2 10\\theta) \\\\\n&= 4\\left\\{(\\cos^2\\theta + \\sin^2\\theta) + (\\cos^2 2\\theta + \\sin^2 2\\theta) + \\cdots + (\\cos^2 5\\theta + \\sin^2 5\\theta)\\right\\} \\\\\n&= 4(1 + 1 + 1 + 1 + 1) = 20\n\\end{aligned}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "11등분 반복 호 위의 10개 점과 생략 기호(...)가 포함된 다수 수선 도형으로 엔진 미지원임."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "OQ_k=2cos(kθ)와 11θ=π/2 여각 공식으로 5쌍의 제곱합을 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원 11등분 점의 정사영 길이 OQ_k=2cos(kπ/22)를 여각 공식으로 5쌍 묶어 20을 구하는 3단계 서답형 문항이다.",
    "primaryMethod": "OQ_k=2cos(kθ)(11θ=π/2)에서 cos(11-k)θ=sin(kθ)를 적용해 4×5=20을 구한다.",
    "decisiveStep": "반지름 2인 사분원의 11등분 각 θ=π/22에서 11θ=π/2임을 이용해 10개 항을 5쌍의 1로 묶는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 8,
    "sourceQid": "P149-Q2-1",
    "sourceLocation": "P149 #2-1",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "그래프교점"
    ],
    "content": "$0 \\le x < \\pi$일 때, 방정식 $\\sin 2x - \\cos 4x = 0$의 서로 다른 실근의 개수는?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$\\sin 2x - \\cos 4x = 0$에서 $\\sin 2x = \\cos 4x$이다.\n$0 \\le x < \\pi$에서 방정식 $\\sin 2x = \\cos 4x$의 실근은 두 함수 $y = \\sin 2x$, $y = \\cos 4x$의 그래프의 교점의 $x$좌표와 같다.\n함수 $y = \\sin 2x$의 주기는 $\\dfrac{2\\pi}{2} = \\pi$이고, 함수 $y = \\cos 4x$의 주기는 $\\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$이다.\n또한 $\\sin 2x = \\cos\\left(\\dfrac{\\pi}{2} - 2x\\right) = \\cos 4x$에서\n$$4x = \\dfrac{\\pi}{2} - 2x + 2n\\pi \\quad \\text{또는} \\quad 4x = -\\left(\\dfrac{\\pi}{2} - 2x\\right) + 2n\\pi \\quad (n\\text{은 정수})$$\n$0 \\le x < \\pi$에서 이를 만족시키는 근은 $x = \\dfrac{\\pi}{12},\\, \\dfrac{5}{12}\\pi,\\, \\dfrac{3}{4}\\pi$의 $3$개이다.\n따라서 서로 다른 실근의 개수는 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식 sin2x=cos4x의 실근의 개수를 두 그래프의 교점 개수로 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        3.3
      ],
      "yRange": [
        -1.3,
        1.3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sin(2*x)",
          "domain": [
            0,
            3.1416
          ],
          "style": "solid",
          "label": "y=sin 2x"
        },
        {
          "expr": "cos(4*x)",
          "domain": [
            0,
            3.1416
          ],
          "style": "dashed",
          "label": "y=cos 4x"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 0.2618,
          "y": 0.5,
          "style": "filled",
          "label": "π/12"
        },
        {
          "x": 1.309,
          "y": 0.5,
          "style": "filled",
          "label": "5π/12"
        },
        {
          "x": 2.356,
          "y": -1,
          "style": "filled",
          "label": "3π/4"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=sin2x와 y=cos4x가 x=3π/4에서 접함을 확인해 [0, π)에서 서로 다른 교점 3개를 구하는 3단계 문항이다.",
    "primaryMethod": "sin2x=cos(π/2-2x)=cos4x의 해가 [0, π)에서 π/12, 5π/12, 3π/4의 3개임을 구한다.",
    "decisiveStep": "두 곡선이 x=3π/4에서 모두 최솟값 -1을 가져 접하므로 교점이 4개가 아니라 3개임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 9,
    "sourceQid": "P149-Q2-2",
    "sourceLocation": "P149 #2-2",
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
      "그래프교점"
    ],
    "content": "$-3\\pi \\le x \\le 3\\pi$일 때, 방정식 $x\\sin x = 1$의 서로 다른 실근의 개수는?",
    "choices": [
      "$6$",
      "$8$",
      "$4$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$x = 0$일 때 $0 = 1$이므로 $x = 0$은 근이 아니다.\n$x \\ne 0$일 때 $x\\sin x = 1$에서 $\\sin x = \\dfrac{1}{x}$이므로, 이 방정식의 실근은 두 함수 $y = \\sin x$, $y = \\dfrac{1}{x}$의 그래프의 교점의 $x$좌표와 같다.\n$0 < x \\le 3\\pi$에서 $x = \\dfrac{\\pi}{2}$일 때 $\\sin\\dfrac{\\pi}{2} = 1 > \\dfrac{2}{\\pi}$, $x = \\dfrac{5}{2}\\pi$일 때 $\\sin\\dfrac{5}{2}\\pi = 1 > \\dfrac{2}{5\\pi}$이므로 구간 $(0,\\, \\pi)$에서 $2$개, $(2\\pi,\\, 3\\pi)$에서 $2$개의 교점이 생긴다.\n두 그래프 모두 원점에 대하여 대칭이므로 $-3\\pi \\le x < 0$에서도 $4$개의 교점이 생긴다.\n따라서 서로 다른 실근의 개수는 $4 + 4 = 8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "방정식 xsinx=1의 실근의 개수를 y=sinx와 y=1/x의 교점 개수로 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -9.8,
        9.8
      ],
      "yRange": [
        -1.5,
        1.5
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
            -9.425,
            9.425
          ],
          "style": "solid",
          "label": "y=sin x"
        },
        {
          "expr": "1/x",
          "domain": [
            0.65,
            9.425
          ],
          "style": "dashed",
          "label": "y=1/x"
        },
        {
          "expr": "1/x",
          "domain": [
            -9.425,
            -0.65
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "lines": [],
      "points": []
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x!=0에서 sinx=1/x로 변형해 [-3π, 3π]에서 두 곡선의 교점 개수를 원점 대칭으로 세는 3단계 문항이다.",
    "primaryMethod": "x>0에서 (0, π) 2개, (2π, 3π) 2개로 총 4개, 대칭성으로 x<0에서 4개를 합쳐 8개를 구한다.",
    "decisiveStep": "x=π/2에서 1 > 2/π임을 확인해 (0, π) 구간에서도 sinx와 1/x가 2번 교차함을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 10,
    "sourceQid": "P150-Q1",
    "sourceLocation": "P150 #1",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "서답형",
    "layoutTag": "short",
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
      "삼각함수그래프",
      "미정계수"
    ],
    "content": "함수 $y = a\\sin bx + c$의 그래프가 다음 조건을 만족한다. 최솟값은 $-3$이고 최댓값 $5$를 갖는 연속한 두 $x$의 값은 $\\pi/6$, $5\\pi/6$이다. 이때 상수 $a$, $b$, $c$에 대하여 $abc$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $a > 0$, $b > 0$)",
    "choices": [],
    "answer": "$12$",
    "solution": "그래프에서 함수 $y = a\\sin bx + c$의 최댓값이 $5$, 최솟값이 $-3$이므로\n$$|a| + c = 5, \\qquad -|a| + c = -3$$\n두 식을 연립하여 풀면 $|a| = 4$, $c = 1$이고 $a > 0$이므로 $a = 4$이다.\n또, 주기가 $\\dfrac{5}{6}\\pi - \\dfrac{\\pi}{6} = \\dfrac{2}{3}\\pi$이므로\n$$\\dfrac{2\\pi}{|b|} = \\dfrac{2}{3}\\pi \\implies b = 3 \\quad (\\because b > 0)$$\n따라서 $abc = 4 \\times 3 \\times 1 = 12$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        3
      ],
      "yRange": [
        -3.6,
        5.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "4*sin(3*x) + 1",
          "domain": [
            -0.2,
            2.8
          ],
          "style": "solid",
          "label": "y=a*sin(bx)+c"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 0.5236,
          "y": 5,
          "style": "filled",
          "label": "(π/6, 5)"
        },
        {
          "x": 2.618,
          "y": 5,
          "style": "filled",
          "label": "(5π/6, 5)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 최댓값 5, 최솟값 -3, 주기 2π/3을 읽어 a, b, c를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인 그래프의 최댓값 5, 최솟값 -3, 주기 2π/3으로부터 a, b, c를 구해 abc=12를 서술하는 1단계 서답형 문항이다.",
    "primaryMethod": "|a|+c=5, -|a|+c=-3에서 a=4, c=1을 구하고 2π/b=2π/3에서 b=3, abc=12를 구한다.",
    "decisiveStep": "두 극댓점의 x좌표 π/6과 5π/6의 차로부터 주기 2π/3을 구해 b=3을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 11,
    "sourceQid": "P150-Q2",
    "sourceLocation": "P150 #2",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "서답형",
    "layoutTag": "short",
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
      "삼각함수그래프",
      "미정계수"
    ],
    "content": "함수 $y = a\\sin\\{b(x - c)\\} + d$의 그래프가 다음 조건을 만족한다. 최댓값은 $3$이고 최솟값 $-5$를 갖는 연속한 두 $x$의 값은 $1/2$, $7/2$이다. 이때 상수 $a$, $b$, $c$, $d$에 대하여 $\\dfrac{3abcd}{\\pi}$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $a > 0$, $b > 0$, $0 < c < 2$)",
    "choices": [],
    "answer": "$-10$",
    "solution": "그래프에서 함수 $y = a\\sin\\{b(x - c)\\} + d$의 최댓값이 $3$, 최솟값이 $-5$이므로\n$$|a| + d = 3, \\qquad -|a| + d = -5$$\n두 식을 연립하여 풀면 $|a| = 4$, $d = -1$이고 $a > 0$이므로 $a = 4$이다.\n또, 주기가 $\\dfrac{7}{2} - \\dfrac{1}{2} = 3$이므로\n$$\\dfrac{2\\pi}{|b|} = 3 \\implies b = \\dfrac{2}{3}\\pi \\quad (\\because b > 0)$$\n함수 $y = 4\\sin\\left\\{\\dfrac{2}{3}\\pi(x - c)\\right\\} - 1$의 그래프가 점 $\\left(\\dfrac{1}{2},\\, -5\\right)$를 지나므로\n$$-5 = 4\\sin\\left\\{\\dfrac{2}{3}\\pi\\left(\\dfrac{1}{2} - c\\right)\\right\\} - 1 \\implies \\sin\\left\\{\\dfrac{2}{3}\\pi\\left(\\dfrac{1}{2} - c\\right)\\right\\} = -1$$\n$0 < c < 2$에서 $-\\dfrac{3}{2} < \\dfrac{1}{2} - c < \\dfrac{1}{2}$, 즉 $-\\pi < \\dfrac{2}{3}\\pi\\left(\\dfrac{1}{2} - c\\right) < \\dfrac{\\pi}{3}$이므로\n$$\\dfrac{2}{3}\\pi\\left(\\dfrac{1}{2} - c\\right) = -\\dfrac{\\pi}{2} \\implies \\dfrac{1}{2} - c = -\\dfrac{3}{4} \\implies c = \\dfrac{5}{4}$$\n따라서 $\\dfrac{3abcd}{\\pi} = \\dfrac{3 \\times 4 \\times \\dfrac{2}{3}\\pi \\times \\dfrac{5}{4} \\times (-1)}{\\pi} = -10$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        4.2
      ],
      "yRange": [
        -5.6,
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
          "expr": "4*sin(2*pi/3*(x - 1.25)) - 1",
          "domain": [
            -0.4,
            4
          ],
          "style": "solid",
          "label": "y=a*sin{b(x-c)}+d"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 0.5,
          "y": -5,
          "style": "filled",
          "label": "(1/2, -5)"
        },
        {
          "x": 3.5,
          "y": -5,
          "style": "filled",
          "label": "(7/2, -5)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 최대 3, 최소 -5, 주기 3, 정점 (1/2, -5)를 읽어 계수를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최대·최소·주기로 a=4, d=-1, b=2π/3을 구하고 최솟점 (1/2, -5)와 0<c<2 조건으로 c=5/4를 구하는 2단계 서답형 문항이다.",
    "primaryMethod": "a=4, d=-1, b=2π/3을 구한 뒤 (1/2, -5) 대입으로 c=5/4, 3abcd/π=-10을 구한다.",
    "decisiveStep": "0<c<2 범위에서 (2π/3)(1/2-c)의 구간 (-π, π/3)을 구해 사인값이 -1이 되는 -π/2를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 12,
    "sourceQid": "P151-Q3",
    "sourceLocation": "P151 #3",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "서답형",
    "layoutTag": "short",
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
      "실근조건"
    ],
    "content": "방정식 $2\\sin^2 x + \\cos x + a = 0$이 실근을 갖도록 하는 실수 $a$의 값의 범위가 $m \\le a \\le n$일 때, $8mn$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$-17$",
    "solution": "$2\\sin^2 x + \\cos x + a = 0$에서 $\\sin^2 x = 1 - \\cos^2 x$이므로\n$$2(1 - \\cos^2 x) + \\cos x + a = 0 \\implies 2\\cos^2 x - \\cos x - 2 = a$$\n이 방정식이 실근을 가지려면 함수 $y = 2\\cos^2 x - \\cos x - 2$의 그래프와 직선 $y = a$의 교점이 존재해야 한다.\n이때 $\\cos x = t$로 놓으면 $-1 \\le t \\le 1$이고\n$$y = 2t^2 - t - 2 = 2\\left(t - \\dfrac{1}{4}\\right)^2 - \\dfrac{17}{8}$$\n$-1 \\le t \\le 1$에서 이 이차함수는 $t = \\dfrac{1}{4}$일 때 최솟값 $-\\dfrac{17}{8}$, $t = -1$일 때 최댓값 $1$을 갖는다.\n따라서 직선 $y = a$와 교점이 존재하도록 하는 $a$의 값의 범위는 $-\\dfrac{17}{8} \\le a \\le 1$이므로 $m = -\\dfrac{17}{8}$, $n = 1$이다.\n그러므로 $8mn = 8 \\times \\left(-\\dfrac{17}{8}\\right) \\times 1 = -17$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식이 실근을 가질 a의 범위를 치환된 이차함수의 최댓값과 최솟값으로 구하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.4,
        1.4
      ],
      "yRange": [
        -2.6,
        1.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2*t^2 - t - 2",
          "domain": [
            -1,
            1
          ],
          "style": "solid",
          "label": "y=2t^2-t-2"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 0.25,
          "y": -2.125,
          "style": "filled",
          "label": "(1/4, -17/8)"
        },
        {
          "x": -1,
          "y": 1,
          "style": "filled",
          "label": "(-1, 1)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cosx=t(-1<=t<=1) 치환 후 이차함수 2(t-1/4)^2-17/8의 치역으로 a의 범위를 구하는 2단계 서답형 문항이다.",
    "primaryMethod": "2t^2-t-2=a(-1<=t<=1)에서 m=-17/8, n=1을 구해 8mn=-17을 얻는다.",
    "decisiveStep": "축 t=1/4이 [-1, 1] 안에 있으므로 최솟값은 꼭짓점에서, 최댓값은 더 먼 끝점 t=-1에서 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 13,
    "sourceQid": "P151-Q4",
    "sourceLocation": "P151 #4",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "서답형",
    "layoutTag": "short",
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
      "각변환",
      "삼각방정식"
    ],
    "content": "$0 \\le x \\le \\pi$일 때, 방정식 $\\cos^2\\left(\\dfrac{\\pi}{2} + x\\right) - 2\\cos(\\pi + x) + k = 0$이 실근을 갖도록 하는 정수 $k$의 개수를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "$\\cos\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin x$, $\\cos(\\pi + x) = -\\cos x$이므로 주어진 방정식은\n$$\\sin^2 x + 2\\cos x + k = 0 \\implies (1 - \\cos^2 x) + 2\\cos x + k = 0 \\implies \\cos^2 x - 2\\cos x - 1 = k$$\n이 방정식이 실근을 가지려면 함수 $y = \\cos^2 x - 2\\cos x - 1$의 그래프와 직선 $y = k$의 교점이 존재해야 한다.\n이때 $\\cos x = t$로 놓으면 $0 \\le x \\le \\pi$에서 $-1 \\le t \\le 1$이고\n$$y = t^2 - 2t - 1 = (t - 1)^2 - 2$$\n$-1 \\le t \\le 1$에서 이 이차함수는 $t = 1$일 때 최솟값 $-2$, $t = -1$일 때 최댓값 $2$를 갖는다.\n따라서 $k$의 값의 범위는 $-2 \\le k \\le 2$이므로 정수 $k$는 $-2,\\, -1,\\, 0,\\, 1,\\, 2$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환과 치환으로 제한된 구간에서의 실근 존재 조건을 구하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.4,
        1.4
      ],
      "yRange": [
        -2.6,
        2.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "t^2 - 2*t - 1",
          "domain": [
            -1,
            1
          ],
          "style": "solid",
          "label": "y=t^2-2t-1"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 1,
          "y": -2,
          "style": "filled",
          "label": "(1, -2)"
        },
        {
          "x": -1,
          "y": 2,
          "style": "filled",
          "label": "(-1, 2)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 후 cosx=t(-1<=t<=1)로 치환한 이차함수의 치역 [-2, 2] 내 정수 개수를 세는 2단계 서답형 문항이다.",
    "primaryMethod": "t^2-2t-1=k(-1<=t<=1)에서 -2<=k<=2를 구해 정수 k의 개수 5를 얻는다.",
    "decisiveStep": "cos(π/2+x)=-sinx, cos(π+x)=-cosx 변환 후 0<=x<=π에서 cosx의 치역이 [-1, 1] 전체임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 14,
    "sourceQid": "P152-Q5",
    "sourceLocation": "P152 #5",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수최대최소",
      "미정계수"
    ],
    "content": "함수 $y = -a\\sin^2 x + a\\cos x + b$의 최댓값이 $7$, 최솟값이 $-2$일 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $a > 0$)",
    "choices": [],
    "answer": "$12$",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$이므로\n$$y = -a(1 - \\cos^2 x) + a\\cos x + b = a\\cos^2 x + a\\cos x - a + b$$\n이때 $\\cos x = t$로 놓으면 $-1 \\le t \\le 1$이고\n$$y = at^2 + at - a + b = a\\left(t + \\dfrac{1}{2}\\right)^2 - \\dfrac{5}{4}a + b$$\n$a > 0$이고 $-1 \\le t \\le 1$이므로 이 이차함수는\n$t = 1$일 때 최댓값 $a + b$, $t = -\\dfrac{1}{2}$일 때 최솟값 $-\\dfrac{5}{4}a + b$를 갖는다.\n최댓값이 $7$, 최솟값이 $-2$이므로\n$$a + b = 7, \\qquad -\\dfrac{5}{4}a + b = -2$$\n두 식을 연립하여 풀면 $\\dfrac{9}{4}a = 9 \\implies a = 4$, $b = 3$이다.\n따라서 $ab = 4 \\times 3 = 12$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "cosx=t 치환 후 미정계수 a, b를 최댓값·최솟값 연립방정식으로 구하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=a(t+1/2)^2-5a/4+b(-1<=t<=1)에서 a+b=7, -5a/4+b=-2를 연립하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cosx=t(-1<=t<=1)로 치환한 이차함수의 최댓값·최솟값 식으로 a, b를 연립해 구하는 2단계 서답형 문항이다.",
    "primaryMethod": "a>0이므로 t=1에서 a+b=7, t=-1/2에서 -5a/4+b=-2를 연립해 a=4, b=3, ab=12를 구한다.",
    "decisiveStep": "미정계수 a>0 조건을 이용해 아래로 볼록한 이차함수의 최대·최소 지점을 각각 t=1과 t=-1/2로 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 15,
    "sourceQid": "P152-Q6",
    "sourceLocation": "P152 #6",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "각변환",
      "삼각함수최대최소"
    ],
    "content": "함수 $y = \\sin^2\\left(x - \\dfrac{3}{4}\\pi\\right) - \\sin\\left(x - \\dfrac{\\pi}{4}\\right) + k$의 최댓값이 $4$, 최솟값이 $m$일 때, $4(k + m)$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $k$는 상수이다.)",
    "choices": [],
    "answer": "$18$",
    "solution": "$x - \\dfrac{3}{4}\\pi = \\theta$로 놓으면 $x = \\theta + \\dfrac{3}{4}\\pi$이므로\n$$x - \\dfrac{\\pi}{4} = \\left(\\theta + \\dfrac{3}{4}\\pi\\right) - \\dfrac{\\pi}{4} = \\theta + \\dfrac{\\pi}{2}$$\n따라서 주어진 함수는\n$$\\begin{aligned}\ny &= \\sin^2\\theta - \\sin\\left(\\theta + \\dfrac{\\pi}{2}\\right) + k \\\\\n&= \\sin^2\\theta - \\cos\\theta + k \\\\\n&= (1 - \\cos^2\\theta) - \\cos\\theta + k = -\\cos^2\\theta - \\cos\\theta + k + 1\n\\end{aligned}$$\n이때 $\\cos\\theta = t$로 놓으면 $-1 \\le t \\le 1$이고\n$$y = -t^2 - t + k + 1 = -\\left(t + \\dfrac{1}{2}\\right)^2 + k + \\dfrac{5}{4}$$\n$-1 \\le t \\le 1$에서 이 이차함수는 $t = -\\dfrac{1}{2}$일 때 최댓값 $k + \\dfrac{5}{4}$, $t = 1$일 때 최솟값 $k - 1$을 갖는다.\n최댓값이 $4$이므로 $k + \\dfrac{5}{4} = 4 \\implies k = \\dfrac{11}{4}$이고, 최솟값은 $m = \\dfrac{11}{4} - 1 = \\dfrac{7}{4}$이다.\n그러므로 $4(k + m) = 4\\left(\\dfrac{11}{4} + \\dfrac{7}{4}\\right) = 18$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 각의 차가 π/2임을 이용해 θ 치환과 각 변환 후 이차함수 최대·최소를 구하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x-3π/4=θ 치환으로 sin(θ+π/2)=cosθ를 얻어 cosθ=t 이차함수로 정리하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x-3π/4=θ로 치환해 두 각의 차 π/2를 활용하고 cosθ=t 이차함수로 k와 m을 구하는 3단계 서답형 문항이다.",
    "primaryMethod": "x-3π/4=θ에서 sin(θ+π/2)=cosθ를 얻어 y=-(t+1/2)^2+k+5/4로부터 k=11/4, m=7/4, 4(k+m)=18을 구한다.",
    "decisiveStep": "두 각 x-3π/4와 x-π/4의 차가 π/2임을 포착해 한 각을 θ로 치환하고 각 변환을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 16,
    "sourceQid": "P153-Q7",
    "sourceLocation": "P153 #7",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "서답형",
    "layoutTag": "short",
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
      "삼각부등식",
      "실생활"
    ],
    "content": "조류 발전은 빠른 유속을 이용하여 전기를 생산하는 방식이다. 어떤 조류 발전기가 설치된 곳의 시각이 $x$시일 때, 유속을 $f(x)\\,\\mathrm{m/s}$라 하면\\n$$f(x) = 10\\sin\\dfrac{\\pi}{24}x \\quad (0 \\le x < 24)$$\\n이다. 이 조류 발전기를 이용한 조류 발전은 유속이 $5\\sqrt{2}\\,\\mathrm{m/s}$ 이상일 때에만 가능하다고 할 때, 하루에 조류 발전이 가능한 시간은 총 $N$시간이다. $N$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "유속이 $5\\sqrt{2}\\,\\mathrm{m/s}$ 이상일 때에만 조류 발전이 가능하므로\n$$f(x) \\ge 5\\sqrt{2} \\implies 10\\sin\\dfrac{\\pi}{24}x \\ge 5\\sqrt{2} \\implies \\sin\\dfrac{\\pi}{24}x \\ge \\dfrac{\\sqrt{2}}{2}$$\n$\\dfrac{\\pi}{24}x = t$로 놓으면 $0 \\le x < 24$에서 $0 \\le \\dfrac{\\pi}{24}x < \\pi$, 즉 $0 \\le t < \\pi$이고 $\\sin t \\ge \\dfrac{\\sqrt{2}}{2}$이다.\n$0 \\le t < \\pi$에서 부등식 $\\sin t \\ge \\dfrac{\\sqrt{2}}{2}$의 해는\n$$\\dfrac{\\pi}{4} \\le t \\le \\dfrac{3}{4}\\pi \\implies \\dfrac{\\pi}{4} \\le \\dfrac{\\pi}{24}x \\le \\dfrac{3}{4}\\pi \\implies 6 \\le x \\le 18$$\n따라서 하루에 조류 발전이 가능한 시간은 총 $18 - 6 = 12$(시간)이므로 $N = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실생활 주기 함수 모델에서 삼각부등식을 풀어 시간 구간 길이를 구하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        3.4
      ],
      "yRange": [
        -0.2,
        1.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sin(t)",
          "domain": [
            0,
            3.1416
          ],
          "style": "solid",
          "label": "y=sin t"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.7071,
          "style": "solid",
          "label": "y=√2/2"
        }
      ],
      "points": [
        {
          "x": 0.7854,
          "y": 0.7071,
          "style": "filled",
          "label": "π/4"
        },
        {
          "x": 2.3562,
          "y": 0.7071,
          "style": "filled",
          "label": "3π/4"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 유속 함수 f(x)>=5√2를 삼각부등식 sint>=√2/2(0<=t<π)로 바꾸어 시간 구간 [6, 18]을 구하는 2단계 서답형 문항이다.",
    "primaryMethod": "t=πx/24∈[0, π)에서 sin t>=√2/2의 해 π/4<=t<=3π/4를 x로 환산해 6<=x<=18, N=12를 구한다.",
    "decisiveStep": "시각 범위 0<=x<24를 t=πx/24 치환으로 반주기 [0, π)로 변환해 부등식을 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 17,
    "sourceQid": "P153-Q8",
    "sourceLocation": "P153 #8",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "서답형",
    "layoutTag": "short",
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
      "삼각부등식",
      "실생활"
    ],
    "content": "어느 섬의 선착장의 시각이 $x$시일 때, 해수면의 높이를 $h(x)\\,\\mathrm{m}$라 하면\\n$$h(x) = 4 + 4\\sqrt{2}\\sin\\dfrac{\\pi}{6}x \\quad (0 \\le x < 24)$$\\n이다. 이 섬의 선착장에서 해수면의 높이가 $8\\,\\mathrm{m}$ 이상일 때에만 여객선을 댈 수 있다고 할 때, 여객선을 댈 수 있는 시간은 하루에 최대 $M$시간이다. $M$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$6$",
    "solution": "해수면의 높이가 $8\\,\\mathrm{m}$ 이상일 때에만 여객선을 댈 수 있으므로\n$$h(x) \\ge 8 \\implies 4 + 4\\sqrt{2}\\sin\\dfrac{\\pi}{6}x \\ge 8 \\implies \\sin\\dfrac{\\pi}{6}x \\ge \\dfrac{\\sqrt{2}}{2}$$\n$\\dfrac{\\pi}{6}x = t$로 놓으면 $0 \\le x < 24$에서 $0 \\le t < 4\\pi$이고 $\\sin t \\ge \\dfrac{\\sqrt{2}}{2}$이다.\n$0 \\le t < 4\\pi$에서 부등식 $\\sin t \\ge \\dfrac{\\sqrt{2}}{2}$의 해는\n$$\\dfrac{\\pi}{4} \\le t \\le \\dfrac{3}{4}\\pi \\quad \\text{또는} \\quad \\dfrac{9}{4}\\pi \\le t \\le \\dfrac{11}{4}\\pi$$\n즉, $\\dfrac{\\pi}{4} \\le \\dfrac{\\pi}{6}x \\le \\dfrac{3}{4}\\pi$ 또는 $\\dfrac{9}{4}\\pi \\le \\dfrac{\\pi}{6}x \\le \\dfrac{11}{4}\\pi$이므로\n$$1.5 \\le x \\le 4.5 \\quad \\text{또는} \\quad 13.5 \\le x \\le 16.5$$\n따라서 여객선을 댈 수 있는 시간은 하루에 최대 $3 + 3 = 6$(시간)이므로 $M = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "해수면 높이 삼각부등식을 2주기 구간 [0, 4π)에서 풀어 최대 시간을 구하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        12.8
      ],
      "yRange": [
        -1.2,
        1.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "sin(t)",
          "domain": [
            0,
            12.566
          ],
          "style": "solid",
          "label": "y=sin t"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.7071,
          "style": "solid",
          "label": "y=√2/2"
        }
      ],
      "points": [
        {
          "x": 0.7854,
          "y": 0.7071,
          "style": "filled",
          "label": "π/4"
        },
        {
          "x": 2.3562,
          "y": 0.7071,
          "style": "filled",
          "label": "3π/4"
        },
        {
          "x": 7.0686,
          "y": 0.7071,
          "style": "filled",
          "label": "9π/4"
        },
        {
          "x": 8.6394,
          "y": 0.7071,
          "style": "filled",
          "label": "11π/4"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2주기 구간 [0, 4π)에서 삼각부등식 sint>=√2/2의 두 해 구간을 구해 합산 시간 M=6을 구하는 2단계 서답형 문항이다.",
    "primaryMethod": "t=πx/6∈[0, 4π)에서 [π/4, 3π/4], [9π/4, 11π/4]를 얻어 총 3+3=6시간을 구한다.",
    "decisiveStep": "0<=x<24가 치환 변수 t=πx/6의 2주기 [0, 4π)에 해당하므로 두 주기에서 해 구간이 모두 발생함을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 18,
    "sourceQid": "P154-Q01",
    "sourceLocation": "P154 #01",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
      "삼각함수그래프",
      "변환"
    ],
    "content": "함수 $y = 3\\tan 2x - 4$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{6}$만큼 평행이동한 후 $y$축에 대하여 대칭이동하였더니 함수 $y = 3\\tan\\left(ax - \\dfrac{\\pi}{3}\\right) + b$의 그래프와 겹쳐졌을 때, 상수 $a$, $b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "③",
    "solution": "함수 $y = 3\\tan 2x - 4$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{6}$만큼 평행이동한 그래프의 식은\n$$y = 3\\tan\\left\\{2\\left(x - \\dfrac{\\pi}{6}\\right)\\right\\} - 4 = 3\\tan\\left(2x - \\dfrac{\\pi}{3}\\right) - 4$$\n이 그래프를 $y$축에 대하여 대칭이동한 그래프의 식은\n$$y = 3\\tan\\left(-2x - \\dfrac{\\pi}{3}\\right) - 4$$\n이것이 $y = 3\\tan\\left(ax - \\dfrac{\\pi}{3}\\right) + b$와 일치하므로 $a = -2$, $b = -4$이다.\n따라서 $a + b = -2 + (-4) = -6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수의 평행이동과 y축 대칭이동 식을 구해 계수를 비교하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x 대신 x-π/6을 대입한 뒤 x 대신 -x를 대입해 a=-2, b=-4를 얻는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트함수 그래프를 x축 평행이동 후 y축 대칭이동하여 식의 계수 a, b를 비교하는 1단계 기본 문항이다.",
    "primaryMethod": "y=3tan(-2x-π/3)-4에서 a=-2, b=-4를 구해 a+b=-6을 계산한다.",
    "decisiveStep": "평행이동 후 y축 대칭이동 시 괄호 안 x에만 -x를 대입해야 상수항 -π/3이 그대로 유지됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 19,
    "sourceQid": "P154-Q02",
    "sourceLocation": "P154 #02",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
      "삼각함수그래프",
      "변환"
    ],
    "content": "보기에서 함수 $y = \\cos 3x$의 그래프를 평행이동 또는 대칭이동하여 겹칠 수 있는 그래프의 식인 것만을 있는 대로 고른 것은?\\n\\n| 보기 |\\nㄱ. $y = 2\\cos 3x - 1$\\nㄴ. $y = \\cos(3x + \\pi) - 2$\\nㄷ. $y = -\\cos 3x + \\pi$\\nㄹ. $y = \\sin 3x$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $y = 2\\cos 3x - 1$은 최댓값과 최솟값의 차가 $4$이므로 $y = \\cos 3x$의 그래프를 평행이동 또는 대칭이동하여 겹칠 수 없다.\nㄴ. $y = \\cos(3x + \\pi) - 2 = \\cos\\left\\{3\\left(x + \\dfrac{\\pi}{3}\\right)\\right\\} - 2$는 $y = \\cos 3x$의 그래프를 $x$축의 방향으로 $-\\dfrac{\\pi}{3}$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다.\nㄷ. $y = -\\cos 3x + \\pi$는 $y = \\cos 3x$의 그래프를 $x$축에 대하여 대칭이동한 후 $y$축의 방향으로 $\\pi$만큼 평행이동한 것이다.\nㄹ. $y = \\sin 3x = \\cos\\left(3x - \\dfrac{\\pi}{2}\\right) = \\cos\\left\\{3\\left(x - \\dfrac{\\pi}{6}\\right)\\right\\}$는 $y = \\cos 3x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{6}$만큼 평행이동한 것이다.\n따라서 겹칠 수 있는 것은 ㄴ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 그래프의 평행이동·대칭이동으로 겹칠 수 있는 식을 진폭과 주기로 판별하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진폭이 다른 ㄱ을 제외하고 ㄴ, ㄷ, ㄹ이 모두 평행·대칭이동으로 표현됨을 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=cos3x와 진폭(1)·주기(2π/3)가 같아 평행이동·대칭이동으로 겹치는 식을 고르는 1단계 기본 문항이다.",
    "primaryMethod": "진폭이 2인 ㄱ을 제외하고 평행·대칭이동으로 유도되는 ㄴ, ㄷ, ㄹ을 고른다.",
    "decisiveStep": "sin3x=cos(3x-π/2) 변환을 통해 코사인 그래프와 사인 그래프가 x축 평행이동으로 겹침을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 20,
    "sourceQid": "P154-Q03",
    "sourceLocation": "P154 #03",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "주기"
    ],
    "content": "다음 중 함수 $y = |\\sin 3x|$와 주기가 같은 함수인 것만을 보기에서 있는 대로 고른 것은?\\n\\n| 보기 |\\nㄱ. $y = \\sin 6x + 1$\\nㄴ. $y = 2|\\cos 3x| - 1$\\nㄷ. $y = 3\\tan 6x + 1$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "함수 $y = \\sin 3x$의 주기가 $\\dfrac{2\\pi}{3}$이므로 절댓값을 씌운 함수 $y = |\\sin 3x|$의 주기는 $\\dfrac{\\pi}{3}$이다.\nㄱ. 함수 $y = \\sin 6x + 1$의 주기는 $\\dfrac{2\\pi}{6} = \\dfrac{\\pi}{3}$이다.\nㄴ. 함수 $y = 2|\\cos 3x| - 1$의 주기는 $\\dfrac{\\pi}{3}$이다.\nㄷ. 함수 $y = 3\\tan 6x + 1$의 주기는 $\\dfrac{\\pi}{6}$이다.\n따라서 주기가 같은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 삼각함수와 일반 삼각함수의 주기를 비교해 같은 주기를 가진 함수를 찾는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=|sin3x|의 주기가 π/3임을 구하고 ㄱ, ㄴ, ㄷ의 주기를 공식으로 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=|sin3x|의 주기 π/3과 같은 주기를 갖는 함수를 보기에서 고르는 1단계 기본 문항이다.",
    "primaryMethod": "y=|sin3x|의 주기 π/3과 같은 ㄱ(sin6x+1)과 ㄴ(2|cos3x|-1)을 고른다.",
    "decisiveStep": "|sin(ax)|와 |cos(ax)|는 주기가 π/|a|이고 tan(ax)도 주기가 π/|a|임을 정확히 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 21,
    "sourceQid": "P154-Q04",
    "sourceLocation": "P154 #04",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "탄젠트"
    ],
    "content": "함수 $f(x) = 3\\tan(2\\pi - x)$에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은?\\n\\n| 보기 |\\nㄱ. 모든 실수 $x$에 대하여 $f(x) = f(x + \\pi)$이다.\\nㄴ. 함수 $y = f(x)$의 그래프는 원점에 대하여 대칭이다.\\nㄷ. 함수 $y = f(x)$의 그래프의 점근선의 방정식은 $x = n\\pi + \\dfrac{\\pi}{2}$ ($n$은 정수)이다.",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$f(x) = 3\\tan(2\\pi - x) = 3\\tan(-x) = -3\\tan x$이다.\nㄱ. 함수 $f(x)$의 주기는 $\\pi$이므로 정의역의 모든 $x$에 대하여 $f(x) = f(x + \\pi)$가 성립한다. (참)\nㄴ. $f(-x) = -3\\tan(-x) = 3\\tan x = -f(x)$이므로 함수 $y = f(x)$의 그래프는 원점에 대하여 대칭이다. (참)\nㄷ. 함수 $y = f(x)$의 그래프의 점근선의 방정식은 $x = n\\pi + \\dfrac{\\pi}{2}$ ($n$은 정수)이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기성과 음각 변환으로 f(x)=-3tanx를 정리한 뒤 주기·대칭성·점근선을 판별하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x)=-3tanx로 정리해 주기 π, 원점 대칭 f(-x)=-f(x), 점근선 x=nπ+π/2를 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x)=3tan(2π-x)=-3tanx로 정리한 뒤 주기, 원점 대칭성, 점근선 방정식을 모두 검증하는 2단계 문항이다.",
    "primaryMethod": "f(x)=-3tanx의 주기 π, 기함수 성질 f(-x)=-f(x), 점근선 x=nπ+π/2를 모두 참으로 판별한다.",
    "decisiveStep": "tan(2π-x)=-tanx 변환을 먼저 수행해 기본형 -3tanx의 성질로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 22,
    "sourceQid": "P154-Q05",
    "sourceLocation": "P154 #05",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
      "삼각함수그래프",
      "미정계수"
    ],
    "content": "함수 $f(x) = a\\cos bx + c$의 최댓값이 $3$, 주기가 $6\\pi$, $f(\\pi) = 2$일 때, 상수 $a$, $b$, $c$에 대하여 $abc$의 값은? (단, $a > 0$, $b > 0$)",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$-\\dfrac{2}{3}$",
      "$\\dfrac{1}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "①",
    "solution": "함수 $f(x) = a\\cos bx + c$ ($a > 0$)의 최댓값이 $3$이므로\n$$a + c = 3 \\quad \\cdots\\cdots\\,\\text{㉠}$$\n주기가 $6\\pi$이고 $b > 0$이므로 $\\dfrac{2\\pi}{b} = 6\\pi \\implies b = \\dfrac{1}{3}$이다.\n따라서 $f(x) = a\\cos\\dfrac{x}{3} + c$이고 $f(\\pi) = 2$이므로\n$$f(\\pi) = a\\cos\\dfrac{\\pi}{3} + c = \\dfrac{1}{2}a + c = 2 \\quad \\cdots\\cdots\\,\\text{㉡}$$\n㉠, ㉡을 연립하여 풀면 $\\dfrac{1}{2}a = 1 \\implies a = 2$, $c = 1$이다.\n그러므로 $abc = 2 \\times \\dfrac{1}{3} \\times 1 = \\dfrac{2}{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인함수의 최댓값, 주기, 함숫값 조건으로 미정계수 a, b, c를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2π/b=6π에서 b=1/3을 구하고 a+c=3, a/2+c=2를 연립해 a=2, c=1을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기로 b=1/3을 구하고 최댓값 식 a+c=3과 함숫값 f(π)=2를 연립해 a, c를 구하는 2단계 문항이다.",
    "primaryMethod": "2π/b=6π에서 b=1/3을 얻고 a+c=3과 a/2+c=2를 연립해 a=2, c=1, abc=2/3을 구한다.",
    "decisiveStep": "주기로 b=1/3을 먼저 확정한 뒤 f(π)=a cos(π/3)+c=2를 세워 a+c=3과 연립하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 23,
    "sourceQid": "P154-Q06",
    "sourceLocation": "P154 #06",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
      "삼각함수그래프",
      "미정계수"
    ],
    "content": "함수 $y = a\\cos bx$의 그래프의 일부분과 $x$축에 평행한 직선 $l$이 만나는 점의 $x$좌표가 $2$, $10$이다. 직선 $l$, 직선 $x = 2$, 직선 $x = 10$과 $x$축으로 둘러싸인 도형의 넓이가 $16$일 때, 상수 $a$, $b$에 대하여 $ab$의 값은? (단, $a>0$, $b > 0$이고 두 교점은 $x>0$에서 왼쪽부터 첫 번째와 두 번째 교점이다.)",
    "choices": [
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$2\\pi$",
      "$\\dfrac{8}{3}\\pi$",
      "$\\dfrac{10}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "그래프에서 함수 $y = a\\cos bx$의 주기는 $12$이므로\n$$\\dfrac{2\\pi}{|b|} = 12 \\implies b = \\dfrac{\\pi}{6} \\quad (\\because b > 0)$$\n한편, 직선 $l$, 직선 $x = 2$, 직선 $x = 10$과 $x$축으로 둘러싸인 직사각형의 넓이가 $16$이고 가로의 길이가 $10 - 2 = 8$이므로 세로의 길이는 $2$이다.\n따라서 함수 $y = a\\cos\\dfrac{\\pi}{6}x$의 그래프는 두 점 $(2,\\, 2)$와 $(10,\\, 2)$를 지나므로\n$$2 = a\\cos\\left(\\dfrac{\\pi}{6} \\times 2\\right) = a\\cos\\dfrac{\\pi}{3} = \\dfrac{1}{2}a \\implies a = 4$$\n그러므로 $ab = 4 \\times \\dfrac{\\pi}{6} = \\dfrac{2}{3}\\pi$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        12.5
      ],
      "yRange": [
        -4.5,
        4.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "4*cos(pi*x/6)",
          "domain": [
            -0.5,
            12
          ],
          "style": "solid",
          "label": "y=a*cos(bx)"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 2,
          "style": "solid",
          "label": "l"
        },
        {
          "type": "vertical",
          "x": 2,
          "style": "solid",
          "label": "x=2"
        },
        {
          "type": "vertical",
          "x": 10,
          "style": "solid",
          "label": "x=10"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 2,
          "style": "filled",
          "label": "(2, 2)"
        },
        {
          "x": 10,
          "y": 2,
          "style": "filled",
          "label": "(10, 2)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 주기 12와 직사각형 넓이 16을 이용해 점 (2, 2)를 구하고 대입하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 주기 12로 b=π/6을 구하고 직사각형 넓이 16으로 높이 2를 구해 점 (2, 2)를 대입하는 2단계 문항이다.",
    "primaryMethod": "2π/b=12에서 b=π/6, 직사각형 가로 8·넓이 16에서 높이 2를 얻어 2=a cos(π/3)으로 a=4, ab=2π/3을 구한다.",
    "decisiveStep": "대칭축 x=(2+10)/2=6이 반주기임을 이용해 주기 12를 찾고 직사각형 세로 길이 2를 교점 y좌표로 연결하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  }
];
