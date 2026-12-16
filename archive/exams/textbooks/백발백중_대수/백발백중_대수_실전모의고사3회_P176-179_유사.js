window.examTitle = "백발백중 대수(상) 실전 모의고사 3회 P176-179 유사 20문항";
window.examDisplayTitle = "백발백중 대수(상) 실전 모의고사 3회 (P176~179) 1:1 유사문항 20제";
window.examMeta = {
  "stem": "백발백중_대수_실전모의고사3회_P176-179_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P176-179",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-12-03"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P176-Q01",
    "sourceLocation": "P176 #01",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그의 성질",
    "tags": [
      "로그",
      "로그계산"
    ],
    "content": "$2\\log_2 \\sqrt{6} + \\log_2 3 - \\log_{\\frac{1}{2}} \\dfrac{8}{9}$의 값은?",
    "choices": [
      "$2$",
      "$\\log_2 10$",
      "$3$",
      "$4$",
      "$\\log_2 24$"
    ],
    "answer": "④",
    "solution": "로그의 성질에 의하여\n$$\\begin{aligned}2\\log_2 \\sqrt{6} + \\log_2 3 - \\log_{\\frac{1}{2}} \\dfrac{8}{9} &= \\log_2(\\sqrt{6})^2 + \\log_2 3 + \\log_2 \\dfrac{8}{9} \\\\ &= \\log_2 6 + \\log_2 3 + \\log_2 \\dfrac{8}{9} \\\\ &= \\log_2 \\left(6 \\times 3 \\times \\dfrac{8}{9}\\right) = \\log_2 16 = 4\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그 사칙연산 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 2로 통일해 진수의 곱으로 정리하는 풀이"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1/2인 로그를 밑이 2인 로그로 바꾼 뒤 진수의 곱셈으로 값을 구하는 기본 계산 문항이다.",
    "primaryMethod": "-log_{1/2}(8/9)를 +log_2(8/9)로 고쳐 진수를 모두 곱한다.",
    "decisiveStep": "밑이 1/2인 항의 부호를 바꾸어 밑을 2로 통일하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 2,
    "sourceQid": "P176-Q02",
    "sourceLocation": "P176 #02",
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
    "category": "지수함수의 그래프",
    "tags": [
      "지수함수",
      "점근선",
      "평행이동"
    ],
    "content": "함수 $y = 3^{-x+a} + b$의 그래프가 다음 조건을 만족한다. 점근선은 $y=-1$이고 점 $(-2,0)$을 지난다. 이때 상수 $a$, $b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = 3^{-x+a} + b$의 그래프의 점근선의 방정식이 $y = b$이므로 주어진 조건에서 $b = -1$이다.\n또 이 그래프가 점 $(-2,\\, 0)$을 지나므로\n$$0 = 3^{2+a} - 1 \\implies 3^{2+a} = 1 \\implies 2 + a = 0 \\implies a = -2$$\n따라서 $a + b = -2 + (-1) = -3$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3.5,
        2.5
      ],
      "yRange": [
        -2,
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
          "expr": "3^(-x-2)-1",
          "domain": [
            -3.4,
            2.2
          ],
          "style": "solid",
          "label": "y=3^{-x+a}+b"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -3.5,
            -1
          ],
          "to": [
            2.5,
            -1
          ],
          "style": "dashed",
          "label": "y=-1"
        }
      ],
      "points": [
        {
          "x": -2,
          "y": 0,
          "style": "filled",
          "label": "-2"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 점근선 y=-1과 x절편 (-2,0)으로 계수 a, b를 구하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프에서 점근선 y=b와 x절편 좌표를 읽어 두 상수 a, b를 구하는 문항이다.",
    "primaryMethod": "점근선 y=-1에서 b=-1을 얻고 점 (-2,0)을 대입해 a=-2를 구한다.",
    "decisiveStep": "지수함수의 점근선 방정식이 y=b임을 그래프의 -1과 연결하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 3,
    "sourceQid": "P176-Q03",
    "sourceLocation": "P176 #03",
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
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "일반각과 호도법",
    "tags": [
      "호도법",
      "육십분법"
    ],
    "content": "육십분법으로 나타낸 각의 크기는 호도법으로, 호도법으로 나타낸 각의 크기는 육십분법으로 나타낼 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$150^\\circ = \\dfrac{5}{6}\\pi$",
      "$240^\\circ = \\dfrac{4}{3}\\pi$",
      "$-150^\\circ = -\\dfrac{4}{5}\\pi$",
      "$-\\dfrac{5}{4}\\pi = -225^\\circ$",
      "$-\\dfrac{7}{2}\\pi = -630^\\circ$"
    ],
    "answer": "③",
    "solution": "$1\\,\\text{라디안} = \\dfrac{180^\\circ}{\\pi}$, $1^\\circ = \\dfrac{\\pi}{180}\\,\\text{라디안}$이므로\n① $150^\\circ = 150 \\times \\dfrac{\\pi}{180} = \\dfrac{5}{6}\\pi$ (참)\n② $240^\\circ = 240 \\times \\dfrac{\\pi}{180} = \\dfrac{4}{3}\\pi$ (참)\n③ $-150^\\circ = -150 \\times \\dfrac{\\pi}{180} = -\\dfrac{5}{6}\\pi \\ne -\\dfrac{4}{5}\\pi$ (거짓)\n④ $-\\dfrac{5}{4}\\pi = -\\dfrac{5}{4} \\times 180^\\circ = -225^\\circ$ (참)\n⑤ $-\\dfrac{7}{2}\\pi = -\\dfrac{7}{2} \\times 180^\\circ = -630^\\circ$ (참)\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "육십분법과 호도법 환산 5지선다 판별 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "π=180° 관계를 이용해 5개 선지를 직접 환산·검증하는 풀이"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법과 호도법 사이의 환산 공식을 적용해 5개 등식 중 틀린 것을 찾는 기본 문항이다.",
    "primaryMethod": "1°=π/180과 π=180°를 각 선지에 적용해 환산 결과를 확인한다.",
    "decisiveStep": "-150° × (π/180°) = -5π/6임을 계산해 선지 ③의 오류를 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 4,
    "sourceQid": "P176-Q04",
    "sourceLocation": "P176 #04",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "거듭제곱근",
    "tags": [
      "거듭제곱근",
      "대소비교"
    ],
    "content": "세 수 $A = \\sqrt[3]{6\\sqrt{2}}$, $B = \\sqrt[3]{5\\sqrt{2}}$, $C = \\sqrt{2\\sqrt[3]{5}}$의 대소 관계로 옳은 것은?",
    "choices": [
      "$A < B < C$",
      "$B < A < C$",
      "$B < C < A$",
      "$C < A < B$",
      "$C < B < A$"
    ],
    "answer": "⑤",
    "solution": "세 수를 모두 여섯제곱근으로 통일하여 나타내면\n$$A = \\sqrt[3]{\\sqrt{6^2 \\times 2}} = \\sqrt[3]{\\sqrt{72}} = \\sqrt[6]{72}$$\n$$B = \\sqrt[3]{\\sqrt{5^2 \\times 2}} = \\sqrt[3]{\\sqrt{50}} = \\sqrt[6]{50}$$\n$$C = \\sqrt{\\sqrt[3]{2^3 \\times 5}} = \\sqrt{\\sqrt[3]{40}} = \\sqrt[6]{40}$$\n$40 < 50 < 72$이므로 $\\sqrt[6]{40} < \\sqrt[6]{50} < \\sqrt[6]{72}$이다.\n따라서 $C < B < A$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 거듭제곱근 대소 비교 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "모든 수를 6제곱근으로 통일해 근호 안의 수를 비교하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 근호를 6제곱근으로 통일한 뒤 근호 안의 자연수 72, 50, 40의 크기를 비교하는 문항이다.",
    "primaryMethod": "안쪽 근호로 수를 집어넣어 세 수를 모두 ⁶√N 꼴로 통일한다.",
    "decisiveStep": "6√2=√72, 2·³√5=³√40으로 변형해 지수 1/6을 맞추는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_067",
    "rpmPrimaryRecordId": "H2-M1-RPM-067"
  },
  {
    "id": 5,
    "sourceQid": "P176-Q05",
    "sourceLocation": "P176 #05",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "거듭제곱근",
    "tags": [
      "거듭제곱근",
      "실근개수"
    ],
    "content": "다음 중 옳은 것은?",
    "choices": [
      "음의 실수 $a$와 $3$ 이상의 홀수 $n$에 대하여 $\\sqrt[n]{a} = -\\sqrt[n]{-a}$이다.",
      "$-3$은 $-81$의 네제곱근이다.",
      "$\\sqrt[3]{64}$의 세제곱근 중 실수인 것은 $4$이다.",
      "$-243$의 다섯제곱근 중에서 실수인 것은 없다.",
      "$-16$의 네제곱근 중 실수인 것은 $2$개이다."
    ],
    "answer": "①",
    "solution": "① $n$이 홀수이고 $a < 0$이면 $-a > 0$이므로 $(-\\sqrt[n]{-a})^n = -(-a) = a$이다. 따라서 $\\sqrt[n]{a} = -\\sqrt[n]{-a}$이다. (참)\n② $(-3)^4 = 81 \\ne -81$이므로 $-3$은 $-81$의 네제곱근이 아니다. (거짓)\n③ $\\sqrt[3]{64} = 4$의 세제곱근 중 실수인 것은 $\\sqrt[3]{4}$이다. (거짓)\n④ $-243$의 다섯제곱근 중 실수인 것은 $\\sqrt[5]{-243} = -3$이 있다. (거짓)\n⑤ $-16$은 음수이므로 네제곱근 중 실수인 것은 없다. (거짓)\n따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 실수 개수와 부호 성질 5지선다 판별 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n의 홀짝과 밑의 부호에 따라 각 명제의 참거짓을 판별하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "n의 홀짝과 a의 부호에 따른 n제곱근의 실수 존재성과 기호 정의를 5지선다로 판별하는 문항이다.",
    "primaryMethod": "n의 홀짝과 a의 부호별 실근 개수·정의를 각 선지에 적용해 참인 명제를 고른다.",
    "decisiveStep": "n이 3 이상의 홀수이고 a<0일 때 (-ⁿ√(-a))^n = a임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_068",
    "rpmPrimaryRecordId": "H2-M1-RPM-068"
  },
  {
    "id": 6,
    "sourceQid": "P176-Q06",
    "sourceLocation": "P176 #06",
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
    "category": "지수함수의 활용",
    "tags": [
      "지수함수",
      "최대최소"
    ],
    "content": "정의역이 $\\{x \\mid -1 \\le x \\le 3\\}$인 함수 $f(x) = a^{x-1} + 3$의 최댓값이 $12$, 최솟값이 $m$일 때, $am$의 값은? (단, $a > 1$)",
    "choices": [
      "$\\dfrac{25}{3}$",
      "$9$",
      "$\\dfrac{28}{3}$",
      "$\\dfrac{29}{3}$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$a > 1$이므로 함수 $f(x) = a^{x-1} + 3$은 증가함수이다.\n따라서 $-1 \\le x \\le 3$에서 $x = 3$일 때 최댓값, $x = -1$일 때 최솟값을 갖는다.\n최댓값이 $12$이므로 $f(3) = a^2 + 3 = 12$에서 $a^2 = 9$이고, $a > 1$이므로 $a = 3$이다.\n따라서 $f(x) = 3^{x-1} + 3$이므로 최솟값은\n$$m = f(-1) = 3^{-2} + 3 = \\dfrac{1}{9} + 3 = \\dfrac{28}{9}$$\n그러므로 $am = 3 \\times \\dfrac{28}{9} = \\dfrac{28}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 지수함수 구간 최대·최소 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 a>1인 증가함수의 양 끝점 함숫값으로 a와 m을 구하는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 a>1인 지수함수의 증가성을 이용해 최댓값 f(3)=12로부터 a를 구하고 최솟값 f(-1)을 계산하는 문항이다.",
    "primaryMethod": "a>1이므로 f(3)=12에서 a=3을 구한 뒤 f(-1)=m을 계산한다.",
    "decisiveStep": "a>1 조건으로 증가함수임을 확정해 x=3에서 최댓값, x=-1에서 최솟값을 대응시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "-1 <= x <= 3"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 7,
    "sourceQid": "P177-Q07",
    "sourceLocation": "P177 #07",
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
    "category": "로그함수의 활용",
    "tags": [
      "로그함수",
      "무게중심",
      "삼각형넓이"
    ],
    "content": "두 곡선 $y = \\log_2 x$, $y = \\log_{\\frac{1}{2}} x$가 만나는 점을 $\\mathrm{A}$라 하고, 직선 $x = k$ ($k > 1$)가 두 곡선과 만나는 점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 하자. 삼각형 $\\mathrm{ACB}$의 무게중심의 좌표가 $(7,\\, 0)$일 때, 삼각형 $\\mathrm{ACB}$의 넓이는?",
    "choices": [
      "$9\\log_2 10$",
      "$18\\log_2 5$",
      "$9\\log_2 5$",
      "$10\\log_2 3$",
      "$18$"
    ],
    "answer": "①",
    "solution": "두 곡선 $y = \\log_2 x$와 $y = \\log_{\\frac{1}{2}} x = -\\log_2 x$의 교점은 $\\mathrm{A}(1,\\, 0)$이고, 직선 $x = k$와의 교점은 $\\mathrm{B}(k,\\, \\log_2 k)$, $\\mathrm{C}(k,\\, -\\log_2 k)$이다.\n삼각형 $\\mathrm{ACB}$의 무게중심의 좌표가 $(7,\\, 0)$이므로\n$$\\dfrac{1 + k + k}{3} = 7 \\implies 2k + 1 = 21 \\implies k = 10$$\n따라서 $\\mathrm{B}(10,\\, \\log_2 10)$, $\\mathrm{C}(10,\\, -\\log_2 10)$이므로 삼각형 $\\mathrm{ACB}$의 넓이는\n$$\\dfrac{1}{2} \\times \\overline{\\mathrm{BC}} \\times (10 - 1) = \\dfrac{1}{2} \\times (2\\log_2 10) \\times 9 = 9\\log_2 10$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        11.5
      ],
      "yRange": [
        -4,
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
          "expr": "log(x)/log(2)",
          "domain": [
            0.2,
            11
          ],
          "style": "solid",
          "label": "y=log_2 x"
        },
        {
          "expr": "-log(x)/log(2)",
          "domain": [
            0.2,
            11
          ],
          "style": "solid",
          "label": "y=log_{1/2} x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            10,
            -3.6
          ],
          "to": [
            10,
            3.6
          ],
          "style": "solid",
          "label": "x=k"
        },
        {
          "type": "segment",
          "from": [
            1,
            0
          ],
          "to": [
            10,
            3.322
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
            10,
            -3.322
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
          "x": 10,
          "y": 3.322,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 10,
          "y": -3.322,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 공식으로 k=10을 구한 뒤 밑변 BC와 높이 9로 넓이를 계산하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축 대칭인 두 로그함수와 직선 x=k로 이루어진 삼각형의 무게중심 x좌표로 k를 구한 뒤 넓이를 계산하는 문항이다.",
    "primaryMethod": "A(1,0), B(k, log_2 k), C(k, -log_2 k)의 무게중심 x좌표가 7임을 이용해 k=10을 구한다.",
    "decisiveStep": "(1+k+k)/3=7에서 k=10을 확정하고 BC=2log_2 10으로 삼각형 넓이를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 8,
    "sourceQid": "P177-Q08",
    "sourceLocation": "P177 #08",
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
    "category": "삼각방정식",
    "tags": [
      "삼각방정식",
      "삼각함수그래프"
    ],
    "content": "$-\\dfrac{3}{2a}\\pi \\le x \\le \\dfrac{\\pi}{2a}$에서 함수 $y = 2\\sin ax$의 그래프와 직선 $y = \\sqrt{3}$이 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 10$일 때, 양수 $a$의 값은?",
    "choices": [
      "$\\dfrac{\\pi}{12}$",
      "$\\dfrac{\\pi}{10}$",
      "$\\dfrac{\\pi}{8}$",
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{4}$"
    ],
    "answer": "④",
    "solution": "$2\\sin ax = \\sqrt{3}$에서 $\\sin ax = \\dfrac{\\sqrt{3}}{2}$이다.\n$-\\dfrac{3}{2a}\\pi \\le x \\le \\dfrac{\\pi}{2a}$이고 $a > 0$이므로 $-\\dfrac{3}{2}\\pi \\le ax \\le \\dfrac{\\pi}{2}$이다.\n이 구간에서 $\\sin ax = \\dfrac{\\sqrt{3}}{2}$을 만족시키는 $ax$의 값은\n$$ax = -\\dfrac{4}{3}\\pi \\quad \\text{또는} \\quad ax = \\dfrac{\\pi}{3}$$\n즉, $x = -\\dfrac{4\\pi}{3a}$ 또는 $x = \\dfrac{\\pi}{3a}$이므로 $\\mathrm{A}\\left(-\\dfrac{4\\pi}{3a},\\, \\sqrt{3}\\right)$, $\\mathrm{B}\\left(\\dfrac{\\pi}{3a},\\, \\sqrt{3}\\right)$이다.\n$\\overline{\\mathrm{AB}} = 10$이므로\n$$\\dfrac{\\pi}{3a} - \\left(-\\dfrac{4\\pi}{3a}\\right) = \\dfrac{5\\pi}{3a} = 10 \\implies a = \\dfrac{\\pi}{6}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -9.5,
        3.5
      ],
      "yRange": [
        -2.3,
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
          "expr": "2*sin(pi*x/6)",
          "domain": [
            -9,
            3
          ],
          "style": "solid",
          "label": "y=2 sin ax"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -9.5,
            1.732
          ],
          "to": [
            3.5,
            1.732
          ],
          "style": "solid",
          "label": "y=√3"
        }
      ],
      "points": [
        {
          "x": -8,
          "y": 1.732,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2,
          "y": 1.732,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 sin ax=√3/2의 두 해의 차가 10임을 이용해 a를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 범위에서 sin ax=√3/2의 두 근을 a에 대한 식으로 구한 뒤 두 근의 차가 10임을 풀어 a를 구하는 문항이다.",
    "primaryMethod": "ax=-4π/3, π/3에서 두 점의 x좌표 차 5π/(3a)=10을 푼다.",
    "decisiveStep": "범위 -3π/2 ≤ ax ≤ π/2 안에서 sin ax=√3/2의 두 해 -4π/3, π/3을 정확히 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "-3π/(2a) <= x <= π/(2a)"
      },
      {
        "term": "양수",
        "src": "stem",
        "quote": "양수 a의 값은?"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 9,
    "sourceQid": "P177-Q09",
    "sourceLocation": "P177 #09",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "일반각과 호도법",
    "tags": [
      "일반각",
      "사분면"
    ],
    "content": "$\\theta$가 제$3$사분면의 각일 때, 각 $\\dfrac{\\theta}{3}$을 나타내는 동경이 존재할 수 없는 사분면은?",
    "choices": [
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$4$사분면",
      "제$2$사분면, 제$4$사분면"
    ],
    "answer": "②",
    "solution": "$\\theta$가 제$3$사분면의 각이므로\n$$\\pi + 2n\\pi < \\theta < \\dfrac{3}{2}\\pi + 2n\\pi \\quad (n\\text{은 정수})$$\n각 변을 $3$으로 나누면\n$$\\dfrac{\\pi}{3} + \\dfrac{2n}{3}\\pi < \\dfrac{\\theta}{3} < \\dfrac{\\pi}{2} + \\dfrac{2n}{3}\\pi$$\n정수 $k$에 대하여 $n$을 $3$으로 나눈 나머지에 따라 분류하면\n- $n = 3k$일 때: $\\dfrac{\\pi}{3} + 2k\\pi < \\dfrac{\\theta}{3} < \\dfrac{\\pi}{2} + 2k\\pi$이므로 제$1$사분면의 각이다.\n- $n = 3k + 1$일 때: $\\pi + 2k\\pi < \\dfrac{\\theta}{3} < \\dfrac{7}{6}\\pi + 2k\\pi$이므로 제$3$사분면의 각이다.\n- $n = 3k + 2$일 때: $\\dfrac{5}{3}\\pi + 2k\\pi < \\dfrac{\\theta}{3} < \\dfrac{11}{6}\\pi + 2k\\pi$이므로 제$4$사분면의 각이다.\n따라서 각 $\\dfrac{\\theta}{3}$을 나타내는 동경이 존재할 수 없는 사분면은 제$2$사분면이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 일반각 θ/3의 사분면 판별 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 n을 3k, 3k+1, 3k+2로 분류해 각 사분면을 확인하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면 각 θ를 일반각으로 나타낸 뒤 3으로 나누고 n을 3으로 나눈 나머지 3가지로 분류하는 문항이다.",
    "primaryMethod": "π+2nπ < θ < 3π/2+2nπ를 3으로 나눈 뒤 n=3k, 3k+1, 3k+2로 분류한다.",
    "decisiveStep": "정수 n을 법 3의 나머지(3k, 3k+1, 3k+2)로 나누어 θ/3의 사분면을 모두 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
    "rpmPrimaryRecordId": "H2-M1-RPM-095"
  },
  {
    "id": 10,
    "sourceQid": "P177-Q10",
    "sourceLocation": "P177 #10",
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
    "category": "로그부등식",
    "tags": [
      "로그부등식",
      "진수조건",
      "정수해"
    ],
    "content": "부등식 $\\log_{\\frac{1}{3}}(x + 1)^2 \\ge -1 + \\log_{\\frac{1}{3}}(-x + 5)$를 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "진수의 조건에서 $(x + 1)^2 > 0$, $-x + 5 > 0$이므로\n$$x \\ne -1, \\quad x < 5 \\quad \\text{…… ㉠}$$\n주어진 부등식에서 $-1 = \\log_{\\frac{1}{3}} 3$이므로\n$$\\log_{\\frac{1}{3}}(x + 1)^2 \\ge \\log_{\\frac{1}{3}}\\{3(-x + 5)\\}$$\n밑 $\\dfrac{1}{3}$이 $1$보다 작으므로\n$$(x + 1)^2 \\le 3(-x + 5) \\implies x^2 + 5x - 14 \\le 0 \\implies (x + 7)(x - 2) \\le 0$$\n$$\\therefore\\ -7 \\le x \\le 2 \\quad \\text{…… ㉡}$$\n㉠, ㉡의 공통부분은 $-7 \\le x < -1$ 또는 $-1 < x \\le 2$이므로 정수 $x$는 $-7, -6, -5, -4, -3, -2, 0, 1, 2$의 $9$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 로그부등식 정수해 개수 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 x≠-1, x<5와 이차부등식 해의 교집합에서 정수를 세는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건에서 x=-1을 제외하고 밑 1/3<1에 의해 부등호 방향을 뒤집어 이차부등식을 푸는 문항이다.",
    "primaryMethod": "진수 조건 x≠-1, x<5를 확인하고 밑이 1/3<1이므로 (x+1)^2 ≤ 3(-x+5)를 푼다.",
    "decisiveStep": "진수 조건 (x+1)^2>0에서 x=-1을 반드시 제외하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "진수조건",
        "src": "solution",
        "quote": "x != -1, x < 5"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 11,
    "sourceQid": "P177-Q11",
    "sourceLocation": "P177 #11",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "탄젠트함수",
      "주기",
      "평행이동"
    ],
    "content": "함수 $y = \\tan(ax + b) + 2$의 그래프가 다음 조건을 만족한다. 이웃한 두 점근선은 $x=0$, $x=\\pi/3$이며 점 $(\\pi/6,2)$를 지난다. 이때 상수 $a$, $b$에 대하여 $ab$의 값은? (단, $a < 0$, $0 \\le b < \\pi$)",
    "choices": [
      "$-\\dfrac{3}{2}\\pi$",
      "$-\\pi$",
      "$-\\dfrac{2}{3}\\pi$",
      "$-\\dfrac{\\pi}{2}$",
      "$-\\dfrac{\\pi}{3}$"
    ],
    "answer": "①",
    "solution": "그래프의 두 점근선 $x = 0$, $x = \\dfrac{\\pi}{3}$ 사이의 거리가 $\\dfrac{\\pi}{3}$이므로 주기는 $\\dfrac{\\pi}{3}$이다.\n$a < 0$이므로 $\\dfrac{\\pi}{|a|} = \\dfrac{\\pi}{3}$에서 $|a| = 3$, 즉 $a = -3$이다.\n또 $y = \\tan(-3x + b) + 2$의 그래프가 점 $\\left(\\dfrac{\\pi}{6},\\, 2\\right)$를 지나므로\n$$2 = \\tan\\left(-\\dfrac{\\pi}{2} + b\\right) + 2 \\implies \\tan\\left(-\\dfrac{\\pi}{2} + b\\right) = 0$$\n$0 \\le b < \\pi$에서 $-\\dfrac{\\pi}{2} \\le -\\dfrac{\\pi}{2} + b < \\dfrac{\\pi}{2}$이므로 $-\\dfrac{\\pi}{2} + b = 0$, 즉 $b = \\dfrac{\\pi}{2}$이다.\n따라서 $ab = -3 \\times \\dfrac{\\pi}{2} = -\\dfrac{3}{2}\\pi$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.2,
        1.8
      ],
      "yRange": [
        -2.5,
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
          "expr": "tan(-3*x + pi/2) + 2",
          "domain": [
            -1,
            -0.05
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "tan(-3*x + pi/2) + 2",
          "domain": [
            0.05,
            1
          ],
          "style": "solid",
          "label": "y=tan(ax+b)+2"
        },
        {
          "expr": "tan(-3*x + pi/2) + 2",
          "domain": [
            1.1,
            1.7
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            1.047,
            -2.5
          ],
          "to": [
            1.047,
            5.5
          ],
          "style": "dashed",
          "label": "x=π/3"
        },
        {
          "type": "segment",
          "from": [
            -1.047,
            -2.5
          ],
          "to": [
            -1.047,
            5.5
          ],
          "style": "dashed",
          "label": "x=-π/3"
        },
        {
          "type": "segment",
          "from": [
            -1.2,
            2
          ],
          "to": [
            1.8,
            2
          ],
          "style": "dashed",
          "label": "y=2"
        }
      ],
      "points": [
        {
          "x": 0.524,
          "y": 2,
          "style": "filled",
          "label": "(π/6, 2)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 점근선 간격 π/3과 점 (π/6, 2)를 이용해 a, b를 구하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 그래프의 점근선 간격으로 주기 π/|a|를 구해 a<0을 확정하고, 대칭점 (π/6, 2)와 b의 범위로 b를 구하는 문항이다.",
    "primaryMethod": "점근선 간격 π/3에서 a=-3을 구하고 점 (π/6, 2) 대입과 0≤b<π 조건으로 b=π/2를 결정한다.",
    "decisiveStep": "0≤b<π 범위에서 -π/2+b=0을 만족시키는 b=π/2를 유일하게 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "범위",
        "src": "stem",
        "quote": "0 <= b < π"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 12,
    "sourceQid": "P178-Q12",
    "sourceLocation": "P178 #12",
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
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 뜻",
    "tags": [
      "삼각함수의정의",
      "역함수대칭"
    ],
    "content": "두 함수 $y = \\sqrt{-8x}$, $y = -\\dfrac{1}{8}x^2$ ($x \\ge 0$)의 그래프가 원 $x^2 + y^2 = 8$과 만나는 점을 각각 $\\mathrm{P}$, $\\mathrm{Q}$라 하자. 두 동경 $\\mathrm{OP}$, $\\mathrm{OQ}$가 나타내는 각의 크기를 각각 $\\alpha$, $\\beta$라 할 때, $\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta + \\tan\\alpha\\tan\\beta$의 값은? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$-\\sqrt{2}$",
      "$1$",
      "$2$",
      "$\\sqrt{2}$",
      "$2\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "두 함수 $y = \\sqrt{-8x}$와 $y = -\\dfrac{1}{8}x^2$ ($x \\ge 0$)은 서로 역함수 관계이고 원 $x^2 + y^2 = 8$은 직선 $y = x$에 대하여 대칭이므로 두 점 $\\mathrm{P}$, $\\mathrm{Q}$는 직선 $y = x$에 대하여 대칭이다.\n$\\mathrm{P}(m,\\, n)$이라 하면 $\\mathrm{Q}(n,\\, m)$이고 $m^2 + n^2 = 8$이다. 또한 $\\overline{\\mathrm{OP}} = \\overline{\\mathrm{OQ}} = \\sqrt{8}$이므로 삼각함수의 정의에 의하여\n$$\\sin\\alpha = \\dfrac{n}{\\sqrt{8}}, \\quad \\cos\\alpha = \\dfrac{m}{\\sqrt{8}}, \\quad \\tan\\alpha = \\dfrac{n}{m}$$\n$$\\sin\\beta = \\dfrac{m}{\\sqrt{8}}, \\quad \\cos\\beta = \\dfrac{n}{\\sqrt{8}}, \\quad \\tan\\beta = \\dfrac{m}{n}$$\n따라서 구하는 식의 값은\n$$\\begin{aligned}\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta + \\tan\\alpha\\tan\\beta &= \\dfrac{n^2}{8} + \\dfrac{m^2}{8} + \\dfrac{n}{m} \\times \\dfrac{m}{n} \\\\ &= \\dfrac{m^2 + n^2}{8} + 1 = \\dfrac{8}{8} + 1 = 2\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대칭인 두 교점의 삼각함수 값을 구하는 문항"
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3.5,
        3.5
      ],
      "yRange": [
        -3.5,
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
          "expr": "sqrt(8 - x^2)",
          "domain": [
            -2.828,
            2.828
          ],
          "style": "solid",
          "label": "x^2+y^2=8"
        },
        {
          "expr": "-sqrt(8 - x^2)",
          "domain": [
            -2.828,
            2.828
          ],
          "style": "solid",
          "label": ""
        },
        {
          "expr": "sqrt(-8*x)",
          "domain": [
            -3.2,
            0
          ],
          "style": "solid",
          "label": "y=√(-8x)"
        },
        {
          "expr": "-x^2/8",
          "domain": [
            0,
            3.2
          ],
          "style": "solid",
          "label": "y=-x^2/8"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -3,
            -3
          ],
          "to": [
            3,
            3
          ],
          "style": "dashed",
          "label": "y=x"
        }
      ],
      "points": [
        {
          "x": -0.9,
          "y": 2.68,
          "style": "filled",
          "label": "P(m,n)"
        },
        {
          "x": 2.68,
          "y": -0.9,
          "style": "filled",
          "label": "Q(n,m)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 관계로 두 교점 P(m,n), Q(n,m)을 설정하고 원 위의 점 조건 m^2+n^2=8을 삼각함수 정의에 대입하는 문항이다.",
    "primaryMethod": "역함수 대칭으로 P(m,n), Q(n,m)을 두고 삼각함수의 정의로 m, n을 대입해 정리한다.",
    "decisiveStep": "P(m,n)과 Q(n,m)이 y=x 대칭임을 이용해 tanα·tanβ=1과 (m^2+n^2)/8=1을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "대칭성",
        "src": "solution",
        "quote": "직선 y=x에 대하여 대칭"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 13,
    "sourceQid": "P178-Q13",
    "sourceLocation": "P178 #13",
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
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프 활용",
    "tags": [
      "삼각함수",
      "유리함수",
      "최대최소"
    ],
    "content": "$0 \\le x \\le \\dfrac{\\pi}{2}$에서 함수 $y = \\dfrac{-4\\sin x + 3}{\\sin x - 3}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "②",
    "solution": "$\\sin x = t$로 놓으면 $0 \\le x \\le \\dfrac{\\pi}{2}$에서 $0 \\le t \\le 1$이고,\n$$y = \\dfrac{-4t + 3}{t - 3} = \\dfrac{-4(t - 3) - 9}{t - 3} = -\\dfrac{9}{t - 3} - 4$$\n$0 \\le t \\le 1$에서 이 함수는 $t$가 증가함에 따라 $y$의 값도 증가하므로\n- $t = 1$일 때 최댓값 $M = \\dfrac{-4 + 3}{1 - 3} = \\dfrac{1}{2}$\n- $t = 0$일 때 최솟값 $m = \\dfrac{3}{-3} = -1$\n따라서 $Mm = \\dfrac{1}{2} \\times (-1) = -\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식으로만 구성된 삼각함수 유리식 치환 최대·최소 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t=sin x로 치환해 유리함수의 단조증가 구간 양 끝값을 계산하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin x=t∈[0,1]로 치환한 분수함수가 구간에서 증가함을 확인해 양 끝값으로 최대·최소를 구하는 문항이다.",
    "primaryMethod": "sin x=t∈[0,1]로 치환해 표준형 -9/(t-3)-4로 고쳐 양 끝값 t=0, 1을 대입한다.",
    "decisiveStep": "유리함수 -9/(t-3)-4가 [0, 1]에서 점근선 t=3 왼쪽에 있어 단조증가함을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "정의역제한",
        "src": "stem",
        "quote": "0 <= x <= π/2"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-108"
  },
  {
    "id": 14,
    "sourceQid": "P178-Q14",
    "sourceLocation": "P178 #14",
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
    "category": "로그함수의 활용",
    "tags": [
      "지수함수",
      "로그함수",
      "교점위치"
    ],
    "content": "두 함수 $y = |2^x - 2|$, $y = \\log_3(x + k)$ ($k > 0$)의 그래프의 교점의 $x$좌표를 각각 $x_1$, $x_2$ ($x_1 < x_2$)라 할 때, $x_1 < 0$, $1 < x_2 < 2$가 성립하도록 하는 모든 실수 $k$의 값의 범위는?",
    "choices": [
      "$1 < k < 3$",
      "$2 < k < 5$",
      "$2 < k < 7$",
      "$3 < k < 6$",
      "$3 < k < 7$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = |2^x - 2|$의 그래프는 세 점 $(0,\\, 1)$, $(1,\\, 0)$, $(2,\\, 2)$를 지난다.\n$f(x) = \\log_3(x + k)$ ($k > 0$)라 할 때, $x_1 < 0$이고 $1 < x_2 < 2$이려면 $f(0) > 1$이고 $f(2) < 2$이어야 한다.\n(i) $f(0) > 1$에서 $\\log_3 k > 1 \\implies k > 3$ …… ㉠\n(ii) $f(2) < 2$에서 $\\log_3(2 + k) < 2 \\implies 2 + k < 9 \\implies k < 7$ …… ㉡\n㉠, ㉡의 공통부분을 구하면 $3 < k < 7$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        3
      ],
      "yRange": [
        -1,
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
          "expr": "abs(2^x - 2)",
          "domain": [
            -2.8,
            2.4
          ],
          "style": "solid",
          "label": "y=|2^x-2|"
        },
        {
          "expr": "log(x+5)/log(3)",
          "domain": [
            -2.8,
            2.8
          ],
          "style": "solid",
          "label": "y=log_3(x+k)"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "(0,1)"
        },
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        },
        {
          "x": 2,
          "y": 2,
          "style": "filled",
          "label": "(2,2)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 x=0, x=2에서의 두 함수 함숫값 대소 비교로 k 범위를 구하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수와 로그함수의 두 교점 x1<0, 1<x2<2 조건을 경계 함숫값 부등식 f(0)>1, f(2)<2로 바꾸어 푸는 문항이다.",
    "primaryMethod": "y=|2^x-2|가 지나는 (0,1), (2,2)와 f(0)>1, f(2)<2를 비교해 k의 범위를 구한다.",
    "decisiveStep": "두 교점의 위치 조건 x1<0, 1<x2<2를 함숫값 조건 f(0)>1, f(2)<2로 번역하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [
      {
        "term": "경계조건",
        "src": "solution",
        "quote": "f(0)>1, f(2)<2"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  },
  {
    "id": 15,
    "sourceQid": "P178-Q15",
    "sourceLocation": "P178 #15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수의 뜻",
    "tags": [
      "단위원",
      "호의길이",
      "부등식"
    ],
    "content": "원 $x^2 + y^2 = 1$ 위에 있으면서 제$2$사분면에 있는 점 $\\mathrm{P}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$ ($\\dfrac{\\pi}{2} < \\theta < \\pi$)라 할 때, 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $\\mathrm{O}$는 원점이다.)\n\n[보기]\nㄱ. $\\cos\\theta > \\dfrac{\\pi}{2} - \\theta$\nㄴ. $\\sin\\theta - \\cos\\theta > \\dfrac{\\pi}{2}$\nㄷ. $\\sin\\theta\\cos\\theta > \\theta - \\pi$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$\\mathrm{P}(\\cos\\theta,\\, \\sin\\theta)$이고 제$2$사분면의 점이므로 $-1 < \\cos\\theta < 0$, $0 < \\sin\\theta < 1$이다.\nㄱ. 점 $\\mathrm{P}$에서 $y$축에 내린 수선의 발을 $\\mathrm{R}$, $\\mathrm{A}(0,\\, 1)$이라 하면 $\\overline{\\mathrm{PR}} = -\\cos\\theta < \\overline{\\mathrm{AP}} < (\\text{호 }\\mathrm{AP}\\text{의 길이}) = \\theta - \\dfrac{\\pi}{2}$이므로 $\\cos\\theta > \\dfrac{\\pi}{2} - \\theta$이다. (참)\nㄴ. 점 $\\mathrm{P}$에서 $x$축에 내린 수선의 발을 $\\mathrm{Q}$, $\\mathrm{B}(-1,\\, 0)$이라 하면 $\\overline{\\mathrm{PQ}} = \\sin\\theta < (\\text{호 }\\mathrm{PB}\\text{의 길이}) = \\pi - \\theta$이다. ㄱ의 $-\\cos\\theta < \\theta - \\dfrac{\\pi}{2}$와 더하면 $\\sin\\theta - \\cos\\theta < \\dfrac{\\pi}{2}$이므로 $\\sin\\theta - \\cos\\theta > \\dfrac{\\pi}{2}$는 거짓이다.\nㄷ. $(\\triangle\\mathrm{OPQ}\\text{의 넓이}) = -\\dfrac{1}{2}\\sin\\theta\\cos\\theta < (\\text{부채꼴 }\\mathrm{POB}\\text{의 넓이}) = \\dfrac{1}{2}(\\pi - \\theta)$이므로 $\\sin\\theta\\cos\\theta > \\theta - \\pi$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.3,
        1.3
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
          "expr": "sqrt(1 - x^2)",
          "domain": [
            -1,
            1
          ],
          "style": "solid",
          "label": "x^2+y^2=1"
        },
        {
          "expr": "-sqrt(1 - x^2)",
          "domain": [
            -1,
            1
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            0
          ],
          "to": [
            -0.707,
            0.707
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": -0.707,
          "y": 0.707,
          "style": "filled",
          "label": "P"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단위원 위 제2사분면 점 P에서 선분·삼각형과 호·부채꼴 크기를 비교하는 기하 추론 풀이"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단위원의 제2사분면에서 선분 길이<호의 길이, 삼각형 넓이<부채꼴 넓이의 기하 부등식을 이용해 세 명제를 판별하는 고난도 문항이다.",
    "primaryMethod": "단위원에서 -cosθ<θ-π/2, sinθ<π-θ, (-1/2)sinθcosθ<(1/2)(π-θ)의 기하 대소를 적용한다.",
    "decisiveStep": "대수적 계산 대신 단위원의 호 길이와 부채꼴 넓이 비교로 ㄱ, ㄴ, ㄷ을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "범위",
        "src": "stem",
        "quote": "π/2 < θ < π"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_097",
    "rpmPrimaryRecordId": "H2-M1-RPM-097"
  },
  {
    "id": 16,
    "sourceQid": "P178-Q16",
    "sourceLocation": "P178 #16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그의 성질",
    "tags": [
      "지수로그",
      "무리수판별",
      "합답형"
    ],
    "content": "등식 $3^a = 5^b$을 만족시키는 양의 실수 $a$, $b$에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은?\n\n[보기]\nㄱ. $\\dfrac{b}{a}$는 무리수이다.\nㄴ. $\\dfrac{1}{a} + \\dfrac{1}{b}$은 항상 무리수이다.\nㄷ. $(4a - 1)(4b - 1) = 1$일 때, $3^a \\times 5^b = \\sqrt{15}$이다.",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $3^a = 5^b$에서 $3 = 5^{\\frac{b}{a}}$이므로 $\\dfrac{b}{a} = \\log_5 3$이다. 만약 $\\log_5 3 = \\dfrac{n}{m}$ ($m, n$은 서로소인 자연수)이라 하면 $5^n = 3^m$이 되어 소인수분해의 유일성에 모순이므로 $\\dfrac{b}{a}$는 무리수이다. (참)\nㄴ. [반례] $3^a = 5^b = \\sqrt{15}$이면 $a = \\log_3 \\sqrt{15}$, $b = \\log_5 \\sqrt{15}$이므로\n$$\\dfrac{1}{a} + \\dfrac{1}{b} = \\log_{\\sqrt{15}} 3 + \\log_{\\sqrt{15}} 5 = \\log_{\\sqrt{15}} 15 = 2$$\n로 유리수이다. (거짓)\nㄷ. $(4a - 1)(4b - 1) = 1$에서 $16ab - 4a - 4b = 0 \\implies 4ab = a + b \\implies \\dfrac{1}{a} + \\dfrac{1}{b} = 4$이다.\n$3^a = 5^b = k$ ($k > 1$)라 하면 $\\dfrac{1}{a} + \\dfrac{1}{b} = \\log_k 3 + \\log_k 5 = \\log_k 15 = 4$이므로 $k^4 = 15$, 즉 $3^a \\times 5^b = k^2 = \\sqrt{15}$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 등식 3^a=5^b의 유리수·무리수 판정 및 식 변형 합답형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그 정의와 밑변환, 반례 제시로 ㄱ, ㄴ, ㄷ을 판별하는 풀이"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3^a=5^b를 로그로 변환해 무리수 판정, 반례 구성, 1/a+1/b=4 조건 처리를 모두 묻는 합답형 문항이다.",
    "primaryMethod": "b/a=log_5 3의 무리수성, k=√15 반례, (4a-1)(4b-1)=1의 역수합 변환으로 ㄱ, ㄴ, ㄷ을 판별한다.",
    "decisiveStep": "(4a-1)(4b-1)=1을 전개해 1/a+1/b=4를 얻고 k=3^a=5^b로 치환해 log_k 15=4를 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "양의 실수 a, b"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 17,
    "sourceQid": "P179-Q17",
    "sourceLocation": "P179 #17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수방정식",
    "tags": [
      "지수방정식",
      "미지수가밑"
    ],
    "content": "$x > 0$일 때, 방정식 $x^{2x^2 - 1} = x^{4x + 15}$의 모든 실근의 합을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "(i) $x = 1$일 때: $1^{2 - 1} = 1^{4 + 15} = 1$이므로 $x = 1$은 주어진 방정식의 근이다.\n(ii) $0 < x < 1$ 또는 $x > 1$일 때: 밑이 같으므로 지수가 같아야 한다.\n$$2x^2 - 1 = 4x + 15 \\implies 2x^2 - 4x - 16 = 0 \\implies x^2 - 2x - 8 = 0$$\n$$(x + 2)(x - 4) = 0$$\n$x > 0$이므로 $x = 4$이다.\n(i), (ii)에서 방정식의 실근은 $x = 1$ 또는 $x = 4$이므로 모든 실근의 합은 $1 + 4 = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑에 미지수 x가 포함된 지수방정식 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=1인 경우와 x≠1인 경우로 나누어 이차방정식을 푸는 풀이"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 미지수 x>0인 지수방정식에서 x=1일 때와 x≠1일 때(지수 일치)로 경우 분류해 푸는 서술형 문항이다.",
    "primaryMethod": "x=1일 때 성립함을 먼저 확인하고 x≠1일 때 2x^2-1=4x+15를 풀어 양수 해를 구한다.",
    "decisiveStep": "밑 x=1인 경우를 빠뜨리지 않고 별도 경우로 검증하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      {
        "term": "양수",
        "src": "stem",
        "quote": "x > 0일 때"
      }
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_081",
    "rpmPrimaryRecordId": "H2-M1-RPM-081"
  },
  {
    "id": 18,
    "sourceQid": "P179-Q18",
    "sourceLocation": "P179 #18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서술형",
    "layoutTag": "full",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "상용로그",
    "tags": [
      "상용로그",
      "실생활활용"
    ],
    "content": "올해 $\\mathrm{A}$지역과 $\\mathrm{B}$지역의 인구는 각각 $12$만 명, $96$만 명이다. $\\mathrm{A}$지역의 인구는 매년 $15\\%$씩 증가하고, $\\mathrm{B}$지역의 인구는 매년 $15\\%$씩 감소한다고 할 때, $\\mathrm{A}$지역의 인구가 처음으로 $\\mathrm{B}$지역의 인구 이상이 되는 것은 $N$년 후이다. 자연수 $N$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $\\log 2 = 0.3$, $\\log 1.15 = 0.06$, $\\log 8.5 = 0.93$으로 계산한다.)",
    "choices": [],
    "answer": "$7$",
    "solution": "$n$년 후 $\\mathrm{A}$지역, $\\mathrm{B}$지역의 인구는 각각 $12 \\times 1.15^n$만 명, $96 \\times 0.85^n$만 명이다.\n$n$년 후 $\\mathrm{A}$지역의 인구가 $\\mathrm{B}$지역의 인구 이상이 된다고 하면\n$$12 \\times 1.15^n \\ge 96 \\times 0.85^n \\implies 1.15^n \\ge 8 \\times 0.85^n$$\n양변에 상용로그를 취하면\n$$n\\log 1.15 \\ge \\log 2^3 + n\\log 0.85 \\implies n(\\log 1.15 - \\log 0.85) \\ge 3\\log 2$$\n$$n \\ge \\dfrac{3\\log 2}{\\log 1.15 - (\\log 8.5 - 1)} = \\dfrac{3 \\times 0.3}{0.06 - (0.93 - 1)} = \\dfrac{0.9}{0.13} = 6.92\\cdots$$\n따라서 $\\mathrm{A}$지역의 인구가 처음으로 $\\mathrm{B}$지역의 인구 이상이 되는 것은 $7$년 후이므로 $N = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인구 증감 비율 조건이 텍스트로 주어진 상용로그 부등식 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식에 상용로그를 취해 일차부등식으로 자연수 N을 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매년 15% 증감 모델로 지수부등식을 세운 뒤 상용로그를 취해 최소 자연수 N을 구하는 서술형 문항이다.",
    "primaryMethod": "12×1.15^n ≥ 96×0.85^n에 상용로그를 취해 n ≥ 0.9/0.13을 계산한다.",
    "decisiveStep": "log 0.85 = log 8.5 - 1 = -0.07을 이용해 분모 log1.15 - log0.85 = 0.13을 구하는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 19,
    "sourceQid": "P179-Q19",
    "sourceLocation": "P179 #19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "거듭제곱근",
    "tags": [
      "거듭제곱근",
      "이차부등식",
      "실근개수"
    ],
    "content": "$x^2 - 2x - 15$의 세제곱근 중 실수인 것의 개수를 $f(x)$, 네제곱근 중 실수인 것의 개수를 $g(x)$라 할 때, $f(x) \\ge g(x)$를 만족시키는 모든 정수 $x$의 개수를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$9$",
    "solution": "$x^2 - 2x - 15 = (x + 3)(x - 5)$이므로\n- $x^2 - 2x - 15 > 0 \\iff x < -3$ 또는 $x > 5$\n- $x^2 - 2x - 15 = 0 \\iff x = -3$ 또는 $x = 5$\n- $x^2 - 2x - 15 < 0 \\iff -3 < x < 5$\n(i) 세제곱근 중 실수인 것은 항상 $1$개이므로 모든 실수 $x$에 대하여 $f(x) = 1$이다.\n(ii) 네제곱근 중 실수인 것의 개수 $g(x)$는 양수일 때 $2$, $0$일 때 $1$, 음수일 때 $0$이므로\n$$g(x) = \\begin{cases} 2 & (x < -3 \\text{ 또는 } x > 5) \\\\ 1 & (x = -3 \\text{ 또는 } x = 5) \\\\ 0 & (-3 < x < 5) \\end{cases}$$\n따라서 $f(x) \\ge g(x)$가 성립하는 실수 $x$의 범위는 $-3 \\le x \\le 5$이므로 정수 $x$는 $-3, -2, \\dots, 4, 5$의 $9$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 세제곱근·네제곱근 실근 개수 비교 서술형 문항"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x)=1 상수와 g(x)의 부호별 조각함수를 비교해 범위를 구하는 풀이"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱근 실수 개수 f(x)=1과 네제곱근 실수 개수 g(x)의 부호별 값(2, 1, 0)을 비교해 이차부등식을 푸는 서술형 문항이다.",
    "primaryMethod": "f(x)=1임을 확인하고 g(x)≤1이 되는 조건 x^2-2x-15≤0을 푼다.",
    "decisiveStep": "g(x)≤1이 성립하려면 x^2-2x-15≤0이어야 함을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "problemTypeKey": "PT_H22A_01_ROOT_REAL",
    "templateKey": "TPL_H22A_01_ROOT_REAL_068",
    "rpmPrimaryRecordId": "H2-M1-RPM-068"
  },
  {
    "id": 20,
    "sourceQid": "P179-Q20",
    "sourceLocation": "P179 #20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수의 활용",
    "tags": [
      "지수함수",
      "로그함수",
      "역함수대칭",
      "사각형넓이"
    ],
    "content": "두 곡선 $y = a^{x-1}$, $y = \\log_a(x - 1)$가 직선 $y = -x + 7$과 만나는 두 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 할 때, $\\overline{\\mathrm{AB}} = 2\\sqrt{2}$이다. 곡선 $y = \\log_a(x - 1)$가 $x$축과 만나는 점을 $\\mathrm{C}$, 곡선 $y = a^{x-1}$이 $y$축과 만나는 점을 $\\mathrm{D}$라 하고, 사각형 $\\mathrm{ADCB}$의 넓이를 $S$라 하자. $4S$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $a > 1$)",
    "choices": [],
    "answer": "$37$",
    "solution": "두 함수 $y = a^{x-1}$, $y = \\log_a(x - 1)$은 $y = a^x$, $y = \\log_a x$를 각각 $x$축 방향으로 $1$만큼 평행이동한 것이므로 직선 $y = x - 1$에 대하여 대칭이다.\n직선 $y = x - 1$과 $y = -x + 7$의 교점 $\\mathrm{M}$은 $(4,\\, 3)$이고, $\\overline{\\mathrm{AB}} = 2\\sqrt{2}$이므로 $\\overline{\\mathrm{AM}} = \\overline{\\mathrm{BM}} = \\sqrt{2}$에서 $\\mathrm{A}(3,\\, 4)$, $\\mathrm{B}(5,\\, 2)$이다.\n곡선 $y = a^{x-1}$이 점 $\\mathrm{A}(3,\\, 4)$를 지나므로 $a^2 = 4$, $a > 1$에서 $a = 2$이다.\n따라서 $\\mathrm{C}(2,\\, 0)$, $\\mathrm{D}\\left(0,\\, \\dfrac{1}{2}\\right)$이고, 사각형 $\\mathrm{ADCB}$의 넓이 $S$는\n$$\\begin{aligned}S &= \\triangle\\mathrm{ADC} + \\triangle\\mathrm{ACB} \\\\ &= \\dfrac{1}{2}\\left|3 \\times \\dfrac{1}{2} + 0 + 2 \\times \\left(4 - \\dfrac{1}{2}\\right)\\right| + \\dfrac{1}{2} \\times 2\\sqrt{2} \\times \\dfrac{|2 + 0 - 7|}{\\sqrt{2}} \\\\ &= \\dfrac{17}{4} + 5 = \\dfrac{37}{4}\\end{aligned}$$\n그러므로 $4S = 4 \\times \\dfrac{37}{4} = 37$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        8
      ],
      "yRange": [
        -1,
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
          "expr": "2^(x-1)",
          "domain": [
            -0.8,
            3.9
          ],
          "style": "solid",
          "label": "y=a^{x-1}"
        },
        {
          "expr": "log(x-1)/log(2)",
          "domain": [
            1.3,
            7.5
          ],
          "style": "solid",
          "label": "y=log_a(x-1)"
        },
        {
          "expr": "-x+7",
          "domain": [
            0,
            7.2
          ],
          "style": "solid",
          "label": "y=-x+7"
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
            2,
            0
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            2,
            0
          ],
          "to": [
            5,
            2
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            0.5
          ],
          "to": [
            3,
            4
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 3,
          "y": 4,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 5,
          "y": 2,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 0,
          "y": 0.5,
          "style": "filled",
          "label": "D"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭축 y=x-1로 네 꼭짓점 A, B, C, D의 좌표를 확정해 사각형 넓이를 계산하는 풀이"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 역함수 대칭축 y=x-1과 AB=2√2로 A, B 좌표를 구해 a=2를 찾고 사각형 넓이를 두 삼각형으로 분할해 구하는 킬러 서술형 문항이다.",
    "primaryMethod": "대칭축 y=x-1과 y=-x+7의 교점 M(4,3)에서 A(3,4), B(5,2)를 구해 a=2를 확정하고 △ADC+△ACB를 계산한다.",
    "decisiveStep": "x축 평행이동 1만큼으로 인해 대칭축이 y=x가 아닌 y=x-1임을 정확히 세우는 단계",
    "crossConceptKeys": [
      "H22-A-02"
    ],
    "conditionKeys": [
      {
        "term": "대칭성",
        "src": "solution",
        "quote": "직선 y=x-1에 대하여 대칭"
      }
    ],
    "integrationPattern": "CONCEPT_BLEND",
    "hold": false,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-094"
  }
];
