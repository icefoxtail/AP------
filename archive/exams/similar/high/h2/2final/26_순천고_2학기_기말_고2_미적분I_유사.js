window.examTitle = "26_순천고_2학기_기말_고2_미적분I_유사";

window.questionBank = [
  {
    "id": 1,
    "content": "함수 $f(x)=-x^3+12x-18$의 극댓값은? [3.2점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "④",
    "solution": "극댓값은 도함수의 부호가 양에서 음으로 바뀌는 곳에서 구한다.\n$f'(x)=-3x^2+12=-3(x+2)(x-2)$\n$x=2$의 왼쪽에서는 $f'(x)>0$, 오른쪽에서는 $f'(x)<0$이다.\n따라서 $x=2$에서 극대이다.\n$f(2)=-8+24-18=-2$이므로 정답은 ④이다.",
    "questionType": "객관식",
    "points": 3.2,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "미분",
      "극대",
      "도함수의 부호"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-112",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "도함수의 부호 변화로 극대점을 찾은 뒤 함숫값 계산",
    "decisiveStep": "도함수 −3(x+2)(x−2)의 부호가 양에서 음으로 바뀌는 곳은 x=2이므로 극댓값을 f(2)에서 구한다.",
    "sourceQid": 1,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 1,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 2,
    "content": "함수 $f(x)$에 대하여\n$\\displaystyle\\int f(x)\\,dx=-2x^3+3x^2+x+C$\n일 때, $f(0)+f(2)$의 값은? (단, $C$는 적분상수이다.) [3.2점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "부정적분의 양변을 미분하면 원래 함수 $f(x)$를 얻는다.\n$f(x)=-6x^2+6x+1$\n$f(0)=1$\n$f(2)=-24+12+1=-11$\n따라서 $f(0)+f(2)=1-11=-10$이므로 정답은 ①이다.",
    "questionType": "객관식",
    "points": 3.2,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-06",
    "standardUnit": "부정적분",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-M1-06-ANTIDERIVATIVE_CONCEPT",
    "subUnit": "부정적분의 뜻",
    "category": "부정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "부정적분",
      "미분과 적분의 관계"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-128",
    "problemTypeKey": "PT_INDEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_INDEFINITE_DIFFERENTIAL_RELATION",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "부정적분을 미분하여 두 함숫값의 합 계산",
    "decisiveStep": "−2x³+3x²+x+C를 미분해 f(x)=−6x²+6x+1을 얻고 여기에 0과 2를 각각 대입한다.",
    "sourceQid": 2,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 2,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 3,
    "content": "원점을 출발하여 수직선 위를 움직이는 점 $P$의 시각 $t$에서의 위치가 $x=-t^3+2t^2+8t$이다. 점 $P$가 출발 후 처음으로 다시 원점을 지나는 순간의 속도는? [3.3점]",
    "choices": [
      "$-36$",
      "$-32$",
      "$-28$",
      "$-24$",
      "$-20$"
    ],
    "answer": "④",
    "solution": "원점을 다시 지날 때는 위치가 $0$이다.\n$-t^3+2t^2+8t=0$\n$-t(t-4)(t+2)=0$\n출발 후이므로 $t>0$이고, 따라서 $t=4$이다.\n\n속도는 위치를 한 번 미분하여 구한다.\n$v(t)=-3t^2+4t+8$\n$v(4)=-48+16+8=-24$\n따라서 정답은 ④이다.",
    "questionType": "객관식",
    "points": 3.3,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-VELOCITY_ACCELERATION",
    "subUnit": "속도와 가속도",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "위치",
      "속도",
      "원점 재통과"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-125",
    "problemTypeKey": "PT_DERIVATIVE_MOTION",
    "templateKey": "TPL_MOTION_EVENT_ANALYSIS",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "위치가 다시 0인 양의 시각을 찾고 그 시각의 속도 계산",
    "decisiveStep": "위치가 0이 되는 식 −t(t−4)(t+2)=0에서 출발 후의 근 t=4만 골라 속도식 −3t²+4t+8에 대입한다.",
    "sourceQid": 3,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 3,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 4,
    "content": "정적분 $\\displaystyle\\int_3^4\\dfrac{x^3}{x-2}\\,dx-\\int_3^4\\dfrac{8}{x-2}\\,dx$의 값은? [3.3점]",
    "choices": [
      "$\\dfrac{52}{3}$",
      "$\\dfrac{58}{3}$",
      "$\\dfrac{64}{3}$",
      "$\\dfrac{70}{3}$",
      "$\\dfrac{76}{3}$"
    ],
    "answer": "④",
    "solution": "적분 구간이 같으므로 두 적분의 차를 하나로 합친다.\n$\\displaystyle\\int_3^4\\dfrac{x^3-8}{x-2}\\,dx$\n$x^3-8=(x-2)(x^2+2x+4)$이고 $3\\le x\\le4$에서 $x-2\\ne0$이다.\n$\\displaystyle\\int_3^4(x^2+2x+4)\\,dx$\n$=\\left[\\dfrac{x^3}{3}+x^2+4x\\right]_3^4$\n$=\\left(\\dfrac{64}{3}+16+16\\right)-(9+9+12)$\n$=\\dfrac{160}{3}-30=\\dfrac{70}{3}$\n따라서 정답은 ④이다.",
    "questionType": "객관식",
    "points": 3.3,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "standardUnitOrder": 7,
    "subUnitKey": "H22-M1-07-DEFINITE_INTEGRAL_CALCULATION",
    "subUnit": "정적분의 계산",
    "category": "정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정적분",
      "인수분해",
      "정적분의 선형성"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-111",
    "problemTypeKey": "PT_DEFINITE_INTEGRAL_OPERATION",
    "templateKey": "TPL_DEFINITE_PROPERTY_TRANSFORM",
    "difficultyBucket": 1,
    "crossConceptKeys": [
      "CC_CUBIC_FACTORIZATION_DIFFERENCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "같은 구간의 적분을 합친 후 세제곱의 차 인수분해",
    "decisiveStep": "두 정적분을 빼서 얻은 (x³−8)/(x−2)에서 구간 [3,4] 내내 0이 아닌 x−2를 약분해 x²+2x+4를 적분한다.",
    "sourceQid": 4,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 4,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 5,
    "content": "닫힌구간 $[-1,3]$에서 함수 $f(x)=x^3-3x^2+2$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [3.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "닫힌구간에서는 양 끝점과 도함수가 $0$인 점의 함수값을 비교한다.\n$f'(x)=3x^2-6x=3x(x-2)$\n$f'(x)=0$인 점은 $x=0,2$이다.\n$f(-1)=-1-3+2=-2$\n$f(0)=2$\n$f(2)=8-12+2=-2$\n$f(3)=27-27+2=2$\n따라서 $M=2$, $m=-2$이다.\n$M-m=2-(-2)=4$이므로 정답은 ③이다.",
    "questionType": "객관식",
    "points": 3.5,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "닫힌구간",
      "최댓값",
      "최솟값"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-114",
    "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
    "templateKey": "TPL_FUNCTION_DOMAIN_OPTIMIZATION",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "primaryMethod": "구간 끝점과 극점에서 함수값을 비교",
    "decisiveStep": "도함수 3x(x−2)가 0이 되는 x=0, 2와 구간의 양 끝점 −1, 3에서 함숫값을 비교해 최댓값과 최솟값을 가려낸다.",
    "sourceQid": 5,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 5,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 6,
    "content": "다음 그림과 같이 곡선 $y=-x^2+8x$와 직선 $y=ax$가 원점 $O$와 점 $P$에서 만난다. 두 그래프로 둘러싸인 도형의 넓이가 $\\dfrac{125}{6}$일 때, 점 $P$의 $x$좌표는? (단, $0<a<8$) [3.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "점 $P$의 $x$좌표를 $b$라 하자.\n$-x^2+8x=ax$에서 $x(8-a-x)=0$이므로\n$b=8-a>0$이다.\n\n$0\\le x\\le b$에서 두 그래프의 높이 차는\n$-x^2+(8-a)x=x(b-x)$이다.\n따라서 둘러싸인 넓이는\n$\\displaystyle S=\\int_0^b x(b-x)\\,dx$\n$=\\left[\\dfrac{b x^2}{2}-\\dfrac{x^3}{3}\\right]_0^b$\n$=\\dfrac{b^3}{2}-\\dfrac{b^3}{3}=\\dfrac{b^3}{6}$\n$\\dfrac{b^3}{6}=\\dfrac{125}{6}$이므로 $b^3=125$이다.\n$b>0$에서 $b=5$이므로 정답은 ④이다.",
    "questionType": "객관식",
    "points": 3.5,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-08",
    "standardUnit": "정적분의 활용",
    "standardUnitOrder": 8,
    "subUnitKey": "H22-M1-08-AREA",
    "subUnit": "정적분을 이용한 넓이",
    "category": "정적분의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "두 곡선 사이의 넓이",
      "교점",
      "정적분"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-096",
    "problemTypeKey": "PT_AREA_BY_DEFINITE_INTEGRAL",
    "templateKey": "TPL_AREA_CONDITION_MODEL_DETERMINATION",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_QUADRATIC_LINE_INTERSECTIONS"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "교점의 x좌표를 미지수로 삼아 넓이식을 세움",
    "decisiveStep": "교점 P의 x좌표를 b=8−a로 놓으면 두 그래프의 높이 차가 x(b−x)이므로 넓이 조건은 b³/6=125/6이 된다.",
    "sourceQid": 6,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 6,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "image": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사/q06-problem.svg",
    "imageAlt": "곡선과 직선이 원점과 점 P에서 만나는 그림.",
    "imageSize": "full"
  },
  {
    "id": 7,
    "content": "다항함수 $f(x)$가 모든 실수 $x$에 대하여\n$\\displaystyle f(x)=5x+\\int_0^3\\{f(t)-t\\}\\,dt$\n를 만족시킨다. $f(2)$의 값은? [3.6점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "③",
    "solution": "정적분의 값은 $x$와 무관한 상수이므로\n$\\displaystyle A=\\int_0^3\\{f(t)-t\\}\\,dt$라 놓는다.\n그러면 $f(x)=5x+A$이다.\n\n이 식을 적분 안에 대입하면\n$\\displaystyle A=\\int_0^3(4t+A)\\,dt$\n$=\\left[2t^2+At\\right]_0^3$\n$=18+3A$\n따라서 $-2A=18$, $A=-9$이다.\n$f(2)=10-9=1$이므로 정답은 ③이다.",
    "questionType": "객관식",
    "points": 3.6,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "standardUnitOrder": 7,
    "subUnitKey": "H22-M1-07-VARIABLE_LIMIT_INTEGRAL",
    "subUnit": "정적분과 함수의 관계",
    "category": "정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정적분 값",
      "함수 결정",
      "일차방정식"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-116",
    "problemTypeKey": "PT_DEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_INTEGRAL_VALUE_SYSTEM_FUNCTION_DETERMINATION",
    "difficultyBucket": 2,
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "primaryMethod": "정적분 값을 상수로 두고 일차방정식으로 결정",
    "decisiveStep": "주어진 정적분을 A로 놓고 f(t)=5t+A를 적분식에 대입하면 0부터 3까지 4t+A를 적분한 값이 A이므로 A=18+3A가 된다.",
    "sourceQid": 7,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 7,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 8,
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$의 도함수 $y=f'(x)$의 그래프가 다음과 같다. 함수 $f(x)$의 극댓값과 극솟값의 합이 $4$일 때, 극댓값은? [3.6점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "②",
    "solution": "그래프에서 도함수의 두 영점은 $-1,3$이다.\n$f$의 최고차항 계수가 $1$이므로\n$f'(x)=3(x+1)(x-3)=3x^2-6x-9$\n$f(x)=x^3-3x^2-9x+C$\n\n도함수의 부호는 $+$, $-$, $+$ 순서로 바뀐다.\n따라서 $x=-1$에서 극대, $x=3$에서 극소이다.\n$f(-1)=-1-3+9+C=5+C$\n$f(3)=27-27-27+C=-27+C$\n\n두 극값의 합이 $4$이므로\n$(5+C)+(-27+C)=4$\n$2C-22=4$, $C=13$\n극댓값은 $f(-1)=5+13=18$이므로 정답은 ②이다.",
    "questionType": "객관식",
    "points": 3.6,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "도함수 그래프",
      "극대와 극소",
      "적분상수"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-112",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_INDEFINITE_INTEGRAL"
    ],
    "conditionKeys": [
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "도함수 그래프를 식으로 복원하고 극값의 합으로 적분상수 결정",
    "decisiveStep": "도함수의 두 영점 −1, 3과 원함수의 최고차항 계수로 f′(x)=3(x+1)(x−3)을 복원해 적분하면 극값의 합 조건은 (5+C)+(−27+C)=4가 된다.",
    "sourceQid": 8,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 8,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "image": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사/q08-problem.svg",
    "imageAlt": "도함수의 그래프와 x축의 두 교점 A(-1,0), B(3,0).",
    "imageSize": "full"
  },
  {
    "id": 9,
    "content": "두 함수\n$f(x)=x^4+6x^2+7x+k$, $g(x)=2x^2-5x$\n에 대하여 모든 실수 $x$에서 $f(x)\\ge g(x)$가 성립하도록 하는 정수 $k$의 최솟값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "두 함수의 차가 항상 $0$ 이상이어야 한다.\n$h(x)=x^4+4x^2+12x$라 놓으면\n$f(x)-g(x)=h(x)+k$이다.\n\n$h'(x)=4x^3+8x+12$\n$=4(x+1)(x^2-x+3)$\n$x^2-x+3=\\left(x-\\dfrac12\\right)^2+\\dfrac{11}{4}>0$이므로\n$h'$의 부호는 $x+1$의 부호와 같다.\n따라서 $h$는 $x=-1$에서 최솟값을 갖는다.\n$h(-1)=1+4-12=-7$\n\n모든 실수에서 $h(x)+k\\ge0$이려면\n$-7+k\\ge0$, 즉 $k\\ge7$이다.\n따라서 정수 $k$의 최솟값은 $7$이므로 정답은 ⑤이다.",
    "questionType": "객관식",
    "points": 4,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "전역 부등식",
      "최솟값",
      "정수 조건"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-123",
    "problemTypeKey": "PT_DERIVATIVE_EQUATION_INEQUALITY",
    "templateKey": "TPL_GLOBAL_INEQUALITY_BY_DERIVATIVE",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "두 함수의 차의 전역 최솟값과 등호 허용 여부 판단",
    "decisiveStep": "두 함수의 차를 미분한 4(x+1)(x²−x+3)에서 이차인수가 항상 양수이므로 x=−1에서의 최솟값 −7+k가 0 이상이어야 한다.",
    "sourceQid": 9,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 9,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 10,
    "content": "다항함수 $f(x)$의 한 부정적분을 $F(x)$라 하면\n$\\displaystyle F(x)+\\int (x-1)f(x)\\,dx=-x^4+8x^3+3x^2$\n을 만족시킨다. 함수 $f(x)$가 $x=a$에서 최댓값 $M$을 가질 때, $M-a$의 값은? [4점]",
    "choices": [
      "$33$",
      "$36$",
      "$39$",
      "$42$",
      "$45$"
    ],
    "answer": "③",
    "solution": "$F'(x)=f(x)$이므로 주어진 식의 양변을 미분한다.\n$f(x)+(x-1)f(x)=-4x^3+24x^2+6x$\n$xf(x)=x(-4x^2+24x+6)$\n다항식의 항등식이므로\n$f(x)=-4x^2+24x+6$이다.\n\n완전제곱식으로 나타내면\n$f(x)=-4(x^2-6x)+6$\n$=-4(x-3)^2+42$\n따라서 $a=3$, $M=42$이다.\n$M-a=42-3=39$이므로 정답은 ③이다.",
    "questionType": "객관식",
    "points": 4,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-06",
    "standardUnit": "부정적분",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-M1-06-ANTIDERIVATIVE_CONCEPT",
    "subUnit": "부정적분의 뜻",
    "category": "부정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "부정적분",
      "항등식",
      "이차함수의 최댓값"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-128",
    "problemTypeKey": "PT_INDEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_INDEFINITE_DIFFERENTIAL_RELATION",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "부정적분 항등식을 미분한 뒤 이차함수의 최댓값 계산",
    "decisiveStep": "양변을 미분해 얻은 다항식의 항등식 xf(x)=x(−4x²+24x+6)에서 공통인수 x를 소거하고 f(x)=−4(x−3)²+42로 고쳐 꼭짓점을 읽는다.",
    "sourceQid": 10,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 10,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 11,
    "content": "수직선 위를 움직이는 점 $P$의 시각 $t\\,(t\\ge0)$에서의 속도가 $v(t)=t^2-4t+3$이다. 시각 $t=k$에서 속도에서 가속도를 뺀 값이 $-2$일 때, $t=0$부터 $t=k$까지 점 $P$가 움직인 거리는? (단, $k>0$) [4.2점]",
    "choices": [
      "$\\dfrac13$",
      "$\\dfrac23$",
      "$\\dfrac43$",
      "$\\dfrac83$",
      "$\\dfrac{10}{3}$"
    ],
    "answer": "④",
    "solution": "가속도는 속도를 미분한 값이므로 $v'(t)=2t-4$이다.\n$v(k)-v'(k)=-2$에서\n$k^2-4k+3-(2k-4)=-2$\n$k^2-6k+9=0$\n$(k-3)^2=0$이므로 $k=3$이다.\n\n움직인 거리는 속도의 절댓값을 적분한다.\n$v(t)=(t-1)(t-3)$이므로\n$0\\le t\\le1$에서는 $v(t)\\ge0$,\n$1\\le t\\le3$에서는 $v(t)\\le0$이다.\n\n$V(t)=\\dfrac{t^3}{3}-2t^2+3t$라 놓으면\n$V(0)=0$, $V(1)=\\dfrac43$, $V(3)=0$이다.\n$\\displaystyle\\int_0^3|v(t)|\\,dt$\n$=\\{V(1)-V(0)\\}-\\{V(3)-V(1)\\}$\n$=\\dfrac43+\\dfrac43=\\dfrac83$\n따라서 정답은 ④이다.",
    "questionType": "객관식",
    "points": 4.2,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-08",
    "standardUnit": "정적분의 활용",
    "standardUnitOrder": 8,
    "subUnitKey": "H22-M1-08-DISTANCE",
    "subUnit": "속도와 거리",
    "category": "정적분의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "속도",
      "가속도",
      "이동거리"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-119",
    "problemTypeKey": "PT_MOTION_BY_INTEGRAL",
    "templateKey": "TPL_VELOCITY_TO_POSITION_DISTANCE",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_DERIVATIVE_RULE"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "속도와 가속도 차로 시각을 결정하고 방향 전환점에서 거리 적분",
    "decisiveStep": "v(k)−v′(k)=−2에서 (k−3)²=0을 얻고, t=1에서 속도 부호가 바뀌므로 [0,1]과 [1,3]에서 구한 변위의 절댓값을 더한다.",
    "sourceQid": 11,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 11,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 12,
    "content": "삼차함수 $f(x)$의 도함수 $y=f'(x)$와 이차함수 $g(x)$의 도함수 $y=g'(x)$의 그래프가 다음과 같다. 두 그래프는 $y$축 위의 점과 $(c,0)$에서 만나고, 포물선의 두 $x$절편은 $a,c$이며 꼭짓점의 $x$좌표는 $b$이다. $a<b<0<c$일 때, 함수 $h(x)=f(x)-g(x)$에 대하여 옳은 것만을 있는 대로 고른 것은?\n<div class=\"question-note-box\">〈 보 기 〉\nㄱ. 열린구간 $(a,b)$에서 함수 $h(x)$는 감소한다.\nㄴ. 함수 $h(x)$는 $x=0$에서 극댓값을 갖는다.\nㄷ. $h(0)h(c)>0$이면 방정식 $h(x)=0$은 서로 다른 세 실근을 갖는다.</div> [4.2점]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$h'(x)=f'(x)-g'(x)$이므로 두 도함수 그래프의 위아래를 비교한다.\n두 그래프의 교점의 $x$좌표는 $0,c$이고, 포물선이 위로 열려 있다.\n따라서 $x<0$에서 $h'(x)>0$,\n$0<x<c$에서 $h'(x)<0$,\n$x>c$에서 $h'(x)>0$이다.\n\nㄱ. $a<b<0$이므로 $(a,b)$에서 $h'(x)>0$이다.\n따라서 $h$는 증가하므로 거짓이다.\n\nㄴ. $x=0$의 좌우에서 $h'$의 부호가 양에서 음으로 바뀐다.\n따라서 $h$는 $x=0$에서 극댓값을 가지므로 참이다.\n\nㄷ. $h(0)$은 극댓값, $h(c)$는 극솟값이고 $h(0)>h(c)$이다.\n$h(0)h(c)>0$이면 두 극값이 모두 양수이거나 모두 음수이다.\n두 극값이 모두 양수이면 $x<0$ 쪽에서만 $x$축과 한 번 만난다.\n두 극값이 모두 음수이면 $x>c$ 쪽에서만 $x$축과 한 번 만난다.\n따라서 실근은 하나이므로 거짓이다.\n\n옳은 것은 ㄴ뿐이므로 정답은 ②이다.",
    "questionType": "객관식",
    "points": 4.2,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-INCREASE_DECREASE",
    "subUnit": "함수의 증가와 감소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "도함수 그래프",
      "증가와 감소",
      "실근의 개수"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-120",
    "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
    "templateKey": "TPL_MONOTONICITY_DIRECT",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_LOCAL_EXTREMA_INTERSECTION_BOUNDS"
    ],
    "conditionKeys": [
      "COND_RANGE",
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "primaryMethod": "도함수 두 그래프의 차의 부호로 원함수 증감과 근 개수 판단",
    "decisiveStep": "두 도함수 그래프의 교점의 x좌표 0, c를 기준으로 h′의 부호가 양·음·양 순으로 바뀌므로 극댓값 h(0)과 극솟값 h(c)의 부호가 같으면 실근은 하나뿐이다.",
    "sourceQid": 12,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 12,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "image": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사/q12-problem.svg",
    "imageAlt": "a<b<0<c이고 두 도함수의 그래프가 y축 위와 (c,0)에서 만나는 그림.",
    "imageSize": "full"
  },
  {
    "id": 13,
    "content": "함수 $f(x)$는 모든 실수 $x$에 대하여 $f(x+4)=f(x)$를 만족시키고\n$\\displaystyle f(x)=\\begin{cases}3x^2&(0\\le x<1)\\\\9x-6&(1\\le x<3)\\\\-3x^2+48&(3\\le x<4)\\end{cases}$\n이다. $\\displaystyle\\int_1^k f(x)\\,dx=132$일 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "②",
    "solution": "먼저 한 주기 $[0,4]$에서의 적분을 구한다.\n$\\displaystyle\\int_0^1 3x^2\\,dx=[x^3]_0^1=1$\n$\\displaystyle\\int_1^3(9x-6)\\,dx$\n$=\\left[\\dfrac92x^2-6x\\right]_1^3=24$\n$\\displaystyle\\int_3^4(-3x^2+48)\\,dx$\n$=[-x^3+48x]_3^4=128-117=11$\n따라서 한 주기의 적분은 $1+24+11=36$이다.\n\n$132=3\\times36+24$이고 주기는 $4$이다.\n$1$에서 세 주기를 지나면 $13$이므로\n$\\displaystyle\\int_1^{13}f(x)\\,dx=108$이다.\n주기성에 의하여\n$\\displaystyle\\int_{13}^{15}f(x)\\,dx=\\int_1^3f(x)\\,dx=24$이다.\n따라서 $k=15$이다.\n$f$는 각 주기의 내부에서 양수이므로 적분값은 상한에 따라 증가하여 이 값은 유일하다.\n정답은 ②이다.",
    "questionType": "객관식",
    "points": 4.3,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "standardUnitOrder": 7,
    "subUnitKey": "H22-M1-07-DEFINITE_INTEGRAL_CALCULATION",
    "subUnit": "정적분의 계산",
    "category": "정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "주기함수",
      "구간 분할",
      "정적분"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-087",
    "problemTypeKey": "PT_DEFINITE_INTEGRAL_OPERATION",
    "templateKey": "TPL_DEFINITE_PROPERTY_TRANSFORM",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_PERIODIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "한 주기 적분과 나머지 구간 적분을 분리",
    "decisiveStep": "한 주기 4에 걸친 적분값이 36이므로 132=3×36+24로 나누고, 1에서 세 주기를 지난 뒤 남은 24를 구간 [1,3]의 적분값과 대응시킨다.",
    "sourceQid": 13,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 13,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 14,
    "content": "함수 $f(x)=2x^3+ax^2-6x$가 다음 조건을 만족시킨다.\n<div class=\"question-note-box\">(가) 닫힌구간 $[-1,0]$에서 감소한다.\n(나) 닫힌구간 $[-3,-2]$에서 증가한다.</div>\n$f(1)$의 최댓값은? (단, $a$는 상수이다.) [4.3점]",
    "choices": [
      "$-\\dfrac32$",
      "$-\\dfrac12$",
      "$\\dfrac12$",
      "$\\dfrac32$",
      "$\\dfrac52$"
    ],
    "answer": "③",
    "solution": "$f'(x)=6x^2+2ax-6$이다.\n(가)에서 $f'(-1)\\le0$이어야 하므로\n$6-2a-6\\le0$, 즉 $a\\ge0$이다.\n또 $f'$는 아래로 볼록한 이차함수이므로 $[-1,0]$에서 양 끝값의 최댓값보다 클 수 없다.\n$f'(-1)=-2a\\le0$, $f'(0)=-6<0$이므로 $a\\ge0$이면 (가)가 성립한다.\n\n(나)에서 $f'(-2)\\ge0$이어야 하므로\n$24-4a-6\\ge0$\n$18-4a\\ge0$, 즉 $a\\le\\dfrac92$이다.\n$0\\le a\\le\\dfrac92$일 때 $f'$의 꼭짓점의 $x$좌표는 $-\\dfrac a6\\ge-\\dfrac34$이다.\n그러므로 $[-3,-2]$에서 $f'$는 감소하고,\n이 구간의 최솟값 $f'(-2)=18-4a$가 $0$ 이상이어서 (나)도 성립한다.\n\n따라서 $0\\le a\\le\\dfrac92$이다.\n$f(1)=2+a-6=a-4$\n최댓값은 $\\dfrac92-4=\\dfrac12$이므로 정답은 ③이다.",
    "questionType": "객관식",
    "points": 4.3,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-INCREASE_DECREASE",
    "subUnit": "함수의 증가와 감소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "증가와 감소",
      "도함수 부호",
      "매개변수 범위"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-120",
    "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
    "templateKey": "TPL_MONOTONICITY_CONDITION",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY_RESTRICTED_DOMAIN"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "두 구간의 도함수 부호 조건으로 매개변수 범위 결정",
    "decisiveStep": "f′(−1)=−2a≤0과 f′(−2)=18−4a≥0에서 얻은 0≤a≤9/2가 두 구간 전체에서 충분한지 도함수 그래프의 볼록성과 꼭짓점 위치로 확인한다.",
    "sourceQid": 14,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 14,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 15,
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$가 다음 조건을 만족시킨다.\n<div class=\"question-note-box\">(가) 모든 실수 $x$에 대하여 $f(-x)=-f(x)$이다.\n(나) 방정식 $f(x)=k$의 서로 다른 실근의 개수가 $2$가 되도록 하는 모든 실수 $k$의 값의 곱은 $-256$이다.</div>\n$f'(3)$의 값은? [4.4점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "(가)에 의하여 $f$는 홀함수이므로\n$f(x)=x^3+bx$라 놓을 수 있다.\n서로 다른 실근이 $2$개인 수평선이 있으려면 극대와 극소가 존재해야 한다.\n따라서 $b<0$이고 $b=-3r^2\\;(r>0)$라 놓는다.\n\n$f'(x)=3(x^2-r^2)$이므로 극점은 $x=-r,r$이다.\n$f(-r)=-r^3+3r^3=2r^3$\n$f(r)=r^3-3r^3=-2r^3$\n수평선이 극점에 접할 때 서로 다른 교점이 $2$개이므로 (나)의 두 $k$는 이 극값이다.\n$(2r^3)(-2r^3)=-256$\n$-4r^6=-256$, $r^6=64$\n$r>0$에서 $r^2=4$이다.\n\n따라서 $f(x)=x^3-12x$이다.\n$f'(3)=3\\times9-12=15$이므로 정답은 ②이다.",
    "questionType": "객관식",
    "points": 4.4,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-ROOT_COUNT",
    "subUnit": "방정식의 근의 개수와 그래프",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "홀함수",
      "극값",
      "서로 다른 실근"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-124",
    "problemTypeKey": "PT_DERIVATIVE_EQUATION_INEQUALITY",
    "templateKey": "TPL_ROOT_COUNT_BY_EXTREMA",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_FUNCTION_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_EXACTLY_N_INPUTS_SATISFY_FUNCTION_RELATION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "수평선과 삼차함수의 두 교점 조건을 극값으로 환원",
    "decisiveStep": "홀함수이고 서로 다른 두 실근을 만드는 수평선이 있으므로 f(x)=x³−3r²x (r>0)로 놓고 두 극값 ±2r³의 곱으로 −4r⁶=−256을 얻는다.",
    "sourceQid": 15,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 15,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 16,
    "content": "$f(0)=3$, $g(0)=-1$인 두 다항함수 $f(x),g(x)$가 다음 조건을 만족시킨다.\n<div class=\"question-note-box\">(가) $f'(x)+g'(x)=4x+3$\n(나) $f'(x)g(x)+f(x)g'(x)=18x^2-4x+9$</div>\n$f(2)-g(-1)$의 값은? [4.4점]",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "①",
    "solution": "(가)는 $(f+g)'$, (나)는 $(fg)'$이므로 각각 적분한다.\n$f(x)+g(x)=2x^2+3x+C_1$\n$f(0)+g(0)=2$이므로 $C_1=2$이다.\n$f(x)g(x)=6x^3-2x^2+9x+C_2$\n$f(0)g(0)=-3$이므로 $C_2=-3$이다.\n\n합과 곱으로 두 함수의 차를 구한다.\n$\\{f(x)-g(x)\\}^2=\\{f(x)+g(x)\\}^2-4f(x)g(x)$\n$=(2x^2+3x+2)^2-4(6x^3-2x^2+9x-3)$\n$=(2x^2-3x+4)^2$\n여기서 $2x^2-3x+4=2\\left(x-\\dfrac34\\right)^2+\\dfrac{23}{8}>0$이다.\n$f-g$는 연속이고 $f(0)-g(0)=4>0$이므로\n$f(x)-g(x)=2x^2-3x+4$이다.\n\n두 식을 더하고 빼면\n$f(x)=2x^2+3$, $g(x)=3x-1$이다.\n$f(2)=11$, $g(-1)=-4$\n따라서 $f(2)-g(-1)=11-(-4)=15$이므로 정답은 ①이다.",
    "questionType": "객관식",
    "points": 4.4,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-06",
    "standardUnit": "부정적분",
    "standardUnitOrder": 6,
    "subUnitKey": "H22-M1-06-INITIAL_CONDITION",
    "subUnit": "적분상수와 초기조건",
    "category": "부정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "곱의 미분법",
      "부정적분",
      "초기값"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-113",
    "problemTypeKey": "PT_INDEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_DERIVATIVE_TO_FUNCTION",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_SUM_PRODUCT_SYSTEM",
      "CC_FUNCTION_CONTINUITY",
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "합과 곱의 도함수를 적분하고 초기값으로 두 함수 구분",
    "decisiveStep": "두 식을 적분해 얻은 합과 곱으로 (f−g)²=(2x²−3x+4)²을 만들고, 우변이 항상 양수이고 f(0)−g(0)=4이므로 연속인 f−g의 부호를 양으로 정한다.",
    "sourceQid": 16,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 16,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 17,
    "content": "시각 $t=0$에 동시에 원점을 출발하여 수직선 위를 움직이는 두 점 $P,Q$가 있다. 시각 $t\\,(t\\ge0)$에서 두 점의 속도는 각각 $v_1(t)=3-t$, $v_2(t)=2t^2-6t$이다. 옳은 것만을 있는 대로 고른 것은?\n<div class=\"question-note-box\">〈 보 기 〉\nㄱ. 시각 $t=2$에서 두 점이 움직이는 방향은 서로 반대이다.\nㄴ. $0\\le t\\le3$에서 두 점 사이의 거리의 최댓값은 $\\dfrac{27}{2}$이다.\nㄷ. $t=0$부터 $t=4$까지 점 $Q$가 움직인 거리는 $\\dfrac{38}{3}$이다.</div> [4.7점]",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "원점에서 출발하므로 두 점의 위치는\n$\\displaystyle x_P(t)=\\int_0^t(3-s)\\,ds=3t-\\dfrac{t^2}{2}$\n$\\displaystyle x_Q(t)=\\int_0^t(2s^2-6s)\\,ds=\\dfrac23t^3-3t^2$이다.\n\nㄱ. $v_1(2)=1>0$, $v_2(2)=8-12=-4<0$이다.\n속도의 부호가 서로 다르므로 움직이는 방향은 반대이다. 참이다.\n\nㄴ. $0\\le t\\le3$에서 $P$의 위치는 $0$ 이상이고 $Q$의 위치는 $0$ 이하이다.\n두 점 사이의 거리는\n$D(t)=x_P(t)-x_Q(t)=3t+\\dfrac52t^2-\\dfrac23t^3$이다.\n$D'(t)=3+5t-2t^2=(3-t)(2t+1)\\ge0$\n따라서 최댓값은 $t=3$에서의 값이다.\n$D(3)=9+\\dfrac{45}{2}-18=\\dfrac{27}{2}$이므로 참이다.\n\nㄷ. $v_2(t)=2t(t-3)$은 $0<t<3$에서 음수, $3<t\\le4$에서 양수이다.\n$x_Q(3)=18-27=-9$\n$x_Q(4)=\\dfrac{128}{3}-48=-\\dfrac{16}{3}$\n움직인 거리는\n$|x_Q(3)-x_Q(0)|+|x_Q(4)-x_Q(3)|$\n$=9+\\left(-\\dfrac{16}{3}+9\\right)=\\dfrac{38}{3}$이므로 참이다.\n\nㄱ, ㄴ, ㄷ이 모두 옳으므로 정답은 ⑤이다.",
    "questionType": "객관식",
    "points": 4.7,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-08",
    "standardUnit": "정적분의 활용",
    "standardUnitOrder": 8,
    "subUnitKey": "H22-M1-08-DISTANCE",
    "subUnit": "속도와 거리",
    "category": "정적분의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "두 점의 운동",
      "이동거리",
      "상대 위치"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-119",
    "problemTypeKey": "PT_MOTION_BY_INTEGRAL",
    "templateKey": "TPL_VELOCITY_TO_POSITION_DISTANCE",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_DERIVATIVE_SIGN_EXTREMA_ANALYSIS"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "속도의 부호와 위치 차 및 총 이동거리를 각각 판정",
    "decisiveStep": "0<t<3에서 두 점이 서로 반대 방향으로 움직여 [0,3]에서의 거리는 t=3일 때 최대이고, Q의 속도 2t(t−3)가 이때 부호를 바꾸므로 Q의 이동거리는 t=3 전후로 나누어 합한다.",
    "sourceQid": 17,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 17,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 18,
    "content": "다항함수 $f(x)$가 모든 실수 $x$에 대하여\n$\\displaystyle\\int_1^x(4t+5)f(t)\\,dt=3\\int_1^x(x+2)f(t)\\,dt$\n를 만족시킨다. $f(3)=8$일 때, $f(0)+f'(0)$의 값은? [4.7점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "③",
    "solution": "오른쪽 적분에서 $x+2$는 적분 변수 $t$와 무관하다.\n$\\displaystyle\\int_1^x(4t+5)f(t)\\,dt=3(x+2)\\int_1^x f(t)\\,dt$\n양변을 $x$에 대하여 미분하면\n$\\displaystyle(4x+5)f(x)=3\\int_1^x f(t)\\,dt+3(x+2)f(x)$\n$\\displaystyle(x-1)f(x)=3\\int_1^x f(t)\\,dt$\n다시 미분하면\n$f(x)+(x-1)f'(x)=3f(x)$\n$(x-1)f'(x)=2f(x)$이다.\n\n$f(3)=8$이므로 $f$는 영다항식이 아니다.\n$f$의 차수를 $n$, 최고차항의 계수를 $A\\ne0$이라 하면\n왼쪽의 최고차항 계수는 $nA$, 오른쪽은 $2A$이므로 $n=2$이다.\n$f(x)=A(x-1)^2+B(x-1)+C$라 놓아 대입하면\n$2A(x-1)^2+B(x-1)$\n$=2A(x-1)^2+2B(x-1)+2C$\n계수를 비교하여 $B=C=0$이다.\n따라서 $f(x)=A(x-1)^2$이다.\n$f(3)=4A=8$에서 $A=2$이다.\n\n$f(0)=2$, $f'(x)=4(x-1)$이므로 $f'(0)=-4$이다.\n$f(0)+f'(0)=2-4=-2$이므로 정답은 ③이다.",
    "questionType": "객관식",
    "points": 4.7,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "standardUnitOrder": 7,
    "subUnitKey": "H22-M1-07-VARIABLE_LIMIT_INTEGRAL",
    "subUnit": "정적분과 함수의 관계",
    "category": "정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "적분식의 미분",
      "곱의 미분법",
      "다항식 항등식"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-116",
    "problemTypeKey": "PT_DEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_DIFFERENTIATE_INTEGRAL_RELATION",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_DEGREE",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "변수 상한의 적분식을 두 번 미분하고 다항식의 차수와 계수 비교",
    "decisiveStep": "적분 변수 t와 무관한 x+2를 적분 밖으로 꺼내 두 번 미분하면 (x−1)f′(x)=2f(x)가 되므로 최고차항의 계수로 차수를 정하고 나머지 계수를 비교해 f(x)=A(x−1)²로 좁힌다.",
    "sourceQid": 18,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 18,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 19,
    "content": "두 사차함수 $f(x),g(x)$가 다음 조건을 만족시킨다.\n<div class=\"question-note-box\">(가) 모든 실수 $x$에 대하여 $f(-x)=f(x)$, $g(-x)=g(x)$이다.\n(나) 두 그래프가 만나는 점의 $x$좌표는 $-2,0,2$이다.\n(다) $\\displaystyle\\int_{-1}^0\\{f(x)+g(x)\\}\\,dx=\\dfrac{23}{5}$, $\\displaystyle\\int_0^1g(x)\\,dx=4$이다.</div>\n두 곡선 $y=f(x)$와 $y=g(x)$로 둘러싸인 부분의 넓이는? [4.8점]",
    "choices": [
      "$\\dfrac{112}{5}$",
      "$\\dfrac{116}{5}$",
      "$24$",
      "$\\dfrac{124}{5}$",
      "$\\dfrac{128}{5}$"
    ],
    "answer": "⑤",
    "solution": "$h(x)=f(x)-g(x)$라 놓는다.\n두 함수가 짝함수이므로 $h$도 짝함수이다.\n$h$의 영점은 $-2,0,2$이고, 짝함수이므로 $0$은 짝수 차수의 인수로 나타난다.\n따라서 $h(x)=A x^2(x^2-4)$로 놓을 수 있다.\n\n짝함수의 대칭성을 이용하면\n$\\displaystyle\\int_0^1(f+g)\\,dx=\\dfrac{23}{5}$이다.\n$\\displaystyle\\int_0^1 h(x)\\,dx$\n$=\\displaystyle\\int_0^1(f+g)\\,dx-2\\int_0^1g(x)\\,dx$\n$=\\dfrac{23}{5}-8=-\\dfrac{17}{5}$\n한편\n$\\displaystyle\\int_0^1A(x^4-4x^2)\\,dx$\n$=A\\left(\\dfrac15-\\dfrac43\\right)=-\\dfrac{17A}{15}$\n따라서 $-\\dfrac{17A}{15}=-\\dfrac{17}{5}$에서 $A=3$이다.\n\n$0<x<2$에서 $h(x)=3x^2(x^2-4)<0$이고 넓이는 좌우가 대칭이다.\n$\\displaystyle S=2\\int_0^2 3x^2(4-x^2)\\,dx$\n$=6\\left[\\dfrac43x^3-\\dfrac15x^5\\right]_0^2$\n$=6\\left(\\dfrac{32}{3}-\\dfrac{32}{5}\\right)=\\dfrac{128}{5}$\n따라서 정답은 ⑤이다.",
    "questionType": "객관식",
    "points": 4.8,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-08",
    "standardUnit": "정적분의 활용",
    "standardUnitOrder": 8,
    "subUnitKey": "H22-M1-08-AREA",
    "subUnit": "정적분을 이용한 넓이",
    "category": "정적분의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "짝함수",
      "교점",
      "정적분과 넓이"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-122",
    "problemTypeKey": "PT_AREA_BY_DEFINITE_INTEGRAL",
    "templateKey": "TPL_AREA_FROM_INTEGRAL_DATA",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_FUNCTION_SYMMETRY",
      "CC_POLYNOMIAL_FACTORIZATION",
      "CC_ODD_EVEN_FUNCTION_INTEGRATION"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "짝함수 차의 인수 구조를 복원하고 적분 정보로 계수 결정",
    "decisiveStep": "짝함수 f−g의 영점 −2, 0, 2 중 0은 중근이므로 f(x)−g(x)=Ax²(x²−4)로 놓고, [0,1]에서 이 차의 적분값을 23/5−2×4로 구해 A를 결정한다.",
    "sourceQid": 19,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 19,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 20,
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$에 대하여, 구간 $(-\\infty,t]$에서 $f(x)$의 최댓값을 $g(t)$라 하자. 함수 $g$가 다음 조건을 만족시킨다.\n<div class=\"question-note-box\">(가) 함수 $g$는 $t=0$에서 미분가능하지 않다.\n(나) $p-q=6$, $g(p)=g(q)=2$인 두 실수 $p,q$가 존재한다.</div>\n이 조건을 만족시키는 모든 함수 $f(x)$에 대하여 $f(-1)$의 최댓값은? [4.8점]",
    "choices": [
      "$-29$",
      "$-27$",
      "$-25$",
      "$-23$",
      "$-21$"
    ],
    "answer": "④",
    "solution": "$g(t)$는 $t$까지의 함수값 중 가장 큰 값이므로 감소하지 않는다.\n$p>q$인데 $g(p)=g(q)=2$이므로 $[q,p]$에서 $g$는 상수 $2$이다.\n따라서 $f$에는 극대점이 있고 그 극댓값은 $2$이다.\n극대점의 $x$좌표를 $u$라 하자.\n\n$f$가 극대점 이후 내려갔다가 다시 높이 $2$에 도달하는 점을 $w$라 하면,\n$g$는 $u\\le t\\le w$에서 $2$로 일정하다.\n$t=u$에서는 $f'(u)=0$이므로 좌우 미분계수가 모두 $0$이다.\n$t=w$에서는 왼쪽 미분계수가 $0$, 오른쪽 미분계수가 $f'(w)>0$이다.\n따라서 (가)에 의하여 $w=0$이다.\n\n$f(x)-2$는 $x=u$에서 중근, $x=0$에서 한 근을 갖는 최고차항 계수 $1$인 삼차식이다.\n$f(x)=2+x(x-u)^2$\n상수 구간의 길이는 $0-u=-u$이므로 (나)에서 $-u\\ge6$이다.\n$L=-u$라 놓으면 $L\\ge6$이고\n$f(x)=2+x(x+L)^2$이다.\n\n$f(-1)=2-(L-1)^2$\n$L\\ge6$이면 $L-1\\ge5$이므로\n$f(-1)\\le2-25=-23$이다.\n$L=6$일 때 상수 구간은 $[-6,0]$이어서 주어진 조건을 만족하며 등호가 성립한다.\n따라서 최댓값은 $-23$이므로 정답은 ④이다.",
    "questionType": "객관식",
    "points": 4.8,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "누적 최댓값",
      "극대점",
      "중근",
      "최적화"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-114",
    "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
    "templateKey": "TPL_FUNCTION_DOMAIN_OPTIMIZATION",
    "difficultyBucket": 5,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_FUNCTION_VALUE_CONSTRAINT",
      "COND_RANGE"
    ],
    "integrationPattern": "REINTERPRETATION",
    "primaryMethod": "누적 최댓값의 상수구간과 미분불가능점으로 삼차식 복원",
    "decisiveStep": "g가 2로 일정한 구간의 오른쪽 끝이 미분 불가능한 t=0이고 길이 L은 6 이상이므로 왼쪽 끝 −L을 f(x)−2의 중근으로 보아 f(x)=2+x(x+L)²로 쓴다.",
    "sourceQid": 20,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 20,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사/q20-solution.svg",
    "solutionImageAlt": "L=6일 때 f(x)=2+x(x+6)^2와 g의 상수구간 [-6,0].",
    "solutionImageCaption": "L=6일 때 f(x)=2+x(x+6)^2와 g의 상수구간 [-6,0].",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "content": "서답형 1. 함수 $f(x)=x^3+ax^2+bx+2$가 모든 두 실수 $x_1<x_2$에 대하여 $f(x_1)<f(x_2)$를 만족시킨다. $f(-1)=-\\dfrac73$일 때, 실수 $b$의 값의 범위를 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$\\dfrac43\\le b\\le\\dfrac{25}{3}$",
    "solution": "먼저 주어진 함수값에서 두 계수의 관계를 구한다.\n$f(-1)=-1+a-b+2=-\\dfrac73$\n$a-b+1=-\\dfrac73$\n$b=a+\\dfrac{10}{3}$이다.\n\n$f$는 실수 전체에서 증가하므로 모든 실수 $x$에서 $f'(x)\\ge0$이어야 한다.\n$f'(x)=3x^2+2ax+b$\n이 이차식의 최고차항 계수가 양수이므로 판별식이 $0$ 이하이어야 한다.\n$(2a)^2-12b\\le0$\n$a^2\\le3b=3a+10$\n$a^2-3a-10\\le0$\n$(a-5)(a+2)\\le0$\n따라서 $-2\\le a\\le5$이다.\n\n판별식이 $0$인 경계에서도 도함수는 한 점에서만 $0$이고 나머지에서는 양수이므로 $f$는 엄격히 증가한다.\n따라서 양 끝값을 모두 포함한다.\n$b=a+\\dfrac{10}{3}$에 대입하면\n$-2+\\dfrac{10}{3}\\le b\\le5+\\dfrac{10}{3}$\n따라서 구하는 범위는 $\\dfrac43\\le b\\le\\dfrac{25}{3}$이다.",
    "questionType": "서술형",
    "points": 4,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-INCREASE_DECREASE",
    "subUnit": "함수의 증가와 감소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "증가함수",
      "판별식",
      "계수 범위"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-120",
    "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
    "templateKey": "TPL_MONOTONICITY_CONDITION",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_STRICT_MONOTONE_VALUES",
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "전역 증가 조건을 도함수 이차식의 판별식으로 환원",
    "decisiveStep": "f(−1)=−7/3에서 얻은 b=a+10/3을 도함수의 판별식 조건 a²≤3b에 대입하고, 등호일 때도 도함수가 한 점에서만 0이므로 양 끝값을 포함한다.",
    "sourceQid": 21,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 21,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 22,
    "content": "서답형 2. 실수 전체에서 연속인 함수\n$\\displaystyle f(x)=\\begin{cases}-x^3+3x^2+9x&(x<4)\\\\4x+a&(x\\ge4)\\end{cases}$\n가 있다. 함수 $f(x)$의 극댓값을 $M$, 두 극솟값 중 큰 값을 $m$이라 할 때, $M-m$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$7$",
    "solution": "$x=4$에서 연속이므로 왼쪽 식과 오른쪽 식의 함수값이 같다.\n$-64+48+36=16+a$\n$20=16+a$이므로 $a=4$이다.\n\n$x<4$에서\n$f'(x)=-3x^2+6x+9=-3(x+1)(x-3)$이다.\n$x<-1$에서 감소, $-1<x<3$에서 증가, $3<x<4$에서 감소한다.\n따라서 $x=-1$에서 극소, $x=3$에서 극대이다.\n$f(-1)=1+3-9=-5$\n$f(3)=-27+27+27=27$\n\n$x\\ge4$에서는 $f(x)=4x+4$로 증가한다.\n$x=4$의 왼쪽에서는 감소하고 오른쪽에서는 증가하므로 $x=4$에서도 극소이다.\n$f(4)=20$\n\n두 극솟값은 $-5,20$이므로 $m=20$이고, 극댓값은 $M=27$이다.\n따라서 $M-m=27-20=7$이다.",
    "questionType": "서술형",
    "points": 5,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "standardUnitOrder": 5,
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "category": "도함수의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "조각함수",
      "연속",
      "극값"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-127",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "templateKey": "TPL_EXTREMA_STRUCTURE_COUNT",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_FUNCTION_CONTINUITY"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "primaryMethod": "연속 조건 및 조각함수 연결점의 좌우 증감으로 극값 판정",
    "decisiveStep": "x=4에서 연속이고 왼쪽의 감소가 오른쪽의 증가로 바뀌므로 f(4)=20도 극솟값에 포함해 f(−1)=−5와 비교한다.",
    "sourceQid": 22,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 22,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 23,
    "content": "서답형 3. 두 상수 $a,b$에 대하여 실수 전체에서 연속인 함수 $f(x)$가\n$\\displaystyle f(x)=\\begin{cases}ax+b&(x\\le2)\\\\-ax+2&(x>2)\\end{cases}$\n이고, $\\displaystyle\\int_{-1}^4 f(x)\\,dx=\\int_{-1}^0 f(x)\\,dx$를 만족시킨다. $f(-3)-f(5)$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$-\\dfrac43$",
    "solution": "$x=2$에서 연속이므로\n$2a+b=-2a+2$\n$b=2-4a$이다.\n\n두 정적분에서 공통 구간 $[-1,0]$을 빼면\n$\\displaystyle\\int_0^4 f(x)\\,dx=0$이다.\n함수의 식이 바뀌는 $x=2$에서 적분을 나눈다.\n$\\displaystyle\\int_0^2(ax+b)\\,dx+\\int_2^4(-ax+2)\\,dx=0$\n$(2a+2b)+(-6a+4)=0$\n$-4a+2b+4=0$\n$b=2-4a$를 대입하면\n$-4a+4-8a+4=0$\n$-12a+8=0$, $a=\\dfrac23$\n$b=2-\\dfrac83=-\\dfrac23$\n\n$-3\\le2$이므로 $f(-3)=-2-\\dfrac23=-\\dfrac83$이다.\n$5>2$이므로 $f(5)=-\\dfrac{10}{3}+2=-\\dfrac43$이다.\n따라서 $f(-3)-f(5)=-\\dfrac83+\\dfrac43=-\\dfrac43$이다.",
    "questionType": "서술형",
    "points": 5,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "standardUnitOrder": 7,
    "subUnitKey": "H22-M1-07-DEFINITE_INTEGRAL_CALCULATION",
    "subUnit": "정적분의 계산",
    "category": "정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "연속",
      "구간 분할",
      "정적분"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-087",
    "problemTypeKey": "PT_DEFINITE_INTEGRAL_OPERATION",
    "templateKey": "TPL_DEFINITE_EVALUATION",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_FUNCTION_CONTINUITY",
      "CC_LINEAR_SYSTEM"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "연속 조건과 구간을 나눈 정적분으로 연립방정식 구성",
    "decisiveStep": "공통 적분 구간 [−1,0]을 없앤 뒤 x=2에서 적분을 나누어 얻은 −4a+2b+4=0과 연속 조건 b=2−4a를 연립한다.",
    "sourceQid": 23,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 23,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 24,
    "content": "서답형 4. 다항함수 $f(x)$가 모든 실수 $x$에 대하여\n$\\displaystyle\\int_0^x\\{f(t)-4\\}\\,dt=x^3-\\dfrac{3}{10}x^2\\int_{-1}^1f(t)\\,dt$\n를 만족시키고, 함수 $g(x)$는\n$\\displaystyle g(x)=\\begin{cases}f(-x)&(x<0)\\\\f(x)&(x\\ge0)\\end{cases}$\n이다. 곡선 $y=g(x)$와 직선 $y=k$가 서로 다른 네 점에서 만나고, 이 두 그래프로 둘러싸인 세 부분의 넓이가 모두 같을 때, $k+f(2k)$의 값을 구하는 과정을 서술하시오. (단, $k$는 상수이다.) [6점]",
    "choices": [],
    "answer": "$30$",
    "solution": "$\\displaystyle I=\\int_{-1}^1f(t)\\,dt$라 놓고 주어진 식을 미분한다.\n$f(x)-4=3x^2-\\dfrac35xI$\n$f(x)=3x^2-\\dfrac35Ix+4$\n\n$[-1,1]$에서 일차항의 적분은 $0$이므로\n$\\displaystyle I=\\int_{-1}^1(3x^2+4)\\,dx$\n$=[x^3+4x]_{-1}^1=5-(-5)=10$\n따라서\n$f(x)=3x^2-6x+4=3(x-1)^2+1$이다.\n\n$g(x)=f(|x|)$이므로 그래프는 $y$축에 대하여 대칭이다.\n양의 쪽 꼭짓점은 $(1,1)$이고 $g(0)=4$이다.\n수평선과 서로 다른 네 점에서 만나려면 $1<k<4$이다.\n양의 두 교점의 $x$좌표를 $\\alpha,\\beta$라 하면\n$0<\\alpha<1<\\beta$이고 포물선의 대칭성에 의하여 $\\alpha+\\beta=2$이다.\n\n가운데 부분의 넓이는\n$\\displaystyle S_0=2\\int_0^\\alpha\\{f(x)-k\\}\\,dx$이다.\n오른쪽 부분은 $x=1$에 대하여 대칭이므로 그 넓이는\n$\\displaystyle S_1=2\\int_\\alpha^1\\{k-f(x)\\}\\,dx$이다.\n세 부분의 넓이가 같으므로 $S_0=S_1$이다.\n$\\displaystyle\\int_0^\\alpha(f-k)\\,dx=\\int_\\alpha^1(k-f)\\,dx$\n오른쪽 항을 왼쪽으로 옮기면\n$\\displaystyle\\int_0^1\\{f(x)-k\\}\\,dx=0$\n$\\displaystyle k=\\int_0^1f(x)\\,dx$\n$=[x^3-3x^2+4x]_0^1=1-3+4=2$\n\n$1<2<4$이므로 네 교점 조건도 만족한다.\n$f(2k)=f(4)=48-24+4=28$\n따라서 $k+f(2k)=2+28=30$이다.",
    "questionType": "서술형",
    "points": 6,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-08",
    "standardUnit": "정적분의 활용",
    "standardUnitOrder": 8,
    "subUnitKey": "H22-M1-08-AREA",
    "subUnit": "정적분을 이용한 넓이",
    "category": "정적분의 활용",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "적분 항등식",
      "대칭",
      "같은 넓이"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-096",
    "problemTypeKey": "PT_AREA_BY_DEFINITE_INTEGRAL",
    "templateKey": "TPL_AREA_CONDITION_MODEL_DETERMINATION",
    "difficultyBucket": 5,
    "crossConceptKeys": [
      "CC_FUNDAMENTAL_THEOREM_OF_CALCULUS_LEIBNIZ",
      "CC_ODD_EVEN_FUNCTION_INTEGRATION",
      "CC_FUNCTION_SYMMETRY",
      "CC_PARABOLA_AXIS_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_PIECEWISE_DOMAIN_PARTITION",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "적분 항등식으로 함수를 복원하고 두 대칭성을 이용해 같은 넓이 조건 정리",
    "decisiveStep": "복원한 f(x)=3(x−1)²+1을 이용해 가운데 영역은 y축, 오른쪽 영역은 직선 x=1을 기준으로 절반씩 비교하면 두 넓이가 같다는 조건이 ∫₀¹(f(x)−k)dx=0으로 바뀐다.",
    "sourceQid": 24,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 24,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사/q24-solution.svg",
    "solutionImageAlt": "g(x)=3(|x|-1)^2+1과 y=2가 만드는 세 넓이는 서로 같다.",
    "solutionImageCaption": "g(x)=3(|x|-1)^2+1과 y=2가 만드는 세 넓이는 서로 같다.",
    "solutionImageSize": "full"
  }
];
