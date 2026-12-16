window.examTitle = "백발백중_대수_지수함수_P055-058_유사";
window.examDisplayTitle = "백발백중_대수_지수함수_P055-058_유사";
window.examMeta = {
  "stem": "백발백중_대수_지수함수_P055-058_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P055-058",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 22,
  "generatedAt": "2026-11-29",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P055-Q06",
    "sourceLocation": "P055 #06",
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
    "content": "두 곡선 $y = 2^{x+m}$, $y = 2^{-x}$이 $y$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 15$일 때, 상수 $m$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "두 곡선 $y = 2^{x+m}$, $y = 2^{-x}$에 $x = 0$을 각각 대입하면 $$\\mathrm{A}\\left(0, 2^m\\right), \\quad \\mathrm{B}\\left(0, 2^0\\right) = \\mathrm{B}(0, 1)$$ 이다. $\\overline{\\mathrm{AB}} = 15$이므로 $$\\overline{\\mathrm{AB}} = \\left|2^m - 1\\right| = 15$$ 이때 모든 실수 $m$에 대하여 $2^m > 0$이므로 $2^m - 1 > -1$이다. 따라서 $$\\begin{aligned} 2^m - 1 &= 15 \\\\ 2^m &= 16 = 2^4 \\ \\therefore  m &= 4 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수에 x=0을 대입하여 y절편 사이의 거리를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y절편 A(0, 2^m), B(0, 1)로부터 |2^m-1|=15를 풀어 m=4를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수의 y절편 좌표를 구해 선분의 길이 조건으로 미정계수를 결정하는 2단계 기본 문항이다.",
    "primaryMethod": "두 지수함수에 x=0을 대입해 y절편 A(0, 2^m), B(0, 1)을 구하고 |2^m-1|=15 및 2^m>0에서 2^m=16, m=4를 얻는다.",
    "decisiveStep": "2^m > 0 조건으로부터 |2^m - 1| = 15에서 2^m - 1 = -15를 배제하고 2^m = 16을 도출하는 단계",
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
    "sourceQid": "P055-Q07",
    "sourceLocation": "P055 #07",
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
    "content": "세 수 $A = \\left(3^{0.3}\\right)^3$, $B = \\sqrt[4]{27}$, $C = 7^{\\log_7 3}$의 대소 관계는?",
    "choices": [
      "$B < A < C$",
      "$A < B < C$",
      "$A < C < B$",
      "$B < C < A$",
      "$C < B < A$"
    ],
    "answer": "①",
    "solution": "세 수 $A$, $B$, $C$를 모두 밑이 $3$인 거듭제곱으로 나타내면 $$\\begin{aligned} A &= \\left(3^{0.3}\\right)^3 = 3^{0.9} \\[4pt] B &= \\sqrt[4]{27} = \\sqrt[4]{3^3} = 3^{\\frac{3}{4}} = 3^{0.75} \\[4pt] C &= 7^{\\log_7 3} = 3^1 \\end{aligned}$$ 이다. 이때 $$0.75 < 0.9 < 1$$ 이고 함수 $y = 3^x$은 밑이 $3 > 1$이므로 지수가 클수록 그 값이 크다. 따라서 $$3^{0.75} < 3^{0.9} < 3^1 \\implies B < A < C$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 수 A, B, C의 밑을 3으로 통일해 크기를 비교하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A=3^0.9, B=3^0.75, C=3^1로 변환해 지수의 대소를 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙과 로그의 성질로 세 수의 밑을 통일한 뒤 지수함수의 증가 성질로 대소를 비교하는 2단계 기본 문항이다.",
    "primaryMethod": "세 수를 A=3^0.9, B=3^0.75, C=3^1로 밑을 3으로 통일하고 밑 3>1인 지수함수의 증가 성질로 B<A<C를 판별한다.",
    "decisiveStep": "거듭제곱근과 로그의 성질을 이용해 세 수를 밑이 3인 거듭제곱으로 통일하는 단계",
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
    "id": 3,
    "sourceQid": "P055-Q08",
    "sourceLocation": "P055 #08",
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
    "content": "정의역이 ${x \\mid -1 \\le x \\le 1}$인 함수 $y = 3^{x+2} + k$의 최솟값이 $5$일 때, 최댓값은 $M$이다. $k + M$의 값은? (단, $k$는 상수이다.)",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "④",
    "solution": "함수 $y = 3^{x+2} + k$는 밑이 $3 > 1$이므로 $x$의 값이 증가하면 $y$의 값도 증가한다. 따라서 정의역 ${x \\mid -1 \\le x \\le 1}$에서 $x = -1$일 때 최솟값 $5$를 갖고, $x = 1$일 때 최댓값 $M$을 갖는다. $$\\begin{aligned} x = -1\\text{일 때:}\\quad 3^{-1+2} + k &= 5 \\\\ 3 + k &= 5 \\implies k = 2 \\[4pt] x = 1\\text{일 때:}\\quad M &= 3^{1+2} + 2 = 27 + 2 = 29 \\end{aligned}$$ 따라서 $$k + M = 2 + 29 = 31$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단조증가하는 지수함수의 구간 양 끝점 함숫값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-1에서 k=2, x=1에서 M=29를 차례로 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 정의역에서 단조증가하는 지수함수의 최솟값 조건으로 상수를 구하고 최댓값을 계산하는 2단계 기본 문항이다.",
    "primaryMethod": "밑이 3>1인 증가함수이므로 x=-1에서 최솟값 3+k=5(k=2)를 구하고 x=1에서 최댓값 M=27+2=29를 구해 k+M=31을 얻는다.",
    "decisiveStep": "밑이 3>1이므로 구간 [-1, 1]의 왼쪽 끝점 x=-1에서 최솟값, 오른쪽 끝점 x=1에서 최댓값을 가짐을 적용하는 단계",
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
    "sourceQid": "P055-Q09",
    "sourceLocation": "P055 #09",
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
    "content": "정의역이 ${x \\mid 1 \\le x \\le 5}$인 함수 $y = 3^{x^2 - 6x + 10} + 4$의 최솟값은?",
    "choices": [
      "$5$",
      "$7$",
      "$10$",
      "$13$",
      "$31$"
    ],
    "answer": "②",
    "solution": "함수 $y = 3^{x^2 - 6x + 10} + 4$는 밑이 $3 > 1$이므로 지수 $f(x) = x^2 - 6x + 10$이 최소일 때 함수 $y$도 최솟값을 갖는다. $$f(x) = x^2 - 6x + 10 = (x - 3)^2 + 1$$ 이므로 $1 \\le x \\le 5$에서 $f(x)$는 $x = 3$일 때 최솟값 $1$을 갖는다. 따라서 주어진 함수의 최솟값은 $$3^1 + 4 = 7$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수가 이차식인 지수함수의 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 f(x)=(x-3)^2+1의 꼭짓점 x=3에서 최솟값 3^1+4=7을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수가 이차식인 합성 지수함수에서 이차함수의 꼭짓점을 찾아 최솟값을 구하는 2단계 문항이다.",
    "primaryMethod": "지수 f(x)=x^2-6x+10=(x-3)^2+1이 구간 [1, 5] 내의 꼭짓점 x=3에서 최솟값 1을 가짐을 이용해 함수의 최솟값 3^1+4=7을 구한다.",
    "decisiveStep": "지수 이차식 x^2-6x+10을 (x-3)^2+1로 완전제곱식 변형하여 구간 [1, 5]에서 최솟값이 1임을 확인하는 단계",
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
    "id": 5,
    "sourceQid": "P055-Q10",
    "sourceLocation": "P055 #10",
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
    "content": "정의역이 ${x \\mid 1 \\le x \\le 3}$인 함수 $y = 2^{2x} - 3 \\times 2^{x+1} + 12$의 최댓값과 최솟값의 합은?",
    "choices": [
      "$23$",
      "$25$",
      "$27$",
      "$29$",
      "$31$"
    ],
    "answer": "⑤",
    "solution": "$2^x = t$로 놓으면 $1 \\le x \\le 3$에서 밑이 $2 > 1$이므로 $$2^1 \\le t \\le 2^3 \\implies 2 \\le t \\le 8$$ 이다. 주어진 함수를 $t$에 대한 식으로 나타내면 $$\\begin{aligned} y &= (2^x)^2 - 6 \\times 2^x + 12 \\\\ &= t^2 - 6t + 12 = (t - 3)^2 + 3 \\end{aligned}$$ 이므로 $2 \\le t \\le 8$에서\n\n\n* $t = 3$일 때 최솟값 $m = 3$\n* $t = 8$일 때 최댓값 $M = (8 - 3)^2 + 3 = 28$ 을 갖는다. 따라서 최댓값과 최솟값의 합은 $$28 + 3 = 31$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환을 통해 이차함수의 최대·최소를 구하는 수식형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0,
        9
      ],
      "yRange": [
        0,
        32
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(x - 3)^2 + 3",
          "domain": [
            2,
            8
          ],
          "style": "solid",
          "label": "y=(t-3)^2+3"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 3,
          "style": "dashed",
          "label": "t=3"
        }
      ],
      "points": [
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
        },
        {
          "x": 8,
          "y": 28,
          "style": "filled",
          "label": "(8, 28)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수식 치환 시 변역을 재설정하고 이차함수의 대칭축과 경곗값에서 최대·최소를 구하는 3단계 문항이다.",
    "primaryMethod": "2^x=t(2<=t<=8)로 치환하여 y=(t-3)^2+3으로 변형한 뒤 t=3에서 최솟값 3, t=8에서 최댓값 28을 구해 합 31을 얻는다.",
    "decisiveStep": "1<=x<=3에서 치환 변수 t=2^x의 범위를 2<=t<=8로 제한하고 대칭축 t=3이 구간 내부에 있음을 확인하는 단계",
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
    "id": 6,
    "sourceQid": "P055-Q11",
    "sourceLocation": "P055 #11",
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
    "content": "함수 $y = 9^x + 3^{8-2x}$의 최솟값은?",
    "choices": [
      "$162$",
      "$180$",
      "$216$",
      "$243$",
      "$324$"
    ],
    "answer": "①",
    "solution": "모든 실수 $x$에 대하여 $9^x = 3^{2x} > 0$, $3^{8-2x} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$\\begin{aligned} y &= 3^{2x} + 3^{8-2x} \\[4pt] &\\ge 2\\sqrt{3^{2x} \\times 3^{8-2x}} \\[4pt] &= 2\\sqrt{3^8} = 2 \\times 3^4 = 162 \\end{aligned}$$ 이다. (단, 등호는 $3^{2x} = 3^{8-2x}$, 즉 $x = 2$일 때 성립한다.) 따라서 주어진 함수의 최솟값은 **$162$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱이 일정한 두 양수 지수항의 합에 산술·기하평균을 적용하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3^(2x) + 3^(8-2x) >= 2*sqrt(3^8) = 162를 유도하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 통일해 두 지수항의 곱이 일정함을 발견하고 산술·기하평균으로 최솟값을 구하는 3단계 문항이다.",
    "primaryMethod": "9^x = 3^(2x) > 0, 3^(8-2x) > 0에 산술평균과 기하평균의 관계를 적용하여 최솟값 2*sqrt(3^8) = 162를 구한다.",
    "decisiveStep": "9^x = 3^(2x)로 밑을 3으로 맞추면 두 양수 항 3^(2x)와 3^(8-2x)의 곱이 상수 3^8이 됨을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 7,
    "sourceQid": "P056-Q12",
    "sourceLocation": "P056 #12",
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
    "content": "함수 $y = 9^x + 9^{-x} - 4\\left(3^x + 3^{-x}\\right) + 5$의 최솟값은?",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$3^x + 3^{-x} = t$로 놓으면 $3^x > 0$, $3^{-x} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$t = 3^x + 3^{-x} \\ge 2\\sqrt{3^x \\times 3^{-x}} = 2 \\quad (\\text{단, 등호는 } x = 0\\text{일 때 성립})$$ 이다. 또, $$9^x + 9^{-x} = \\left(3^x + 3^{-x}\\right)^2 - 2 = t^2 - 2$$ 이므로 주어진 함수를 $t$에 대한 식으로 나타내면 $$\\begin{aligned} y &= (t^2 - 2) - 4t + 5 \\\\ &= t^2 - 4t + 3 = (t - 2)^2 - 1 \\end{aligned}$$ 따라서 $t \\ge 2$에서 $t = 2$일 때 최솟값 **$-1$**을 갖는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "3^x+3^(-x)=t 치환과 곱셈공식 변형으로 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t>=2 범위에서 y=(t-2)^2-1의 꼭짓점 t=2에서 최솟값 -1을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 지수항의 합을 치환할 때 산술·기하평균에 의한 t>=2 변역과 곱셈공식 변형을 결합하는 3단계 문항이다.",
    "primaryMethod": "3^x+3^(-x)=t(t>=2)로 치환하고 9^x+9^(-x)=t^2-2를 대입해 y=(t-2)^2-1로 정리한 뒤 t=2에서 최솟값 -1을 구한다.",
    "decisiveStep": "산술·기하평균으로 치환 변수 t = 3^x + 3^(-x) >= 2의 변역을 설정하고 9^x + 9^(-x) = t^2 - 2로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 8,
    "sourceQid": "P056-Q13",
    "sourceLocation": "P056 #13",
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
    "content": "방정식 $9^{x-1} = 3^{-x^2 + 3x + 2}$의 모든 실근의 합은?",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "좌변의 밑을 $3$으로 바꾸면 $9^{x-1} = \\left(3^2\\right)^{x-1} = 3^{2x-2}$이므로 $$3^{2x-2} = 3^{-x^2 + 3x + 2}$$ 양변의 밑이 $3$으로 같으므로 지수를 비교하면 $$\\begin{aligned} 2x - 2 &= -x^2 + 3x + 2 \\\\ x^2 - x - 4 &= 0 \\end{aligned}$$ 이 이차방정식의 판별식 $D = (-1)^2 - 4 \\times 1 \\times (-4) = 17 > 0$이므로 서로 다른 두 실근을 갖는다. 따라서 이차방정식의 근과 계수의 관계에 의하여 모든 실근의 합은 **$1$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양변의 밑을 3으로 통일해 지수를 비교하는 지수방정식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2x-2 = -x^2+3x+2에서 x^2-x-4=0의 두 실근의 합을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 통일해 지수에 대한 이차방정식을 유도하고 근과 계수의 관계로 실근의 합을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "좌변을 3^(2x-2)로 고쳐 지수를 비교한 이차방정식 x^2-x-4=0(D=17>0)에서 근과 계수의 관계로 모든 실근의 합 1을 구한다.",
    "decisiveStep": "9^(x-1) = 3^(2x-2)로 밑을 3으로 통일하여 지수끼리 같다는 이차방정식 x^2-x-4=0을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_081",
    "rpmPrimaryRecordId": "H2-M1-RPM-081"
  },
  {
    "id": 9,
    "sourceQid": "P056-Q14",
    "sourceLocation": "P056 #14",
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
    "content": "방정식 $3^x + 3^{5-x} = 84$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha + \\beta$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "주어진 방정식을 변형하면 $$3^x + \\dfrac{243}{3^x} = 84$$ 이다. $3^x = t$ ($t > 0$)로 놓으면 양변에 $t$를 곱하여 정리할 때 $$\\begin{aligned} t^2 - 84t + 243 &= 0 \\\\ (t - 3)(t - 81) &= 0 \\implies t = 3;\\text{ 또는 }; t = 81 \\end{aligned}$$ 이다. $3^x = 3^1$ 또는 $3^x = 3^4$에서 두 근은 $1$, $4$이므로 $$\\alpha + \\beta = 1 + 4 = 5$$ (다른 풀이: $t$에 대한 이차방정식의 두 양근이 $3^\\alpha$, $3^\\beta$이므로 근과 계수의 관계에 의하여 $3^\\alpha \\times 3^\\beta = 3^{\\alpha + \\beta} = 243 = 3^5 \\implies \\alpha + \\beta = 5$)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "3^x=t 치환으로 두 근의 합을 구하는 지수방정식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t^2-84t+243=0에서 3^(alpha+beta)=243=3^5를 이용해 alpha+beta=5를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 형태의 지수항이 포함된 지수방정식을 이차방정식으로 치환해 두 근의 합을 구하는 3단계 문항이다.",
    "primaryMethod": "3^x=t(t>0)로 치환하여 얻은 이차방정식 t^2-84t+243=0에서 두 근 t=3, 81(x=1, 4)을 구해 alpha+beta=5를 얻는다.",
    "decisiveStep": "3^(5-x) = 243 / 3^x으로 변형하고 3^x=t로 치환해 이차방정식 t^2-84t+243=0을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 10,
    "sourceQid": "P056-Q15",
    "sourceLocation": "P056 #15",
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
    "content": "연립방정식 $\\begin{cases} 2^{x-1} - 3^{y-2} = 5 \\\\ 2^x - 3^{y-1} = 7 \\end{cases}$의 실수해를 $x = \\alpha$, $y = \\beta$라 할 때, $\\alpha - \\beta$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$2^x = X$ ($X > 0$), $3^y = Y$ ($Y > 0$)로 놓으면 주어진 연립방정식은 $$\\begin{cases} \\dfrac{1}{2}X - \\dfrac{1}{9}Y = 5 \\[6pt] X - \\dfrac{1}{3}Y = 7 \\end{cases} \\implies \\begin{cases} 9X - 2Y = 90 & \\cdots\\cdots; \\text{㉠} \\\\ 3X - Y = 21 & \\cdots\\cdots; \\text{㉡} \\end{cases}$$ 이다. $\\text{㉠} - 2 \\times \\text{㉡}$을 계산하면 $$3X = 48 \\implies X = 16$$ 이고, 이를 ㉡에 대입하면 $Y = 3 \\times 16 - 21 = 27$이다. $$\\begin{aligned} 2^x &= 16 = 2^4 \\implies \\alpha = 4 \\\\ 3^y &= 27 = 3^3 \\implies \\beta = 3 \\end{aligned}$$ 따라서 $$\\alpha - \\beta = 4 - 3 = 1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2^x=X, 3^y=Y 치환으로 푸는 지수 연립방정식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "9X-2Y=90, 3X-Y=21을 연립해 X=16(alpha=4), Y=27(beta=3)을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수항을 치환해 연립일차방정식을 풀고 원래의 지수해를 복원하는 3단계 문항이다.",
    "primaryMethod": "2^x=X, 3^y=Y로 치환하여 9X-2Y=90, 3X-Y=21을 연립해 X=16(alpha=4), Y=27(beta=3)을 구하고 alpha-beta=1을 얻는다.",
    "decisiveStep": "2^(x-1)=(1/2)X, 3^(y-2)=(1/9)Y, 3^(y-1)=(1/3)Y로 분리해 X, Y에 대한 연립일차방정식으로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 11,
    "sourceQid": "P056-Q16",
    "sourceLocation": "P056 #16",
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
    "content": "방정식 $x^{3x} = x^{x^2 - 10}$의 모든 실근의 합은? (단, $x > 0$)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "밑과 지수에 모두 미지수 $x$ ($x > 0$)가 있으므로 밑이 $1$인 경우와 지수가 같은 경우로 나누어 푼다.\n\n\n(i) 밑이 $1$인 경우 ($x = 1$) $x = 1$을 대입하면 좌변은 $1^3 = 1$, 우변은 $1^{-9} = 1$이므로 등식이 성립한다.\n\n\n(ii) 지수가 같은 경우 ($3x = x^2 - 10$) $$\\begin{aligned} x^2 - 3x - 10 &= 0 \\\\ (x - 5)(x + 2) &= 0 \\end{aligned}$$ 이때 $x > 0$이므로 $x = 5$이다.\n\n\n(i), (ii)에서 주어진 방정식의 모든 실근은 $x = 1$, $5$이므로 그 합은 $$1 + 5 = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 미지수인 지수방정식의 실근의 합을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=1인 경우와 3x=x^2-10(x=5)인 경우로 케이스를 분류하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑과 지수에 모두 미지수가 있는 지수방정식에서 밑이 1인 경우와 지수가 같은 경우를 분류하는 3단계 문항이다.",
    "primaryMethod": "밑이 1인 경우(x=1)와 지수가 같은 경우(3x=x^2-10에서 x>0이므로 x=5)로 케이스를 분류해 모든 실근의 합 1+5=6을 구한다.",
    "decisiveStep": "지수가 같은 조건 3x=x^2-10뿐만 아니라 밑이 1인 경우(x=1)도 항상 등식을 만족함을 누락 없이 분류하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BASE_VARIABLE_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_081",
    "rpmPrimaryRecordId": "H2-M1-RPM-081"
  },
  {
    "id": 12,
    "sourceQid": "P056-Q17",
    "sourceLocation": "P056 #17",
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
    "content": "방정식 $2^{2x} - 5 \\times 2^{x+1} + k = 0$의 서로 다른 두 실근의 합이 $4$일 때, 상수 $k$의 값은?",
    "choices": [
      "$8$",
      "$16$",
      "$20$",
      "$24$",
      "$32$"
    ],
    "answer": "②",
    "solution": "주어진 방정식의 서로 다른 두 실근을 $\\alpha$, $\\beta$라 하면 $\\alpha + \\beta = 4$이다. $2^x = t$ ($t > 0$)로 놓으면 주어진 방정식은 $$t^2 - 10t + k = 0$$ 이 되고, 이 이차방정식의 서로 다른 두 양의 실근은 $2^\\alpha$, $2^\\beta$이다. 따라서 이차방정식의 근과 계수의 관계에 의하여 $$k = 2^\\alpha \\times 2^\\beta = 2^{\\alpha + \\beta} = 2^4 = 16$$ (이때 $t^2 - 10t + 16 = (t - 2)(t - 8) = 0$에서 서로 다른 두 양근 $t = 2$, $8$을 가진다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환한 이차방정식의 근과 계수의 관계로 상수 k를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k = 2^alpha * 2^beta = 2^4 = 16을 유도하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수방정식 치환 시 원래 근의 합이 치환된 이차방정식의 두 양근의 곱으로 변환됨을 이용하는 3단계 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환한 이차방정식 t^2-10t+k=0의 두 양근이 2^alpha, 2^beta이므로 근과 계수의 관계로 k=2^(alpha+beta)=2^4=16을 구한다.",
    "decisiveStep": "원래 지수방정식의 두 실근의 합 alpha+beta=4가 치환된 이차방정식에서는 두 근 2^alpha, 2^beta의 곱 2^(alpha+beta)=k에 대응함을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 13,
    "sourceQid": "P057-Q18",
    "sourceLocation": "P057 #18",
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
    "content": "부등식 $2^{x^2 + 2} \\le 32 \\times 2^{2x}$을 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$2$",
      "$3$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "우변을 밑이 $2$인 거듭제곱으로 정리하면 $32 \\times 2^{2x} = 2^5 \\times 2^{2x} = 2^{2x+5}$이므로 $$2^{x^2 + 2} \\le 2^{2x + 5}$$ 이다. 밑이 $2 > 1$이므로 부등호의 방향이 그대로 유지되어 $$\\begin{aligned} x^2 + 2 &\\le 2x + 5 \\\\ x^2 - 2x - 3 &\\le 0 \\\\ (x + 1)(x - 3) &\\le 0 \\implies -1 \\le x \\le 3 \\end{aligned}$$ 따라서 이를 만족시키는 정수 $x$는 $-1$, $0$, $1$, $2$, $3$이므로 모든 정수 $x$의 값의 합은 $$(-1) + 0 + 1 + 2 + 3 = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 2로 통일해 이차부등식을 푸는 지수부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x^2-2x-3<=0에서 -1<=x<=3의 정수해 합 5를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변의 밑을 2로 통일하여 이차부등식을 유도하고 정수해의 합을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "우변을 2^(2x+5)로 정리하고 밑 2>1이므로 지수끼리 비교해 x^2-2x-3<=0(-1<=x<=3)을 풀어 정수 x의 합 5를 구한다.",
    "decisiveStep": "32 * 2^(2x) = 2^(2x+5)로 밑을 2로 통일한 뒤 밑 2>1이므로 부등호 방향을 유지해 이차부등식으로 바꾸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  },
  {
    "id": 14,
    "sourceQid": "P057-Q19",
    "sourceLocation": "P057 #19",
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
    "content": "연립부등식 $\\begin{cases} \\dfrac{1}{27} \\le \\left(\\dfrac{1}{3}\\right)^{x-3} \\[6pt] 4^x > \\sqrt[5]{64} \\times 2^x \\end{cases}$을 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식에서 $\\dfrac{1}{27} = \\left(\\dfrac{1}{3}\\right)^3$이므로 $$\\left(\\dfrac{1}{3}\\right)^3 \\le \\left(\\dfrac{1}{3}\\right)^{x-3}$$ 밑이 $0 < \\dfrac{1}{3} < 1$이므로 부등호의 방향이 반대로 바뀌어 $$3 \\ge x - 3 \\implies x \\le 6 \\quad \\cdots\\cdots; \\text{㉠}$$ 두 번째 부등식에서 $4^x = 2^{2x}$, $\\sqrt[5]{64} \\times 2^x = 2^{\\frac{6}{5}} \\times 2^x = 2^{x + \\frac{6}{5}}$이므로 $$2^{2x} > 2^{x + \\frac{6}{5}}$$ 밑이 $2 > 1$이므로 부등호의 방향이 유지되어 $$2x > x + \\dfrac{6}{5} \\implies x > \\dfrac{6}{5} \\quad \\cdots\\cdots; \\text{㉡}$$ ㉠, ㉡의 공통 범위는 $\\dfrac{6}{5} < x \\le 6$이므로 이를 만족시키는 정수 $x$는 $2$, $3$, $4$, $5$, $6$의 **$5$**개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수부등식으로 이루어진 연립부등식의 정수해 개수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x<=6과 x>6/5의 공통 범위 6/5 < x <= 6에서 정수 5개를 세는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1보다 작은 지수부등식과 1보다 큰 지수부등식을 각각 풀어 연립부등식의 정수해 개수를 구하는 3단계 문항이다.",
    "primaryMethod": "첫째 부등식(밑 1/3<1)에서 x<=6, 둘째 부등식(밑 2>1)에서 x>6/5를 구해 공통 범위 6/5<x<=6의 정수 2, 3, 4, 5, 6의 5개를 얻는다.",
    "decisiveStep": "밑이 1/3(<1)인 첫째 부등식에서는 부등호 방향을 반대로 바꾸고 밑이 2(>1)인 둘째 부등식에서는 부등호 방향을 유지하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  },
  {
    "id": 15,
    "sourceQid": "P057-Q20",
    "sourceLocation": "P057 #20",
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
    "content": "부등식 $4^x - 17 \\times 2^{x+1} + 64 < 0$을 만족시키는 모든 정수 $x$의 값의 곱은?",
    "choices": [
      "$6$",
      "$12$",
      "$18$",
      "$24$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$2^x = t$ ($t > 0$)로 놓으면 주어진 부등식은 $$\\begin{aligned} t^2 - 34t + 64 &< 0 \\\\ (t - 2)(t - 32) &< 0 \\\\ 2 &< t < 32 \\end{aligned}$$ 이다. $t = 2^x$을 다시 대입하면 $$2^1 < 2^x < 2^5$$ 이고, 밑이 $2 > 1$이므로 $$1 < x < 5$$ 따라서 이를 만족시키는 정수 $x$는 $2$, $3$, $4$이므로 모든 정수 $x$의 값의 곱은 $$2 \\times 3 \\times 4 = 24$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2^x=t 치환으로 푸는 지수부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(t-2)(t-32)<0에서 1<x<5의 정수 2, 3, 4의 곱 24를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^x=t 치환으로 이차부등식을 풀고 다시 지수로 환원해 정수해의 곱을 구하는 2단계 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환하여 (t-2)(t-32)<0(2<2^x<32)을 풀고 1<x<5를 만족시키는 정수 2, 3, 4의 곱 24를 구한다.",
    "decisiveStep": "2^x=t로 치환해 인수분해한 부등식 2 < t < 32를 다시 2^1 < 2^x < 2^5으로 환원하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_084",
    "rpmPrimaryRecordId": "H2-M1-RPM-084"
  },
  {
    "id": 16,
    "sourceQid": "P057-Q21",
    "sourceLocation": "P057 #21",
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
    "content": "모든 실수 $x$에 대하여 부등식 $9^x + 2 \\times 3^{x+1} + 5 + k \\ge 0$이 성립할 때, 상수 $k$의 최솟값은?",
    "choices": [
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "$3^x = t$로 놓으면 모든 실수 $x$에 대하여 $t > 0$이므로 주어진 조건은 $t > 0$인 모든 실수 $t$에 대하여 부등식 $$f(t) = t^2 + 6t + 5 + k \\ge 0$$ 이 성립하는 것과 같다. 이때 $$f(t) = (t + 3)^2 + k - 4$$ 이므로 이차함수 $y = f(t)$의 그래프의 축 $t = -3$은 $t > 0$의 왼쪽에 위치한다. 따라서 $t > 0$에서 $f(t)$는 증가하므로 $t > 0$인 모든 실수 $t$에 대하여 $f(t) \\ge 0$이 성립하려면 경곗값에서 $$f(0) = 5 + k \\ge 0 \\implies k \\ge -5$$ 이어야 한다. 그러므로 상수 $k$의 최솟값은 **$-5$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항상 성립하는 지수부등식의 상수 k의 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -5,
        3
      ],
      "yRange": [
        -5,
        16
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(x + 3)^2 - 9",
          "domain": [
            -5,
            0
          ],
          "style": "dashed",
          "label": ""
        },
        {
          "expr": "(x + 3)^2 - 9",
          "domain": [
            0,
            2
          ],
          "style": "solid",
          "label": "y=f(t) (t>0)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": -3,
          "style": "dotted",
          "label": "t=-3"
        }
      ],
      "points": [
        {
          "x": -3,
          "y": -9,
          "style": "filled",
          "label": "(-3, k-4)"
        },
        {
          "x": 0,
          "y": 0,
          "style": "hollow",
          "label": "(0, 5+k)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 치환 후 양수 정의역(t>0)과 이차함수의 대칭축(t=-3)의 위치 관계를 분석해 경곗값 조건을 도출하는 4단계 심화 문항이다.",
    "primaryMethod": "3^x=t(t>0)로 치환한 이차함수 f(t)=(t+3)^2+k-4의 대칭축 t=-3<0이므로 t>0에서 f(t)>=0이 성립할 조건 f(0)=5+k>=0으로부터 k의 최솟값 -5를 구한다.",
    "decisiveStep": "치환 변수 t=3^x>0의 범위에서 대칭축 t=-3이 정의역 왼쪽에 위치하므로 판별식이 아니라 경곗값 f(0)>=0 조건을 적용해야 함을 파악하는 단계",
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
    "id": 17,
    "sourceQid": "P057-Q22",
    "sourceLocation": "P057 #22",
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
    "content": "방사성 물질은 시간이 지남에 따라 일정한 비율로 붕괴된다. 질량이 $a$인 어떤 방사성 물질이 붕괴되기 시작하여 $t$년 후의 질량을 $g(t)$라 하면 $$g(t) = a p^{\\frac{t}{4}} \\quad (p > 0)$$ 과 같은 관계식이 성립한다고 한다. $20$년 후의 질량이 처음 질량의 $\\dfrac{1}{2}$이라 할 때, 처음 질량의 $\\dfrac{1}{32}$ 이하로 붕괴되는 데에는 최소 몇 년이 걸리는가?",
    "choices": [
      "$80$년",
      "$100$년",
      "$120$년",
      "$140$년",
      "$160$년"
    ],
    "answer": "②",
    "solution": "$20$년 후의 질량이 처음 질량 $a$의 $\\dfrac{1}{2}$이므로 $t = 20$을 대입하면 $$g(20) = a p^{\\frac{20}{4}} = a p^5 = \\dfrac{1}{2}a \\implies p^5 = \\dfrac{1}{2}$$ 이다. $t$년 후의 질량이 처음 질량의 $\\dfrac{1}{32}$ 이하가 되려면 $$\\begin{aligned} a p^{\\frac{t}{4}} &\\le \\dfrac{1}{32}a \\[4pt] \\left(p^5\\right)^{\\frac{t}{20}} &\\le \\left(\\dfrac{1}{2}\\right)^5 \\[4pt] \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{20}} &\\le \\left(\\dfrac{1}{2}\\right)^5 \\end{aligned}$$ 이때 밑이 $0 < \\dfrac{1}{2} < 1$이므로 부등호의 방향이 반대로 바뀌어 $$\\dfrac{t}{20} \\ge 5 \\implies t \\ge 100$$ 따라서 최소 $100$년이 걸린다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 방사성 붕괴 관계식에 조건을 대입해 푸는 문장제 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "p^5=1/2을 (p^5)^(t/20)<=(1/2)^5에 대입해 t>=100을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반감기 조건으로부터 거듭제곱 값을 구하고 지수부등식을 세워 최소 경과 시간을 구하는 3단계 활용 문항이다.",
    "primaryMethod": "g(20)=(1/2)a에서 p^5=1/2을 구하고 p^(t/4)=(p^5)^(t/20)=(1/2)^(t/20)<=(1/2)^5에서 t/20>=5(t>=100)를 얻는다.",
    "decisiveStep": "p^(t/4)을 (p^5)^(t/20)으로 변형하여 p^5=1/2을 대입하고 밑이 1/2인 지수부등식으로 바꾸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  },
  {
    "id": 18,
    "sourceQid": "P058-Q01",
    "sourceLocation": "P058 #01",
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
    "content": "함수 $f(x) = a^x$에 대하여 $y = f(x)$의 그래프가 두 점 $(p, m)$, $(q, n)$을 지날 때, $f(k) = m^2 n$을 만족시키는 상수 $k$의 값은? (단, $a > 0$, $a \\ne 1$)",
    "choices": [
      "$p + 2q$",
      "$2p - q$",
      "$p^2 + q$",
      "$2p + q$",
      "$2pq$"
    ],
    "answer": "④",
    "solution": "함수 $y = f(x)$의 그래프가 두 점 $(p, m)$, $(q, n)$을 지나므로 $$f(p) = a^p = m, \\quad f(q) = a^q = n$$ 이다. 따라서 $f(k) = m^2 n$에서 $$a^k = \\left(a^p\\right)^2 \\times a^q = a^{2p} \\times a^q = a^{2p + q}$$ 지수함수는 일대일함수이므로 $$k = 2p + q$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 함숫값과 지수법칙을 이용하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a^k = (a^p)^2 * a^q = a^(2p+q)에서 k=2p+q를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프 위의 두 점의 좌표를 지수함수에 대입하고 지수법칙으로 상수를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "a^p=m, a^q=n을 f(k)=m^2*n에 대입하여 a^k = a^(2p+q)로부터 k=2p+q를 구한다.",
    "decisiveStep": "m^2 * n = (a^p)^2 * a^q = a^(2p+q)로 지수법칙을 적용하여 양변의 지수를 비교하는 단계",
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
    "sourceQid": "P058-Q02",
    "sourceLocation": "P058 #02",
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
    "content": "다음 중 함수 $y = 3^{2x}$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "정의역은 실수 전체의 집합이고, 치역은 양의 실수 전체의 집합이다.",
      "그래프는 점 $(0, 1)$을 지나고, 점근선은 직선 $y = 0$이다.",
      "그래프는 함수 $y = 9^{-x}$의 그래프와 $x$축에 대하여 대칭이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "일대일함수이다."
    ],
    "answer": "③",
    "solution": "함수 $y = 3^{2x} = \\left(3^2\\right)^x = 9^x$은 밑이 $9 > 1$인 지수함수이다.\n\n\n① 지수함수 $y = 9^x$의 정의역은 실수 전체의 집합이고, 치역은 양의 실수 전체의 집합이다. (참) ② $x = 0$일 때 $y = 9^0 = 1$이므로 점 $(0, 1)$을 지나고, 점근선은 직선 $y = 0$ ($x$축)이다. (참) ③ 함수 $y = 9^{-x}$은 $y = 9^x$에 $x$ 대신 $-x$를 대입한 것이므로 두 그래프는 $y$축에 대하여 대칭이다. (거짓) ④ 밑이 $9 > 1$이므로 $x$의 값이 증가하면 $y$의 값도 증가한다. (참) ⑤ 실수 전체의 집합에서 계속 증가하므로 일대일함수이다. (참)\n\n\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 y=3^(2x)=9^x의 성질을 판별하는 선지 선택형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=9^x와 y=9^(-x)가 y축 대칭임을 확인해 ③이 거짓임을 보이는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 y=3^(2x)의 기본 성질과 대칭이동 관계를 판별하는 1단계 기본 문항이다.",
    "primaryMethod": "y=3^(2x)=9^x로 고쳐 정의역·치역·정점·점근선·증가성을 확인하고 y=9^(-x)와는 x축이 아니라 y축 대칭이므로 옳지 않은 것 ③을 고른다.",
    "decisiveStep": "y=3^(2x)=9^x에 x 대신 -x를 대입한 식이 y=9^(-x)이므로 두 그래프가 x축이 아닌 y축 대칭임을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 20,
    "sourceQid": "P058-Q03",
    "sourceLocation": "P058 #03",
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
    "content": "다음 중 함수 $y = 3^x$의 그래프를 평행이동 또는 대칭이동하여 겹칠 수 있는 그래프의 식이 아닌 것은?",
    "choices": [
      "$y = -3^x$",
      "$y = \\left(\\dfrac{1}{3}\\right)^{x-2}$",
      "$y = 9 \\times 3^x + 1$",
      "$y = 3 \\times 3^{-x} - 2$",
      "$y = 3^{2x-2}$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = 3^x$의 그래프를 평행이동 또는 대칭이동하여 겹칠 수 있는 그래프의 식은 $y = \\pm 3^{\\pm x + p} + q$ ($p$, $q$는 상수) 꼴이다.\n\n\n① $y = -3^x$의 그래프는 함수 $y = 3^x$의 그래프를 $x$축에 대하여 대칭이동한 것이다. ② $y = \\left(\\dfrac{1}{3}\\right)^{x-2} = 3^{-(x-2)}$의 그래프는 함수 $y = 3^x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $2$만큼 평행이동한 것이다. ③ $y = 9 \\times 3^x + 1 = 3^{x+2} + 1$의 그래프는 함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $1$만큼 평행이동한 것이다. ④ $y = 3 \\times 3^{-x} - 2 = 3^{-(x-1)} - 2$의 그래프는 함수 $y = 3^x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다. ⑤ $y = 3^{2x-2} = \\left(3^2\\right)^{x-1} = 9^{x-1}$이므로 밑이 $9 \\ne 3$이어서 평행이동 또는 대칭이동하여 겹칠 수 없다.\n\n\n따라서 겹칠 수 있는 그래프의 식이 아닌 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행·대칭이동으로 y=3^x와 겹쳐지지 않는 식을 찾는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지를 y = +-3^(+-x+p)+q 꼴로 정리해 밑이 9인 ⑤를 판별하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙으로 상수 배를 평행이동으로 바꾸고 x의 계수가 달라 밑이 바뀌는 식을 구별하는 2단계 문항이다.",
    "primaryMethod": "각 선지를 y=+-3^(+-x+p)+q 꼴로 변형해 평행·대칭이동으로 겹쳐지는 ①~④를 확인하고 밑이 9인 ⑤ y=3^(2x-2)=9^(x-1)을 골라낸다.",
    "decisiveStep": "9*3^x = 3^(x+2), 3*3^(-x) = 3^(-x+1)은 평행·대칭이동이나 3^(2x-2) = 9^(x-1)은 밑이 9로 바뀌어 겹칠 수 없음을 구별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 21,
    "sourceQid": "P058-Q04",
    "sourceLocation": "P058 #04",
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
    "content": "함수 $y = -\\left(\\dfrac{1}{3}\\right)^{x+a} + b$의 그래프가 점근선이 직선 $y = 3$이고 점 $(1, 0)$을 지날 때, 상수 $a$, $b$의 값은?",
    "choices": [
      "$a = -2,; b = 3$",
      "$a = -1,; b = 3$",
      "$a = 1,; b = 3$",
      "$a = -2,; b = -3$",
      "$a = 2,; b = 3$"
    ],
    "answer": "①",
    "solution": "함수 $y = -\\left(\\dfrac{1}{3}\\right)^{x+a} + b$의 그래프의 점근선의 방정식은 $y = b$이고, 주어진 그래프의 점근선이 직선 $y = 3$이므로 $$b = 3$$ 이다. 또, 함수 $y = -\\left(\\dfrac{1}{3}\\right)^{x+a} + 3$의 그래프가 점 $(1, 0)$을 지나므로 $$\\begin{aligned} 0 &= -\\left(\\dfrac{1}{3}\\right)^{1+a} + 3 \\[4pt] \\left(\\dfrac{1}{3}\\right)^{1+a} &= 3 = \\left(\\dfrac{1}{3}\\right)^{-1} \\[4pt] 1 + a &= -1 \\implies a = -2 \\end{aligned}$$ 따라서 $a = -2$, $b = 3$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2,
        4
      ],
      "yRange": [
        -4,
        5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-(1/3)^(x - 2) + 3",
          "domain": [
            -1,
            3.2
          ],
          "style": "solid",
          "label": "y=-(1/3)^(x+a)+b"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 3,
          "style": "dashed",
          "label": "y=3"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "(1, 0)"
        },
        {
          "x": 0,
          "y": 3,
          "style": "hollow",
          "label": "3"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 점근선 y=3(b=3)과 지나는 점 (1, 0)을 대입해 a=-2를 구하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 지수함수 그래프의 점근선과 x절편 좌표를 이용해 미정계수 a, b를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "점근선 y=3에서 b=3을 구하고 점 (1, 0)을 대입해 (1/3)^(1+a)=3=(1/3)^(-1)에서 a=-2를 얻는다.",
    "decisiveStep": "점근선 y=b=3으로 b를 먼저 확정한 뒤 점 (1, 0)을 대입하여 1+a=-1을 푸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 22,
    "sourceQid": "P058-Q05",
    "sourceLocation": "P058 #05",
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
    "content": "함수 $y = 3^x$의 그래프 위의 한 점 $\\mathrm{A}$, 함수 $y = -\\left(\\dfrac{1}{3}\\right)^x + k$의 그래프 위의 한 점 $\\mathrm{B}$에 대하여 선분 $\\mathrm{AB}$의 중점의 좌표가 $\\left(0, \\dfrac{7}{4}\\right)$일 때, 상수 $k$의 값은?",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$"
    ],
    "answer": "②",
    "solution": "선분 $\\mathrm{AB}$의 중점의 $x$좌표가 $0$이므로 점 $\\mathrm{A}$의 $x$좌표를 $a$라 하면 점 $\\mathrm{B}$의 $x$좌표는 $-a$이다. 따라서 두 점 $\\mathrm{A}$, $\\mathrm{B}$의 좌표는 $$\\mathrm{A}\\left(a, 3^a\\right), \\quad \\mathrm{B}\\left(-a, -\\left(\\dfrac{1}{3}\\right)^{-a} + k\\right) = \\mathrm{B}\\left(-a, -3^a + k\\right)$$ 이다. 선분 $\\mathrm{AB}$의 중점의 $y$좌표가 $\\dfrac{7}{4}$이므로 $$\\begin{aligned} \\dfrac{3^a + (-3^a + k)}{2} &= \\dfrac{7}{4} \\[4pt] \\dfrac{k}{2} &= \\dfrac{7}{4} \\implies k = \\dfrac{7}{2} \\end{aligned}$$",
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
        -3,
        6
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
            1.5
          ],
          "style": "solid",
          "label": "y=3^x"
        },
        {
          "expr": "-(1/3)^x + 3.5",
          "domain": [
            -1.5,
            2.5
          ],
          "style": "solid",
          "label": "y=-(1/3)^x+k"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -1,
            0.5
          ],
          "to": [
            1,
            3
          ],
          "style": "dashed",
          "label": "AB"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 3,
          "style": "filled",
          "label": "A(a, 3^a)"
        },
        {
          "x": -1,
          "y": 0.5,
          "style": "filled",
          "label": "B(-a, -3^a+k)"
        },
        {
          "x": 0,
          "y": 1.75,
          "style": "filled",
          "label": "M(0, 7/4)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점의 x좌표 조건으로부터 두 점의 x좌표를 부호가 반대인 문자로 설정해 지수항을 소거하는 3단계 문항이다.",
    "primaryMethod": "중점의 x좌표가 0이므로 A(a, 3^a), B(-a, -3^a+k)로 두고 중점의 y좌표 (3^a+(-3^a+k))/2 = k/2 = 7/4에서 k=7/2를 구한다.",
    "decisiveStep": "점 B의 x좌표 -a를 y=-(1/3)^x+k에 대입하면 y좌표가 -3^a+k가 되어 점 A의 y좌표 3^a과 더할 때 3^a이 소거됨을 발견하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  }
];
