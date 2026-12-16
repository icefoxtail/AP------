window.examTitle = "백발백중_대수_로그함수_P090-093_유사";
window.examDisplayTitle = "백발백중_대수_로그함수_P090-093_유사";
window.examMeta = {
  "stem": "백발백중_대수_로그함수_P090-093_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P090-093",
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
    "sourceQid": "P090-Q01",
    "sourceLocation": "P090 #01",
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
    "content": "함수 $f(x) = a\\log_2(3x - 1) + b\\log_3(12 - 3x)$에 대하여 $f(1) = 7$, $f(3) = 11$일 때, $a + b$의 값은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$2$",
      "$3$",
      "$5$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$f(1) = 7$에서 $$\\begin{aligned} f(1) &= a\\log_2(3 \\times 1 - 1) + b\\log_3(12 - 3 \\times 1) \\\\ &= a\\log_2 2 + b\\log_3 9 = a + 2b = 7 \\quad \\cdots\\cdots;\\text{㉠} \\end{aligned}$$ $f(3) = 11$에서 $$\\begin{aligned} f(3) &= a\\log_2(3 \\times 3 - 1) + b\\log_3(12 - 3 \\times 3) \\\\ &= a\\log_2 8 + b\\log_3 3 = 3a + b = 11 \\quad \\cdots\\cdots;\\text{㉡} \\end{aligned}$$ ㉠, ㉡을 연립하여 풀면 $$3a + (7 - 2a) = 11 + b - 2a \\implies 5a = 15 \\implies a = 3, \\quad b = 2$$ 따라서 $$a + b = 3 + 2 = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 두 함숫값 조건으로 미정계수 a, b를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(1)=a+2b=7, f(3)=3a+b=11을 연립해 a=3, b=2를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 두 함숫값 조건을 대입해 미정계수 a, b의 연립일차방정식을 푸는 2단계 기본 문항이다.",
    "primaryMethod": "f(1)=a*log_2 2+b*log_3 9=a+2b=7과 f(3)=a*log_2 8+b*log_3 3=3a+b=11을 연립해 a=3, b=2, a+b=5를 구한다.",
    "decisiveStep": "x=1, x=3을 대입해 로그 값을 정리함으로써 a, b에 대한 일차연립방정식 a+2b=7, 3a+b=11을 세우는 단계",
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
    "sourceQid": "P090-Q02",
    "sourceLocation": "P090 #02",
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
    "content": "다음 중 함수 $y = \\log_{\\frac{1}{3}} x$에 대한 설명으로 옳은 것은?",
    "choices": [
      "함수 $y = \\left(\\dfrac{1}{3}\\right)^x$의 역함수이다.",
      "치역은 ${y \\mid y > 0}$이다.",
      "그래프는 점 $(3, 1)$을 지난다.",
      "그래프는 함수 $y = \\log_3(-x)$의 그래프와 $y$축에 대하여 대칭이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "①",
    "solution": "함수 $y = \\log_{\\frac{1}{3}} x$에 대하여 각 선지를 확인하면:\n\n\n* $y = \\left(\\dfrac{1}{3}\\right)^x$에서 $x = \\log_{\\frac{1}{3}} y$이고, $x$와 $y$를 서로 바꾸면 $y = \\log_{\\frac{1}{3}} x$이므로 함수 $y = \\left(\\dfrac{1}{3}\\right)^x$의 역함수이다. (참)\n* 정의역은 ${x \\mid x > 0}$이고, 치역은 실수 전체의 집합이다. (거짓)\n* $x = 3$일 때 $y = \\log_{\\frac{1}{3}} 3 = \\log_{3^{-1}} 3 = -1$이므로 그래프는 점 $(3, -1)$을 지난다. (거짓)\n* $y = \\log_3(-x) = \\log_{\\left(\\frac{1}{3}\\right)^{-1}}(-x) = -\\log_{\\frac{1}{3}}(-x)$에서 $-y = \\log_{\\frac{1}{3}}(-x)$이므로 함수 $y = \\log_3(-x)$의 그래프와 원점에 대하여 대칭이다. (거짓)\n* 밑이 $\\dfrac{1}{3} < 1$이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 y=log_(1/3) x의 성질을 판별하는 선지 선택형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 관계, 정의역과 치역, 지나는 점, 대칭성, 단조감소 성질을 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1/3인 로그함수의 기본 성질과 역함수 관계를 판별하는 1단계 기본 문항이다.",
    "primaryMethod": "함수 y=log_(1/3) x가 지수함수 y=(1/3)^x의 역함수임을 확인하고 치역(실수 전체), 지나는 점 (3, -1), 원점 대칭, 감소 성질을 판별한다.",
    "decisiveStep": "y=(1/3)^x에서 로그의 정의로 x=log_(1/3) y를 얻고 x와 y를 바꾸어 역함수가 y=log_(1/3) x임을 확인하는 단계",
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
    "sourceQid": "P090-Q03",
    "sourceLocation": "P090 #03",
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
    "content": "다음 중 함수 $y = \\log_2 x$의 그래프를 평행이동하거나 대칭이동하여 겹칠 수 있는 그래프의 식이 아닌 것은?",
    "choices": [
      "$y = \\log_2 8x$",
      "$y = \\log_2 \\dfrac{1}{x - 3}$",
      "$y = \\log_2(5 - x)$",
      "$y = \\log_4 x$",
      "$y = 2\\log_2 \\sqrt{x - 4}$"
    ],
    "answer": "④",
    "solution": "각 함수를 밑이 $2$인 로그로 정리하면:\n\n\n* $y = \\log_2 8x = \\log_2 8 + \\log_2 x = \\log_2 x + 3$이므로 함수 $y = \\log_2 x$의 그래프를 $y$축의 방향으로 $3$만큼 평행이동한 것이다.\n* $y = \\log_4 x = \\log_{2^2} x = \\dfrac{1}{2}\\log_2 x$이므로 로그 앞의 계수의 절댓값이 $1$이 아니어서 함수 $y = \\log_2 x$의 그래프를 평행이동하거나 대칭이동하여 겹칠 수 없다.\n* $y = \\log_2 \\dfrac{1}{x - 3} = \\log_2(x - 3)^{-1} = -\\log_2(x - 3)$이므로 함수 $y = \\log_2 x$의 그래프를 $x$축에 대하여 대칭이동한 후 $x$축의 방향으로 $3$만큼 평행이동한 것이다.\n* $y = \\log_2(5 - x) = \\log_2{-(x - 5)}$이므로 함수 $y = \\log_2 x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $5$만큼 평행이동한 것이다.\n* $y = 2\\log_2 \\sqrt{x - 4} = \\log_2\\left(\\sqrt{x - 4}\\right)^2 = \\log_2(x - 4)$ ($x > 4$)이므로 함수 $y = \\log_2 x$의 그래프를 $x$축의 방향으로 $4$만큼 평행이동한 것이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 평행이동·대칭이동으로 겹칠 수 있는 식을 판별하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 로그식을 밑 2로 변환하여 계수가 ±1인지 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질로 각 식을 변형하여 평행이동 및 대칭이동 가능 여부를 판별하는 2단계 기본 문항이다.",
    "primaryMethod": "각 선지를 밑이 2인 로그로 변환해 y=log_4 x = (1/2)log_2 x만 계수가 ±1이 아니므로 평행·대칭이동으로 겹칠 수 없음을 판별한다.",
    "decisiveStep": "밑의 변환 공식으로 log_4 x = (1/2)log_2 x로 정리하여 평행·대칭이동 불변량인 밑(또는 계수 ±1)이 다름을 확인하는 단계",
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
    "sourceQid": "P090-Q04",
    "sourceLocation": "P090 #04",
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
    "content": "함수 $y = \\log_3(3 - x)$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 그래프가 점 $(-2, 5)$를 지나고, 점근선이 직선 $x = 7$일 때, $ab$의 값은?",
    "choices": [
      "$6$",
      "$12$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "함수 $y = \\log_3(3 - x)$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 그래프의 식은 $$y = \\log_3{3 - (x - a)} + b = \\log_3(-x + a + 3) + b$$ 이다. 이 그래프의 점근선의 방정식은 $-x + a + 3 = 0$에서 $$x = a + 3$$ 이고, 점근선이 직선 $x = 7$이므로 $$a + 3 = 7 \\implies a = 4$$ 이다. 따라서 $y = \\log_3(-x + 7) + b$의 그래프가 점 $(-2, 5)$를 지나므로 $$\\begin{aligned} 5 &= \\log_3{-(-2) + 7} + b \\\\ 5 &= \\log_3 9 + b = 2 + b \\implies b = 3 \\end{aligned}$$ 그러므로 $$ab = 4 \\times 3 = 12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 로그함수의 점근선과 지나는 점 조건으로 a, b를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선 x=a+3=7에서 a=4를 얻고 점 (-2, 5)를 대입해 b=3을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 평행이동 식에서 점근선과 지나는 점 조건을 이용해 미정계수를 구하는 2단계 문항이다.",
    "primaryMethod": "평행이동 식 y=log_3(-x+a+3)+b의 점근선 x=a+3=7에서 a=4를 구하고 점 (-2, 5)를 대입해 b=3, ab=12를 얻는다.",
    "decisiveStep": "3-(x-a)=0으로부터 평행이동된 로그함수의 점근선 x=a+3을 구해 x=7과 비교하는 단계",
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
    "sourceQid": "P090-Q05",
    "sourceLocation": "P090 #05",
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
    "content": "두 곡선 $y = \\log_2 x$, $y = \\log_8 x$가 직선 $x = a$와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 직선 $x = b$와 만나는 점을 각각 $\\mathrm{C}$, $\\mathrm{D}$라 하자. $\\overline{\\mathrm{CD}} = \\dfrac{4}{3}\\overline{\\mathrm{AB}}$일 때, $a$, $b$ 사이의 관계식은? (단, $1 < a < b$)",
    "choices": [
      "$b = \\sqrt[4]{a^3}$",
      "$b = \\dfrac{4}{3}a$",
      "$b = \\sqrt{a^3}$",
      "$b = a^2$",
      "$b = \\sqrt[3]{a^4}$"
    ],
    "answer": "⑤",
    "solution": "네 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$의 좌표는 $$\\mathrm{A}(a, \\log_2 a), \\quad \\mathrm{B}(a, \\log_8 a), \\quad \\mathrm{C}(b, \\log_2 b), \\quad \\mathrm{D}(b, \\log_8 b)$$ 이다. $1 < a < b$이므로 $$\\begin{aligned} \\overline{\\mathrm{AB}} &= \\log_2 a - \\log_8 a = \\log_2 a - \\dfrac{1}{3}\\log_2 a = \\dfrac{2}{3}\\log_2 a \\[4pt] \\overline{\\mathrm{CD}} &= \\log_2 b - \\log_8 b = \\log_2 b - \\dfrac{1}{3}\\log_2 b = \\dfrac{2}{3}\\log_2 b \\end{aligned}$$ 이다. $\\overline{\\mathrm{CD}} = \\dfrac{4}{3}\\overline{\\mathrm{AB}}$이므로 $$\\begin{aligned} \\dfrac{2}{3}\\log_2 b &= \\dfrac{4}{3} \\times \\dfrac{2}{3}\\log_2 a \\[4pt] 3\\log_2 b &= 4\\log_2 a \\implies \\log_2 b^3 = \\log_2 a^4 \\\\ b^3 &= a^4 \\end{aligned}$$ 이때 $b > 1$이므로 $$b = \\sqrt[3]{a^4}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.5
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
          "expr": "ln(x)/ln(2)",
          "domain": [
            0.45,
            9
          ],
          "style": "solid",
          "label": "y=log_2 x"
        },
        {
          "expr": "ln(x)/ln(8)",
          "domain": [
            0.45,
            9
          ],
          "style": "solid",
          "label": "y=log_8 x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 4,
          "style": "solid",
          "label": "x=a"
        },
        {
          "type": "vertical",
          "x": 6.35,
          "style": "solid",
          "label": "x=b"
        }
      ],
      "points": [
        {
          "x": 4,
          "y": 2,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 4,
          "y": 0.667,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 6.35,
          "y": 2.667,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 6.35,
          "y": 0.889,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 네 점 A, B, C, D의 y좌표 차를 밑 2인 로그로 정리하는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 로그함수 그래프와 세로선의 교점 사이의 거리를 밑 변환으로 정리해 관계식을 구하는 2단계 문항이다.",
    "primaryMethod": "AB=(2/3)log_2 a, CD=(2/3)log_2 b로 나타내고 CD=(4/3)AB에서 3*log_2 b = 4*log_2 a, 즉 b = a^(4/3)을 도출한다.",
    "decisiveStep": "log_8 x = (1/3)log_2 x를 이용해 두 세로 선분의 길이를 각각 (2/3)log_2 a, (2/3)log_2 b로 통일하는 단계",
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
    "sourceQid": "P091-Q06",
    "sourceLocation": "P091 #06",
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
    "content": "함수 $y = f(x)$의 그래프는 함수 $y = \\log_3 x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 것이다. $f^{-1}(x) = 3^{x-6} + 2$일 때, $b - a$의 값은?",
    "choices": [
      "$-4$",
      "$-2$",
      "$4$",
      "$2$",
      "$6$"
    ],
    "answer": "③",
    "solution": "함수 $y = f^{-1}(x) = 3^{x-6} + 2$의 역함수가 $y = f(x)$이므로 $$y - 2 = 3^{x-6} \\implies x - 6 = \\log_3(y - 2) \\implies x = \\log_3(y - 2) + 6$$ 이다. $x$와 $y$를 서로 바꾸면 $$f(x) = \\log_3(x - 2) + 6$$ 이다. 따라서 함수 $y = f(x)$의 그래프는 함수 $y = \\log_3 x$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $6$만큼 평행이동한 것이므로 $$a = 2, \\quad b = 6$$ 그러므로 $$b - a = 6 - 2 = 4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 로그함수의 역함수 식으로부터 평행이동량 a, b를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=3^(x-6)+2의 역함수 y=log_3(x-2)+6을 구해 a=2, b=6을 얻는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수로 주어진 역함수로부터 원래 로그함수의 평행이동량을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "역함수 f^-1(x)=3^(x-6)+2에서 x와 y를 바꾸어 f(x)=log_3(x-2)+6을 구하고 평행이동량 a=2, b=6에서 b-a=4를 계산한다.",
    "decisiveStep": "y=3^(x-6)+2를 x에 대하여 풀어 역함수 f(x)=log_3(x-2)+6을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 7,
    "sourceQid": "P091-Q07",
    "sourceLocation": "P091 #07",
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
    "content": "$0 < a < 1 < b$일 때, 세 수 $A = 2$, $B = \\log_a b^2$, $C = \\log_a \\dfrac{a^2}{b}$의 대소 관계는?",
    "choices": [
      "$A < B < C$",
      "$B < C < A$",
      "$C < A < B$",
      "$B < A < C$",
      "$C < B < A$"
    ],
    "answer": "④",
    "solution": "밑이 $0 < a < 1$이고 $1 < b$이므로 $$\\log_a b < \\log_a 1 = 0$$ 이다. 따라서 $$B = \\log_a b^2 = 2\\log_a b < 0$$ 이다. 또한 로그의 성질에 의하여 $$C = \\log_a \\dfrac{a^2}{b} = \\log_a a^2 - \\log_a b = 2 - \\log_a b$$ 이고, $\\log_a b < 0$에서 $-\\log_a b > 0$이므로 $$C = 2 - \\log_a b > 2 = A$$ 이다. 그러므로 $$B < 0 < 2 = A < C \\implies B < A < C$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "0<a<1<b 조건에서 로그의 부호와 성질로 세 수의 대소를 비교하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_a b < 0으로부터 B=2log_a b < 0, C=2-log_a b > 2=A를 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 0과 1 사이인 로그함수의 감소 성질과 로그의 연산으로 세 수의 대소를 비교하는 2단계 문항이다.",
    "primaryMethod": "0<a<1<b에서 log_a b < 0임을 이용해 B=2*log_a b < 0과 C=2-log_a b > 2=A를 얻어 B < A < C를 판별한다.",
    "decisiveStep": "밑이 0<a<1이고 진수가 b>1일 때 log_a b < 0임을 이용해 B<0과 C=2-log_a b>2를 동시에 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 8,
    "sourceQid": "P091-Q08",
    "sourceLocation": "P091 #08",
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
    "content": "함수 $y = \\log_a\\left(x^2 - 4x + 12\\right) + 1$의 최솟값이 $4$일 때, 상수 $a$의 값은? (단, $a > 0$, $a \\ne 1$)",
    "choices": [
      "$2$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\sqrt{2}$",
      "$2\\sqrt{2}$",
      "$4$"
    ],
    "answer": "①",
    "solution": "진수를 $f(x) = x^2 - 4x + 12$라 하면 $$f(x) = (x - 2)^2 + 8 \\ge 8$$ 이므로 $f(x)$는 $x = 2$에서 최솟값 $8$을 갖고, 최댓값은 갖지 않는다.\n\n\n1. $0 < a < 1$일 때: 함수 $y = \\log_a f(x) + 1$은 $f(x)$가 최대일 때 최솟값을 갖는데, $f(x)$의 최댓값이 존재하지 않으므로 주어진 함수의 최솟값도 존재하지 않는다.\n2. $a > 1$일 때: 함수 $y = \\log_a f(x) + 1$은 $f(x)$가 최소일 때 최솟값을 갖는다. 따라서 $f(x) = 8$일 때 최솟값 $4$를 가지므로 $$\\log_a 8 + 1 = 4 \\implies \\log_a 8 = 3 \\implies a^3 = 8$$ $a > 1$이므로 $a = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수가 이차식인 로그함수의 최솟값 조건으로 밑 a를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 (x-2)^2+8의 최솟값 8과 최솟값 존재 조건(a>1)으로부터 log_a 8+1=4를 푸는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식 진수의 최솟값과 로그함수의 최솟값 존재 조건으로부터 밑 a>1을 확정해 값을 구하는 2단계 문항이다.",
    "primaryMethod": "진수 f(x)=(x-2)^2+8이 최솟값 8만 가지므로 최솟값 존재 조건에서 a>1임을 확정하고 log_a 8+1=4를 풀어 a=2를 구한다.",
    "decisiveStep": "아래로 볼록한 이차 진수가 최솟값 8만 가지므로 로그함수가 최솟값을 가지려면 밑이 a>1이어야 함을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 9,
    "sourceQid": "P091-Q09",
    "sourceLocation": "P091 #09",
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
    "content": "함수 $y = \\log_a(5 - x) + \\log_a(x + 1)$의 최솟값이 $-2$일 때, 상수 $a$의 값은? (단, $a > 0$, $a \\ne 1$)",
    "choices": [
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{6}$",
      "$3$",
      "$9$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "⑤",
    "solution": "진수의 조건에서 $5 - x > 0$, $x + 1 > 0$이므로 $$-1 < x < 5$$ 이다. 주어진 함수를 정리하면 $$\\begin{aligned} y &= \\log_a{(5 - x)(x + 1)} = \\log_a\\left(-x^2 + 4x + 5\\right) \\\\ &= \\log_a\\left\\{-(x - 2)^2 + 9\\right\\} \\end{aligned}$$ 이다. $-1 < x < 5$에서 진수 $f(x) = -(x - 2)^2 + 9$는 $x = 2$일 때 최댓값 $9$를 갖고, 최솟값은 갖지 않는다.\n\n\n1. $a > 1$일 때: $f(x)$의 최솟값이 존재하지 않으므로 함수 $y = \\log_a f(x)$의 최솟값도 존재하지 않는다.\n2. $0 < a < 1$일 때: 함수 $y = \\log_a f(x)$는 $f(x)$가 최대일 때 최솟값을 갖는다. 따라서 $f(x) = 9$일 때 최솟값 $-2$를 가지므로 $$\\log_a 9 = -2 \\implies a^{-2} = 9$$ $0 < a < 1$이므로 $a = \\dfrac{1}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그의 합으로 주어진 함수의 최솟값 조건으로 밑 a를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 -(x-2)^2+9의 최댓값 9와 최솟값 존재 조건(0<a<1)으로부터 log_a 9=-2를 푸는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건 확인, 로그의 합을 이차 진수로 변형, 최솟값 존재를 위한 밑의 범위(0<a<1) 판정을 결합하는 3단계 문항이다.",
    "primaryMethod": "진수 조건 -1<x<5에서 진수 곱 -(x-2)^2+9가 최댓값 9만 가지므로 0<a<1임을 확정하고 log_a 9=-2에서 a=1/3을 구한다.",
    "decisiveStep": "위로 볼록한 이차 진수가 열린 구간 (-1, 5)에서 최댓값 9만 가지므로 최솟값을 가지려면 0<a<1이어야 함을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 10,
    "sourceQid": "P091-Q10",
    "sourceLocation": "P091 #10",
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
    "content": "정의역이 $\\left\\{x ;\\middle|; \\dfrac{1}{3} \\le x \\le 27\\right\\}$인 함수 $y = \\log_3 x \\times \\log_3 \\dfrac{81}{x}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은?",
    "choices": [
      "$-24$",
      "$-20$",
      "$-16$",
      "$-12$",
      "$-8$"
    ],
    "answer": "②",
    "solution": "주어진 함수를 정리하면 $$y = \\log_3 x \\times (\\log_3 81 - \\log_3 x) = \\log_3 x \\times (4 - \\log_3 x)$$ 이다. $\\log_3 x = t$로 놓으면 $\\dfrac{1}{3} \\le x \\le 27$에서 $$\\log_3 \\dfrac{1}{3} \\le \\log_3 x \\le \\log_3 27 \\implies -1 \\le t \\le 3$$ 이고, $$y = t(4 - t) = -t^2 + 4t = -(t - 2)^2 + 4$$ 이다. $-1 \\le t \\le 3$에서 함수 $y = -(t - 2)^2 + 4$는\n\n\n* $t = 2$ (즉, $x = 9$)일 때 최댓값 $M = 4$\n* $t = -1$ (즉, $x = \\dfrac{1}{3}$)일 때 최솟값 $m = -(-1 - 2)^2 + 4 = -5$\n\n\n를 갖는다. 따라서 $$Mm = 4 \\times (-5) = -20$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 치환을 통해 닫힌구간에서 최대·최소를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2,
        4.2
      ],
      "yRange": [
        -6.5,
        5.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-(x - 2)^2 + 4",
          "domain": [
            -1,
            3
          ],
          "style": "solid",
          "label": "y=-(t-2)^2+4"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 2,
          "style": "dotted",
          "label": "t=2"
        },
        {
          "type": "horizontal",
          "y": 4,
          "style": "dotted",
          "label": "M=4"
        },
        {
          "type": "horizontal",
          "y": -5,
          "style": "dotted",
          "label": "m=-5"
        }
      ],
      "points": [
        {
          "x": -1,
          "y": -5,
          "style": "filled",
          "label": "(-1, -5)"
        },
        {
          "x": 2,
          "y": 4,
          "style": "filled",
          "label": "(2, 4)"
        },
        {
          "x": 3,
          "y": 3,
          "style": "filled",
          "label": "(3, 3)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질로 식을 정리하고 log_3 x=t로 치환해 제한된 범위에서 이차함수의 최대·최소를 구하는 2단계 문항이다.",
    "primaryMethod": "log_3 x=t(-1<=t<=3)로 치환해 y=t(4-t)=-(t-2)^2+4로 나타내고 t=2에서 M=4, t=-1에서 m=-5를 구해 Mm=-20을 얻는다.",
    "decisiveStep": "log_3(81/x)=4-log_3 x로 분리한 뒤 log_3 x=t(-1<=t<=3)로 치환하여 위로 볼록한 이차함수로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 11,
    "sourceQid": "P091-Q11",
    "sourceLocation": "P091 #11",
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
    "content": "$x > 0$, $y > 0$이고 $x + 2y = 16$일 때, $\\log_2 x + \\log_2 y$의 최댓값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x > 0$, $y > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$x + 2y \\ge 2\\sqrt{x \\times 2y} = 2\\sqrt{2xy}$$ 이다. (단, 등호는 $x = 2y$, 즉 $x = 8$, $y = 4$일 때 성립한다.) $x + 2y = 16$이므로 $$16 \\ge 2\\sqrt{2xy} \\implies \\sqrt{2xy} \\le 8 \\implies 2xy \\le 64 \\implies xy \\le 32$$ 이다. 따라서 밑이 $2 > 1$이므로 $$\\log_2 x + \\log_2 y = \\log_2 xy \\le \\log_2 32 = 5$$ 이므로 구하는 최댓값은 **$5$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "산술평균과 기하평균의 관계로 로그 합의 최댓값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x+2y=16>=2sqrt(2xy)에서 xy<=32를 얻어 log_2 xy<=5를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산술·기하평균의 관계로 xy의 최댓값을 구한 뒤 로그의 합을 곱의 로그로 바꾸어 최댓값을 구하는 2단계 문항이다.",
    "primaryMethod": "x>0, y>0에서 x+2y=16>=2*sqrt(2xy)로 xy<=32를 구하고 log_2 x + log_2 y = log_2 xy <= log_2 32 = 5를 얻는다.",
    "decisiveStep": "산술평균과 기하평균의 관계로 xy의 최댓값 32를 도출하여 밑이 2>1인 로그 진수에 대입하는 단계",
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
    "sourceQid": "P092-Q12",
    "sourceLocation": "P092 #12",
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
    "content": "방정식 $\\log_3(x + 4) + \\log_3(x - 1) = \\log_3(13x - 20)$의 두 근의 차는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "진수의 조건에서 $$x + 4 > 0, \\quad x - 1 > 0, \\quad 13x - 20 > 0 \\implies x > \\dfrac{20}{13} \\quad \\cdots\\cdots;\\text{㉠}$$ 이다. 주어진 방정식에서 $$\\log_3{(x + 4)(x - 1)} = \\log_3(13x - 20)$$ 이므로 $$\\begin{aligned} (x + 4)(x - 1) &= 13x - 20 \\\\ x^2 + 3x - 4 &= 13x - 20 \\\\ x^2 - 10x + 16 &= 0 \\\\ (x - 2)(x - 8) &= 0 \\end{aligned}$$ 에서 $x = 2$ 또는 $x = 8$이고, 두 값 모두 ㉠을 만족시킨다. 따라서 구하는 두 근의 차는 $$8 - 2 = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 같은 로그방정식의 두 근의 차를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 x>20/13 확인 후 (x+4)(x-1)=13x-20을 풀어 x=2, 8을 얻는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건을 확인하고 밑이 같은 로그방정식을 이차방정식으로 바꾸어 푸는 2단계 기본 문항이다.",
    "primaryMethod": "진수 조건 x>20/13을 확인하고 (x+4)(x-1)=13x-20에서 x^2-10x+16=0을 풀어 두 근 x=2, 8의 차 6을 구한다.",
    "decisiveStep": "좌변 로그의 합을 log_3((x+4)(x-1))로 합쳐 우변 진수 13x-20과 같다고 놓아 이차방정식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_089",
    "rpmPrimaryRecordId": "H2-M1-RPM-089"
  },
  {
    "id": 13,
    "sourceQid": "P092-Q13",
    "sourceLocation": "P092 #13",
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
    "content": "방정식 $(\\log_2 2x)^2 - 5\\log_2 x + 3\\log_x 2 = 2$의 모든 근의 합은?",
    "choices": [
      "$\\dfrac{15}{2}$",
      "$\\dfrac{17}{2}$",
      "$\\dfrac{19}{2}$",
      "$\\dfrac{23}{2}$",
      "$\\dfrac{21}{2}$"
    ],
    "answer": "⑤",
    "solution": "밑과 진수의 조건에서 $x > 0$, $x \\ne 1$이다. $\\log_2 2x = 1 + \\log_2 x$, $\\log_x 2 = \\dfrac{1}{\\log_2 x}$이므로 주어진 방정식은 $$(1 + \\log_2 x)^2 - 5\\log_2 x + \\dfrac{3}{\\log_2 x} = 2$$ 이다. $\\log_2 x = t$ ($t \\ne 0$)로 놓으면 $$\\begin{aligned} (1 + t)^2 - 5t + \\dfrac{3}{t} &= 2 \\\\ t^2 - 3t - 1 + \\dfrac{3}{t} &= 0 \\\\ t^3 - 3t^2 - t + 3 &= 0 \\\\ t^2(t - 3) - (t - 3) &= 0 \\\\ (t + 1)(t - 1)(t - 3) &= 0 \\end{aligned}$$ 이므로 $t = -1$ 또는 $t = 1$ 또는 $t = 3$이다. 즉, $\\log_2 x = -1$ 또는 $\\log_2 x = 1$ 또는 $\\log_2 x = 3$이므로 $$x = \\dfrac{1}{2};\\text{ 또는 }; x = 2;\\text{ 또는 }; x = 8$$ 이다. 따라서 모든 근의 합은 $$\\dfrac{1}{2} + 2 + 8 = \\dfrac{21}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 변환과 치환으로 삼차방정식 형태의 로그방정식을 푸는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_2 x=t로 치환해 (t+1)(t-1)(t-3)=0을 풀어 x=1/2, 2, 8을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 변환 공식으로 밑을 2로 통일한 뒤 치환하여 삼차방정식을 인수분해하는 3단계 문항이다.",
    "primaryMethod": "log_2 x=t(t!=0)로 치환해 (1+t)^2-5t+3/t=2를 (t+1)(t-1)(t-3)=0으로 인수분해하고 x=1/2, 2, 8의 합 21/2를 구한다.",
    "decisiveStep": "log_2(2x)=1+log_2 x와 log_x 2=1/log_2 x로 밑을 2로 통일하여 t^3-3t^2-t+3=0으로 정리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_090",
    "rpmPrimaryRecordId": "H2-M1-RPM-090"
  },
  {
    "id": 14,
    "sourceQid": "P092-Q14",
    "sourceLocation": "P092 #14",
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
    "content": "방정식 $x^{\\log_2 x} = \\dfrac{64}{x^5}$의 모든 근의 곱은?",
    "choices": [
      "$\\dfrac{1}{32}$",
      "$\\dfrac{1}{64}$",
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "①",
    "solution": "진수의 조건에서 $x > 0$이다. 주어진 방정식의 양변에 밑이 $2$인 로그를 취하면 $$\\begin{aligned} \\log_2 x^{\\log_2 x} &= \\log_2 \\dfrac{64}{x^5} \\\\ (\\log_2 x)^2 &= \\log_2 64 - \\log_2 x^5 \\\\ (\\log_2 x)^2 + 5\\log_2 x - 6 &= 0 \\end{aligned}$$ 이다. $\\log_2 x = t$로 놓으면 $$t^2 + 5t - 6 = (t + 6)(t - 1) = 0$$ 이므로 $t = -6$ 또는 $t = 1$이다. 즉, $\\log_2 x = -6$ 또는 $\\log_2 x = 1$이므로 $$x = 2^{-6} = \\dfrac{1}{64};\\text{ 또는 }; x = 2^1 = 2$$ 이다. 따라서 모든 근의 곱은 $$\\dfrac{1}{64} \\times 2 = \\dfrac{1}{32}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 로그가 있는 방정식의 양변에 로그를 취해 푸는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변에 밑이 2인 로그를 취해 t^2+5t-6=0을 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수에 로그가 있는 방정식의 양변에 로그를 취하고 치환하여 두 근의 곱을 구하는 2단계 문항이다.",
    "primaryMethod": "양변에 밑이 2인 로그를 취해 (log_2 x)^2+5*log_2 x-6=0을 얻고 log_2 x=-6, 1에서 두 근 1/64, 2의 곱 1/32를 구한다.",
    "decisiveStep": "지수에 log_2 x가 있으므로 양변에 밑이 2인 로그를 취하여 log_2 x에 대한 이차방정식으로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_090",
    "rpmPrimaryRecordId": "H2-M1-RPM-090"
  },
  {
    "id": 15,
    "sourceQid": "P092-Q15",
    "sourceLocation": "P092 #15",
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
    "content": "방정식 $\\log_3 x - 4\\log_x 3 = k$의 두 근의 곱이 $27$일 때, 상수 $k$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "밑과 진수의 조건에서 $x > 0$, $x \\ne 1$이다. $\\log_x 3 = \\dfrac{1}{\\log_3 x}$이므로 주어진 방정식은 $$\\log_3 x - \\dfrac{4}{\\log_3 x} = k$$ 이다. $\\log_3 x = t$ ($t \\ne 0$)로 놓으면 $$t - \\dfrac{4}{t} = k \\implies t^2 - kt - 4 = 0 \\quad \\cdots\\cdots;\\text{㉠}$$ 주어진 방정식의 두 근을 $\\alpha$, $\\beta$라 하면 $\\alpha\\beta = 27$이고, 이차방정식 ㉠의 두 근은 $\\log_3 \\alpha$, $\\log_3 \\beta$이다. 근과 계수의 관계에 의하여 $$k = \\log_3 \\alpha + \\log_3 \\beta = \\log_3(\\alpha\\beta) = \\log_3 27 = 3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환한 이차방정식의 근과 계수의 관계로 상수 k를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_3 x=t 치환 후 두 근의 합 k = log_3(alpha*beta) = log_3 27 = 3을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 변환과 로그 치환 후 원래 근의 곱을 치환된 이차방정식의 두 근의 합으로 연결하는 3단계 문항이다.",
    "primaryMethod": "log_3 x=t로 치환한 이차방정식 t^2-kt-4=0에서 두 근 log_3(alpha), log_3(beta)의 합 k=log_3(alpha*beta)=log_3 27=3을 구한다.",
    "decisiveStep": "원래 방정식의 두 근의 곱 alpha*beta=27을 치환된 이차방정식의 두 근의 합 log_3(alpha)+log_3(beta)=k로 연결하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_EQUATION",
    "templateKey": "TPL_H22A_03_LOG_EQUATION_090",
    "rpmPrimaryRecordId": "H2-M1-RPM-090"
  },
  {
    "id": 16,
    "sourceQid": "P092-Q16",
    "sourceLocation": "P092 #16",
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
    "content": "부등식 $1 - \\log_{\\frac{1}{2}}(x - 2) \\le \\log_2(x + 3)$을 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$18$",
      "$25$",
      "$20$",
      "$22$",
      "$27$"
    ],
    "answer": "②",
    "solution": "진수의 조건에서 $x - 2 > 0$, $x + 3 > 0$이므로 $$x > 2 \\quad \\cdots\\cdots;\\text{㉠}$$ 이다. $\\log_{\\frac{1}{2}}(x - 2) = -\\log_2(x - 2)$이므로 주어진 부등식은 $$\\begin{aligned} 1 + \\log_2(x - 2) &\\le \\log_2(x + 3) \\ \\log_2{2(x - 2)} &\\le \\log_2(x + 3) \\end{aligned}$$ 이다. 밑이 $2 > 1$이므로 $$2(x - 2) \\le x + 3 \\implies 2x - 4 \\le x + 3 \\implies x \\le 7 \\quad \\cdots\\cdots;\\text{㉡}$$ ㉠, ㉡의 공통 범위는 $$2 < x \\le 7$$ 이므로 이를 만족시키는 정수 $x$는 $3$, $4$, $5$, $6$, $7$이다. 따라서 모든 정수 $x$의 값의 합은 $$3 + 4 + 5 + 6 + 7 = 25$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 2로 통일하여 로그부등식의 정수 해의 합을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 x>2와 2(x-2)<=x+3을 연립해 2<x<=7의 정수 합 25를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건과 밑 통일을 통해 일차부등식을 풀어 정수 해의 합을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "진수 조건 x>2와 밑 통일 후 2(x-2)<=x+3에서 얻은 x<=7을 연립해 2<x<=7의 정수 3, 4, 5, 6, 7의 합 25를 구한다.",
    "decisiveStep": "-log_(1/2)(x-2) = log_2(x-2)로 바꾸고 상수 1=log_2 2와 합쳐 log_2(2(x-2)) <= log_2(x+3)으로 만드는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 17,
    "sourceQid": "P092-Q17",
    "sourceLocation": "P092 #17",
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
    "content": "부등식 $\\log_3(\\log_2 x - 3) < 1$을 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$54$",
      "$56$",
      "$55$",
      "$57$",
      "$58$"
    ],
    "answer": "③",
    "solution": "진수의 조건에서 $x > 0$이고 $\\log_2 x - 3 > 0$이어야 하므로 $$\\log_2 x > 3 = \\log_2 8 \\implies x > 8 \\quad \\cdots\\cdots;\\text{㉠}$$ 이다. $\\log_3(\\log_2 x - 3) < 1 = \\log_3 3$에서 밑이 $3 > 1$이므로 $$\\log_2 x - 3 < 3 \\implies \\log_2 x < 6 = \\log_2 64$$ 밑이 $2 > 1$이므로 $$x < 64 \\quad \\cdots\\cdots;\\text{㉡}$$ ㉠, ㉡의 공통 범위는 $$8 < x < 64$$ 이므로 이를 만족시키는 정수 $x$는 $9$, $10$, $11$, $\\cdots$, $63$의 $$63 - 9 + 1 = 55\\text{(개)}$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수에 로그가 포함된 이중 로그부등식의 정수 해의 개수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 log_2 x - 3 > 0과 log_2 x - 3 < 3으로부터 8<x<64를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수에 로그가 있는 부등식에서 안쪽·바깥쪽 진수 조건을 함께 적용해 정수 해의 개수를 구하는 2단계 문항이다.",
    "primaryMethod": "바깥 로그의 진수 조건 log_2 x - 3 > 0과 부등식 log_2 x - 3 < 3에서 3 < log_2 x < 6, 즉 8 < x < 64를 얻어 정수 55개를 구한다.",
    "decisiveStep": "바깥 로그의 진수 log_2 x - 3이 양수여야 한다는 조건을 놓치지 않고 0 < log_2 x - 3 < 3으로 묶는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 18,
    "sourceQid": "P093-Q18",
    "sourceLocation": "P093 #18",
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
    "content": "부등식 $\\left(\\log_{\\frac{1}{2}} x\\right)^2 - 2\\log_{\\frac{1}{2}} x - 15 \\ge 0$을 만족시키는 정수 $x$의 최솟값은?",
    "choices": [
      "$8$",
      "$1$",
      "$4$",
      "$16$",
      "$32$"
    ],
    "answer": "①",
    "solution": "진수의 조건에서 $x > 0$이다. $\\log_{\\frac{1}{2}} x = t$로 놓으면 주어진 부등식은 $$t^2 - 2t - 15 \\ge 0 \\implies (t + 3)(t - 5) \\ge 0$$ 이므로 $t \\le -3$ 또는 $t \\ge 5$이다. 즉, $\\log_{\\frac{1}{2}} x \\le -3 = \\log_{\\frac{1}{2}} 8$ 또는 $\\log_{\\frac{1}{2}} x \\ge 5 = \\log_{\\frac{1}{2}} \\dfrac{1}{32}$이고, 밑이 $\\dfrac{1}{2} < 1$이므로 $$x \\ge 8;\\text{ 또는 }; 0 < x \\le \\dfrac{1}{32}$$ 이다. 이때 $0 < x \\le \\dfrac{1}{32}$인 정수 $x$는 존재하지 않으므로, 주어진 부등식을 만족시키는 정수 $x$의 최솟값은 **$8$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환형 로그이차부등식을 만족시키는 정수의 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_(1/2) x = t로 치환해 t<=-3 또는 t>=5에서 x>=8 또는 0<x<=1/32를 얻는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 치환으로 이차부등식을 풀고 밑이 1보다 작을 때 부등호 방향 전환과 진수 조건을 적용해 최소 정수를 찾는 2단계 문항이다.",
    "primaryMethod": "log_(1/2) x=t로 치환해 (t+3)(t-5)>=0에서 t<=-3 또는 t>=5를 얻고 밑 1/2<1에서 0<x<=1/32 또는 x>=8을 구해 정수 최솟값 8을 얻는다.",
    "decisiveStep": "0 < x <= 1/32 구간에는 정수가 존재하지 않음을 확인하고 x >= 8에서 정수의 최솟값 8을 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "rpmPrimaryRecordId": "H2-M1-RPM-092"
  },
  {
    "id": 19,
    "sourceQid": "P093-Q19",
    "sourceLocation": "P093 #19",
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
    "content": "부등식 $x^{\\log_{\\frac{1}{3}} x} > 27x^4$의 해가 $m < x < n$일 때, $\\dfrac{n}{m}$의 값은?",
    "choices": [
      "$3$",
      "$6$",
      "$12$",
      "$27$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "진수의 조건에서 $x > 0$이다. 주어진 부등식의 양변에 밑이 $\\dfrac{1}{3}$인 로그를 취하면 밑이 $1$보다 작으므로 부등호의 방향이 바뀌어 $$\\begin{aligned} \\log_{\\frac{1}{3}} x^{\\log_{\\frac{1}{3}} x} &< \\log_{\\frac{1}{3}}\\left(27x^4\\right) \\ \\left(\\log_{\\frac{1}{3}} x\\right)^2 &< \\log_{\\frac{1}{3}} 27 + \\log_{\\frac{1}{3}} x^4 \\ \\left(\\log_{\\frac{1}{3}} x\\right)^2 &< -3 + 4\\log_{\\frac{1}{3}} x \\end{aligned}$$ 이다. $\\log_{\\frac{1}{3}} x = t$로 놓으면 $$t^2 - 4t + 3 < 0 \\implies (t - 1)(t - 3) < 0 \\implies 1 < t < 3$$ 즉, $1 < \\log_{\\frac{1}{3}} x < 3$이고 밑이 $\\dfrac{1}{3} < 1$이므로 $$\\left(\\dfrac{1}{3}\\right)^3 < x < \\left(\\dfrac{1}{3}\\right)^1 \\implies \\dfrac{1}{27} < x < \\dfrac{1}{3}$$ 이다. 따라서 $m = \\dfrac{1}{27}$, $n = \\dfrac{1}{3}$이므로 $$\\dfrac{n}{m} = \\dfrac{1}{3} \\div \\dfrac{1}{27} = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 로그가 있는 부등식의 양변에 로그를 취해 해를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변에 밑이 1/3인 로그를 취해 t^2-4t+3<0을 풀어 1/27<x<1/3을 얻는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1보다 작은 로그를 양변에 취할 때와 마지막 진수 범위를 복원할 때 두 번 부등호 방향을 전환하는 3단계 문항이다.",
    "primaryMethod": "양변에 밑이 1/3인 로그를 취해 부등호 방향을 바꾸고 (log_(1/3) x)^2 - 4*log_(1/3) x + 3 < 0에서 1/27 < x < 1/3을 얻어 n/m = 9를 구한다.",
    "decisiveStep": "양변에 밑이 1/3 < 1인 로그를 취할 때 부등호 방향이 반대로 바뀜을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "rpmPrimaryRecordId": "H2-M1-RPM-092"
  },
  {
    "id": 20,
    "sourceQid": "P093-Q20",
    "sourceLocation": "P093 #20",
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
    "content": "이차함수 $y = f(x)$의 그래프와 직선 $y = g(x)$가 다음 조건을 만족한다. $f(x)=0.12(x+3)(x-5)$, $g(x)=0.36(x+3)$이다. 이때 부등식 $\\log_3 f(x) + \\log_{\\frac{1}{3}} g(x) \\le 0$을 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$13$",
      "$21$",
      "$15$",
      "$18$",
      "$24$"
    ],
    "answer": "②",
    "solution": "진수의 조건에서 $f(x) > 0$, $g(x) > 0$이어야 한다. 주어진 그래프에서\n\n\n* $f(x) > 0$인 $x$의 값의 범위는 $x < -3$ 또는 $x > 5$\n* $g(x) > 0$인 $x$의 값의 범위는 $x > -3$\n\n\n이므로 진수 조건의 공통 범위는 $$x > 5 \\quad \\cdots\\cdots;\\text{㉠}$$ 이다. 또한 $\\log_{\\frac{1}{3}} g(x) = -\\log_3 g(x)$이므로 주어진 부등식은 $$\\log_3 f(x) - \\log_3 g(x) \\le 0 \\implies \\log_3 f(x) \\le \\log_3 g(x)$$ 이고, 밑이 $3 > 1$이므로 $$f(x) \\le g(x)$$ 이다. 주어진 그래프에서 $f(x) \\le g(x)$인 $x$의 값의 범위는 $$-3 \\le x \\le 8 \\quad \\cdots\\cdots;\\text{㉡}$$ 이다. ㉠, ㉡의 공통 범위는 $$5 < x \\le 8$$ 이므로 이를 만족시키는 정수 $x$는 $6$, $7$, $8$이다. 따라서 모든 정수 $x$의 값의 합은 $$6 + 7 + 8 = 21$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -4.5,
        9.8
      ],
      "yRange": [
        -3,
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
          "expr": "0.12*(x + 3)*(x - 5)",
          "domain": [
            -4.2,
            8.8
          ],
          "style": "solid",
          "label": "y=f(x)"
        },
        {
          "expr": "0.36*(x + 3)",
          "domain": [
            -4.2,
            8.8
          ],
          "style": "solid",
          "label": "y=g(x)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 8,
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
          "x": 5,
          "y": 0,
          "style": "filled",
          "label": "5"
        },
        {
          "x": 8,
          "y": 0,
          "style": "filled",
          "label": "8"
        },
        {
          "x": 8,
          "y": 3.96,
          "style": "filled",
          "label": ""
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 절편(-3, 5)과 교점 x=8을 읽어 진수 조건 x>5와 f(x)<=g(x)를 연립하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 그래프에서 두 진수의 양수 조건 구간과 두 함수의 대소 역전 구간을 각각 읽어 교집합을 구하는 3단계 문항이다.",
    "primaryMethod": "그래프에서 진수 조건 f(x)>0, g(x)>0의 공통 범위 x>5와 log_3 f(x)<=log_3 g(x)에서 얻은 -3<=x<=8을 연립해 5<x<=8의 정수 6, 7, 8의 합 21을 구한다.",
    "decisiveStep": "f(x)<=g(x)의 해 -3<=x<=8에서 반드시 진수 조건 f(x)>0, g(x)>0(즉 x>5)을 교집합으로 취해 5<x<=8로 좁히는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 21,
    "sourceQid": "P093-Q21",
    "sourceLocation": "P093 #21",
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
    "content": "어느 보호 구역의 희귀 식물 개체 수는 매년 $4%$씩 감소하고 있다. 올해 이 식물의 개체 수가 $2000$이고, 개체 수 감소 추세가 계속된다고 가정할 때, 이 식물의 개체 수가 처음으로 $500$ 이하가 되는 것은 올해로부터 몇 년 후인가? (단, $\\log 2 = 0.301$, $\\log 9.6 = 0.982$로 계산한다.)",
    "choices": [
      "$30$년 후",
      "$32$년 후",
      "$36$년 후",
      "$34$년 후",
      "$38$년 후"
    ],
    "answer": "④",
    "solution": "올해로부터 $n$년 후 이 식물의 개체 수가 처음으로 $500$ 이하가 된다고 하면 매년 $4%$씩 감소하므로 $$2000 \\times (1 - 0.04)^n \\le 500 \\implies 0.96^n \\le \\dfrac{1}{4}$$ 이다. 양변에 상용로그를 취하면 $$\\begin{aligned} \\log 0.96^n &\\le \\log \\dfrac{1}{4} \\\\ n\\log\\left(9.6 \\times 10^{-1}\\right) &\\le -2\\log 2 \\\\ n(\\log 9.6 - 1) &\\le -2 \\times 0.301 \\\\ n(0.982 - 1) &\\le -0.602 \\\\ -0.018n &\\le -0.602 \\\\ n &\\ge \\dfrac{602}{18} = 33.44\\cdots \\end{aligned}$$ 따라서 이 식물의 개체 수가 처음으로 $500$ 이하가 되는 것은 올해로부터 $34$년 후이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일정 비율 감소에 대한 상용로그 부등식 문장제 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "0.96^n <= 1/4의 양변에 상용로그를 취해 n>=33.44...를 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매년 4% 감소하는 개체 수를 지수부등식으로 세우고 상용로그표를 이용해 최소 자연수 해를 구하는 3단계 활용 문항이다.",
    "primaryMethod": "2000*0.96^n <= 500에서 0.96^n <= 1/4의 양변에 상용로그를 취해 n(0.982-1) <= -0.602를 풀어 n>=33.44...에서 34년 후를 구한다.",
    "decisiveStep": "log 0.96 = log 9.6 - 1 = -0.018과 log(1/4) = -2*log 2 = -0.602로 변형해 일차부등식을 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 22,
    "sourceQid": "P093-Q22",
    "sourceLocation": "P093 #22",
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
    "content": "직선 $y = -x + 12$가 두 곡선 $y = a^{x-3} + 3$, $y = \\log_a(x - 3) + 3$과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 4\\sqrt{2}$일 때, $\\log_{\\sqrt{5}} a^3$의 값은? (단, $a > 1$)",
    "choices": [
      "$2$",
      "$3$",
      "$6$",
      "$4$",
      "$8$"
    ],
    "answer": "③",
    "solution": "함수 $y = a^{x-3} + 3$에서 $$y - 3 = a^{x-3} \\implies x - 3 = \\log_a(y - 3) \\implies x = \\log_a(y - 3) + 3$$ 이고, $x$와 $y$를 서로 바꾸면 $y = \\log_a(x - 3) + 3$이므로 두 함수는 서로 역함수 관계이고 그래프는 직선 $y = x$에 대하여 대칭이다. 직선 $y = -x + 12$도 직선 $y = x$에 수직이므로 두 교점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $y = x$에 대하여 대칭이다. 점 $\\mathrm{A}$의 좌표를 $(t, 12 - t)$ ($t < 6$)라 하면 $\\mathrm{B}(12 - t, t)$이고, $\\overline{\\mathrm{AB}} = 4\\sqrt{2}$이므로 $$\\begin{aligned} \\sqrt{(12 - 2t)^2 + (2t - 12)^2} &= 4\\sqrt{2} \\ \\sqrt{2}(12 - 2t) &= 4\\sqrt{2} \\implies 12 - 2t = 4 \\implies t = 4 \\end{aligned}$$ 이다. 따라서 $\\mathrm{A}(4, 8)$이고, 점 $\\mathrm{A}$가 곡선 $y = a^{x-3} + 3$ 위의 점이므로 $$8 = a^{4-3} + 3 \\implies a = 5$$ 그러므로 $$\\log_{\\sqrt{5}} a^3 = \\log_{5^{\\frac{1}{2}}} 5^3 = \\dfrac{3}{\\frac{1}{2}} = 6$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        13
      ],
      "yRange": [
        -0.5,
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
          "expr": "5^(x - 3) + 3",
          "domain": [
            0,
            4.4
          ],
          "style": "solid",
          "label": "y=a^(x-3)+3"
        },
        {
          "expr": "ln(x - 3)/ln(5) + 3",
          "domain": [
            3.08,
            12.2
          ],
          "style": "solid",
          "label": "y=log_a(x-3)+3"
        },
        {
          "expr": "-x + 12",
          "domain": [
            0.5,
            11.8
          ],
          "style": "solid",
          "label": "y=-x+12"
        }
      ],
      "points": [
        {
          "x": 4,
          "y": 8,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 8,
          "y": 4,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        13
      ],
      "yRange": [
        -0.5,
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
          "expr": "5^(x - 3) + 3",
          "domain": [
            0,
            4.4
          ],
          "style": "solid",
          "label": "y=a^(x-3)+3"
        },
        {
          "expr": "ln(x - 3)/ln(5) + 3",
          "domain": [
            3.08,
            12.2
          ],
          "style": "solid",
          "label": "y=log_a(x-3)+3"
        },
        {
          "expr": "-x + 12",
          "domain": [
            0.5,
            11.8
          ],
          "style": "solid",
          "label": "y=-x+12"
        },
        {
          "expr": "x",
          "domain": [
            -0.3,
            11.5
          ],
          "style": "dashed",
          "label": "y=x"
        }
      ],
      "points": [
        {
          "x": 4,
          "y": 8,
          "style": "filled",
          "label": "A(4, 8)"
        },
        {
          "x": 8,
          "y": 4,
          "style": "filled",
          "label": "B(8, 4)"
        },
        {
          "x": 6,
          "y": 6,
          "style": "filled",
          "label": "M(6, 6)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수·로그함수의 역함수 관계와 기울기 -1인 직선과의 교점의 y=x 대칭성을 결합하는 3단계 문항이다.",
    "primaryMethod": "역함수 관계인 두 곡선과 y=-x+12의 교점 A(t, 12-t), B(12-t, t)가 y=x에 대칭임을 이용해 AB=sqrt(2)(12-2t)=4*sqrt(2)에서 A(4, 8), a=5, log_(sqrt(5)) 5^3 = 6을 구한다.",
    "decisiveStep": "두 함수 y=a^(x-3)+3과 y=log_a(x-3)+3이 서로 역함수임을 확인해 교점 A, B가 직선 y=x에 대칭임을 도출하는 단계",
    "crossConceptKeys": [
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  }
];
