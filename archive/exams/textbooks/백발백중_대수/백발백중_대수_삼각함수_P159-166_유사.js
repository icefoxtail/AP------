window.examTitle = "백발백중 대수(상) 삼각함수 P159-166 유사 25문항";
window.examDisplayTitle = "백발백중 대수(상) 삼각함수 (P159~166) 1:1 유사문항 25제";
window.examMeta = {
  "stem": "백발백중_대수_삼각함수_P159-166_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P159-166",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 25,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P159-Q07",
    "sourceLocation": "P159 #07",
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
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "내접도형"
    ],
    "content": "함수 $y = \\sin\\dfrac{\\pi}{6}x$ ($0 \\le x \\le 6$)의 그래프와 $x$축으로 둘러싸인 부분에 직사각형 $\\mathrm{ABCD}$가 내접한다. $\\overline{\\mathrm{BC}} = 2$일 때, 직사각형 $\\mathrm{ABCD}$의 넓이는? (단, $\\mathrm{B}$, $\\mathrm{C}$는 $x$축 위의 점이다.)",
    "choices": [
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{2\\sqrt{3}}{3}$",
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$2\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\sin\\dfrac{\\pi}{6}x$ ($0 \\le x \\le 6$)의 그래프는 직선 $x = 3$에 대하여 대칭이므로 두 점 $\\mathrm{B}$, $\\mathrm{C}$도 직선 $x = 3$에 대하여 대칭이다.\n$\\overline{\\mathrm{BC}} = 2$이므로 점 $\\mathrm{B}$의 $x$좌표는 $3 - 1 = 2$, 점 $\\mathrm{C}$의 $x$좌표는 $3 + 1 = 4$이다.\n따라서 점 $\\mathrm{A}$의 $y$좌표는 $\\sin\\left(\\dfrac{\\pi}{6} \\times 2\\right) = \\sin\\dfrac{\\pi}{3} = \\dfrac{\\sqrt{3}}{2}$이므로 직사각형 $\\mathrm{ABCD}$의 넓이는\n$$\\overline{\\mathrm{BC}} \\times \\overline{\\mathrm{AB}} = 2 \\times \\dfrac{\\sqrt{3}}{2} = \\sqrt{3}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.4
      ],
      "yRange": [
        -0.2,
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
          "expr": "sin(pi*x/6)",
          "domain": [
            0,
            6
          ],
          "style": "solid",
          "label": "y=sin(πx/6)"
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
            0.866
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            2,
            0.866
          ],
          "to": [
            4,
            0.866
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            4,
            0.866
          ],
          "to": [
            4,
            0
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 0.866,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 4,
          "y": 0,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 4,
          "y": 0.866,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭축 x=3으로 B(2,0), C(4,0)과 높이 sin(π/3)을 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=sin(πx/6) 그래프의 대칭축 x=3을 이용해 가로 2인 내접 직사각형의 높이 sin(π/3)을 구하는 2단계 문항이다.",
    "primaryMethod": "대칭축 x=3에서 B(2,0)을 구해 높이 sin(π/3)=√3/2와 넓이 √3을 구한다.",
    "decisiveStep": "사인 그래프의 대칭축 x=3으로부터 BC=2인 두 점 B, C의 좌표를 (2,0), (4,0)으로 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 2,
    "sourceQid": "P159-Q08",
    "sourceLocation": "P159 #08",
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
      "삼각함수그래프",
      "삼각방정식"
    ],
    "content": "함수 $y = a\\cos bx + c$ ($0 \\le x \\le \\dfrac{2\\pi}{b}$)의 그래프가 직선 $y = 3$과 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, $x$축과 만나는 두 점을 각각 $\\mathrm{C}$, $\\mathrm{D}$라 하자. 함수의 최댓값은 $3$, 최솟값은 $-1$이다. 사다리꼴 $\\mathrm{ACDB}$의 넓이가 $8\\pi$일 때, $b(a + c)$의 값은? (단, $a$, $b$, $c$는 상수이고 $a > 0$, $b > 0$이다.)",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "②",
    "solution": "그래프에서 함수 $y = a\\cos bx + c$의 최댓값이 $3$, 최솟값이 $-1$이므로\n$$|a| + c = 3, \\qquad -|a| + c = -1$$\n두 식을 연립하여 풀면 $|a| = 2$, $c = 1$이고 $a > 0$이므로 $a = 2$이다.\n함수 $y = 2\\cos bx + 1$의 주기가 $\\dfrac{2\\pi}{b}$이므로 $\\overline{\\mathrm{AB}} = \\dfrac{2\\pi}{b}$이다.\n또, 함수 $y = 2\\cos bx + 1$의 그래프와 $x$축의 교점의 $x$좌표는 $2\\cos bx + 1 = 0 \\implies \\cos bx = -\\dfrac{1}{2}$에서\n$$bx = \\dfrac{2}{3}\\pi \\quad \\text{또는} \\quad bx = \\dfrac{4}{3}\\pi \\implies x = \\dfrac{2\\pi}{3b} \\quad \\text{또는} \\quad x = \\dfrac{4\\pi}{3b}$$\n이므로 $\\overline{\\mathrm{CD}} = \\dfrac{4\\pi}{3b} - \\dfrac{2\\pi}{3b} = \\dfrac{2\\pi}{3b}$이다.\n사다리꼴 $\\mathrm{ACDB}$의 넓이가 $8\\pi$이므로\n$$\\dfrac{1}{2} \\times \\left(\\dfrac{2\\pi}{3b} + \\dfrac{2\\pi}{b}\\right) \\times 3 = \\dfrac{4\\pi}{b} = 8\\pi \\implies b = \\dfrac{1}{2}$$\n따라서 $b(a + c) = \\dfrac{1}{2} \\times (2 + 1) = \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        13
      ],
      "yRange": [
        -1.5,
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
          "expr": "2*cos(x/2) + 1",
          "domain": [
            0,
            12.566
          ],
          "style": "solid",
          "label": "y=acos(bx)+c"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 3,
          "style": "dashed",
          "label": "y=3"
        },
        {
          "type": "segment",
          "from": [
            0,
            3
          ],
          "to": [
            4.189,
            0
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            8.378,
            0
          ],
          "to": [
            12.566,
            3
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 3,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 12.566,
          "y": 3,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 4.189,
          "y": 0,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 8.378,
          "y": 0,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 a=2, c=1을 구하고 2cos(bx)+1=0의 근으로 CD 길이를 구해 사다리꼴 넓이 식을 푸는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 최대·최소로 a=2, c=1을 구하고 x절편 간 거리 CD=2π/(3b)로 사다리꼴 넓이 8π를 풀어 b=1/2을 구하는 3단계 문항이다.",
    "primaryMethod": "a=2, c=1과 AB=2π/b, CD=2π/(3b)에서 (1/2)(2π/3b+2π/b)×3=8π를 풀어 b=1/2, b(a+c)=3/2를 구한다.",
    "decisiveStep": "x축과의 두 교점 C, D의 좌표를 방정식 2cos(bx)+1=0으로 구해 CD의 길이를 b로 표현하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 3,
    "sourceQid": "P159-Q09",
    "sourceLocation": "P159 #09",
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
      "주기함수",
      "삼각비"
    ],
    "content": "정의역이 실수 전체의 집합인 함수 $f(x)$가 다음 조건을 만족시킬 때, $f\\left(\\dfrac{11}{6}\\pi\\right)$의 값은?\\n\\n(가) 모든 실수 $x$에 대하여 $f(x + \\pi) = f(x)$\\n(나) $-\\dfrac{\\pi}{2} \\le x < \\dfrac{\\pi}{2}$일 때, $f(x) = \\sin 2x + \\cos x$",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$\\sqrt{3}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의하여 함수 $f(x)$는 주기가 $\\pi$인 주기함수이므로\n$$f\\left(\\dfrac{11}{6}\\pi\\right) = f\\left(\\dfrac{11}{6}\\pi - 2\\pi\\right) = f\\left(-\\dfrac{\\pi}{6}\\right)$$\n조건 (나)에서 $-\\dfrac{\\pi}{2} \\le -\\dfrac{\\pi}{6} < \\dfrac{\\pi}{2}$이므로\n$$f\\left(-\\dfrac{\\pi}{6}\\right) = \\sin\\left(-\\dfrac{\\pi}{3}\\right) + \\cos\\left(-\\dfrac{\\pi}{6}\\right) = -\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{3}}{2} = 0$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기성을 이용해 주어진 x값을 기본 구간 [-π/2, π/2)로 옮겨 함숫값을 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(11π/6)=f(-π/6)으로 변환한 뒤 식에 대입해 0을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 π 조건으로 f(11π/6)을 기본 구간 내 f(-π/6)으로 변환해 계산하는 1단계 기본 문항이다.",
    "primaryMethod": "f(11π/6)=f(-π/6)=sin(-π/3)+cos(-π/6)=-√3/2+√3/2=0을 구한다.",
    "decisiveStep": "주기 π를 2번 빼어 11π/6을 주어진 식의 정의 구간 [-π/2, π/2) 안의 -π/6으로 이동하는 단계",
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
    "sourceQid": "P159-Q10",
    "sourceLocation": "P159 #10",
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
      "삼각함수사이의관계",
      "각변환"
    ],
    "content": "$\\pi < \\theta < \\dfrac{3}{2}\\pi$이고 $\\sin\\theta = -\\dfrac{5}{13}$일 때, $\\cos(\\pi + \\theta) + \\tan\\left(\\dfrac{\\pi}{2} + \\theta\\right)$의 값은?",
    "choices": [
      "$-\\dfrac{104}{65}$",
      "$-\\dfrac{98}{65}$",
      "$-\\dfrac{96}{65}$",
      "$-\\dfrac{84}{65}$",
      "$\\dfrac{96}{65}$"
    ],
    "answer": "③",
    "solution": "$\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\left(-\\dfrac{5}{13}\\right)^2 = \\dfrac{144}{169}$이고 $\\pi < \\theta < \\dfrac{3}{2}\\pi$에서 $\\cos\\theta < 0$이므로\n$$\\cos\\theta = -\\dfrac{12}{13}, \\qquad \\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{-\\dfrac{5}{13}}{-\\dfrac{12}{13}} = \\dfrac{5}{12}$$\n따라서 구하는 식의 값은\n$$\\cos(\\pi + \\theta) + \\tan\\left(\\dfrac{\\pi}{2} + \\theta\\right) = -\\cos\\theta + \\left(-\\dfrac{1}{\\tan\\theta}\\right) = -\\left(-\\dfrac{12}{13}\\right) - \\dfrac{12}{5} = \\dfrac{12}{13} - \\dfrac{12}{5} = -\\dfrac{96}{65}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제3사분면 각의 sinθ 값으로 cosθ, tanθ를 구하고 각 변환 식에 대입하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "cosθ=-12/13, tanθ=5/12를 구해 -cosθ-1/tanθ에 대입하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면 부호로 cosθ=-12/13, tanθ=5/12를 구해 각 변환 식에 대입하는 2단계 문항이다.",
    "primaryMethod": "cosθ=-12/13, tanθ=5/12를 구해 -cosθ-1/tanθ=12/13-12/5=-96/65를 계산한다.",
    "decisiveStep": "tan(π/2+θ)=-1/tanθ 변환과 제3사분면에서 cosθ<0임을 정확히 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 5,
    "sourceQid": "P159-Q11",
    "sourceLocation": "P159 #11",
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
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "규칙성"
    ],
    "content": "중심이 점 $\\mathrm{O}$인 사분원 $\\mathrm{POQ}$의 호 $\\mathrm{PQ}$를 $12$등분하는 $11$개의 점을 차례로 $\\mathrm{P}_1$, $\\mathrm{P}_2$, $\\mathrm{P}_3$, $\\dots$, $\\mathrm{P}_{11}$이라 하고 $\\angle\\mathrm{POP}_1 = \\theta$라 할 때, $\\sin^2\\theta + \\sin^2 2\\theta + \\sin^2 3\\theta + \\cdots + \\sin^2 11\\theta$의 값은?",
    "choices": [
      "$\\dfrac{11}{2}$",
      "$5$",
      "$6$",
      "$\\dfrac{13}{2}$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$12\\theta = \\dfrac{\\pi}{2}$이므로 $\\sin\\left(\\dfrac{\\pi}{2} - \\alpha\\right) = \\cos\\alpha$에 의하여\n$$\\sin 11\\theta = \\cos\\theta,\\quad \\sin 10\\theta = \\cos 2\\theta,\\quad \\dots,\\quad \\sin 7\\theta = \\cos 5\\theta$$\n또, $\\sin 6\\theta = \\sin\\dfrac{\\pi}{4} = \\dfrac{\\sqrt{2}}{2}$이다.\n따라서 구하는 식의 값은\n$$\\begin{aligned}\n\\sin^2\\theta + \\sin^2 2\\theta + \\cdots + \\sin^2 11\\theta\n&= (\\sin^2\\theta + \\cos^2\\theta) + (\\sin^2 2\\theta + \\cos^2 2\\theta) + \\cdots + (\\sin^2 5\\theta + \\cos^2 5\\theta) + \\sin^2 6\\theta \\\\\n&= 5 + \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 = \\dfrac{11}{2}\n\\end{aligned}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "사분원 호 12등분 11개 점과 생략 기호(...) 포함 도형으로 엔진 미지원임."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "12θ=π/2 여각 공식으로 5쌍의 1과 가운데 sin^2(π/4)=1/2을 더하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분원 12등분 각 θ=π/24에서 여각 공식으로 5쌍의 합 5와 sin^2(6θ)=1/2을 더하는 2단계 문항이다.",
    "primaryMethod": "12θ=π/2에서 sin(12-k)θ=cos(kθ)(k=1..5)로 5쌍을 묶고 sin^2(π/4)=1/2을 더해 11/2를 구한다.",
    "decisiveStep": "11개 항 중 가운데 6θ=π/4가 쌍을 이루지 않고 1/2로 남음을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 6,
    "sourceQid": "P160-Q12",
    "sourceLocation": "P160 #12",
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
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "도형삼각비",
      "각변환"
    ],
    "content": "정삼각형 $\\mathrm{ABC}$의 변 $\\mathrm{AB}$ 위의 점 $\\mathrm{P}$, 변 $\\mathrm{BC}$ 위의 두 점 $\\mathrm{Q}$, $\\mathrm{R}$, 변 $\\mathrm{AC}$ 위의 점 $\\mathrm{S}$를 꼭짓점으로 하는 정사각형 $\\mathrm{PQRS}$가 있다. $\\angle\\mathrm{SBC} = \\theta$라 할 때, $\\dfrac{\\sin(\\pi - \\theta)}{\\cos(\\pi + \\theta)}$의 값은?",
    "choices": [
      "$\\dfrac{3 - \\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{3} - 3}{2}$",
      "$\\dfrac{3 + \\sqrt{3}}{2}$",
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$-\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{\\sin(\\pi - \\theta)}{\\cos(\\pi + \\theta)} = \\dfrac{\\sin\\theta}{-\\cos\\theta} = -\\tan\\theta$이다.\n이때 $\\overline{\\mathrm{BQ}} = x$라 하면 직각삼각형 $\\mathrm{PBQ}$에서 $\\angle\\mathrm{PBQ} = \\dfrac{\\pi}{3}$이므로 $\\overline{\\mathrm{PQ}} = \\overline{\\mathrm{BQ}}\\tan\\dfrac{\\pi}{3} = \\sqrt{3}x$이다.\n사각형 $\\mathrm{PQRS}$는 정사각형이므로 $\\overline{\\mathrm{QR}} = \\overline{\\mathrm{RS}} = \\overline{\\mathrm{PQ}} = \\sqrt{3}x$이고, 따라서 $\\overline{\\mathrm{BR}} = \\overline{\\mathrm{BQ}} + \\overline{\\mathrm{QR}} = (1 + \\sqrt{3})x$이다.\n직각삼각형 $\\mathrm{BRS}$에서 $\\tan\\theta = \\dfrac{\\overline{\\mathrm{RS}}}{\\overline{\\mathrm{BR}}} = \\dfrac{\\sqrt{3}x}{(1 + \\sqrt{3})x} = \\dfrac{\\sqrt{3}}{1 + \\sqrt{3}}$이므로\n$$-\\tan\\theta = -\\dfrac{\\sqrt{3}(1 - \\sqrt{3})}{(1 + \\sqrt{3})(1 - \\sqrt{3})} = -\\dfrac{\\sqrt{3} - 3}{-2} = \\dfrac{\\sqrt{3} - 3}{2}$$",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "B",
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
            "id": "C",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "6"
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
            "id": "A",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "3"
                },
                {
                  "kind": "rational",
                  "numerator": "26",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "Q",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "8",
                  "denominator": "5"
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
            "id": "R",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "22",
                  "denominator": "5"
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
            "id": "P",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "8",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "14",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "S",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "22",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "14",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "A",
        "B",
        "C",
        "P",
        "Q",
        "R",
        "S"
      ],
      "displaySegments": [
        {
          "id": "AB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "BC",
          "refs": [
            "B",
            "C"
          ]
        },
        {
          "id": "CA",
          "refs": [
            "C",
            "A"
          ]
        },
        {
          "id": "PQ",
          "refs": [
            "P",
            "Q"
          ]
        },
        {
          "id": "QR",
          "refs": [
            "Q",
            "R"
          ]
        },
        {
          "id": "RS",
          "refs": [
            "R",
            "S"
          ]
        },
        {
          "id": "SP",
          "refs": [
            "S",
            "P"
          ]
        },
        {
          "id": "BS",
          "refs": [
            "B",
            "S"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "angSBR",
            "vertex": "B",
            "from": "R",
            "to": "S",
            "label": "θ"
          }
        ]
      },
      "caption": "정삼각형 ABC에 내접하는 정사각형 PQRS와 각 θ"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 도형에서 BQ=x로 두어 RS=√3x, BR=(1+√3)x를 구하고 -tanθ를 유리화하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형 내접 정사각형에서 tanθ=√3/(1+√3)을 구해 각 변환 식 -tanθ를 유리화하는 3단계 문항이다.",
    "primaryMethod": "BQ=x에서 RS=√3x, BR=(1+√3)x를 구하고 sin(π-θ)/cos(π+θ)=-tanθ=(√3-3)/2를 계산한다.",
    "decisiveStep": "정삼각형의 한 내각 60°와 정사각형의 네 변이 같음을 이용해 BR=(1+√3)x를 x로 표현하는 단계",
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
    "sourceQid": "P160-Q13",
    "sourceLocation": "P160 #13",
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
      "삼각방정식"
    ],
    "content": "$0 \\le x < 2\\pi$에서 방정식 $2\\sin\\left(x + \\dfrac{\\pi}{6}\\right) + \\sqrt{3} = 0$의 두 실근을 $\\alpha$, $\\beta$라 할 때, $\\beta - \\alpha$의 값은? (단, $\\alpha < \\beta$)",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "$2\\sin\\left(x + \\dfrac{\\pi}{6}\\right) + \\sqrt{3} = 0$에서 $\\sin\\left(x + \\dfrac{\\pi}{6}\\right) = -\\dfrac{\\sqrt{3}}{2}$이다.\n$x + \\dfrac{\\pi}{6} = t$로 놓으면 $0 \\le x < 2\\pi$에서 $\\dfrac{\\pi}{6} \\le t < \\dfrac{13}{6}\\pi$이고 $\\sin t = -\\dfrac{\\sqrt{3}}{2}$이다.\n$\\dfrac{\\pi}{6} \\le t < \\dfrac{13}{6}\\pi$에서 방정식 $\\sin t = -\\dfrac{\\sqrt{3}}{2}$의 해는\n$$t = \\dfrac{4}{3}\\pi \\quad \\text{또는} \\quad t = \\dfrac{5}{3}\\pi$$\n이므로 $x + \\dfrac{\\pi}{6} = \\dfrac{4}{3}\\pi$ 또는 $x + \\dfrac{\\pi}{6} = \\dfrac{5}{3}\\pi$, 즉 $x = \\dfrac{7}{6}\\pi$ 또는 $x = \\dfrac{3}{2}\\pi$이다.\n따라서 $\\alpha = \\dfrac{7}{6}\\pi$, $\\beta = \\dfrac{3}{2}\\pi$이므로 $\\beta - \\alpha = \\dfrac{3}{2}\\pi - \\dfrac{7}{6}\\pi = \\dfrac{\\pi}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 일차 사인방정식의 두 실근 차를 치환으로 구하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0.3,
        7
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
            0.524,
            6.807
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
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x+π/6=t∈[π/6, 13π/6) 치환으로 sint=-√3/2의 두 근의 차 π/3을 구하는 1단계 기본 문항이다.",
    "primaryMethod": "t=4π/3, 5π/3에서 x=7π/6, 3π/2를 얻어 β-α=π/3을 구한다.",
    "decisiveStep": "치환 구간 [π/6, 13π/6)에서 y=-√3/2와 만나는 두 점의 간격 5π/3-4π/3=π/3을 구하는 단계",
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
    "sourceQid": "P160-Q14",
    "sourceLocation": "P160 #14",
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
      "각변환"
    ],
    "content": "$0 \\le x < 2\\pi$에서 방정식 $4\\sin x = \\cos\\left(\\dfrac{3}{2}\\pi + x\\right) + k$가 오직 한 개의 실근을 갖도록 하는 모든 실수 $k$의 값의 곱은?",
    "choices": [
      "$-16$",
      "$-12$",
      "$-6$",
      "$-4$",
      "$-9$"
    ],
    "answer": "⑤",
    "solution": "$\\cos\\left(\\dfrac{3}{2}\\pi + x\\right) = \\sin x$이므로 주어진 방정식은\n$$4\\sin x = \\sin x + k \\implies 3\\sin x = k$$\n이 방정식이 $0 \\le x < 2\\pi$에서 오직 한 개의 실근을 가지려면 함수 $y = 3\\sin x$ ($0 \\le x < 2\\pi$)의 그래프와 직선 $y = k$가 한 점에서 만나야 한다.\n함수 $y = 3\\sin x$ ($0 \\le x < 2\\pi$)는 $x = \\dfrac{\\pi}{2}$일 때 최댓값 $3$, $x = \\dfrac{3}{2}\\pi$일 때 최솟값 $-3$을 가지므로 오직 한 점에서 만나는 경우는 $k = -3$ 또는 $k = 3$이다.\n따라서 모든 실수 $k$의 값의 곱은 $-3 \\times 3 = -9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환으로 3sinx=k를 얻고 [0, 2π)에서 교점이 1개인 k 값을 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        6.5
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
          "expr": "3*sin(x)",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=3sin x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 3,
          "style": "dashed",
          "label": "y=3"
        },
        {
          "type": "horizontal",
          "y": -3,
          "style": "dashed",
          "label": "y=-3"
        }
      ],
      "points": []
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos(3π/2+x)=sinx 변환으로 3sinx=k를 세우고 [0, 2π)에서 극값과 만나는 k=±3을 구하는 2단계 문항이다.",
    "primaryMethod": "3sinx=k([0, 2π))가 오직 한 교점을 갖는 경우는 k=3 또는 k=-3이므로 곱 -9를 구한다.",
    "decisiveStep": "0<=x<2π에서 y=3sinx의 그래프와 y=k의 교점이 1개인 경우가 최댓값 3과 최솟값 -3뿐임을 확인하는 단계",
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
    "sourceQid": "P160-Q15",
    "sourceLocation": "P160 #15",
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
      "절댓값"
    ],
    "content": "$-\\dfrac{\\pi}{2} \\le x \\le 2\\pi$일 때, 방정식 $|\\sin 2x| = \\dfrac{3}{4}$의 서로 다른 실근의 개수는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "방정식 $|\\sin 2x| = \\dfrac{3}{4}$의 실근은 함수 $y = |\\sin 2x|$의 그래프와 직선 $y = \\dfrac{3}{4}$의 교점의 $x$좌표와 같다.\n함수 $y = |\\sin 2x|$의 주기는 $\\dfrac{\\pi}{2}$이므로 구간 $\\left[-\\dfrac{\\pi}{2},\\, 2\\pi\\right]$의 길이 $\\dfrac{5}{2}\\pi$는 $5$주기에 해당한다.\n한 주기마다 직선 $y = \\dfrac{3}{4}$과 $2$개의 점에서 만나므로 총 교점의 개수는 $5 \\times 2 = 10$이다.\n따라서 서로 다른 실근의 개수는 $10$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 사인방정식 |sin2x|=3/4의 실근 개수를 주기와 교점 개수로 세는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.8,
        6.5
      ],
      "yRange": [
        -0.2,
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
          "expr": "abs(sin(2*x))",
          "domain": [
            -1.571,
            6.283
          ],
          "style": "solid",
          "label": "y=|sin 2x|"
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
      "points": []
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=|sin2x|의 주기 π/2와 구간 [-π/2, 2π]가 정확히 5주기임을 이용해 교점 10개를 세는 2단계 문항이다.",
    "primaryMethod": "주기 π/2인 y=|sin2x|가 [-π/2, 2π]에서 5주기 반복되므로 y=3/4과 5×2=10개 점에서 만난다.",
    "decisiveStep": "주어진 구간 [-π/2, 2π]의 길이가 주기 π/2의 정확히 5배임을 이용해 교점 개수를 계산하는 단계",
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
    "sourceQid": "P160-Q16",
    "sourceLocation": "P160 #16",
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
      "이차식"
    ],
    "content": "$0 \\le x < 2\\pi$에서 방정식 $\\cos^2 x - (1 + \\sqrt{3})\\sin x\\cos x + \\sqrt{3}\\sin^2 x = 0$의 모든 실근의 합은?",
    "choices": [
      "$\\dfrac{5}{2}\\pi$",
      "$\\dfrac{8}{3}\\pi$",
      "$3\\pi$",
      "$\\dfrac{19}{6}\\pi$",
      "$\\dfrac{17}{6}\\pi$"
    ],
    "answer": "⑤",
    "solution": "$\\cos^2 x - (1 + \\sqrt{3})\\sin x\\cos x + \\sqrt{3}\\sin^2 x = 0$에서\n$$(\\cos x - \\sqrt{3}\\sin x)(\\cos x - \\sin x) = 0$$\n이므로 $\\cos x = \\sqrt{3}\\sin x$ 또는 $\\cos x = \\sin x$이다.\n이때 $\\cos x = 0$이면 $\\sin x = \\pm 1$이므로 위 식을 만족시키지 않는다.\n즉, $\\cos x \\ne 0$이므로 양변을 $\\cos x$로 나누면 $\\tan x = \\dfrac{\\sqrt{3}}{3}$ 또는 $\\tan x = 1$이다.\n$0 \\le x < 2\\pi$에서\n(i) $\\tan x = \\dfrac{\\sqrt{3}}{3}$일 때 $x = \\dfrac{\\pi}{6}$ 또는 $x = \\dfrac{7}{6}\\pi$\n(ii) $\\tan x = 1$일 때 $x = \\dfrac{\\pi}{4}$ 또는 $x = \\dfrac{5}{4}\\pi$\n따라서 모든 실근의 합은 $\\dfrac{\\pi}{6} + \\dfrac{7}{6}\\pi + \\dfrac{\\pi}{4} + \\dfrac{5}{4}\\pi = \\dfrac{4}{3}\\pi + \\dfrac{3}{2}\\pi = \\dfrac{17}{6}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "sinx, cosx의 동차 이차방정식을 인수분해해 tanx 방정식으로 바꾸어 푸는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        6.5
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
            0,
            1.35
          ],
          "style": "solid",
          "label": "y=tan x"
        },
        {
          "expr": "tan(x)",
          "domain": [
            1.8,
            4.45
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "tan(x)",
          "domain": [
            4.95,
            6.283
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 1,
          "style": "solid",
          "label": "y=1"
        },
        {
          "type": "horizontal",
          "y": 0.5774,
          "style": "solid",
          "label": "y=√3/3"
        }
      ],
      "points": [
        {
          "x": 0.5236,
          "y": 0.5774,
          "style": "filled",
          "label": "π/6"
        },
        {
          "x": 0.7854,
          "y": 1,
          "style": "filled",
          "label": "π/4"
        },
        {
          "x": 3.665,
          "y": 0.5774,
          "style": "filled",
          "label": "7π/6"
        },
        {
          "x": 3.927,
          "y": 1,
          "style": "filled",
          "label": "5π/4"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sinx, cosx 동차 이차식을 인수분해하고 cosx!=0임을 확인해 tanx 방정식 두 개로 푸는 3단계 문항이다.",
    "primaryMethod": "(cosx-√3sinx)(cosx-sinx)=0에서 tanx=√3/3, 1의 네 근 π/6, 7π/6, π/4, 5π/4의 합 17π/6을 구한다.",
    "decisiveStep": "cosx=0이 근이 아님을 확인한 뒤 양변을 cosx로 나누어 tanx에 대한 방정식으로 전환하는 단계",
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
    "sourceQid": "P160-Q17",
    "sourceLocation": "P160 #17",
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
      "근의위치",
      "삼각부등식"
    ],
    "content": "이차방정식 $2x^2 - 2(\\cos 2\\theta)x - 1 = 0$의 두 실근 사이에 $1$이 있도록 하는 상수 $\\theta$의 값의 범위는? (단, $-\\dfrac{\\pi}{2} \\le \\theta < \\dfrac{\\pi}{2}$)",
    "choices": [
      "$-\\dfrac{\\pi}{2} < \\theta < \\dfrac{\\pi}{2}$",
      "$-\\dfrac{\\pi}{3} < \\theta < \\dfrac{\\pi}{3}$",
      "$-\\dfrac{\\pi}{6} < \\theta < \\dfrac{\\pi}{6}$",
      "$-\\dfrac{\\pi}{8} < \\theta < \\dfrac{\\pi}{8}$",
      "$-\\dfrac{\\pi}{12} < \\theta < \\dfrac{\\pi}{12}$"
    ],
    "answer": "③",
    "solution": "$f(x) = 2x^2 - 2(\\cos 2\\theta)x - 1$이라 하면 이차방정식 $f(x) = 0$의 두 실근 사이에 $1$이 있어야 하므로 $f(1) < 0$이어야 한다.\n$$f(1) = 2 - 2\\cos 2\\theta - 1 < 0 \\implies 2\\cos 2\\theta > 1 \\implies \\cos 2\\theta > \\dfrac{1}{2}$$\n$2\\theta = t$로 놓으면 $-\\dfrac{\\pi}{2} \\le \\theta < \\dfrac{\\pi}{2}$에서 $-\\pi \\le t < \\pi$이고 $\\cos t > \\dfrac{1}{2}$이다.\n$-\\pi \\le t < \\pi$에서 $\\cos t > \\dfrac{1}{2}$의 해는 $-\\dfrac{\\pi}{3} < t < \\dfrac{\\pi}{3}$이므로\n$$-\\dfrac{\\pi}{3} < 2\\theta < \\dfrac{\\pi}{3} \\implies -\\dfrac{\\pi}{6} < \\theta < \\dfrac{\\pi}{6}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 실근 사이에 1이 존재할 함숫값 부호 조건 f(1)<0을 삼각부등식으로 푸는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3.4,
        3.4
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
            -3.1416,
            3.1416
          ],
          "style": "solid",
          "label": "y=cos t"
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
          "x": -1.047,
          "y": 0.5,
          "style": "filled",
          "label": "-π/3"
        },
        {
          "x": 1.047,
          "y": 0.5,
          "style": "filled",
          "label": "π/3"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 사이에 1이 있을 조건 f(1)<0을 cos2θ>1/2로 정리해 θ의 범위를 구하는 2단계 문항이다.",
    "primaryMethod": "f(1)=1-2cos2θ<0에서 cos2θ>1/2을 얻고 2θ∈[-π, π)에서 -π/3<2θ<π/3, -π/6<θ<π/6을 구한다.",
    "decisiveStep": "아래로 볼록한 이차함수의 두 실근 사이에 1이 존재할 필요충분조건이 f(1)<0뿐임을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 12,
    "sourceQid": "P161-Q18",
    "sourceLocation": "P161 #18",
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
      "삼각함수대소",
      "지수로그융합"
    ],
    "content": "$\\pi < x < \\dfrac{5}{4}\\pi$인 모든 실수 $x$에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은?\\n\\n| 보기 |\\nㄱ. $\\cos x < \\sin x$\\nㄴ. $2^{\\sin x} > 4^{\\cos x}$\\nㄷ. $\\log_{\\frac{1}{2}}|\\cos x| > \\log_{\\frac{1}{2}}|\\sin x|$",
    "choices": [
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$\\pi < x < \\dfrac{5}{4}\\pi$일 때 $\\cos x < \\sin x < 0$이다.\nㄱ. $\\cos x < \\sin x$가 성립한다. (참)\nㄴ. $\\sin x > \\cos x$이고 $\\cos x < 0$이므로 $\\sin x > 2\\cos x$이다. 밑 $2 > 1$이므로 $2^{\\sin x} > 2^{2\\cos x} = 4^{\\cos x}$가 성립한다. (참)\nㄷ. $\\cos x < \\sin x < 0$이므로 $0 < |\\sin x| < |\\cos x|$이다. 밑 $\\dfrac{1}{2}$이 $1$보다 작으므로 $\\log_{\\frac{1}{2}}|\\cos x| < \\log_{\\frac{1}{2}}|\\sin x|$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "(π, 5π/4) 구간에서 sinx와 cosx의 대소를 지수함수와 로그함수의 단조성으로 판별하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        3,
        4.1
      ],
      "yRange": [
        -1.1,
        0.2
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
            3.1416,
            3.927
          ],
          "style": "solid",
          "label": "y=sin x"
        },
        {
          "expr": "cos(x)",
          "domain": [
            3.1416,
            3.927
          ],
          "style": "dashed",
          "label": "y=cos x"
        }
      ],
      "lines": [],
      "points": []
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "π<x<5π/4에서 cosx<sinx<0 대소를 바탕으로 지수함수와 로그함수의 증가·감소 성질을 판별하는 3단계 문항이다.",
    "primaryMethod": "cosx<sinx<0에서 sinx>2cosx(ㄴ 참)와 |sinx|<|cosx|의 밑 1/2 로그 부등호 반전(ㄷ 거짓)을 판별해 ㄱ, ㄴ을 고른다.",
    "decisiveStep": "두 음수 cosx<sinx<0의 절댓값 대소가 역전됨과 밑이 1보다 작은 로그의 부등호 반전을 함께 적용하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 13,
    "sourceQid": "P161-Q19",
    "sourceLocation": "P161 #19",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "절대부등식",
      "삼각부등식"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $x^2 + 2\\sqrt{2}(\\sin\\theta)x + 1 \\ge 0$이 성립할 때, $\\theta$의 값의 범위는? (단, $-\\dfrac{\\pi}{2} \\le \\theta \\le \\dfrac{\\pi}{2}$)",
    "choices": [
      "$-\\dfrac{\\pi}{6} \\le \\theta \\le \\dfrac{\\pi}{6}$",
      "$-\\dfrac{\\pi}{3} \\le \\theta \\le \\dfrac{\\pi}{3}$",
      "$-\\dfrac{\\pi}{2} \\le \\theta \\le \\dfrac{\\pi}{6}$",
      "$-\\dfrac{\\pi}{2} \\le \\theta \\le \\dfrac{\\pi}{4}$",
      "$-\\dfrac{\\pi}{4} \\le \\theta \\le \\dfrac{\\pi}{4}$"
    ],
    "answer": "⑤",
    "solution": "모든 실수 $x$에 대하여 이차부등식 $x^2 + 2\\sqrt{2}(\\sin\\theta)x + 1 \\ge 0$이 성립하려면 이차방정식 $x^2 + 2\\sqrt{2}(\\sin\\theta)x + 1 = 0$의 판별식 $D$가 $D \\le 0$이어야 한다.\n$$\\dfrac{D}{4} = (\\sqrt{2}\\sin\\theta)^2 - 1 \\le 0 \\implies 2\\sin^2\\theta - 1 \\le 0 \\implies -\\dfrac{\\sqrt{2}}{2} \\le \\sin\\theta \\le \\dfrac{\\sqrt{2}}{2}$$\n$-\\dfrac{\\pi}{2} \\le \\theta \\le \\dfrac{\\pi}{2}$에서 이 부등식을 만족시키는 $\\theta$의 값의 범위는 $-\\dfrac{\\pi}{4} \\le \\theta \\le \\dfrac{\\pi}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대 이차부등식의 판별식 D/4<=0 조건을 삼각부등식으로 푸는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.8,
        1.8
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
            -1.571,
            1.571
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
        },
        {
          "type": "horizontal",
          "y": -0.7071,
          "style": "solid",
          "label": "y=-√2/2"
        }
      ],
      "points": [
        {
          "x": -0.7854,
          "y": -0.7071,
          "style": "filled",
          "label": "-π/4"
        },
        {
          "x": 0.7854,
          "y": 0.7071,
          "style": "filled",
          "label": "π/4"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 실수 x에 대한 이차부등식 성립 조건 D/4<=0을 풀고 [-π/2, π/2]에서 θ의 범위를 구하는 2단계 문항이다.",
    "primaryMethod": "D/4=2sin^2θ-1<=0에서 -√2/2<=sinθ<=√2/2를 얻어 -π/4<=θ<=π/4를 구한다.",
    "decisiveStep": "이차항 계수가 양수인 이차식이 항상 0 이상일 조건 D<=0을 세워 사잇값 삼각부등식으로 연결하는 단계",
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
    "sourceQid": "P161-Q20",
    "sourceLocation": "P161 #20",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "주기함수",
      "그래프교점"
    ],
    "content": "함수 $f(x)$가 다음 조건을 만족시킬 때, 함수 $y = f(x)$의 그래프와 직선 $y = \\dfrac{3}{\\pi}x$의 교점의 개수를 구하고, 그 풀이 과정을 서술하시오.\\n\\n(가) 모든 실수 $x$에 대하여 $f\\left(x + \\dfrac{\\pi}{2}\\right) = f(x)$이다.\\n(나) $f(x) = \\begin{cases} a\\tan x & \\left(0 \\le x < \\dfrac{\\pi}{4}\\right) \\\\ a\\sin 2x & \\left(\\dfrac{\\pi}{4} \\le x < \\dfrac{\\pi}{2}\\right) \\end{cases}$\\n(다) 함수 $y = f(x)$의 그래프는 점 $\\left(\\dfrac{\\pi}{3},\\, 3\\sqrt{3}\\right)$을 지난다.",
    "choices": [],
    "answer": "$9$",
    "solution": "조건 (다)에서 $f\\left(\\dfrac{\\pi}{3}\\right) = 3\\sqrt{3}$이고 $\\dfrac{\\pi}{4} \\le \\dfrac{\\pi}{3} < \\dfrac{\\pi}{2}$이므로 조건 (나)에 대입하면\n$$a\\sin\\dfrac{2}{3}\\pi = 3\\sqrt{3} \\implies \\dfrac{\\sqrt{3}}{2}a = 3\\sqrt{3} \\implies a = 6$$\n따라서 $0 \\le x < \\dfrac{\\pi}{2}$에서 $f(x) = \\begin{cases} 6\\tan x & \\left(0 \\le x < \\dfrac{\\pi}{4}\\right) \\\\ 6\\sin 2x & \\left(\\dfrac{\\pi}{4} \\le x < \\dfrac{\\pi}{2}\\right) \\end{cases}$이고 최댓값은 $6$, 최솟값은 $0$이다.\n조건 (가)에 의하여 함수 $f(x)$는 주기가 $\\dfrac{\\pi}{2}$인 주기함수이고 치역이 $\\{y \\mid 0 \\le y \\le 6\\}$이므로, 직선 $y = \\dfrac{3}{\\pi}x$와는 $0 \\le \\dfrac{3}{\\pi}x \\le 6$, 즉 $0 \\le x \\le 2\\pi$인 범위에서만 만날 수 있다.\n$x = 0$일 때 원점 $(0,\\, 0)$에서 만나고, $0 < x \\le 2\\pi$에서는 주기 $\\dfrac{\\pi}{2}$마다 그래프의 산 봉우리와 $2$개의 점에서 만나므로 $4 \\times 2 = 8$개의 교점이 생긴다.\n따라서 구하는 교점의 개수는 $1 + 8 = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조각함수와 주기 조건으로부터 함수식을 구한 뒤 직선과의 교점 개수를 세는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.8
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
          "expr": "3*x/pi",
          "domain": [
            0,
            6.5
          ],
          "style": "solid",
          "label": "y=3x/π"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 6,
          "style": "dashed",
          "label": "y=6"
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
          "x": 6.283,
          "y": 6,
          "style": "filled",
          "label": "(2π, 6)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 (π/3, 3√3)으로 a=6을 확정하고 주기 π/2인 조각함수 그래프와 직선 y=3x/π의 교점 9개를 구하는 3단계 서답형 문항이다.",
    "primaryMethod": "a=6과 주기 π/2, 치역 [0, 6]을 구해 0<=x<=2π에서 원점 1개와 4주기당 2개씩 총 9개 교점을 구한다.",
    "decisiveStep": "f(x)의 치역이 [0, 6]이므로 직선 y=3x/π가 0<=y<=6을 지나는 구간 [0, 2π]에서만 교점을 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 15,
    "sourceQid": "P161-Q21",
    "sourceLocation": "P161 #21",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "그래프교점"
    ],
    "content": "실수 $t$에 대하여 $0 \\le x \\le \\dfrac{3}{2}$에서 $x$에 대한 방정식 $4\\sin 2\\pi x - t = 0$의 서로 다른 실근의 개수를 $f(t)$라 하자. 집합 $X = \\{f(t) \\mid t\\text{는 실수}\\}$의 모든 원소의 합을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$7$",
    "solution": "$4\\sin 2\\pi x - t = 0$에서 $4\\sin 2\\pi x = t$이므로 $f(t)$는 $0 \\le x \\le \\dfrac{3}{2}$에서 함수 $y = 4\\sin 2\\pi x$의 그래프와 직선 $y = t$의 교점의 개수와 같다.\n함수 $y = 4\\sin 2\\pi x$의 주기는 $\\dfrac{2\\pi}{2\\pi} = 1$, 최댓값은 $4$, 최솟값은 $-4$이므로 $0 \\le x \\le \\dfrac{3}{2}$에서 $t$의 값에 따른 교점의 개수 $f(t)$는 다음과 같다.\n(i) $t < -4$ 또는 $t > 4$일 때, $f(t) = 0$\n(ii) $t = -4$일 때, $f(t) = 1$\n(iii) $-4 < t < 0$ 또는 $t = 4$일 때, $f(t) = 2$\n(iv) $0 \\le t < 4$일 때, $f(t) = 4$\n따라서 집합 $X = \\{0,\\, 1,\\, 2,\\, 4\\}$이므로 집합 $X$의 모든 원소의 합은 $0 + 1 + 2 + 4 = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y=4sin(2πx)와 y=t의 교점 개수로 정의된 함수 f(t)의 치역 원소 합을 구하는 서답형 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.15,
        1.65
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
          "expr": "4*sin(2*pi*x)",
          "domain": [
            0,
            1.5
          ],
          "style": "solid",
          "label": "y=4sin(2πx)"
        }
      ],
      "lines": [],
      "points": []
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0<=x<=3/2 구간에서 y=4sin(2πx)와 y=t의 교점 개수를 t 범위에 따라 분류해 치역 {0,1,2,4}의 합을 구하는 3단계 서답형 문항이다.",
    "primaryMethod": "1.5주기 구간 [0, 3/2]에서 y=t와의 교점 개수 f(t)가 0, 1, 2, 4로 나타남을 구해 합 7을 얻는다.",
    "decisiveStep": "x∈[0, 3/2]에서 0<=t<4일 때는 양의 봉우리 2개와 끝점 포함으로 교점이 4개, t=-4일 때는 1개임을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 16,
    "sourceQid": "P162-Q1",
    "sourceLocation": "P162 #1",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "기울기"
    ],
    "content": "닫힌구간 $\\left[0,\\, \\dfrac{2}{3}\\pi\\right]$에서 정의된 함수 $f(x) = -\\sin 3x$가 $x = a$에서 최댓값을 갖고 $x = b$에서 최솟값을 갖는다. 곡선 $y = f(x)$ 위의 두 점 $(a,\\, f(a))$, $(b,\\, f(b))$를 지나는 직선의 기울기는?",
    "choices": [
      "$\\dfrac{4}{\\pi}$",
      "$\\dfrac{6}{\\pi}$",
      "$\\dfrac{3}{\\pi}$",
      "$\\dfrac{8}{\\pi}$",
      "$\\dfrac{12}{\\pi}$"
    ],
    "answer": "②",
    "solution": "함수 $f(x) = -\\sin 3x$의 주기는 $\\dfrac{2\\pi}{3}$이므로 닫힌구간 $\\left[0,\\, \\dfrac{2}{3}\\pi\\right]$에서 $f(x)$는 $x = \\dfrac{\\pi}{2}$일 때 최댓값 $1$, $x = \\dfrac{\\pi}{6}$일 때 최솟값 $-1$을 갖는다.\n따라서 $a = \\dfrac{\\pi}{2}$, $b = \\dfrac{\\pi}{6}$이고 두 점 $\\left(\\dfrac{\\pi}{2},\\, 1\\right)$, $\\left(\\dfrac{\\pi}{6},\\, -1\\right)$을 지나는 직선의 기울기는\n$$\\dfrac{-1 - 1}{\\dfrac{\\pi}{6} - \\dfrac{\\pi}{2}} = \\dfrac{-2}{-\\dfrac{\\pi}{3}} = \\dfrac{6}{\\pi}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 사인함수의 최댓값과 최솟값을 갖는 두 점을 지나는 직선의 기울기를 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.15,
        2.25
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
          "expr": "-sin(3*x)",
          "domain": [
            0,
            2.094
          ],
          "style": "solid",
          "label": "y=-sin 3x"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 0.5236,
          "y": -1,
          "style": "filled",
          "label": "(π/6, -1)"
        },
        {
          "x": 1.5708,
          "y": 1,
          "style": "filled",
          "label": "(π/2, 1)"
        }
      ]
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닫힌구간 [0, 2π/3]에서 y=-sin3x의 최댓점 (π/2, 1)과 최솟점 (π/6, -1)을 잇는 직선의 기울기를 구하는 1단계 문항이다.",
    "primaryMethod": "(π/2, 1)과 (π/6, -1)을 지나는 직선의 기울기 (-2)/(-π/3)=6/π를 구한다.",
    "decisiveStep": "음의 부호가 붙은 -sin3x의 최댓점이 3π/6=π/2, 최솟점이 π/6임을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 17,
    "sourceQid": "P162-Q2",
    "sourceLocation": "P162 #2",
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
      "두점사이거리"
    ],
    "content": "$0 \\le x \\le 6$에서 정의된 함수 $f(x) = 4\\cos\\dfrac{\\pi}{3}x$가 $x = a$에서 최댓값을 갖고 $x = b$에서 최솟값을 갖는다. 곡선 $y = f(x)$ 위의 두 점 $(a,\\, f(a))$, $(b,\\, f(b))$ 사이의 거리는? (단, $a > 0$, $b > 0$)",
    "choices": [
      "$\\sqrt{73}$",
      "$\\sqrt{65}$",
      "$8$",
      "$9$",
      "$\\sqrt{85}$"
    ],
    "answer": "①",
    "solution": "함수 $f(x) = 4\\cos\\dfrac{\\pi}{3}x$의 주기는 $\\dfrac{2\\pi}{\\dfrac{\\pi}{3}} = 6$, 최댓값은 $4$, 최솟값은 $-4$이다.\n$0 \\le x \\le 6$이고 $a > 0$, $b > 0$이므로 $x = 6$에서 최댓값 $4$, $x = 3$에서 최솟값 $-4$를 갖는다.\n따라서 $a = 6$, $b = 3$이므로 두 점 $(6,\\, 4)$, $(3,\\, -4)$ 사이의 거리는\n$$\\sqrt{(6 - 3)^2 + \\{4 - (-4)\\}^2} = \\sqrt{9 + 64} = \\sqrt{73}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인함수의 최댓점과 최솟점 사이의 거리를 구하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        6.4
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
          "expr": "4*cos(pi*x/3)",
          "domain": [
            0,
            6
          ],
          "style": "solid",
          "label": "y=4cos(πx/3)"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 6,
          "y": 4,
          "style": "filled",
          "label": "(6, 4)"
        },
        {
          "x": 3,
          "y": -4,
          "style": "filled",
          "label": "(3, -4)"
        }
      ]
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 6인 코사인함수에서 양수인 최댓점 (6, 4)와 최솟점 (3, -4) 사이의 거리를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "a=6, b=3에서 두 점 (6, 4)와 (3, -4) 사이의 거리 √(3^2+8^2)=√73을 구한다.",
    "decisiveStep": "조건 a>0에 의해 최댓점의 x좌표가 0이 아니라 한 주기 끝점 x=6임을 선택하는 단계",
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
    "sourceQid": "P163-Q3",
    "sourceLocation": "P163 #3",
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
      "삼각함수그래프",
      "대칭성"
    ],
    "content": "곡선 $y = \\sin\\dfrac{\\pi}{2}x$ ($0 \\le x \\le 5$)가 직선 $y = k$ ($0 < k < 1$)와 만나는 서로 다른 세 점을 $y$축에서 가까운 순서대로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$라 하자. 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$의 $x$좌표의 합이 $\\dfrac{27}{4}$일 때, 선분 $\\mathrm{AB}$의 길이는?",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\sin\\dfrac{\\pi}{2}x$의 주기는 $\\dfrac{2\\pi}{\\dfrac{\\pi}{2}} = 4$이다.\n세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$의 $x$좌표를 각각 $x_1$, $x_2$, $x_3$이라 하면 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $x = 1$에 대하여 대칭이므로\n$$\\dfrac{x_1 + x_2}{2} = 1 \\implies x_2 = 2 - x_1$$\n또, 점 $\\mathrm{C}$는 점 $\\mathrm{A}$를 $x$축의 방향으로 한 주기 $4$만큼 평행이동한 점이므로 $x_3 = x_1 + 4$이다.\n세 점의 $x$좌표의 합이 $\\dfrac{27}{4}$이므로\n$$x_1 + (2 - x_1) + (x_1 + 4) = \\dfrac{27}{4} \\implies 6 + x_1 = \\dfrac{27}{4} \\implies x_1 = \\dfrac{3}{4}$$\n따라서 $x_2 = 2 - \\dfrac{3}{4} = \\dfrac{5}{4}$이므로 $\\overline{\\mathrm{AB}} = x_2 - x_1 = \\dfrac{5}{4} - \\dfrac{3}{4} = \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        5.4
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
          "expr": "sin(pi*x/2)",
          "domain": [
            0,
            5
          ],
          "style": "solid",
          "label": "y=sin(πx/2)"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.924,
          "style": "solid",
          "label": "y=k"
        }
      ],
      "points": [
        {
          "x": 0.75,
          "y": 0.924,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 1.25,
          "y": 0.924,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 4.75,
          "y": 0.924,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭축 x=1과 주기 4를 이용해 x_1, x_2를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 x=1과 주기 4를 이용해 세 교점 x좌표를 x_1의 식으로 나타내고 합 27/4로부터 AB=1/2을 구하는 2단계 문항이다.",
    "primaryMethod": "x_2=2-x_1, x_3=x_1+4에서 6+x_1=27/4, x_1=3/4, x_2=5/4, AB=1/2를 구한다.",
    "decisiveStep": "세 교점 x_1, x_2, x_3을 대칭성(x_2=2-x_1)과 주기성(x_3=x_1+4)으로 단일 변수 x_1으로 통일하는 단계",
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
    "sourceQid": "P163-Q4",
    "sourceLocation": "P163 #4",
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
      "삼각함수그래프",
      "대칭성"
    ],
    "content": "곡선 $y = \\cos\\dfrac{\\pi}{2}x$ ($0 \\le x \\le 10$)가 직선 $y = k$ ($0 < k < 1$)와 만나는 서로 다른 다섯 개의 점을 $y$축에서 가까운 순서대로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$, $\\mathrm{E}$라 하자. 다섯 개의 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$, $\\mathrm{E}$의 $x$좌표의 합이 $\\dfrac{73}{3}$일 때, 선분 $\\mathrm{CD}$의 길이는?",
    "choices": [
      "$\\dfrac{8}{3}$",
      "$3$",
      "$\\dfrac{10}{3}$",
      "$\\dfrac{11}{3}$",
      "$4$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\cos\\dfrac{\\pi}{2}x$의 주기는 $\\dfrac{2\\pi}{\\dfrac{\\pi}{2}} = 4$이다.\n다섯 개의 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$, $\\mathrm{E}$의 $x$좌표를 각각 $x_1$, $x_2$, $x_3$, $x_4$, $x_5$라 하면\n두 점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $x = 2$에 대하여 대칭이므로 $x_2 = 4 - x_1$이고, 주기 $4$에 의하여\n$$x_3 = x_1 + 4, \\qquad x_4 = x_2 + 4 = 8 - x_1, \\qquad x_5 = x_1 + 8$$\n다섯 점의 $x$좌표의 합이 $\\dfrac{73}{3}$이므로\n$$x_1 + (4 - x_1) + (x_1 + 4) + (8 - x_1) + (x_1 + 8) = 24 + x_1 = \\dfrac{73}{3} \\implies x_1 = \\dfrac{1}{3}$$\n따라서 $x_2 = 4 - \\dfrac{1}{3} = \\dfrac{11}{3}$이고, $\\overline{\\mathrm{CD}} = x_4 - x_3 = x_2 - x_1 = \\dfrac{11}{3} - \\dfrac{1}{3} = \\dfrac{10}{3}$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        10.4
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
          "type": "horizontal",
          "y": 0.866,
          "style": "solid",
          "label": "y=k"
        }
      ],
      "points": [
        {
          "x": 0.333,
          "y": 0.866,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 3.667,
          "y": 0.866,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 4.333,
          "y": 0.866,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 7.667,
          "y": 0.866,
          "style": "filled",
          "label": "D"
        },
        {
          "x": 8.333,
          "y": 0.866,
          "style": "filled",
          "label": "E"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭축 x=2와 주기 4를 이용해 5개 교점의 좌표를 x_1로 표현해 CD 길이를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 x=2와 주기 4로 5개 교점 좌표를 x_1로 표현해 합 73/3으로부터 CD=10/3을 구하는 3단계 문항이다.",
    "primaryMethod": "24+x_1=73/3에서 x_1=1/3, x_2=11/3을 구해 CD=AB=10/3을 계산한다.",
    "decisiveStep": "다섯 교점 모두를 첫 교점 x_1의 식으로 표현해 24+x_1=73/3 일차방정식을 세우는 단계",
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
    "sourceQid": "P164-Q5",
    "sourceLocation": "P164 #5",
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
      "미정계수"
    ],
    "content": "두 상수 $a$, $b$에 대하여 함수 $f(x) = a\\sin\\dfrac{\\pi x}{b} + 1$ ($0 \\le x \\le \\dfrac{5}{2}b$)의 그래프와 직선 $y = 6$이 만나는 점을 $x$좌표가 작은 것부터 차례로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$라 하자. $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{AB}} + 6$이고 삼각형 $\\mathrm{AOB}$의 넓이가 $9$일 때, $a^2 + b^2$의 값은? (단, $a > 5$, $b > 0$이고, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$86$",
      "$74$",
      "$80$",
      "$82$",
      "$90$"
    ],
    "answer": "①",
    "solution": "삼각형 $\\mathrm{AOB}$의 높이가 $6$이고 넓이가 $9$이므로\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{AB}} \\times 6 = 9 \\implies \\overline{\\mathrm{AB}} = 3$$\n따라서 $\\overline{\\mathrm{BC}} = 3 + 6 = 9$이다.\n이때 함수 $f(x)$의 주기는 $\\dfrac{2\\pi}{\\dfrac{\\pi}{b}} = 2b$이고, $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AB}} + \\overline{\\mathrm{BC}} = 3 + 9 = 12$이므로\n$$2b = 12 \\implies b = 6$$\n따라서 $f(x) = a\\sin\\dfrac{\\pi}{6}x + 1$의 그래프에서 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $x = 3$에 대하여 대칭이고 $\\overline{\\mathrm{AB}} = 3$이므로 점 $\\mathrm{A}$의 $x$좌표는 $3 - \\dfrac{3}{2} = \\dfrac{3}{2}$이다.\n즉, $\\mathrm{A}\\left(\\dfrac{3}{2},\\, 6\\right)$이 $y = f(x)$ 위의 점이므로\n$$6 = a\\sin\\left(\\dfrac{\\pi}{6} \\times \\dfrac{3}{2}\\right) + 1 \\implies a\\sin\\dfrac{\\pi}{4} = 5 \\implies \\dfrac{\\sqrt{2}}{2}a = 5 \\implies a = 5\\sqrt{2}$$\n그러므로 $a^2 + b^2 = (5\\sqrt{2})^2 + 6^2 = 50 + 36 = 86$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        16
      ],
      "yRange": [
        -6.8,
        8.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "5*sqrt(2)*sin(pi*x/6) + 1",
          "domain": [
            0,
            15
          ],
          "style": "solid",
          "label": "y=f(x)"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 6,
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
            1.5,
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
            4.5,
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
          "x": 1.5,
          "y": 6,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 4.5,
          "y": 6,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 13.5,
          "y": 6,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 △AOB 넓이로 AB=3과 주기 12(b=6)를 구하고 점 A(3/2, 6)을 대입해 a를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "△AOB 넓이 9에서 AB=3과 주기 AC=12(b=6)를 구하고 점 A(3/2, 6)을 대입해 a=5√2를 구하는 3단계 문항이다.",
    "primaryMethod": "AB=3, BC=9에서 주기 2b=12(b=6)를 구하고 A(3/2, 6) 대입으로 a=5√2, a^2+b^2=86을 얻는다.",
    "decisiveStep": "선분 AC의 길이가 함수 f(x)의 한 주기 2b와 같음을 이용해 b=6을 먼저 구하는 단계",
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
    "sourceQid": "P164-Q6",
    "sourceLocation": "P164 #6",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "도형융합"
    ],
    "content": "두 양수 $a$, $b$에 대하여 곡선 $y = a\\sin b\\pi x$ ($0 \\le x \\le \\dfrac{3}{b}$)가 직선 $y = a$와 만나는 서로 다른 두 점을 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 직선 $y = -a$와 만나는 점을 $\\mathrm{C}$라 하자. $\\angle\\mathrm{ACB} = \\dfrac{\\pi}{2}$인 직각삼각형 $\\mathrm{ACB}$의 넓이가 $9$일 때, $a + b$의 값은?",
    "choices": [
      "$\\dfrac{5}{3}$",
      "$\\dfrac{7}{4}$",
      "$\\dfrac{9}{5}$",
      "$\\dfrac{11}{6}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "함수 $y = a\\sin b\\pi x$의 주기는 $\\dfrac{2\\pi}{b\\pi} = \\dfrac{2}{b}$이므로 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$의 좌표는 각각\n$$\\mathrm{A}\\left(\\dfrac{1}{2b},\\, a\\right), \\qquad \\mathrm{B}\\left(\\dfrac{5}{2b},\\, a\\right), \\qquad \\mathrm{C}\\left(\\dfrac{3}{2b},\\, -a\\right)$$\n점 $\\mathrm{C}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 $\\triangle\\mathrm{ACB}$는 $\\overline{\\mathrm{CA}} = \\overline{\\mathrm{CB}}$, $\\angle\\mathrm{ACB} = \\dfrac{\\pi}{2}$인 직각이등변삼각형이므로 $\\overline{\\mathrm{AH}} = \\overline{\\mathrm{BH}} = \\overline{\\mathrm{CH}} = 2a$이다.\n삼각형 $\\mathrm{ACB}$의 넓이가 $9$이므로\n$$\\dfrac{1}{2} \\times 4a \\times 2a = 4a^2 = 9 \\implies a = \\dfrac{3}{2} \\quad (\\because a > 0)$$\n또, $\\overline{\\mathrm{AB}} = \\dfrac{5}{2b} - \\dfrac{1}{2b} = \\dfrac{2}{b}$이고 $\\overline{\\mathrm{AB}} = 4a = 6$이므로 $\\dfrac{2}{b} = 6 \\implies b = \\dfrac{1}{3}$이다.\n따라서 $a + b = \\dfrac{3}{2} + \\dfrac{1}{3} = \\dfrac{11}{6}$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        9.5
      ],
      "yRange": [
        -2,
        2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "1.5*sin(pi*x/3)",
          "domain": [
            0,
            9
          ],
          "style": "solid",
          "label": "y=asin(bπx)"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 1.5,
          "style": "solid",
          "label": "y=a"
        },
        {
          "type": "horizontal",
          "y": -1.5,
          "style": "solid",
          "label": "y=-a"
        },
        {
          "type": "segment",
          "from": [
            1.5,
            1.5
          ],
          "to": [
            4.5,
            -1.5
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            7.5,
            1.5
          ],
          "to": [
            4.5,
            -1.5
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 1.5,
          "y": 1.5,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 7.5,
          "y": 1.5,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 4.5,
          "y": -1.5,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 직각이등변삼각형 ACB의 높이 2a와 밑변 4a로 넓이 4a^2=9를 풀어 a, b를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각이등변삼각형 ACB의 높이 2a와 밑변 4a=2/b 관계로 넓이 9에서 a=3/2, b=1/3을 구하는 3단계 문항이다.",
    "primaryMethod": "직각이등변삼각형 성질로 4a^2=9(a=3/2)를 구하고 주기 2/b=4a=6에서 b=1/3, a+b=11/6을 구한다.",
    "decisiveStep": "세 점 A, B, C가 이루는 삼각형이 직각이등변삼각형이므로 밑변 AB가 높이 2a의 2배인 4a임을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 22,
    "sourceQid": "P165-Q7",
    "sourceLocation": "P165 #7",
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
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "삼각함수사이의관계"
    ],
    "content": "$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$인 $\\theta$에 대하여 $\\sin(-\\theta) = \\dfrac{1}{4}$일 때, $\\tan\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{15}}{4}$",
      "$-\\dfrac{\\sqrt{15}}{15}$",
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{\\sqrt{15}}{15}$",
      "$\\dfrac{\\sqrt{15}}{4}$"
    ],
    "answer": "②",
    "solution": "$\\sin(-\\theta) = -\\sin\\theta = \\dfrac{1}{4}$이므로 $\\sin\\theta = -\\dfrac{1}{4}$이다.\n$\\dfrac{3}{2}\\pi < \\theta < 2\\pi$에서 $\\cos\\theta > 0$이므로\n$$\\cos\\theta = \\sqrt{1 - \\sin^2\\theta} = \\sqrt{1 - \\left(-\\dfrac{1}{4}\\right)^2} = \\dfrac{\\sqrt{15}}{4}$$\n따라서 $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{-\\dfrac{1}{4}}{\\dfrac{\\sqrt{15}}{4}} = -\\dfrac{1}{\\sqrt{15}} = -\\dfrac{\\sqrt{15}}{15}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음각 변환과 제4사분면 부호로 sinθ에서 tanθ를 구하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sinθ=-1/4에서 cosθ=√15/4를 구하고 tanθ=sinθ/cosθ를 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin(-θ)=-sinθ=1/4과 제4사분면 부호 cosθ>0으로부터 tanθ=-√15/15를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "sinθ=-1/4과 제4사분면 부호 cosθ=√15/4에서 tanθ=-√15/15를 구한다.",
    "decisiveStep": "sin(-θ)=-sinθ 변환 후 제4사분면에서 cosθ가 양수임을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 23,
    "sourceQid": "P165-Q8",
    "sourceLocation": "P165 #8",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "삼각함수사이의관계"
    ],
    "content": "$\\pi < \\theta < \\dfrac{3}{2}\\pi$인 $\\theta$에 대하여 $\\sin(\\pi + \\theta) + \\cos\\left(\\dfrac{\\pi}{2} + \\theta\\right) = \\dfrac{\\sqrt{5}}{5}$일 때, $\\dfrac{1}{\\tan\\theta}$의 값은?",
    "choices": [
      "$\\sqrt{5}$",
      "$3$",
      "$\\sqrt{11}$",
      "$\\sqrt{17}$",
      "$\\sqrt{19}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin(\\pi + \\theta) = -\\sin\\theta$, $\\cos\\left(\\dfrac{\\pi}{2} + \\theta\\right) = -\\sin\\theta$이므로 주어진 등식은\n$$-2\\sin\\theta = \\dfrac{\\sqrt{5}}{5} \\implies \\sin\\theta = -\\dfrac{\\sqrt{5}}{10}$$\n$\\pi < \\theta < \\dfrac{3}{2}\\pi$에서 $\\cos\\theta < 0$이므로\n$$\\cos\\theta = -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\left(-\\dfrac{\\sqrt{5}}{10}\\right)^2} = -\\sqrt{\\dfrac{95}{100}} = -\\dfrac{\\sqrt{95}}{10}$$\n따라서 $\\dfrac{1}{\\tan\\theta} = \\dfrac{\\cos\\theta}{\\sin\\theta} = \\dfrac{-\\dfrac{\\sqrt{95}}{10}}{-\\dfrac{\\sqrt{5}}{10}} = \\sqrt{19}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환으로 sinθ 값을 구하고 제3사분면 부호로 1/tanθ를 구하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "-2sinθ=√5/5에서 sinθ=-√5/10, cosθ=-√95/10을 구해 cosθ/sinθ=√19를 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환으로 sinθ=-√5/10을 구한 뒤 제3사분면 부호로 cosθ=-√95/10을 구해 1/tanθ=√19를 계산하는 2단계 문항이다.",
    "primaryMethod": "-2sinθ=√5/5에서 sinθ=-√5/10, cosθ=-√95/10을 구해 cosθ/sinθ=√19를 얻는다.",
    "decisiveStep": "제3사분면에서 cosθ<0이므로 음의 제곱근을 택해 1/tanθ=cosθ/sinθ가 양수 √19가 됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 24,
    "sourceQid": "P166-Q9",
    "sourceLocation": "P166 #9",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
      "삼각부등식"
    ],
    "content": "$0 < x \\le 2\\pi$일 때, 방정식 $\\sin^2 x = \\cos^2 x - \\cos x$와 부등식 $\\sin x > \\cos x$를 동시에 만족시키는 모든 $x$의 값의 합은?",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\pi$",
      "$\\dfrac{4}{3}\\pi$"
    ],
    "answer": "③",
    "solution": "$\\sin^2 x = \\cos^2 x - \\cos x$에서 $1 - \\cos^2 x = \\cos^2 x - \\cos x$이므로\n$$2\\cos^2 x - \\cos x - 1 = 0 \\implies (\\cos x - 1)(2\\cos x + 1) = 0$$\n따라서 $\\cos x = 1$ 또는 $\\cos x = -\\dfrac{1}{2}$이다.\n$0 < x \\le 2\\pi$에서 방정식의 해는 $x = \\dfrac{2}{3}\\pi,\\, \\dfrac{4}{3}\\pi,\\, 2\\pi$이다.\n한편, $0 < x \\le 2\\pi$에서 부등식 $\\sin x > \\cos x$의 해는 $\\dfrac{\\pi}{4} < x < \\dfrac{5}{4}\\pi$이다.\n따라서 두 조건을 동시에 만족시키는 $x$의 값은 $x = \\dfrac{2}{3}\\pi$뿐이므로 구하는 합은 $\\dfrac{2}{3}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 삼각방정식의 해 중 부등식 sinx>cosx를 만족하는 해만 선별해 합산하는 문항이므로 발문 그림이 불필요함."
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
          "x": 0.7854,
          "y": 0.7071,
          "style": "filled",
          "label": "π/4"
        },
        {
          "x": 3.927,
          "y": -0.7071,
          "style": "filled",
          "label": "5π/4"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식 2cos^2x-cosx-1=0의 세 해 중 부등식 sinx>cosx(π/4<x<5π/4)를 만족하는 2π/3을 고르는 2단계 문항이다.",
    "primaryMethod": "방정식 해 2π/3, 4π/3, 2π 중 부등식 π/4<x<5π/4를 만족하는 값은 2π/3이다.",
    "decisiveStep": "sinx>cosx의 해 범위 (π/4, 5π/4)를 구해 방정식의 세 해 중 2π/3만 남기는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  },
  {
    "id": 25,
    "sourceQid": "P166-Q10",
    "sourceLocation": "P166 #10",
    "displayNo": "25",
    "sourceOrdinal": 25,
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
      "각변환"
    ],
    "content": "$0 < x \\le 4\\pi$일 때, 방정식 $6\\sin^2 x + \\cos x - 5 = 0$과 부등식 $\\sin\\left(\\dfrac{3}{2}\\pi - x\\right) < \\cos x$를 동시에 만족시키는 모든 $x$의 값의 합은?",
    "choices": [
      "$4\\pi$",
      "$6\\pi$",
      "$8\\pi$",
      "$10\\pi$",
      "$12\\pi$"
    ],
    "answer": "③",
    "solution": "$6\\sin^2 x + \\cos x - 5 = 0$에서 $6(1 - \\cos^2 x) + \\cos x - 5 = 0$이므로\n$$6\\cos^2 x - \\cos x - 1 = 0 \\implies (3\\cos x + 1)(2\\cos x - 1) = 0$$\n따라서 $\\cos x = -\\dfrac{1}{3}$ 또는 $\\cos x = \\dfrac{1}{2}$이다.\n한편, $\\sin\\left(\\dfrac{3}{2}\\pi - x\\right) = -\\cos x$이므로 부등식 $-\\cos x < \\cos x$에서 $\\cos x > 0$이다.\n따라서 두 조건을 동시에 만족시키려면 $\\cos x = \\dfrac{1}{2}$이어야 한다.\n$0 < x \\le 4\\pi$에서 $\\cos x = \\dfrac{1}{2}$의 해는 $x = \\dfrac{\\pi}{3},\\, \\dfrac{5}{3}\\pi,\\, \\dfrac{7}{3}\\pi,\\, \\dfrac{11}{3}\\pi$이므로\n모든 $x$의 값의 합은 $\\dfrac{\\pi}{3} + \\dfrac{5}{3}\\pi + \\dfrac{7}{3}\\pi + \\dfrac{11}{3}\\pi = \\dfrac{24}{3}\\pi = 8\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 삼각방정식과 각 변환 부등식 cosx>0을 연립해 2주기 구간의 근의 합을 구하는 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        12.8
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
          "y": 0.5,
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
        },
        {
          "x": 11.519,
          "y": 0.5,
          "style": "filled",
          "label": "11π/3"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 방정식에서 cosx=-1/3, 1/2을 구하고 각 변환 부등식 cosx>0으로 cosx=1/2을 택해 [0, 4π] 근의 합 8π를 구하는 2단계 문항이다.",
    "primaryMethod": "6cos^2x-cosx-1=0과 cosx>0에서 cosx=1/2(0<x<=4π)의 네 근 π/3, 5π/3, 7π/3, 11π/3의 합 8π를 구한다.",
    "decisiveStep": "sin(3π/2-x)=-cosx 변환으로 얻은 부등식 cosx>0을 이용해 cosx=-1/3을 배제하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  }
];
