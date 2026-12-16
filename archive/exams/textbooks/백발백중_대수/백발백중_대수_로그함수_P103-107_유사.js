window.examTitle = "백발백중_대수_로그함수_P103-107_유사";
window.examDisplayTitle = "백발백중_대수_로그함수_P103-107_유사";
window.examMeta = {
  "stem": "백발백중_대수_로그함수_P103-107_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P103-107",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 24,
  "generatedAt": "2026-12-01",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P103-Q06",
    "sourceLocation": "P103 #06",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_3(x - a)$의 그래프의 점근선이 두 함수 $y = \\log_3 \\dfrac{x}{9}$, $y = -\\log_3 x$의 그래프와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 4$일 때, 상수 $a$의 값은? (단, $a > 3$)",
    "choices": [
      "$9$",
      "$12$",
      "$27$",
      "$18$",
      "$36$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\log_3(x - a)$의 그래프의 점근선은 직선 $x = a$이므로 두 점 $\\mathrm{A}$, $\\mathrm{B}$의 좌표는 $$\\mathrm{A}\\left(a, \\log_3 \\dfrac{a}{9}\\right), \\quad \\mathrm{B}(a, -\\log_3 a)$$ 이다. $a > 3$일 때 $\\log_3 \\dfrac{a}{9} > -\\log_3 a$이므로 $$\\begin{aligned} \\overline{\\mathrm{AB}} &= \\log_3 \\dfrac{a}{9} - (-\\log_3 a) \\\\ &= \\log_3 a - \\log_3 9 + \\log_3 a = 2\\log_3 a - 2 \\end{aligned}$$ 이다. $\\overline{\\mathrm{AB}} = 4$이므로 $$2\\log_3 a - 2 = 4 \\implies 2\\log_3 a = 6 \\implies \\log_3 a = 3 \\implies a = 3^3 = 27$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        32
      ],
      "yRange": [
        -4,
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
          "expr": "ln(x - 27)/ln(3)",
          "domain": [
            27.15,
            31.5
          ],
          "style": "solid",
          "label": "y=log_3(x-a)"
        },
        {
          "expr": "ln(x/9)/ln(3)",
          "domain": [
            0.8,
            31
          ],
          "style": "solid",
          "label": "y=log_3(x/9)"
        },
        {
          "expr": "-ln(x)/ln(3)",
          "domain": [
            0.5,
            31
          ],
          "style": "solid",
          "label": "y=-log_3 x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 27,
          "style": "dashed",
          "label": "x=a"
        }
      ],
      "points": [
        {
          "x": 27,
          "y": 1,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 27,
          "y": -3,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 점근선 x=a와 두 곡선의 교점 A, B의 y좌표 차 2log_3 a - 2 = 4를 푸는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 점근선 방정식과 두 교점 사이의 세로 거리를 로그의 성질로 정리해 푸는 2단계 문항이다.",
    "primaryMethod": "점근선 x=a와 두 곡선의 교점 A(a, log_3(a/9)), B(a, -log_3 a)에서 AB=2*log_3 a-2=4를 풀어 a=27을 구한다.",
    "decisiveStep": "함수 y=log_3(x-a)의 점근선이 x=a임을 이용해 두 교점 A, B의 x좌표를 모두 a로 놓는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 2,
    "sourceQid": "P103-Q07",
    "sourceLocation": "P103 #07",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_3 x$의 그래프보다 위쪽에 있는 점 $\\mathrm{A}$와 $x$축 위의 두 점 $\\mathrm{B}$, $\\mathrm{C}$, 함수 $y = \\log_3 x$의 그래프 위의 한 점 $\\mathrm{D}$에 대하여 사각형 $\\mathrm{ABCD}$는 한 변의 길이가 $3$인 정사각형이다. 선분 $\\mathrm{AB}$와 함수 $y = \\log_3 x$의 그래프의 교점을 $\\mathrm{E}$라 하고, 사각형 $\\mathrm{EFGB}$가 정사각형이 되도록 점 $\\mathrm{F}$와 $x$축 위의 점 $\\mathrm{G}$를 잡을 때, 정사각형 $\\mathrm{EFGB}$의 한 변의 길이는? (단, 점 $\\mathrm{A}$는 제$1$사분면 위에 있고, 점 $\\mathrm{G}$는 선분 $\\mathrm{BC}$ 위에 있지 않다.)",
    "choices": [
      "$3 - \\log_3 2$",
      "$3\\log_3 2$",
      "$1 + 2\\log_3 2$",
      "$1 + 3\\log_3 2$",
      "$2 + \\log_3 2$"
    ],
    "answer": "④",
    "solution": "정사각형 $\\mathrm{ABCD}$의 한 변의 길이가 $3$이므로 점 $\\mathrm{D}$의 $y$좌표는 $3$이다. 점 $\\mathrm{D}$가 함수 $y = \\log_3 x$의 그래프 위의 점이므로 $$\\log_3 x = 3 \\implies x = 3^3 = 27$$ 이다. 따라서 $\\mathrm{D}(27, 3)$, $\\mathrm{C}(27, 0)$이고, $\\overline{\\mathrm{BC}} = 3$이므로 점 $\\mathrm{B}$의 $x$좌표는 $$27 - 3 = 24$$ 이다. 점 $\\mathrm{E}$는 선분 $\\mathrm{AB}$와 함수 $y = \\log_3 x$의 그래프의 교점이므로 $$\\mathrm{E}(24, \\log_3 24)$$ 이다. 그러므로 정사각형 $\\mathrm{EFGB}$의 한 변의 길이는 $$\\overline{\\mathrm{EB}} = \\log_3 24 = \\log_3\\left(3 \\times 2^3\\right) = 1 + 3\\log_3 2$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        30
      ],
      "yRange": [
        -0.8,
        4.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(3)",
          "domain": [
            0.5,
            29
          ],
          "style": "solid",
          "label": "y=log_3 x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            24,
            0
          ],
          "to": [
            24,
            3
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            24,
            3
          ],
          "to": [
            27,
            3
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            27,
            3
          ],
          "to": [
            27,
            0
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            21.11,
            0
          ],
          "to": [
            21.11,
            2.89
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            21.11,
            2.89
          ],
          "to": [
            24,
            2.89
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        },
        {
          "x": 24,
          "y": 3,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 24,
          "y": 0,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 27,
          "y": 0,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 27,
          "y": 3,
          "style": "filled",
          "label": "D"
        },
        {
          "x": 24,
          "y": 2.89,
          "style": "filled",
          "label": "E"
        },
        {
          "x": 21.11,
          "y": 2.89,
          "style": "filled",
          "label": "F"
        },
        {
          "x": 21.11,
          "y": 0,
          "style": "filled",
          "label": "G"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점 D(27, 3)에서 점 B(24, 0)과 점 E(24, log_3 24)의 좌표를 차례로 구하는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 그래프와 접하는 정사각형의 한 변의 길이로부터 꼭짓점의 좌표를 역추적하는 2단계 문항이다.",
    "primaryMethod": "정사각형 ABCD의 한 변의 길이 3에서 D(27, 3), B(24, 0)을 구하고 E(24, log_3 24)로부터 정사각형 EFGB의 한 변의 길이 EB = log_3 24 = 1+3*log_3 2를 얻는다.",
    "decisiveStep": "점 D의 y좌표가 3임을 이용해 x좌표 3^3=27을 구하고 가로로 3만큼 왼쪽인 점 B의 x좌표 24를 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 3,
    "sourceQid": "P103-Q08",
    "sourceLocation": "P103 #08",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "두 함수 $y = a^{x-p}$, $y = \\log_a x + p$의 그래프가 서로 다른 두 점 $\\mathrm{A}$, $\\mathrm{B}$에서 만나고 $\\overline{\\mathrm{AB}} = 4\\sqrt{2}$이다. 직선 $x + y - 6 = 0$이 선분 $\\mathrm{AB}$의 수직이등분선일 때, $a^4 p$의 값은? (단, $a$, $p$는 상수이고, $a > 1$이다.)",
    "choices": [
      "$3$",
      "$5$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "함수 $y = a^{x-p}$에서 $x - p = \\log_a y \\implies x = \\log_a y + p$이므로 두 함수 $y = a^{x-p}$과 $y = \\log_a x + p$는 서로 역함수 관계이고, $a > 1$이므로 두 교점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $y = x$ 위의 점이다. 따라서 $\\mathrm{A}(m, m)$, $\\mathrm{B}(n, n)$ ($m < n$)이라 하면 $\\overline{\\mathrm{AB}} = 4\\sqrt{2}$에서 $$\\sqrt{(n - m)^2 + (n - m)^2} = \\sqrt{2}(n - m) = 4\\sqrt{2} \\implies n - m = 4 \\quad \\cdots\\cdots;\\text{㉠}$$ 또한 직선 $x + y - 6 = 0$이 선분 $\\mathrm{AB}$의 수직이등분선이므로 선분 $\\mathrm{AB}$의 중점 $\\mathrm{M}\\left(\\dfrac{m + n}{2}, \\dfrac{m + n}{2}\\right)$는 직선 $x + y - 6 = 0$ 위의 점이다. $$\\dfrac{m + n}{2} + \\dfrac{m + n}{2} - 6 = 0 \\implies m + n = 6 \\quad \\cdots\\cdots;\\text{㉡}$$ ㉠, ㉡을 연립하여 풀면 $m = 1$, $n = 5$이므로 $\\mathrm{A}(1, 1)$, $\\mathrm{B}(5, 5)$이다. 점 $\\mathrm{A}(1, 1)$이 곡선 $y = a^{x-p}$ 위의 점이므로 $$1 = a^{1-p} \\implies 1 - p = 0 \\implies p = 1$$ 점 $\\mathrm{B}(5, 5)$가 곡선 $y = a^{x-1}$ 위의 점이므로 $$5 = a^{5-1} = a^4$$ 그러므로 $$a^4 p = 5 \\times 1 = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 관계인 두 함수의 교점 거리와 수직이등분선 조건으로 미정계수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        6.8
      ],
      "yRange": [
        -0.5,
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
          "expr": "5^((x - 1)/4)",
          "domain": [
            -0.3,
            5.8
          ],
          "style": "solid",
          "label": "y=a^(x-p)"
        },
        {
          "expr": "4*ln(x)/ln(5) + 1",
          "domain": [
            0.4,
            6.2
          ],
          "style": "solid",
          "label": "y=log_a x+p"
        },
        {
          "expr": "x",
          "domain": [
            -0.3,
            6
          ],
          "style": "dashed",
          "label": "y=x"
        },
        {
          "expr": "-x + 6",
          "domain": [
            0.5,
            5.5
          ],
          "style": "solid",
          "label": "x+y-6=0"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 1,
          "style": "filled",
          "label": "A(1, 1)"
        },
        {
          "x": 5,
          "y": 5,
          "style": "filled",
          "label": "B(5, 5)"
        },
        {
          "x": 3,
          "y": 3,
          "style": "filled",
          "label": "M(3, 3)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수와 로그함수의 역함수 관계, 직선 y=x 위의 두 교점 거리, 수직이등분선의 중점 조건을 결합하는 3단계 문항이다.",
    "primaryMethod": "역함수 관계인 두 증가함수의 교점 A(m, m), B(n, n)에서 n-m=4와 중점 조건 m+n=6을 연립해 A(1, 1), B(5, 5)를 구하고 p=1, a^4=5에서 a^4*p=5를 얻는다.",
    "decisiveStep": "두 함수가 서로 역함수이므로 교점 A, B가 직선 y=x 위에 있어 A(m, m), B(n, n)으로 놓을 수 있음을 파악하는 단계",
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
    "sourceQid": "P103-Q09",
    "sourceLocation": "P103 #09",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "$a^2 \\le x < a^3$일 때, 세 수 $A = \\dfrac{1}{2}(\\log_a x)^2$, $B = \\log_a x^2$, $C = \\log_a(\\log_a x)$의 대소 관계는? (단, $a > 3$)",
    "choices": [
      "$A < C < B$",
      "$B < A < C$",
      "$B < C < A$",
      "$C < B < A$",
      "$C < A < B$"
    ],
    "answer": "⑤",
    "solution": "$a > 3$이고 $a^2 \\le x < a^3$이므로 각 변에 밑이 $a$인 로그를 취하면 $$2 \\le \\log_a x < 3$$ 이다. $\\log_a x = t$로 놓으면 $2 \\le t < 3$이고 $$A = \\dfrac{1}{2}t^2, \\quad B = 2t, \\quad C = \\log_a t$$ 이다.\n\n\n1. $A$와 $B$의 대소 비교: $$A - B = \\dfrac{1}{2}t^2 - 2t = \\dfrac{1}{2}t(t - 4) < 0 ;;(\\because 2 \\le t < 3)$$ 이므로 $A < B$이고, $2 \\le t < 3$에서 $A = \\dfrac{1}{2}t^2 \\ge \\dfrac{1}{2} \\times 2^2 = 2$이다.\n2. $C$의 범위: $2 \\le t < 3 < a$이고 밑이 $a > 3 > 1$이므로 $$0 < \\log_a 2 \\le \\log_a t < \\log_a 3 < \\log_a a = 1 \\implies 0 < C < 1$$\n\n\n따라서 $0 < C < 1 < 2 \\le A < B$이므로 $$C < A < B$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 차의 부호 판정으로 세 로그식의 대소를 비교하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_a x=t(2<=t<3)로 치환해 C<1<2<=A<B를 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "log_a x=t로 치환한 뒤 구간 [2, 3)에서 이차식과 일차식, 그리고 밑이 a>3인 로그식의 범위를 비교하는 3단계 문항이다.",
    "primaryMethod": "log_a x=t(2<=t<3)로 치환해 A-B=(1/2)t(t-4)<0에서 2<=A<B를 얻고 a>3에서 C=log_a t < log_a 3 < 1을 확인해 C < A < B를 판별한다.",
    "decisiveStep": "a>3 조건으로부터 2<=t<3에서 C=log_a t < log_a 3 < 1이고 A=(1/2)t^2 >= 2임을 비교해 C < A를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 5,
    "sourceQid": "P103-Q10",
    "sourceLocation": "P103 #10",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_2\\left(2^x + 7\\right) - \\log_{\\frac{1}{2}}\\left(2^{-x} + 7\\right)$의 최솟값은?",
    "choices": [
      "$6$",
      "$3$",
      "$4$",
      "$5$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$-\\log_{\\frac{1}{2}}\\left(2^{-x} + 7\\right) = \\log_2\\left(2^{-x} + 7\\right)$이므로 주어진 함수를 정리하면 $$\\begin{aligned} y &= \\log_2\\left(2^x + 7\\right) + \\log_2\\left(2^{-x} + 7\\right) \\\\ &= \\log_2\\left\\{\\left(2^x + 7\\right)\\left(2^{-x} + 7\\right)\\right\\} \\\\ &= \\log_2\\left\\{1 + 7\\left(2^x + 2^{-x}\\right) + 49\\right\\} \\\\ &= \\log_2\\left\\{7\\left(2^x + 2^{-x}\\right) + 50\\right\\} \\end{aligned}$$ 이다. $2^x > 0$, $2^{-x} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$7\\left(2^x + 2^{-x}\\right) + 50 \\ge 7 \\times 2\\sqrt{2^x \\times 2^{-x}} + 50 = 14 + 50 = 64$$ 이다. (단, 등호는 $2^x = 2^{-x}$, 즉 $x = 0$일 때 성립한다.) 밑이 $2 > 1$이므로 구하는 최솟값은 $$\\log_2 64 = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질과 산술·기하평균으로 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 7(2^x+2^(-x))+50 >= 64에 산술·기하평균을 적용하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 변환으로 두 로그를 합치고 진수에 산술평균과 기하평균의 관계를 적용해 최솟값을 구하는 2단계 문항이다.",
    "primaryMethod": "밑을 2로 통일해 y=log_2(7(2^x+2^(-x))+50)으로 정리하고 산술·기하평균으로 진수의 최솟값 64를 구해 최솟값 log_2 64 = 6을 얻는다.",
    "decisiveStep": "-log_(1/2)(2^(-x)+7) = log_2(2^(-x)+7)로 바꾸어 두 로그의 합을 진수의 곱 7(2^x+2^(-x))+50으로 합치는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 6,
    "sourceQid": "P104-Q11",
    "sourceLocation": "P104 #11",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "$\\log_5{\\log_3(\\log_2 x)} = 0$을 만족시키는 $x$의 값은?",
    "choices": [
      "$4$",
      "$9$",
      "$8$",
      "$16$",
      "$27$"
    ],
    "answer": "③",
    "solution": "$\\log_5{\\log_3(\\log_2 x)} = 0$에서 $$\\log_3(\\log_2 x) = 5^0 = 1$$ 이므로 $$\\log_2 x = 3^1 = 3 \\implies x = 2^3 = 8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼중 로그방정식의 해를 로그의 정의로 구하는 기초 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "바깥 로그부터 차례로 5^0=1, 3^1=3, 2^3=8을 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 정의를 바깥쪽부터 순차적으로 적용하여 해를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "log_5(log_3(log_2 x))=0에서 log_3(log_2 x)=1, log_2 x=3을 차례로 풀어 x=2^3=8을 구한다.",
    "decisiveStep": "바깥쪽 로그부터 로그의 정의를 차례로 적용해 안쪽 진수의 값을 1, 3, 8로 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_089",
    "rpmPrimaryRecordId": "H2-M1-RPM-089"
  },
  {
    "id": 7,
    "sourceQid": "P104-Q12",
    "sourceLocation": "P104 #12",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_3(-x + k)$의 그래프가 $y = \\log_3 x$의 그래프와 만나는 점을 $\\mathrm{P}$라 하고, 함수 $y = \\log_3(-x + k)$의 그래프가 $y = -\\log_3 x$의 그래프와 만나는 점 중 $x$좌표가 작은 점을 $\\mathrm{Q}$라 하자. 두 점 $\\mathrm{P}$, $\\mathrm{Q}$의 $x$좌표의 차가 $3$일 때, 상수 $k$의 값은? (단, $k > 3$)",
    "choices": [
      "$6$",
      "$2\\sqrt{10}$",
      "$2\\sqrt{11}$",
      "$4\\sqrt{3}$",
      "$2\\sqrt{13}$"
    ],
    "answer": "②",
    "solution": "두 점 $\\mathrm{P}$, $\\mathrm{Q}$의 $x$좌표의 차가 $3$이므로 점 $\\mathrm{Q}$의 $x$좌표를 $a$ ($a > 0$)라 하면 점 $\\mathrm{P}$의 $x$좌표는 $a + 3$이다. 점 $\\mathrm{Q}$는 두 함수 $y = \\log_3(-x + k)$, $y = -\\log_3 x$의 그래프의 교점이므로 $$\\begin{aligned} \\log_3(-a + k) &= -\\log_3 a = \\log_3 \\dfrac{1}{a} \\\\ -a + k &= \\dfrac{1}{a} \\quad \\cdots\\cdots;\\text{㉠} \\end{aligned}$$ 또한 점 $\\mathrm{P}$는 두 함수 $y = \\log_3(-x + k)$, $y = \\log_3 x$의 그래프의 교점이므로 $$\\begin{aligned} \\log_3{-(a + 3) + k} &= \\log_3(a + 3) \\\\ -(a + 3) + k &= a + 3 \\implies k = 2a + 6 \\quad \\cdots\\cdots;\\text{㉡} \\end{aligned}$$ ㉡을 ㉠에 대입하면 $$-a + (2a + 6) = \\dfrac{1}{a} \\implies a + 6 = \\dfrac{1}{a} \\implies a^2 + 6a - 1 = 0$$ $a > 0$이므로 근의 공식에 의하여 $$a = -3 + \\sqrt{10}$$ 따라서 ㉡에서 $$k = 2\\left(-3 + \\sqrt{10}\\right) + 6 = 2\\sqrt{10}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        6.8
      ],
      "yRange": [
        -2,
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
          "expr": "ln(x)/ln(3)",
          "domain": [
            0.15,
            6.2
          ],
          "style": "solid",
          "label": "y=log_3 x"
        },
        {
          "expr": "-ln(x)/ln(3)",
          "domain": [
            0.12,
            6.2
          ],
          "style": "solid",
          "label": "y=-log_3 x"
        },
        {
          "expr": "ln(-x + 6.325)/ln(3)",
          "domain": [
            -0.3,
            6.2
          ],
          "style": "solid",
          "label": "y=log_3(-x+k)"
        }
      ],
      "points": [
        {
          "x": 3.162,
          "y": 1.048,
          "style": "filled",
          "label": "P"
        },
        {
          "x": 0.162,
          "y": 1.656,
          "style": "filled",
          "label": "Q"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점 Q, P의 x좌표를 각각 a, a+3으로 놓고 -a+k=1/a와 k=2a+6을 연립하는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 로그함수의 두 교점의 x좌표 차 조건을 이용해 연립방정식을 세우고 이차방정식의 양근으로 상수 k를 구하는 3단계 문항이다.",
    "primaryMethod": "점 Q, P의 x좌표를 a, a+3(a>0)으로 놓아 -a+k=1/a와 -(a+3)+k=a+3을 연립하고 a^2+6a-1=0에서 a=-3+sqrt(10), k=2a+6=2*sqrt(10)을 구한다.",
    "decisiveStep": "두 교점 Q, P의 x좌표를 a, a+3으로 설정해 진수 비교로부터 -a+k=1/a와 k=2a+6을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 8,
    "sourceQid": "P104-Q13",
    "sourceLocation": "P104 #13",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "부등식 $\\log_2(7x + 8) \\ge \\dfrac{2}{\\log_x 2}$를 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$8$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "진수의 조건에서 $7x + 8 > 0 \\implies x > -\\dfrac{8}{7}$이고, 밑의 조건에서 $$x > 0, \\quad x \\ne 1 \\quad \\cdots\\cdots;\\text{㉠}$$ 이다. 밑의 변환 공식에 의하여 $\\dfrac{1}{\\log_x 2} = \\log_2 x$이므로 주어진 부등식은 $$\\log_2(7x + 8) \\ge 2\\log_2 x = \\log_2 x^2$$ 이다. 밑이 $2 > 1$이므로 $$7x + 8 \\ge x^2 \\implies x^2 - 7x - 8 \\le 0 \\implies (x + 1)(x - 8) \\le 0 \\implies -1 \\le x \\le 8 \\quad \\cdots\\cdots;\\text{㉡}$$ ㉠, ㉡의 공통 범위는 $$0 < x < 1;\\text{ 또는 }; 1 < x \\le 8$$ 이므로 이를 만족시키는 정수 $x$는 $2$, $3$, $4$, $5$, $6$, $7$, $8$의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑에 미지수가 포함된 로그부등식의 정수 해의 개수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 조건(x>0, x!=1)과 x^2-7x-8<=0을 연립하여 정수 2~8의 7개를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 변환으로 로그부등식을 이차부등식으로 바꾸고 밑 조건 x!=1을 적용해 정수 해를 세는 2단계 문항이다.",
    "primaryMethod": "밑의 조건 x>0, x!=1과 밑 변환 후 7x+8>=x^2에서 얻은 -1<=x<=8을 연립해 x=1을 제외한 정수 2, 3, ..., 8의 7개를 구한다.",
    "decisiveStep": "우변 분모 log_x 2의 밑에 x가 있으므로 밑의 조건 x>0, x!=1을 적용해 정수 해에서 x=1을 반드시 제외하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 9,
    "sourceQid": "P104-Q14",
    "sourceLocation": "P104 #14",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "두 함수 $y = \\left(\\dfrac{1}{3}\\right)^x$, $y = \\log_3 x$의 그래프와 직선 $y = x$가 다음 조건을 만족한다. 첫 번째 곡선 위에 두 점 $(a,e)$, $(d,c)$가 있고 두 번째 곡선 위에 점 $(e,d)$가 있다. 이때 보기에서 옳은 것만을 있는 대로 고른 것은?\n\n\n[보기] ㄱ. $\\left(\\dfrac{1}{3}\\right)^d = c$ ㄴ. $a + d = 0$ ㄷ. $\\log_3 c = a$",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "주어진 점의 좌표를 이용하면 다음과 같다.\n\n\n* ㄱ. 점 $(d, c)$는 함수 $y = \\left(\\dfrac{1}{3}\\right)^x$의 그래프 위의 점이므로 $\\left(\\dfrac{1}{3}\\right)^d = c$이다. (참)\n* ㄴ. 점 $(a, e)$는 함수 $y = \\left(\\dfrac{1}{3}\\right)^x$의 그래프 위의 점이므로 $$e = \\left(\\dfrac{1}{3}\\right)^a = 3^{-a} \\implies a = -\\log_3 e$$ 이고, 점 $(e, d)$는 함수 $y = \\log_3 x$의 그래프 위의 점이므로 $d = \\log_3 e$이다. 따라서 $$a + d = -\\log_3 e + \\log_3 e = 0$$ 이다. (참)\n* ㄷ. ㄴ에서 $-d = a$이고, ㄱ에서 $c = \\left(\\dfrac{1}{3}\\right)^d = 3^{-d} = 3^a$이므로 $$\\log_3 c = a$$ 이다. (참)\n\n\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.8,
        3.6
      ],
      "yRange": [
        -1.2,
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
          "expr": "(1/3)^x",
          "domain": [
            -1.1,
            2.5
          ],
          "style": "solid",
          "label": "y=(1/3)^x"
        },
        {
          "expr": "ln(x)/ln(3)",
          "domain": [
            0.28,
            3.4
          ],
          "style": "solid",
          "label": "y=log_3 x"
        },
        {
          "expr": "x",
          "domain": [
            -1.1,
            3.3
          ],
          "style": "solid",
          "label": "y=x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            3,
            0
          ],
          "to": [
            3,
            1
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            -1,
            3
          ],
          "to": [
            3,
            3
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            -1,
            0
          ],
          "to": [
            -1,
            3
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            1,
            0
          ],
          "to": [
            1,
            1
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            1
          ],
          "to": [
            3,
            1
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0.333,
            0
          ],
          "to": [
            0.333,
            0.333
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            0.333
          ],
          "to": [
            1,
            0.333
          ],
          "style": "dotted",
          "label": ""
        }
      ],
      "points": [
        {
          "x": -1,
          "y": 0,
          "style": "filled",
          "label": "a"
        },
        {
          "x": -0.5,
          "y": 0,
          "style": "filled",
          "label": "b"
        },
        {
          "x": 0.333,
          "y": 0,
          "style": "filled",
          "label": "c"
        },
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "d"
        },
        {
          "x": 3,
          "y": 0,
          "style": "filled",
          "label": "e"
        },
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "1"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 점선 경로로부터 (d, c), (a, e), (e, d)의 좌표를 읽어 확인하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 y=x와 축에 평행한 보조선들을 따라 지수함수와 로그함수 위의 점의 좌표를 연쇄 추론하는 3단계 문항이다.",
    "primaryMethod": "직선 y=x를 이용해 두 곡선 위의 점 (d, c), (a, e), (e, d)의 좌표를 읽어 (1/3)^d=c, a=-log_3 e=-d, log_3 c=-d=a를 모두 확인한다.",
    "decisiveStep": "점 (a, e)가 y=(1/3)^x 위의 점이고 점 (e, d)가 y=log_3 x 위의 점이므로 a = -log_3 e = -d임을 연결하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 10,
    "sourceQid": "P104-Q15",
    "sourceLocation": "P104 #15",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_3 x$의 그래프 위의 한 점 $\\mathrm{A}$를 지나고 $x$축에 평행한 직선이 함수 $y = 2^{x-9}$의 그래프와 만나는 점을 $\\mathrm{B}$, 점 $\\mathrm{B}$를 지나고 $y$축에 평행한 직선이 함수 $y = \\log_3 x$의 그래프와 만나는 점을 $\\mathrm{C}$, 점 $\\mathrm{C}$를 지나고 $x$축에 평행한 직선이 함수 $y = 2^{x-9}$의 그래프와 만나는 점을 $\\mathrm{D}$라 하자. $\\overline{\\mathrm{AB}} = 6$, $\\overline{\\mathrm{CD}} = 1$일 때, 선분 $\\mathrm{AD}$의 길이는? (단, 점 $\\mathrm{A}$의 $x$좌표는 $1$보다 크다.)",
    "choices": [
      "$\\sqrt{46}$",
      "$4\\sqrt{3}$",
      "$\\sqrt{52}$",
      "$\\sqrt{53}$",
      "$5\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{A}$의 좌표를 $(a, \\log_3 a)$ ($a > 1$)라 하면 $\\overline{\\mathrm{AB}} = 6$이므로 $$\\mathrm{B}\\left(a + 6, 2^{a-3}\\right), \\quad \\mathrm{C}(a + 6, \\log_3(a + 6))$$ 이고, $\\overline{\\mathrm{CD}} = 1$이므로 $$\\mathrm{D}\\left(a + 7, 2^{a-2}\\right)$$ 이다. 두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $y$좌표가 같으므로 $$\\log_3 a = 2^{a-3} \\quad \\cdots\\cdots;\\text{㉠}$$ 또한 두 점 $\\mathrm{C}$, $\\mathrm{D}$의 $y$좌표가 같으므로 $$\\log_3(a + 6) = 2^{a-2} = 2 \\times 2^{a-3} \\quad \\cdots\\cdots;\\text{㉡}$$ ㉠을 ㉡에 대입하면 $$\\begin{aligned} \\log_3(a + 6) &= 2\\log_3 a = \\log_3 a^2 \\\\ a + 6 &= a^2 \\implies a^2 - a - 6 = 0 \\\\ (a + 2)(a - 3) &= 0 \\end{aligned}$$ $a > 1$이므로 $a = 3$이다. 따라서 $\\mathrm{A}(3, 1)$, $\\mathrm{D}(10, 2)$이므로 $$\\overline{\\mathrm{AD}} = \\sqrt{(10 - 3)^2 + (2 - 1)^2} = \\sqrt{49 + 1} = \\sqrt{50} = 5\\sqrt{2}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        11.5
      ],
      "yRange": [
        -0.8,
        3.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(3)",
          "domain": [
            0.45,
            11
          ],
          "style": "solid",
          "label": "y=log_3 x"
        },
        {
          "expr": "2^(x - 9)",
          "domain": [
            6.5,
            10.6
          ],
          "style": "solid",
          "label": "y=2^(x-9)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            3,
            1
          ],
          "to": [
            9,
            1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            9,
            1
          ],
          "to": [
            9,
            2
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            9,
            2
          ],
          "to": [
            10,
            2
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 3,
          "y": 1,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 9,
          "y": 1,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 9,
          "y": 2,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 10,
          "y": 2,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A(a, log_3 a)로 놓고 log_3 a = 2^(a-3)과 log_3(a+6) = 2^(a-2)에서 a=3을 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수와 지수함수 사이의 계단형 선분 길이 조건으로부터 지수항을 소거해 좌표를 구하는 3단계 문항이다.",
    "primaryMethod": "A(a, log_3 a)에서 AB=6, CD=1을 이용해 log_3 a = 2^(a-3)과 log_3(a+6) = 2^(a-2) = 2*log_3 a를 얻고 a^2-a-6=0에서 a=3, AD=5*sqrt(2)를 구한다.",
    "decisiveStep": "2^(a-2) = 2*2^(a-3) = 2*log_3 a를 이용해 지수항 2^(a-3)을 소거하고 log_3(a+6)=log_3(a^2)으로 바꾸는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 11,
    "sourceQid": "P105-Q16",
    "sourceLocation": "P105 #16",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "이차함수 $y = f(x)$의 그래프가 다음 조건을 만족한다. 세 점 $(2,0)$, $(5,0)$, $(0,4)$를 지난다. 이때 부등식 $\\log_{\\frac{1}{4}} f(x) \\ge -1$을 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$11$",
      "$12$",
      "$14$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "진수의 조건에서 $f(x) > 0$이므로 주어진 그래프에서 $$x < 2;\\text{ 또는 }; x > 5 \\quad \\cdots\\cdots;\\text{㉠}$$ 이다. $\\log_{\\frac{1}{4}} f(x) \\ge -1 = \\log_{\\frac{1}{4}} 4$에서 밑이 $\\dfrac{1}{4} < 1$이므로 $$f(x) \\le 4$$ 이고, 주어진 그래프에서 $f(x) \\le 4$인 $x$의 값의 범위는 $$0 \\le x \\le 7 \\quad \\cdots\\cdots;\\text{㉡}$$ 이다. ㉠, ㉡의 공통 범위는 $$0 \\le x < 2;\\text{ 또는 }; 5 < x \\le 7$$ 이므로 이를 만족시키는 정수 $x$는 $0$, $1$, $6$, $7$이다. 따라서 모든 정수 $x$의 값의 합은 $$0 + 1 + 6 + 7 = 14$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.2,
        8.2
      ],
      "yRange": [
        -1.8,
        5.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "0.4*(x - 2)*(x - 5)",
          "domain": [
            -0.5,
            7.5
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
            4
          ],
          "to": [
            7,
            4
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            7,
            0
          ],
          "to": [
            7,
            4
          ],
          "style": "dotted",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 4,
          "style": "filled",
          "label": "4"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "2"
        },
        {
          "x": 5,
          "y": 0,
          "style": "filled",
          "label": "5"
        },
        {
          "x": 7,
          "y": 0,
          "style": "filled",
          "label": "7"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 f(x)>0인 범위(x<2 또는 x>5)와 f(x)<=4인 범위(0<=x<=7)를 바로 읽는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프에서 진수 조건 구간과 부등식 해 구간을 각각 읽어 교집합의 정수 해를 구하는 2단계 문항이다.",
    "primaryMethod": "진수 조건 f(x)>0(x<2 또는 x>5)과 밑 1/4<1에서 얻은 f(x)<=4(0<=x<=7)를 연립해 0<=x<2 또는 5<x<=7의 정수 0, 1, 6, 7의 합 14를 구한다.",
    "decisiveStep": "f(x)<=4의 해 0<=x<=7에서 진수 조건 f(x)>0을 적용해 2<=x<=5 구간을 제외하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 12,
    "sourceQid": "P105-Q17",
    "sourceLocation": "P105 #17",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "농산물의 가격은 유통 과정을 한 번 거칠 때마다 같은 비율로 인상된다. 유통 과정을 $10$번 거친 어떤 농산물의 소비자 가격이 원산지 생산 가격의 $2.51$배였다고 할 때, 이 농산물의 소비자 가격이 원산지 생산 가격의 $2$배보다 크지 않도록 하려면 유통 과정을 최대 몇 번까지만 거쳐야 하는가? (단, $\\log 2.51 = 0.40$, $\\log 2 = 0.30$으로 계산한다.)",
    "choices": [
      "$4$번",
      "$5$번",
      "$6$번",
      "$7$번",
      "$8$번"
    ],
    "answer": "④",
    "solution": "농산물의 원산지 생산 가격을 $A$원이라 하고, 유통 과정을 한 번 거칠 때마다 가격이 $r$배가 된다고 하면 유통 과정을 $10$번 거친 소비자 가격이 $2.51A$원이므로 $$Ar^{10} = 2.51A \\implies r^{10} = 2.51 \\implies r = 2.51^{\\frac{1}{10}}$$ 이다. 유통 과정을 $n$번 거쳤을 때 소비자 가격이 원산지 생산 가격의 $2$배보다 크지 않다고 하면 $$A\\left(2.51^{\\frac{1}{10}}\\right)^n \\le 2A \\implies 2.51^{\\frac{n}{10}} \\le 2$$ 이다. 양변에 상용로그를 취하면 $$\\begin{aligned} \\dfrac{n}{10}\\log 2.51 &\\le \\log 2 \\\\ 0.04n &\\le 0.30 \\\\ n &\\le \\dfrac{0.30}{0.04} = 7.5 \\end{aligned}$$ 따라서 유통 과정을 최대 $7$번까지만 거쳐야 한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유통 단계별 일정 비율 가격 인상에 대한 상용로그 부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "r^10 = 2.51에서 2.51^(n/10) <= 2의 양변에 상용로그를 취해 n<=7.5를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10회 누적 인상 배율로부터 1회 배율을 거듭제곱으로 나타내고 상용로그 부등식을 푸는 2단계 활용 문항이다.",
    "primaryMethod": "1회 인상 배율 r=2.51^(1/10)을 구하고 2.51^(n/10) <= 2의 양변에 상용로그를 취해 (n/10)*0.40 <= 0.30에서 n<=7.5, 최대 7번을 얻는다.",
    "decisiveStep": "10회 유통 후 배율 r^10=2.51로부터 n회 유통 후 배율을 r^n = 2.51^(n/10)으로 나타내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 13,
    "sourceQid": "P105-Q18",
    "sourceLocation": "P105 #18",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "직선 $x = k$ ($k > 1$)가 두 함수 $y = \\log_2 x$, $y = \\log_4 x$의 그래프와 만나는 점을 각각 $\\mathrm{P}$, $\\mathrm{Q}$라 하자. $\\overline{\\mathrm{PQ}} = \\dfrac{3}{2}$일 때, 두 함수 $y = \\log_2 x$, $y = \\log_4 x$의 그래프와 직선 $x = k$로 둘러싸인 영역 또는 그 경계에 있는 점 중에서 $x$좌표와 $y$좌표가 모두 정수인 점의 개수를 구하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "두 점 $\\mathrm{P}$, $\\mathrm{Q}$의 좌표는 $\\mathrm{P}(k, \\log_2 k)$, $\\mathrm{Q}(k, \\log_4 k)$이고 $k > 1$이므로 $$\\overline{\\mathrm{PQ}} = \\log_2 k - \\log_4 k = \\log_2 k - \\dfrac{1}{2}\\log_2 k = \\dfrac{1}{2}\\log_2 k$$ 이다. $\\overline{\\mathrm{PQ}} = \\dfrac{3}{2}$이므로 $$\\dfrac{1}{2}\\log_2 k = \\dfrac{3}{2} \\implies \\log_2 k = 3 \\implies k = 8$$ 이다. 따라서 $1 \\le x \\le 8$이고 $\\log_4 x \\le y \\le \\log_2 x$인 영역(경계 포함)에서 $x$, $y$가 모두 정수인 점을 $y$의 값에 따라 세면:\n\n\n* $y = 0$일 때: $\\log_4 x \\le 0 \\le \\log_2 x \\implies x = 1$ ($1$개)\n* $y = 1$일 때: $\\log_4 x \\le 1 \\le \\log_2 x \\implies 2 \\le x \\le 4$이므로 $x = 2, 3, 4$ ($3$개)\n* $y = 2$일 때: $\\log_4 x \\le 2 \\le \\log_2 x$이고 $x \\le 8$이므로 $4 \\le x \\le 8$, 즉 $x = 4, 5, 6, 7, 8$ ($5$개)\n* $y = 3$일 때: $\\log_4 x \\le 3 \\le \\log_2 x$이고 $x \\le 8$이므로 $x = 8$ ($1$개)\n\n\n그러므로 구하는 점의 개수는 $$1 + 3 + 5 + 1 = 10$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.5
      ],
      "yRange": [
        -0.8,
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
            0.55,
            8.8
          ],
          "style": "solid",
          "label": "y=log_2 x"
        },
        {
          "expr": "ln(x)/ln(4)",
          "domain": [
            0.4,
            8.8
          ],
          "style": "solid",
          "label": "y=log_4 x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 8,
          "style": "solid",
          "label": "x=k"
        }
      ],
      "points": [
        {
          "x": 8,
          "y": 3,
          "style": "filled",
          "label": "P"
        },
        {
          "x": 8,
          "y": 1.5,
          "style": "filled",
          "label": "Q"
        }
      ]
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.5
      ],
      "yRange": [
        -0.8,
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
            0.55,
            8.8
          ],
          "style": "solid",
          "label": "y=log_2 x"
        },
        {
          "expr": "ln(x)/ln(4)",
          "domain": [
            0.4,
            8.8
          ],
          "style": "solid",
          "label": "y=log_4 x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 8,
          "style": "solid",
          "label": "x=8"
        },
        {
          "type": "horizontal",
          "y": 1,
          "style": "dotted",
          "label": "y=1"
        },
        {
          "type": "horizontal",
          "y": 2,
          "style": "dotted",
          "label": "y=2"
        },
        {
          "type": "horizontal",
          "y": 3,
          "style": "dotted",
          "label": "y=3"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "(1,0)"
        },
        {
          "x": 2,
          "y": 1,
          "style": "filled",
          "label": ""
        },
        {
          "x": 3,
          "y": 1,
          "style": "filled",
          "label": ""
        },
        {
          "x": 4,
          "y": 1,
          "style": "filled",
          "label": ""
        },
        {
          "x": 4,
          "y": 2,
          "style": "filled",
          "label": ""
        },
        {
          "x": 5,
          "y": 2,
          "style": "filled",
          "label": ""
        },
        {
          "x": 6,
          "y": 2,
          "style": "filled",
          "label": ""
        },
        {
          "x": 7,
          "y": 2,
          "style": "filled",
          "label": ""
        },
        {
          "x": 8,
          "y": 2,
          "style": "filled",
          "label": ""
        },
        {
          "x": 8,
          "y": 3,
          "style": "filled",
          "label": "P(8,3)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 길이 조건으로 경계 k=8을 구하고 두 로그곡선으로 둘러싸인 영역의 정수 좌표 점의 개수를 세는 3단계 서술형 문항이다.",
    "primaryMethod": "PQ=(1/2)log_2 k=3/2에서 k=8을 구하고 1<=x<=8, log_4 x<=y<=log_2 x 영역의 정수 격자점을 y=0, 1, 2, 3별로 세어 1+3+5+1=10개를 얻는다.",
    "decisiveStep": "PQ=3/2로부터 k=8을 확정하고 정수 y=0, 1, 2, 3에 대하여 2^y <= x <= min(4^y, 8)인 정수 x의 개수를 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 14,
    "sourceQid": "P105-Q19",
    "sourceLocation": "P105 #19",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = 2^{x-1} + 2$의 그래프 위의 점 $\\mathrm{A}(3, 6)$과 함수 $y = \\log_2 x - 2$의 그래프 위의 점 $\\mathrm{B}(8, 1)$에 대하여 선분 $\\mathrm{AB}$ 위의 임의의 한 점을 $\\mathrm{P}$라 하자. 점 $\\mathrm{P}$를 지나고 $x$축에 평행한 직선이 함수 $y = \\log_2 x - 2$의 그래프와 만나는 점을 $\\mathrm{H}$, 점 $\\mathrm{P}$를 지나고 $y$축에 평행한 직선이 함수 $y = 2^{x-1} + 2$의 그래프와 만나는 점을 $\\mathrm{K}$라 할 때, $\\overline{\\mathrm{PH}} + \\overline{\\mathrm{PK}}$의 최솟값을 구하시오. (단, 점 $\\mathrm{P}$는 점 $\\mathrm{A}$도 점 $\\mathrm{B}$도 아니다.)",
    "choices": [],
    "answer": "$57$",
    "solution": "두 점 $\\mathrm{A}(3, 6)$, $\\mathrm{B}(8, 1)$을 지나는 직선 $\\mathrm{AB}$의 방정식은 $$y - 6 = \\dfrac{1 - 6}{8 - 3}(x - 3) \\implies y = -x + 9$$ 이다. 점 $\\mathrm{P}$가 선분 $\\mathrm{AB}$ 위의 점이므로 $\\mathrm{P}(t, -t + 9)$ ($3 < t < 8$)라 하자.\n\n\n1. 점 $\\mathrm{H}$의 $y$좌표가 $-t + 9$이므로 $$-t + 9 = \\log_2 x - 2 \\implies \\log_2 x = -t + 11 \\implies x = 2^{-t+11}$$ 따라서 $\\overline{\\mathrm{PH}} = 2^{-t+11} - t$이다.\n2. 점 $\\mathrm{K}$의 $x$좌표가 $t$이므로 $\\mathrm{K}\\left(t, 2^{t-1} + 2\\right)$이고, $$\\overline{\\mathrm{PK}} = \\left(2^{t-1} + 2\\right) - (-t + 9) = 2^{t-1} + t - 7$$ 이다.\n\n\n$2^{-t+11} > 0$, $2^{t-1} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$\\begin{aligned} \\overline{\\mathrm{PH}} + \\overline{\\mathrm{PK}} &= \\left(2^{-t+11} - t\\right) + \\left(2^{t-1} + t - 7\\right) \\\\ &= 2^{-t+11} + 2^{t-1} - 7 \\\\ &\\ge 2\\sqrt{2^{-t+11} \\times 2^{t-1}} - 7 = 2\\sqrt{2^{10}} - 7 = 2 \\times 32 - 7 = 57 \\end{aligned}$$ 이다. (단, 등호는 $-t + 11 = t - 1$, 즉 $t = 6$일 때 성립한다.) 따라서 $\\overline{\\mathrm{PH}} + \\overline{\\mathrm{PK}}$의 최솟값은 **$57$**이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        11
      ],
      "yRange": [
        -1.5,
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
          "expr": "2^(x - 1) + 2",
          "domain": [
            -0.3,
            3.8
          ],
          "style": "solid",
          "label": "y=2^(x-1)+2"
        },
        {
          "expr": "ln(x)/ln(2) - 2",
          "domain": [
            0.6,
            10.5
          ],
          "style": "solid",
          "label": "y=log_2 x-2"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            3,
            6
          ],
          "to": [
            8,
            1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            3.5,
            5.5
          ],
          "to": [
            9.5,
            5.5
          ],
          "style": "dashed",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            3.5,
            5.5
          ],
          "to": [
            3.5,
            7.66
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 3,
          "y": 6,
          "style": "filled",
          "label": "A(3, 6)"
        },
        {
          "x": 8,
          "y": 1,
          "style": "filled",
          "label": "B(8, 1)"
        },
        {
          "x": 3.5,
          "y": 5.5,
          "style": "filled",
          "label": "P"
        },
        {
          "x": 9.5,
          "y": 5.5,
          "style": "filled",
          "label": "H"
        },
        {
          "x": 3.5,
          "y": 7.66,
          "style": "filled",
          "label": "K"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "P(t, -t+9)로 놓아 PH = 2^(-t+11)-t, PK = 2^(t-1)+t-7을 구하고 산술·기하평균을 적용하는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 AB 위의 동점 좌표를 매개변수 t로 나타내고 가로·세로 선분 길이의 합에 산술·기하평균을 적용하는 3단계 서술형 문항이다.",
    "primaryMethod": "직선 AB(y=-x+9) 위의 점 P(t, -t+9)에서 PH=2^(-t+11)-t, PK=2^(t-1)+t-7을 구하고 PH+PK=2^(-t+11)+2^(t-1)-7에 산술·기하평균을 적용해 최솟값 57을 얻는다.",
    "decisiveStep": "PH와 PK를 더할 때 일차항 -t와 +t가 서로 소거되어 2^(-t+11)+2^(t-1)-7만 남음을 확인하는 단계",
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
    "id": 15,
    "sourceQid": "P106-Q01",
    "sourceLocation": "P106 #01",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "$x \\ge 0$에서 정의된 함수 $f(x) = \\log_2\\left(\\dfrac{1}{3}x^2 + 1\\right)$에 대하여 $\\left(f^{-1} \\circ f^{-1}\\right)(2)$의 값은? (단, $f^{-1}$는 $f$의 역함수이다.)",
    "choices": [
      "$3$",
      "$\\sqrt{21}$",
      "$2\\sqrt{5}$",
      "$2\\sqrt{6}$",
      "$3\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$f^{-1}(2) = k$ ($k \\ge 0$)라 하면 $f(k) = 2$이므로 $$\\log_2\\left(\\dfrac{1}{3}k^2 + 1\\right) = 2 \\implies \\dfrac{1}{3}k^2 + 1 = 2^2 = 4 \\implies k^2 = 9$$ $k \\ge 0$이므로 $k = 3$, 즉 $f^{-1}(2) = 3$이다. 다시 $\\left(f^{-1} \\circ f^{-1}\\right)(2) = f^{-1}(3) = l$ ($l \\ge 0$)이라 하면 $f(l) = 3$이므로 $$\\log_2\\left(\\dfrac{1}{3}l^2 + 1\\right) = 3 \\implies \\dfrac{1}{3}l^2 + 1 = 2^3 = 8 \\implies l^2 = 21$$ $l \\ge 0$이므로 $l = \\sqrt{21}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성된 역함수의 함숫값을 역함수 성질 f(k)=c로 두 번 푸는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(k)=2에서 k=3, f(l)=3에서 l=sqrt(21)을 차례로 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 함숫값 성질을 두 번 연속 적용하고 정의역 x>=0 조건으로 양근을 선택하는 2단계 문항이다.",
    "primaryMethod": "f^-1(2)=k(k>=0)에서 f(k)=2를 풀어 k=3을 구하고 f^-1(3)=l(l>=0)에서 f(l)=3을 풀어 l=sqrt(21)을 얻는다.",
    "decisiveStep": "역함수의 식을 직접 구하지 않고 f^-1(2)=k <=> f(k)=2를 두 번 반복 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 16,
    "sourceQid": "P106-Q02",
    "sourceLocation": "P106 #02",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_3 x$와 같은 함수인 것만을 보기에서 있는 대로 고른 것은?\n\n\n[보기] ㄱ. $y = -\\log_3 \\dfrac{1}{x}$ ㄴ. $y = \\log_{\\frac{1}{3}}(-x)$ ㄷ. $y = -2\\log_{\\frac{1}{9}} x$ ㄹ. $y = \\log_9 x^2$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "함수 $y = \\log_3 x$의 정의역은 ${x \\mid x > 0}$이다.\n\n\n* ㄱ. 진수의 조건에서 $\\dfrac{1}{x} > 0 \\implies x > 0$이므로 정의역이 ${x \\mid x > 0}$으로 같고, $x > 0$일 때 $y = -\\log_3 x^{-1} = \\log_3 x$이므로 같은 함수이다.\n* ㄴ. 진수의 조건에서 $-x > 0 \\implies x < 0$이므로 정의역이 ${x \\mid x < 0}$이어서 같은 함수가 아니다.\n* ㄷ. 진수의 조건에서 $x > 0$이므로 정의역이 ${x \\mid x > 0}$으로 같고, $x > 0$일 때 $y = -2\\log_{3^{-2}} x = -2 \\times \\left(-\\dfrac{1}{2}\\log_3 x\\right) = \\log_3 x$이므로 같은 함수이다.\n* ㄹ. 진수의 조건에서 $x^2 > 0 \\implies x \\ne 0$이므로 정의역이 ${x \\mid x \\ne 0\\text{인 실수}}$여서 같은 함수가 아니다.\n\n\n따라서 함수 $y = \\log_3 x$와 같은 함수인 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 함수의 상등 조건(정의역 일치 및 함숫값 일치)을 판별하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기의 진수 조건으로 정의역이 {x | x>0}인지 먼저 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그식을 변형하기 전 원래 식의 진수 조건에 따른 정의역 일치 여부를 판별하는 2단계 문항이다.",
    "primaryMethod": "함수 y=log_3 x와 정의역 {x | x>0} 및 대응 식이 모두 일치하는 것을 판별해 ㄴ(x<0)과 ㄹ(x!=0)을 제외하고 ㄱ, ㄷ을 고른다.",
    "decisiveStep": "ㄹ의 y=log_9(x^2)이 x>0에서는 log_3 x와 같지만 원래 진수 조건 x^2>0에 의해 정의역이 x!=0이므로 같은 함수가 아님을 구별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 17,
    "sourceQid": "P106-Q03",
    "sourceLocation": "P106 #03",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_3(|x| - 3) + 2$에 대한 설명으로 보기에서 옳은 것만을 있는 대로 고른 것은?\n\n\n[보기] ㄱ. 정의역은 ${x \\mid -3 < x < 3}$이다. ㄴ. 치역은 실수 전체의 집합이다. ㄷ. 그래프가 직선 $x = a$와 만나지 않도록 하는 정수 $a$의 개수는 $7$이다.",
    "choices": [
      "ㄴ, ㄷ",
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "* ㄱ. 진수의 조건에서 $|x| - 3 > 0 \\implies |x| > 3$이므로 $x < -3$ 또는 $x > 3$이다. 따라서 정의역은 ${x \\mid x < -3\\text{ 또는 }x > 3}$이다. (거짓)\n* ㄴ. $x > 3$일 때 $y = \\log_3(x - 3) + 2$의 치역이 실수 전체의 집합이므로 주어진 함수의 치역도 실수 전체의 집합이다. (참)\n* ㄷ. 주어진 함수의 정의역이 ${x \\mid x < -3\\text{ 또는 }x > 3}$이므로 그래프가 직선 $x = a$와 만나지 않으려면 $-3 \\le a \\le 3$이어야 한다. 이를 만족시키는 정수 $a$는 $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$의 $7$개이다. (참)\n\n\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값을 포함한 로그함수의 정의역·치역·교점 조건을 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -7.5,
        7.5
      ],
      "yRange": [
        -1.5,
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
          "expr": "ln(x - 3)/ln(3) + 2",
          "domain": [
            3.08,
            7.2
          ],
          "style": "solid",
          "label": "y=log_3(|x|-3)+2"
        },
        {
          "expr": "ln(-x - 3)/ln(3) + 2",
          "domain": [
            -7.2,
            -3.08
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": -3,
          "style": "dashed",
          "label": "x=-3"
        },
        {
          "type": "vertical",
          "x": 3,
          "style": "dashed",
          "label": "x=3"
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
          "x": 3,
          "y": 0,
          "style": "filled",
          "label": "3"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 진수 조건으로부터 정의역과 점근선 사이 구간을 파악하는 2단계 문항이다.",
    "primaryMethod": "진수 조건 |x|-3>0에서 정의역이 x<-3 또는 x>3임을 구하고 치역이 실수 전체이며 직선 x=a와 만나지 않는 구간 -3<=a<=3의 정수 7개를 확인해 ㄴ, ㄷ을 고른다.",
    "decisiveStep": "진수 조건 |x|-3>0으로부터 정의역에서 제외되는 닫힌구간 [-3, 3]이 곧 세로선 x=a와 만나지 않는 범위임을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 18,
    "sourceQid": "P106-Q04",
    "sourceLocation": "P106 #04",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "두 함수 $y = \\log_3 x$, $y = \\log_{\\frac{1}{3}} x$의 그래프가 만나는 점을 $\\mathrm{A}$, 두 함수 $y = \\log_3 x$, $y = \\log_{\\frac{1}{3}} x$의 그래프가 직선 $x = 3^k$과 만나는 점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 하자. 삼각형 $\\mathrm{ABC}$의 넓이가 $26k$일 때, 양수 $k$의 값은?",
    "choices": [
      "$1$",
      "$\\sqrt{3}$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "두 함수 $y = \\log_3 x$, $y = \\log_{\\frac{1}{3}} x$의 그래프가 만나는 점은 $\\mathrm{A}(1, 0)$이고, 직선 $x = 3^k$과 만나는 두 점 $\\mathrm{B}$, $\\mathrm{C}$의 좌표는 $$\\mathrm{B}\\left(3^k, k\\right), \\quad \\mathrm{C}\\left(3^k, -k\\right)$$ 이다. 따라서 삼각형 $\\mathrm{ABC}$의 넓이는 $$\\dfrac{1}{2} \\times \\left(3^k - 1\\right) \\times {k - (-k)} = k\\left(3^k - 1\\right)$$ 이고, 이 넓이가 $26k$이므로 $$k\\left(3^k - 1\\right) = 26k$$ $k > 0$이므로 양변을 $k$로 나누면 $$3^k - 1 = 26 \\implies 3^k = 27 = 3^3 \\implies k = 3$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        10.5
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
          "expr": "ln(x)/ln(3)",
          "domain": [
            0.15,
            10
          ],
          "style": "solid",
          "label": "y=log_3 x"
        },
        {
          "expr": "-ln(x)/ln(3)",
          "domain": [
            0.15,
            10
          ],
          "style": "solid",
          "label": "y=log_(1/3) x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 9,
          "style": "solid",
          "label": "x=3^k"
        },
        {
          "type": "segment",
          "from": [
            1,
            0
          ],
          "to": [
            9,
            2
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
            9,
            -2
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 9,
          "y": 2,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 9,
          "y": -2,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 9,
          "y": 0,
          "style": "filled",
          "label": "3^k"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A(1, 0), B(3^k, k), C(3^k, -k)에서 삼각형 ABC의 넓이 k(3^k-1)=26k를 푸는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 대칭인 두 로그함수와 세로선의 교점으로 이루어진 삼각형의 넓이 식을 세워 지수방정식을 푸는 2단계 문항이다.",
    "primaryMethod": "A(1, 0), B(3^k, k), C(3^k, -k)로부터 삼각형 ABC의 넓이 k(3^k-1)=26k를 세우고 k>0에서 3^k=27, k=3을 구한다.",
    "decisiveStep": "B(3^k, k), C(3^k, -k)에서 밑변 BC=2k, 높이 3^k-1로 삼각형 넓이를 k(3^k-1)로 간단히 나타내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 19,
    "sourceQid": "P106-Q05",
    "sourceLocation": "P106 #05",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_2 x$의 그래프와 직선 $y = x$가 다음 조건을 만족한다. 곡선 위에 세 점 $(b,a)$, $(c,b)$, $(d,c)$가 있다. 이때 다음 중 $\\left(\\dfrac{1}{2}\\right)^{b-c}$의 값과 같은 것은?",
    "choices": [
      "$\\dfrac{c}{a}$",
      "$\\dfrac{d}{b}$",
      "$\\dfrac{d}{c}$",
      "$\\dfrac{b}{d}$",
      "$\\dfrac{c}{d}$"
    ],
    "answer": "③",
    "solution": "주어진 그래프에서 직선 $y = x$를 이용하여 함숫값을 읽으면 $$\\log_2 b = a, \\quad \\log_2 c = b, \\quad \\log_2 d = c$$ 이므로 $$2^a = b, \\quad 2^b = c, \\quad 2^c = d$$ 이다. 따라서 $$\\left(\\dfrac{1}{2}\\right)^{b-c} = \\left(2^{-1}\\right)^{b-c} = 2^{c-b} = \\dfrac{2^c}{2^b} = \\dfrac{d}{c}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.5
      ],
      "yRange": [
        -1,
        5.5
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
            0.45,
            9
          ],
          "style": "solid",
          "label": "y=log_2 x"
        },
        {
          "expr": "x",
          "domain": [
            -0.4,
            5.2
          ],
          "style": "solid",
          "label": "y=x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            1,
            0
          ],
          "to": [
            1,
            1
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            1,
            1
          ],
          "to": [
            2,
            1
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            2,
            0
          ],
          "to": [
            2,
            2
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            2,
            2
          ],
          "to": [
            4,
            2
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            4,
            0
          ],
          "to": [
            4,
            4
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            4,
            4
          ],
          "to": [
            8.5,
            4
          ],
          "style": "dotted",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            8.5,
            0
          ],
          "to": [
            8.5,
            4
          ],
          "style": "dotted",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "a"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "b"
        },
        {
          "x": 4,
          "y": 0,
          "style": "filled",
          "label": "c"
        },
        {
          "x": 8.5,
          "y": 0,
          "style": "filled",
          "label": "d"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 점선에서 log_2 c = b, log_2 d = c를 읽어 2^(c-b) = d/c를 계산하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 y=x와 로그함수 그래프에서 점선을 따라 함숫값 관계를 읽고 지수법칙으로 정리하는 2단계 문항이다.",
    "primaryMethod": "직선 y=x와 y=log_2 x의 그래프에서 log_2 c = b, log_2 d = c를 읽어 2^b=c, 2^c=d로 바꾸고 (1/2)^(b-c) = 2^(c-b) = d/c를 구한다.",
    "decisiveStep": "직선 y=x 위의 점들을 통해 y축 눈금을 x축 눈금 a, b, c로 대응시켜 2^b=c, 2^c=d를 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 20,
    "sourceQid": "P107-Q06",
    "sourceLocation": "P107 #06",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "두 점 $\\mathrm{A}(0, 12)$, $\\mathrm{B}(12, 0)$을 지나는 직선이 두 함수 $y = a^x$, $y = \\log_b x$의 그래프와 만나는 점을 각각 $\\mathrm{P}$, $\\mathrm{Q}$라 하자. $\\overline{\\mathrm{AP}} : \\overline{\\mathrm{PQ}} : \\overline{\\mathrm{QB}} = 1 : 3 : 2$일 때, $a^4 + b^4$의 값은? (단, $a > 1$, $b > 1$)",
    "choices": [
      "$96$",
      "$104$",
      "$112$",
      "$116$",
      "$108$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{AP}} : \\overline{\\mathrm{PQ}} : \\overline{\\mathrm{QB}} = 1 : 3 : 2$이므로 점 $\\mathrm{P}$는 선분 $\\mathrm{AB}$를 $1 : 5$로 내분하는 점이고, 점 $\\mathrm{Q}$는 선분 $\\mathrm{AB}$를 $4 : 2 = 2 : 1$로 내분하는 점이다. 따라서 $$\\begin{aligned} \\mathrm{P}\\left(\\dfrac{1 \\times 12 + 5 \\times 0}{1 + 5}, \\dfrac{1 \\times 0 + 5 \\times 12}{1 + 5}\\right) &= \\mathrm{P}(2, 10) \\[4pt] \\mathrm{Q}\\left(\\dfrac{2 \\times 12 + 1 \\times 0}{2 + 1}, \\dfrac{2 \\times 0 + 1 \\times 12}{2 + 1}\\right) &= \\mathrm{Q}(8, 4) \\end{aligned}$$ 이다. 점 $\\mathrm{P}(2, 10)$이 함수 $y = a^x$의 그래프 위의 점이므로 $$a^2 = 10 \\implies a^4 = \\left(a^2\\right)^2 = 100$$ 이고, 점 $\\mathrm{Q}(8, 4)$가 함수 $y = \\log_b x$의 그래프 위의 점이므로 $$\\log_b 8 = 4 \\implies b^4 = 8$$ 그러므로 $$a^4 + b^4 = 100 + 8 = 108$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        13.5
      ],
      "yRange": [
        -1,
        13.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "10^(x/2)",
          "domain": [
            -0.8,
            2.25
          ],
          "style": "solid",
          "label": "y=a^x"
        },
        {
          "expr": "4*ln(x)/ln(8)",
          "domain": [
            0.6,
            12.8
          ],
          "style": "solid",
          "label": "y=log_b x"
        },
        {
          "expr": "-x + 12",
          "domain": [
            -0.5,
            12.5
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 12,
          "style": "filled",
          "label": "A(12)"
        },
        {
          "x": 12,
          "y": 0,
          "style": "filled",
          "label": "B(12)"
        },
        {
          "x": 2,
          "y": 10,
          "style": "filled",
          "label": "P"
        },
        {
          "x": 8,
          "y": 4,
          "style": "filled",
          "label": "Q"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선분 AB의 1:5 내분점 P(2, 10)과 2:1 내분점 Q(8, 4)를 구해 두 함수에 대입하는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분의 내분점 공식으로 두 교점 P, Q의 좌표를 구하고 지수함수·로그함수 식에 각각 대입하는 3단계 문항이다.",
    "primaryMethod": "AP:PQ:QB=1:3:2로부터 선분 AB의 내분점 P(2, 10), Q(8, 4)를 구하고 a^2=10에서 a^4=100, log_b 8=4에서 b^4=8을 얻어 a^4+b^4=108을 계산한다.",
    "decisiveStep": "AP:PQ:QB=1:3:2로부터 점 P는 AB를 1:5로, 점 Q는 AB를 2:1로 내분하는 점임을 이용해 좌표를 확정하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 21,
    "sourceQid": "P107-Q07",
    "sourceLocation": "P107 #07",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "두 함수 $y = 3^{x+1} - 1$, $y = \\log_{\\frac{1}{2}}(x + a)$의 그래프가 제$2$사분면에서 만나도록 하는 실수 $a$의 값의 범위가 $m < a < n$일 때, $m + n$의 값은?",
    "choices": [
      "$\\dfrac{7}{4}$",
      "$\\dfrac{9}{4}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{11}{4}$"
    ],
    "answer": "②",
    "solution": "함수 $y = 3^{x+1} - 1$의 그래프는 두 점 $(-1, 0)$, $(0, 2)$를 지나는 증가함수이다. 감소함수 $y = \\log_{\\frac{1}{2}}(x + a)$의 그래프가 함수 $y = 3^{x+1} - 1$의 그래프와 제$2$사분면($x < 0$, $y > 0$)에서 만나려면 두 점 $(-1, 0)$과 $(0, 2)$ 사이를 지나야 한다.\n\n\n1. 함수 $y = \\log_{\\frac{1}{2}}(x + a)$의 그래프가 점 $(0, 2)$를 지날 때: $$2 = \\log_{\\frac{1}{2}} a \\implies a = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$$\n2. 함수 $y = \\log_{\\frac{1}{2}}(x + a)$의 그래프가 점 $(-1, 0)$을 지날 때: $$0 = \\log_{\\frac{1}{2}}(-1 + a) \\implies -1 + a = 1 \\implies a = 2$$\n\n\n따라서 $\\dfrac{1}{4} < a < 2$이므로 $m = \\dfrac{1}{4}$, $n = 2$이고 $$m + n = \\dfrac{1}{4} + 2 = \\dfrac{9}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 로그함수가 제2사분면에서 만날 조건을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2.5,
        2.2
      ],
      "yRange": [
        -1.5,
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
          "expr": "3^(x + 1) - 1",
          "domain": [
            -2.3,
            0.5
          ],
          "style": "solid",
          "label": "y=3^(x+1)-1"
        },
        {
          "expr": "-ln(x + 0.25)/ln(2)",
          "domain": [
            -0.18,
            2
          ],
          "style": "dashed",
          "label": "a=1/4"
        },
        {
          "expr": "-ln(x + 2)/ln(2)",
          "domain": [
            -1.85,
            2
          ],
          "style": "dashed",
          "label": "a=2"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": 0,
          "style": "filled",
          "label": "(-1, 0)"
        },
        {
          "x": 0,
          "y": 2,
          "style": "filled",
          "label": "(0, 2)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프의 제2사분면 양 끝 절편을 경계로 로그함수의 평행이동 범위를 결정하는 3단계 문항이다.",
    "primaryMethod": "함수 y=3^(x+1)-1의 제2사분면 경계점 (-1, 0)과 (0, 2)를 함수 y=log_(1/2)(x+a)에 대입해 1/4 < a < 2를 구하고 m+n=9/4를 얻는다.",
    "decisiveStep": "제2사분면 내부에서 두 단조함수가 만나기 위한 경계가 지수함수의 x절편 (-1, 0)과 y절편 (0, 2)를 지날 때임을 포착하는 단계",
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
    "id": 22,
    "sourceQid": "P107-Q08",
    "sourceLocation": "P107 #08",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_3 x$의 그래프가 $x$축과 만나는 점을 $\\mathrm{A}$라 하고, $y = \\log_3 x$의 그래프 위의 점 $\\mathrm{P}(a, b)$ ($a > 1$)에서 $x$축, $y$축에 내린 수선의 발을 각각 $\\mathrm{Q}$, $\\mathrm{R}$라 하자. $\\square\\mathrm{OAPR} : \\triangle\\mathrm{AQP} = 14 : 13$일 때, $a + b$의 값은? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$11$",
      "$18$",
      "$24$",
      "$30$",
      "$32$"
    ],
    "answer": "④",
    "solution": "$\\mathrm{A}(1, 0)$, $\\mathrm{Q}(a, 0)$, $\\mathrm{R}(0, b)$이므로 삼각형 $\\mathrm{AQP}$와 사다리꼴 $\\mathrm{OAPR}$의 넓이는 각각 $$\\triangle\\mathrm{AQP} = \\dfrac{1}{2}(a - 1)b, \\quad \\square\\mathrm{OAPR} = \\dfrac{1}{2}(a + 1)b$$ 이다. $\\square\\mathrm{OAPR} : \\triangle\\mathrm{AQP} = 14 : 13$이므로 $$(a + 1) : (a - 1) = 14 : 13 \\implies 13(a + 1) = 14(a - 1) \\implies a = 27$$ 이다. 점 $\\mathrm{P}(27, b)$는 함수 $y = \\log_3 x$의 그래프 위의 점이므로 $$b = \\log_3 27 = 3$$ 따라서 $$a + b = 27 + 3 = 30$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        29
      ],
      "yRange": [
        -0.6,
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
          "expr": "ln(x)/ln(3)",
          "domain": [
            0.4,
            28
          ],
          "style": "solid",
          "label": "y=log_3 x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            1,
            0
          ],
          "to": [
            27,
            3
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            3
          ],
          "to": [
            27,
            3
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            27,
            0
          ],
          "to": [
            27,
            3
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
          "y": 0,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 27,
          "y": 0,
          "style": "filled",
          "label": "Q"
        },
        {
          "x": 27,
          "y": 3,
          "style": "filled",
          "label": "P"
        },
        {
          "x": 0,
          "y": 3,
          "style": "filled",
          "label": "R"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사다리꼴 OAPR과 삼각형 AQP의 높이가 b로 같음을 이용해 (a+1):(a-1)=14:13을 푸는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 그래프 위의 점에서 축에 내린 수선의 발로 만든 사다리꼴과 삼각형의 넓이 비로 좌표를 구하는 2단계 문항이다.",
    "primaryMethod": "사다리꼴 OAPR과 삼각형 AQP의 넓이 비 (a+1)b/2 : (a-1)b/2 = 14 : 13에서 a=27을 구하고 b=log_3 27=3에서 a+b=30을 얻는다.",
    "decisiveStep": "두 도형의 높이가 b로 같으므로 넓이의 비가 (a+1) : (a-1) = 14 : 13과 같음을 이용해 b를 약분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 23,
    "sourceQid": "P107-Q09",
    "sourceLocation": "P107 #09",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "곡선 $y = 2^x$이 $y$축과 만나는 점을 $\\mathrm{A}$, 곡선 $y = \\log_2(x - 5)$가 $x$축과 만나는 점을 $\\mathrm{B}$라 하자. 곡선 $y = 2^x$ 위의 한 점 $\\mathrm{C}(1, 2)$와 곡선 $y = \\log_2(x - 5)$ 위의 한 점 $\\mathrm{D}$에 대하여 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{BD}}$일 때, 삼각형 $\\mathrm{CBD}$의 넓이는? (단, 점 $\\mathrm{D}$의 $x$좌표는 점 $\\mathrm{B}$의 $x$좌표보다 크다.)",
    "choices": [
      "$\\dfrac{7}{2}$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$4$",
      "$\\dfrac{9}{2}$"
    ],
    "answer": "①",
    "solution": "점 $\\mathrm{A}$의 좌표는 $(0, 1)$이므로 $$\\overline{\\mathrm{AC}} = \\sqrt{(1 - 0)^2 + (2 - 1)^2} = \\sqrt{2}$$ 이고, 점 $\\mathrm{B}$의 좌표는 $\\log_2(x - 5) = 0$에서 $x = 6$이므로 $\\mathrm{B}(6, 0)$이다. 한편 함수 $y = \\log_2(x - 5)$의 그래프는 함수 $y = 2^x$의 그래프를 직선 $y = x$에 대하여 대칭이동한 후 $x$축의 방향으로 $5$만큼 평행이동한 것이다. 이 변환에 의하여 두 점 $\\mathrm{A}(0, 1)$, $\\mathrm{C}(1, 2)$는 각각 $$\\mathrm{A}(0, 1) \\to (1, 0) \\to \\mathrm{B}(6, 0), \\quad \\mathrm{C}(1, 2) \\to (2, 1) \\to (7, 1)$$ 로 이동하고, 곡선 $y = \\log_2(x - 5)$ 위의 점 $\\mathrm{D}$에 대하여 $x_{\\mathrm{D}} > 6$이고 $\\overline{\\mathrm{BD}} = \\overline{\\mathrm{AC}} = \\sqrt{2}$이므로 $$\\mathrm{D}(7, 1)$$ 이다. 직선 $\\mathrm{BD}$의 방정식은 $y = x - 6$, 즉 $x - y - 6 = 0$이고, 점 $\\mathrm{C}(1, 2)$에서 직선 $x - y - 6 = 0$까지의 거리는 $$d = \\dfrac{|1 - 2 - 6|}{\\sqrt{1^2 + (-1)^2}} = \\dfrac{7}{\\sqrt{2}}$$ 따라서 삼각형 $\\mathrm{CBD}$의 넓이는 $$\\dfrac{1}{2} \\times \\overline{\\mathrm{BD}} \\times d = \\dfrac{1}{2} \\times \\sqrt{2} \\times \\dfrac{7}{\\sqrt{2}} = \\dfrac{7}{2}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.5,
        8.5
      ],
      "yRange": [
        -1.2,
        3.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^x",
          "domain": [
            -1.2,
            1.7
          ],
          "style": "solid",
          "label": "y=2^x"
        },
        {
          "expr": "ln(x - 5)/ln(2)",
          "domain": [
            5.45,
            8.2
          ],
          "style": "solid",
          "label": "y=log_2(x-5)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            1,
            2
          ],
          "to": [
            6,
            0
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            6,
            0
          ],
          "to": [
            7,
            1
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            7,
            1
          ],
          "to": [
            1,
            2
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 1,
          "y": 2,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 6,
          "y": 0,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 7,
          "y": 1,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=x 대칭이동과 x축 방향 5 평행이동으로 A(0,1)->B(6,0), C(1,2)->D(7,1)을 구해 삼각형 CBD의 넓이를 계산하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수와 평행이동된 로그함수 사이의 대칭·평행이동 대응 관계로 점 D의 좌표를 찾고 삼각형 넓이를 구하는 3단계 문항이다.",
    "primaryMethod": "y=2^x를 y=x에 대칭이동한 후 x축 방향으로 5만큼 평행이동하면 y=log_2(x-5)가 되고 A(0, 1)->B(6, 0), C(1, 2)->D(7, 1)로 대응됨을 이용해 삼각형 CBD의 넓이 7/2를 구한다.",
    "decisiveStep": "역함수 대칭이동과 평행이동을 결합해 AC=BD를 만족시키는 점 D의 좌표가 C(1, 2)->(2, 1)->D(7, 1)임을 도출하는 단계",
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
    "id": 24,
    "sourceQid": "P107-Q10",
    "sourceLocation": "P107 #10",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "$1 < a < b$일 때, 세 수 $P = \\log_a(ab)$, $Q = \\log_b \\dfrac{a}{b^2}$, $R = \\log_b \\dfrac{b^2}{a}$의 대소 관계는?",
    "choices": [
      "$P < Q < R$",
      "$Q < P < R$",
      "$Q < R < P$",
      "$R < P < Q$",
      "$R < Q < P$"
    ],
    "answer": "③",
    "solution": "$1 < a < b$이므로 $$\\log_a b > \\log_a a = 1, \\quad 0 = \\log_b 1 < \\log_b a < \\log_b b = 1$$ 이다. 로그의 성질로 세 수 $P$, $Q$, $R$를 각각 정리하면 $$\\begin{aligned} P &= \\log_a(ab) = 1 + \\log_a b > 1 + 1 = 2 \\[4pt] Q &= \\log_b \\dfrac{a}{b^2} = \\log_b a - 2 < 1 - 2 = -1 < 0 \\[4pt] R &= \\log_b \\dfrac{b^2}{a} = 2 - \\log_b a \\implies 1 < R < 2 \\end{aligned}$$ 이다. 따라서 $$Q < 0 < 1 < R < 2 < P \\implies Q < R < P$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "1<a<b 조건에서 로그의 성질과 부호·범위로 세 수의 대소를 비교하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_a b > 1과 0 < log_b a < 1을 이용해 Q < 0 < 1 < R < 2 < P를 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1보다 큰 두 밑과 진수의 대소 관계에서 로그 값의 범위를 구해 세 수의 대소를 판별하는 2단계 문항이다.",
    "primaryMethod": "1<a<b에서 log_a b > 1과 0 < log_b a < 1임을 이용해 P=1+log_a b > 2, Q=log_b a-2 < -1, 1 < R=2-log_b a < 2로 범위를 나누어 Q < R < P를 판별한다.",
    "decisiveStep": "1 < a < b로부터 log_a b > 1과 0 < log_b a < 1의 범위를 각각 구해 세 수 P, Q, R가 속하는 구간을 분리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  }
];
