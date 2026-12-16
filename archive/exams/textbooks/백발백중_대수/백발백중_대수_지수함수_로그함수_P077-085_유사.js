window.examTitle = "백발백중_대수_지수함수_로그함수_P077-085_유사";
window.examDisplayTitle = "백발백중_대수_지수함수_로그함수_P077-085_유사";
window.examMeta = {
  "stem": "백발백중_대수_지수함수_로그함수_P077-085_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P077-085",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 23,
  "generatedAt": "2026-12-01",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P077-Q16",
    "sourceLocation": "P077 #16",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = f(x)$의 그래프는 $y = 3^x$의 그래프를 $x$축의 방향으로 $m$만큼 평행이동한 것이고, 점 $(t, 27)$을 지난다. 함수 $y = f(x)$의 그래프가 $y$축과 만나는 점의 $y$좌표를 $g(t)$라 할 때, $g(2) + g(3) + g(4)$의 값은? (단, $m$은 실수이다.)",
    "choices": [
      "$\\dfrac{11}{3}$",
      "$4$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{14}{3}$",
      "$5$"
    ],
    "answer": "③",
    "solution": "함수 $y = f(x)$의 그래프는 $y = 3^x$의 그래프를 $x$축의 방향으로 $m$만큼 평행이동한 것이므로 $$f(x) = 3^{x-m}$$ 이다. 함수 $y = f(x)$의 그래프가 점 $(t, 27)$을 지나므로 $$f(t) = 3^{t-m} = 27 = 3^3 \\implies t - m = 3 \\implies m = t - 3$$ 이다. 따라서 $f(x) = 3^{x - (t - 3)} = 3^{x - t + 3}$이고, 그래프가 $y$축과 만나는 점의 $y$좌표 $g(t)$는 $$g(t) = f(0) = 3^{3-t}$$ 이다. 그러므로 $$g(2) + g(3) + g(4) = 3^1 + 3^0 + 3^{-1} = 3 + 1 + \\dfrac{1}{3} = \\dfrac{13}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 지수함수가 지나는 점 조건으로부터 y절편 함수 g(t)를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3^(t-m)=27에서 m=t-3을 얻어 g(t)=f(0)=3^(3-t)를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동량 m을 지나는 점의 x좌표 t에 대한 식으로 나타내고 y절편을 t의 지수함수로 구성하는 3단계 문항이다.",
    "primaryMethod": "f(x)=3^(x-m)에 점 (t, 27)을 대입해 m=t-3을 얻고 y절편 g(t)=f(0)=3^(3-t)를 구하여 g(2)+g(3)+g(4)=3+1+1/3=13/3을 계산한다.",
    "decisiveStep": "f(t)=3^(t-m)=3^3으로부터 평행이동량 m을 t에 대한 식 m=t-3으로 나타내어 y절편 f(0)=3^(-m)=3^(3-t)로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 2,
    "sourceQid": "P077-Q17",
    "sourceLocation": "P077 #17",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = a^x$ ($0 < a < 1$)의 그래프가 $y$축과 만나는 점을 $\\mathrm{A}$, 직선 $x = 2$와 만나는 점을 $\\mathrm{B}$라 하자. 점 $\\mathrm{C}(2, 0)$에 대하여 사각형 $\\mathrm{OCBA}$의 넓이가 $\\dfrac{10}{9}$일 때, 상수 $a$의 값은? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{\\sqrt{2}}{2}$"
    ],
    "answer": "①",
    "solution": "함수 $y = a^x$의 그래프가 $y$축과 만나는 점은 $\\mathrm{A}(0, 1)$이고, 직선 $x = 2$와 만나는 점은 $\\mathrm{B}\\left(2, a^2\\right)$이다. 사각형 $\\mathrm{OCBA}$는 $\\overline{\\mathrm{OA}} \\parallel \\overline{\\mathrm{BC}}$인 사다리꼴이고 $\\overline{\\mathrm{OA}} = 1$, $\\overline{\\mathrm{BC}} = a^2$, $\\overline{\\mathrm{OC}} = 2$이므로 넓이는 $$\\begin{aligned} \\dfrac{1}{2} \\times \\left(\\overline{\\mathrm{OA}} + \\overline{\\mathrm{BC}}\\right) \\times \\overline{\\mathrm{OC}} &= \\dfrac{1}{2} \\times \\left(1 + a^2\\right) \\times 2 \\[4pt] &= 1 + a^2 = \\dfrac{10}{9} \\end{aligned}$$ 이다. 따라서 $a^2 = \\dfrac{1}{9}$이고, $0 < a < 1$이므로 $$a = \\dfrac{1}{3}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        3
      ],
      "yRange": [
        -0.3,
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
          "expr": "(1/3)^x",
          "domain": [
            -0.8,
            2.5
          ],
          "style": "solid",
          "label": "y=a^x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 2,
          "style": "solid",
          "label": "x=2"
        },
        {
          "type": "segment",
          "from": [
            0,
            1
          ],
          "to": [
            2,
            0.11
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
          "label": "A(1)"
        },
        {
          "x": 2,
          "y": 0.11,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "C(2)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A(0, 1), B(2, a^2), C(2, 0)으로 사다리꼴 넓이 1+a^2=10/9를 바로 세우는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프 위의 점으로 이루어진 사다리꼴의 넓이 식을 세워 밑 a를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "A(0, 1), B(2, a^2), C(2, 0)을 꼭짓점으로 하는 사다리꼴 OCBA의 넓이 (1/2)*(1+a^2)*2 = 1+a^2 = 10/9에서 0<a<1인 상수 a=1/3을 구한다.",
    "decisiveStep": "사각형 OCBA가 윗변 BC=a^2, 아랫변 OA=1, 높이 OC=2인 사다리꼴임을 이용해 넓이 식 1+a^2=10/9를 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 3,
    "sourceQid": "P077-Q18",
    "sourceLocation": "P077 #18",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "두 함수 $f(x) = x^2 - 4x - 2$, $g(x) = a^x$ ($a > 0$, $a \\ne 1$)에 대하여 $1 \\le x \\le 4$에서 함수 $(g \\circ f)(x)$의 최댓값이 $729$일 때, 최솟값은 $m$이다. $m$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$9$",
    "solution": "$(g \\circ f)(x) = g(f(x)) = a^{f(x)}$이고, $1 \\le x \\le 4$에서 이차함수 $$f(x) = x^2 - 4x - 2 = (x - 2)^2 - 6$$ 은 $x = 2$에서 최솟값 $-6$, $x = 4$에서 최댓값 $-2$를 갖는다.\n\n\n(i) $a > 1$일 때 함수 $(g \\circ f)(x)$는 $f(x)$가 최대일 때 최댓값을 가지므로 최댓값은 $$a^{-2} = 729 = 3^6 \\implies a = 3^{-3} = \\dfrac{1}{27}$$ 그런데 $a > 1$이므로 조건을 만족시키지 않는다.\n\n\n(ii) $0 < a < 1$일 때 함수 $(g \\circ f)(x)$는 $f(x)$가 최소일 때 최댓값, 최대일 때 최솟값을 가지므로 최댓값은 $$a^{-6} = 729 = 3^6 \\implies a = \\dfrac{1}{3} \\quad (0 < a < 1\\text{ 만족})$$ 따라서 $1 \\le x \\le 4$에서 함수 $(g \\circ f)(x)$의 최솟값 $m$은 $f(x) = -2$일 때이므로 $$m = a^{-2} = \\left(\\dfrac{1}{3}\\right)^{-2} = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑 a의 범위를 경우분류하여 합성 지수함수의 최솟값을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x) in [-6, -2]에서 a>1일 때 모순을 확인하고 0<a<1일 때 a=1/3, m=a^(-2)=9를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 a의 범위를 a>1과 0<a<1로 경우분류하여 모순인 경우를 소거하고 합성함수의 최솟값을 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "1<=x<=4에서 f(x)=(x-2)^2-6의 범위 [-6, -2]를 구하고 a>1일 때(a^(-2)=729에서 a=1/27<1 모순)와 0<a<1일 때(a^(-6)=729에서 a=1/3)로 경우분류하여 최솟값 m=(1/3)^(-2)=9를 얻는다.",
    "decisiveStep": "지수 f(x)의 최댓값 -2와 최솟값 -6이 모두 음수이므로 최댓값이 729(>1)가 되려면 a>1이 불가능하고 0<a<1이어야 함을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTED"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 4,
    "sourceQid": "P077-Q19",
    "sourceLocation": "P077 #19",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "어느 제약 회사의 진통제를 복용한 후 $t$시간이 경과하면 체내에는 처음 복용한 양의 $2^{-\\frac{t}{3}}$만큼 남는다고 한다. 이 진통제를 복용한 후 체내에 남은 약물의 양이 처음 복용한 양의 $\\dfrac{1}{64}$ 이하가 되면 약효가 떨어진 것으로 판단한다고 할 때, 약효의 지속 시간은 $n$시간이다. 자연수 $n$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$18$",
    "solution": "처음 복용한 진통제의 양을 $A$ ($A > 0$)라 하면 $t$시간 후 체내에 남는 약물의 양은 $2^{-\\frac{t}{3}}A$이다. 남은 약물의 양이 처음 복용한 양의 $\\dfrac{1}{64}$ 이하가 되려면 $$\\begin{aligned} 2^{-\\frac{t}{3}}A &\\le \\dfrac{1}{64}A \\[4pt] 2^{-\\frac{t}{3}} &\\le \\dfrac{1}{64} = 2^{-6} \\end{aligned}$$ 밑이 $2 > 1$이므로 부등호의 방향이 유지되어 $$-\\dfrac{t}{3} \\le -6 \\implies t \\ge 18$$ 따라서 약효의 지속 시간은 $18$시간이므로 $$n = 18$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "약물 잔류량 지수부등식을 세워 지속 시간을 구하는 문장제 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2^(-t/3)<=2^(-6)에서 t>=18을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 약물 반감 관계식을 지수부등식으로 세워 지속 시간을 구하는 2단계 서술형 문항이다.",
    "primaryMethod": "2^(-t/3) <= 1/64 = 2^(-6)에서 밑 2>1이므로 -t/3 <= -6을 풀어 약효 지속 시간 n=18을 구한다.",
    "decisiveStep": "우변 1/64을 밑이 2인 거듭제곱 2^(-6)으로 나타내어 지수부등식 -t/3 <= -6을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  },
  {
    "id": 5,
    "sourceQid": "P078-Q01",
    "sourceLocation": "P078 #1",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 9^x - 7$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 그래프가 원점을 지나고 점근선이 직선 $y = -3$일 때, $ab$의 값은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "함수 $y = 9^x - 7$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 그래프의 식은 $$y = 9^{x-a} - 7 + b$$ 이다. 이 그래프의 점근선은 직선 $y = -7 + b$이고, 주어진 점근선이 직선 $y = -3$이므로 $$-7 + b = -3 \\implies b = 4$$ 이다. 또 함수 $y = 9^{x-a} - 3$의 그래프가 원점 $(0, 0)$을 지나므로 $$\\begin{aligned} 0 &= 9^{-a} - 3 \\\\ 3^{-2a} &= 3^1 \\implies -2a = 1 \\implies a = -\\dfrac{1}{2} \\end{aligned}$$ 따라서 $$ab = -\\dfrac{1}{2} \\times 4 = -2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 지수함수의 점근선과 원점 통과 조건으로 상수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "-7+b=-3에서 b=4, 9^(-a)-3=0에서 a=-1/2를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동한 지수함수 그래프의 점근선과 원점 대입으로 미정계수를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "평행이동한 식 y=9^(x-a)-7+b의 점근선 y=-7+b=-3에서 b=4를 구하고 원점 (0, 0)을 대입해 9^(-a)=3(a=-1/2)을 얻어 ab=-2를 계산한다.",
    "decisiveStep": "점근선 조건 -7+b=-3으로 b=4를 먼저 확정한 뒤 원점 (0, 0)을 대입해 3^(-2a)=3^1을 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 6,
    "sourceQid": "P078-Q02",
    "sourceLocation": "P078 #2",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 4^x + 2$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 그래프가 점 $(4, 7)$을 지나고 점근선이 직선 $y = 6$일 때, $a + b$의 값은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "함수 $y = 4^x + 2$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 그래프의 식은 $$y = 4^{x-a} + 2 + b$$ 이다. 점근선이 직선 $y = 6$이므로 $$2 + b = 6 \\implies b = 4$$ 이고, 함수 $y = 4^{x-a} + 6$의 그래프가 점 $(4, 7)$을 지나므로 $$\\begin{aligned} 7 &= 4^{4-a} + 6 \\\\ 4^{4-a} &= 1 = 4^0 \\implies 4 - a = 0 \\implies a = 4 \\end{aligned}$$ 따라서 $$a + b = 4 + 4 = 8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 지수함수의 점근선과 지나는 점의 좌표로 상수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2+b=6(b=4)과 4^(4-a)+6=7(a=4)을 차례로 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 평행이동에 따른 점근선 이동과 점의 대입으로 미정계수를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "평행이동한 식 y=4^(x-a)+2+b의 점근선 2+b=6에서 b=4를 구하고 점 (4, 7)을 대입해 4^(4-a)=1(a=4)을 얻어 a+b=8을 계산한다.",
    "decisiveStep": "점근선 y=2+b=6으로부터 b=4를 먼저 구한 뒤 점 (4, 7)을 대입해 4^(4-a)=1에서 a=4를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 7,
    "sourceQid": "P079-Q03",
    "sourceLocation": "P079 #3",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "두 곡선 $y = 2^{-x+a}$, $y = 2^x - 1$이 만나는 점을 $\\mathrm{A}$, 곡선 $y = 2^{-x+a}$이 $y$축과 만나는 점을 $\\mathrm{B}$라 하자. 점 $\\mathrm{A}$에서 $y$축에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{OB}} = 4 \\times \\overline{\\mathrm{OH}}$이다. 상수 $a$의 값은? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$3$",
      "$\\log_2 9$",
      "$\\log_2 10$",
      "$\\log_2 11$",
      "$\\log_2 12$"
    ],
    "answer": "⑤",
    "solution": "곡선 $y = 2^{-x+a}$이 $y$축과 만나는 점은 $\\mathrm{B}\\left(0, 2^a\\right)$이므로 $\\overline{\\mathrm{OB}} = 2^a$이다. $\\overline{\\mathrm{OB}} = 4 \\times \\overline{\\mathrm{OH}}$에서 $$\\overline{\\mathrm{OH}} = \\dfrac{1}{4}\\overline{\\mathrm{OB}} = \\dfrac{2^a}{4}$$ 이므로 점 $\\mathrm{A}$의 $y$좌표는 $\\dfrac{2^a}{4}$이다. 점 $\\mathrm{A}$는 곡선 $y = 2^{-x+a}$ 위의 점이므로 점 $\\mathrm{A}$의 $x$좌표는 $$\\dfrac{2^a}{4} = 2^{-x+a} = 2^{-x} \\times 2^a \\implies 2^{-x} = \\dfrac{1}{4} = 2^{-2} \\implies x = 2$$ 에서 $\\mathrm{A}\\left(2, \\dfrac{2^a}{4}\\right)$이다. 또 점 $\\mathrm{A}$는 곡선 $y = 2^x - 1$ 위의 점이므로 $$\\dfrac{2^a}{4} = 2^2 - 1 = 3 \\implies 2^a = 12 \\implies a = \\log_2 12$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.8,
        3.5
      ],
      "yRange": [
        -1,
        13
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^x - 1",
          "domain": [
            -0.5,
            3.1
          ],
          "style": "solid",
          "label": "y=2^x-1"
        },
        {
          "expr": "12*(2^(-x))",
          "domain": [
            -0.1,
            3.3
          ],
          "style": "solid",
          "label": "y=2^(-x+a)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            3
          ],
          "to": [
            2,
            3
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 12,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 0,
          "y": 3,
          "style": "filled",
          "label": "H"
        },
        {
          "x": 2,
          "y": 3,
          "style": "filled",
          "label": "A"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y_A = 2^a/4를 y=2^(-x+a)에 대입해 x_A=2를 얻고 y=2^x-1에 대입해 2^a=12를 구하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y절편의 비율 조건으로부터 교점의 y좌표를 2^a에 대한 식으로 두고 2^a을 소거해 교점의 x좌표를 먼저 구하는 3단계 수능형 문항이다.",
    "primaryMethod": "B(0, 2^a)와 OB=4*OH에서 점 A의 y좌표 2^a/4를 구하고 y=2^(-x+a)에 대입해 x_A=2를 얻은 뒤 y=2^x-1에 대입하여 2^a/4=3에서 a=log_2 12를 구한다.",
    "decisiveStep": "점 A의 y좌표 2^a/4를 y=2^(-x)*2^a과 같다고 놓아 2^a을 약분함으로써 점 A의 x좌표 x=2를 상수 a와 무관하게 먼저 확정하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 8,
    "sourceQid": "P079-Q04",
    "sourceLocation": "P079 #4",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "두 곡선 $y = 3^{-x+a}$, $y = 3^x - 1$이 만나는 점을 $\\mathrm{A}$, 곡선 $y = 3^{-x+a}$이 $y$축과 만나는 점을 $\\mathrm{B}$라 하자. 점 $\\mathrm{A}$에서 $y$축에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{OB}} = 4 \\times \\overline{\\mathrm{OH}}$이다. 상수 $a$의 값은? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$\\log_3 12$",
      "$\\log_3 10$",
      "$2$",
      "$\\log_3 8$",
      "$\\log_3 6$"
    ],
    "answer": "①",
    "solution": "곡선 $y = 3^{-x+a}$이 $y$축과 만나는 점은 $\\mathrm{B}\\left(0, 3^a\\right)$이므로 $\\overline{\\mathrm{OB}} = 3^a$이다. $\\overline{\\mathrm{OB}} = 4 \\times \\overline{\\mathrm{OH}}$에서 점 $\\mathrm{A}$의 $y$좌표는 $$\\overline{\\mathrm{OH}} = \\dfrac{1}{4}\\overline{\\mathrm{OB}} = \\dfrac{3^a}{4}$$ 이고, 점 $\\mathrm{A}$는 곡선 $y = 3^{-x+a}$ 위의 점이므로 $$\\dfrac{3^a}{4} = 3^{-x+a} = 3^{-x} \\times 3^a \\implies 3^{-x} = \\dfrac{1}{4} \\implies 3^x = 4$$ 이다. 또 점 $\\mathrm{A}$는 곡선 $y = 3^x - 1$ 위의 점이므로 $$\\dfrac{3^a}{4} = 3^x - 1 = 4 - 1 = 3 \\implies 3^a = 12 \\implies a = \\log_3 12$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.6,
        2.5
      ],
      "yRange": [
        -1,
        13
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3^x - 1",
          "domain": [
            -0.5,
            1.9
          ],
          "style": "solid",
          "label": "y=3^x-1"
        },
        {
          "expr": "12*(3^(-x))",
          "domain": [
            -0.05,
            2.3
          ],
          "style": "solid",
          "label": "y=3^(-x+a)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            3
          ],
          "to": [
            1.26,
            3
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 12,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 0,
          "y": 3,
          "style": "filled",
          "label": "H"
        },
        {
          "x": 1.26,
          "y": 3,
          "style": "filled",
          "label": "A"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3^a/4 = 3^(-x+a)에서 3^x=4를 구해 3^a/4 = 4-1 = 3으로 바로 연결하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 A의 y좌표가 y절편의 1/4배임을 이용해 3^x=4를 구하고 두 번째 지수식에 대입해 상수를 구하는 3단계 문항이다.",
    "primaryMethod": "B(0, 3^a)와 OB=4*OH에서 점 A의 y좌표 3^a/4를 y=3^(-x+a)에 대입해 3^x=4를 얻고 y=3^x-1에 대입하여 3^a/4=3에서 a=log_3 12를 구한다.",
    "decisiveStep": "교점 A의 x좌표를 로그로 바꾸지 않고 3^(-x)=1/4에서 3^x=4 자체를 두 번째 곡선 y=3^x-1에 바로 대입하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 9,
    "sourceQid": "P080-Q05",
    "sourceLocation": "P080 #5",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 3^x$의 그래프 위의 $x$좌표가 양수인 점 $\\mathrm{A}$와 함수 $y = \\left(\\dfrac{1}{3}\\right)^x - 8$의 그래프 위의 점 $\\mathrm{B}$에 대하여 선분 $\\mathrm{AB}$의 중점의 좌표가 $(0, 3)$일 때, 점 $\\mathrm{A}$의 $y$좌표는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표를 각각 $a$, $b$ ($a > 0$)라 하면 선분 $\\mathrm{AB}$의 중점의 $x$좌표가 $0$이므로 $$\\dfrac{a + b}{2} = 0 \\implies b = -a$$ 이다. 따라서 두 점 $\\mathrm{A}$, $\\mathrm{B}$의 좌표는 $$\\mathrm{A}\\left(a, 3^a\\right), \\quad \\mathrm{B}\\left(-a, \\left(\\dfrac{1}{3}\\right)^{-a} - 8\\right) = \\mathrm{B}\\left(-a, 3^a - 8\\right)$$ 이고, 선분 $\\mathrm{AB}$의 중점의 $y$좌표가 $3$이므로 $$\\begin{aligned} \\dfrac{3^a + \\left(3^a - 8\\right)}{2} &= 3 \\\\ 2 \\times 3^a - 8 &= 6 \\implies 2 \\times 3^a = 14 \\implies 3^a = 7 \\end{aligned}$$ 따라서 점 $\\mathrm{A}$의 $y$좌표는 **$7$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수 그래프 위의 점 A, B의 중점 좌표가 수식으로 주어진 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        3
      ],
      "yRange": [
        -8,
        9
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3^x",
          "domain": [
            -2.5,
            2
          ],
          "style": "solid",
          "label": "y=3^x"
        },
        {
          "expr": "(1/3)^x - 8",
          "domain": [
            -2,
            2.5
          ],
          "style": "solid",
          "label": "y=(1/3)^x-8"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -1.77,
            -1
          ],
          "to": [
            1.77,
            7
          ],
          "style": "dashed",
          "label": "AB"
        }
      ],
      "points": [
        {
          "x": 1.77,
          "y": 7,
          "style": "filled",
          "label": "A(a, 7)"
        },
        {
          "x": -1.77,
          "y": -1,
          "style": "filled",
          "label": "B(-a, -1)"
        },
        {
          "x": 0,
          "y": 3,
          "style": "filled",
          "label": "M(0, 3)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분의 중점이 y축 위에 있다는 조건에서 두 점의 x좌표를 부호가 반대인 문자로 두어 y좌표를 구하는 3단계 수능형 문항이다.",
    "primaryMethod": "중점의 x좌표가 0이므로 A(a, 3^a), B(-a, 3^a-8)로 두고 중점의 y좌표 (3^a+(3^a-8))/2=3을 풀어 점 A의 y좌표 3^a=7을 구한다.",
    "decisiveStep": "점 B의 x좌표 b=-a를 y=(1/3)^x-8에 대입하여 점 B의 y좌표를 점 A의 y좌표 3^a에 대한 식 3^a-8로 나타내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 10,
    "sourceQid": "P080-Q06",
    "sourceLocation": "P080 #6",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 2^x$의 그래프 위의 $x$좌표가 양수인 점 $\\mathrm{A}$와 함수 $y = \\left(\\dfrac{1}{2}\\right)^x - 6$의 그래프 위의 점 $\\mathrm{B}$에 대하여 선분 $\\mathrm{AB}$의 중점의 좌표가 $(0, 5)$일 때, 점 $\\mathrm{B}$의 $y$좌표는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "선분 $\\mathrm{AB}$의 중점의 $x$좌표가 $0$이므로 점 $\\mathrm{A}$의 $x$좌표를 $a$ ($a > 0$)라 하면 점 $\\mathrm{B}$의 $x$좌표는 $-a$이다. 따라서 $$\\mathrm{A}\\left(a, 2^a\\right), \\quad \\mathrm{B}\\left(-a, \\left(\\dfrac{1}{2}\\right)^{-a} - 6\\right) = \\mathrm{B}\\left(-a, 2^a - 6\\right)$$ 이고, 중점의 $y$좌표가 $5$이므로 $$\\dfrac{2^a + \\left(2^a - 6\\right)}{2} = 5 \\implies 2^a - 3 = 5 \\implies 2^a = 8$$ 그러므로 점 $\\mathrm{B}$의 $y$좌표는 $$2^a - 6 = 8 - 6 = 2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수 그래프 위의 점의 중점 조건으로 점 B의 y좌표를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A(a, 2^a), B(-a, 2^a-6)에서 2^a=8, y_B=8-6=2를 바로 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 조건으로부터 2^a=8을 구하고 점 B의 y좌표 식 2^a-6에 대입하는 3단계 문항이다.",
    "primaryMethod": "A(a, 2^a), B(-a, 2^a-6)의 중점의 y좌표 (2*2^a-6)/2=5에서 2^a=8을 구하고 점 B의 y좌표 2^a-6=2를 얻는다.",
    "decisiveStep": "2^a=8을 구한 뒤 점 A가 아니라 점 B의 y좌표인 2^a-6 = 8-6 = 2를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 11,
    "sourceQid": "P081-Q07",
    "sourceLocation": "P081 #7",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "두 곡선 $y = 3^x$과 $y = -3x^2 + 3$이 만나는 두 점을 $(x_1, y_1)$, $(x_2, y_2)$라 하자. $x_1 < x_2$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $x_2 > \\dfrac{1}{2}$ ㄴ. $y_2 - y_1 < \\dfrac{5}{2}(x_2 - x_1)$ ㄷ. $\\dfrac{\\sqrt{3}}{3} < y_1 y_2 < 1$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$f(x) = 3^x$, $g(x) = -3x^2 + 3$이라 하자.\n\n\nㄱ. $x = \\dfrac{1}{2}$일 때 $f\\left(\\dfrac{1}{2}\\right) = \\sqrt{3} < 2$, $g\\left(\\dfrac{1}{2}\\right) = -\\dfrac{3}{4} + 3 = \\dfrac{9}{4} > 2$이므로 $f\\left(\\dfrac{1}{2}\\right) < g\\left(\\dfrac{1}{2}\\right)$이고, $x = 1$일 때 $f(1) = 3 > g(1) = 0$이므로 $$\\dfrac{1}{2} < x_2 < 1$$ 이다. (참)\n\n\nㄴ. 두 점 $(x_1, y_1)$, $(x_2, y_2)$를 지나는 직선의 기울기는 두 점 $(0, 1)$, $\\left(\\dfrac{1}{2}, \\dfrac{9}{4}\\right)$를 지나는 직선의 기울기보다 작으므로 $$\\dfrac{y_2 - y_1}{x_2 - x_1} < \\dfrac{\\dfrac{9}{4} - 1}{\\dfrac{1}{2} - 0} = \\dfrac{5}{2}$$ 이고, $x_2 - x_1 > 0$이므로 $y_2 - y_1 < \\dfrac{5}{2}(x_2 - x_1)$이다. (참)\n\n\nㄷ. $f(-1) = \\dfrac{1}{3} > g(-1) = 0$, $f\\left(-\\dfrac{1}{2}\\right) = \\dfrac{\\sqrt{3}}{3} < g\\left(-\\dfrac{1}{2}\\right) = \\dfrac{9}{4}$이므로 $-1 < x_1 < -\\dfrac{1}{2}$이다. ㄱ에서 $\\dfrac{1}{2} < x_2 < 1$이므로 $-\\dfrac{1}{2} < x_1 + x_2 < \\dfrac{1}{2}$이고, $$y_2 - y_1 = \\left(-3x_2^2 + 3\\right) - \\left(-3x_1^2 + 3\\right) = -3(x_2 + x_1)(x_2 - x_1) > 0$$ 에서 $x_1 + x_2 < 0$이다. 따라서 $-\\dfrac{1}{2} < x_1 + x_2 < 0$이므로 $$3^{-\\frac{1}{2}} < 3^{x_1 + x_2} < 3^0 \\implies \\dfrac{\\sqrt{3}}{3} < y_1 y_2 < 1$$ 이다. (참)\n\n\n그러므로 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 이차함수의 두 교점 좌표에 대한 진위 판별 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.8,
        1.8
      ],
      "yRange": [
        -1,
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
          "expr": "3^x",
          "domain": [
            -1.5,
            1.2
          ],
          "style": "solid",
          "label": "y=3^x"
        },
        {
          "expr": "-3*x^2 + 3",
          "domain": [
            -1.2,
            1.2
          ],
          "style": "solid",
          "label": "y=-3x^2+3"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 0.5,
          "style": "dotted",
          "label": "1/2"
        },
        {
          "type": "vertical",
          "x": -0.5,
          "style": "dotted",
          "label": "-1/2"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "(0, 1)"
        },
        {
          "x": 0.5,
          "y": 2.25,
          "style": "hollow",
          "label": "(1/2, 9/4)"
        }
      ]
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수와 이차함수 교점의 위치 추정, 할선의 기울기 비교, 이차함수 대칭성을 이용한 지수합 부호 판정을 결합한 5단계 최고난도 수능 기출 유형이다.",
    "primaryMethod": "x=+-1/2, +-1에서의 함숫값 비교로 -1<x1<-1/2, 1/2<x2<1을 구하고 두 교점을 잇는 기울기 비교와 y2-y1=-3(x2+x1)(x2-x1)>0에 의한 -1/2<x1+x2<0으로부터 ㄱ, ㄴ, ㄷ이 모두 참임을 판별한다.",
    "decisiveStep": "y2 > y1을 이차함수 식 -3(x2+x1)(x2-x1) > 0에 대입하여 x1+x2 < 0을 이끌어냄으로써 -1/2 < x1+x2 < 0으로 y1*y2 = 3^(x1+x2)의 범위를 좁히는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 12,
    "sourceQid": "P081-Q08",
    "sourceLocation": "P081 #8",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "두 곡선 $y = 3^{x-2}$, $y = -x^2 + 1$이 만나는 두 점을 $(x_1, y_1)$, $(x_2, y_2)$라 하자. $x_1 < x_2$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $\\left(y_1 - \\dfrac{1}{9}\\right)\\left(y_2 - \\dfrac{1}{9}\\right) < 0$ ㄴ. $x_2 > \\dfrac{1}{2}$ ㄷ. $|x_1| < |x_2|$",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$f(x) = 3^{x-2}$, $g(x) = -x^2 + 1$이라 하자.\n\n\nㄱ. $f(0) = \\dfrac{1}{9} < g(0) = 1$이고 $f(-1) = \\dfrac{1}{27} > g(-1) = 0$, $f(1) = \\dfrac{1}{3} > g(1) = 0$이므로 $$-1 < x_1 < 0 < x_2 < 1$$ 이다. 함수 $f(x) = 3^{x-2}$은 증가함수이므로 $y_1 < f(0) = \\dfrac{1}{9} < y_2$에서 $$y_1 - \\dfrac{1}{9} < 0, \\quad y_2 - \\dfrac{1}{9} > 0 \\implies \\left(y_1 - \\dfrac{1}{9}\\right)\\left(y_2 - \\dfrac{1}{9}\\right) < 0$$ 이다. (참)\n\n\nㄴ. $f\\left(\\dfrac{1}{2}\\right) = 3^{-\\frac{3}{2}} = \\dfrac{\\sqrt{3}}{9} < g\\left(\\dfrac{1}{2}\\right) = \\dfrac{3}{4}$이고 $f(1) > g(1)$이므로 $\\dfrac{1}{2} < x_2 < 1$이다. (참)\n\n\nㄷ. $y_1 < y_2$이므로 $$y_2 - y_1 = \\left(-x_2^2 + 1\\right) - \\left(-x_1^2 + 1\\right) = -(x_2 + x_1)(x_2 - x_1) > 0$$ 이다. 이때 $x_2 - x_1 > 0$이므로 $x_1 + x_2 < 0$, 즉 $0 < x_2 < -x_1$에서 $$|x_2| < |x_1|$$ 이다. (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 이차함수의 두 교점 좌표의 부호와 절댓값 대소를 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.6,
        1.6
      ],
      "yRange": [
        -0.5,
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
          "expr": "3^(x - 2)",
          "domain": [
            -1.5,
            1.5
          ],
          "style": "solid",
          "label": "y=3^(x-2)"
        },
        {
          "expr": "-x^2 + 1",
          "domain": [
            -1.3,
            1.3
          ],
          "style": "solid",
          "label": "y=-x^2+1"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0.11,
          "style": "filled",
          "label": "(0, 1/9)"
        },
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "(0, 1)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 단조증가성과 이차함수의 y축 대칭성을 결합해 두 교점의 좌표와 절댓값 대소를 판별하는 4단계 심화 문항이다.",
    "primaryMethod": "x1<0<x2에서 y1<f(0)=1/9<y2(ㄱ 참), f(1/2)<g(1/2)에서 x2>1/2(ㄴ 참), y2-y1=-(x2+x1)(x2-x1)>0에서 |x2|<|x1|(ㄷ 거짓)을 판별해 ㄱ, ㄴ을 고른다.",
    "decisiveStep": "두 교점이 모두 우함수 y=-x^2+1 위의 점이고 y1<y2이므로 원점에 더 가까운 x2가 절댓값이 더 작음(|x2|<|x1|)을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 13,
    "sourceQid": "P082-Q09",
    "sourceLocation": "P082 #9",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $f(x) = 4^{x-a} - 16 \\times 2^{x-a}$가 $x = 7$에서 최솟값 $b$를 가질 때, $a + b$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$-62$",
      "$-60$",
      "$-58$",
      "$-56$",
      "$-54$"
    ],
    "answer": "②",
    "solution": "$2^{x-a} = t$ ($t > 0$)로 놓으면 $$y = t^2 - 16t = (t - 8)^2 - 64$$ 이므로 $t > 0$에서 이 함수는 $t = 8$일 때 최솟값 $b = -64$를 갖는다. 이때 $x = 7$에서 $t = 8$이므로 $$2^{7-a} = 8 = 2^3 \\implies 7 - a = 3 \\implies a = 4$$ 따라서 $$a + b = 4 + (-64) = -60$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2^(x-a)=t 치환으로 이차함수의 최솟값과 그때의 x값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=(t-8)^2-64에서 b=-64, 2^(7-a)=8에서 a=4를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수항 2^(x-a)를 t로 치환해 이차함수의 꼭짓점에서 최솟값과 평행이동 상수를 구하는 3단계 수능형 문항이다.",
    "primaryMethod": "2^(x-a)=t(t>0)로 치환하여 y=(t-8)^2-64에서 최솟값 b=-64와 그때의 t=2^(7-a)=8(a=4)을 구해 a+b=-60을 얻는다.",
    "decisiveStep": "2^(x-a) 전체를 하나의 양수 변수 t로 치환해 꼭짓점 t=8에서 b=-64와 7-a=3을 동시에 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 14,
    "sourceQid": "P082-Q10",
    "sourceLocation": "P082 #10",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = -9^{x-a} + 18 \\times 3^{x-a}$이 $x = 6$에서 최댓값 $b$를 가질 때, $a + b$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$81$",
      "$83$",
      "$85$",
      "$87$",
      "$89$"
    ],
    "answer": "③",
    "solution": "$3^{x-a} = t$ ($t > 0$)로 놓으면 $$y = -t^2 + 18t = -(t - 9)^2 + 81$$ 이므로 $t > 0$에서 이 함수는 $t = 9$일 때 최댓값 $b = 81$을 갖는다. 이때 $x = 6$에서 $t = 9$이므로 $$3^{6-a} = 9 = 3^2 \\implies 6 - a = 2 \\implies a = 4$$ 따라서 $$a + b = 4 + 81 = 85$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "3^(x-a)=t 치환으로 위로 볼록한 이차함수의 최댓값과 상수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=-(t-9)^2+81에서 b=81, 3^(6-a)=9에서 a=4를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3^(x-a)=t로 치환하여 위로 볼록한 이차함수의 최댓값과 평행이동 상수를 구하는 3단계 문항이다.",
    "primaryMethod": "3^(x-a)=t(t>0)로 치환하여 y=-(t-9)^2+81에서 최댓값 b=81과 그때의 t=3^(6-a)=9(a=4)를 구해 a+b=85를 얻는다.",
    "decisiveStep": "3^(x-a)=t 치환으로 꼭짓점 t=9에서 최댓값 b=81을 구하고 x=6을 대입해 3^(6-a)=3^2에서 a=4를 복원하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 15,
    "sourceQid": "P085-Q01",
    "sourceLocation": "P085 #01",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "다음 함수의 역함수를 구하시오.\n\n\n(1) $y = 5^x$ $\\qquad$ (2) $y = \\log_4 x$",
    "choices": [],
    "answer": "(1) $y = \\log_5 x$ (2) $y = 4^x$",
    "solution": "(1) $y = 5^x$에서 로그의 정의에 의하여 $x = \\log_5 y$이고, $x$와 $y$를 서로 바꾸면 역함수는 $$y = \\log_5 x$$\n\n\n(2) $y = \\log_4 x$에서 로그의 정의에 의하여 $x = 4^y$이고, $x$와 $y$를 서로 바꾸면 역함수는 $$y = 4^x$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 로그함수의 역함수를 구하는 기본 개념 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 정의로 x에 대하여 정리한 뒤 x와 y를 바꾸는 1단계 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수와 로그함수의 역함수 관계를 이용해 역함수 식을 구하는 1단계 기본 문항이다.",
    "primaryMethod": "로그의 정의로 y=5^x를 x=log_5 y로, y=log_4 x를 x=4^y로 고친 뒤 x와 y를 서로 바꾸어 역함수 (1) y=log_5 x, (2) y=4^x를 구한다.",
    "decisiveStep": "지수함수 y=a^x와 로그함수 y=log_a x가 서로 역함수 관계임을 적용하여 x와 y를 바꾸는 단계",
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
    "sourceQid": "P085-Q02",
    "sourceLocation": "P085 #02",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "content": "<보기>에서 로그함수인 것만을 있는 대로 고르시오.\n\n\n<보기> ㄱ. $y = \\log_5 x$ $\\qquad$ ㄴ. $y = \\log_3 27$ $\\qquad$ ㄷ. $y = \\log_{\\frac{1}{7}} x$ ㄹ. $y = x\\log_2 5$ $\\qquad$ ㅁ. $y = \\log_7 2^x$ $\\qquad$ ㅂ. $y = (\\log_4 3)x$",
    "choices": [],
    "answer": "ㄱ, ㄷ",
    "solution": "로그함수는 $y = \\log_a x$ ($a > 0$, $a \\ne 1$) 꼴로 진수에 변수 $x$가 있는 함수이다.\n\n\n* ㄱ. $y = \\log_5 x$는 밑이 $5$인 로그함수이다.\n* ㄴ. $y = \\log_3 27 = 3$이므로 상수함수이다.\n* ㄷ. $y = \\log_{\\frac{1}{7}} x$는 밑이 $\\dfrac{1}{7}$인 로그함수이다.\n* ㄹ, ㅂ. $y = kx$ ($k$는 상수) 꼴이므로 일차함수이다.\n* ㅁ. $y = \\log_7 2^x = (\\log_7 2)x$이므로 일차함수이다.\n\n\n따라서 로그함수인 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정의에 맞는 식을 고르는 개념 확인 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수에 변수 x가 있는 y=log_a x 꼴인지 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 정의를 상수함수 및 일차함수와 구별하는 1단계 개념 문항이다.",
    "primaryMethod": "y=log_a x(a>0, a!=1)의 정의에 따라 진수에 미지수 x가 있는 ㄱ, ㄷ을 로그함수로 고르고 상수함수(ㄴ)와 일차함수(ㄹ, ㅁ, ㅂ)를 제외한다.",
    "decisiveStep": "ㅁ의 y=log_7(2^x) = (log_7 2)x가 로그함수가 아니라 기울기가 log_7 2인 일차함수임을 구별하는 단계",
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
    "sourceQid": "P085-Q03",
    "sourceLocation": "P085 #03",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "content": "로그함수 $y = \\log_6 x$에 대한 설명으로 <보기>에서 옳은 것만을 있는 대로 고르시오.\n\n\n<보기> ㄱ. 정의역은 양의 실수 전체의 집합이다. ㄴ. 치역은 실수 전체의 집합이다. ㄷ. 그래프는 점 $(0, 1)$을 지난다. ㄹ. 그래프의 점근선의 방정식은 $y = 0$이다. ㅁ. $x$의 값이 증가하면 $y$의 값도 증가한다.",
    "choices": [],
    "answer": "ㄱ, ㄴ, ㅁ",
    "solution": "로그함수 $y = \\log_6 x$에 대하여:\n\n\n* ㄱ. 진수 조건에 의하여 정의역은 양의 실수 전체의 집합이다. (참)\n* ㄴ. 치역은 실수 전체의 집합이다. (참)\n* ㄷ. $x = 1$일 때 $y = \\log_6 1 = 0$이므로 그래프는 점 $(1, 0)$을 지난다. (거짓)\n* ㄹ. 그래프의 점근선은 $y$축이므로 점근선의 방정식은 $x = 0$이다. (거짓)\n* ㅁ. 밑이 $6 > 1$이므로 $x$의 값이 증가하면 $y$의 값도 증가한다. (참)\n\n\n따라서 옳은 것은 ㄱ, ㄴ, ㅁ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 y=log_6 x의 기본 성질을 고르는 보기 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의역, 치역, 정점 (1, 0), 점근선 x=0, 증가 성질을 항목별로 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 정의역, 치역, 정점, 점근선, 단조증가 성질을 확인하는 1단계 기본 문항이다.",
    "primaryMethod": "로그함수 y=log_6 x의 정의역(양의 실수), 치역(실수 전체), 정점 (1, 0), 점근선 x=0, 증가 성질(밑 6>1)을 확인하여 옳은 것 ㄱ, ㄴ, ㅁ을 고른다.",
    "decisiveStep": "로그함수 y=log_a x의 정점이 (0, 1)이 아니라 (1, 0)이고 점근선이 y=0이 아니라 x=0(y축)임을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 18,
    "sourceQid": "P085-Q04",
    "sourceLocation": "P085 #04",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "content": "다음 두 수의 대소를 비교하시오.\n\n\n(1) $2\\log_3 \\sqrt{24}$, $3\\log_3 3$ $\\qquad$ (2) $\\dfrac{1}{2}\\log_{\\frac{1}{5}} 49$, $3\\log_{\\frac{1}{5}} 2$",
    "choices": [],
    "answer": "(1) $2\\log_3 \\sqrt{24} < 3\\log_3 3$ (2) $\\dfrac{1}{2}\\log_{\\frac{1}{5}} 49 > 3\\log_{\\frac{1}{5}} 2$",
    "solution": "(1) 로그의 성질에 의하여 $$2\\log_3 \\sqrt{24} = \\log_3 \\left(\\sqrt{24}\\right)^2 = \\log_3 24, \\quad 3\\log_3 3 = \\log_3 3^3 = \\log_3 27$$ 이다. 밑이 $3 > 1$이고 $24 < 27$이므로 $$\\log_3 24 < \\log_3 27 \\implies 2\\log_3 \\sqrt{24} < 3\\log_3 3$$\n\n\n(2) 로그의 성질에 의하여 $$\\dfrac{1}{2}\\log_{\\frac{1}{5}} 49 = \\log_{\\frac{1}{5}} 49^{\\frac{1}{2}} = \\log_{\\frac{1}{5}} 7, \\quad 3\\log_{\\frac{1}{5}} 2 = \\log_{\\frac{1}{5}} 2^3 = \\log_{\\frac{1}{5}} 8$$ 이다. 밑이 $0 < \\dfrac{1}{5} < 1$이고 $7 < 8$이므로 $$\\log_{\\frac{1}{5}} 7 > \\log_{\\frac{1}{5}} 8 \\implies \\dfrac{1}{2}\\log_{\\frac{1}{5}} 49 > 3\\log_{\\frac{1}{5}} 2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질과 로그함수의 증가·감소로 두 수의 대소를 비교하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(1) log_3 24 < log_3 27, (2) log_(1/5) 7 > log_(1/5) 8로 진수를 비교하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질로 계수를 진수의 지수로 올리고 밑의 크기에 따른 로그함수의 증감으로 대소를 비교하는 2단계 기본 문항이다.",
    "primaryMethod": "(1) 밑 3>1에서 log_3 24 < log_3 27로 2log_3(sqrt(24)) < 3log_3 3을 얻고, (2) 밑 1/5<1에서 log_(1/5) 7 > log_(1/5) 8로 (1/2)log_(1/5) 49 > 3log_(1/5) 2를 얻는다.",
    "decisiveStep": "로그 앞의 계수를 진수의 거듭제곱으로 올려 밑을 통일한 뒤 밑이 1보다 큰지 작은지에 따라 부등호 방향을 결정하는 단계",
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
    "sourceQid": "P085-Q05",
    "sourceLocation": "P085 #05",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "content": "로그함수 $y = \\log_3 x$의 그래프를 이용하여 다음 함수의 정의역과 점근선의 방정식을 각각 구하시오.\n\n\n(1) $y = \\log_3(x + 2) + 1$ $\\qquad$ (2) $y = \\log_3(-x)$",
    "choices": [],
    "answer": "(1) 정의역: ${x \\mid x > -2}$, 점근선의 방정식: $x = -2$ (2) 정의역: ${x \\mid x < 0}$, 점근선의 방정식: $x = 0$",
    "solution": "(1) 함수 $y = \\log_3(x + 2) + 1$의 그래프는 함수 $y = \\log_3 x$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $1$만큼 평행이동한 것이다. 또한 진수 조건에서 $x + 2 > 0$, 즉 $x > -2$이므로\n\n\n* 정의역: ${x \\mid x > -2}$\n* 점근선의 방정식: $x = -2$\n\n\n(2) 함수 $y = \\log_3(-x)$의 그래프는 함수 $y = \\log_3 x$의 그래프를 $y$축에 대하여 대칭이동한 것이다. 또한 진수 조건에서 $-x > 0$, 즉 $x < 0$이므로\n\n\n* 정의역: ${x \\mid x < 0}$\n* 점근선의 방정식: $x = 0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동·대칭이동된 로그함수의 정의역과 점근선의 방정식을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -4,
        4
      ],
      "yRange": [
        -2,
        3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "log(x + 2)/log(3) + 1",
          "domain": [
            -1.88,
            3.8
          ],
          "style": "solid",
          "label": "y=log_3(x+2)+1"
        },
        {
          "expr": "log(-x)/log(3)",
          "domain": [
            -3.8,
            -0.12
          ],
          "style": "dashed",
          "label": "y=log_3(-x)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": -2,
          "style": "dotted",
          "label": "x=-2"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": 1,
          "style": "filled",
          "label": "(-1, 1)"
        },
        {
          "x": -1,
          "y": 0,
          "style": "filled",
          "label": "(-1, 0)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수 그래프의 평행이동과 대칭이동에 따른 정의역과 점근선의 방정식을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "(1) x축 방향 -2, y축 방향 1 평행이동으로부터 정의역 {x|x>-2}와 점근선 x=-2를 구하고, (2) y축 대칭이동으로부터 정의역 {x|x<0}과 점근선 x=0을 구한다.",
    "decisiveStep": "로그함수의 점근선 x=0은 x축 방향 평행이동량에 의해서만 이동하고 y축 대칭이동에서는 그대로 x=0으로 유지됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 20,
    "sourceQid": "P085-Q06",
    "sourceLocation": "P085 #06",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "content": "다음 함수의 최댓값과 최솟값을 각각 구하시오.\n\n\n(1) $y = \\log_2(3x + 1)$ ($1 \\le x \\le 5$) $\\qquad$ (2) $y = \\log_{\\frac{1}{3}}(x - 2)$ ($5 \\le x \\le 11$)",
    "choices": [],
    "answer": "(1) 최댓값: $4$, 최솟값: $2$ (2) 최댓값: $-1$, 최솟값: $-2$",
    "solution": "(1) 함수 $y = \\log_2(3x + 1)$에서 밑이 $2 > 1$이므로 $x$의 값이 증가할 때 $y$의 값도 증가한다. 따라서 $1 \\le x \\le 5$에서:\n\n\n* $x = 5$일 때 최댓값 $\\log_2(3 \\times 5 + 1) = \\log_2 16 = 4$\n* $x = 1$일 때 최솟값 $\\log_2(3 \\times 1 + 1) = \\log_2 4 = 2$\n\n\n(2) 함수 $y = \\log_{\\frac{1}{3}}(x - 2)$에서 밑이 $0 < \\dfrac{1}{3} < 1$이므로 $x$의 값이 증가할 때 $y$의 값은 감소한다. 따라서 $5 \\le x \\le 11$에서:\n\n\n* $x = 5$일 때 최댓값 $\\log_{\\frac{1}{3}}(5 - 2) = \\log_{\\frac{1}{3}} 3 = -1$\n* $x = 11$일 때 최솟값 $\\log_{\\frac{1}{3}}(11 - 2) = \\log_{\\frac{1}{3}} 9 = -2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서 단조 로그함수의 양 끝점 최대·최소를 구하는 기본 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 크기에 따라 구간의 양 끝점을 대입해 최댓값과 최솟값을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 정의역에서 밑의 범위에 따른 로그함수의 증가·감소로 양 끝점 함숫값을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "(1) 밑 2>1이므로 x=5에서 최댓값 4, x=1에서 최솟값 2를 구하고, (2) 밑 1/3<1이므로 x=5에서 최댓값 -1, x=11에서 최솟값 -2를 구한다.",
    "decisiveStep": "밑이 1보다 큰지(증가) 작은지(감소)에 따라 구간의 양 끝점에서 최댓값과 최솟값의 위치가 서로 반대가 됨을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTED"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 21,
    "sourceQid": "P085-Q07",
    "sourceLocation": "P085 #07",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "content": "다음 방정식을 푸시오.\n\n\n(1) $\\log_3(-5x + 12) = 3$ (2) $\\log_7(3x - 2) = \\log_7(5x - 12)$ (3) $2\\log_2(x - 3) = \\log_2(x + 9) + 1$",
    "choices": [],
    "answer": "(1) $x = -3$ (2) $x = 5$ (3) $x = 9$",
    "solution": "(1) 진수 조건에서 $-5x + 12 > 0 \\implies x < \\dfrac{12}{5}$이다. $$\\log_3(-5x + 12) = 3 \\implies -5x + 12 = 3^3 = 27 \\implies -5x = 15 \\implies x = -3$$ 이는 진수 조건을 만족시키므로 $x = -3$이다.\n\n\n(2) 진수 조건에서 $3x - 2 > 0$, $5x - 12 > 0$이므로 $x > \\dfrac{12}{5}$이다. $$3x - 2 = 5x - 12 \\implies 2x = 10 \\implies x = 5$$ 이는 진수 조건을 만족시키므로 $x = 5$이다.\n\n\n(3) 진수 조건에서 $x - 3 > 0$, $x + 9 > 0$이므로 $x > 3$이다. 주어진 방정식을 정리하면 $$\\begin{aligned} \\log_2(x - 3)^2 &= \\log_2\\left\\{2(x + 9)\\right\\} \\\\ (x - 3)^2 &= 2x + 18 \\\\ x^2 - 8x - 9 &= 0 \\implies (x + 1)(x - 9) = 0 \\implies x = -1;\\text{ 또는 }; x = 9 \\end{aligned}$$ 이때 진수 조건 $x > 3$에 의하여 $x = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건을 확인하여 로그방정식을 푸는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 진수 비교로 (1) x=-3, (2) x=5, (3) x=9를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 정의와 성질로 로그방정식을 다항방정식으로 바꾸고 진수 조건으로 해를 검산하는 2단계 문항이다.",
    "primaryMethod": "각 방정식의 진수 조건을 먼저 구하고 밑을 통일해 진수를 비교함으로써 (1) x=-3, (2) x=5, (3) (x-3)^2=2(x+9)에서 x>3인 x=9를 구한다.",
    "decisiveStep": "(3)에서 이차방정식 (x+1)(x-9)=0의 두 근 중 진수 조건 x>3을 만족하지 않는 무연근 x=-1을 버리고 x=9만 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOG_ARGUMENT_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_089",
    "rpmPrimaryRecordId": "H2-M1-RPM-089"
  },
  {
    "id": 22,
    "sourceQid": "P085-Q08",
    "sourceLocation": "P085 #08",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "content": "다음 부등식을 푸시오.\n\n\n(1) $\\log_4(2x - 1) < 1$ (2) $\\log_{\\frac{1}{2}}(3x + 2) \\ge \\log_{\\frac{1}{2}}(2x + 5)$ (3) $\\log_5\\left(x^2 - 9\\right) < \\log_5(3x + 9)$",
    "choices": [],
    "answer": "(1) $\\dfrac{1}{2} < x < \\dfrac{5}{2}$ (2) $-\\dfrac{2}{3} < x \\le 3$ (3) $3 < x < 6$",
    "solution": "(1) 진수 조건에서 $2x - 1 > 0 \\implies x > \\dfrac{1}{2}$이다. $\\log_4(2x - 1) < \\log_4 4$에서 밑이 $4 > 1$이므로 $$2x - 1 < 4 \\implies x < \\dfrac{5}{2}$$ 진수 조건과의 공통 범위는 $\\dfrac{1}{2} < x < \\dfrac{5}{2}$이다.\n\n\n(2) 진수 조건에서 $3x + 2 > 0$, $2x + 5 > 0$이므로 $x > -\\dfrac{2}{3}$이다. 밑이 $0 < \\dfrac{1}{2} < 1$이므로 부등호의 방향이 바뀌어 $$3x + 2 \\le 2x + 5 \\implies x \\le 3$$ 진수 조건과의 공통 범위는 $-\\dfrac{2}{3} < x \\le 3$이다.\n\n\n(3) 진수 조건에서 $x^2 - 9 > 0$ ($x < -3$ 또는 $x > 3$), $3x + 9 > 0$ ($x > -3$)이므로 공통 범위는 $x > 3$이다. 밑이 $5 > 1$이므로 $$\\begin{aligned} x^2 - 9 &< 3x + 9 \\\\ x^2 - 3x - 18 &< 0 \\implies (x + 3)(x - 6) < 0 \\implies -3 < x < 6 \\end{aligned}$$ 진수 조건 $x > 3$과의 공통 범위는 $3 < x < 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 밑의 범위를 이용해 로그부등식을 푸는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 진수 부등식의 교집합을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그부등식에서 진수 조건과 밑의 크기(1보다 큰지 작은지)에 따른 부등호 방향을 결합해 해를 구하는 3단계 문항이다.",
    "primaryMethod": "진수 조건과 밑의 크기에 따른 진수 비교 부등식을 각각 연립하여 (1) 1/2<x<5/2, (2) -2/3<x<=3, (3) 3<x<6을 구한다.",
    "decisiveStep": "진수 비교로 얻은 부등식의 해에 반드시 진수 양수 조건(x>1/2, x>-2/3, x>3)을 교집합하여 최종 해를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOG_ARGUMENT_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 23,
    "sourceQid": "P085-Q09",
    "sourceLocation": "P085 #09",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "content": "감각의 세기를 $S$, 자극의 세기를 $I$라 하면 $$S = k\\log I \\quad (k\\text{는 상수})$$ 인 관계가 성립한다. 어떤 자극의 세기가 $3$일 때의 감각의 세기가 $12$일 때, 이 자극의 세기가 $81$일 때의 감각의 세기를 구하시오.",
    "choices": [],
    "answer": "$48$",
    "solution": "$I = 3$일 때 $S = 12$이므로 주어진 관계식에 대입하면 $$12 = k\\log 3$$ 이다. 따라서 자극의 세기가 $I = 81 = 3^4$일 때의 감각의 세기 $S$는 $$\\begin{aligned} S &= k\\log 81 = k\\log 3^4 \\\\ &= 4k\\log 3 = 4 \\times 12 = 48 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 관계식에 수치를 대입해 감각의 세기를 구하는 문장제 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k*log 3 = 12를 S = k*log(3^4) = 4k*log 3에 대입해 48을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 실생활 관계식에 주어진 값을 대입하고 로그의 성질로 목표 값을 계산하는 2단계 활용 문항이다.",
    "primaryMethod": "I=3, S=12를 대입해 k*log 3=12를 얻고 I=81=3^4일 때 S=k*log(3^4)=4(k*log 3)=4*12=48을 구한다.",
    "decisiveStep": "log 81 = log(3^4) = 4*log 3으로 변형하여 k*log 3 = 12를 통째로 대입하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  }
];
