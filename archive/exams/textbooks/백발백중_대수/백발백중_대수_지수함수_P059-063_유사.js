window.examTitle = "백발백중_대수_지수함수_P059-063_유사";
window.examDisplayTitle = "백발백중_대수_지수함수_P059-063_유사";
window.examMeta = {
  "stem": "백발백중_대수_지수함수_P059-063_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P059-063",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 21,
  "generatedAt": "2026-12-01",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P059-Q06",
    "sourceLocation": "P059 #06",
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
    "content": "두 곡선 $y = 3^{x+m}$, $y = 9^{-x}$이 $y$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. $\\overline{\\mathrm{AB}} = 26$일 때, 상수 $m$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "두 곡선 $y = 3^{x+m}$, $y = 9^{-x}$에 $x = 0$을 각각 대입하면 $$\\mathrm{A}\\left(0, 3^m\\right), \\quad \\mathrm{B}\\left(0, 9^0\\right) = \\mathrm{B}(0, 1)$$ 이다. $\\overline{\\mathrm{AB}} = 26$이므로 $$\\overline{\\mathrm{AB}} = \\left|3^m - 1\\right| = 26$$ 이때 모든 실수 $m$에 대하여 $3^m > 0$이므로 $3^m - 1 > -1$이다. 따라서 $$\\begin{aligned} 3^m - 1 &= 26 \\\\ 3^m &= 27 = 3^3 \\ \\therefore  m &= 3 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수에 x=0을 대입하여 y절편 사이의 거리를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y절편 A(0, 3^m), B(0, 1)로부터 |3^m-1|=26을 풀어 m=3을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 그래프의 y절편을 구하고 선분의 길이 조건으로부터 미정계수를 결정하는 2단계 기본 문항이다.",
    "primaryMethod": "두 지수함수에 x=0을 대입해 y절편 A(0, 3^m), B(0, 1)을 구하고 |3^m-1|=26 및 3^m>0에서 3^m=27, m=3을 얻는다.",
    "decisiveStep": "3^m > 0 조건으로부터 |3^m - 1| = 26에서 3^m - 1 = -26을 배제하고 3^m = 27을 도출하는 단계",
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
    "sourceQid": "P059-Q07",
    "sourceLocation": "P059 #07",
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
    "content": "세 수 $A = \\left(9\\sqrt{3}\\right)^{\\frac{1}{2}}$, $B = \\left(\\dfrac{1}{9}\\right)^{-\\frac{2}{3}}$, $C = 3^{\\frac{7}{5}}$의 대소 관계는?",
    "choices": [
      "$A < C < B$",
      "$B < A < C$",
      "$B < C < A$",
      "$A < B < C$",
      "$C < A < B$"
    ],
    "answer": "④",
    "solution": "세 수 $A$, $B$, $C$를 모두 밑이 $3$인 거듭제곱으로 나타내면 $$\\begin{aligned} A &= \\left(9\\sqrt{3}\\right)^{\\frac{1}{2}} = \\left(3^2 \\times 3^{\\frac{1}{2}}\\right)^{\\frac{1}{2}} = \\left(3^{\\frac{5}{2}}\\right)^{\\frac{1}{2}} = 3^{\\frac{5}{4}} \\[4pt] B &= \\left(\\dfrac{1}{9}\\right)^{-\\frac{2}{3}} = \\left(3^{-2}\\right)^{-\\frac{2}{3}} = 3^{\\frac{4}{3}} \\[4pt] C &= 3^{\\frac{7}{5}} \\end{aligned}$$ 이다. 세 지수의 크기를 통분하여 비교하면 $$\\dfrac{5}{4} = \\dfrac{75}{60}, \\quad \\dfrac{4}{3} = \\dfrac{80}{60}, \\quad \\dfrac{7}{5} = \\dfrac{84}{60}$$ 이므로 $\\dfrac{5}{4} < \\dfrac{4}{3} < \\dfrac{7}{5}$이고, 함수 $y = 3^x$은 밑이 $3 > 1$인 증가함수이므로 $$3^{\\frac{5}{4}} < 3^{\\frac{4}{3}} < 3^{\\frac{7}{5}} \\implies A < B < C$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 수의 밑을 3으로 통일해 지수의 크기를 비교하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A=3^(5/4), B=3^(4/3), C=3^(7/5)로 변환해 지수를 비교하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수의 지수법칙으로 세 수의 밑을 통일한 뒤 지수함수의 증가 성질로 대소를 비교하는 2단계 기본 문항이다.",
    "primaryMethod": "지수법칙으로 A=3^(5/4), B=3^(4/3), C=3^(7/5)로 밑을 3으로 통일하고 5/4 < 4/3 < 7/5 및 밑 3>1로부터 A<B<C를 판별한다.",
    "decisiveStep": "9*sqrt(3) = 3^(5/2)과 (1/9)^(-2/3) = (3^(-2))^(-2/3)을 정리해 세 수를 모두 밑이 3인 거듭제곱으로 통일하는 단계",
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
    "sourceQid": "P059-Q08",
    "sourceLocation": "P059 #08",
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
    "content": "정의역이 ${x \\mid -2 \\le x \\le 1}$인 함수 $y = a^x + 2$의 최댓값이 $11$일 때, 최솟값은? (단, $0 < a < 1$)",
    "choices": [
      "$\\dfrac{7}{3}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{8}{3}$",
      "$3$",
      "$\\dfrac{10}{3}$"
    ],
    "answer": "①",
    "solution": "$0 < a < 1$이므로 함수 $y = a^x + 2$는 $x$의 값이 증가할 때 $y$의 값은 감소하는 함수이다. 따라서 정의역 ${x \\mid -2 \\le x \\le 1}$에서 $x = -2$일 때 최댓값 $11$을 갖고, $x = 1$일 때 최솟값을 갖는다. $$\\begin{aligned} x = -2\\text{일 때:}\\quad a^{-2} + 2 &= 11 \\ \\dfrac{1}{a^2} &= 9 \\implies a^2 = \\dfrac{1}{9} \\end{aligned}$$ 이때 $0 < a < 1$이므로 $a = \\dfrac{1}{3}$이다. 따라서 $x = 1$일 때 주어진 함수의 최솟값은 $$a^1 + 2 = \\dfrac{1}{3} + 2 = \\dfrac{7}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 0<a<1인 감소 지수함수의 양 끝점 함숫값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-2에서 a=1/3을 구하고 x=1을 대입해 최솟값 7/3을 얻는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 0과 1 사이인 지수함수의 감소 성질을 이용해 최댓값 조건에서 밑 a를 구하고 최솟값을 계산하는 2단계 문항이다.",
    "primaryMethod": "0<a<1인 감소함수이므로 x=-2에서 최댓값 a^(-2)+2=11을 풀어 a=1/3을 구하고 x=1에서 최솟값 1/3+2=7/3을 얻는다.",
    "decisiveStep": "밑 0<a<1 조건에 의해 구간 [-2, 1]의 왼쪽 끝점 x=-2에서 최댓값, 오른쪽 끝점 x=1에서 최솟값을 가짐을 판별하는 단계",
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
    "sourceQid": "P059-Q09",
    "sourceLocation": "P059 #09",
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
    "content": "정의역이 ${x \\mid -2 \\le x \\le 2}$인 함수 $y = \\left(\\dfrac{1}{2}\\right)^{-x^2 + 2x + a}$의 최댓값이 $M$, 최솟값이 $\\dfrac{1}{8}$일 때, $M - a$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$54$",
      "$56$",
      "$58$",
      "$60$",
      "$62$"
    ],
    "answer": "⑤",
    "solution": "지수 $f(x) = -x^2 + 2x + a$를 완전제곱식으로 변형하면 $$f(x) = -(x - 1)^2 + 1 + a$$ 이다. 주어진 함수 $y = \\left(\\dfrac{1}{2}\\right)^{f(x)}$은 밑이 $0 < \\dfrac{1}{2} < 1$이므로 $f(x)$가 최대일 때 최솟값을 갖고, $f(x)$가 최소일 때 최댓값을 갖는다.\n\n\n1. $-2 \\le x \\le 2$에서 $f(x)$는 $x = 1$일 때 최댓값 $1 + a$를 가지므로 함수 $y$의 최솟값은 $$\\left(\\dfrac{1}{2}\\right)^{1+a} = \\dfrac{1}{8} = \\left(\\dfrac{1}{2}\\right)^3 \\implies 1 + a = 3 \\implies a = 2$$\n2. $a = 2$이므로 $f(x) = -(x - 1)^2 + 3$이고, $-2 \\le x \\le 2$에서 $x = -2$일 때 최솟값 $f(-2) = -9 + 3 = -6$을 갖는다. 따라서 함수 $y$의 최댓값 $M$은 $$M = \\left(\\dfrac{1}{2}\\right)^{-6} = 2^6 = 64$$\n\n\n그러므로 $$M - a = 64 - 2 = 62$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 1/2이고 지수가 이차식인 함수의 최대·최소를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x)=-(x-1)^2+1+a의 최댓값 1+a=3(a=2)과 최솟값 f(-2)=-6(M=64)을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1보다 작은 지수함수와 이차식의 합성에서 최대·최소가 역전되는 관계를 이용해 미정계수와 최댓값을 구하는 3단계 문항이다.",
    "primaryMethod": "밑이 1/2<1이므로 지수 f(x)=-(x-1)^2+1+a의 최댓값 f(1)=1+a에서 (1/2)^(1+a)=1/8로 a=2를 구하고 최솟값 f(-2)=-6에서 최댓값 M=2^6=64를 얻어 M-a=62를 계산한다.",
    "decisiveStep": "밑이 1/2(<1)이므로 지수 f(x)가 최대일 때 함수 y는 최소가 되고 지수 f(x)가 최소일 때 함수 y는 최대가 됨을 역전시켜 적용하는 단계",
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
    "sourceQid": "P059-Q10",
    "sourceLocation": "P059 #10",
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
    "content": "함수 $y = -\\left(\\dfrac{1}{4}\\right)^x + 2 \\times \\left(\\dfrac{1}{2}\\right)^{x-2} + a$가 $x = b$에서 최댓값 $10$을 가질 때, $a + b$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "③",
    "solution": "주어진 함수식을 정리하면 $$y = -\\left\\{\\left(\\dfrac{1}{2}\\right)^x\\right\\}^2 + 8 \\times \\left(\\dfrac{1}{2}\\right)^x + a$$ 이다. $\\left(\\dfrac{1}{2}\\right)^x = t$ ($t > 0$)로 놓으면 $$y = -t^2 + 8t + a = -(t - 4)^2 + 16 + a$$ 이므로 $t > 0$에서 $t = 4$일 때 최댓값 $16 + a$를 갖는다. 최댓값이 $10$이므로 $$16 + a = 10 \\implies a = -6$$ 또, $t = 4$에서 $$\\left(\\dfrac{1}{2}\\right)^x = 4 = \\left(\\dfrac{1}{2}\\right)^{-2} \\implies x = -2$$ 이므로 $b = -2$이다. 따라서 $$a + b = -6 + (-2) = -8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "(1/2)^x=t 치환으로 이차함수의 최댓값과 그때의 x값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=-(t-4)^2+16+a에서 t=4(b=-2), 16+a=10(a=-6)을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "(1/2)^x=t 치환 후 이차함수의 꼭짓점에서 최댓값 상수 a를 구하고 치환 변수를 다시 x로 환원해 b를 구하는 3단계 문항이다.",
    "primaryMethod": "(1/2)^x=t(t>0)로 치환하여 y=-(t-4)^2+16+a로 정리한 뒤 t=4((1/2)^b=4에서 b=-2)일 때 최댓값 16+a=10(a=-6)을 구해 a+b=-8을 얻는다.",
    "decisiveStep": "치환 변수 t=4에서 최댓값을 가질 때 원래 변수 x의 값 b를 (1/2)^b = 4로부터 b = -2로 환원하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 6,
    "sourceQid": "P059-Q11",
    "sourceLocation": "P059 #11",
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
    "content": "$2x + 3y = 10$일 때, $4^x + 8^y$의 최솟값은?",
    "choices": [
      "$32$",
      "$64$",
      "$128$",
      "$256$",
      "$512$"
    ],
    "answer": "②",
    "solution": "$4^x = 2^{2x} > 0$, $8^y = 2^{3y} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$\\begin{aligned} 4^x + 8^y &= 2^{2x} + 2^{3y} \\[4pt] &\\ge 2\\sqrt{2^{2x} \\times 2^{3y}} \\[4pt] &= 2\\sqrt{2^{2x + 3y}} \\end{aligned}$$ 이다. 이때 $2x + 3y = 10$이므로 $$2\\sqrt{2^{10}} = 2 \\times 2^5 = 64$$ (단, 등호는 $2^{2x} = 2^{3y}$, 즉 $2x = 3y = 5$일 때 성립한다.) 따라서 $4^x + 8^y$의 최솟값은 **$64$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차 조건식과 산술·기하평균을 결합해 지수식의 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2^(2x)+2^(3y) >= 2*sqrt(2^(2x+3y)) = 64를 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수항의 밑을 2로 통일한 뒤 산술·기하평균에 조건식을 대입해 최솟값을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "4^x=2^(2x)>0, 8^y=2^(3y)>0에 산술·기하평균을 적용하고 2x+3y=10을 대입하여 최솟값 2*sqrt(2^10)=64를 구한다.",
    "decisiveStep": "4^x + 8^y = 2^(2x) + 2^(3y)로 밑을 2로 통일하면 두 항의 곱의 지수가 조건식 2x+3y=10과 일치함을 이용하는 단계",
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
    "sourceQid": "P060-Q12",
    "sourceLocation": "P060 #12",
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
    "content": "함수 $y = 4^x + 4^{-x} - 2\\left(2^x + 2^{-x}\\right) - 5$의 최솟값은?",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "$2^x + 2^{-x} = t$로 놓으면 $2^x > 0$, $2^{-x} > 0$이므로 산술평균과 기하평균의 관계에 의하여 $$t = 2^x + 2^{-x} \\ge 2\\sqrt{2^x \\times 2^{-x}} = 2 \\quad (\\text{단, 등호는 } x = 0\\text{일 때 성립})$$ 이다. 이때 $4^x + 4^{-x} = \\left(2^x + 2^{-x}\\right)^2 - 2 = t^2 - 2$이므로 $$\\begin{aligned} y &= (t^2 - 2) - 2t - 5 \\\\ &= t^2 - 2t - 7 = (t - 1)^2 - 8 \\end{aligned}$$ 이다. 이차함수 $y = (t - 1)^2 - 8$의 축 $t = 1$은 $t \\ge 2$의 왼쪽에 있으므로 $t \\ge 2$에서 $y$는 증가한다. 따라서 $t = 2$일 때 최솟값 $$(2 - 1)^2 - 8 = -7$$ 을 갖는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2^x+2^(-x)=t(t>=2) 치환으로 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t>=2 범위에서 대칭축 t=1이 범위 밖이므로 경계 t=2에서 최솟값 -7을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 지수항의 합을 t>=2로 치환했을 때 이차함수의 꼭짓점이 변역 밖에 위치해 경계 t=2에서 최솟값을 갖는 3단계 문항이다.",
    "primaryMethod": "2^x+2^(-x)=t(t>=2)로 치환하여 y=(t-1)^2-8로 정리한 뒤 대칭축 t=1이 t>=2 밖에 있으므로 경계 t=2에서 최솟값 -7을 구한다.",
    "decisiveStep": "이차함수 y=(t-1)^2-8의 꼭짓점 t=1이 치환 변역 t>=2에 속하지 않으므로 t=2에서 최솟값을 가짐을 판별하는 단계",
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
    "sourceQid": "P060-Q13",
    "sourceLocation": "P060 #13",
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
    "content": "방정식 $\\left(\\dfrac{1}{3}\\right)^{x^2 - 2x} = \\left(\\dfrac{1}{27}\\right)^{-2x}$을 만족시키는 모든 실수 $x$의 값의 합은?",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "우변의 밑을 $\\dfrac{1}{3}$로 바꾸면 $$\\left(\\dfrac{1}{27}\\right)^{-2x} = \\left\\{\\left(\\dfrac{1}{3}\\right)^3\\right\\}^{-2x} = \\left(\\dfrac{1}{3}\\right)^{-6x}$$ 이므로 주어진 방정식은 $$\\left(\\dfrac{1}{3}\\right)^{x^2 - 2x} = \\left(\\dfrac{1}{3}\\right)^{-6x}$$ 이다. 밑이 $\\dfrac{1}{3}$로 같으므로 지수를 비교하면 $$\\begin{aligned} x^2 - 2x &= -6x \\\\ x^2 + 4x &= 0 \\\\ x(x + 4) &= 0 \\implies x = -4;\\text{ 또는 }; x = 0 \\end{aligned}$$ 따라서 모든 실수 $x$의 값의 합은 $$-4 + 0 = -4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양변의 밑을 1/3로 통일해 지수를 비교하는 지수방정식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x^2-2x=-6x에서 x(x+4)=0을 풀어 합 -4를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변의 밑을 1/3로 통일하여 지수에 대한 이차방정식을 푸는 2단계 기본 문항이다.",
    "primaryMethod": "우변을 (1/3)^(-6x)로 고쳐 지수를 비교한 방정식 x^2-2x=-6x(x(x+4)=0)에서 두 실근 -4, 0의 합 -4를 구한다.",
    "decisiveStep": "(1/27)^(-2x) = (1/3)^(-6x)로 밑을 1/3로 통일하여 지수끼리 같다는 이차방정식을 세우는 단계",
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
    "sourceQid": "P060-Q14",
    "sourceLocation": "P060 #14",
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
    "content": "방정식 $4^x - 7 \\times 2^{x+1} = 32$를 풀면?",
    "choices": [
      "$x = -1$ 또는 $x = 4$",
      "$x = 1$ 또는 $x = 4$",
      "$x = 4$",
      "$x = 2$",
      "$x = -2$ 또는 $x = 2$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 정리하면 $$\\left(2^x\\right)^2 - 14 \\times 2^x - 32 = 0$$ 이다. $2^x = t$ ($t > 0$)로 놓으면 $$\\begin{aligned} t^2 - 14t - 32 &= 0 \\\\ (t + 2)(t - 16) &= 0 \\end{aligned}$$ 이때 $t > 0$이므로 $t = 16$이다. 따라서 $$2^x = 16 = 2^4 \\implies x = 4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2^x=t(t>0) 치환으로 지수방정식의 해를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(t+2)(t-16)=0에서 t>0 조건으로 t=16(x=4)만 택하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^x=t 치환 시 양수 조건(t>0)을 적용해 음수 해를 걸러내고 유일한 실근을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환하여 얻은 (t+2)(t-16)=0에서 음근 t=-2를 버리고 t=16=2^4에서 유일한 실근 x=4를 구한다.",
    "decisiveStep": "치환 변수 t = 2^x > 0 조건에 의해 인수분해로 나온 두 값 중 t = -2를 배제하고 t = 16만 선택하는 단계",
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
    "sourceQid": "P060-Q15",
    "sourceLocation": "P060 #15",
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
    "content": "연립방정식 $\\begin{cases} 3^x + 2 \\times 5^y = 13 \\\\ 3^{x+1} - 5^{y+1} = -16 \\end{cases}$의 해를 $x = \\alpha$, $y = \\beta$라 할 때, $\\alpha + \\beta$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$3^x = X$ ($X > 0$), $5^y = Y$ ($Y > 0$)로 놓으면 주어진 연립방정식은 $$\\begin{cases} X + 2Y = 13 & \\cdots\\cdots; \\text{㉠} \\\\ 3X - 5Y = -16 & \\cdots\\cdots; \\text{㉡} \\end{cases}$$ 이다. $3 \\times \\text{㉠} - \\text{㉡}$을 계산하면 $$11Y = 55 \\implies Y = 5$$ 이고, 이를 ㉠에 대입하면 $X = 13 - 10 = 3$이다. $$\\begin{aligned} 3^x &= 3 = 3^1 \\implies \\alpha = 1 \\\\ 5^y &= 5 = 5^1 \\implies \\beta = 1 \\end{aligned}$$ 따라서 $$\\alpha + \\beta = 1 + 1 = 2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "3^x=X, 5^y=Y 치환으로 푸는 지수 연립방정식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "X+2Y=13, 3X-5Y=-16을 연립해 X=3(alpha=1), Y=5(beta=1)을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수항을 치환하여 연립일차방정식을 풀고 지수해를 복원하는 2단계 문항이다.",
    "primaryMethod": "3^x=X, 5^y=Y로 치환하여 X+2Y=13, 3X-5Y=-16을 연립해 X=3(alpha=1), Y=5(beta=1)을 구하고 alpha+beta=2를 얻는다.",
    "decisiveStep": "3^(x+1) = 3X, 5^(y+1) = 5Y로 정리하여 X, Y에 대한 연립일차방정식으로 변환하는 단계",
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
    "sourceQid": "P060-Q16",
    "sourceLocation": "P060 #16",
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
    "content": "방정식 $x^{x^2 - 8} = x^{6x - 1}$의 모든 실근의 합은? (단, $x > 0$)",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "①",
    "solution": "밑과 지수에 모두 미지수 $x$ ($x > 0$)가 있으므로 밑이 $1$인 경우와 지수가 같은 경우로 나누어 푼다.\n\n\n(i) $x = 1$일 때 좌변은 $1^{-7} = 1$, 우변은 $1^5 = 1$이므로 등식이 성립한다.\n\n\n(ii) $x \\ne 1$일 때 양변의 밑이 같으므로 지수가 같아야 한다. $$\\begin{aligned} x^2 - 8 &= 6x - 1 \\\\ x^2 - 6x - 7 &= 0 \\\\ (x + 1)(x - 7) &= 0 \\end{aligned}$$ 이때 $x > 0$이므로 $x = 7$이다.\n\n\n(i), (ii)에서 모든 실근은 $x = 1$ 또는 $x = 7$이므로 그 합은 $$1 + 7 = 8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑과 지수에 미지수가 있는 지수방정식의 실근의 합을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=1일 때와 x^2-8=6x-1(x=7)일 때로 경우를 분류하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑에 미지수가 포함된 지수방정식에서 x=1인 경우와 지수가 같은 경우를 나누어 양수 실근을 구하는 3단계 문항이다.",
    "primaryMethod": "밑이 1인 경우(x=1)와 지수가 같은 경우(x^2-8=6x-1에서 x>0이므로 x=7)로 경우를 분류하여 모든 실근의 합 1+7=8을 구한다.",
    "decisiveStep": "지수가 같다는 방정식 x^2-8=6x-1 외에 밑 x=1일 때도 항상 등식이 성립함을 빠짐없이 분류하는 단계",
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
    "sourceQid": "P060-Q17",
    "sourceLocation": "P060 #17",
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
    "content": "방정식 $a^{2x} - 12a^x + 27 = 0$의 두 실근의 합이 $6$일 때, 양수 $a$의 값은? (단, $a \\ne 1$)",
    "choices": [
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{5}$",
      "$3$"
    ],
    "answer": "②",
    "solution": "주어진 방정식의 두 실근을 $\\alpha$, $\\beta$라 하면 $\\alpha + \\beta = 6$이다. $a^x = t$ ($t > 0$)로 놓으면 주어진 방정식은 $$t^2 - 12t + 27 = 0$$ 이 되고, 이 이차방정식의 두 근은 $a^\\alpha$, $a^\\beta$이다. 따라서 이차방정식의 근과 계수의 관계에 의하여 $$a^\\alpha \\times a^\\beta = a^{\\alpha + \\beta} = 27$$ 이때 $\\alpha + \\beta = 6$이므로 $$a^6 = 27 = 3^3$$ $a > 0$이므로 $$a = \\left(3^3\\right)^{\\frac{1}{6}} = 3^{\\frac{1}{2}} = \\sqrt{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "a^x=t 치환과 근과 계수의 관계로 밑 a를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a^(alpha+beta)=a^6=27에서 a=sqrt(3)을 유도하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수방정식을 치환한 이차방정식에서 근과 계수의 관계로 a^6=27을 세워 양수 밑 a를 구하는 3단계 문항이다.",
    "primaryMethod": "a^x=t(t>0)로 치환한 이차방정식 t^2-12t+27=0의 두 근의 곱 a^alpha*a^beta = a^6 = 27에서 양수 a = 27^(1/6) = sqrt(3)을 구한다.",
    "decisiveStep": "두 실근의 합 alpha+beta=6을 치환된 이차방정식의 두 근 a^alpha, a^beta의 곱 a^(alpha+beta)=27에 대입하는 단계",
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
    "sourceQid": "P061-Q18",
    "sourceLocation": "P061 #18",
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
    "content": "부등식 $\\left(\\dfrac{1}{8}\\right)^{1-x} < \\left(\\dfrac{1}{4}\\right)^{x^2 - 4x - 2}$을 만족시키는 모든 정수 $x$의 값의 합은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "양변의 밑을 $2$로 통일하면 $\\dfrac{1}{8} = 2^{-3}$, $\\dfrac{1}{4} = 2^{-2}$이므로 $$\\left(2^{-3}\\right)^{1-x} < \\left(2^{-2}\\right)^{x^2 - 4x - 2} \\implies 2^{-3 + 3x} < 2^{-2x^2 + 8x + 4}$$ 이다. 밑이 $2 > 1$이므로 부등호의 방향이 유지되어 $$\\begin{aligned} -3 + 3x &< -2x^2 + 8x + 4 \\\\ 2x^2 - 5x - 7 &< 0 \\\\ (x + 1)(2x - 7) &< 0 \\implies -1 < x < \\dfrac{7}{2} \\end{aligned}$$ 따라서 이를 만족시키는 정수 $x$는 $0$, $1$, $2$, $3$이므로 구하는 합은 $$0 + 1 + 2 + 3 = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양변의 밑을 통일해 이차부등식을 푸는 지수부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2x^2-5x-7<0에서 -1<x<7/2의 정수 0, 1, 2, 3의 합 6을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 2로 통일하여 지수에 대한 이차부등식을 풀고 정수해의 합을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "양변을 밑이 2인 거듭제곱 2^(-3+3x) < 2^(-2x^2+8x+4)로 고쳐 2x^2-5x-7<0(-1<x<7/2)을 풀고 정수 0, 1, 2, 3의 합 6을 구한다.",
    "decisiveStep": "1/8 = 2^(-3), 1/4 = 2^(-2)로 밑을 2(>1)로 통일하여 부등호 방향을 유지한 채 지수를 비교하는 단계",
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
    "sourceQid": "P061-Q19",
    "sourceLocation": "P061 #19",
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
    "content": "연립부등식 $\\begin{cases} \\left(\\dfrac{3}{4}\\right)^{x+4} < \\left(\\dfrac{4}{3}\\right)^{x-1} \\[6pt] 5^{x-2} < \\sqrt{5^{x+2}} \\end{cases}$의 해가 $\\alpha < x < \\beta$일 때, $\\beta - \\alpha$의 값은?",
    "choices": [
      "$\\dfrac{11}{2}$",
      "$6$",
      "$\\dfrac{13}{2}$",
      "$7$",
      "$\\dfrac{15}{2}$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 부등식에서 $\\left(\\dfrac{3}{4}\\right)^{x+4} = \\left(\\dfrac{4}{3}\\right)^{-x-4}$이므로 $$\\left(\\dfrac{4}{3}\\right)^{-x-4} < \\left(\\dfrac{4}{3}\\right)^{x-1}$$ 밑이 $\\dfrac{4}{3} > 1$이므로 $$-x - 4 < x - 1 \\implies -2x < 3 \\implies x > -\\dfrac{3}{2} \\quad \\cdots\\cdots; \\text{㉠}$$ 두 번째 부등식에서 $\\sqrt{5^{x+2}} = 5^{\\frac{x+2}{2}}$이므로 $$5^{x-2} < 5^{\\frac{x+2}{2}}$$ 밑이 $5 > 1$이므로 $$x - 2 < \\dfrac{x + 2}{2} \\implies 2x - 4 < x + 2 \\implies x < 6 \\quad \\cdots\\cdots; \\text{㉡}$$ ㉠, ㉡의 공통 범위는 $-\\dfrac{3}{2} < x < 6$이므로 $\\alpha = -\\dfrac{3}{2}$, $\\beta = 6$이다. 따라서 $$\\beta - \\alpha = 6 - \\left(-\\dfrac{3}{2}\\right) = \\dfrac{15}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수부등식으로 이루어진 연립부등식의 해의 양 끝점 차를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x>-3/2와 x<6의 공통 범위에서 beta-alpha=15/2를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 관계의 밑과 거듭제곱근이 포함된 두 지수부등식을 각각 풀어 연립부등식의 해 구간을 구하는 3단계 문항이다.",
    "primaryMethod": "첫째 부등식을 밑 4/3으로 통일해 x>-3/2를 얻고 둘째 부등식을 밑 5로 통일해 x<6을 얻어 beta-alpha=6-(-3/2)=15/2를 구한다.",
    "decisiveStep": "(3/4)^(x+4) = (4/3)^(-x-4)로 역수 밑을 통일하고 sqrt(5^(x+2)) = 5^((x+2)/2)로 고쳐 지수를 비교하는 단계",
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
    "sourceQid": "P061-Q20",
    "sourceLocation": "P061 #20",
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
    "content": "부등식 $2^{2x+1} - 33 \\times 2^x + 16 \\le 0$을 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$2^{2x+1} = 2 \\times \\left(2^x\\right)^2$이므로 $2^x = t$ ($t > 0$)로 놓으면 주어진 부등식은 $$\\begin{aligned} 2t^2 - 33t + 16 &\\le 0 \\\\ (2t - 1)(t - 16) &\\le 0 \\ \\dfrac{1}{2} &\\le t \\le 16 \\end{aligned}$$ 이다. $t = 2^x$을 대입하면 $$2^{-1} \\le 2^x \\le 2^4$$ 이고, 밑이 $2 > 1$이므로 $$-1 \\le x \\le 4$$ 따라서 정수 $x$는 $-1$, $0$, $1$, $2$, $3$, $4$의 **$6$**개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2^x=t 치환으로 이차부등식을 풀어 정수해의 개수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1/2<=2^x<=16에서 -1<=x<=4의 정수 6개를 세는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^x=t로 치환하여 이차부등식을 풀고 다시 밑이 2인 거듭제곱으로 환원해 정수해의 개수를 구하는 2단계 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환하여 (2t-1)(t-16)<=0(1/2<=2^x<=16)을 풀고 -1<=x<=4를 만족시키는 정수 6개를 구한다.",
    "decisiveStep": "2^(2x+1) = 2*(2^x)^2으로 분리하여 2t^2 - 33t + 16 <= 0을 (2t-1)(t-16) <= 0으로 인수분해하는 단계",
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
    "sourceQid": "P061-Q21",
    "sourceLocation": "P061 #21",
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
    "content": "모든 실수 $x$에 대하여 부등식 $9^x - 2 \\times 3^{x+1} + k^2 - 7 \\ge 0$이 성립하도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k \\le -4$ 또는 $k \\ge 4$",
      "$k < -4$",
      "$0 < k \\le 4$",
      "$-4 \\le k < 4$",
      "$k < 4$"
    ],
    "answer": "①",
    "solution": "$3^x = t$로 놓으면 모든 실수 $x$에 대하여 $t > 0$이므로 주어진 조건은 모든 양수 $t$에 대하여 부등식 $$f(t) = t^2 - 6t + k^2 - 7 \\ge 0$$ 이 성립하는 것과 같다. 이때 $$f(t) = (t - 3)^2 + k^2 - 16$$ 이므로 이차함수 $y = f(t)$의 그래프의 꼭짓점의 $t$좌표 $t = 3$은 $t > 0$의 범위에 포함된다. 따라서 $t > 0$에서 $f(t)$의 최솟값은 $f(3) = k^2 - 16$이므로 모든 양수 $t$에 대하여 $f(t) \\ge 0$이 성립하려면 $$\\begin{aligned} f(3) &= k^2 - 16 \\ge 0 \\\\ (k + 4)(k - 4) &\\ge 0 \\implies k \\le -4;\\text{ 또는 }; k \\ge 4 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모든 실수 x에서 성립하는 지수부등식의 상수 k의 범위를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        7
      ],
      "yRange": [
        -2,
        12
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(x - 3)^2 + 1",
          "domain": [
            0,
            6.2
          ],
          "style": "solid",
          "label": "y=f(t) (t>0)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 3,
          "style": "dashed",
          "label": "t=3"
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
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 10,
          "style": "hollow",
          "label": "(0, k^2-7)"
        },
        {
          "x": 3,
          "y": 1,
          "style": "filled",
          "label": "(3, k^2-16)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 치환 후 양수 정의역(t>0) 내부에 꼭짓점(t=3)이 위치함을 확인해 최솟값>=0 조건으로 푸는 3단계 문항이다.",
    "primaryMethod": "3^x=t(t>0)로 치환한 이차함수 f(t)=(t-3)^2+k^2-16의 대칭축 t=3>0이 양수 범위에 속하므로 최솟값 f(3)=k^2-16>=0을 풀어 k<=-4 또는 k>=4를 구한다.",
    "decisiveStep": "치환 변수 t>0의 범위 안에 이차함수 f(t)의 꼭짓점 t=3이 포함되므로 최솟값 f(3)>=0 조건을 세우는 단계",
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
    "sourceQid": "P061-Q22",
    "sourceLocation": "P061 #22",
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
    "content": "배양기에 들어 있는 미생물을 관찰하기 시작한 지 $t$시간 후의 미생물의 수를 $f(t)$라 하면 $$f(t) = 20 \\times 2^{\\frac{t}{a}} \\quad (a\\text{는 상수})$$ 인 관계가 성립한다. 미생물의 수가 처음의 $8$배로 증가하는 데에 $9$시간이 걸린다고 할 때, 미생물의 수가 처음의 $64$배가 되는 데에 걸리는 시간은?",
    "choices": [
      "$12$시간",
      "$15$시간",
      "$16$시간",
      "$18$시간",
      "$24$시간"
    ],
    "answer": "④",
    "solution": "미생물을 관찰하기 시작했을 때($t = 0$) 미생물의 수는 $$f(0) = 20 \\times 2^0 = 20$$ 이다. $9$시간 후 미생물의 수가 처음의 $8$배이므로 $$\\begin{aligned} f(9) = 20 \\times 2^{\\frac{9}{a}} &= 8 \\times 20 \\\\ 2^{\\frac{9}{a}} &= 8 = 2^3 \\implies \\dfrac{9}{a} = 3 \\implies a = 3 \\end{aligned}$$ 따라서 $f(t) = 20 \\times 2^{\\frac{t}{3}}$이다. 미생물의 수가 처음의 $64$배가 되는 데에 걸리는 시간을 $x$시간이라 하면 $$\\begin{aligned} 20 \\times 2^{\\frac{x}{3}} &= 64 \\times 20 \\\\ 2^{\\frac{x}{3}} &= 64 = 2^6 \\implies \\dfrac{x}{3} = 6 \\implies x = 18 \\end{aligned}$$ 그러므로 걸리는 시간은 $18$시간이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미생물 증식 지수함수 관계식에 수치를 대입해 푸는 문장제 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(9)=8*f(0)에서 a=3을 구하고 2^(x/3)=2^6에서 x=18을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 지수 관계식에 초기 조건을 대입해 상수를 구하고 목표 배수가 되는 시간을 지수방정식으로 푸는 2단계 활용 문항이다.",
    "primaryMethod": "f(0)=20과 f(9)=8*f(0)에서 2^(9/a)=2^3(a=3)을 구한 뒤 f(x)=64*f(0)에서 2^(x/3)=2^6을 풀어 x=18시간을 얻는다.",
    "decisiveStep": "9시간 후 처음의 8배(2^3배)가 된다는 조건으로부터 2^(9/a) = 2^3을 세워 상수 a = 3을 먼저 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_081",
    "rpmPrimaryRecordId": "H2-M1-RPM-081"
  },
  {
    "id": 18,
    "sourceQid": "P062-Q1-1",
    "sourceLocation": "P062 #1-1",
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
    "content": "함수 $y = \\left|\\left(\\dfrac{1}{3}\\right)^{x-1} - k\\right|$의 그래프와 직선 $y = 5$가 서로 다른 두 점에서 만나도록 하는 정수 $k$의 최솟값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "(i) $k \\le 0$일 때 모든 실수 $x$에 대하여 $\\left(\\dfrac{1}{3}\\right)^{x-1} - k > 0$이므로 $$y = \\left|\\left(\\dfrac{1}{3}\\right)^{x-1} - k\\right| = \\left(\\dfrac{1}{3}\\right)^{x-1} - k$$ 는 실수 전체에서 감소하는 함수이다. 따라서 직선 $y = 5$와 서로 다른 두 점에서 만나지 않는다.\n\n\n(ii) $k > 0$일 때 함수 $y = \\left(\\dfrac{1}{3}\\right)^{x-1} - k$의 그래프의 점근선은 직선 $y = -k$이므로, $x$축 아래에 있는 부분을 $x$축에 대하여 대칭이동한 함수 $y = \\left|\\left(\\dfrac{1}{3}\\right)^{x-1} - k\\right|$의 그래프의 접어 올린 부분의 점근선은 직선 $y = k$이다. 따라서 직선 $y = 5$와 서로 다른 두 점에서 만나려면 $$0 < 5 < k \\implies k > 5$$ 이어야 하므로 정수 $k$의 최솟값은 **$6$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값이 포함된 지수함수와 수평선의 교점 조건을 묻는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        5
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
          "expr": "abs((1/3)^(x - 1) - 6)",
          "domain": [
            -0.2,
            4.8
          ],
          "style": "solid",
          "label": "y=|(1/3)^(x-1)-k|"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 6,
          "style": "dashed",
          "label": "y=k"
        },
        {
          "type": "horizontal",
          "y": 5,
          "style": "solid",
          "label": "y=5"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "(2, 0)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 기호가 있는 지수함수의 그래프 개형과 대칭이동된 점근선의 위치를 이용해 교점이 2개일 조건을 구하는 3단계 문항이다.",
    "primaryMethod": "k>0일 때 함수 y=|(1/3)^(x-1)-k|의 접어 올린 부분의 점근선이 y=k이므로 직선 y=5와 서로 다른 두 점에서 만날 조건 k>5로부터 정수 k의 최솟값 6을 구한다.",
    "decisiveStep": "함수 y=(1/3)^(x-1)-k의 점근선 y=-k를 x축에 대칭이동한 점근선이 y=k이므로 두 교점이 생기려면 k>5이어야 함을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 19,
    "sourceQid": "P062-Q1-2",
    "sourceLocation": "P062 #1-2",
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
    "content": "두 함수 $y = \\left|9^x - 9\\right|$, $y = 3^{x+n}$의 그래프가 만나는 서로 다른 두 점의 $x$좌표를 각각 $\\alpha$, $\\beta$ ($\\alpha < \\beta$)라 할 때, $\\alpha < 0$, $1 < \\beta < 4$를 만족시키는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$f(x) = \\left|9^x - 9\\right|$, $g(x) = 3^{x+n}$이라 하자. 함수 $y = f(x)$의 그래프는 $(1, 0)$에서 $x$축과 만나고 $(0, 8)$을 지난다.\n\n\n1. $x < 1$에서 $f(x) = 9 - 9^x$은 감소하고 $g(x) = 3^{x+n}$은 증가하므로, 두 그래프의 교점의 $x$좌표 $\\alpha$가 $\\alpha < 0$이려면 $x = 0$에서 $f(0) < g(0)$이어야 한다. $$f(0) = 8 < g(0) = 3^n \\implies 3^n > 8 \\quad \\cdots\\cdots; \\text{㉠}$$\n\n\n2. $x > 1$에서 $f(x) = 9^x - 9$, $g(x) = 3^{x+n}$이고 $g(1) = 3^{1+n} > 0 = f(1)$이므로, 교점의 $x$좌표 $\\beta$가 $1 < \\beta < 4$이려면 $x = 4$에서 $g(4) < f(4)$이어야 한다. $$\\begin{aligned} 3^{4+n} &< 9^4 - 9 \\\\ 81 \\times 3^n &< 6561 - 9 = 6552 \\\\ 3^n &< \\dfrac{6552}{81} = \\dfrac{728}{9} = 80.\\dot{8} \\quad \\cdots\\cdots; \\text{㉡} \\end{aligned}$$\n\n\n㉠, ㉡의 공통 범위는 $$8 < 3^n < \\dfrac{728}{9}$$ 이므로 이를 만족시키는 자연수 $n$은 $2$, $3$ ($3^2 = 9$, $3^3 = 27$)이다. 따라서 구하는 모든 자연수 $n$의 값의 합은 $$2 + 3 = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수 그래프의 교점의 x좌표 범위로부터 자연수 n을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2,
        3
      ],
      "yRange": [
        -2,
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
          "expr": "abs(9^x - 9)",
          "domain": [
            -1.8,
            1.8
          ],
          "style": "solid",
          "label": "y=|9^x-9|"
        },
        {
          "expr": "3^(x + 2)",
          "domain": [
            -1.8,
            1.4
          ],
          "style": "solid",
          "label": "y=3^(x+n)"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 8,
          "style": "filled",
          "label": "(0, 8)"
        },
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "(1, 0)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수와 평행이동된 지수함수의 두 교점의 위치 범위를 경계점에서의 함숫값 부등식으로 전환해 자연수를 찾는 4단계 심화 문항이다.",
    "primaryMethod": "f(x)=|9^x-9|, g(x)=3^(x+n)에서 alpha<0일 조건 f(0)<g(0)(8<3^n)과 1<beta<4일 조건 g(4)<f(4)(3^n<728/9)를 연립해 자연수 n=2, 3의 합 5를 구한다.",
    "decisiveStep": "교점의 위치 조건 alpha<0과 1<beta<4를 경계점 x=0과 x=4에서의 함숫값 대소 비교 f(0)<g(0), g(4)<f(4)로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 20,
    "sourceQid": "P063-Q2-1",
    "sourceLocation": "P063 #2-1",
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
    "content": "함수 $f(x) = \\begin{cases} 2^x - 6 & (x < 2) \\[6pt] \\left(\\dfrac{1}{2}\\right)^{x-a} - \\left(\\dfrac{1}{2}\\right)^{2-a} - 2 & (x \\ge 2) \\end{cases}$에 대하여 $y = f(x)$의 그래프 위의 점 중에서 $y$좌표가 정수인 점이 $9$개가 되도록 하는 실수 $a$의 값의 범위는 $\\log_2 m < a \\le \\log_2 n$이다. $m + n$의 값은?",
    "choices": [
      "$40$",
      "$42$",
      "$44$",
      "$46$",
      "$48$"
    ],
    "answer": "③",
    "solution": "1. $x < 2$일 때: 함수 $y = 2^x - 6$의 그래프의 점근선은 직선 $y = -6$이고 $-6 < 2^x - 6 < 2^2 - 6 = -2$이다. 따라서 $x < 2$에서 $y$좌표가 정수인 점은 $y = -5, -4, -3$일 때의 $3$개이다.\n\n\n2. $x \\ge 2$일 때: 함수 $y = \\left(\\dfrac{1}{2}\\right)^{x-a} - \\left(\\dfrac{1}{2}\\right)^{2-a} - 2$의 그래프는 점 $(2, -2)$를 지나고 감소하며, 점근선은 직선 $$y = -\\left(\\dfrac{1}{2}\\right)^{2-a} - 2$$ 이다. 전체 그래프에서 $y$좌표가 정수인 점이 $9$개가 되려면 $x \\ge 2$에서 $y$좌표가 정수인 점이 $y = -2, -3, -4, -5, -6, -7$의 $6$개이어야 한다. 따라서 점근선의 위치가 $$\\begin{aligned} -8 &\\le -\\left(\\dfrac{1}{2}\\right)^{2-a} - 2 < -7 \\[4pt] -6 &\\le -2^{a-2} < -5 \\[4pt] 5 &< 2^{a-2} \\le 6 \\implies 20 < 2^a \\le 24 \\end{aligned}$$ 이어야 하므로 $\\log_2 20 < a \\le \\log_2 24$이다. 그러므로 $m = 20$, $n = 24$에서 $$m + n = 20 + 24 = 44$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별로 정의된 지수함수에서 y좌표가 정수인 점의 개수 조건을 푸는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2,
        6
      ],
      "yRange": [
        -9,
        1
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^x - 6",
          "domain": [
            -1.8,
            2
          ],
          "style": "solid",
          "label": "y=2^x-6 (x<2)"
        },
        {
          "expr": "5.5*(1/2)^(x - 2) - 7.5",
          "domain": [
            2,
            5.8
          ],
          "style": "solid",
          "label": "y=f(x) (x>=2)"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -6,
          "style": "dashed",
          "label": "y=-6"
        },
        {
          "type": "horizontal",
          "y": -7.5,
          "style": "dashed",
          "label": "y=-(1/2)^(2-a)-2"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": -2,
          "style": "filled",
          "label": "(2, -2)"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 지수함수의 치역과 점근선 경계에서의 등호 포함 여부를 정밀하게 따져 정수 격자점 개수를 맞추는 4단계 심화 문항이다.",
    "primaryMethod": "x<2에서 정수 y=-5, -4, -3의 3개임을 확인하고 x>=2에서 정수 y=-2, ..., -7의 6개가 되도록 점근선 조건 -8 <= -(1/2)^(2-a)-2 < -7(20 < 2^a <= 24)을 세워 m+n=44를 구한다.",
    "decisiveStep": "점근선 y = -(1/2)^(2-a)-2는 그래프가 닿지 않으므로 점근선이 -8일 때는 y=-8인 점이 생기지 않아 -8 <= 점근선 < -7에서 -8에 등호가 포함됨을 판정하는 단계",
    "crossConceptKeys": [
      "H22-A-01"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DEFINED"
    ],
    "integrationPattern": "INTRA_DOMAIN_BRIDGE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 21,
    "sourceQid": "P063-Q2-2",
    "sourceLocation": "P063 #2-2",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "content": "두 함수 $y = \\dfrac{1}{2} \\times 2^x - 3$, $y = -2^x + 9$의 그래프 및 $y$축으로 둘러싸인 영역(경계선 포함)에 속하는 점 중에서 $x$좌표와 $y$좌표가 모두 정수인 점의 개수를 구하시오.",
    "choices": [],
    "answer": "$29$",
    "solution": "두 함수 $y = 2^{x-1} - 3$과 $y = -2^x + 9$의 그래프의 교점의 $x$좌표를 구하면 $$\\begin{aligned} 2^{x-1} - 3 &= -2^x + 9 \\ \\dfrac{3}{2} \\times 2^x &= 12 \\implies 2^x = 8 = 2^3 \\implies x = 3 \\end{aligned}$$ 이므로 두 그래프는 점 $(3, 1)$에서 만난다. 따라서 두 그래프 및 $y$축($x = 0$)으로 둘러싸인 영역(경계선 포함)은 $$0 \\le x \\le 3, \\quad 2^{x-1} - 3 \\le y \\le -2^x + 9$$ 이다. 정수 $x$의 값에 따라 정수 $y$의 개수를 구하면:\n\n\n1. $x = 0$일 때: $-\\dfrac{5}{2} \\le y \\le 8$이므로 $y = -2, -1, 0, \\dots, 8$의 $11$개\n2. $x = 1$일 때: $-2 \\le y \\le 7$이므로 $y = -2, -1, 0, \\dots, 7$의 $10$개\n3. $x = 2$일 때: $-1 \\le y \\le 5$이므로 $y = -1, 0, 1, \\dots, 5$의 $7$개\n4. $x = 3$일 때: $1 \\le y \\le 1$이므로 $y = 1$의 $1$개\n\n\n따라서 구하는 점의 개수는 $$11 + 10 + 7 + 1 = 29$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수 그래프와 y축으로 둘러싸인 영역의 격자점 개수를 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        4
      ],
      "yRange": [
        -4,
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
          "expr": "2^(x - 1) - 3",
          "domain": [
            -0.5,
            3.3
          ],
          "style": "solid",
          "label": "y=(1/2)*2^x-3"
        },
        {
          "expr": "-2^x + 9",
          "domain": [
            -0.5,
            3.3
          ],
          "style": "solid",
          "label": "y=-2^x+9"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -3,
          "style": "dashed",
          "label": "y=-3"
        },
        {
          "type": "horizontal",
          "y": 9,
          "style": "dashed",
          "label": "y=9"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": -2.5,
          "style": "filled",
          "label": "(0, -5/2)"
        },
        {
          "x": 0,
          "y": 8,
          "style": "filled",
          "label": "(0, 8)"
        },
        {
          "x": 3,
          "y": 1,
          "style": "filled",
          "label": "(3, 1)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 그래프와 y축으로 둘러싸인 영역의 교점을 구하고 정수 x좌표별로 정수 y좌표의 개수를 세는 3단계 서답형 문항이다.",
    "primaryMethod": "두 그래프의 교점 (3, 1)을 구해 0<=x<=3에서 정수 x=0, 1, 2, 3별로 2^(x-1)-3 <= y <= -2^x+9를 만족시키는 정수 y의 개수 11, 10, 7, 1을 세어 합 29를 구한다.",
    "decisiveStep": "두 지수함수의 교점 x=3을 구해 영역의 x좌표 범위를 0<=x<=3으로 확정한 뒤 정수 x=0, 1, 2, 3마다 y의 범위를 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  }
];
