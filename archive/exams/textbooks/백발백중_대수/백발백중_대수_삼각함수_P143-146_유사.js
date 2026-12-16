window.examTitle = "백발백중 대수(상) 삼각함수 P143-146 유사 21문항";
window.examDisplayTitle = "백발백중 대수(상) 삼각함수 (P143~146) 1:1 유사문항 21제";
window.examMeta = {
  "stem": "백발백중_대수_삼각함수_P143-146_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P143-146",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 21,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P143-Q17",
    "sourceLocation": "P143 #17",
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
    "content": "방정식 $\\sin\\pi x = \\dfrac{1}{5}x$의 서로 다른 실근의 개수는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "방정식 $\\sin\\pi x = \\dfrac{1}{5}x$의 실근은 함수 $y = \\sin\\pi x$의 그래프와 직선 $y = \\dfrac{1}{5}x$의 교점의 $x$좌표와 같다.\n함수 $y = \\sin\\pi x$의 주기는 $\\dfrac{2\\pi}{\\pi} = 2$, 최댓값은 $1$, 최솟값은 $-1$이고, 직선 $y = \\dfrac{1}{5}x$는 세 점 $(5,\\, 1)$, $(0,\\, 0)$, $(-5,\\, -1)$을 지난다.\n$x > 0$인 범위에서 $x = \\dfrac{9}{2}$일 때 $\\sin\\dfrac{9}{2}\\pi = 1 > \\dfrac{9}{10}$이므로 구간 $[4,\\, 5]$에서 $2$개, $[2,\\, 3]$에서 $2$개, $(0,\\, 1)$에서 $1$개의 교점이 생기고, $x > 5$에서는 $\\dfrac{1}{5}x > 1$이므로 교점이 없다.\n두 그래프 모두 원점에 대하여 대칭이므로 $x < 0$인 범위에서도 $5$개의 교점이 생기고, 원점 $(0,\\, 0)$까지 포함하면 교점의 개수는 모두 $5 + 1 + 5 = 11$이다.\n따라서 서로 다른 실근의 개수는 $11$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식의 실근의 개수를 두 그래프의 교점 개수로 판별하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -5.8,
        5.8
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
          "expr": "sin(pi*x)",
          "domain": [
            -5.5,
            5.5
          ],
          "style": "solid",
          "label": "y=sin(πx)"
        },
        {
          "expr": "x/5",
          "domain": [
            -5.5,
            5.5
          ],
          "style": "solid",
          "label": "y=x/5"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 5,
          "y": 1,
          "style": "filled",
          "label": "(5, 1)"
        },
        {
          "x": -5,
          "y": -1,
          "style": "filled",
          "label": "(-5, -1)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=sin(πx)의 주기 2와 최댓값 1을 이용해 직선 y=x/5와의 교점 개수를 원점 대칭으로 세는 3단계 문항이다.",
    "primaryMethod": "y=sin(πx)와 y=x/5의 교점을 x>0에서 5개, 원점 1개, x<0에서 5개로 세어 총 11개를 구한다.",
    "decisiveStep": "직선 y=x/5가 y=±1에 도달하는 x=±5와 극댓값 지점 x=4.5에서의 함숫값 비교로 [4, 5] 구간 교점 수를 확정하는 단계",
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
    "sourceQid": "P143-Q18",
    "sourceLocation": "P143 #18",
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
    "content": "방정식 $2\\sin^2 x + 4\\cos x + k = 0$이 실근을 갖도록 하는 정수 $k$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$2\\sin^2 x + 4\\cos x + k = 0$에서 $\\sin^2 x = 1 - \\cos^2 x$이므로\n$$2(1 - \\cos^2 x) + 4\\cos x + k = 0 \\implies 2\\cos^2 x - 4\\cos x - 2 = k$$\n이 방정식이 실근을 가지려면 함수 $y = 2\\cos^2 x - 4\\cos x - 2$의 그래프와 직선 $y = k$의 교점이 존재해야 한다.\n이때 $\\cos x = t$로 놓으면 $-1 \\le t \\le 1$이고\n$$y = 2t^2 - 4t - 2 = 2(t - 1)^2 - 4$$\n$-1 \\le t \\le 1$에서 이 이차함수는 $t = 1$일 때 최솟값 $-4$, $t = -1$일 때 최댓값 $4$를 갖는다.\n따라서 직선 $y = k$와 교점이 존재하도록 하는 $k$의 값의 범위는 $-4 \\le k \\le 4$이므로 정수 $k$는 $-4,\\, -3,\\, \\dots,\\, 4$의 $9$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식이 실근을 가질 정수 k의 개수를 치환된 이차함수의 치역으로 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.5,
        1.8
      ],
      "yRange": [
        -4.8,
        4.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2*t^2 - 4*t - 2",
          "domain": [
            -1,
            1
          ],
          "style": "solid",
          "label": "y=2t^2-4t-2"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": -1,
          "y": 4,
          "style": "filled",
          "label": "(-1, 4)"
        },
        {
          "x": 1,
          "y": -4,
          "style": "filled",
          "label": "(1, -4)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin^2x=1-cos^2x로 치환해 -1<=t<=1에서 이차함수 2t^2-4t-2의 치역 [-4, 4] 내 정수 개수를 세는 2단계 문항이다.",
    "primaryMethod": "2cos^2x-4cosx-2=k에서 cosx=t(-1<=t<=1)의 치역 -4<=k<=4를 구해 정수 9개를 얻는다.",
    "decisiveStep": "방정식을 k=f(cosx) 꼴로 분리한 뒤 치환 구간 [-1, 1]에서의 최댓값·최솟값으로 k의 범위를 결정하는 단계",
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
    "sourceQid": "P143-Q19",
    "sourceLocation": "P143 #19",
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
    "content": "$0 \\le x < 2\\pi$에서 부등식 $2\\sin\\left(x - \\dfrac{\\pi}{6}\\right) + \\sqrt{3} \\le 0$의 해가 $\\alpha \\le x \\le \\beta$일 때, $\\sin(\\alpha + \\beta)$의 값은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "②",
    "solution": "$x - \\dfrac{\\pi}{6} = t$로 놓으면 $0 \\le x < 2\\pi$에서 $-\\dfrac{\\pi}{6} \\le t < \\dfrac{11}{6}\\pi$이고, 주어진 부등식은\n$$2\\sin t + \\sqrt{3} \\le 0 \\implies \\sin t \\le -\\dfrac{\\sqrt{3}}{2}$$\n$-\\dfrac{\\pi}{6} \\le t < \\dfrac{11}{6}\\pi$에서 부등식 $\\sin t \\le -\\dfrac{\\sqrt{3}}{2}$의 해는\n$$\\dfrac{4}{3}\\pi \\le t \\le \\dfrac{5}{3}\\pi$$\n즉, $\\dfrac{4}{3}\\pi \\le x - \\dfrac{\\pi}{6} \\le \\dfrac{5}{3}\\pi$이므로 $\\dfrac{3}{2}\\pi \\le x \\le \\dfrac{11}{6}\\pi$이다.\n따라서 $\\alpha = \\dfrac{3}{2}\\pi$, $\\beta = \\dfrac{11}{6}\\pi$이므로\n$$\\sin(\\alpha + \\beta) = \\sin\\left(\\dfrac{3}{2}\\pi + \\dfrac{11}{6}\\pi\\right) = \\sin\\dfrac{10}{3}\\pi = \\sin\\left(2\\pi + \\dfrac{4}{3}\\pi\\right) = \\sin\\left(\\pi + \\dfrac{\\pi}{3}\\right) = -\\dfrac{\\sqrt{3}}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 일차 사인부등식의 해 구간을 치환으로 구하는 문항이므로 발문 그림이 불필요함."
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
          "expr": "sin(t)",
          "domain": [
            -0.524,
            5.76
          ],
          "style": "solid",
          "label": "y=sin t"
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
          "x": 4.189,
          "y": -0.866,
          "style": "filled",
          "label": "4π/3"
        },
        {
          "x": 5.236,
          "y": -0.866,
          "style": "filled",
          "label": "5π/3"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x-π/6=t로 치환한 범위에서 sint<=-√3/2의 해를 구해 원래 변수 x의 범위와 sin(α+β)를 구하는 2단계 문항이다.",
    "primaryMethod": "t∈[-π/6, 11π/6)에서 4π/3<=t<=5π/3을 얻어 x∈[3π/2, 11π/6]과 sin(10π/3)=-√3/2를 계산한다.",
    "decisiveStep": "치환된 각의 범위 [-π/6, 11π/6)에서 y=-√3/2 이하인 구간 [4π/3, 5π/3]을 찾는 단계",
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
    "sourceQid": "P143-Q20",
    "sourceLocation": "P143 #20",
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
      "이차식"
    ],
    "content": "$0 \\le x < \\pi$에서 부등식 $2\\sin^2\\left(\\dfrac{\\pi}{2} + x\\right) - \\sqrt{2}\\sin x \\le 0$의 해는 $\\alpha \\le x \\le \\beta$이다. $\\dfrac{\\beta}{\\alpha}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$5$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$\\sin\\left(\\dfrac{\\pi}{2} + x\\right) = \\cos x$이므로 주어진 부등식은\n$$2\\cos^2 x - \\sqrt{2}\\sin x \\le 0 \\implies 2(1 - \\sin^2 x) - \\sqrt{2}\\sin x \\le 0$$\n$$2\\sin^2 x + \\sqrt{2}\\sin x - 2 \\ge 0 \\implies (\\sqrt{2}\\sin x - 1)(\\sqrt{2}\\sin x + 2) \\ge 0$$\n이때 $-1 \\le \\sin x \\le 1$에서 $\\sqrt{2}\\sin x + 2 > 0$이므로\n$$\\sqrt{2}\\sin x - 1 \\ge 0 \\implies \\sin x \\ge \\dfrac{\\sqrt{2}}{2}$$\n$0 \\le x < \\pi$에서 부등식 $\\sin x \\ge \\dfrac{\\sqrt{2}}{2}$의 해는 $\\dfrac{\\pi}{4} \\le x \\le \\dfrac{3}{4}\\pi$이므로 $\\alpha = \\dfrac{\\pi}{4}$, $\\beta = \\dfrac{3}{4}\\pi$이다.\n따라서 $\\dfrac{\\beta}{\\alpha} = \\dfrac{\\dfrac{3}{4}\\pi}{\\dfrac{\\pi}{4}} = 3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환과 인수분해로 이차 삼각부등식을 푸는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        3.3
      ],
      "yRange": [
        -0.2,
        1.2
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
            3.1416
          ],
          "style": "solid",
          "label": "y=sin x"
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
    "difficultyReason": "sin(π/2+x)=cosx 변환 후 sinx에 대한 이차부등식을 인수분해해 [0, π)에서 해 구간을 구하는 2단계 문항이다.",
    "primaryMethod": "2sin^2x+√2sinx-2>=0에서 sinx>=√2/2를 얻어 π/4<=x<=3π/4, β/α=3을 구한다.",
    "decisiveStep": "√2sinx+2>0이 항상 성립함을 확인해 일차부등식 sinx>=√2/2로 단순화하는 단계",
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
    "sourceQid": "P143-Q21",
    "sourceLocation": "P143 #21",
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
    "content": "$x$에 대한 이차방정식 $4x^2 + 4\\sqrt{2}(\\sin\\theta)x + 5\\cos\\theta + 4 = 0$이 실근을 갖도록 하는 $\\theta$의 값의 범위가 $\\alpha \\le \\theta \\le \\beta$일 때, $\\tan(\\beta - \\alpha)$의 값은? (단, $0 \\le \\theta < 2\\pi$)",
    "choices": [
      "$-\\dfrac{\\sqrt{3}}{3}$",
      "$0$",
      "$-\\sqrt{3}$",
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "이차방정식 $4x^2 + 4\\sqrt{2}(\\sin\\theta)x + 5\\cos\\theta + 4 = 0$이 실근을 가져야 하므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4} = (2\\sqrt{2}\\sin\\theta)^2 - 4(5\\cos\\theta + 4) \\ge 0$$\n$$8\\sin^2\\theta - 20\\cos\\theta - 16 \\ge 0 \\implies 8(1 - \\cos^2\\theta) - 20\\cos\\theta - 16 \\ge 0$$\n$$8\\cos^2\\theta + 20\\cos\\theta + 8 \\le 0 \\implies 2\\cos^2\\theta + 5\\cos\\theta + 2 \\le 0$$\n$$(2\\cos\\theta + 1)(\\cos\\theta + 2) \\le 0$$\n이때 $\\cos\\theta + 2 > 0$이므로 $-1 \\le \\cos\\theta \\le -\\dfrac{1}{2}$이다.\n$0 \\le \\theta < 2\\pi$에서 이 부등식을 만족시키는 $\\theta$의 값의 범위는 $\\dfrac{2}{3}\\pi \\le \\theta \\le \\dfrac{4}{3}\\pi$이므로 $\\alpha = \\dfrac{2}{3}\\pi$, $\\beta = \\dfrac{4}{3}\\pi$이다.\n따라서 $\\tan(\\beta - \\alpha) = \\tan\\left(\\dfrac{4}{3}\\pi - \\dfrac{2}{3}\\pi\\right) = \\tan\\dfrac{2}{3}\\pi = -\\sqrt{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수가 계수인 이차방정식의 판별식 조건으로부터 삼각부등식을 푸는 문항이므로 발문 그림이 불필요함."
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
          "expr": "cos(t)",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=cos θ"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -0.5,
          "style": "solid",
          "label": "y=-1/2"
        }
      ],
      "points": [
        {
          "x": 2.094,
          "y": -0.5,
          "style": "filled",
          "label": "2π/3"
        },
        {
          "x": 4.189,
          "y": -0.5,
          "style": "filled",
          "label": "4π/3"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 판별식 D/4>=0을 cosθ의 이차부등식으로 정리해 -1<=cosθ<=-1/2의 해 범위를 구하는 3단계 문항이다.",
    "primaryMethod": "2cos^2θ+5cosθ+2<=0에서 cosθ<=-1/2을 얻어 2π/3<=θ<=4π/3과 tan(2π/3)=-√3을 구한다.",
    "decisiveStep": "판별식 조건을 cosθ에 대한 이차부등식으로 통일한 뒤 cosθ+2>0으로 부등식 범위를 -1<=cosθ<=-1/2로 확정하는 단계",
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
    "sourceQid": "P144-Q01",
    "sourceLocation": "P144 #01",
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
      "삼각함수그래프",
      "변환"
    ],
    "content": "함수 $y = -\\cos\\dfrac{\\pi}{6}x$의 그래프를 $x$축에 대하여 대칭이동한 후 $x$축의 방향으로 $-\\dfrac{1}{2}$만큼, $y$축의 방향으로 $\\dfrac{2}{3}$만큼 평행이동한 그래프가 점 $\\left(\\dfrac{11}{2},\\, a\\right)$를 지날 때, $a$의 값은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "③",
    "solution": "함수 $y = -\\cos\\dfrac{\\pi}{6}x$의 그래프를 $x$축에 대하여 대칭이동한 그래프의 식은\n$$-y = -\\cos\\dfrac{\\pi}{6}x \\implies y = \\cos\\dfrac{\\pi}{6}x$$\n이 함수의 그래프를 $x$축의 방향으로 $-\\dfrac{1}{2}$만큼, $y$축의 방향으로 $\\dfrac{2}{3}$만큼 평행이동한 그래프의 식은\n$$y - \\dfrac{2}{3} = \\cos\\left\\{\\dfrac{\\pi}{6}\\left(x + \\dfrac{1}{2}\\right)\\right\\} \\implies y = \\cos\\left\\{\\dfrac{\\pi}{6}\\left(x + \\dfrac{1}{2}\\right)\\right\\} + \\dfrac{2}{3}$$\n이 함수의 그래프가 점 $\\left(\\dfrac{11}{2},\\, a\\right)$를 지나므로\n$$a = \\cos\\left\\{\\dfrac{\\pi}{6}\\left(\\dfrac{11}{2} + \\dfrac{1}{2}\\right)\\right\\} + \\dfrac{2}{3} = \\cos\\pi + \\dfrac{2}{3} = -1 + \\dfrac{2}{3} = -\\dfrac{1}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인함수의 대칭이동과 평행이동 식을 구해 점 좌표를 대입하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x축 대칭과 평행이동을 적용한 함수식에 x=11/2를 대입해 a=-1/3을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인함수 그래프의 x축 대칭이동과 평행이동 후 x=11/2에서의 함숫값 a를 계산하는 1단계 기본 문항이다.",
    "primaryMethod": "y=cos{π/6(x+1/2)}+2/3에 x=11/2를 대입해 cosπ+2/3=-1/3을 구한다.",
    "decisiveStep": "x축 대칭이동으로 음의 부호를 없앤 뒤 x 대신 x+1/2을 대입해 평행이동 식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 7,
    "sourceQid": "P144-Q02",
    "sourceLocation": "P144 #02",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "코사인"
    ],
    "content": "다음 중 함수 $y = 4\\cos\\left(2x - \\dfrac{\\pi}{3}\\right) - 2$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "주기는 $\\pi$이다.",
      "그래프는 점 $(0,\\, 2)$를 지난다.",
      "최댓값은 $2$이다.",
      "최솟값은 $-6$이다.",
      "그래프는 함수 $y = 4\\cos 2x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{6}$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다."
    ],
    "answer": "②",
    "solution": "① 주기는 $\\dfrac{2\\pi}{2} = \\pi$이다. (참)\n② $x = 0$일 때 $y = 4\\cos\\left(-\\dfrac{\\pi}{3}\\right) - 2 = 4 \\times \\dfrac{1}{2} - 2 = 0$이므로 그래프는 점 $(0,\\, 0)$을 지난다. (거짓)\n③ 최댓값은 $4 - 2 = 2$이다. (참)\n④ 최솟값은 $-4 - 2 = -6$이다. (참)\n⑤ $y = 4\\cos\\left\\{2\\left(x - \\dfrac{\\pi}{6}\\right)\\right\\} - 2$이므로 함수 $y = 4\\cos 2x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{6}$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다. (참)\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인함수의 주기, 지나는 점, 최댓값, 최솟값, 평행이동을 판별하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=0 대입으로 y절편이 0임을 확인하고 각 성질을 검증하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인함수 y=4cos(2x-π/3)-2의 주기·지나는 점·최대·최소·평행이동을 확인해 거짓 선지를 찾는 1단계 문항이다.",
    "primaryMethod": "x=0일 때 y=4cos(-π/3)-2=0임을 계산해 (0, 2)를 지난다는 ②가 틀렸음을 확인한다.",
    "decisiveStep": "cos(-π/3)=1/2임을 이용해 y절편이 2가 아니라 0임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 8,
    "sourceQid": "P144-Q03",
    "sourceLocation": "P144 #03",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "주기"
    ],
    "content": "함수 $y = 4\\sin ax + b$의 주기가 $\\dfrac{\\pi}{3}$이고, 최댓값은 $7$, 최솟값은 $m$일 때, $a + b + m$의 값은? (단, $a$, $b$는 상수이고, $a > 0$이다.)",
    "choices": [
      "$8$",
      "$7$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "주기가 $\\dfrac{\\pi}{3}$이고 $a > 0$이므로\n$$\\dfrac{2\\pi}{a} = \\dfrac{\\pi}{3} \\implies a = 6$$\n최댓값이 $7$이므로 $4 + b = 7 \\implies b = 3$이다.\n따라서 $y = 4\\sin 6x + 3$이므로 이 함수의 최솟값은 $m = -4 + 3 = -1$이다.\n그러므로 $a + b + m = 6 + 3 + (-1) = 8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 주기와 최댓값 조건으로 상수 a, b와 최솟값 m을 구하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 공식 2π/a=π/3에서 a=6을 구하고 최댓값 4+b=7에서 b=3, m=-1을 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인함수의 주기와 최댓값 조건으로 미정계수 a=6, b=3과 최솟값 m=-1을 구하는 1단계 기본 문항이다.",
    "primaryMethod": "2π/a=π/3에서 a=6, 4+b=7에서 b=3, m=-4+3=-1을 구해 합 8을 얻는다.",
    "decisiveStep": "주기 π/3으로부터 x의 계수 a=6을 먼저 확정하고 최댓값 식 4+b=7에서 b를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 9,
    "sourceQid": "P144-Q04",
    "sourceLocation": "P144 #04",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "탄젠트"
    ],
    "content": "함수 $f(x) = a\\tan(x - b) + c$가 다음 조건을 만족시킬 때, 상수 $a$, $b$, $c$에 대하여 $\\dfrac{6ab}{\\pi} + c$의 값은? (단, $0 < b < \\pi$)\\n\\n(가) 함수 $y = f(x)$의 그래프의 점근선의 방정식은 $x = n\\pi + \\dfrac{2}{3}\\pi$ ($n$은 정수)이다.\\n(나) $f\\left(\\dfrac{\\pi}{6}\\right) = 4$, $f\\left(\\dfrac{5}{12}\\pi\\right) = 7$",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "함수 $y = f(x)$의 그래프의 점근선의 방정식은 $x - b = m\\pi + \\dfrac{\\pi}{2}$ ($m$은 정수)에서\n$$x = m\\pi + \\dfrac{\\pi}{2} + b$$\n조건 (가)에서 $m\\pi + \\dfrac{\\pi}{2} + b = n\\pi + \\dfrac{2}{3}\\pi$이므로 $b = (n - m)\\pi + \\dfrac{\\pi}{6}$이다.\n이때 $0 < b < \\pi$이고 $n - m$은 정수이므로 $b = \\dfrac{\\pi}{6}$이다.\n따라서 $f(x) = a\\tan\\left(x - \\dfrac{\\pi}{6}\\right) + c$이고, 조건 (나)에서\n$$f\\left(\\dfrac{\\pi}{6}\\right) = a\\tan 0 + c = c = 4$$\n$$f\\left(\\dfrac{5}{12}\\pi\\right) = a\\tan\\left(\\dfrac{5}{12}\\pi - \\dfrac{\\pi}{6}\\right) + 4 = a\\tan\\dfrac{\\pi}{4} + 4 = a + 4 = 7 \\implies a = 3$$\n그러므로 $\\dfrac{6ab}{\\pi} + c = \\dfrac{6 \\times 3 \\times \\dfrac{\\pi}{6}}{\\pi} + 4 = 3 + 4 = 7$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수의 점근선 방정식과 두 함숫값 조건으로 미정계수를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선 식에서 b=π/6을 구하고 두 함숫값 대입으로 c=4, a=3을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트함수의 점근선 조건으로 b=π/6을 확정하고 두 함숫값으로 c=4, a=3을 구하는 2단계 문항이다.",
    "primaryMethod": "점근선 x=mπ+π/2+b=nπ+2π/3(0<b<π)에서 b=π/6을 구하고 f(π/6)=4, f(5π/12)=7에서 c=4, a=3을 얻는다.",
    "decisiveStep": "0<b<π 범위에서 점근선 식을 비교해 평행이동량 b=π/6을 유일하게 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 10,
    "sourceQid": "P144-Q05",
    "sourceLocation": "P144 #05",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "미정계수"
    ],
    "content": "함수 $y = a\\cos\\{\\pi(x - b)\\} + c$의 그래프가 다음 조건을 만족한다. 최댓값과 최솟값은 각각 $4$, $-2$이며 $x=1/2$에서 최댓값을 갖는다. 이때 상수 $a$, $b$, $c$에 대하여 $abc$의 값은? (단, $a < 0$, $1 < b < 2$)",
    "choices": [
      "$-6$",
      "$-5$",
      "$-\\dfrac{9}{2}$",
      "$-\\dfrac{7}{2}$",
      "$-3$"
    ],
    "answer": "③",
    "solution": "그래프에서 함수 $y = a\\cos\\{\\pi(x - b)\\} + c$의 최댓값이 $4$, 최솟값이 $-2$이므로\n$$|a| + c = 4, \\qquad -|a| + c = -2$$\n두 식을 연립하여 풀면 $|a| = 3$, $c = 1$이고, $a < 0$이므로 $a = -3$이다.\n따라서 함수 $y = -3\\cos\\{\\pi(x - b)\\} + 1$의 그래프가 점 $\\left(\\dfrac{1}{2},\\, 4\\right)$를 지나므로\n$$4 = -3\\cos\\left\\{\\pi\\left(\\dfrac{1}{2} - b\\right)\\right\\} + 1 \\implies \\cos\\left\\{\\pi\\left(\\dfrac{1}{2} - b\\right)\\right\\} = -1$$\n$1 < b < 2$에서 $-\\dfrac{3}{2} < \\dfrac{1}{2} - b < -\\dfrac{1}{2}$, 즉 $-\\dfrac{3}{2}\\pi < \\pi\\left(\\dfrac{1}{2} - b\\right) < -\\dfrac{1}{2}\\pi$이므로\n$$\\pi\\left(\\dfrac{1}{2} - b\\right) = -\\pi \\implies \\dfrac{1}{2} - b = -1 \\implies b = \\dfrac{3}{2}$$\n그러므로 $abc = (-3) \\times \\dfrac{3}{2} \\times 1 = -\\dfrac{9}{2}$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        3
      ],
      "yRange": [
        -2.6,
        4.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-3*cos(pi*(x - 1.5)) + 1",
          "domain": [
            0,
            2.8
          ],
          "style": "solid",
          "label": "y=acos{π(x-b)}+c"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 0.5,
          "y": 4,
          "style": "filled",
          "label": "(1/2, 4)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 최댓값 4, 최솟값 -2와 점 (1/2, 4)를 대입해 a, b, c를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 그래프의 최대 4, 최소 -2에서 a=-3, c=1을 구하고 정점 (1/2, 4)와 1<b<2 조건으로 b=3/2를 확정하는 2단계 문항이다.",
    "primaryMethod": "|a|+c=4, -|a|+c=-2에서 a=-3, c=1을 구하고 (1/2, 4) 대입과 1<b<2에서 b=3/2, abc=-9/2를 얻는다.",
    "decisiveStep": "1<b<2 범위를 π(1/2-b)의 범위 (-3π/2, -π/2)로 변환해 cos값 -1이 되는 유일한 각 -π를 찾는 단계",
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
    "sourceQid": "P145-Q06",
    "sourceLocation": "P145 #06",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
      "대칭성"
    ],
    "content": "$0 \\le x < 2\\pi$에서 직선 $y = k$ ($-1 < k < 0$)가 두 함수 $y = \\sin x$, $y = \\cos x$의 그래프와 만나는 점의 $x$좌표를 작은 것부터 차례로 $a$, $b$, $c$, $d$라 할 때, $a + b + c + d$의 값은?",
    "choices": [
      "$3\\pi$",
      "$\\dfrac{7}{2}\\pi$",
      "$4\\pi$",
      "$5\\pi$",
      "$\\dfrac{9}{2}\\pi$"
    ],
    "answer": "④",
    "solution": "$0 \\le x < 2\\pi$에서 직선 $y = k$ ($-1 < k < 0$)가 함수 $y = \\cos x$의 그래프와 만나는 두 점 $(a,\\, k)$, $(c,\\, k)$는 직선 $x = \\pi$에 대하여 대칭이므로\n$$\\dfrac{a + c}{2} = \\pi \\implies a + c = 2\\pi$$\n또, 직선 $y = k$ ($-1 < k < 0$)가 함수 $y = \\sin x$의 그래프와 만나는 두 점 $(b,\\, k)$, $(d,\\, k)$는 직선 $x = \\dfrac{3}{2}\\pi$에 대하여 대칭이므로\n$$\\dfrac{b + d}{2} = \\dfrac{3}{2}\\pi \\implies b + d = 3\\pi$$\n따라서 $a + b + c + d = (a + c) + (b + d) = 2\\pi + 3\\pi = 5\\pi$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.6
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
          "style": "solid",
          "label": "y=cos x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -0.4,
          "style": "solid",
          "label": "y=k"
        }
      ],
      "points": [
        {
          "x": 1.982,
          "y": -0.4,
          "style": "filled",
          "label": "a"
        },
        {
          "x": 3.553,
          "y": -0.4,
          "style": "filled",
          "label": "b"
        },
        {
          "x": 4.301,
          "y": -0.4,
          "style": "filled",
          "label": "c"
        },
        {
          "x": 5.872,
          "y": -0.4,
          "style": "filled",
          "label": "d"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 y=cosx의 대칭축 x=π와 y=sinx의 대칭축 x=3π/2로 교점 합을 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 y=k(-1<k<0)와 두 그래프의 교점 중 코사인 교점 쌍(a,c)과 사인 교점 쌍(b,d)의 대칭축을 이용해 합을 구하는 2단계 문항이다.",
    "primaryMethod": "cosx 대칭축 x=π에서 a+c=2π, sinx 대칭축 x=3π/2에서 b+d=3π를 구해 합 5π를 얻는다.",
    "decisiveStep": "-1<k<0일 때 네 교점이 순서대로 cos, sin, cos, sin의 교점임을 그래프에서 구분해 각각의 대칭축에 짝짓는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 12,
    "sourceQid": "P145-Q07",
    "sourceLocation": "P145 #07",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
      "내접도형"
    ],
    "content": "$-6 \\le x \\le 6$에서 함수 $y = \\cos\\dfrac{\\pi}{12}x$의 그래프와 $x$축으로 둘러싸인 영역에 내접하는 직사각형 $\\mathrm{ABCD}$가 있다. $\\overline{\\mathrm{BC}} = 6$일 때, 직사각형 $\\mathrm{ABCD}$의 넓이는? (단, $\\mathrm{B}$, $\\mathrm{C}$는 $x$축 위의 점이다.)",
    "choices": [
      "$\\sqrt{2}$",
      "$2\\sqrt{2}$",
      "$3$",
      "$4\\sqrt{2}$",
      "$3\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = \\cos\\dfrac{\\pi}{12}x$의 그래프는 $y$축에 대하여 대칭이므로 두 점 $\\mathrm{B}$, $\\mathrm{C}$는 $y$축에 대하여 대칭이다.\n이때 $\\overline{\\mathrm{BC}} = 6$이므로 $\\mathrm{B}(-3,\\, 0)$, $\\mathrm{C}(3,\\, 0)$이다.\n점 $\\mathrm{D}$의 $x$좌표가 $3$이므로 $y$좌표는\n$$y = \\cos\\left(\\dfrac{\\pi}{12} \\times 3\\right) = \\cos\\dfrac{\\pi}{4} = \\dfrac{\\sqrt{2}}{2} \\implies \\mathrm{D}\\left(3,\\, \\dfrac{\\sqrt{2}}{2}\\right)$$\n따라서 $\\overline{\\mathrm{CD}} = \\dfrac{\\sqrt{2}}{2}$이므로 직사각형 $\\mathrm{ABCD}$의 넓이는\n$$\\overline{\\mathrm{BC}} \\times \\overline{\\mathrm{CD}} = 6 \\times \\dfrac{\\sqrt{2}}{2} = 3\\sqrt{2}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -6.8,
        6.8
      ],
      "yRange": [
        -0.3,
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
          "expr": "cos(pi*x/12)",
          "domain": [
            -6,
            6
          ],
          "style": "solid",
          "label": "y=cos(πx/12)"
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
            0.7071
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            -3,
            0.7071
          ],
          "to": [
            3,
            0.7071
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            3,
            0.7071
          ],
          "to": [
            3,
            0
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": -3,
          "y": 0.7071,
          "style": "filled",
          "label": "A"
        },
        {
          "x": -3,
          "y": 0,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 3,
          "y": 0,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 3,
          "y": 0.7071,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 y축 대칭성으로 C(3, 0)과 D(3, √2/2) 좌표를 구해 직사각형 넓이를 계산하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=cos(πx/12)의 y축 대칭성을 이용해 가로 6인 내접 직사각형의 높이 cos(π/4)=√2/2를 구하는 2단계 문항이다.",
    "primaryMethod": "y축 대칭으로 C(3, 0), D(3, cos(π/4))=(3, √2/2)를 구해 넓이 6×(√2/2)=3√2를 구한다.",
    "decisiveStep": "코사인함수의 y축 대칭성으로 BC=6에서 점 C의 x좌표가 3임을 바로 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 13,
    "sourceQid": "P145-Q08",
    "sourceLocation": "P145 #08",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
      "절댓값"
    ],
    "content": "함수 $y = 3\\left|\\sin\\dfrac{x}{2}\\right| + 2$의 주기는 $a$, 치역은 $\\{y \\mid b \\le y \\le c\\}$이다. $abc$의 값은? (단, $b$, $c$는 상수이다.)",
    "choices": [
      "$10\\pi$",
      "$15\\pi$",
      "$20\\pi$",
      "$25\\pi$",
      "$40\\pi$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\sin\\dfrac{x}{2}$의 주기는 $\\dfrac{2\\pi}{\\dfrac{1}{2}} = 4\\pi$이므로 절댓값을 씌운 함수 $y = \\left|\\sin\\dfrac{x}{2}\\right|$의 주기는 $2\\pi$이다.\n따라서 함수 $y = 3\\left|\\sin\\dfrac{x}{2}\\right| + 2$의 주기도 $a = 2\\pi$이다.\n또, $-1 \\le \\sin\\dfrac{x}{2} \\le 1$에서 $0 \\le \\left|\\sin\\dfrac{x}{2}\\right| \\le 1$이므로\n$$0 \\le 3\\left|\\sin\\dfrac{x}{2}\\right| \\le 3 \\implies 2 \\le 3\\left|\\sin\\dfrac{x}{2}\\right| + 2 \\le 5$$\n즉, 치역은 $\\{y \\mid 2 \\le y \\le 5\\}$이므로 $b = 2$, $c = 5$이다.\n그러므로 $abc = 2\\pi \\times 2 \\times 5 = 20\\pi$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 사인함수의 주기와 치역을 구하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "|sin(x/2)|의 주기가 절반인 2π이고 치역이 [0, 1]임을 이용해 a, b, c를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 사인함수 y=3|sin(x/2)|+2의 주기 2π와 치역 [2, 5]를 구해 abc=20π를 계산하는 1단계 문항이다.",
    "primaryMethod": "a=2π, 0<=|sin(x/2)|<=1에서 b=2, c=5를 구해 abc=20π를 계산한다.",
    "decisiveStep": "절댓값을 씌우면 주기가 4π의 절반인 2π가 되고 최솟값이 0+2=2가 됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 14,
    "sourceQid": "P145-Q09",
    "sourceLocation": "P145 #09",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
      "각변환"
    ],
    "content": "$\\dfrac{\\cos\\left(\\dfrac{\\pi}{2} - \\theta\\right)}{\\tan(\\pi + \\theta)} + \\dfrac{\\sin\\left(\\dfrac{\\pi}{2} - \\theta\\right)\\cos\\theta}{\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right)}$를 간단히 하면?",
    "choices": [
      "$-2\\cos\\theta$",
      "$0$",
      "$\\cos\\theta - \\sin\\theta$",
      "$2\\cos\\theta$",
      "$1$"
    ],
    "answer": "④",
    "solution": "각 변환 공식에 의하여\n$$\\cos\\left(\\dfrac{\\pi}{2} - \\theta\\right) = \\sin\\theta, \\quad \\tan(\\pi + \\theta) = \\tan\\theta, \\quad \\sin\\left(\\dfrac{\\pi}{2} - \\theta\\right) = \\cos\\theta, \\quad \\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right) = \\cos\\theta$$\n이므로 주어진 식은\n$$\\dfrac{\\sin\\theta}{\\tan\\theta} + \\dfrac{\\cos\\theta \\times \\cos\\theta}{\\cos\\theta} = \\dfrac{\\sin\\theta}{\\dfrac{\\sin\\theta}{\\cos\\theta}} + \\cos\\theta = \\cos\\theta + \\cos\\theta = 2\\cos\\theta$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 공식과 tanθ=sinθ/cosθ 관계를 이용해 분수식을 간단히 하는 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 항을 sinθ, cosθ로 변환해 cosθ+cosθ=2cosθ로 약분 정리하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "π/2±θ와 π+θ 변환 공식을 적용하고 tanθ=sinθ/cosθ로 약분해 2cosθ를 구하는 1단계 문항이다.",
    "primaryMethod": "sinθ/tanθ + cos^2θ/cosθ = cosθ + cosθ = 2cosθ로 간단히 한다.",
    "decisiveStep": "sinθ/tanθ에서 tanθ=sinθ/cosθ를 대입해 cosθ로 약분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 15,
    "sourceQid": "P145-Q10",
    "sourceLocation": "P145 #10",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
      "각변환",
      "유리화"
    ],
    "content": "$\\dfrac{\\cos\\dfrac{11}{6}\\pi + \\tan\\dfrac{5}{4}\\pi}{\\sin\\dfrac{4}{3}\\pi + \\tan\\dfrac{5}{4}\\pi}$의 값은?",
    "choices": [
      "$7 - 4\\sqrt{3}$",
      "$-7 - 4\\sqrt{3}$",
      "$5 + 4\\sqrt{3}$",
      "$9 + 4\\sqrt{3}$",
      "$7 + 4\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "각 변환 공식에 의하여\n$$\\cos\\dfrac{11}{6}\\pi = \\cos\\left(2\\pi - \\dfrac{\\pi}{6}\\right) = \\cos\\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{2}$$\n$$\\tan\\dfrac{5}{4}\\pi = \\tan\\left(\\pi + \\dfrac{\\pi}{4}\\right) = \\tan\\dfrac{\\pi}{4} = 1$$\n$$\\sin\\dfrac{4}{3}\\pi = \\sin\\left(\\pi + \\dfrac{\\pi}{3}\\right) = -\\sin\\dfrac{\\pi}{3} = -\\dfrac{\\sqrt{3}}{2}$$\n따라서 구하는 식의 값은\n$$\\dfrac{\\dfrac{\\sqrt{3}}{2} + 1}{-\\dfrac{\\sqrt{3}}{2} + 1} = \\dfrac{2 + \\sqrt{3}}{2 - \\sqrt{3}} = \\dfrac{(2 + \\sqrt{3})^2}{(2 - \\sqrt{3})(2 + \\sqrt{3})} = 4 + 4\\sqrt{3} + 3 = 7 + 4\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반각의 삼각비 값을 각 변환으로 구한 뒤 분모를 유리화해 계산하는 순수 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 삼각함수 값을 √3/2, 1, -√3/2로 구하고 분모 유리화로 7+4√3을 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환으로 세 삼각함수의 값을 구한 뒤 분모를 유리화하여 7+4√3을 구하는 1단계 문항이다.",
    "primaryMethod": "(√3/2+1)/(-√3/2+1) = (2+√3)/(2-√3)을 유리화해 7+4√3을 구한다.",
    "decisiveStep": "sin(4π/3)=-√3/2의 음의 부호를 정확히 구해 분모가 2-√3임을 확인하고 유리화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 16,
    "sourceQid": "P146-Q11",
    "sourceLocation": "P146 #11",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
      "각변환"
    ],
    "content": "$\\cos^2\\dfrac{\\pi}{16} + \\cos^2\\dfrac{3}{16}\\pi + \\cos^2\\dfrac{5}{16}\\pi + \\cos^2\\dfrac{7}{16}\\pi$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$\\cos\\left(\\dfrac{\\pi}{2} - \\theta\\right) = \\sin\\theta$이므로\n$$\\cos\\dfrac{7}{16}\\pi = \\cos\\left(\\dfrac{\\pi}{2} - \\dfrac{\\pi}{16}\\right) = \\sin\\dfrac{\\pi}{16}, \\qquad \\cos\\dfrac{5}{16}\\pi = \\cos\\left(\\dfrac{\\pi}{2} - \\dfrac{3}{16}\\pi\\right) = \\sin\\dfrac{3}{16}\\pi$$\n따라서 구하는 식의 값은\n$$\\begin{aligned}\n&\\left(\\cos^2\\dfrac{\\pi}{16} + \\cos^2\\dfrac{7}{16}\\pi\\right) + \\left(\\cos^2\\dfrac{3}{16}\\pi + \\cos^2\\dfrac{5}{16}\\pi\\right) \\\\\n&= \\left(\\cos^2\\dfrac{\\pi}{16} + \\sin^2\\dfrac{\\pi}{16}\\right) + \\left(\\cos^2\\dfrac{3}{16}\\pi + \\sin^2\\dfrac{3}{16}\\pi\\right) \\\\\n&= 1 + 1 = 2\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여각 공식 cos(π/2-θ)=sinθ와 삼각함수 제곱합 공식을 적용하는 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "7π/16과 π/16, 5π/16과 3π/16의 합이 π/2임을 이용해 1+1=2를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 π/2인 두 각끼리 짝지어 cos(π/2-θ)=sinθ와 cos^2θ+sin^2θ=1을 적용해 2를 구하는 1단계 문항이다.",
    "primaryMethod": "cos(7π/16)=sin(π/16), cos(5π/16)=sin(3π/16)으로 짝지어 1+1=2를 구한다.",
    "decisiveStep": "두 각의 합이 8π/16=π/2가 되는 대칭 쌍을 찾아 여각 공식을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 17,
    "sourceQid": "P146-Q12",
    "sourceLocation": "P146 #12",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
      "삼각함수최대최소",
      "절댓값"
    ],
    "content": "함수 $y = a|\\sin x - 1| + b$의 최댓값이 $9$, 최솟값이 $-1$일 때, 상수 $a$, $b$에 대하여 $a + b$의 값은? (단, $a > 0$)",
    "choices": [
      "$4$",
      "$2$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$-1 \\le \\sin x \\le 1$이므로 $-2 \\le \\sin x - 1 \\le 0$, 즉 $0 \\le |\\sin x - 1| \\le 2$이다.\n$a > 0$이므로\n$$0 \\le a|\\sin x - 1| \\le 2a \\implies b \\le a|\\sin x - 1| + b \\le 2a + b$$\n따라서 함수 $y = a|\\sin x - 1| + b$의 최댓값은 $2a + b$, 최솟값은 $b$이므로\n$$2a + b = 9, \\qquad b = -1$$\n두 식을 연립하여 풀면 $a = 5$, $b = -1$이므로 $a + b = 5 + (-1) = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차 삼각함수의 최댓값과 최솟값 조건으로 미정계수 a, b를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "0<=|sinx-1|<=2 범위에서 2a+b=9, b=-1을 연립해 a=5, b=-1을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0<=|sinx-1|<=2 부등식으로부터 최댓값 2a+b=9와 최솟값 b=-1을 구해 a+b=4를 계산하는 1단계 문항이다.",
    "primaryMethod": "0<=|sinx-1|<=2에서 b=-1, 2a+b=9를 구해 a=5, a+b=4를 계산한다.",
    "decisiveStep": "sinx-1의 범위 [-2, 0]에 절댓값을 씌우면 최솟값이 0, 최댓값이 2가 됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 18,
    "sourceQid": "P146-Q13",
    "sourceLocation": "P146 #13",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수최대최소",
      "치환"
    ],
    "content": "$0 \\le x \\le 2\\pi$에서 함수 $y = \\sin^2 x - \\cos x + 2$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은?",
    "choices": [
      "$\\dfrac{13}{4}$",
      "$3$",
      "$\\dfrac{15}{4}$",
      "$4$",
      "$\\dfrac{17}{4}$"
    ],
    "answer": "①",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$이므로\n$$y = (1 - \\cos^2 x) - \\cos x + 2 = -\\cos^2 x - \\cos x + 3$$\n이때 $\\cos x = t$로 놓으면 $0 \\le x \\le 2\\pi$에서 $-1 \\le t \\le 1$이고\n$$y = -t^2 - t + 3 = -\\left(t + \\dfrac{1}{2}\\right)^2 + \\dfrac{13}{4}$$\n$-1 \\le t \\le 1$일 때, 이 이차함수는 $t = -\\dfrac{1}{2}$일 때 최댓값 $\\dfrac{13}{4}$, $t = 1$일 때 최솟값 $1$을 갖는다.\n따라서 $M = \\dfrac{13}{4}$, $m = 1$이므로 $Mm = \\dfrac{13}{4} \\times 1 = \\dfrac{13}{4}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "cosx=t 치환으로 닫힌구간 [-1, 1]에서 이차함수의 최댓값과 최솟값을 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.4,
        1.4
      ],
      "yRange": [
        -0.5,
        3.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-t^2 - t + 3",
          "domain": [
            -1,
            1
          ],
          "style": "solid",
          "label": "y=-t^2-t+3"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": -0.5,
          "y": 3.25,
          "style": "filled",
          "label": "(-1/2, 13/4)"
        },
        {
          "x": 1,
          "y": 1,
          "style": "filled",
          "label": "(1, 1)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin^2x=1-cos^2x로 통일해 cosx=t(-1<=t<=1)로 치환한 이차함수의 최대·최소 곱을 구하는 2단계 문항이다.",
    "primaryMethod": "y=-(t+1/2)^2+13/4(-1<=t<=1)에서 t=-1/2일 때 M=13/4, t=1일 때 m=1을 구해 Mm=13/4를 얻는다.",
    "decisiveStep": "축 t=-1/2이 [-1, 1] 안에 포함되므로 최댓값은 꼭짓점에서, 최솟값은 더 먼 끝점 t=1에서 나옴을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 19,
    "sourceQid": "P146-Q14",
    "sourceLocation": "P146 #14",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수최대최소",
      "유리함수"
    ],
    "content": "함수 $y = \\dfrac{\\sin x - a}{\\sin x + 2}$의 최댓값이 $-2$일 때, 최솟값은? (단, $a > 0$)",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "②",
    "solution": "$\\sin x = t$로 놓으면 $-1 \\le t \\le 1$이고\n$$y = \\dfrac{t - a}{t + 2} = \\dfrac{(t + 2) - (a + 2)}{t + 2} = -\\dfrac{a + 2}{t + 2} + 1$$\n$a > 0$에서 $-(a + 2) < 0$이므로 $-1 \\le t \\le 1$에서 $t$의 값이 증가하면 $y$의 값도 증가한다.\n따라서 $t = 1$일 때 최댓값 $\\dfrac{1 - a}{3}$을 갖고, $t = -1$일 때 최솟값 $\\dfrac{-1 - a}{1} = -1 - a$를 갖는다.\n최댓값이 $-2$이므로\n$$\\dfrac{1 - a}{3} = -2 \\implies 1 - a = -6 \\implies a = 7$$\n그러므로 구하는 최솟값은 $-1 - 7 = -8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "sinx=t 치환으로 [-1, 1] 구간에서 유리함수의 미정계수 a와 최솟값을 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2.8,
        1.5
      ],
      "yRange": [
        -9,
        2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(t - 7)/(t + 2)",
          "domain": [
            -1.2,
            1.2
          ],
          "style": "solid",
          "label": "y=(t-a)/(t+2)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": -2,
          "style": "dashed",
          "label": "t=-2"
        },
        {
          "type": "horizontal",
          "y": 1,
          "style": "dashed",
          "label": "y=1"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": -8,
          "style": "filled",
          "label": "(-1, -8)"
        },
        {
          "x": 1,
          "y": -2,
          "style": "filled",
          "label": "(1, -2)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sinx=t(-1<=t<=1) 치환 후 a>0 조건으로 유리함수의 단조증가를 판별해 a=7과 최솟값 -8을 구하는 2단계 문항이다.",
    "primaryMethod": "y=-(a+2)/(t+2)+1이 증가함수이므로 t=1에서 (1-a)/3=-2로부터 a=7, t=-1에서 최솟값 -8을 구한다.",
    "decisiveStep": "표준형 -(a+2)/(t+2)+1에서 a>0이므로 비례상수 음수로 인해 [-1, 1]에서 단조증가함을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 20,
    "sourceQid": "P146-Q15",
    "sourceLocation": "P146 #15",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "탄젠트"
    ],
    "content": "$-\\pi < x < \\pi$일 때, 방정식 $\\tan 2x - \\sqrt{3} = 0$의 실근 중 가장 큰 근과 가장 작은 근의 차는?",
    "choices": [
      "$\\dfrac{3}{2}\\pi$",
      "$\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$\\dfrac{5}{3}\\pi$",
      "$2\\pi$"
    ],
    "answer": "①",
    "solution": "$\\tan 2x - \\sqrt{3} = 0$에서 $\\tan 2x = \\sqrt{3}$이다.\n$2x = t$로 놓으면 $-\\pi < x < \\pi$에서 $-2\\pi < 2x < 2\\pi$, 즉 $-2\\pi < t < 2\\pi$이고 $\\tan t = \\sqrt{3}$이다.\n$-2\\pi < t < 2\\pi$에서 함수 $y = \\tan t$의 그래프와 직선 $y = \\sqrt{3}$의 교점의 $t$좌표는\n$$t = -\\dfrac{5}{3}\\pi,\\quad -\\dfrac{2}{3}\\pi,\\quad \\dfrac{\\pi}{3},\\quad \\dfrac{4}{3}\\pi$$\n이므로\n$$2x = -\\dfrac{5}{3}\\pi \\quad \\text{또는} \\quad 2x = -\\dfrac{2}{3}\\pi \\quad \\text{또는} \\quad 2x = \\dfrac{\\pi}{3} \\quad \\text{또는} \\quad 2x = \\dfrac{4}{3}\\pi$$\n즉, $x = -\\dfrac{5}{6}\\pi,\\, -\\dfrac{\\pi}{3},\\, \\dfrac{\\pi}{6},\\, \\dfrac{2}{3}\\pi$이다.\n따라서 가장 큰 근과 가장 작은 근의 차는 $\\dfrac{2}{3}\\pi - \\left(-\\dfrac{5}{6}\\pi\\right) = \\dfrac{3}{2}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트 일차 방정식 tan2x=√3의 모든 실근을 치환 범위 (-2π, 2π)에서 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -6.5,
        6.5
      ],
      "yRange": [
        -3,
        3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "tan(t)",
          "domain": [
            -6.283,
            -4.85
          ],
          "style": "solid",
          "label": "y=tan t"
        },
        {
          "expr": "tan(t)",
          "domain": [
            -4.57,
            -1.71
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "tan(t)",
          "domain": [
            -1.43,
            1.43
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "tan(t)",
          "domain": [
            1.71,
            4.57
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "tan(t)",
          "domain": [
            4.85,
            6.283
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 1.732,
          "style": "solid",
          "label": "y=√3"
        }
      ],
      "points": [
        {
          "x": -5.236,
          "y": 1.732,
          "style": "filled",
          "label": "-5π/3"
        },
        {
          "x": -2.094,
          "y": 1.732,
          "style": "filled",
          "label": "-2π/3"
        },
        {
          "x": 1.047,
          "y": 1.732,
          "style": "filled",
          "label": "π/3"
        },
        {
          "x": 4.189,
          "y": 1.732,
          "style": "filled",
          "label": "4π/3"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2x=t(-2π<t<2π) 치환 후 tant=√3의 네 실근을 구해 가장 큰 근과 가장 작은 근의 차를 구하는 2단계 문항이다.",
    "primaryMethod": "t=-5π/3, -2π/3, π/3, 4π/3에서 x=-5π/6, -π/3, π/6, 2π/3을 얻어 차 3π/2를 계산한다.",
    "decisiveStep": "치환 범위 (-2π, 2π)에 들어가는 주기 π 간격의 네 실근을 빠짐없이 구해 양 끝 근의 차를 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 21,
    "sourceQid": "P146-Q16",
    "sourceLocation": "P146 #16",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "이차식"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\cos^2 x - 3\\sin^2 x = 0$의 모든 실근의 합은?",
    "choices": [
      "$2\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$3\\pi$",
      "$\\dfrac{7}{2}\\pi$",
      "$4\\pi$"
    ],
    "answer": "⑤",
    "solution": "$\\cos^2 x = 1 - \\sin^2 x$이므로 주어진 방정식은\n$$(1 - \\sin^2 x) - 3\\sin^2 x = 0 \\implies 4\\sin^2 x = 1 \\implies \\sin x = \\pm\\dfrac{1}{2}$$\n(i) $\\sin x = \\dfrac{1}{2}$일 때, $0 \\le x < 2\\pi$이므로 $x = \\dfrac{\\pi}{6}$ 또는 $x = \\dfrac{5}{6}\\pi$\n(ii) $\\sin x = -\\dfrac{1}{2}$일 때, $0 \\le x < 2\\pi$이므로 $x = \\dfrac{7}{6}\\pi$ 또는 $x = \\dfrac{11}{6}\\pi$\n(i), (ii)에서 구하는 모든 실근의 합은\n$$\\dfrac{\\pi}{6} + \\dfrac{5}{6}\\pi + \\dfrac{7}{6}\\pi + \\dfrac{11}{6}\\pi = \\dfrac{24}{6}\\pi = 4\\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 삼각방정식 cos^2x-3sin^2x=0의 모든 실근의 합을 구하는 순수 수식 문항이므로 발문 그림이 불필요함."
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
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.5,
          "style": "solid",
          "label": "y=1/2"
        },
        {
          "type": "horizontal",
          "y": -0.5,
          "style": "solid",
          "label": "y=-1/2"
        }
      ],
      "points": [
        {
          "x": 0.5236,
          "y": 0.5,
          "style": "filled",
          "label": "π/6"
        },
        {
          "x": 2.618,
          "y": 0.5,
          "style": "filled",
          "label": "5π/6"
        },
        {
          "x": 3.6652,
          "y": -0.5,
          "style": "filled",
          "label": "7π/6"
        },
        {
          "x": 5.7596,
          "y": -0.5,
          "style": "filled",
          "label": "11π/6"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos^2x=1-sin^2x를 대입해 sinx=±1/2의 네 실근을 [0, 2π)에서 구하고 모두 더하는 2단계 문항이다.",
    "primaryMethod": "4sin^2x=1에서 sinx=±1/2을 얻어 π/6, 5π/6, 7π/6, 11π/6의 합 4π를 구한다.",
    "decisiveStep": "sin^2x=1/4에서 양의 값 1/2과 음의 값 -1/2을 모두 취해 4개의 실근을 빠짐없이 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  }
];
