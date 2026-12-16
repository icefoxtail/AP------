window.examTitle = "백발백중_대수_로그함수_P086-089_유사";
window.examDisplayTitle = "백발백중_대수_로그함수_P086-089_유사";
window.examMeta = {
  "stem": "백발백중_대수_로그함수_P086-089_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P086-089",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 22,
  "generatedAt": "2026-12-01",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P086-Q01",
    "sourceLocation": "P086 #01",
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
    "content": "함수 $f(x) = \\log_a(3x + 6) - 4$에 대하여 $f(25) = -2$일 때, $f(7)$의 값은? (단, $a > 0$, $a \\ne 1$)",
    "choices": [
      "$-\\dfrac{7}{2}$",
      "$-3$",
      "$-\\dfrac{5}{2}$",
      "$-2$",
      "$-\\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "$f(25) = -2$에서 $$\\begin{aligned} \\log_a(3 \\times 25 + 6) - 4 &= -2 \\ \\log_a 81 &= 2 \\implies a^2 = 81 \\end{aligned}$$ 이때 $a > 0$, $a \\ne 1$이므로 $a = 9$이다. 따라서 $f(x) = \\log_9(3x + 6) - 4$이므로 $$\\begin{aligned} f(7) &= \\log_9(3 \\times 7 + 6) - 4 = \\log_9 27 - 4 \\[4pt] &= \\log_{3^2} 3^3 - 4 = \\dfrac{3}{2} - 4 = -\\dfrac{5}{2} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 함숫값 조건으로 밑 a를 구하고 다른 함숫값을 계산하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(25)=-2에서 a=9를 구하고 f(7)=log_9 27 - 4 = -5/2를 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 함숫값 조건으로 로그함수의 밑을 구하고 다른 점에서의 함숫값을 계산하는 2단계 기본 문항이다.",
    "primaryMethod": "f(25)=log_a 81-4=-2에서 a=9를 구하고 f(7)=log_9 27-4 = 3/2-4 = -5/2를 계산한다.",
    "decisiveStep": "f(25)=-2를 대입해 log_a 81=2로부터 양수 밑 a=9를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 2,
    "sourceQid": "P086-Q02",
    "sourceLocation": "P086 #02",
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
    "content": "다음 중 함수 $y = \\log_a x$ ($0 < a < 1$)에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 실수 전체의 집합이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "그래프의 점근선의 방정식은 $x = 1$이다.",
      "그래프는 점 $(0, 1)$을 지난다.",
      "그래프는 함수 $y = \\log_{\\frac{1}{a}} x$의 그래프와 $x$축에 대하여 대칭이다."
    ],
    "answer": "⑤",
    "solution": "함수 $y = \\log_a x$ ($0 < a < 1$)에 대하여: ① 정의역은 양의 실수 전체의 집합이고, 치역은 실수 전체의 집합이다. (거짓) ② 밑이 $0 < a < 1$이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓) ③ 그래프의 점근선은 $y$축이므로 점근선의 방정식은 $x = 0$이다. (거짓) ④ $x = 1$일 때 $y = \\log_a 1 = 0$이므로 그래프는 점 $(1, 0)$을 지난다. (거짓) ⑤ $y = \\log_{\\frac{1}{a}} x = \\log_{a^{-1}} x = -\\log_a x$에서 $-y = \\log_a x$이므로 함수 $y = \\log_a x$의 그래프와 $x$축에 대하여 대칭이다. (참)\n\n\n따라서 옳은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 y=log_a x(0<a<1)의 기본 성질을 판별하는 선지 선택형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의역, 증감, 점근선 x=0, 정점 (1, 0), x축 대칭성을 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 0과 1 사이인 로그함수의 그래프 성질과 대칭관계를 판별하는 1단계 기본 문항이다.",
    "primaryMethod": "0<a<1인 로그함수 y=log_a x의 정의역(양의 실수), 감소 성질, 점근선 x=0, 정점 (1, 0) 및 y=log_(1/a) x = -log_a x와의 x축 대칭성을 확인해 ⑤를 고른다.",
    "decisiveStep": "log_(1/a) x = -log_a x이므로 y 대신 -y를 대입한 식과 같아 두 그래프가 x축에 대칭임을 확인하는 단계",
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
    "sourceQid": "P086-Q03",
    "sourceLocation": "P086 #03",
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
    "content": "다음 중 함수 $y = \\log_3 x$의 그래프를 평행이동 또는 대칭이동하여 겹칠 수 있는 그래프의 식이 아닌 것은?",
    "choices": [
      "$y = \\log_3 9x$",
      "$y = 3^{2x}$",
      "$y = \\log_3 \\dfrac{1}{x}$",
      "$y = \\log_3 \\dfrac{2-x}{3}$",
      "$y = \\left(\\dfrac{1}{3}\\right)^{-x+2}$"
    ],
    "answer": "②",
    "solution": "① $y = \\log_3 9x = \\log_3 x + 2$이므로 함수 $y = \\log_3 x$의 그래프를 $y$축의 방향으로 $2$만큼 평행이동한 것이다. ② $y = 3^{2x} = 9^x$은 함수 $y = \\log_9 x$의 역함수이므로 직선 $y = x$에 대하여 대칭이동하더라도 밑이 $9 \\ne 3$이어서 $y = \\log_3 x$의 그래프와 겹칠 수 없다. ③ $y = \\log_3 \\dfrac{1}{x} = -\\log_3 x$이므로 함수 $y = \\log_3 x$의 그래프를 $x$축에 대하여 대칭이동한 것이다. ④ $y = \\log_3 \\dfrac{2-x}{3} = \\log_3{-(x-2)} - 1$이므로 함수 $y = \\log_3 x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 것이다. ⑤ $y = \\left(\\dfrac{1}{3}\\right)^{-x+2} = 3^{x-2}$이므로 함수 $y = \\log_3 x$의 그래프를 직선 $y = x$에 대하여 대칭이동한 후 $x$축의 방향으로 $2$만큼 평행이동한 것이다.\n\n\n따라서 겹칠 수 있는 그래프의 식이 아닌 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 또는 대칭이동(y=x 대칭 포함)으로 y=log_3 x와 겹쳐지는 식을 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지를 로그의 성질과 역함수 관계로 정리해 밑이 9인 ②를 가려내는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질을 이용한 평행·대칭이동뿐만 아니라 직선 y=x 대칭이동(역함수)까지 고려해 겹침 여부를 판별하는 3단계 문항이다.",
    "primaryMethod": "로그의 성질과 직선 y=x 대칭이동(역함수 y=3^x)을 이용해 y=log_3 x와 겹쳐지는 ①, ③, ④, ⑤를 확인하고 밑이 9인 ② y=3^(2x)=9^x을 골라낸다.",
    "decisiveStep": "직선 y=x 대칭이동도 대칭이동에 포함되므로 밑이 3인 지수함수 ⑤ y=3^(x-2)는 겹쳐지지만 밑이 9인 ② y=9^x는 겹쳐지지 않음을 구별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 4,
    "sourceQid": "P086-Q04",
    "sourceLocation": "P086 #04",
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
    "content": "함수 $y = \\log_{\\frac{1}{3}} x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $2$만큼 평행이동한 그래프가 $x$축, $y$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 점 $\\mathrm{A}$의 $x$좌표와 점 $\\mathrm{B}$의 $y$좌표의 합은?",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\log_{\\frac{1}{3}} x$의 그래프를 $y$축에 대하여 대칭이동한 그래프의 식은 $y = \\log_{\\frac{1}{3}}(-x)$이고, 이를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $2$만큼 평행이동한 그래프의 식은 $$y = \\log_{\\frac{1}{3}}{-(x - 1)} + 2$$ 이다.\n\n\n1. 점 $\\mathrm{A}$의 $x$좌표($y = 0$일 때): $$\\begin{aligned} 0 &= \\log_{\\frac{1}{3}}(-x + 1) + 2 \\ \\log_{\\frac{1}{3}}(-x + 1) &= -2 \\implies -x + 1 = \\left(\\dfrac{1}{3}\\right)^{-2} = 9 \\implies x = -8 \\end{aligned}$$\n2. 점 $\\mathrm{B}$의 $y$좌표($x = 0$일 때): $$y = \\log_{\\frac{1}{3}} 1 + 2 = 0 + 2 = 2$$\n\n\n따라서 점 $\\mathrm{A}$의 $x$좌표와 점 $\\mathrm{B}$의 $y$좌표의 합은 $$-8 + 2 = -6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭·평행이동한 로그함수의 x절편과 y절편의 합을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=log_(1/3)(-x+1)+2에 y=0, x=0을 각각 대입해 -8과 2를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동과 평행이동을 차례로 적용해 로그함수 식을 세우고 축과의 교점 좌표를 구하는 2단계 문항이다.",
    "primaryMethod": "대칭·평행이동한 함수 y=log_(1/3){-(x-1)}+2에 y=0을 대입해 x절편 -8을 구하고 x=0을 대입해 y절편 2를 구하여 합 -6을 얻는다.",
    "decisiveStep": "y축 대칭이동 후 x축 방향으로 1만큼 평행이동할 때 진수가 -x+1이 아니라 -(x-1) = -x+1이 됨을 정확히 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 5,
    "sourceQid": "P086-Q05",
    "sourceLocation": "P086 #05",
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
    "content": "직선 $x = k$가 두 함수 $y = \\log_4 x$, $y = \\log_{\\frac{1}{2}} x$의 그래프와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 9$일 때, 상수 $k$의 값은? (단, $k > 1$)",
    "choices": [
      "$64$",
      "$32$",
      "$16$",
      "$128$",
      "$256$"
    ],
    "answer": "①",
    "solution": "두 점 $\\mathrm{A}$, $\\mathrm{B}$의 좌표는 $\\mathrm{A}\\left(k, \\log_4 k\\right)$, $\\mathrm{B}\\left(k, \\log_{\\frac{1}{2}} k\\right)$이고 $k > 1$이므로 $$\\begin{aligned} \\overline{\\mathrm{AB}} &= \\log_4 k - \\log_{\\frac{1}{2}} k \\[4pt] &= \\log_{2^2} k - \\log_{2^{-1}} k \\[4pt] &= \\dfrac{1}{2}\\log_2 k + \\log_2 k = \\dfrac{3}{2}\\log_2 k \\end{aligned}$$ 이다. $\\overline{\\mathrm{AB}} = 9$이므로 $$\\dfrac{3}{2}\\log_2 k = 9 \\implies \\log_2 k = 6 \\implies k = 2^6 = 64$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        5
      ],
      "yRange": [
        -2.5,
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
          "expr": "log(x)/log(4)",
          "domain": [
            0.15,
            4.8
          ],
          "style": "solid",
          "label": "y=log_4 x"
        },
        {
          "expr": "-log(x)/log(2)",
          "domain": [
            0.25,
            4.8
          ],
          "style": "solid",
          "label": "y=log_(1/2) x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 4,
          "style": "solid",
          "label": "x=k"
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
          "x": 4,
          "y": 1,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 4,
          "y": -2,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 4,
          "y": 0,
          "style": "hollow",
          "label": "k"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑변환으로 AB = (3/2)*log_2 k = 9를 정리해 k=2^6=64를 바로 구하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 로그함수의 밑을 2로 통일하여 연직 선분의 길이로부터 상수를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "A(k, log_4 k), B(k, log_(1/2) k)에서 밑을 2로 통일하여 AB = (1/2)log_2 k + log_2 k = (3/2)log_2 k = 9를 풀어 k=2^6=64를 구한다.",
    "decisiveStep": "log_4 k = (1/2)log_2 k, log_(1/2) k = -log_2 k로 밑을 2로 통일하여 선분 AB의 길이를 (3/2)log_2 k로 합치는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 6,
    "sourceQid": "P087-Q06",
    "sourceLocation": "P087 #06",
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
    "content": "두 함수 $y = \\log_a(4x - 3) + 5$, $y = a^{x-6} + b$의 그래프가 직선 $y = x$에 대하여 대칭일 때, $ab$의 값은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "두 함수의 그래프가 직선 $y = x$에 대하여 대칭이므로 두 함수는 서로 역함수 관계이다. $y = \\log_a(4x - 3) + 5$를 $x$에 대하여 풀면 $$\\begin{aligned} y - 5 &= \\log_a(4x - 3) \\[4pt] 4x - 3 &= a^{y-5} \\[4pt] x &= \\dfrac{1}{4}a^{y-5} + \\dfrac{3}{4} \\end{aligned}$$ 이다. $x$와 $y$를 서로 바꾸면 역함수는 $$y = \\dfrac{1}{4}a^{x-5} + \\dfrac{3}{4}$$ 이고, 이것이 $y = a^{x-6} + b = \\dfrac{1}{a}a^{x-5} + b$와 일치하므로 $$a = 4, \\quad b = \\dfrac{3}{4}$$ 이다. 따라서 $$ab = 4 \\times \\dfrac{3}{4} = 3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선 y=x 대칭인 로그함수와 지수함수의 계수를 비교하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 y=(1/4)a^(x-5)+3/4를 구해 y=(1/a)a^(x-5)+b와 계수를 비교하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 역함수를 구하고 지수법칙으로 지수를 변형해 지수함수 식과 계수를 비교하는 3단계 문항이다.",
    "primaryMethod": "y=log_a(4x-3)+5의 역함수 y=(1/4)a^(x-5)+3/4를 구해 y=a^(x-6)+b=(1/a)a^(x-5)+b와 비교하여 a=4, b=3/4로부터 ab=3을 얻는다.",
    "decisiveStep": "(1/4)*a^(x-5)와 a^(x-6) = (1/a)*a^(x-5)가 항등적으로 일치해야 하므로 밑 a=4가 결정되는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 7,
    "sourceQid": "P087-Q07",
    "sourceLocation": "P087 #07",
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
    "content": "세 수 $$A = 1 + \\log_3 5, \\quad B = \\log_3 9^{\\frac{1}{2}\\log_3 5}, \\quad C = 2\\log_9 18$$ 의 대소 관계는?",
    "choices": [
      "$A < B < C$",
      "$B < A < C$",
      "$A < C < B$",
      "$C < A < B$",
      "$C < B < A$"
    ],
    "answer": "②",
    "solution": "세 수 $A$, $B$, $C$를 모두 밑이 $3$인 로그로 나타내면 $$\\begin{aligned} A &= 1 + \\log_3 5 = \\log_3 3 + \\log_3 5 = \\log_3 15 \\[4pt] B &= \\log_3 9^{\\frac{1}{2}\\log_3 5} = \\log_3 \\left(3^2\\right)^{\\frac{1}{2}\\log_3 5} = \\log_3 3^{\\log_3 5} = \\log_3 5 \\[4pt] C &= 2\\log_9 18 = 2\\log_{3^2} 18 = \\log_3 18 \\end{aligned}$$ 이다. 이때 $5 < 15 < 18$이고 밑이 $3 > 1$이므로 $$\\log_3 5 < \\log_3 15 < \\log_3 18 \\implies B < A < C$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 수를 밑이 3인 로그로 통일해 대소를 비교하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A=log_3 15, B=log_3 5, C=log_3 18로 변환해 진수를 비교하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질로 세 수의 밑을 3으로 통일한 뒤 로그함수의 증가 성질로 대소를 비교하는 2단계 기본 문항이다.",
    "primaryMethod": "세 수를 A=log_3 15, B=log_3 5, C=log_3 18로 밑을 3으로 통일하고 밑 3>1인 로그함수의 증가 성질로 B<A<C를 판별한다.",
    "decisiveStep": "9^((1/2)*log_3 5) = 3^(log_3 5) = 5와 2*log_9 18 = log_3 18을 정리하여 세 수를 모두 밑이 3인 단일 로그로 통일하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 8,
    "sourceQid": "P087-Q08",
    "sourceLocation": "P087 #08",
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
    "content": "정의역이 ${x \\mid 2 \\le x \\le 5}$인 함수 $y = \\log_{\\frac{1}{4}}\\left(x^2 - 2x + 8\\right)$의 최댓값은?",
    "choices": [
      "$-\\dfrac{5}{2}$",
      "$-2$",
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{3}{2}$"
    ],
    "answer": "⑤",
    "solution": "진수 $f(x) = x^2 - 2x + 8 = (x - 1)^2 + 7$이라 하면, 밑이 $0 < \\dfrac{1}{4} < 1$이므로 함수 $y = \\log_{\\frac{1}{4}} f(x)$는 $f(x)$가 최소일 때 최댓값을 갖는다. $2 \\le x \\le 5$에서 $f(x) = (x - 1)^2 + 7$은 $x = 2$일 때 최솟값 $$f(2) = (2 - 1)^2 + 7 = 8$$ 을 가지므로 주어진 함수의 최댓값은 $$\\log_{\\frac{1}{4}} 8 = \\log_{2^{-2}} 2^3 = -\\dfrac{3}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 1/4이고 진수가 이차식인 로그함수의 최댓값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 [2, 5]에서 f(x)=(x-1)^2+7의 최솟값 f(2)=8을 구해 log_(1/4) 8 = -3/2를 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1보다 작은 로그함수에서 제한된 범위 내 진수 이차식의 최솟값으로부터 함수의 최댓값을 구하는 2단계 문항이다.",
    "primaryMethod": "밑이 1/4<1이므로 구간 [2, 5]에서 진수 f(x)=(x-1)^2+7의 최솟값 f(2)=8일 때 최댓값 log_(1/4) 8 = -3/2를 구한다.",
    "decisiveStep": "이차함수 f(x)=(x-1)^2+7의 대칭축 x=1이 정의역 [2, 5] 왼쪽에 있으므로 x=2에서 진수가 최솟값 8을 가짐을 확인하는 단계",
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
    "id": 9,
    "sourceQid": "P087-Q09",
    "sourceLocation": "P087 #09",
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
    "content": "함수 $y = \\log_3 x + \\log_3(6 - x)$의 최댓값은?",
    "choices": [
      "$2$",
      "$1$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "진수 조건에서 $x > 0$, $6 - x > 0$이므로 $$0 < x < 6$$ 이다. 주어진 함수를 정리하면 $$\\begin{aligned} y &= \\log_3{x(6 - x)} \\[4pt] &= \\log_3\\left(-x^2 + 6x\\right) = \\log_3\\left\\{-(x - 3)^2 + 9\\right\\} \\end{aligned}$$ 이다. 밑이 $3 > 1$이므로 진수 $f(x) = -(x - 3)^2 + 9$가 최대일 때 함수 $y$도 최댓값을 갖는다. $0 < x < 6$에서 $f(x)$는 $x = 3$일 때 최댓값 $9$를 가지므로 주어진 함수의 최댓값은 $$\\log_3 9 = 2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그의 합을 하나의 로그로 합쳐 진수 이차식의 최댓값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "0<x<6에서 진수 -(x-3)^2+9의 최댓값 9를 구해 log_3 9 = 2를 얻는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 덧셈 성질로 진수를 이차식으로 합치고 완전제곱식으로 최댓값을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "진수 조건 0<x<6에서 y=log_3{-(x-3)^2+9}로 합친 뒤 x=3에서 진수의 최댓값 9를 대입해 최댓값 log_3 9 = 2를 구한다.",
    "decisiveStep": "두 로그의 합을 log_3{x(6-x)}로 합쳐 진수를 위로 볼록한 이차식 -(x-3)^2+9로 변형하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOG_ARGUMENT_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 10,
    "sourceQid": "P087-Q10",
    "sourceLocation": "P087 #10",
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
    "content": "정의역이 ${x \\mid 1 \\le x \\le 64}$인 함수 $$y = (\\log_2 x)^2 - 2\\log_2 x^2 + 5$$ 의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M + m$의 값은?",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "④",
    "solution": "$x > 0$이므로 $\\log_2 x^2 = 2\\log_2 x$이다. $\\log_2 x = t$로 놓으면 $1 \\le x \\le 64$에서 $$\\log_2 1 \\le t \\le \\log_2 64 \\implies 0 \\le t \\le 6$$ 이다. 주어진 함수를 $t$에 대한 식으로 나타내면 $$\\begin{aligned} y &= t^2 - 4t + 5 \\\\ &= (t - 2)^2 + 1 \\end{aligned}$$ 이므로 $0 \\le t \\le 6$에서\n\n\n* $t = 2$일 때 최솟값 $m = 1$\n* $t = 6$일 때 최댓값 $M = (6 - 2)^2 + 1 = 17$ 을 갖는다. 따라서 $$M + m = 17 + 1 = 18$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "log_2 x=t 치환으로 이차함수의 최대·최소를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        7
      ],
      "yRange": [
        -1,
        19
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(x - 2)^2 + 1",
          "domain": [
            0,
            6
          ],
          "style": "solid",
          "label": "y=(t-2)^2+1"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 2,
          "style": "dashed",
          "label": "t=2"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 5,
          "style": "filled",
          "label": "(0, 5)"
        },
        {
          "x": 2,
          "y": 1,
          "style": "filled",
          "label": "(2, 1)"
        },
        {
          "x": 6,
          "y": 17,
          "style": "filled",
          "label": "(6, 17)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "log_2 x=t 치환 시 치환 변수의 범위를 구하고 이차함수의 꼭짓점과 경계에서 최솟값·최댓값을 구하는 3단계 문항이다.",
    "primaryMethod": "log_2 x=t(0<=t<=6)로 치환하여 y=(t-2)^2+1로 변형한 뒤 t=2에서 최솟값 m=1, t=6에서 최댓값 M=17을 구해 M+m=18을 얻는다.",
    "decisiveStep": "1<=x<=64에서 치환 변수 t=log_2 x의 변역을 0<=t<=6으로 설정하고 대칭축 t=2가 구간 내부에 있음을 확인하는 단계",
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
    "id": 11,
    "sourceQid": "P087-Q11",
    "sourceLocation": "P087 #11",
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
    "content": "$x > 0$, $y > 0$일 때, $\\log_4\\left(x + \\dfrac{2}{y}\\right) + \\log_4\\left(y + \\dfrac{18}{x}\\right)$의 최솟값은?",
    "choices": [
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "로그의 성질에 의하여 주어진 식을 정리하면 $$\\begin{aligned} \\log_4\\left(x + \\dfrac{2}{y}\\right) + \\log_4\\left(y + \\dfrac{18}{x}\\right) &= \\log_4\\left\\{\\left(x + \\dfrac{2}{y}\\right)\\left(y + \\dfrac{18}{x}\\right)\\right\\} \\[4pt] &= \\log_4\\left(xy + \\dfrac{36}{xy} + 20\\right) \\end{aligned}$$ 이다. 이때 $xy > 0$, $\\dfrac{36}{xy} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$xy + \\dfrac{36}{xy} + 20 \\ge 2\\sqrt{xy \\times \\dfrac{36}{xy}} + 20 = 12 + 20 = 32$$ (단, 등호는 $xy = \\dfrac{36}{xy}$, 즉 $xy = 6$일 때 성립한다.) 밑이 $4 > 1$이므로 $$\\log_4\\left(xy + \\dfrac{36}{xy} + 20\\right) \\ge \\log_4 32 = \\log_{2^2} 2^5 = \\dfrac{5}{2}$$ 따라서 구하는 최솟값은 **$\\dfrac{5}{2}$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그의 합을 합쳐 진수에 산술·기하평균을 적용하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 xy + 36/(xy) + 20 >= 32에서 log_4 32 = 5/2를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 덧셈을 진수의 곱으로 바꾸어 전개하고 산술평균과 기하평균의 관계로 최솟값을 구하는 3단계 문항이다.",
    "primaryMethod": "두 로그의 합을 log_4(xy+36/(xy)+20)으로 합치고 진수에 산술·기하평균을 적용해 최솟값 log_4(12+20) = log_4 32 = 5/2를 구한다.",
    "decisiveStep": "두 로그를 먼저 하나로 합친 뒤 진수를 전개하여 역수 합 xy + 36/(xy)에 산술·기하평균을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 12,
    "sourceQid": "P088-Q12",
    "sourceLocation": "P088 #12",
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
    "content": "방정식 $\\log_{\\frac{1}{5}}(x - 3)^2 = \\log_{\\frac{1}{5}}(2x - 3)$의 두 근의 차는?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "진수 조건에서 $(x - 3)^2 > 0$ ($x \\ne 3$), $2x - 3 > 0$ ($x > \\dfrac{3}{2}$)이므로 $$\\dfrac{3}{2} < x < 3 \\quad \\text{또는} \\quad x > 3 \\quad \\cdots\\cdots; \\text{㉠}$$ 이다. 양변의 밑이 $\\dfrac{1}{5}$로 같으므로 진수를 비교하면 $$\\begin{aligned} (x - 3)^2 &= 2x - 3 \\\\ x^2 - 8x + 12 &= 0 \\\\ (x - 2)(x - 6) &= 0 \\implies x = 2;\\text{ 또는 }; x = 6 \\end{aligned}$$ 두 값 모두 ㉠을 만족시키므로 두 근의 차는 $$6 - 2 = 4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양변의 밑이 같은 로그방정식의 두 근의 차를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(x-3)^2=2x-3에서 x=2, 6을 구해 차 4를 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그방정식의 진수 조건을 확인하고 양변의 진수를 같다고 놓아 이차방정식을 푸는 2단계 기본 문항이다.",
    "primaryMethod": "진수 조건(x>3/2, x!=3) 아래에서 진수를 비교한 이차방정식 (x-3)^2=2x-3((x-2)(x-6)=0)을 풀어 두 근 2, 6의 차 4를 구한다.",
    "decisiveStep": "진수 (x-3)^2 > 0 조건이 모든 실수가 아니라 x != 3임을 확인하고 이차방정식 x^2-8x+12=0의 두 근을 검산하는 단계",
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
    "id": 13,
    "sourceQid": "P088-Q13",
    "sourceLocation": "P088 #13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "content": "방정식 $(\\log_2 4x)^2 - \\log_2 64x^3 = 0$의 모든 근의 합은?",
    "choices": [
      "$\\dfrac{9}{4}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{11}{4}$",
      "$3$",
      "$\\dfrac{13}{4}$"
    ],
    "answer": "①",
    "solution": "진수 조건에서 $4x > 0$, $64x^3 > 0$이므로 $x > 0$이다. 로그의 성질에 의하여 주어진 방정식을 정리하면 $$\\begin{aligned} (2 + \\log_2 x)^2 - (6 + 3\\log_2 x) &= 0 \\\\ (\\log_2 x)^2 + \\log_2 x - 2 &= 0 \\end{aligned}$$ 이다. $\\log_2 x = t$로 놓으면 $$t^2 + t - 2 = (t + 2)(t - 1) = 0 \\implies t = -2;\\text{ 또는 }; t = 1$$ 즉, $\\log_2 x = -2$ 또는 $\\log_2 x = 1$이므로 $$x = \\dfrac{1}{4};\\text{ 또는 }; x = 2$$ 따라서 모든 근의 합은 $$\\dfrac{1}{4} + 2 = \\dfrac{9}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "log_2 x=t 치환으로 푸는 로그방정식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(2+t)^2-(6+3t)=t^2+t-2=0에서 t=-2, 1(x=1/4, 2)을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질로 진수를 분리하고 log_2 x=t로 치환하여 이차방정식을 푸는 2단계 기본 문항이다.",
    "primaryMethod": "log_2(4x)=2+log_2 x, log_2(64x^3)=6+3log_2 x로 분리하고 log_2 x=t로 치환하여 t^2+t-2=(t+2)(t-1)=0에서 x=1/4, 2의 합 9/4를 구한다.",
    "decisiveStep": "진수의 상수 배와 거듭제곱을 로그의 성질로 분리하여 (2+t)^2 - (6+3t) = 0으로 정리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOG_ARGUMENT_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_090",
    "rpmPrimaryRecordId": "H2-M1-RPM-090"
  },
  {
    "id": 14,
    "sourceQid": "P088-Q14",
    "sourceLocation": "P088 #14",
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
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "방정식 $x^{\\log_3 x} = 27x^2$의 모든 근의 곱은?",
    "choices": [
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{3}$",
      "$1$",
      "$3$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "진수 조건에서 $x > 0$이다. 주어진 방정식의 양변에 밑이 $3$인 로그를 취하면 $$\\begin{aligned} \\log_3 x^{\\log_3 x} &= \\log_3 \\left(27x^2\\right) \\\\ (\\log_3 x)^2 &= \\log_3 27 + \\log_3 x^2 = 3 + 2\\log_3 x \\\\ (\\log_3 x)^2 - 2\\log_3 x - 3 &= 0 \\end{aligned}$$ 이다. $\\log_3 x = t$로 놓으면 $$t^2 - 2t - 3 = (t + 1)(t - 3) = 0 \\implies t = -1;\\text{ 또는 }; t = 3$$ 즉, $\\log_3 x = -1$ 또는 $\\log_3 x = 3$이므로 $$x = \\dfrac{1}{3};\\text{ 또는 }; x = 27$$ 따라서 모든 근의 곱은 $$\\dfrac{1}{3} \\times 27 = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양변에 밑이 3인 로그를 취해 푸는 방정식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_3 x=t로 치환해 t^2-2t-3=0에서 x=1/3, 27의 곱 9를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수에 로그가 포함된 방정식의 양변에 로그를 취하고 치환 이차방정식으로 풀어 모든 근의 곱을 구하는 3단계 문항이다.",
    "primaryMethod": "양변에 밑이 3인 로그를 취하고 log_3 x=t로 치환해 얻은 t^2-2t-3=(t+1)(t-3)=0에서 두 근 x=1/3, 27의 곱 9를 구한다.",
    "decisiveStep": "지수에 log_3 x가 있으므로 양변에 밑이 3인 로그를 취해 (log_3 x)^2 = 3 + 2log_3 x로 바꾸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOG_ARGUMENT_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_090",
    "rpmPrimaryRecordId": "H2-M1-RPM-090"
  },
  {
    "id": 15,
    "sourceQid": "P088-Q15",
    "sourceLocation": "P088 #15",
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
    "content": "방정식 $\\log_2 x \\times \\log_2 5x = 4$의 서로 다른 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha\\beta$의 값은?",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "②",
    "solution": "$\\log_2 x \\times \\log_2 5x = 4$에서 $$\\log_2 x \\times (\\log_2 5 + \\log_2 x) = 4 \\implies (\\log_2 x)^2 + (\\log_2 5)\\log_2 x - 4 = 0$$ 이다. $\\log_2 x = t$로 놓으면 $$t^2 + (\\log_2 5)t - 4 = 0$$ 이고, 주어진 방정식의 두 근이 $\\alpha$, $\\beta$이므로 이 이차방정식의 두 근은 $\\log_2 \\alpha$, $\\log_2 \\beta$이다. 따라서 이차방정식의 근과 계수의 관계에 의하여 $$\\begin{aligned} \\log_2 \\alpha + \\log_2 \\beta &= -\\log_2 5 \\[4pt] \\log_2 (\\alpha\\beta) &= \\log_2 \\dfrac{1}{5} \\implies \\alpha\\beta = \\dfrac{1}{5} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환한 로그 이차방정식에서 근과 계수의 관계로 두 근의 곱을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_2 alpha + log_2 beta = -log_2 5에서 alpha*beta=1/5를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그방정식을 치환한 이차방정식에서 두 근의 합이 log_2(alpha*beta)가 됨을 이용해 두 근의 곱을 구하는 3단계 문항이다.",
    "primaryMethod": "log_2 x=t로 치환한 이차방정식 t^2+(log_2 5)t-4=0의 두 근 log_2 alpha, log_2 beta의 합 log_2(alpha*beta)=-log_2 5로부터 alpha*beta=1/5를 구한다.",
    "decisiveStep": "원래 로그방정식의 두 근의 곱 alpha*beta가 치환된 이차방정식에서는 두 근 log_2 alpha, log_2 beta의 합 log_2(alpha*beta)에 대응함을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOG_ARGUMENT_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_090",
    "rpmPrimaryRecordId": "H2-M1-RPM-090"
  },
  {
    "id": 16,
    "sourceQid": "P088-Q16",
    "sourceLocation": "P088 #16",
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
    "content": "부등식 $\\log_2(x - 2) + \\log_2(3x - 8) \\le 3$을 만족시키는 정수 $x$의 최솟값은?",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "진수 조건에서 $x - 2 > 0$, $3x - 8 > 0$이므로 $$x > \\dfrac{8}{3} \\quad \\cdots\\cdots; \\text{㉠}$$ 이다. 주어진 부등식을 정리하면 $$\\log_2\\left\\{(x - 2)(3x - 8)\\right\\} \\le \\log_2 8$$ 이고, 밑이 $2 > 1$이므로 $$\\begin{aligned} (x - 2)(3x - 8) &\\le 8 \\\\ 3x^2 - 14x + 8 &\\le 0 \\\\ (3x - 2)(x - 4) &\\le 0 \\implies \\dfrac{1}{3} \\le x \\le 4 \\quad \\cdots\\cdots; \\text{㉡} \\end{aligned}$$ ㉠, ㉡의 공통 범위는 $\\dfrac{8}{3} < x \\le 4$이므로 이를 만족시키는 정수 $x$의 최솟값은 **$3$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 이차부등식을 연립해 푸는 로그부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x>8/3과 2/3<=x<=4의 공통 범위 8/3<x<=4에서 최소 정수 3을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 덧셈을 진수의 곱으로 합쳐 이차부등식을 풀고 진수 조건과 교집합해 최소 정수를 찾는 2단계 문항이다.",
    "primaryMethod": "진수 조건 x>8/3과 진수 비교 이차부등식 (x-2)(3x-7)<=8(2/3<=x<=4)의 공통 범위 8/3<x<=4에서 정수 x의 최솟값 3을 구한다.",
    "decisiveStep": "이차부등식의 해 2/3<=x<=4에서 진수 조건 x>8/3을 교집합하여 왼쪽 끝을 8/3<x로 제한하는 단계",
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
    "id": 17,
    "sourceQid": "P088-Q17",
    "sourceLocation": "P088 #17",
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
    "content": "부등식 $\\log_4(\\log_3 x) \\le 0$을 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$2$",
      "$3$",
      "$5$",
      "$6$",
      "$9$"
    ],
    "answer": "③",
    "solution": "진수 조건에서 $x > 0$이고 $\\log_3 x > 0$이어야 하므로 $$\\log_3 x > \\log_3 1 \\implies x > 1 \\quad \\cdots\\cdots; \\text{㉠}$$ 이다. 또 $\\log_4(\\log_3 x) \\le 0 = \\log_4 1$에서 밑이 $4 > 1$이므로 $$\\log_3 x \\le 1 = \\log_3 3 \\implies x \\le 3 \\quad \\cdots\\cdots; \\text{㉡}$$ ㉠, ㉡의 공통 범위는 $1 < x \\le 3$이므로 이를 만족시키는 정수 $x$는 $2$, $3$이다. 따라서 모든 정수 $x$의 값의 합은 $$2 + 3 = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수에 로그가 있는 이중 로그부등식의 정수해를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "0 < log_3 x <= 1에서 1 < x <= 3의 정수 2, 3의 합 5를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수에 로그가 포함된 부등식에서 안쪽 로그 자체가 양수라는 진수 조건을 결합해 정수해를 구하는 3단계 문항이다.",
    "primaryMethod": "바깥 로그의 진수 조건 log_3 x > 0(x>1)과 부등식 log_3 x <= 1(x<=3)을 연립해 1<x<=3의 정수 2, 3의 합 5를 구한다.",
    "decisiveStep": "바깥 로그 log_4(log_3 x)의 진수인 log_3 x가 양수여야 한다는 조건(x>1)을 놓치지 않고 적용하는 단계",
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
    "id": 18,
    "sourceQid": "P089-Q18",
    "sourceLocation": "P089 #18",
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
    "content": "부등식 $(\\log_3 x)^2 - \\log_3 x^4 + 3 > 0$을 풀면?",
    "choices": [
      "$0 < x < 3$ 또는 $x > 9$",
      "$3 < x < 27$",
      "$x < 3$ 또는 $x > 27$",
      "$x < 9$ 또는 $x > 27$",
      "$0 < x < 3$ 또는 $x > 27$"
    ],
    "answer": "⑤",
    "solution": "진수 조건에서 $x > 0$이다. $x > 0$일 때 $\\log_3 x^4 = 4\\log_3 x$이므로 $\\log_3 x = t$로 놓으면 주어진 부등식은 $$\\begin{aligned} t^2 - 4t + 3 &> 0 \\\\ (t - 1)(t - 3) &> 0 \\implies t < 1;\\text{ 또는 }; t > 3 \\end{aligned}$$ 이다. $t = \\log_3 x$를 대입하면 $$\\log_3 x < \\log_3 3 \\quad \\text{또는} \\quad \\log_3 x > \\log_3 27$$ 밑이 $3 > 1$이고 진수 조건에서 $x > 0$이므로 $$0 < x < 3 \\quad \\text{또는} \\quad x > 27$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "log_3 x=t 치환으로 푸는 로그부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(t-1)(t-3)>0과 진수 조건 x>0에서 0<x<3 또는 x>27을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "log_3 x=t 치환으로 이차부등식을 풀고 진수 양수 조건(x>0)을 결합해 해를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "진수 조건 x>0 아래에서 log_3 x=t로 치환하여 (t-1)(t-3)>0(t<1 또는 t>3)을 풀고 0<x<3 또는 x>27을 구한다.",
    "decisiveStep": "log_3 x < 1을 풀 때 진수 조건 x>0을 결합하여 x<3이 아니라 0<x<3으로 해를 적는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOG_ARGUMENT_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "rpmPrimaryRecordId": "H2-M1-RPM-092"
  },
  {
    "id": 19,
    "sourceQid": "P089-Q19",
    "sourceLocation": "P089 #19",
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
    "content": "부등식 $x^{2\\log x} < \\dfrac{x^3}{10}$을 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "진수 조건에서 $x > 0$이다. 양변에 상용로그를 취하면 $$\\begin{aligned} \\log x^{2\\log x} &< \\log \\dfrac{x^3}{10} \\[4pt] 2(\\log x)^2 &< 3\\log x - 1 \\end{aligned}$$ 이다. $\\log x = t$로 놓으면 $$2t^2 - 3t + 1 < 0 \\implies (2t - 1)(t - 1) < 0 \\implies \\dfrac{1}{2} < t < 1$$ 즉, $\\log 10^{\\frac{1}{2}} < \\log x < \\log 10$이고 밑이 $10 > 1$이므로 $$\\sqrt{10} < x < 10$$ 이때 $3 = \\sqrt{9} < \\sqrt{10} < \\sqrt{16} = 4$이므로 조건을 만족시키는 정수 $x$는 $4$, $5$, $6$, $7$, $8$, $9$의 **$6$**개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양변에 상용로그를 취해 푸는 로그부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1/2 < log x < 1에서 sqrt(10) < x < 10의 정수 4~9(6개)를 세는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수에 상용로그가 있는 부등식의 양변에 상용로그를 취해 치환 풀이하고 무리수 경계 내 정수의 개수를 세는 3단계 문항이다.",
    "primaryMethod": "양변에 상용로그를 취하고 log x=t로 치환해 2t^2-3t+1=(2t-1)(t-1)<0(1/2<log x<1)을 풀어 sqrt(10)<x<10의 정수 4~9의 6개를 구한다.",
    "decisiveStep": "1/2 < log x < 1에서 10^(1/2) = sqrt(10)의 정수 부분이 3(3 < sqrt(10) < 4)임을 이용해 정수 x가 4부터 9까지임을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOG_ARGUMENT_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "rpmPrimaryRecordId": "H2-M1-RPM-092"
  },
  {
    "id": 20,
    "sourceQid": "P089-Q20",
    "sourceLocation": "P089 #20",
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
    "content": "함수 $y = f(x)$의 그래프와 직선 $y = g(x)$가 다음 조건을 만족한다. $f(x)=x(9-x)/4$, $g(x)=9(x-2)/8$이다. 이때 부등식 $$\\log_{\\frac{1}{3}} f(x) \\ge \\log_{\\frac{1}{3}} g(x)$$ 를 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$21$",
      "$24$"
    ],
    "answer": "④",
    "solution": "1. 진수 조건에서 $f(x) > 0$, $g(x) > 0$이어야 한다. 주어진 그래프에서\n* $f(x) > 0 \\implies 0 < x < 9$\n* $g(x) > 0 \\implies x > 2$ 이므로 진수 조건의 공통 범위는 $$2 < x < 9 \\quad \\cdots\\cdots; \\text{㉠}$$ 이다.\n2. $\\log_{\\frac{1}{3}} f(x) \\ge \\log_{\\frac{1}{3}} g(x)$에서 밑이 $0 < \\dfrac{1}{3} < 1$이므로 부등호의 방향이 반대로 바뀌어 $$f(x) \\le g(x)$$ 이다. 주어진 그래프에서 $f(x) \\le g(x)$인 $x$의 값의 범위는 $$x \\le -\\dfrac{3}{2} \\quad \\text{또는} \\quad x \\ge 6 \\quad \\cdots\\cdots; \\text{㉡}$$ 이다.\n\n\n㉠, ㉡의 공통 범위는 $6 \\le x < 9$이므로 이를 만족시키는 정수 $x$는 $6$, $7$, $8$이다. 따라서 모든 정수 $x$의 값의 합은 $$6 + 7 + 8 = 21$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        10
      ],
      "yRange": [
        -4,
        8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-0.25*x*(x - 9)",
          "domain": [
            -2,
            9.8
          ],
          "style": "solid",
          "label": "y=f(x)"
        },
        {
          "expr": "1.125*(x - 2)",
          "domain": [
            -2.2,
            9.5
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
            -2.25
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            6,
            0
          ],
          "to": [
            6,
            3
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": 0,
          "style": "hollow",
          "label": "-1"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "2"
        },
        {
          "x": 6,
          "y": 0,
          "style": "hollow",
          "label": "6"
        },
        {
          "x": 9,
          "y": 0,
          "style": "filled",
          "label": "9"
        },
        {
          "x": 6,
          "y": 3,
          "style": "filled",
          "label": ""
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 진수 조건 2<x<9와 f(x)<=g(x)(x>=6)의 공통 범위 6<=x<9를 바로 읽는 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 그래프에서 두 진수가 모두 양수인 구간과 두 함수의 대소 구간을 읽어 교집합하는 3단계 문항이다.",
    "primaryMethod": "그래프에서 진수 조건 f(x)>0, g(x)>0의 공통 범위 2<x<9와 밑 1/3<1에 의한 f(x)<=g(x)의 해(x<=-1 또는 x>=6)를 연립해 6<=x<9의 정수 6, 7, 8의 합 21을 구한다.",
    "decisiveStep": "f(x)<=g(x)의 해 x>=6뿐만 아니라 진수 양수 조건 f(x)>0(0<x<9), g(x)>0(x>2)을 함께 교집합하여 상한 x<9를 결정하는 단계",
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
    "id": 21,
    "sourceQid": "P089-Q21",
    "sourceLocation": "P089 #21",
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
    "content": "어느 회사의 공기청정기 필터를 $1$겹 통과할 때마다 미세먼지가 일정한 비율로 제거된다고 한다. 이 필터를 $4$겹 통과한 후 남은 미세먼지의 양이 통과 전 미세먼지의 양의 $\\dfrac{1}{8}$이라고 할 때, 남은 미세먼지의 양이 통과 전 미세먼지의 양의 $\\dfrac{1}{1000}$ 이하가 되도록 하려면 최소 몇 겹의 필터를 통과해야 하는가? (단, $\\log 2 = 0.3$으로 계산한다.)",
    "choices": [
      "$13$겹",
      "$14$겹",
      "$15$겹",
      "$16$겹",
      "$17$겹"
    ],
    "answer": "②",
    "solution": "통과 전 미세먼지의 양을 $A$, 필터를 $1$겹 통과한 후 남는 미세먼지의 양의 비율을 $r$이라 하면, $4$겹 통과한 후 남은 양이 $\\dfrac{1}{8}A$이므로 $$r^4 A = \\dfrac{1}{8}A \\implies r^4 = 2^{-3} \\implies r = 2^{-\\frac{3}{4}}$$ 이다. 필터를 $n$겹 통과한 후 남은 미세먼지의 양이 통과 전 양의 $\\dfrac{1}{1000}$ 이하가 되려면 $$\\left(2^{-\\frac{3}{4}}\\right)^n A \\le \\dfrac{1}{1000}A \\implies 2^{-\\frac{3}{4}n} \\le 10^{-3}$$ 양변에 상용로그를 취하면 $$\\begin{aligned} -\\dfrac{3}{4}n\\log 2 &\\le -3 \\[4pt] \\dfrac{3}{4}n \\times 0.3 &\\ge 3 \\implies n \\ge \\dfrac{4}{0.3} = \\dfrac{40}{3} = 13.33\\cdots \\end{aligned}$$ 따라서 최소 $14$겹의 필터를 통과해야 한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그를 이용해 필터 최소 겹수를 구하는 실생활 활용 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2^(-3n/4)<=10^(-3)에 상용로그를 취해 n>=40/3을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일정 비율 감소 조건으로 공비를 거듭제곱으로 나타내고 상용로그를 취해 최소 자연수 횟수를 구하는 3단계 활용 문항이다.",
    "primaryMethod": "r^4=1/8=2^(-3)에서 r=2^(-3/4)을 구하고 2^(-3n/4)<=10^(-3)의 양변에 상용로그를 취해 -(3/4)n*0.3<=-3에서 n>=40/3=13.33...을 얻어 최소 14겹을 구한다.",
    "decisiveStep": "2^(-3n/4) <= 10^(-3)의 양변에 상용로그를 취하고 log 2 = 0.3을 대입해 일차부등식 n >= 40/3으로 변환하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 22,
    "sourceQid": "P089-Q22",
    "sourceLocation": "P089 #22",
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
    "content": "직선 $y = -x + 18$이 두 곡선 $y = a^x$, $y = \\log_a x$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 14\\sqrt{2}$일 때, 상수 $a$의 값은? (단, $a > 1$)",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$"
    ],
    "answer": "③",
    "solution": "두 함수 $y = a^x$, $y = \\log_a x$는 서로 역함수 관계이므로 두 그래프는 직선 $y = x$에 대하여 대칭이다. 또 직선 $y = -x + 18$은 직선 $y = x$에 수직이므로 두 교점 $\\mathrm{A}$, $\\mathrm{B}$도 직선 $y = x$에 대하여 대칭이다. 점 $\\mathrm{A}$가 직선 $y = -x + 18$ 위의 점이므로 $\\mathrm{A}(t, 18 - t)$ ($t < 9$)라 하면 $\\mathrm{B}(18 - t, t)$이고, $\\overline{\\mathrm{AB}} = 14\\sqrt{2}$에서 $$\\begin{aligned} \\overline{\\mathrm{AB}} &= \\sqrt{\\left\\{(18 - t) - t\\right\\}^2 + \\left\\{t - (18 - t)\\right\\}^2} \\[4pt] &= \\sqrt{2}(18 - 2t) = 14\\sqrt{2} \\implies 18 - 2t = 14 \\implies t = 2 \\end{aligned}$$ 따라서 $\\mathrm{A}(2, 16)$이고, 점 $\\mathrm{A}$가 곡선 $y = a^x$ 위의 점이므로 $$a^2 = 16 \\implies a = 4 \\quad (\\because a > 1)$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        19
      ],
      "yRange": [
        -1,
        19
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
            -0.8,
            2.15
          ],
          "style": "solid",
          "label": "y=a^x"
        },
        {
          "expr": "log(x)/log(4)",
          "domain": [
            0.2,
            18
          ],
          "style": "solid",
          "label": "y=log_a x"
        },
        {
          "expr": "-x + 18",
          "domain": [
            0,
            18
          ],
          "style": "solid",
          "label": "y=-x+18"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 16,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 16,
          "y": 2,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=x 대칭성으로 A(t, 18-t), B(18-t, t)로 두고 거리 sqrt(2)*(18-2t)=14*sqrt(2)에서 t=2, A(2, 16), a=4를 구하는 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수와 로그함수의 직선 y=x 대칭성과 기울기 -1인 직선과의 교점 거리로 좌표를 확정해 밑을 구하는 3단계 문항이다.",
    "primaryMethod": "역함수 대칭성으로 A(t, 18-t), B(18-t, t)(t<9)로 두고 거리 sqrt(2)*(18-2t)=14*sqrt(2)에서 t=2를 구해 점 A(2, 16)을 y=a^x에 대입하여 a=4를 얻는다.",
    "decisiveStep": "두 곡선 y=a^x, y=log_a x와 직선 y=-x+18이 모두 직선 y=x에 대칭이므로 두 교점 A, B의 좌표를 (t, 18-t), (18-t, t)로 설정하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  }
];
