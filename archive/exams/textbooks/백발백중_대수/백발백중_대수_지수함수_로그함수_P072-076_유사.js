window.examTitle = "백발백중_대수_지수함수_P072-076_유사";
window.examDisplayTitle = "백발백중_대수_지수함수_P072-076_유사";
window.examMeta = {
  "stem": "백발백중_대수_지수함수_P072-076_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P072-076",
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
    "sourceQid": "P072-Q12",
    "sourceLocation": "P072 #12",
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
    "content": "모든 실수 $x$에 대하여 부등식 $2^x + 2^{3-x} - 2^k \\ge 0$이 성립하도록 하는 실수 $k$의 최댓값은?",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "④",
    "solution": "모든 실수 $x$에 대하여 $2^x > 0$, $2^{3-x} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$\\begin{aligned} 2^x + 2^{3-x} - 2^k &\\ge 2\\sqrt{2^x \\times 2^{3-x}} - 2^k \\[4pt] &= 2\\sqrt{2^3} - 2^k = 2^{\\frac{5}{2}} - 2^k \\end{aligned}$$ 이다. (단, 등호는 $2^x = 2^{3-x}$, 즉 $x = \\dfrac{3}{2}$일 때 성립한다.) 따라서 모든 실수 $x$에 대하여 주어진 부등식이 성립하려면 $$2^{\\frac{5}{2}} - 2^k \\ge 0 \\implies 2^k \\le 2^{\\frac{5}{2}}$$ 밑이 $2 > 1$이므로 $$k \\le \\dfrac{5}{2}$$ 그러므로 실수 $k$의 최댓값은 **$\\dfrac{5}{2}$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "산술·기하평균으로 지수 절대부등식이 성립할 상수 k의 최댓값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2^x+2^(3-x) >= 2^(5/2) >= 2^k에서 k<=5/2를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산술평균과 기하평균의 관계로 좌변 지수합의 최솟값을 구해 지수부등식으로 상수 k의 최댓값을 결정하는 3단계 문항이다.",
    "primaryMethod": "2^x>0, 2^(3-x)>0에 산술·기하평균을 적용해 최솟값 2*sqrt(2^3)=2^(5/2)를 구하고 2^k<=2^(5/2)에서 실수 k의 최댓값 5/2를 얻는다.",
    "decisiveStep": "2^x + 2^(3-x)의 최솟값 2*sqrt(2^3)을 밑이 2인 단일 거듭제곱 2^(1 + 3/2) = 2^(5/2)로 바꾸어 2^k와 지수를 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALWAYS_TRUE_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_084",
    "rpmPrimaryRecordId": "H2-M1-RPM-084"
  },
  {
    "id": 2,
    "sourceQid": "P072-Q13",
    "sourceLocation": "P072 #13",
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
    "content": "함수 $y = 2^x$의 그래프 위의 한 점 $\\mathrm{A}$를 지나고 $y$축에 평행한 직선이 함수 $y = 24 \\times 2^{-x}$의 그래프와 만나는 점을 $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 2$일 때, 점 $\\mathrm{A}$의 $y$좌표는? (단, 점 $\\mathrm{A}$의 $y$좌표가 점 $\\mathrm{B}$의 $y$좌표보다 크다.)",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{A}$의 $x$좌표를 $a$라 하면 $$\\mathrm{A}\\left(a, 2^a\\right), \\quad \\mathrm{B}\\left(a, 24 \\times 2^{-a}\\right)$$ 이다. 점 $\\mathrm{A}$의 $y$좌표가 점 $\\mathrm{B}$의 $y$좌표보다 크고 $\\overline{\\mathrm{AB}} = 2$이므로 $$2^a - 24 \\times 2^{-a} = 2$$ 이때 점 $\\mathrm{A}$의 $y$좌표를 $2^a = t$ ($t > 0$)로 놓으면 $$\\begin{aligned} t - \\dfrac{24}{t} &= 2 \\\\ t^2 - 2t - 24 &= 0 \\\\ (t + 4)(t - 6) &= 0 \\end{aligned}$$ $t > 0$이므로 $t = 6$이다. 따라서 점 $\\mathrm{A}$의 $y$좌표는 **$6$**이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        4.5
      ],
      "yRange": [
        -1,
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
          "expr": "2^x",
          "domain": [
            -0.8,
            3.1
          ],
          "style": "solid",
          "label": "y=2^x"
        },
        {
          "expr": "24*(2^(-x))",
          "domain": [
            1.5,
            4.3
          ],
          "style": "solid",
          "label": "y=24*2^(-x)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            2.585,
            0
          ],
          "to": [
            2.585,
            6
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            2.585,
            4
          ],
          "to": [
            2.585,
            6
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
          "label": "1"
        },
        {
          "x": 2.585,
          "y": 6,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2.585,
          "y": 4,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점 A의 y좌표 2^a=t로 치환해 t-24/t=2((t+4)(t-6)=0)에서 바로 t=6을 얻는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 그래프 위의 동일 x좌표 점 사이의 거리 조건을 치환 이차방정식으로 풀어 y좌표를 구하는 3단계 문항이다.",
    "primaryMethod": "A(a, 2^a), B(a, 24*2^(-a))에서 점 A의 y좌표 2^a=t(t>0)로 치환하여 선분 길이 식 t-24/t=2((t+4)(t-6)=0)을 풀어 t=6을 구한다.",
    "decisiveStep": "구하는 값이 점 A의 y좌표 2^a 자체이므로 a를 구하지 않고 2^a=t(t>0)로 치환해 이차방정식 t^2-2t-24=0의 양근 t=6을 바로 답으로 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 3,
    "sourceQid": "P072-Q14",
    "sourceLocation": "P072 #14",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "content": "두 함수 $f(x) = a^x + a^{-x}$, $g(x) = a^x - a^{-x}$이 어떤 실수 $m$, $n$에 대하여 다음 조건을 만족시킬 때, $f(m - n)$의 값은? (단, $a > 0$, $a \\ne 1$)\n\n\n(가) $f(m)f(n) = \\dfrac{29}{3}$ $\\qquad$ (나) $g(m)g(n) = 5$",
    "choices": [
      "$\\dfrac{5}{3}$",
      "$\\dfrac{11}{6}$",
      "$2$",
      "$\\dfrac{13}{6}$",
      "$\\dfrac{7}{3}$"
    ],
    "answer": "⑤",
    "solution": "구하는 값은 $$f(m - n) = a^{m-n} + a^{-(m-n)} = a^{m-n} + a^{-m+n}$$ 이다. 조건 (가)의 좌변을 전개하면 $$\\begin{aligned} f(m)f(n) &= \\left(a^m + a^{-m}\\right)\\left(a^n + a^{-n}\\right) \\\\ &= a^{m+n} + a^{m-n} + a^{-m+n} + a^{-m-n} = \\dfrac{29}{3} \\quad \\cdots\\cdots; \\text{㉠} \\end{aligned}$$ 조건 (나)의 좌변을 전개하면 $$\\begin{aligned} g(m)g(n) &= \\left(a^m - a^{-m}\\right)\\left(a^n - a^{-n}\\right) \\\\ &= a^{m+n} - a^{m-n} - a^{-m+n} + a^{-m-n} = 5 \\quad \\cdots\\cdots; \\text{㉡} \\end{aligned}$$ $\\text{㉠} - \\text{㉡}$을 계산하면 $$2\\left(a^{m-n} + a^{-m+n}\\right) = \\dfrac{29}{3} - 5 = \\dfrac{14}{3}$$ 따라서 $$f(m - n) = a^{m-n} + a^{-m+n} = \\dfrac{7}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수 대칭식의 곱을 전개하여 차를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(m)f(n) - g(m)g(n) = 2*f(m-n) = 14/3을 유도하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 합의 곱과 차의 곱을 전개해 연립 소거함으로써 f(m-n)의 값을 구하는 3단계 문항이다.",
    "primaryMethod": "조건 (가)와 (나)를 전개하여 두 식의 차 f(m)f(n)-g(m)g(n) = 2(a^(m-n)+a^(-m+n)) = 2f(m-n) = 14/3으로부터 f(m-n)=7/3을 구한다.",
    "decisiveStep": "f(m)f(n)과 g(m)g(n)을 각각 전개하여 빼면 a^(m+n)+a^(-m-n)이 소거되고 2f(m-n)만 남음을 이용하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 4,
    "sourceQid": "P072-Q15",
    "sourceLocation": "P072 #15",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "content": "함수 $f(x) = 3^{|x+1|} + 2$와 실수 $t$에 대하여 $g(x) = f(x) - f(t)$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $f(x) \\ge 3$ ㄴ. 방정식 $f(x) = 5$의 모든 실근의 합은 $-1$이다. ㄷ. 방정식 $g(x) = 0$이 오직 한 개의 실근을 갖도록 하는 실수 $t$의 값은 $-1$뿐이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "함수 $f(x) = 3^{|x+1|} + 2$는 $$f(x) = \\begin{cases} 3^{x+1} + 2 & (x \\ge -1) \\\\ 3^{-x-1} + 2 & (x < -1) \\end{cases}$$ 이므로 그래프는 직선 $x = -1$에 대하여 대칭이고, $x = -1$에서 최솟값 $f(-1) = 3^0 + 2 = 3$을 갖는다.\n\n\nㄱ. 모든 실수 $x$에 대하여 $|x + 1| \\ge 0$이므로 $3^{|x+1|} \\ge 1$에서 $f(x) \\ge 3$이다. (참)\n\n\nㄴ. 방정식 $f(x) = 5$의 서로 다른 두 실근을 $\\alpha$, $\\beta$라 하면 함수 $y = f(x)$의 그래프가 직선 $x = -1$에 대하여 대칭이므로 $$\\dfrac{\\alpha + \\beta}{2} = -1 \\implies \\alpha + \\beta = -2$$ 이다. (거짓)\n\n\nㄷ. $g(x) = f(x) - f(t) = 0 \\iff f(x) = f(t)$의 실근은 곡선 $y = f(x)$와 직선 $y = f(t)$의 교점의 $x$좌표이다. 교점이 오직 한 개이려면 $f(t)$가 최솟값 $3$이어야 하므로 $$f(t) = 3 \\implies t = -1$$ 뿐이다. (참)\n\n\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 절댓값이 있는 함수의 최솟값과 대칭성을 묻는 보기 판별 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -4,
        2
      ],
      "yRange": [
        0,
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
          "expr": "3^(abs(x + 1)) + 2",
          "domain": [
            -2.6,
            0.6
          ],
          "style": "solid",
          "label": "y=f(x)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": -1,
          "style": "dashed",
          "label": "x=-1"
        },
        {
          "type": "horizontal",
          "y": 5,
          "style": "solid",
          "label": "y=5"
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
          "x": -1,
          "y": 3,
          "style": "filled",
          "label": "(-1, 3)"
        },
        {
          "x": -2,
          "y": 5,
          "style": "filled",
          "label": ""
        },
        {
          "x": 0,
          "y": 5,
          "style": "filled",
          "label": ""
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 선대칭성과 최솟값을 이용해 방정식의 실근의 합과 실근 개수를 종합 판별하는 3단계 문항이다.",
    "primaryMethod": "함수 f(x)=3^(|x+1|)+2가 직선 x=-1에 대칭이고 x=-1에서 최솟값 3을 가짐을 이용해 ㄱ(f(x)>=3 참), ㄴ(실근의 합 2*(-1)=-2 거짓), ㄷ(유일 실근 조건 t=-1 참)을 판별한다.",
    "decisiveStep": "직선 x=-1에 대칭인 그래프와 직선 y=5의 두 교점의 중점이 -1이므로 두 실근의 합이 -1이 아니라 2*(-1)=-2임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 5,
    "sourceQid": "P072-Q16",
    "sourceLocation": "P072 #16",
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
    "content": "직선 $x = n$ ($n$은 자연수)이 두 곡선 $y = 4^x$, $y = 2^x$과 만나는 점을 각각 $\\mathrm{A}_n$, $\\mathrm{B}_n$이라 할 때, 부등식 $\\overline{\\mathrm{A}_n \\mathrm{B}_n} \\le 2^{24} - 2^{12}$을 만족시키는 자연수 $n$의 개수는?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$15$",
      "$24$"
    ],
    "answer": "③",
    "solution": "자연수 $n$에 대하여 $4^n > 2^n$이고 $\\mathrm{A}_n\\left(n, 4^n\\right)$, $\\mathrm{B}_n\\left(n, 2^n\\right)$이므로 $$\\overline{\\mathrm{A}_n \\mathrm{B}_n} = 4^n - 2^n = \\left(2^n\\right)^2 - 2^n$$ 이다. 주어진 부등식 $\\overline{\\mathrm{A}_n \\mathrm{B}_n} \\le 2^{24} - 2^{12}$에서 $2^n = t$ ($t \\ge 2$)로 놓으면 $$\\begin{aligned} t^2 - t - \\left(2^{24} - 2^{12}\\right) &\\le 0 \\\\ t^2 - t - 2^{12}\\left(2^{12} - 1\\right) &\\le 0 \\ \\left(t - 2^{12}\\right)\\left(t + 2^{12} - 1\\right) &\\le 0 \\end{aligned}$$ 이때 $t \\ge 2$이므로 $t + 2^{12} - 1 > 0$이다. 따라서 $$t - 2^{12} \\le 0 \\implies 2^1 \\le 2^n \\le 2^{12} \\implies 1 \\le n \\le 12$$ 그러므로 자연수 $n$은 $1$, $2$, $\\dots$, $12$의 **$12$**개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연직 선분의 길이에 대한 지수부등식을 만족시키는 자연수 n의 개수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(t-2^12)(t+2^12-1)<=0으로 인수분해해 1<=n<=12를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 곡선 사이의 연직 거리 식을 치환하고 상수항을 연속된 두 수의 곱 형태로 묶어 인수분해하는 3단계 문항이다.",
    "primaryMethod": "A_n B_n = 4^n - 2^n <= 2^24 - 2^12에서 2^n=t(t>=2)로 치환하여 (t-2^12)(t+2^12-1)<=0을 인수분해하고 1<=n<=12의 자연수 12개를 구한다.",
    "decisiveStep": "우변 2^24 - 2^12 = 2^12(2^12 - 1)임을 이용해 t^2 - t - 2^12(2^12 - 1)을 (t - 2^12)(t + 2^12 - 1)로 인수분해하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_084",
    "rpmPrimaryRecordId": "H2-M1-RPM-084"
  },
  {
    "id": 6,
    "sourceQid": "P073-Q17",
    "sourceLocation": "P073 #17",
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
    "content": "두 함수 $y = \\left(\\dfrac{1}{2}\\right)^x$, $y = \\left(\\dfrac{1}{4}\\right)^x$의 그래프가 직선 $y = 16$과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 할 때, 삼각형 $\\mathrm{AOB}$의 넓이는? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{A}$의 $x$좌표는 $\\left(\\dfrac{1}{2}\\right)^x = 16$에서 $$2^{-x} = 2^4 \\implies -x = 4 \\implies x = -4$$ 이므로 $\\mathrm{A}(-4, 16)$이다. 점 $\\mathrm{B}$의 $x$좌표는 $\\left(\\dfrac{1}{4}\\right)^x = 16$에서 $$4^{-x} = 4^2 \\implies -x = 2 \\implies x = -2$$ 이므로 $\\mathrm{B}(-2, 16)$이다. 따라서 선분 $\\mathrm{AB}$의 길이는 $\\overline{\\mathrm{AB}} = -2 - (-4) = 2$이고 높이는 $16$이므로 삼각형 $\\mathrm{AOB}$의 넓이는 $$\\dfrac{1}{2} \\times 2 \\times 16 = 16$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -5,
        2
      ],
      "yRange": [
        -2,
        18
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(1/2)^x",
          "domain": [
            -4.1,
            1.5
          ],
          "style": "solid",
          "label": "y=(1/2)^x"
        },
        {
          "expr": "(1/4)^x",
          "domain": [
            -2.1,
            1.5
          ],
          "style": "solid",
          "label": "y=(1/4)^x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 16,
          "style": "solid",
          "label": "y=16"
        },
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            -4,
            16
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
            -2,
            16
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
          "label": "1"
        },
        {
          "x": -4,
          "y": 16,
          "style": "filled",
          "label": "A"
        },
        {
          "x": -2,
          "y": 16,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A(-4, 16), B(-2, 16)을 구해 밑변 2, 높이 16인 삼각형 넓이를 바로 계산하는 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 그래프와 수평선의 교점 좌표를 구해 삼각형의 넓이를 계산하는 2단계 기본 문항이다.",
    "primaryMethod": "(1/2)^x=16과 (1/4)^x=16을 풀어 A(-4, 16), B(-2, 16)을 구하고 밑변 AB=2, 높이 16으로부터 삼각형 AOB의 넓이 (1/2)*2*16=16을 구한다.",
    "decisiveStep": "두 지수함수에 y=16을 대입해 두 교점 A(-4, 16), B(-2, 16)의 x좌표를 각각 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 7,
    "sourceQid": "P073-Q18",
    "sourceLocation": "P073 #18",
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
    "content": "두 함수 $y = 9^x + 3$, $y = 10 \\times 3^{x-1} + 2$의 그래프가 만나는 두 점 사이의 거리는?",
    "choices": [
      "$\\dfrac{82}{9}$",
      "$9$",
      "$\\dfrac{80}{9}$",
      "$\\dfrac{79}{9}$",
      "$\\dfrac{26}{3}$"
    ],
    "answer": "①",
    "solution": "두 함수의 그래프의 교점의 $x$좌표는 방정식 $$9^x + 3 = 10 \\times 3^{x-1} + 2 \\implies \\left(3^x\\right)^2 + 3 = \\dfrac{10}{3} \\times 3^x + 2$$ 의 실근이다. $3^x = t$ ($t > 0$)로 놓으면 $$\\begin{aligned} t^2 + 3 &= \\dfrac{10}{3}t + 2 \\\\ 3t^2 - 10t + 3 &= 0 \\\\ (3t - 1)(t - 3) &= 0 \\implies t = \\dfrac{1}{3};\\text{ 또는 }; t = 3 \\end{aligned}$$ 즉, $3^x = \\dfrac{1}{3}$ 또는 $3^x = 3$이므로 $x = -1$ 또는 $x = 1$이다. 따라서 두 교점의 좌표는 $\\left(-1, \\dfrac{28}{9}\\right)$, $(1, 12)$이므로 두 점 사이의 거리는 $$\\sqrt{\\left\\{1 - (-1)\\right\\}^2 + \\left(12 - \\dfrac{28}{9}\\right)^2} = \\sqrt{4 + \\left(\\dfrac{80}{9}\\right)^2} = \\sqrt{\\dfrac{6724}{81}} = \\dfrac{82}{9}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수 그래프의 교점 사이의 거리를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3t^2-10t+3=0에서 두 교점 (-1, 28/9), (1, 12)를 구해 거리 공식을 적용하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수를 연립해 치환 이차방정식으로 두 교점의 좌표를 구하고 두 점 사이의 거리를 계산하는 3단계 문항이다.",
    "primaryMethod": "3^x=t(t>0)로 치환한 방정식 3t^2-10t+3=(3t-1)(t-3)=0에서 두 교점 (-1, 28/9), (1, 12)를 구하고 거리 공식으로 sqrt(4+(80/9)^2)=82/9를 얻는다.",
    "decisiveStep": "3^x=t 치환으로 두 교점의 x좌표 x=-1, 1과 y좌표 28/9, 12를 구한 뒤 피타고라스 정리로 빗변 길이를 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 8,
    "sourceQid": "P073-Q19",
    "sourceLocation": "P073 #19",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "content": "방정식 $9^{2x} + a \\times 9^{x-1} + 27 = 0$의 두 실근의 비가 $1 : 2$가 되도록 하는 실수 $a$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$-108$",
    "solution": "$9^{2x} + a \\times 9^{x-1} + 27 = 0$에서 $\\left(9^x\\right)^2 + \\dfrac{a}{9} \\times 9^x + 27 = 0$이므로 $9^x = t$ ($t > 0$)로 놓으면 $$t^2 + \\dfrac{a}{9}t + 27 = 0 \\quad \\cdots\\cdots; \\text{㉠}$$ 이다. 주어진 방정식의 두 실근의 비가 $1 : 2$이므로 두 실근을 $\\alpha$, $2\\alpha$ ($\\alpha \\ne 0$)라 하면 이차방정식 ㉠의 두 근은 $9^\\alpha$, $9^{2\\alpha}$이다. 이차방정식의 근과 계수의 관계에 의하여 $$9^\\alpha + 9^{2\\alpha} = -\\dfrac{a}{9}, \\quad 9^\\alpha \\times 9^{2\\alpha} = 27$$ 이때 $9^\\alpha \\times 9^{2\\alpha} = 9^{3\\alpha} = 3^{6\\alpha} = 27 = 3^3$이므로 $$6\\alpha = 3 \\implies \\alpha = \\dfrac{1}{2}$$ 이다. 따라서 $$9^\\alpha + 9^{2\\alpha} = 9^{\\frac{1}{2}} + 9^1 = 3 + 9 = 12$$ 이므로 $$-\\dfrac{a}{9} = 12 \\implies a = -108$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수방정식의 두 실근의 비 조건으로 계수 a를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "9^alpha * 9^(2alpha) = 27에서 alpha=1/2을 구하고 -a/9 = 3+9 = 12에서 a=-108을 얻는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원래 방정식의 두 실근의 비를 치환된 이차방정식의 두 양근의 거듭제곱 관계로 바꾸어 근과 계수의 관계를 적용하는 3단계 서술형 문항이다.",
    "primaryMethod": "9^x=t(t>0)로 치환한 이차방정식 t^2+(a/9)t+27=0의 두 양근 9^alpha, 9^(2alpha)의 곱 9^(3alpha)=27에서 alpha=1/2을 구하고 합 3+9=-a/9에서 a=-108을 얻는다.",
    "decisiveStep": "두 실근 alpha, 2alpha에 대하여 치환된 이차방정식의 두 근을 9^alpha, 9^(2alpha)로 놓고 두 근의 곱 9^(3alpha)=27을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 9,
    "sourceQid": "P073-Q20",
    "sourceLocation": "P073 #20",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "content": "함수 $f(x) = \\begin{cases} -3x + 8 & (x < 4) \\\\ 3x - 16 & (x \\ge 4) \\end{cases}$에 대하여 부등식 $2^{f(x)} \\le 4^x$을 만족시키는 $x$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $\\dfrac{M}{m}$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "$2^{f(x)} \\le 4^x$에서 $2^{f(x)} \\le 2^{2x}$이고, 밑이 $2 > 1$이므로 $$f(x) \\le 2x$$ 이다. 함수 $y = f(x)$의 그래프와 직선 $y = 2x$의 교점의 $x$좌표를 구간에 따라 구하면:\n\n\n1. $x < 4$일 때: $$-3x + 8 = 2x \\implies 5x = 8 \\implies x = \\dfrac{8}{5}$$\n2. $x \\ge 4$일 때: $$3x - 16 = 2x \\implies x = 16$$\n\n\n따라서 부등식 $f(x) \\le 2x$의 해는 $$\\dfrac{8}{5} \\le x \\le 16$$ 이므로 $M = 16$, $m = \\dfrac{8}{5}$이다. 그러므로 $$\\dfrac{M}{m} = \\dfrac{16}{\\dfrac{8}{5}} = 10$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        8
      ],
      "yRange": [
        -5,
        10
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-3*x + 8",
          "domain": [
            -0.5,
            4
          ],
          "style": "solid",
          "label": "y=f(x)"
        },
        {
          "expr": "3*x - 16",
          "domain": [
            4,
            7.8
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            4,
            0
          ],
          "to": [
            4,
            -4
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            0,
            -4
          ],
          "to": [
            4,
            -4
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 8,
          "style": "filled",
          "label": "8"
        },
        {
          "x": 4,
          "y": -4,
          "style": "filled",
          "label": "(4, -4)"
        }
      ]
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        18
      ],
      "yRange": [
        -5,
        34
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-3*x + 8",
          "domain": [
            -0.5,
            4
          ],
          "style": "solid",
          "label": "y=f(x)"
        },
        {
          "expr": "3*x - 16",
          "domain": [
            4,
            17
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "2*x",
          "domain": [
            -0.5,
            17
          ],
          "style": "dashed",
          "label": "y=2x"
        }
      ],
      "points": [
        {
          "x": 1.6,
          "y": 3.2,
          "style": "filled",
          "label": "(8/5, 16/5)"
        },
        {
          "x": 16,
          "y": 32,
          "style": "filled",
          "label": "(16, 32)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수부등식을 밑을 통일해 f(x)<=2x로 바꾸고 구간별로 정의된 일차함수와 직선의 위치 관계로 해 구간을 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "2^f(x)<=2^(2x)에서 f(x)<=2x를 얻고 x<4에서 -3x+8<=2x(x>=8/5), x>=4에서 3x-16<=2x(x<=16)를 풀어 M=16, m=8/5로부터 M/m=10을 구한다.",
    "decisiveStep": "우변 4^x = 2^(2x)로 밑을 2로 통일하여 지수부등식을 f(x) <= 2x로 바꾸고 구간별로 일차부등식을 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PIECEWISE_DEFINED"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  },
  {
    "id": 10,
    "sourceQid": "P074-Q01",
    "sourceLocation": "P074 #01",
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
    "content": "함수 $f(x) = a^x - a^{-x}$ ($a > 0$, $a \\ne 1$)에 대하여 $f(k) = 2$일 때, $f(2k) \\times f(3k)$의 값은? (단, $k$는 실수이다.)",
    "choices": [
      "$36\\sqrt{2}$",
      "$42\\sqrt{2}$",
      "$48\\sqrt{2}$",
      "$52\\sqrt{2}$",
      "$56\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "$f(k) = 2$에서 $a^k - a^{-k} = 2$이다. 곱셈 공식의 변형에 의하여 $$\\left(a^k + a^{-k}\\right)^2 = \\left(a^k - a^{-k}\\right)^2 + 4 = 2^2 + 4 = 8$$ 이고, $a^k > 0$, $a^{-k} > 0$이므로 $a^k + a^{-k} = 2\\sqrt{2}$이다. 따라서 $$\\begin{aligned} f(2k) &= a^{2k} - a^{-2k} = \\left(a^k + a^{-k}\\right)\\left(a^k - a^{-k}\\right) = 2\\sqrt{2} \\times 2 = 4\\sqrt{2} \\[4pt] f(3k) &= a^{3k} - a^{-3k} = \\left(a^k - a^{-k}\\right)^3 + 3\\left(a^k - a^{-k}\\right) = 2^3 + 3 \\times 2 = 14 \\end{aligned}$$ 그러므로 $$f(2k) \\times f(3k) = 4\\sqrt{2} \\times 14 = 56\\sqrt{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형으로 지수함수 함숫값의 곱을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a^k-a^(-k)=2에서 f(2k)=4*sqrt(2), f(3k)=14를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 식으로 주어진 역수 차 조건에서 곱셈공식 변형으로 2배수와 3배수 함숫값을 구하는 3단계 문항이다.",
    "primaryMethod": "f(k)=a^k-a^(-k)=2에서 a^k+a^(-k)=2*sqrt(2)를 구해 f(2k)=4*sqrt(2)와 f(3k)=2^3+3*2=14의 곱 56*sqrt(2)를 얻는다.",
    "decisiveStep": "(a^k+a^(-k))^2 = (a^k-a^(-k))^2+4 = 8에서 양수 조건으로 a^k+a^(-k)=2*sqrt(2)를 구하고 세제곱 곱셈공식을 적용하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 11,
    "sourceQid": "P074-Q02",
    "sourceLocation": "P074 #02",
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
    "content": "$1$이 아닌 양수 $a$에 대하여 함수 $f(x) = a^x$이 $$f(x) + f(x+1) = f(x+2)$$ 를 만족시킬 때, $f(4) - 3f(2)$의 값은?",
    "choices": [
      "$1 - \\sqrt{5}$",
      "$-1$",
      "$\\sqrt{5} - 1$",
      "$1$",
      "$1 + \\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$f(x) + f(x+1) = f(x+2)$에서 $$a^x + a^{x+1} = a^{x+2} \\implies (1 + a)a^x = a^2 a^x$$ 이다. 모든 실수 $x$에 대하여 $a^x > 0$이므로 양변을 $a^x$으로 나누면 $$a^2 = a + 1 \\quad \\cdots\\cdots; \\text{㉠}$$ 이다. 따라서 ㉠을 이용하여 차수를 낮추면 $$\\begin{aligned} f(4) - 3f(2) &= a^4 - 3a^2 = a^2\\left(a^2 - 3\\right) \\[4pt] &= (a + 1)(a - 2) \\[4pt] &= a^2 - a - 2 = (a + 1) - a - 2 = -1 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 관계식에서 밑 a에 대한 이차 등식을 유도해 차수를 낮추는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a^2=a+1을 이용해 a^4-3a^2=(a+1)(a-2)=-1로 간단히 하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 항등식으로부터 밑 a의 이차 관계식을 도출하고 차수 낮추기로 식의 값을 구하는 3단계 문항이다.",
    "primaryMethod": "a^x+a^(x+1)=a^(x+2)의 양변을 a^x>0으로 나누어 a^2=a+1을 얻고 f(4)-3f(2)=a^2(a^2-3)=(a+1)(a-2)=a^2-a-2=-1을 구한다.",
    "decisiveStep": "a의 근의 공식을 직접 대입하지 않고 a^2=a+1을 반복 대입해 a^4-3a^2을 일차 이하로 차수를 낮추는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 12,
    "sourceQid": "P074-Q03",
    "sourceLocation": "P074 #03",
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
    "content": "다음 중 함수 $y = a^x$ ($a > 0$, $a \\ne 1$)에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "정의역은 실수 전체의 집합이고, 치역은 양의 실수 전체의 집합이다.",
      "그래프는 항상 점 $(0, 1)$을 지난다.",
      "그래프의 점근선은 직선 $x = 0$이다.",
      "$a > 1$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "그래프는 함수 $y = \\left(\\dfrac{1}{a}\\right)^x$의 그래프와 $y$축에 대하여 대칭이다."
    ],
    "answer": "③",
    "solution": "함수 $y = a^x$ ($a > 0$, $a \\ne 1$)에 대하여: ① 정의역은 실수 전체의 집합이고, 치역은 양의 실수 전체의 집합이다. (참) ② $x = 0$일 때 $y = a^0 = 1$이므로 그래프는 밑 $a$의 값에 관계없이 항상 점 $(0, 1)$을 지난다. (참) ③ 그래프의 점근선은 $x$축(직선 $y = 0$)이다. 직선 $x = 0$은 $y$축이므로 옳지 않다. (거짓) ④ $a > 1$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다. (참) ⑤ $y = \\left(\\dfrac{1}{a}\\right)^x = a^{-x}$이므로 함수 $y = a^x$의 그래프와 $y$축에 대하여 대칭이다. (참)\n\n\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 y=a^x의 기본 성질을 판별하는 선지 선택형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 점근선이 직선 x=0(y축)이 아니라 직선 y=0(x축)임을 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 y=a^x의 기본 성질과 점근선의 방정식을 확인하는 1단계 기본 문항이다.",
    "primaryMethod": "지수함수 y=a^x의 정의역·치역, 정점 (0, 1), 점근선 y=0(x축), 증가 조건 및 y=(1/a)^x와의 y축 대칭성을 확인하여 점근선을 직선 x=0이라 한 ③을 고른다.",
    "decisiveStep": "직선 x=0은 y축이고 지수함수 y=a^x의 점근선은 x축(직선 y=0)임을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 13,
    "sourceQid": "P074-Q04",
    "sourceLocation": "P074 #04",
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
    "content": "함수 $f(x) = 4^x$에 대한 설명으로 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $x$, $y$는 실수이다.)\n\n\n<보기> ㄱ. $f(0) = 1$ ㄴ. $f(3 + x) = 3f(x)$ ㄷ. $f(x - y) = \\dfrac{f(x)}{f(y)}$",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $f(0) = 4^0 = 1$ (참)\n\n\nㄴ. $f(3 + x) = 4^{3+x} = 4^3 \\times 4^x = 64f(x) \\ne 3f(x)$ (거짓)\n\n\nㄷ. $f(x - y) = 4^{x-y} = \\dfrac{4^x}{4^y} = \\dfrac{f(x)}{f(y)}$ (참)\n\n\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 f(x)=4^x의 지수법칙 항등식을 판별하는 보기 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(0)=1, f(3+x)=64f(x), f(x-y)=f(x)/f(y)를 지수법칙으로 확인하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수에서 지수법칙에 따른 함숫값 관계식의 진위를 판별하는 1단계 기본 문항이다.",
    "primaryMethod": "f(x)=4^x에 지수법칙을 적용하여 ㄱ(f(0)=1 참), ㄴ(f(3+x)=64f(x) 거짓), ㄷ(f(x-y)=f(x)/f(y) 참)을 확인해 ㄱ, ㄷ을 고른다.",
    "decisiveStep": "f(3+x) = 4^(3+x) = 4^3 * 4^x = 64f(x)임을 계산하여 3f(x)와 다름을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 14,
    "sourceQid": "P074-Q05",
    "sourceLocation": "P074 #05",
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
    "content": "함수 $y = 4^x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $n$만큼 평행이동한 그래프가 제$3$사분면을 지나지 않도록 하는 정수 $n$의 최솟값은?",
    "choices": [
      "$-81$",
      "$-72$",
      "$-68$",
      "$-64$",
      "$-32$"
    ],
    "answer": "④",
    "solution": "함수 $y = 4^x$의 그래프를 $y$축에 대하여 대칭이동한 그래프의 식은 $y = 4^{-x}$이고, 이를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $n$만큼 평행이동한 그래프의 식은 $$f(x) = 4^{-(x-3)} + n = 4^{-x+3} + n$$ 이다. 이 함수는 오른쪽 아래로 감소하는 함수이므로 그래프가 제$3$사분면을 지나지 않으려면 $y$절편 $f(0)$이 $0$ 이상이어야 한다. $$\\begin{aligned} f(0) &= 4^3 + n \\ge 0 \\\\ 64 + n &\\ge 0 \\implies n \\ge -64 \\end{aligned}$$ 따라서 정수 $n$의 최솟값은 **$-64$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭·평행이동한 지수함수가 제3사분면을 지나지 않을 조건을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        5
      ],
      "yRange": [
        -70,
        30
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "4^(-x + 3) - 64",
          "domain": [
            -0.2,
            4.8
          ],
          "style": "solid",
          "label": "y=4^(-x+3)+n"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -64,
          "style": "dashed",
          "label": "y=n"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "style": "filled",
          "label": "f(0)>=0"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭·평행이동된 감소 지수함수가 제3사분면을 지나지 않을 조건을 y절편의 부호로 구하는 2단계 문항이다.",
    "primaryMethod": "대칭·평행이동한 감소함수 f(x)=4^(-x+3)+n이 제3사분면을 지나지 않을 조건을 y절편 f(0)=64+n>=0으로 세워 정수 n의 최솟값 -64를 구한다.",
    "decisiveStep": "감소하는 지수함수 y=4^(-x+3)+n이 제3사분면을 지나지 않으려면 y절편 f(0)>=0이어야 함을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 15,
    "sourceQid": "P075-Q06",
    "sourceLocation": "P075 #06",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "함수 $f(x)$가 $f(x) = a^x$일 때, 두 함수 $f(x)$, $g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) 함수 $y = g(x)$의 그래프는 함수 $y = f(x)$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $m$만큼 평행이동한 것이다. (나) 두 함수 $y = f(x)$, $y = g(x)$의 그래프는 직선 $x = 3$에 대하여 대칭이다. (다) $f(5) = 81g(5)$\n\n\n$a + m$의 값은? (단, $a > 0$, $a \\ne 1$, $m > 0$)",
    "choices": [
      "$7$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 함수 $y = a^x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $m$만큼 평행이동한 식은 $$g(x) = a^{-(x-m)} = a^{-x+m}$$ 이다. 조건 (나)에서 두 함수 $y = f(x)$, $y = g(x)$의 그래프가 직선 $x = 3$에 대하여 대칭이므로 두 그래프의 교점의 $x$좌표는 $3$이다. $$f(3) = g(3) \\implies a^3 = a^{-3+m} \\implies 3 = -3 + m \\implies m = 6$$ 따라서 $g(x) = a^{-x+6}$이고, 조건 (다)의 $f(5) = 81g(5)$에서 $$\\begin{aligned} a^5 &= 81 \\times a^{-5+6} = 81a \\\\ a^4 &= 81 = 3^4 \\implies a = 3 \\quad (\\because a > 0) \\end{aligned}$$ 그러므로 $$a + m = 3 + 6 = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭·평행이동 및 선대칭 조건으로 미정계수 a, m을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "g(x)=a^(-x+m)에서 대칭축 x=3으로 m=6, f(5)=81g(5)로 a=3을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 대칭·평행이동 식과 선대칭 축 조건, 함숫값 비 조건을 결합해 밑과 이동량을 구하는 3단계 문항이다.",
    "primaryMethod": "조건 (가)에서 g(x)=a^(-x+m)을 세우고 조건 (나)의 대칭축 x=3에서 3=-3+m(m=6)을 구한 뒤 조건 (다) a^5=81a에서 a=3을 얻어 a+m=9를 계산한다.",
    "decisiveStep": "두 그래프 y=a^x와 y=a^(-x+m)의 대칭축이 직선 x=m/2이므로 x=3에 대칭이라는 조건에서 m=6을 먼저 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 16,
    "sourceQid": "P075-Q07",
    "sourceLocation": "P075 #07",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "content": "직선 $x = a$와 두 곡선 $y = 2^x$, $y = 8^x$이 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 두 점 $\\mathrm{A}$, $\\mathrm{B}$에서 $y$축에 내린 수선의 발을 각각 $\\mathrm{P}$, $\\mathrm{Q}$라 하자. 점 $\\mathrm{P}$를 지나고 $x$축에 평행한 직선이 곡선 $y = 8^x$과 만나는 점을 $\\mathrm{C}$, 점 $\\mathrm{Q}$를 지나고 $x$축에 평행한 직선이 곡선 $y = 2^x$과 만나는 점을 $\\mathrm{D}$라 할 때, $\\dfrac{\\overline{\\mathrm{BD}}}{\\overline{\\mathrm{AC}}}$의 값은? (단, $a > 0$)",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$2\\sqrt{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "두 점 $\\mathrm{A}$, $\\mathrm{B}$의 좌표는 $\\mathrm{A}\\left(a, 2^a\\right)$, $\\mathrm{B}\\left(a, 8^a\\right)$이다. 두 점 $\\mathrm{C}$, $\\mathrm{D}$의 $x$좌표를 각각 $c$, $d$라 하면 $\\mathrm{C}\\left(c, 8^c\\right)$, $\\mathrm{D}\\left(d, 2^d\\right)$이고 점 $\\mathrm{A}$와 점 $\\mathrm{C}$, 점 $\\mathrm{B}$와 점 $\\mathrm{D}$의 $y$좌표가 각각 같으므로 $$\\begin{aligned} 8^c &= 2^a \\implies 2^{3c} = 2^a \\implies c = \\dfrac{a}{3} \\[4pt] 2^d &= 8^a = 2^{3a} \\implies d = 3a \\end{aligned}$$ 따라서 $$\\overline{\\mathrm{AC}} = a - \\dfrac{a}{3} = \\dfrac{2}{3}a, \\quad \\overline{\\mathrm{BD}} = 3a - a = 2a$$ 이므로 $$\\dfrac{\\overline{\\mathrm{BD}}}{\\overline{\\mathrm{AC}}} = \\dfrac{2a}{\\dfrac{2}{3}a} = 3$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        3.5
      ],
      "yRange": [
        -0.5,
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
          "expr": "2^x",
          "domain": [
            -0.4,
            3.1
          ],
          "style": "solid",
          "label": "y=2^x"
        },
        {
          "expr": "8^x",
          "domain": [
            -0.4,
            1.05
          ],
          "style": "solid",
          "label": "y=8^x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 1,
          "style": "solid",
          "label": "x=a"
        },
        {
          "type": "segment",
          "from": [
            0,
            2
          ],
          "to": [
            1,
            2
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            8
          ],
          "to": [
            3,
            8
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
          "label": "1"
        },
        {
          "x": 1,
          "y": 2,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 1,
          "y": 8,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 0,
          "y": 2,
          "style": "filled",
          "label": "P"
        },
        {
          "x": 0,
          "y": 8,
          "style": "filled",
          "label": "Q"
        },
        {
          "x": 0.33,
          "y": 2,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 3,
          "y": 8,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "8^c=2^a에서 c=a/3, 2^d=8^a에서 d=3a를 구해 선분 길이의 비를 바로 계산하는 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 그래프 위의 점들의 y좌표 일치 조건으로 x좌표를 a에 대한 식으로 나타내어 선분 길이의 비를 구하는 3단계 문항이다.",
    "primaryMethod": "8^c=2^a에서 c=a/3, 2^d=8^a에서 d=3a를 구해 AC=a-a/3=(2/3)a, BD=3a-a=2a로부터 BD/AC=3을 얻는다.",
    "decisiveStep": "밑 8=2^3임을 이용해 y좌표가 같다는 등식 8^c=2^a, 2^d=8^a로부터 C와 D의 x좌표를 각각 a/3, 3a로 나타내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 17,
    "sourceQid": "P075-Q08",
    "sourceLocation": "P075 #08",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "content": "두 함수 $y = 3^x$, $y = 3^x + 8$의 그래프 및 두 직선 $x = 1$, $x = 4$로 둘러싸인 도형의 넓이는?",
    "choices": [
      "$16$",
      "$18$",
      "$24$",
      "$27$",
      "$32$"
    ],
    "answer": "③",
    "solution": "함수 $y = 3^x + 8$의 그래프는 함수 $y = 3^x$의 그래프를 $y$축의 방향으로 $8$만큼 평행이동한 것이다. 따라서 두 곡선 $y = 3^x$, $y = 3^x + 8$ 및 두 직선 $x = 1$, $x = 4$로 둘러싸인 도형에서 위쪽 곡선 부분을 잘라 아래쪽 곡선 부분으로 옮겨 붙이면, 가로의 길이가 $4 - 1 = 3$이고 세로의 길이가 $8$인 직사각형과 넓이가 같다. 그러므로 구하는 도형의 넓이는 $$3 \\times 8 = 24$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 두 지수함수 그래프와 두 연직선으로 둘러싸인 도형의 넓이를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0,
        5
      ],
      "yRange": [
        0,
        28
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
            0,
            2.8
          ],
          "style": "solid",
          "label": "y=3^x"
        },
        {
          "expr": "3^x + 8",
          "domain": [
            0,
            2.6
          ],
          "style": "solid",
          "label": "y=3^x+8"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 1,
          "style": "dashed",
          "label": "x=1"
        },
        {
          "type": "vertical",
          "x": 2.5,
          "style": "dashed",
          "label": "x=4"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 3,
          "style": "filled",
          "label": "(1, 3)"
        },
        {
          "x": 1,
          "y": 11,
          "style": "filled",
          "label": "(1, 11)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프의 평행이동 성질을 이용해 곡선으로 둘러싸인 도형을 직사각형의 넓이로 바꾸어 구하는 2단계 문항이다.",
    "primaryMethod": "y=3^x+8이 y=3^x를 y축 방향으로 8만큼 평행이동한 그래프임을 이용해 둘러싸인 도형을 가로 4-1=3, 세로 8인 직사각형으로 등적변형하여 넓이 3*8=24를 구한다.",
    "decisiveStep": "두 곡선이 y축 방향으로 8만큼 평행이동 관계이므로 곡선으로 둘러싸인 부분의 넓이가 가로 3, 세로 8인 직사각형의 넓이와 같음을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 18,
    "sourceQid": "P075-Q09",
    "sourceLocation": "P075 #09",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "content": "함수 $y = 3^x - 1$의 그래프 위의 서로 다른 두 점 $\\mathrm{P}$, $\\mathrm{Q}$의 $x$좌표를 각각 $a$, $b$라 할 때, $$A = \\dfrac{3^a - 1}{a}, \\quad B = \\dfrac{3^b - 1}{b}, \\quad C = \\dfrac{3^b - 3^a}{b - a}$$ 의 대소 관계는? (단, $0 < a < b < 1$)",
    "choices": [
      "$A < B < C$",
      "$A < C < B$",
      "$B < A < C$",
      "$B < C < A$",
      "$C < A < B$"
    ],
    "answer": "①",
    "solution": "함수 $y = 3^x - 1$의 그래프는 원점 $\\mathrm{O}(0, 0)$을 지나고, 두 점 $\\mathrm{P}$, $\\mathrm{Q}$의 좌표는 $$\\mathrm{P}\\left(a, 3^a - 1\\right), \\quad \\mathrm{Q}\\left(b, 3^b - 1\\right)$$ 이다. 따라서:\n\n\n* $A = \\dfrac{\\left(3^a - 1\\right) - 0}{a - 0}$은 직선 $\\mathrm{OP}$의 기울기이다.\n* $B = \\dfrac{\\left(3^b - 1\\right) - 0}{b - 0}$은 직선 $\\mathrm{OQ}$의 기울기이다.\n* $C = \\dfrac{\\left(3^b - 1\\right) - \\left(3^a - 1\\right)}{b - a} = \\dfrac{3^b - 3^a}{b - a}$는 직선 $\\mathrm{PQ}$의 기울기이다.\n\n\n곡선 $y = 3^x - 1$은 아래로 볼록하며 증가하므로 $0 < a < b < 1$일 때 세 직선 $\\mathrm{OP}$, $\\mathrm{OQ}$, $\\mathrm{PQ}$의 기울기를 비교하면 $$A < B < C$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        1.5
      ],
      "yRange": [
        -0.5,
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
          "expr": "3^x - 1",
          "domain": [
            -0.4,
            1.15
          ],
          "style": "solid",
          "label": "y=3^x-1"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0.4,
            0
          ],
          "to": [
            0.4,
            0.55
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            0.8,
            0
          ],
          "to": [
            0.8,
            1.41
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            1,
            0
          ],
          "to": [
            1,
            2
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 0.4,
          "y": 0.55,
          "style": "filled",
          "label": "P"
        },
        {
          "x": 0.8,
          "y": 1.41,
          "style": "filled",
          "label": "Q"
        },
        {
          "x": 0.4,
          "y": 0,
          "style": "hollow",
          "label": "a"
        },
        {
          "x": 0.8,
          "y": 0,
          "style": "hollow",
          "label": "b"
        },
        {
          "x": 1,
          "y": 0,
          "style": "hollow",
          "label": "1"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A, B, C를 각각 직선 OP, OQ, PQ의 기울기로 해석하여 아래로 볼록한 곡선에서 비교하는 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수식으로 주어진 분수식을 곡선 위의 점들을 잇는 할선의 기울기로 기하적 해석하여 대소를 비교하는 3단계 문항이다.",
    "primaryMethod": "A, B, C를 각각 원점 O와 곡선 위의 두 점 P(a, 3^a-1), Q(b, 3^b-1)을 잇는 직선 OP, OQ, PQ의 기울기로 해석하여 아래로 볼록한 그래프에서 A<B<C를 판별한다.",
    "decisiveStep": "세 분수식 A, B, C를 두 점 사이의 기울기 공식으로 해석하여 직선 OP, OQ, PQ의 기울기에 대응시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 19,
    "sourceQid": "P075-Q10",
    "sourceLocation": "P075 #10",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "content": "정의역이 ${x \\mid -1 \\le x \\le 2}$인 함수 $y = 3^{-2x} \\times 2^{x+3} + \\dfrac{1}{9}$의 최솟값은?",
    "choices": [
      "$\\dfrac{37}{81}$",
      "$\\dfrac{41}{81}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{49}{81}$",
      "$\\dfrac{53}{81}$"
    ],
    "answer": "②",
    "solution": "지수법칙을 이용하여 주어진 함수를 정리하면 $$\\begin{aligned} y &= 3^{-2x} \\times 2^{x+3} + \\dfrac{1}{9} \\[4pt] &= \\left(\\dfrac{1}{9}\\right)^x \\times 8 \\times 2^x + \\dfrac{1}{9} \\[4pt] &= 8 \\times \\left(\\dfrac{2}{9}\\right)^x + \\dfrac{1}{9} \\end{aligned}$$ 이다. 밑이 $0 < \\dfrac{2}{9} < 1$이므로 $-1 \\le x \\le 2$에서 이 함수는 $x = 2$일 때 최솟값을 갖는다. 따라서 구하는 최솟값은 $$8 \\times \\left(\\dfrac{2}{9}\\right)^2 + \\dfrac{1}{9} = \\dfrac{32}{81} + \\dfrac{9}{81} = \\dfrac{41}{81}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 거듭제곱의 곱을 하나의 밑으로 합쳐 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=8*(2/9)^x+1/9에 x=2를 대입해 41/81을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 밑의 지수항의 곱을 지수법칙으로 하나의 밑(2/9)으로 묶어 최솟값을 구하는 2단계 문항이다.",
    "primaryMethod": "3^(-2x)*2^(x+3)+1/9를 8*(2/9)^x+1/9로 정리하고 밑 2/9<1이므로 x=2를 대입하여 최솟값 32/81+9/81=41/81을 구한다.",
    "decisiveStep": "3^(-2x) * 2^(x+3) = 8 * (1/9)^x * 2^x = 8 * (2/9)^x으로 단일 밑의 지수함수로 통합하는 단계",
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
    "id": 20,
    "sourceQid": "P076-Q11",
    "sourceLocation": "P076 #11",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "content": "두 함수 $y = 4^x$, $y = 4^{-x}$의 그래프 위의 네 점을 꼭짓점으로 하는 직사각형 $\\mathrm{ABCD}$가 있다. $\\overline{\\mathrm{AD}} = \\dfrac{3}{2}$일 때, 이 직사각형의 둘레의 길이는? (단, 직사각형의 각 변은 $x$축 또는 $y$축에 평행하다.)",
    "choices": [
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{A}$의 $x$좌표를 $k$ ($k > 0$)라 하면 $\\mathrm{A}\\left(k, 4^k\\right)$, $\\mathrm{D}\\left(k, 4^{-k}\\right)$이다. 이때 $\\overline{\\mathrm{AD}} = \\dfrac{3}{2}$이므로 $$4^k - \\dfrac{1}{4^k} = \\dfrac{3}{2}$$ $4^k = t$ ($t > 1$)로 놓으면 $$\\begin{aligned} t - \\dfrac{1}{t} &= \\dfrac{3}{2} \\\\ 2t^2 - 3t - 2 &= 0 \\\\ (2t + 1)(t - 2) &= 0 \\end{aligned}$$ $t > 1$이므로 $t = 2$이다. 즉, $4^k = 2^{2k} = 2^1$이므로 $$2k = 1 \\implies k = \\dfrac{1}{2}$$ 두 곡선 $y = 4^x$, $y = 4^{-x}$은 $y$축에 대하여 대칭이므로 점 $\\mathrm{B}$의 $x$좌표는 $-\\dfrac{1}{2}$이고 $$\\overline{\\mathrm{AB}} = \\dfrac{1}{2} - \\left(-\\dfrac{1}{2}\\right) = 1$$ 따라서 직사각형 $\\mathrm{ABCD}$의 둘레의 길이는 $$2\\left(\\overline{\\mathrm{AB}} + \\overline{\\mathrm{AD}}\\right) = 2 \\times \\left(1 + \\dfrac{3}{2}\\right) = 5$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.5,
        1.5
      ],
      "yRange": [
        -0.3,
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
          "expr": "4^x",
          "domain": [
            -1.2,
            0.8
          ],
          "style": "solid",
          "label": "y=4^x"
        },
        {
          "expr": "4^(-x)",
          "domain": [
            -0.8,
            1.2
          ],
          "style": "solid",
          "label": "y=4^(-x)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -0.5,
            2
          ],
          "to": [
            0.5,
            2
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            -0.5,
            0.5
          ],
          "to": [
            0.5,
            0.5
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            -0.5,
            0.5
          ],
          "to": [
            -0.5,
            2
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0.5,
            0.5
          ],
          "to": [
            0.5,
            2
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0.5,
          "y": 2,
          "style": "filled",
          "label": "A"
        },
        {
          "x": -0.5,
          "y": 2,
          "style": "filled",
          "label": "B"
        },
        {
          "x": -0.5,
          "y": 0.5,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 0.5,
          "y": 0.5,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4^k-4^(-k)=3/2에서 4^k=2(k=1/2)를 구해 가로 2k=1과 세로 3/2로 둘레를 계산하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축 대칭인 두 지수함수 그래프에 내접하는 직사각형의 세로 길이로부터 지수방정식을 풀어 가로 길이와 둘레를 구하는 3단계 문항이다.",
    "primaryMethod": "A(k, 4^k), D(k, 4^(-k))에서 4^k-4^(-k)=3/2((2t+1)(t-2)=0)를 풀어 4^k=2(k=1/2)를 구하고 y축 대칭성으로 가로 AB=2k=1을 얻어 둘레 2*(1+3/2)=5를 구한다.",
    "decisiveStep": "4^k = t (t>1) 치환으로 2t^2-3t-2=0에서 4^k=2, k=1/2을 구하고 y축 대칭성으로부터 가로 길이가 2k=1임을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 21,
    "sourceQid": "P076-Q12",
    "sourceLocation": "P076 #12",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "content": "함수 $y = 10^x$의 그래프 위에 두 점 $\\mathrm{A}$, $\\mathrm{B}$가 있다. 점 $\\mathrm{B}$를 지나고 $y$축에 평행한 직선을 $l$이라 할 때, 점 $\\mathrm{A}$에서 이 직선에 내린 수선의 발을 $\\mathrm{C}$라 하자. 선분 $\\mathrm{AB}$의 중점의 좌표가 $\\left(1, \\dfrac{29}{2}\\right)$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는? (단, 점 $\\mathrm{A}$의 $x$좌표는 점 $\\mathrm{B}$의 $x$좌표보다 작다.)",
    "choices": [
      "$15\\log \\dfrac{5}{2}$",
      "$18\\log \\dfrac{5}{2}$",
      "$21\\log \\dfrac{5}{2}$",
      "$21\\log \\dfrac{3}{2}$",
      "$24\\log \\dfrac{5}{2}$"
    ],
    "answer": "③",
    "solution": "두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표를 각각 $a$, $b$ ($a < b$)라 하면 $$\\mathrm{A}\\left(a, 10^a\\right), \\quad \\mathrm{B}\\left(b, 10^b\\right), \\quad \\mathrm{C}\\left(b, 10^a\\right)$$ 이다. 선분 $\\mathrm{AB}$의 중점의 좌표가 $\\left(1, \\dfrac{29}{2}\\right)$이므로 $$\\dfrac{a + b}{2} = 1 \\implies a + b = 2, \\quad \\dfrac{10^a + 10^b}{2} = \\dfrac{29}{2} \\implies 10^a + 10^b = 29$$ 이다. 이때 $10^a \\times 10^b = 10^{a+b} = 10^2 = 100$이고 $10^a < 10^b$이므로, $10^a$과 $10^b$은 이차방정식 $$t^2 - 29t + 100 = (t - 4)(t - 25) = 0$$ 의 두 근이다. 따라서 $$10^a = 4,; 10^b = 25 \\implies a = \\log 4,; b = \\log 25$$ 이므로 $$\\begin{aligned} \\overline{\\mathrm{AC}} &= b - a = \\log 25 - \\log 4 = \\log \\dfrac{25}{4} = 2\\log \\dfrac{5}{2} \\[4pt] \\overline{\\mathrm{BC}} &= 10^b - 10^a = 25 - 4 = 21 \\end{aligned}$$ 그러므로 직각삼각형 $\\mathrm{ABC}$의 넓이는 $$\\dfrac{1}{2} \\times \\overline{\\mathrm{AC}} \\times \\overline{\\mathrm{BC}} = \\dfrac{1}{2} \\times 2\\log \\dfrac{5}{2} \\times 21 = 21\\log \\dfrac{5}{2}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        1.8
      ],
      "yRange": [
        -2,
        28
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "10^x",
          "domain": [
            -0.2,
            1.45
          ],
          "style": "solid",
          "label": "y=10^x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 1.4,
          "style": "solid",
          "label": "l"
        },
        {
          "type": "segment",
          "from": [
            0.6,
            4
          ],
          "to": [
            1.4,
            4
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0.6,
            4
          ],
          "to": [
            1.4,
            25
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
          "label": "1"
        },
        {
          "x": 0.6,
          "y": 4,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 1.4,
          "y": 25,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 1.4,
          "y": 4,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a+b=2에서 10^a*10^b=100과 10^a+10^b=29를 연립해 10^a=4, 10^b=25를 구하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프 위의 두 점의 중점 좌표로부터 두 함숫값의 합과 곱을 유도해 상용로그로 좌표를 구하는 4단계 심화 문항이다.",
    "primaryMethod": "중점 좌표 (1, 29/2)에서 10^a*10^b=10^(a+b)=100과 10^a+10^b=29를 얻어 10^a=4, 10^b=25(a=log 4, b=log 25)를 구하고 삼각형 넓이 (1/2)*(log 25-log 4)*(25-4)=21*log(5/2)를 얻는다.",
    "decisiveStep": "중점의 x좌표 (a+b)/2=1로부터 두 y좌표의 곱 10^a*10^b = 10^(a+b) = 100을 도출하여 합 10^a+10^b=29와 연립하는 단계",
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
    "id": 22,
    "sourceQid": "P076-Q13",
    "sourceLocation": "P076 #13",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "content": "함수 $y = f(x)$의 그래프와 직선 $y = g(x)$가 다음 조건을 만족한다. $f(x)=-0.3(x-2)^2+6.7$, $g(x)=-1.5(x-1)$이다. 이때 부등식 $$\\left(\\dfrac{1}{3}\\right)^{f(x)g(x)} \\ge \\left(\\dfrac{1}{81}\\right)^{g(x)}$$ 을 만족시키는 모든 자연수 $x$의 값의 합은?",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$\\left(\\dfrac{1}{3}\\right)^{f(x)g(x)} \\ge \\left(\\dfrac{1}{81}\\right)^{g(x)} = \\left(\\dfrac{1}{3}\\right)^{4g(x)}$에서 밑이 $0 < \\dfrac{1}{3} < 1$이므로 $$\\begin{aligned} f(x)g(x) &\\le 4g(x) \\\\ g(x)\\left\\{f(x) - 4\\right\\} &\\le 0 \\end{aligned}$$ 이다. 따라서 두 경우로 나누어 구하면:\n\n\n(i) $g(x) \\le 0$이고 $f(x) \\ge 4$일 때 주어진 그래프에서\n\n\n* $g(x) \\le 0 \\implies x \\ge 1$\n* $f(x) \\ge 4 \\implies -1 \\le x \\le 5$ 이므로 공통 범위는 $1 \\le x \\le 5$이다.\n\n\n(ii) $g(x) \\ge 0$이고 $f(x) \\le 4$일 때 주어진 그래프에서\n\n\n* $g(x) \\ge 0 \\implies x \\le 1$\n* $f(x) \\le 4 \\implies x \\le -1$ 또는 $x \\ge 5$ 이므로 공통 범위는 $x \\le -1$이다.\n\n\n(i), (ii)에서 부등식의 해는 $x \\le -1$ 또는 $1 \\le x \\le 5$이므로 이를 만족시키는 자연수 $x$는 $1$, $2$, $3$, $4$, $5$이다. 따라서 모든 자연수 $x$의 값의 합은 $$1 + 2 + 3 + 4 + 5 = 15$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        7
      ],
      "yRange": [
        -4,
        7
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-0.3*(x - 2)^2 + 6.7",
          "domain": [
            -2.8,
            6.8
          ],
          "style": "solid",
          "label": "y=f(x)"
        },
        {
          "expr": "-1.5*(x - 1)",
          "domain": [
            -2.5,
            4.2
          ],
          "style": "solid",
          "label": "y=g(x)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -1,
            0
          ],
          "to": [
            -1,
            4
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            5,
            0
          ],
          "to": [
            5,
            4
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            -1,
            4
          ],
          "to": [
            5,
            4
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": 4,
          "style": "filled",
          "label": ""
        },
        {
          "x": 5,
          "y": 4,
          "style": "filled",
          "label": ""
        },
        {
          "x": 0,
          "y": 4,
          "style": "hollow",
          "label": "4"
        },
        {
          "x": -1,
          "y": 0,
          "style": "hollow",
          "label": "-1"
        },
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        },
        {
          "x": 5,
          "y": 0,
          "style": "hollow",
          "label": "5"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 g(x)<=0(x>=1)과 f(x)>=4(-1<=x<=5)의 교집합 1<=x<=5를 바로 읽어내는 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 그래프에서 두 함수의 부호와 특정 함숫값 이상·이하인 구간을 읽어 곱의 부등식을 푸는 3단계 문항이다.",
    "primaryMethod": "밑 1/3<1이므로 f(x)g(x)<=4g(x), 즉 g(x){f(x)-4}<=0으로 인수분해하고 그래프에서 g(x)<=0, f(x)>=4의 공통 범위 1<=x<=5와 g(x)>=0, f(x)<=4의 공통 범위 x<=-1을 구해 자연수 합 15를 얻는다.",
    "decisiveStep": "f(x)g(x) <= 4g(x)에서 양변의 g(x)를 약분하지 않고 이항하여 g(x){f(x)-4} <= 0으로 인수분해해 부호 케이스를 분류하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  },
  {
    "id": 23,
    "sourceQid": "P076-Q14",
    "sourceLocation": "P076 #14",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "content": "두 곡선 $y = \\left|16^x - 4\\right|$, $y = 2^{x+k}$이 만나는 서로 다른 두 점의 $x$좌표를 각각 $x_1$, $x_2$ ($x_1 < x_2$)라 할 때, $x_1 < 0$, $\\dfrac{1}{2} < x_2 < 2$를 만족시키는 모든 자연수 $k$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$f(x) = \\left|16^x - 4\\right|$, $g(x) = 2^{x+k}$이라 하자. 함수 $y = f(x)$의 그래프는 점 $\\left(\\dfrac{1}{2}, 0\\right)$에서 $x$축과 만난다.\n\n\n1. $x < \\dfrac{1}{2}$에서 $f(x) = 4 - 16^x$은 감소하고 $g(x) = 2^{x+k}$은 증가하므로, $x_1 < 0$이려면 $x = 0$에서 $f(0) < g(0)$이어야 한다. $$f(0) = 3 < g(0) = 2^k \\implies 2^k > 3 \\quad \\cdots\\cdots; \\text{㉠}$$\n\n\n2. $x > \\dfrac{1}{2}$에서 $f(x) = 16^x - 4$, $g(x) = 2^{x+k}$이고 $f\\left(\\dfrac{1}{2}\\right) = 0 < g\\left(\\dfrac{1}{2}\\right)$이므로, $\\dfrac{1}{2} < x_2 < 2$이려면 $x = 2$에서 $g(2) < f(2)$이어야 한다. $$\\begin{aligned} 2^{2+k} &< 16^2 - 4 = 252 \\\\ 4 \\times 2^k &< 252 \\implies 2^k < 63 \\quad \\cdots\\cdots; \\text{㉡} \\end{aligned}$$\n\n\n㉠, ㉡의 공통 범위는 $$3 < 2^k < 63$$ 이므로 이를 만족시키는 자연수 $k$는 $2$, $3$, $4$, $5$ ($2^2 = 4$, $2^3 = 8$, $2^4 = 16$, $2^5 = 32$)의 **$4$**개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수 그래프의 교점 위치 조건을 만족시키는 자연수 k의 개수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.5,
        2
      ],
      "yRange": [
        -2,
        24
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "abs(16^x - 4)",
          "domain": [
            -1.3,
            1.15
          ],
          "style": "solid",
          "label": "y=|16^x-4|"
        },
        {
          "expr": "2^(x + 3)",
          "domain": [
            -1.3,
            1.4
          ],
          "style": "solid",
          "label": "y=2^(x+k)"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 3,
          "style": "filled",
          "label": "(0, 3)"
        },
        {
          "x": 0.5,
          "y": 0,
          "style": "filled",
          "label": "(1/2, 0)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수와 평행이동된 지수함수의 두 교점 위치 조건을 경계점 함숫값 비교로 바꾸어 자연수 개수를 구하는 4단계 심화 문항이다.",
    "primaryMethod": "f(x)=|16^x-4|, g(x)=2^(x+k)에서 x1<0일 조건 f(0)<g(0)(3<2^k)과 1/2<x2<2일 조건 g(2)<f(2)(2^k<63)을 연립해 자연수 k=2, 3, 4, 5의 4개를 구한다.",
    "decisiveStep": "두 교점의 x좌표 범위 조건 x1<0과 1/2<x2<2를 경계 x=0과 x=2에서의 함숫값 부등식 f(0)<g(0), g(2)<f(2)로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 24,
    "sourceQid": "P076-Q15",
    "sourceLocation": "P076 #15",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "content": "부등식 $x^{-3x+5} > x^{2x-10}$의 해는? (단, $x > 0$)",
    "choices": [
      "$0 < x < 1$",
      "$\\dfrac{1}{3} < x < 1$",
      "$1 < x < 3$",
      "$x > 3$",
      "$x > 1$"
    ],
    "answer": "③",
    "solution": "밑에 미지수 $x$ ($x > 0$)가 있으므로 밑의 범위를 $0 < x < 1$, $x = 1$, $x > 1$의 세 경우로 나누어 푼다.\n\n\n(i) $0 < x < 1$일 때 부등호의 방향이 반대로 바뀌므로 $$-3x + 5 < 2x - 10 \\implies -5x < -15 \\implies x > 3$$ 그런데 $0 < x < 1$이므로 해는 없다.\n\n\n(ii) $x = 1$일 때 $1^2 > 1^{-8}$, 즉 $1 > 1$이므로 부등식이 성립하지 않는다.\n\n\n(iii) $x > 1$일 때 부등호의 방향이 그대로 유지되므로 $$-3x + 5 > 2x - 10 \\implies -5x > -15 \\implies x < 3$$ 이때 $x > 1$이므로 공통 범위는 $1 < x < 3$이다.\n\n\n(i), (ii), (iii)에서 구하는 해는 $$1 < x < 3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑에 미지수 x가 있는 지수부등식을 경우분류로 푸는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "0<x<1, x=1, x>1로 나누어 1<x<3을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑에 미지수가 있는 지수부등식을 밑의 크기(0<x<1, x=1, x>1)에 따라 경우를 나누어 푸는 3단계 문항이다.",
    "primaryMethod": "밑 x>0의 범위를 0<x<1(해 없음), x=1(성립 안 함), x>1(-3x+5>2x-10에서 1<x<3)로 경우분류하여 해 1<x<3을 구한다.",
    "decisiveStep": "밑이 미지수 x(>0)이므로 0<x<1일 때는 부등호 방향을 뒤집고 x>1일 때는 부등호 방향을 유지해 각각의 조건과 교집합하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BASE_VARIABLE_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  }
];
