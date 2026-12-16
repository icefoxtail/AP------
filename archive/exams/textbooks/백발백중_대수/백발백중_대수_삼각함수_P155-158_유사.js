window.examTitle = "백발백중 대수(상) 삼각함수 P155-158 유사 22문항";
window.examDisplayTitle = "백발백중 대수(상) 삼각함수 (P155~158) 1:1 유사문항 22제";
window.examMeta = {
  "stem": "백발백중_대수_삼각함수_P155-158_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P155-158",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 22,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P155-Q07",
    "sourceLocation": "P155 #07",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "동경일치",
      "각변환"
    ],
    "content": "$0 < \\theta < 2\\pi$인 각 $\\theta$가 다음 조건을 만족시킬 때, $\\sin(\\pi - \\theta) + \\cos\\left(\\dfrac{3}{2}\\pi + \\theta\\right)$의 값은?\\n\\n(가) $\\sin\\theta < 0$, $\\cos\\theta < 0$\\n(나) 각 $2\\theta$를 나타내는 동경과 각 $5\\theta$를 나타내는 동경이 서로 일치한다.",
    "choices": [
      "$-\\sqrt{2}$",
      "$0$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$-\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$0 < \\theta < 2\\pi$이고 조건 (가)에서 $\\theta$는 제$3$사분면의 각이므로\n$$\\pi < \\theta < \\dfrac{3}{2}\\pi$$\n조건 (나)에서 $5\\theta - 2\\theta = 2n\\pi$ ($n$은 정수)이므로 $3\\theta = 2n\\pi \\implies \\theta = \\dfrac{2}{3}n\\pi$이다.\n이때 $\\pi < \\dfrac{2}{3}n\\pi < \\dfrac{3}{2}\\pi$에서 $\\dfrac{3}{2} < n < \\dfrac{9}{4}$이고 $n$은 정수이므로 $n = 2$, 즉 $\\theta = \\dfrac{4}{3}\\pi$이다.\n따라서 구하는 식의 값은\n$$\\sin(\\pi - \\theta) + \\cos\\left(\\dfrac{3}{2}\\pi + \\theta\\right) = \\sin\\theta + \\sin\\theta = 2\\sin\\theta = 2\\sin\\dfrac{4}{3}\\pi = 2\\sin\\left(\\pi + \\dfrac{\\pi}{3}\\right) = -2\\sin\\dfrac{\\pi}{3} = -\\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사분면 부호 조건과 동경 일치 조건으로 θ를 구한 뒤 각 변환으로 식의 값을 계산하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3θ=2nπ와 π<θ<3π/2에서 θ=4π/3을 구하고 sin(π-θ)+cos(3π/2+θ)=2sinθ에 대입하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면 조건과 동경 일치 조건 5θ-2θ=2nπ로 θ=4π/3을 확정한 뒤 각 변환을 적용하는 2단계 문항이다.",
    "primaryMethod": "θ=2nπ/3(π<θ<3π/2)에서 θ=4π/3을 구하고 sin(π-θ)+cos(3π/2+θ)=2sinθ=-√3을 계산한다.",
    "decisiveStep": "두 동경 일치 조건 3θ=2nπ를 제3사분면 범위 (π, 3π/2)에 대입해 n=2를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 2,
    "sourceQid": "P155-Q08",
    "sourceLocation": "P155 #08",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "직선기울기"
    ],
    "content": "직선 $y = ax + 2$가 $x$축의 양의 방향과 이루는 각의 크기를 $\\theta$라 할 때, $\\dfrac{\\sin(2\\pi - \\theta)}{\\cos(\\pi + \\theta)} - \\dfrac{\\cos\\left(\\dfrac{\\pi}{2} + \\theta\\right)}{\\sin\\left(\\dfrac{\\pi}{2} - \\theta\\right)} = 6$을 만족시키는 상수 $a$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "직선 $y = ax + 2$가 $x$축의 양의 방향과 이루는 각의 크기가 $\\theta$이므로 $a = \\tan\\theta$이다.\n주어진 등식의 좌변을 각 변환 공식으로 간단히 하면\n$$\\dfrac{\\sin(2\\pi - \\theta)}{\\cos(\\pi + \\theta)} - \\dfrac{\\cos\\left(\\dfrac{\\pi}{2} + \\theta\\right)}{\\sin\\left(\\dfrac{\\pi}{2} - \\theta\\right)} = \\dfrac{-\\sin\\theta}{-\\cos\\theta} - \\dfrac{-\\sin\\theta}{\\cos\\theta} = \\tan\\theta + \\tan\\theta = 2\\tan\\theta$$\n따라서 $2\\tan\\theta = 6$이므로 $\\tan\\theta = 3$, 즉 $a = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 기울기 a=tanθ와 각 변환 공식을 결합해 상수 a를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌변을 2tanθ로 간단히 한 뒤 2tanθ=6으로부터 a=3을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기 a=tanθ임을 파악하고 각 변환식으로 2tanθ=6을 풀어 a=3을 구하는 1단계 문항이다.",
    "primaryMethod": "각 변환으로 좌변을 2tanθ=6으로 정리해 a=tanθ=3을 구한다.",
    "decisiveStep": "직선 y=ax+2가 x축 양의 방향과 이루는 각 θ에 대해 기울기 a=tanθ임을 연결하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 3,
    "sourceQid": "P155-Q09",
    "sourceLocation": "P155 #09",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "대칭성"
    ],
    "content": "$-3 \\le x \\le 6$에서 함수 $y = \\sin\\dfrac{\\pi}{2}x$의 그래프와 직선 $y = \\dfrac{3}{4}$의 교점의 $x$좌표를 작은 것부터 차례로 $a$, $b$, $c$, $d$, $e$라 할 때, $\\sin\\left\\{\\dfrac{\\pi}{2}(a + b + c + d + e)\\right\\}$의 값은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{3}{4}$",
      "$\\dfrac{3}{4}$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\sin\\dfrac{\\pi}{2}x$의 주기는 $\\dfrac{2\\pi}{\\dfrac{\\pi}{2}} = 4$이므로 그래프에서 두 점 $\\left(b,\\, \\dfrac{3}{4}\\right)$, $\\left(c,\\, \\dfrac{3}{4}\\right)$은 직선 $x = 1$에 대하여 대칭이고, 두 점 $\\left(d,\\, \\dfrac{3}{4}\\right)$, $\\left(e,\\, \\dfrac{3}{4}\\right)$은 직선 $x = 5$에 대하여 대칭이다.\n따라서 $\\dfrac{b + c}{2} = 1$, $\\dfrac{d + e}{2} = 5$에서 $b + c = 2$, $d + e = 10$이다.\n그러므로\n$$\\sin\\left\\{\\dfrac{\\pi}{2}(a + b + c + d + e)\\right\\} = \\sin\\left\\{\\dfrac{\\pi}{2}(a + 12)\\right\\} = \\sin\\left(\\dfrac{\\pi}{2}a + 6\\pi\\right) = \\sin\\dfrac{\\pi}{2}a = \\dfrac{3}{4}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3.4,
        6.4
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
          "expr": "sin(pi*x/2)",
          "domain": [
            -3,
            6
          ],
          "style": "solid",
          "label": "y=sin(πx/2)"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.75,
          "style": "solid",
          "label": "y=3/4"
        }
      ],
      "points": [
        {
          "x": -2.54,
          "y": 0.75,
          "style": "filled",
          "label": "a"
        },
        {
          "x": 0.54,
          "y": 0.75,
          "style": "filled",
          "label": "b"
        },
        {
          "x": 1.46,
          "y": 0.75,
          "style": "filled",
          "label": "c"
        },
        {
          "x": 4.54,
          "y": 0.75,
          "style": "filled",
          "label": "d"
        },
        {
          "x": 5.46,
          "y": 0.75,
          "style": "filled",
          "label": "e"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭축 x=1과 x=5를 이용해 b+c=2, d+e=10을 구하고 주기성으로 sin(πa/2)를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=sin(πx/2)와 y=3/4의 다섯 교점 중 b+c=2, d+e=10을 대칭축으로 구해 주기성으로 3/4을 얻는 2단계 문항이다.",
    "primaryMethod": "b+c=2, d+e=10에서 sin{(π/2)(a+12)}=sin(πa/2+6π)=sin(πa/2)=3/4을 구한다.",
    "decisiveStep": "교점 (b,c)와 (d,e)의 대칭축이 각각 x=1, x=5임을 읽어 b+c+d+e=12가 6π의 위상차를 만듦을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 4,
    "sourceQid": "P155-Q10",
    "sourceLocation": "P155 #10",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "지수법칙"
    ],
    "content": "$3^{\\sin^2 1^\\circ} \\times 3^{\\sin^2 2^\\circ} \\times 3^{\\sin^2 3^\\circ} \\times \\cdots \\times 3^{\\sin^2 90^\\circ} = 3^k$일 때, 상수 $k$의 값은?",
    "choices": [
      "$\\dfrac{89}{2}$",
      "$45$",
      "$46$",
      "$\\dfrac{91}{2}$",
      "$\\dfrac{93}{2}$"
    ],
    "answer": "④",
    "solution": "$\\sin(90^\\circ - \\theta) = \\cos\\theta$이므로\n$$\\sin 89^\\circ = \\cos 1^\\circ,\\quad \\sin 88^\\circ = \\cos 2^\\circ,\\quad \\dots,\\quad \\sin 46^\\circ = \\cos 44^\\circ$$\n따라서 지수의 합은\n$$\\begin{aligned}\n&\\sin^2 1^\\circ + \\sin^2 2^\\circ + \\cdots + \\sin^2 89^\\circ + \\sin^2 90^\\circ \\\\\n&= (\\sin^2 1^\\circ + \\cos^2 1^\\circ) + (\\sin^2 2^\\circ + \\cos^2 2^\\circ) + \\cdots + (\\sin^2 44^\\circ + \\cos^2 44^\\circ) + \\sin^2 45^\\circ + \\sin^2 90^\\circ \\\\\n&= \\underbrace{1 + 1 + \\cdots + 1}_{44\\text{개}} + \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 + 1^2 = 44 + \\dfrac{1}{2} + 1 = \\dfrac{91}{2}\n\\end{aligned}$$\n그러므로 $3^{\\sin^2 1^\\circ} \\times 3^{\\sin^2 2^\\circ} \\times \\cdots \\times 3^{\\sin^2 90^\\circ} = 3^{\\frac{91}{2}}$에서 $k = \\dfrac{91}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙으로 지수의 삼각함수 제곱합을 구하고 여각 공식으로 계산하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1°~89°를 44쌍의 1과 sin^2 45°, sin^2 90°로 묶어 지수 합 91/2를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 3인 거듭제곱의 곱을 지수법칙으로 지수 합으로 바꾸고 여각 공식으로 91/2를 구하는 2단계 문항이다.",
    "primaryMethod": "지수의 합이 44+1/2+1=91/2임을 여각 공식 sin(90°-θ)=cosθ로 구해 k=91/2를 얻는다.",
    "decisiveStep": "거듭제곱의 곱을 지수법칙으로 지수들의 합으로 전환한 뒤 sin^2 45°와 sin^2 90°를 별도로 더하는 단계",
    "crossConceptKeys": [
      "H22-A-01-EXPONENT_LOG"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 5,
    "sourceQid": "P155-Q11",
    "sourceLocation": "P155 #11",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "각변환",
      "최대최소"
    ],
    "content": "함수 $y = a\\sin x + \\cos\\left(\\dfrac{5}{2}\\pi - x\\right) + b$의 최댓값이 $8$, 최솟값이 $-2$일 때, 상수 $a$, $b$에 대하여 $ab$의 값은? (단, $a > -1$)",
    "choices": [
      "$8$",
      "$12$",
      "$10$",
      "$15$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$\\cos\\left(\\dfrac{5}{2}\\pi - x\\right) = \\cos\\left(2\\pi + \\dfrac{\\pi}{2} - x\\right) = \\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x$이므로\n$$y = a\\sin x + \\sin x + b = (a + 1)\\sin x + b$$\n이 함수의 최댓값이 $8$, 최솟값이 $-2$이고 $a > -1$, 즉 $a + 1 > 0$이므로\n$$a + 1 + b = 8, \\qquad -(a + 1) + b = -2$$\n두 식을 연립하여 풀면 $2b = 6 \\implies b = 3$, $a + 1 = 5 \\implies a = 4$이다.\n따라서 $ab = 4 \\times 3 = 12$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 후 일차 사인함수의 최댓값과 최솟값 조건으로 미정계수를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=(a+1)sinx+b에서 a+1+b=8, -(a+1)+b=-2를 연립해 a=4, b=3을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos(5π/2-x)=sinx로 통일해 (a+1)sinx+b의 최댓값·최솟값 연립방정식을 푸는 1단계 문항이다.",
    "primaryMethod": "y=(a+1)sinx+b(a+1>0)에서 a+1+b=8, -(a+1)+b=-2를 연립해 a=4, b=3, ab=12를 구한다.",
    "decisiveStep": "cos(5π/2-x)에서 2π를 빼고 cos(π/2-x)=sinx로 변환해 동류항 (a+1)sinx로 묶는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 6,
    "sourceQid": "P155-Q12",
    "sourceLocation": "P155 #12",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "각변환",
      "삼각함수최대최소"
    ],
    "content": "함수 $y = \\sin^2\\left(\\dfrac{\\pi}{2} - x\\right) + 4\\sin^2 x + 6\\cos(\\pi + x)$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은?",
    "choices": [
      "$12$",
      "$8$",
      "$10$",
      "$14$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$\\sin\\left(\\dfrac{\\pi}{2} - x\\right) = \\cos x$, $\\sin^2 x = 1 - \\cos^2 x$, $\\cos(\\pi + x) = -\\cos x$이므로\n$$y = \\cos^2 x + 4(1 - \\cos^2 x) - 6\\cos x = -3\\cos^2 x - 6\\cos x + 4$$\n이때 $\\cos x = t$로 놓으면 $-1 \\le t \\le 1$이고\n$$y = -3t^2 - 6t + 4 = -3(t + 1)^2 + 7$$\n$-1 \\le t \\le 1$에서 이 이차함수는 $t = -1$일 때 최댓값 $7$, $t = 1$일 때 최솟값 $-5$를 갖는다.\n따라서 $M = 7$, $m = -5$이므로 $M - m = 7 - (-5) = 12$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환과 치환으로 이차함수의 최댓값과 최솟값의 차를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.4,
        1.4
      ],
      "yRange": [
        -5.8,
        7.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-3*t^2 - 6*t + 4",
          "domain": [
            -1,
            1
          ],
          "style": "solid",
          "label": "y=-3t^2-6t+4"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": -1,
          "y": 7,
          "style": "filled",
          "label": "(-1, 7)"
        },
        {
          "x": 1,
          "y": -5,
          "style": "filled",
          "label": "(1, -5)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 후 cosx=t(-1<=t<=1)로 치환한 이차함수 -3(t+1)^2+7의 최댓값과 최솟값의 차를 구하는 2단계 문항이다.",
    "primaryMethod": "y=-3(t+1)^2+7(-1<=t<=1)에서 t=-1일 때 M=7, t=1일 때 m=-5, M-m=12를 구한다.",
    "decisiveStep": "sin(π/2-x)=cosx와 sin^2x=1-cos^2x로 모든 항을 cosx에 대한 식으로 통일하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 7,
    "sourceQid": "P156-Q13",
    "sourceLocation": "P156 #13",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "합성방정식"
    ],
    "content": "$0 \\le x < 2\\pi$에서 방정식 $\\sin(\\pi\\cos x) = 0$의 모든 근의 합은?",
    "choices": [
      "$\\pi$",
      "$2\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$3\\pi$",
      "$4\\pi$"
    ],
    "answer": "④",
    "solution": "$\\pi\\cos x = t$로 놓으면 $0 \\le x < 2\\pi$에서 $-1 \\le \\cos x \\le 1$, 즉 $-\\pi \\le \\pi\\cos x \\le \\pi$이므로 $-\\pi \\le t \\le \\pi$이고 $\\sin t = 0$이다.\n$-\\pi \\le t \\le \\pi$에서 $\\sin t = 0$을 만족시키는 $t$의 값은\n$$t = -\\pi \\quad \\text{또는} \\quad t = 0 \\quad \\text{또는} \\quad t = \\pi$$\n이므로 $\\pi\\cos x = -\\pi$ 또는 $\\pi\\cos x = 0$ 또는 $\\pi\\cos x = \\pi$, 즉\n$$\\cos x = -1 \\quad \\text{또는} \\quad \\cos x = 0 \\quad \\text{또는} \\quad \\cos x = 1$$\n$0 \\le x < 2\\pi$에서 각각의 해는\n(i) $\\cos x = -1$일 때 $x = \\pi$\n(ii) $\\cos x = 0$일 때 $x = \\dfrac{\\pi}{2}$ 또는 $x = \\dfrac{3}{2}\\pi$\n(iii) $\\cos x = 1$일 때 $x = 0$\n따라서 모든 근의 합은 $0 + \\dfrac{\\pi}{2} + \\pi + \\dfrac{3}{2}\\pi = 3\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 삼각방정식 sin(πcosx)=0을 내부 식 치환으로 푸는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t=πcosx∈[-π, π]에서 sint=0의 해 t=-π, 0, π를 구하고 각 cosx 값의 근을 합하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "πcosx=t∈[-π, π] 치환으로 sint=0의 세 값 -π, 0, π를 구해 4개의 근을 모두 더하는 3단계 문항이다.",
    "primaryMethod": "t=πcosx∈[-π, π]에서 sint=0의 해 t=-π, 0, π로부터 x=0, π/2, π, 3π/2의 합 3π를 구한다.",
    "decisiveStep": "내부 식 πcosx의 치역이 [-π, π]임을 이용해 sint=0의 해에 양 끝점 -π, π도 포함됨을 놓치지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 8,
    "sourceQid": "P156-Q14",
    "sourceLocation": "P156 #14",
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
      "이차식"
    ],
    "content": "다음 중 방정식 $2\\cos^2 x - 3\\cos x - 2 = 0$의 해가 아닌 것은? (단, $0 \\le x < 4\\pi$)",
    "choices": [
      "$\\dfrac{5}{3}\\pi$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$\\dfrac{8}{3}\\pi$",
      "$\\dfrac{10}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "$2\\cos^2 x - 3\\cos x - 2 = 0$에서 $(2\\cos x + 1)(\\cos x - 2) = 0$이다.\n이때 $-1 \\le \\cos x \\le 1$이므로 $\\cos x - 2 \\ne 0$이고, 따라서 $\\cos x = -\\dfrac{1}{2}$이다.\n$0 \\le x < 4\\pi$에서 $\\cos x = -\\dfrac{1}{2}$을 만족시키는 $x$의 값은\n$$x = \\dfrac{2}{3}\\pi,\\quad \\dfrac{4}{3}\\pi,\\quad \\dfrac{8}{3}\\pi,\\quad \\dfrac{10}{3}\\pi$$\n따라서 주어진 방정식의 해가 아닌 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 코사인방정식을 인수분해해 [0, 4π) 구간 내 해가 아닌 보기를 고르는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        12.9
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
          "expr": "cos(x)",
          "domain": [
            0,
            12.566
          ],
          "style": "solid",
          "label": "y=cos x"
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
        },
        {
          "x": 8.378,
          "y": -0.5,
          "style": "filled",
          "label": "8π/3"
        },
        {
          "x": 10.472,
          "y": -0.5,
          "style": "filled",
          "label": "10π/3"
        }
      ]
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 코사인방정식을 인수분해해 cosx=-1/2의 2주기 구간 해 4개를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "(2cosx+1)(cosx-2)=0에서 cosx=-1/2의 4개 해를 구해 5π/3이 아님을 확인한다.",
    "decisiveStep": "cosx-2=0은 -1<=cosx<=1 범위에서 해가 없음을 확인하고 2주기 [0, 4π)의 4개 해를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 9,
    "sourceQid": "P156-Q15",
    "sourceLocation": "P156 #15",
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
      "각변환",
      "삼각부등식"
    ],
    "content": "$0 \\le x < 2\\pi$일 때, 부등식 $2\\cos^2\\left(\\dfrac{2}{3}\\pi - x\\right) + 3\\sin\\left(x - \\dfrac{\\pi}{6}\\right) - 2 > 0$의 해는?",
    "choices": [
      "$\\dfrac{\\pi}{6} < x < \\dfrac{5}{6}\\pi$",
      "$\\dfrac{\\pi}{3} < x < \\pi$",
      "$\\dfrac{\\pi}{2} < x < \\dfrac{7}{6}\\pi$",
      "$\\dfrac{2}{3}\\pi < x < \\dfrac{3}{2}\\pi$",
      "$\\dfrac{5}{6}\\pi < x < \\dfrac{3}{2}\\pi$"
    ],
    "answer": "②",
    "solution": "$x - \\dfrac{\\pi}{6} = \\theta$로 놓으면 $0 \\le x < 2\\pi$에서 $-\\dfrac{\\pi}{6} \\le \\theta < \\dfrac{11}{6}\\pi$이고 $x = \\theta + \\dfrac{\\pi}{6}$이다.\n이때 $\\dfrac{2}{3}\\pi - x = \\dfrac{2}{3}\\pi - \\left(\\theta + \\dfrac{\\pi}{6}\\right) = \\dfrac{\\pi}{2} - \\theta$이므로 주어진 부등식은\n$$2\\cos^2\\left(\\dfrac{\\pi}{2} - \\theta\\right) + 3\\sin\\theta - 2 > 0 \\implies 2\\sin^2\\theta + 3\\sin\\theta - 2 > 0$$\n$$(\\sin\\theta + 2)(2\\sin\\theta - 1) > 0$$\n$\\sin\\theta + 2 > 0$이므로 $2\\sin\\theta - 1 > 0 \\implies \\sin\\theta > \\dfrac{1}{2}$이다.\n$-\\dfrac{\\pi}{6} \\le \\theta < \\dfrac{11}{6}\\pi$에서 $\\sin\\theta > \\dfrac{1}{2}$의 해는 $\\dfrac{\\pi}{6} < \\theta < \\dfrac{5}{6}\\pi$이므로\n$$\\dfrac{\\pi}{6} < x - \\dfrac{\\pi}{6} < \\dfrac{5}{6}\\pi \\implies \\dfrac{\\pi}{3} < x < \\pi$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 각의 합이 π/2임을 이용해 θ 치환과 각 변환 후 이차 사인부등식을 푸는 문항이므로 발문 그림이 불필요함."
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
        "xLabel": "θ",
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
          "label": "y=sin θ"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.5,
          "style": "solid",
          "label": "y=1/2"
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
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 각의 합이 π/2임을 이용해 x-π/6=θ로 치환하고 2sin^2θ+3sinθ-2>0을 푸는 3단계 문항이다.",
    "primaryMethod": "θ=x-π/6에서 cos(2π/3-x)=sinθ를 얻어 sinθ>1/2의 해 π/6<θ<5π/6으로부터 π/3<x<π를 구한다.",
    "decisiveStep": "(2π/3-x)+(x-π/6)=π/2 관계를 포착해 x-π/6=θ 치환으로 cos 항을 sinθ로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 10,
    "sourceQid": "P156-Q16",
    "sourceLocation": "P156 #16",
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
      "삼각부등식",
      "이차식"
    ],
    "content": "$0 \\le x < \\pi$일 때, 부등식 $4\\sin^2\\left(2x + \\dfrac{\\pi}{3}\\right) - 3 < 0$의 해는 $\\alpha < x < \\beta$ 또는 $\\gamma < x < \\pi$이다. $\\alpha + \\beta + \\gamma$의 값은? (단, $\\alpha < \\beta < \\gamma$)",
    "choices": [
      "$\\dfrac{4}{3}\\pi$",
      "$\\pi$",
      "$\\dfrac{5}{3}\\pi$",
      "$2\\pi$",
      "$\\dfrac{7}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "$2x + \\dfrac{\\pi}{3} = t$로 놓으면 $0 \\le x < \\pi$에서 $\\dfrac{\\pi}{3} \\le t < \\dfrac{7}{3}\\pi$이다.\n$4\\sin^2 t - 3 < 0$에서 $\\sin^2 t < \\dfrac{3}{4}$이므로\n$$-\\dfrac{\\sqrt{3}}{2} < \\sin t < \\dfrac{\\sqrt{3}}{2}$$\n$\\dfrac{\\pi}{3} \\le t < \\dfrac{7}{3}\\pi$에서 이 부등식을 만족시키는 $t$의 값의 범위는\n$$\\dfrac{2}{3}\\pi < t < \\dfrac{4}{3}\\pi \\quad \\text{또는} \\quad \\dfrac{5}{3}\\pi < t < \\dfrac{7}{3}\\pi$$\n즉, $\\dfrac{2}{3}\\pi < 2x + \\dfrac{\\pi}{3} < \\dfrac{4}{3}\\pi$ 또는 $\\dfrac{5}{3}\\pi < 2x + \\dfrac{\\pi}{3} < \\dfrac{7}{3}\\pi$이므로\n$$\\dfrac{\\pi}{6} < x < \\dfrac{\\pi}{2} \\quad \\text{또는} \\quad \\dfrac{2}{3}\\pi < x < \\pi$$\n따라서 $\\alpha = \\dfrac{\\pi}{6}$, $\\beta = \\dfrac{\\pi}{2}$, $\\gamma = \\dfrac{2}{3}\\pi$이므로 $\\alpha + \\beta + \\gamma = \\dfrac{\\pi}{6} + \\dfrac{\\pi}{2} + \\dfrac{2}{3}\\pi = \\dfrac{4}{3}\\pi$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사잇값 삼각부등식 sin^2 t < 3/4을 치환 구간 [π/3, 7π/3)에서 푸는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0.5,
        7.6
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
            1.047,
            7.33
          ],
          "style": "solid",
          "label": "y=sin t"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.866,
          "style": "solid",
          "label": "y=√3/2"
        },
        {
          "type": "horizontal",
          "y": -0.866,
          "style": "solid",
          "label": "y=-√3/2"
        }
      ],
      "points": [
        {
          "x": 2.094,
          "y": 0.866,
          "style": "filled",
          "label": "2π/3"
        },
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
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2x+π/3=t∈[π/3, 7π/3) 치환 후 -√3/2<sint<√3/2의 두 해 구간을 구해 경계값을 합하는 3단계 문항이다.",
    "primaryMethod": "t∈[π/3, 7π/3)에서 2π/3<t<4π/3 또는 5π/3<t<7π/3을 얻어 π/6<x<π/2 또는 2π/3<x<π, 합 4π/3을 구한다.",
    "decisiveStep": "치환 구간 [π/3, 7π/3)에서 양 끝점의 사인값이 ±√3/2 경계와 일치하므로 두 개 구간만 남음을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 11,
    "sourceQid": "P156-Q17",
    "sourceLocation": "P156 #17",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "이차방정식근의부호",
      "삼각부등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2 - 4(\\cos\\theta)x + 6\\sin\\theta = 0$의 서로 다른 두 실근이 모두 양수가 되도록 하는 실수 $\\theta$의 값의 범위는? (단, $0 \\le \\theta \\le \\pi$)",
    "choices": [
      "$0 < \\theta < \\dfrac{\\pi}{3}$",
      "$0 < \\theta < \\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{6} < \\theta < \\dfrac{\\pi}{2}$",
      "$\\dfrac{\\pi}{3} < \\theta < \\dfrac{\\pi}{2}$",
      "$\\dfrac{5}{6}\\pi < \\theta < \\pi$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2 - 4(\\cos\\theta)x + 6\\sin\\theta = 0$이 서로 다른 두 양의 실근을 가져야 하므로 판별식을 $D$라 하면\n$$\\dfrac{D}{4} = (-2\\cos\\theta)^2 - 6\\sin\\theta > 0 \\implies 4(1 - \\sin^2\\theta) - 6\\sin\\theta > 0$$\n$$2\\sin^2\\theta + 3\\sin\\theta - 2 < 0 \\implies (\\sin\\theta + 2)(2\\sin\\theta - 1) < 0$$\n$\\sin\\theta + 2 > 0$이므로 $\\sin\\theta < \\dfrac{1}{2}$이다.\n또, 두 실근의 합과 곱이 모두 양수여야 하므로 근과 계수의 관계에 의하여\n$$(\\text{두 근의 합}) = 4\\cos\\theta > 0 \\implies \\cos\\theta > 0$$\n$$(\\text{두 근의 곱}) = 6\\sin\\theta > 0 \\implies \\sin\\theta > 0$$\n따라서 $0 < \\sin\\theta < \\dfrac{1}{2}$이고 $\\cos\\theta > 0$이며 $0 \\le \\theta \\le \\pi$이므로 구하는 $\\theta$의 값의 범위는 $0 < \\theta < \\dfrac{\\pi}{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 양근 조건(판별식, 합, 곱)을 연립 삼각부등식으로 푸는 문항이므로 발문 그림이 불필요함."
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
        "xLabel": "θ",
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
          "label": "y=sin θ"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.5,
          "style": "solid",
          "label": "y=1/2"
        }
      ],
      "points": [
        {
          "x": 0.5236,
          "y": 0.5,
          "style": "filled",
          "label": "π/6"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 D/4>0, 두 근의 합>0, 곱>0 세 조건을 모두 만족하는 θ의 공통 범위 0<θ<π/6을 구하는 3단계 문항이다.",
    "primaryMethod": "D/4>0에서 sinθ<1/2, 합·곱>0에서 cosθ>0, sinθ>0을 연립해 [0, π]에서 0<θ<π/6을 구한다.",
    "decisiveStep": "서로 다른 두 양의 실근 조건인 판별식·합·곱 세 부등식의 교집합에서 cosθ>0이 π/6<θ<π 구간을 제거함을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 12,
    "sourceQid": "P156-Q18",
    "sourceLocation": "P156 #18",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각부등식",
      "절대부등식"
    ],
    "content": "모든 실수 $\\theta$에 대하여 부등식 $\\cos^2\\theta + 4\\sin\\theta - a + 5 \\le 0$이 성립하도록 하는 실수 $a$의 최솟값은?",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$\\cos^2\\theta + 4\\sin\\theta - a + 5 \\le 0$에서 $(1 - \\sin^2\\theta) + 4\\sin\\theta - a + 5 \\le 0$이므로\n$$\\sin^2\\theta - 4\\sin\\theta + a - 6 \\ge 0$$\n이때 $\\sin\\theta = t$로 놓으면 $-1 \\le t \\le 1$이고 $t^2 - 4t + a - 6 \\ge 0$이 항상 성립해야 한다.\n$f(t) = t^2 - 4t + a - 6 = (t - 2)^2 + a - 10$이라 하면 $-1 \\le t \\le 1$에서 $f(t)$는 $t = 1$일 때 최솟값 $f(1) = 1 - 4 + a - 6 = a - 9$를 갖는다.\n따라서 $-1 \\le t \\le 1$에서 $f(t) \\ge 0$이 성립하려면 $a - 9 \\ge 0 \\implies a \\ge 9$여야 하므로 실수 $a$의 최솟값은 $9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대 삼각부등식이 항상 성립할 미정계수 a의 최솟값을 치환 이차함수의 최솟값으로 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(t)=(t-2)^2+a-10(-1<=t<=1)의 최솟값 f(1)=a-9>=0을 푸는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sinθ=t(-1<=t<=1) 치환 후 이차함수 f(t)의 최솟값 a-9>=0으로부터 a의 최솟값 9를 구하는 2단계 문항이다.",
    "primaryMethod": "f(t)=(t-2)^2+a-10(-1<=t<=1)의 최솟값 f(1)=a-9>=0에서 a>=9를 구한다.",
    "decisiveStep": "축 t=2가 치환 구간 [-1, 1] 밖에 있으므로 최솟값이 t=1에서 발생함을 확인해 a-9>=0을 세우는 단계",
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
    "sourceQid": "P157-Q19",
    "sourceLocation": "P157 #19",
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
      "각변환"
    ],
    "content": "두 함수 $y = \\sin(2\\pi x + 5\\pi)$, $y = \\cos\\left(\\dfrac{n}{2}\\pi + 2\\pi x\\right)$의 그래프가 일치하도록 하는 $15$ 이하의 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$15$",
      "$21$",
      "$24$",
      "$27$",
      "$28$"
    ],
    "answer": "⑤",
    "solution": "$y = \\sin(2\\pi x + 5\\pi) = \\sin(2\\pi x + \\pi) = -\\sin 2\\pi x$이다.\n이때 $\\cos\\left(\\dfrac{\\pi}{2} + A\\right) = -\\sin A$이므로 $\\cos\\left(\\dfrac{n}{2}\\pi + 2\\pi x\\right) = -\\sin 2\\pi x$가 성립하려면\n$$\\dfrac{n}{2}\\pi = 2k\\pi + \\dfrac{\\pi}{2} \\quad (k\\text{는 정수}) \\implies \\dfrac{n}{2} = 2k + \\dfrac{1}{2} \\implies n = 4k + 1$$\n$n$은 $15$ 이하의 자연수이므로 $1 \\le 4k + 1 \\le 15 \\implies 0 \\le k \\le \\dfrac{7}{2}$에서 정수 $k$는 $0,\\, 1,\\, 2,\\, 3$이다.\n따라서 $n = 1,\\, 5,\\, 9,\\, 13$이므로 모든 자연수 $n$의 값의 합은 $1 + 5 + 9 + 13 = 28$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수와 코사인함수의 그래프가 일치할 자연수 n의 조건을 각 변환과 주기성으로 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "cos(nπ/2+2πx)=-sin2πx가 성립할 n=4k+1을 구해 15 이하 자연수를 합하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin(2πx+5π)=-sin2πx와 cos(nπ/2+2πx)가 일치할 주기 조건 n=4k+1을 구해 15 이하 자연수를 더하는 2단계 문항이다.",
    "primaryMethod": "nπ/2=2kπ+π/2에서 n=4k+1을 얻어 15 이하 자연수 1, 5, 9, 13의 합 28을 구한다.",
    "decisiveStep": "cos(π/2+2πx)=-sin2πx가 2π 주기로 반복되므로 n/2가 2k+1/2 꼴이어야 함을 세우는 단계",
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
    "sourceQid": "P157-Q20",
    "sourceLocation": "P157 #20",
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
    "category": "삼각함수",
    "tags": [
      "각변환",
      "규칙성"
    ],
    "content": "중심이 점 $\\mathrm{O}$인 원을 $14$등분한 $14$개의 점을 차례로 $\\mathrm{P}_1$, $\\mathrm{P}_2$, $\\mathrm{P}_3$, $\\dots$, $\\mathrm{P}_{14}$라 하고 $\\angle\\mathrm{P}_1\\mathrm{OP}_2 = \\theta$라 할 때, $\\cos\\theta + \\cos 2\\theta + \\cos 3\\theta + \\cdots + \\cos 13\\theta$의 값은?",
    "choices": [
      "$-1$",
      "$-2$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$14\\theta = 2\\pi$이므로 $7\\theta = \\pi$이다.\n따라서 $\\cos 8\\theta = \\cos(7\\theta + \\theta) = \\cos(\\pi + \\theta) = -\\cos\\theta$이고, 같은 방법으로\n$$\\cos 9\\theta = -\\cos 2\\theta,\\quad \\cos 10\\theta = -\\cos 3\\theta,\\quad \\dots,\\quad \\cos 13\\theta = -\\cos 6\\theta$$\n또, $\\cos 7\\theta = \\cos\\pi = -1$이다.\n그러므로 구하는 식의 값은\n$$\\begin{aligned}\n\\cos\\theta + \\cos 2\\theta + \\cdots + \\cos 13\\theta\n&= (\\cos\\theta + \\cos 2\\theta + \\cdots + \\cos 6\\theta) + \\cos 7\\theta + (-\\cos 6\\theta - \\cdots - \\cos\\theta) \\\\\n&= \\cos 7\\theta = -1\n\\end{aligned}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원주 14등분 반복 점과 생략 기호(...) 포함 도형으로 엔진 미지원임."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "7θ=π 성질로 6쌍의 코사인 항을 소거하고 cos7θ=-1을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 14등분 각 θ=2π/14에서 7θ=π를 이용해 대칭항을 소거하고 cos7θ=-1만 남는 2단계 문항이다.",
    "primaryMethod": "7θ=π에서 cos(7+k)θ=-coskθ(k=1..6)로 소거해 cos7θ=-1만 남음을 구한다.",
    "decisiveStep": "14항 중 cos14θ가 빠졌으므로 cos7θ=-1이 쌍을 이루지 않고 남음을 파악하는 단계",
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
    "sourceQid": "P157-Q21",
    "sourceLocation": "P157 #21",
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
      "삼각함수그래프",
      "대칭성"
    ],
    "content": "함수 $y = \\sin 3x$ ($0 \\le x \\le \\dfrac{2}{3}\\pi$)의 그래프가 직선 $y = \\dfrac{4}{5}$와 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 직선 $y = -\\dfrac{4}{5}$와 만나는 두 점을 각각 $\\mathrm{C}$, $\\mathrm{D}$라 하자. 네 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$의 $x$좌표를 각각 $\\alpha$, $\\beta$, $\\gamma$, $\\delta$라 할 때, $\\alpha + 2\\beta + 2\\gamma + \\delta = k\\pi$이다. 실수 $k$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $\\alpha < \\beta < \\gamma < \\delta$)",
    "choices": [],
    "answer": "$2$",
    "solution": "함수 $y = \\sin 3x$의 주기는 $\\dfrac{2}{3}\\pi$이므로 그래프에서 두 점 $\\mathrm{A}\\left(\\alpha,\\, \\dfrac{4}{5}\\right)$, $\\mathrm{B}\\left(\\beta,\\, \\dfrac{4}{5}\\right)$는 직선 $x = \\dfrac{\\pi}{6}$에 대하여 대칭이다.\n$$\\dfrac{\\alpha + \\beta}{2} = \\dfrac{\\pi}{6} \\implies \\alpha + \\beta = \\dfrac{\\pi}{3}$$\n또, 두 점 $\\mathrm{B}\\left(\\beta,\\, \\dfrac{4}{5}\\right)$, $\\mathrm{C}\\left(\\gamma,\\, -\\dfrac{4}{5}\\right)$는 점 $\\left(\\dfrac{\\pi}{3},\\, 0\\right)$에 대하여 대칭이므로\n$$\\dfrac{\\beta + \\gamma}{2} = \\dfrac{\\pi}{3} \\implies \\beta + \\gamma = \\dfrac{2}{3}\\pi$$\n같은 방법으로 두 점 $\\mathrm{C}\\left(\\gamma,\\, -\\dfrac{4}{5}\\right)$, $\\mathrm{D}\\left(\\delta,\\, -\\dfrac{4}{5}\\right)$는 직선 $x = \\dfrac{\\pi}{2}$에 대하여 대칭이므로\n$$\\dfrac{\\gamma + \\delta}{2} = \\dfrac{\\pi}{2} \\implies \\gamma + \\delta = \\pi$$\n따라서\n$$\\alpha + 2\\beta + 2\\gamma + \\delta = (\\alpha + \\beta) + (\\beta + \\gamma) + (\\gamma + \\delta) = \\dfrac{\\pi}{3} + \\dfrac{2}{3}\\pi + \\pi = 2\\pi$$\n따라서 $k = 2$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.15,
        2.25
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
          "expr": "sin(3*x)",
          "domain": [
            0,
            2.094
          ],
          "style": "solid",
          "label": "y=sin 3x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.8,
          "style": "solid",
          "label": "y=4/5"
        },
        {
          "type": "horizontal",
          "y": -0.8,
          "style": "solid",
          "label": "y=-4/5"
        }
      ],
      "points": [
        {
          "x": 0.309,
          "y": 0.8,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 0.738,
          "y": 0.8,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 1.356,
          "y": -0.8,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 1.785,
          "y": -0.8,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 선대칭축 x=π/6, x=π/2와 점대칭 중심 (π/3, 0)을 이용해 세 쌍의 합을 더하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=sin3x의 선대칭축 x=π/6, x=π/2와 점대칭 중심 (π/3, 0)을 모두 활용해 α+2β+2γ+δ=2π를 구하는 3단계 서답형 문항이다.",
    "primaryMethod": "α+β=π/3, β+γ=2π/3, γ+δ=π를 모두 더해 2π를 얻고 k=2를 구한다.",
    "decisiveStep": "α+2β+2γ+δ를 (α+β)+(β+γ)+(γ+δ)로 분해해 선대칭과 점대칭을 동시에 적용하는 단계",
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
    "sourceQid": "P157-Q22",
    "sourceLocation": "P157 #22",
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
      "삼각방정식",
      "실생활"
    ],
    "content": "골프공이 날아가는 방향과 지면이 이루는 각의 크기를 $\\theta$(라디안)라 하고 초속 $v\\,\\mathrm{m}$로 날아가는 골프공의 수평 이동 거리를 $D\\,\\mathrm{m}$라 하면\\n$$D = \\dfrac{v^2\\sin 2\\theta}{10}$$\\n이다. 초속 $20\\sqrt{3}\\,\\mathrm{m}$로 날아가는 골프공의 수평 이동 거리가 $60\\,\\mathrm{m}$일 때, 골프공이 날아가는 방향과 지면이 이루는 각의 크기는 $a$이다. $\\dfrac{\\pi}{a}$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $0 < \\theta < \\dfrac{\\pi}{4}$)",
    "choices": [],
    "answer": "$12$",
    "solution": "$v = 20\\sqrt{3}$, $D = 60$, $\\theta = a$이므로 주어진 식에 대입하면\n$$60 = \\dfrac{(20\\sqrt{3})^2 \\sin 2a}{10} = \\dfrac{1200\\sin 2a}{10} = 120\\sin 2a \\implies \\sin 2a = \\dfrac{1}{2}$$\n$2a = t$로 놓으면 $0 < a < \\dfrac{\\pi}{4}$에서 $0 < 2a < \\dfrac{\\pi}{2}$, 즉 $0 < t < \\dfrac{\\pi}{2}$이고 $\\sin t = \\dfrac{1}{2}$이다.\n$0 < t < \\dfrac{\\pi}{2}$에서 $\\sin t = \\dfrac{1}{2}$을 만족시키는 $t$의 값은 $t = \\dfrac{\\pi}{6}$이므로\n$$2a = \\dfrac{\\pi}{6} \\implies a = \\dfrac{\\pi}{12}$$\n따라서 $\\dfrac{\\pi}{a} = \\dfrac{\\pi}{\\dfrac{\\pi}{12}} = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수평 이동 거리 공식에 수치를 대입해 삼각방정식 sin2a=1/2을 푸는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sin2a=1/2(0<2a<π/2)에서 2a=π/6, a=π/12를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공식에 v=20√3, D=60을 대입해 sin2a=1/2을 얻고 예각 범위에서 a=π/12를 구하는 1단계 서답형 문항이다.",
    "primaryMethod": "60=120sin2a에서 sin2a=1/2(0<2a<π/2)을 얻어 a=π/12, π/a=12를 구한다.",
    "decisiveStep": "조건 0<θ<π/4로부터 2a의 범위가 0<2a<π/2임을 확인해 a=π/12를 유일하게 결정하는 단계",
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
    "sourceQid": "P158-Q01",
    "sourceLocation": "P158 #01",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "사인"
    ],
    "content": "다음 중 함수 $f(x) = 4\\sin(3x - \\pi) + 1$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "최댓값은 $5$이다.",
      "최솟값은 $-3$이다.",
      "$y = f(x)$의 그래프는 점 $\\left(\\dfrac{\\pi}{2},\\, -3\\right)$을 지난다.",
      "모든 실수 $x$에 대하여 $f\\left(x + \\dfrac{2}{3}\\pi\\right) = f(x)$이다.",
      "$y = f(x)$의 그래프는 함수 $y = 4\\sin 3x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{3}$만큼, $y$축의 방향으로 $1$만큼 평행이동한 것과 같다."
    ],
    "answer": "③",
    "solution": "① 최댓값은 $|4| + 1 = 5$이다. (참)\n② 최솟값은 $-|4| + 1 = -3$이다. (참)\n③ $f\\left(\\dfrac{\\pi}{2}\\right) = 4\\sin\\left(\\dfrac{3}{2}\\pi - \\pi\\right) + 1 = 4\\sin\\dfrac{\\pi}{2} + 1 = 5$이므로 그래프는 점 $\\left(\\dfrac{\\pi}{2},\\, 5\\right)$를 지난다. (거짓)\n④ 주기는 $\\dfrac{2\\pi}{|3|} = \\dfrac{2}{3}\\pi$이므로 모든 실수 $x$에 대하여 $f\\left(x + \\dfrac{2}{3}\\pi\\right) = f(x)$이다. (참)\n⑤ $f(x) = 4\\sin\\left\\{3\\left(x - \\dfrac{\\pi}{3}\\right)\\right\\} + 1$이므로 함수 $y = 4\\sin 3x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{3}$만큼, $y$축의 방향으로 $1$만큼 평행이동한 것이다. (참)\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 최댓값, 최솟값, 지나는 점, 주기, 평행이동을 판별하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=π/2를 대입해 f(π/2)=5임을 확인하고 나머지 성질을 검증하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x)=4sin(3x-π)+1의 최댓값·최솟값·주기·평행이동·대입점을 판별해 거짓 선지를 고르는 1단계 문항이다.",
    "primaryMethod": "f(π/2)=4sin(π/2)+1=5임을 계산해 (π/2, -3)을 지난다는 ③이 거짓임을 확인한다.",
    "decisiveStep": "x=π/2를 식에 직접 대입해 함숫값이 -3이 아니라 최댓값 5임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 18,
    "sourceQid": "P158-Q02",
    "sourceLocation": "P158 #02",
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
      "주기"
    ],
    "content": "함수 $y = 3\\sin ax + b$의 주기가 $\\dfrac{\\pi}{2}$, 최댓값이 $7$일 때, 최솟값을 $m$이라 하자. $a + b + m$의 값은? (단, $a$, $b$는 상수이고, $a > 0$이다.)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$10$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = 3\\sin ax + b$의 주기가 $\\dfrac{\\pi}{2}$이고 $a > 0$이므로\n$$\\dfrac{2\\pi}{a} = \\dfrac{\\pi}{2} \\implies a = 4$$\n최댓값이 $7$이므로 $3 + b = 7 \\implies b = 4$이다.\n따라서 $y = 3\\sin 4x + 4$이므로 최솟값은 $m = -3 + 4 = 1$이고\n$$a + b + m = 4 + 4 + 1 = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 주기와 최댓값 조건으로 상수 a, b와 최솟값 m을 구하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2π/a=π/2에서 a=4, 3+b=7에서 b=4, m=-3+4=1을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기와 최댓값 조건으로 a=4, b=4, m=1을 구해 a+b+m=9를 계산하는 1단계 기본 문항이다.",
    "primaryMethod": "2π/a=π/2에서 a=4, 3+b=7에서 b=4, m=1을 구해 합 9를 얻는다.",
    "decisiveStep": "주기 π/2로 a=4를 먼저 구한 뒤 최댓값 3+b=7에서 b=4를 구하는 단계",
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
    "sourceQid": "P158-Q03",
    "sourceLocation": "P158 #03",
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
      "평행이동"
    ],
    "content": "함수 $y = a\\sin bx$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 그래프가 다음 조건을 만족한다. 최댓값은 $6$이고 최솟값은 $0$이다. $x=\\pi$에서 최댓값을 갖고 그 직후 처음으로 최솟값을 갖는 곳은 $x=2\\pi$이다. 이때 $pq$의 값은? (단, $a > 0$, $b > 0$, $0 < p < 2\\pi$)",
    "choices": [
      "$\\dfrac{\\pi}{2}$",
      "$\\pi$",
      "$\\dfrac{3}{2}\\pi$",
      "$2\\pi$",
      "$3\\pi$"
    ],
    "answer": "③",
    "solution": "함수 $y = a\\sin bx$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 그래프의 식은\n$$y = a\\sin\\{b(x - p)\\} + q$$\n그래프에서 최댓값이 $6$, 최솟값이 $0$이므로 $|a| + q = 6$, $-|a| + q = 0$에서 $a = 3$, $q = 3$ ($a > 0$)이다.\n또, 주기가 $2\\pi$이고 $b > 0$이므로 $\\dfrac{2\\pi}{b} = 2\\pi \\implies b = 1$이다.\n따라서 함수 $y = 3\\sin(x - p) + 3$의 그래프가 점 $(\\pi,\\, 6)$을 지나므로\n$$6 = 3\\sin(\\pi - p) + 3 \\implies \\sin(\\pi - p) = 1$$\n$0 < p < 2\\pi$에서 $-\\pi < \\pi - p < \\pi$이므로 $\\pi - p = \\dfrac{\\pi}{2} \\implies p = \\dfrac{\\pi}{2}$이다.\n그러므로 $pq = \\dfrac{\\pi}{2} \\times 3 = \\dfrac{3}{2}\\pi$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.6
      ],
      "yRange": [
        -0.5,
        6.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3*sin(x - pi/2) + 3",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=a*sin{b(x-p)}+q"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 3.1416,
          "y": 6,
          "style": "filled",
          "label": "(π, 6)"
        },
        {
          "x": 6.2832,
          "y": 0,
          "style": "filled",
          "label": "(2π, 0)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 최댓값 6, 최솟값 0, 주기 2π와 정점 (π, 6)을 이용해 p=π/2, q=3을 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 사인 그래프에서 a=3, q=3, b=1을 구하고 정점 (π, 6)과 0<p<2π 조건으로 p=π/2를 구하는 2단계 문항이다.",
    "primaryMethod": "a=3, q=3, b=1을 구한 뒤 (π, 6) 대입으로 sin(π-p)=1, p=π/2, pq=3π/2를 얻는다.",
    "decisiveStep": "0<p<2π 범위에서 π-p의 구간 (-π, π)를 구해 sin(π-p)=1이 되는 유일한 각 π/2를 찾는 단계",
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
    "sourceQid": "P158-Q04",
    "sourceLocation": "P158 #04",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "주기"
    ],
    "content": "함수 $y = a\\cos bx + c$의 그래프가 다음 조건을 만족한다. 최댓값과 최솟값은 각각 $5$, $-1$이며 주기는 $2\\pi/3$이다. 이때 함수 $y = -c\\sin 2bx + a$의 주기는 $p$, 치역은 $\\{y \\mid m \\le y \\le M\\}$이다. $Mmp$의 값은? (단, $a$, $b$, $c$는 상수이고, $a > 0$, $b > 0$이다.)",
    "choices": [
      "$\\dfrac{2}{3}\\pi$",
      "$\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$2\\pi$",
      "$\\dfrac{5}{3}\\pi$"
    ],
    "answer": "⑤",
    "solution": "그래프에서 함수 $y = a\\cos bx + c$의 최댓값이 $5$, 최솟값이 $-1$이므로\n$$|a| + c = 5, \\qquad -|a| + c = -1$$\n두 식을 연립하여 풀면 $|a| = 3$, $c = 2$이고 $a > 0$이므로 $a = 3$이다.\n또, 주기가 $\\dfrac{2}{3}\\pi$이고 $b > 0$이므로 $\\dfrac{2\\pi}{b} = \\dfrac{2}{3}\\pi \\implies b = 3$이다.\n따라서 함수 $y = -c\\sin 2bx + a = -2\\sin 6x + 3$의 주기는 $p = \\dfrac{2\\pi}{6} = \\dfrac{\\pi}{3}$, 최댓값은 $M = |-2| + 3 = 5$, 최솟값은 $m = -|-2| + 3 = 1$이다.\n그러므로 $Mmp = 5 \\times 1 \\times \\dfrac{\\pi}{3} = \\dfrac{5}{3}\\pi$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2.3,
        2.3
      ],
      "yRange": [
        -1.6,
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
          "expr": "3*cos(3*x) + 2",
          "domain": [
            -2.094,
            2.094
          ],
          "style": "solid",
          "label": "y=a*cos(bx)+c"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": -2.094,
          "y": 5,
          "style": "filled",
          "label": "(-2π/3, 5)"
        },
        {
          "x": 2.094,
          "y": 5,
          "style": "filled",
          "label": "(2π/3, 5)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 a=3, c=2, b=3을 읽고 새 함수 y=-2sin6x+3의 주기와 치역을 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 코사인 그래프에서 a=3, c=2, b=3을 구한 뒤 새 사인함수 -2sin6x+3의 주기·최대·최소 곱을 구하는 2단계 문항이다.",
    "primaryMethod": "a=3, c=2, b=3을 구해 y=-2sin6x+3의 p=π/3, M=5, m=1로부터 Mmp=5π/3을 구한다.",
    "decisiveStep": "그래프에서 구한 a, b, c를 새 함수 y=-c sin2bx + a에 대입해 진폭 2와 x계수 6을 정확히 읽는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 21,
    "sourceQid": "P158-Q05",
    "sourceLocation": "P158 #05",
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
      "대칭성"
    ],
    "content": "함수 $f(x) = 3\\sin\\dfrac{\\pi}{2}x$ ($x \\ge 0$)에 대하여 $y = f(x)$의 그래프와 직선 $y = 2$가 만나는 점의 $x$좌표를 작은 것부터 차례로 $\\alpha$, $\\beta$, $\\gamma$라 할 때, $f(\\alpha + \\beta + \\gamma - 2) + f(\\alpha + \\beta + 1)$의 값은?",
    "choices": [
      "$-2$",
      "$-\\dfrac{3}{2}$",
      "$0$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "함수 $f(x) = 3\\sin\\dfrac{\\pi}{2}x$의 주기는 $\\dfrac{2\\pi}{\\dfrac{\\pi}{2}} = 4$이므로 그래프에서 두 점 $(\\alpha,\\, 2)$, $(\\beta,\\, 2)$는 직선 $x = 1$에 대하여 대칭이다.\n따라서 $\\dfrac{\\alpha + \\beta}{2} = 1$에서 $\\alpha + \\beta = 2$이다.\n그러므로\n$$f(\\alpha + \\beta + \\gamma - 2) + f(\\alpha + \\beta + 1) = f(2 + \\gamma - 2) + f(2 + 1) = f(\\gamma) + f(3) = 2 + 3\\sin\\dfrac{3}{2}\\pi = 2 + (-3) = -1$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.2
      ],
      "yRange": [
        -3.4,
        3.4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3*sin(pi*x/2)",
          "domain": [
            0,
            6
          ],
          "style": "solid",
          "label": "y=f(x)"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 2,
          "style": "solid",
          "label": "y=2"
        }
      ],
      "points": [
        {
          "x": 0.464,
          "y": 2,
          "style": "filled",
          "label": "α"
        },
        {
          "x": 1.536,
          "y": 2,
          "style": "filled",
          "label": "β"
        },
        {
          "x": 4.464,
          "y": 2,
          "style": "filled",
          "label": "γ"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭축 x=1로 α+β=2를 구하고 f(γ)+f(3)을 계산하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=3sin(πx/2)의 대칭축 x=1로 α+β=2를 구해 f(γ)+f(3)=2-3=-1을 계산하는 2단계 문항이다.",
    "primaryMethod": "α+β=2를 대입해 f(γ)+f(3)=2+3sin(3π/2)=-1을 구한다.",
    "decisiveStep": "두 교점 α, β의 대칭축 x=1로부터 α+β=2를 구해 식을 f(γ)+f(3)으로 단순화하는 단계",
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
    "sourceQid": "P158-Q06",
    "sourceLocation": "P158 #06",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "등적변형"
    ],
    "content": "$-1 < x < 3$에서 함수 $y = 3\\tan\\dfrac{\\pi}{2}x$의 그래프와 두 직선 $y = k$, $y = -k$로 둘러싸인 도형의 넓이가 $12$일 때, 양수 $k$의 값은?",
    "choices": [
      "$2$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{7}{2}$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "함수 $y = 3\\tan\\dfrac{\\pi}{2}x$의 주기는 $\\dfrac{\\pi}{\\dfrac{\\pi}{2}} = 2$이므로 그래프의 대칭성에 의하여 곡선 $y = 3\\tan\\dfrac{\\pi}{2}x$ ($-1 < x < 3$)와 두 직선 $y = k$, $y = -k$로 둘러싸인 도형의 넓이는 가로의 길이가 $2$, 세로의 길이가 $2k$인 직사각형의 넓이와 같다.\n따라서 $2 \\times 2k = 12$이므로 $4k = 12 \\implies k = 3$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.2,
        3.2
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
          "expr": "3*tan(pi*x/2)",
          "domain": [
            -0.85,
            0.85
          ],
          "style": "solid",
          "label": "y=3tan(πx/2)"
        },
        {
          "expr": "3*tan(pi*x/2)",
          "domain": [
            1.15,
            2.85
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 3,
          "style": "solid",
          "label": "y=k"
        },
        {
          "type": "horizontal",
          "y": -3,
          "style": "solid",
          "label": "y=-k"
        }
      ],
      "points": []
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 주기성과 대칭성을 이용해 가로 2, 세로 2k인 직사각형 넓이 4k=12를 푸는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 그래프의 주기 2와 대칭성을 이용해 두 가로선 사이 영역을 직사각형 넓이 2×2k=12로 계산하는 2단계 문항이다.",
    "primaryMethod": "주기 2와 대칭성으로 가로 2, 세로 2k인 직사각형 넓이 4k=12를 세워 k=3을 구한다.",
    "decisiveStep": "한 주기 간격으로 평행이동된 두 탄젠트 곡선 사이 영역이 직사각형과 등적임을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  }
];
