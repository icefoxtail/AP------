window.examTitle = "26_순천고_2학기_기말_고2_미적분I_유사3";

window.questionBank = [
  {
    "id": 1,
    "content": "함수 $f(x)=x^3-6x^2+9x+4$가 극대가 되는 $x$의 값은? [3.2점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "극대가 되는 점은 도함수의 부호가 양수에서 음수로 바뀌는 곳이다.\n$f'(x)=3x^2-12x+9$\n$=3(x-1)(x-3)$\n$x<1$에서 $f'(x)>0$, $1<x<3$에서 $f'(x)<0$이다.\n따라서 $x=1$에서 증가하다가 감소하므로 극대가 된다.\n\n따라서 정답은 ④이다.",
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
      "증가·감소와 극값",
      "도함수의 부호 변화로 극대점 판정"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-112",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "도함수의 부호 변화로 극대점 판정",
    "decisiveStep": "f′(x)=3(x−1)(x−3)의 두 근 중 x=1에서만 도함수의 부호가 양수에서 음수로 바뀌므로 이 점에서 극대가 된다.",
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
    "content": "함수 $f(x)$에 대하여 $\\displaystyle\\int\\{f(x)+2\\}\\,dx=2x^3-3x^2+5x+C$일 때, $f(2)$의 값은? (단, $C$는 적분상수이다.) [3.2점]",
    "choices": [
      "$9$",
      "$12$",
      "$15$",
      "$18$",
      "$21$"
    ],
    "answer": "③",
    "solution": "부정적분한 식을 미분하면 피적분함수가 된다.\n$f(x)+2=(2x^3-3x^2+5x+C)'$\n$=6x^2-6x+5$\n$f(x)=6x^2-6x+3$\n$f(2)=24-12+3=15$\n\n따라서 정답은 ③이다.",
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
      "부정적분의 뜻",
      "부정적분과 미분의 관계"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-128",
    "problemTypeKey": "PT_INDEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_INDEFINITE_DIFFERENTIAL_RELATION",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "primaryMethod": "부정적분과 미분의 관계",
    "decisiveStep": "부정적분을 미분해 얻은 6x²−6x+5는 f(x)+2이므로 2를 뺀 식에 x=2를 대입한다.",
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
    "content": "원점을 출발하여 수직선 위를 움직이는 점 $P$의 시각 $t(t\\ge0)$에서의 위치가 $x=-t^3+2t^2+15t$이다. 출발 후 처음으로 다시 원점을 지나는 순간의 속력은? [3.3점]",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$40$"
    ],
    "answer": "⑤",
    "solution": "다시 원점을 지날 때 위치가 $0$이므로\n$-t^3+2t^2+15t=-t(t-5)(t+3)=0$\n$t>0$인 해는 $t=5$이다.\n속도는 위치를 미분하여 구한다.\n$v(t)=-3t^2+4t+15$\n$v(5)=-75+20+15=-40$\n속력은 속도의 절댓값이므로 $|v(5)|=40$이다.\n\n따라서 정답은 ⑤이다.",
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
      "속도와 가속도",
      "원점 복귀 시각에서 속력 계산"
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
    "primaryMethod": "원점 복귀 시각에서 속력 계산",
    "decisiveStep": "위치가 0이 되는 식 −t(t−5)(t+3)=0에서 양의 해 t=5를 고르고, 그때의 속도 −40에 절댓값을 취해 속력을 구한다.",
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
    "content": "정적분 $\\displaystyle\\int_0^2\\dfrac{x^3}{x+1}\\,dx-\\int_2^0\\dfrac{1}{x+1}\\,dx$의 값은? [3.3점]",
    "choices": [
      "$\\dfrac43$",
      "$\\dfrac53$",
      "$\\dfrac83$",
      "$\\dfrac{10}3$",
      "$\\dfrac{11}3$"
    ],
    "answer": "③",
    "solution": "두 번째 적분의 상한과 하한을 바꾸면 부호가 바뀐다.\n$\\displaystyle\\int_0^2\\dfrac{x^3}{x+1}\\,dx-\\int_2^0\\dfrac1{x+1}\\,dx$\n$=\\displaystyle\\int_0^2\\dfrac{x^3+1}{x+1}\\,dx$\n$x^3+1=(x+1)(x^2-x+1)$이므로\n$=\\displaystyle\\int_0^2(x^2-x+1)\\,dx$\n$=\\left[\\dfrac{x^3}3-\\dfrac{x^2}2+x\\right]_0^2$\n$=\\dfrac83-2+2=\\dfrac83$\n\n따라서 정답은 ③이다.",
    "questionType": "객관식",
    "points": 3.3,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "standardUnitOrder": 7,
    "subUnitKey": "H22-M1-07-DEFINITE_INTEGRAL_PROPERTIES",
    "subUnit": "정적분의 성질",
    "category": "정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정적분의 성질",
      "정적분의 구간 방향과 합의 성질"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-117",
    "problemTypeKey": "PT_DEFINITE_INTEGRAL_OPERATION",
    "templateKey": "TPL_DEFINITE_PROPERTY_TRANSFORM",
    "difficultyBucket": 1,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "정적분의 구간 방향과 합의 성질",
    "decisiveStep": "두 번째 적분의 위끝과 아래끝을 바꿔 두 적분을 더하면 [0,2]에서 피적분함수가 (x³+1)/(x+1)=x²−x+1로 정리된다.",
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
    "content": "닫힌구간 $[0,3]$에서 함수 $f(x)=-x^3+6x^2-9x+7$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [3.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "닫힌구간에서는 양 끝점과 구간 안의 극값을 비교한다.\n$f'(x)=-3x^2+12x-9=-3(x-1)(x-3)$\n$0<x<1$에서는 감소하고 $1<x<3$에서는 증가한다.\n$f(0)=7$\n$f(1)=-1+6-9+7=3$\n$f(3)=-27+54-27+7=7$\n따라서 $M=7$, $m=3$이므로 $M-m=4$이다.\n\n따라서 정답은 ②이다.",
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
      "최대·최소",
      "닫힌구간의 끝점과 극값 비교"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-114",
    "problemTypeKey": "PT_DERIVATIVE_MAX_MIN",
    "templateKey": "TPL_FUNCTION_DOMAIN_OPTIMIZATION",
    "difficultyBucket": 1,
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "primaryMethod": "닫힌구간의 끝점과 극값 비교",
    "decisiveStep": "구간 (0,1)에서 감소하고 (1,3)에서 증가하므로 두 끝점의 함숫값 7과 내부 극솟값 f(1)=3을 비교한다.",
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
    "content": "다음 그림과 같이 곡선 $y=-(x-1)^2+4(x-1)$과 직선 $y=a(x-1)$로 둘러싸인 도형의 넓이가 $\\dfrac92$이다. 두 그래프의 교점 중 $(1,0)$이 아닌 점의 $y$좌표는? (단, $0<a<4$이다.) [3.5점]",
    "choices": [
      "$\\dfrac72$",
      "$3$",
      "$\\dfrac52$",
      "$2$",
      "$\\dfrac32$"
    ],
    "answer": "②",
    "solution": "두 그래프의 교점은\n$-(x-1)^2+4(x-1)=a(x-1)$\n$(x-1)\\{4-a-(x-1)\\}=0$\n따라서 $x=1$, $x=5-a$이다.\n$d=4-a>0$으로 놓으면 다른 교점의 $x$좌표는 $1+d$이다.\n두 교점 사이에서 위쪽 곡선과 아래쪽 직선의 차를 직접 적분한다.\n$S=\\displaystyle\\int_1^{1+d}\\{-(x-1)^2+d(x-1)\\}\\,dx$\n$=\\displaystyle\\int_1^{1+d}\\{-x^2+(d+2)x-(d+1)\\}\\,dx$\n$=\\left[-\\dfrac{x^3}{3}+\\dfrac{d+2}{2}x^2-(d+1)x\\right]_1^{1+d}$\n$=\\dfrac{(d+1)^2(d-2)+(3d+2)}6$\n$=\\dfrac{d^3}6$\n$\\dfrac{d^3}6=\\dfrac92$에서 $d^3=27$, $d=3$이다.\n$a=4-d=1$이고, 다른 교점의 $x$좌표는 $1+d=4$이다.\n따라서 구하는 $y$좌표는 $a(x-1)=1\\times(4-1)=3$이다.\n\n따라서 정답은 ②이다.",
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
      "넓이",
      "두 곡선의 교점과 넓이 조건"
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
    "primaryMethod": "두 곡선의 교점과 넓이 조건",
    "decisiveStep": "두 교점의 x좌표 차를 d=4−a로 놓고 [1,1+d]에서 포물선과 직선의 높이 차를 적분하면 d³/6=9/2가 되어 다른 교점의 높이 ad를 구할 수 있다.",
    "sourceQid": 6,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 6,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "image": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사3/q06-problem.svg",
    "imageAlt": "교점 (1,0)을 공유하는 포물선과 직선으로 둘러싸인 도형이다.",
    "imageSize": "full"
  },
  {
    "id": 7,
    "content": "다항함수 $f(x)$가 모든 실수 $x$에 대하여 $\\displaystyle f(x)=4x+2\\int_0^1 f(t)\\,dt$를 만족시킨다. 방정식 $f(x)=0$의 해는? [3.6점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "정적분 값은 $x$에 관계없는 상수이므로 $A=\\displaystyle\\int_0^1f(t)\\,dt$라 놓는다.\n$f(x)=4x+2A$\n양변을 $0$에서 $1$까지 적분하면\n$A=\\displaystyle\\int_0^1(4t+2A)\\,dt=2+2A$\n$A=-2$\n따라서 $f(x)=4x-4$이다.\n$f(x)=0$에서 $4x-4=0$이므로 $x=1$이다.\n\n따라서 정답은 ③이다.",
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
      "정적분과 함수",
      "정적분 값을 상수로 두어 함수 결정"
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
    "primaryMethod": "정적분 값을 상수로 두어 함수 결정",
    "decisiveStep": "[0,1]에서 f의 정적분을 A로 놓고 f(x)=4x+2A를 같은 구간에서 다시 적분해 A=2+2A를 얻는다.",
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
    "content": "최고차항의 계수가 $-1$인 삼차함수 $f(x)$에 대하여 도함수 $y=f'(x)$의 그래프가 다음 그림과 같다. 함수 $f(x)$의 극댓값이 $30$일 때, $f(0)$의 값은? [3.6점]",
    "choices": [
      "$-3$",
      "$0$",
      "$3$",
      "$6$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$f$의 최고차항이 $-x^3$이므로 $f'$의 최고차항은 $-3x^2$이다.\n그림에서 $f'(x)=0$의 두 근은 $-1$, $3$이다.\n$f'(x)=-3(x+1)(x-3)$\n$=-3x^2+6x+9$\n적분하면 $f(x)=-x^3+3x^2+9x+C$이다.\n$x=3$에서 도함수 부호가 양수에서 음수로 바뀌므로 극대가 된다.\n$f(3)=-27+27+27+C=30$\n$C=3$이므로 $f(0)=3$이다.\n\n따라서 정답은 ③이다.",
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
      "증가·감소와 극값",
      "도함수 그래프에서 원함수 복원"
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
      "COND_FUNCTION_TYPE_RESTRICTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "도함수 그래프에서 원함수 복원",
    "decisiveStep": "도함수의 두 근 −1과 3으로 f′(x)=−3(x+1)(x−3)을 복원하고, 적분한 식에 극대 조건 f(3)=30을 적용해 적분상수를 정한다.",
    "sourceQid": 8,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 8,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "image": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사3/q08-problem.svg",
    "imageAlt": "도함수의 그래프와 x축의 두 교점 A(-1,0), B(3,0).",
    "imageSize": "full"
  },
  {
    "id": 9,
    "content": "두 함수 $f(x)=-x^4-x^2+5x$, $g(x)=x^2-3x+k$에 대하여 모든 실수 $x$에서 $f(x)<g(x)$가 성립하도록 하는 정수 $k$의 최솟값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$f(x)<g(x)$를 정리하면 $x^4+2x^2-8x+k>0$이다.\n$h(x)=x^4+2x^2-8x$라 놓으면\n$h'(x)=4x^3+4x-8$\n$=4(x-1)(x^2+x+2)$\n$x^2+x+2=(x+\\dfrac12)^2+\\dfrac74>0$이다.\n따라서 $h$는 $x<1$에서 감소하고 $x>1$에서 증가한다.\n$h$의 최솟값은 $h(1)=1+2-8=-5$이다.\n모든 실수에서 $h(x)+k>0$이려면 $-5+k>0$, 즉 $k>5$이어야 한다.\n따라서 정수 $k$의 최솟값은 $6$이다.\n\n따라서 정답은 ④이다.",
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
      "방정식·부등식",
      "전역 부등식을 함수의 최솟값으로 판정"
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
    "primaryMethod": "전역 부등식을 함수의 최솟값으로 판정",
    "decisiveStep": "h(x)=x⁴+2x²−8x의 도함수는 x=1에서 음수에서 양수로 바뀌므로 모든 실수에서 h(x)+k>0일 조건을 h(1)+k=−5+k>0으로 바꾼다.",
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
    "content": "다항함수 $f(x)$의 한 부정적분을 $F(x)$라 하자. $\\displaystyle F(x)-\\int(x+1)f(x)\\,dx=x^4-4x^3-3x^2$를 만족시키고, $f(x)$가 $x=a$에서 최댓값 $M$을 가질 때, $M-2a$의 값은? [4점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "$F'(x)=f(x)$이므로 주어진 등식의 양변을 미분하면\n$f(x)-(x+1)f(x)=4x^3-12x^2-6x$\n$-xf(x)=x(4x^2-12x-6)$\n$x\\ne0$에서 $f(x)=-4x^2+12x+6$이다.\n$f$는 다항함수이므로 위 식은 $x=0$에서도 성립한다.\n$f(x)=-4(x-\\dfrac32)^2+15$\n따라서 $a=\\dfrac32$, $M=15$이다.\n$M-2a=15-3=12$\n\n따라서 정답은 ④이다.",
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
      "부정적분의 뜻",
      "부정적분 관계를 미분하여 이차함수 복원"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-128",
    "problemTypeKey": "PT_INDEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_INDEFINITE_DIFFERENTIAL_RELATION",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "부정적분 관계를 미분하여 이차함수 복원",
    "decisiveStep": "양변을 미분하여 얻은 다항식의 항등식 −xf(x)=x(4x²−12x−6)에서 공통인수 x를 없애고 f(x)=−4(x−3/2)²+15로 정리해 꼭짓점을 읽는다.",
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
    "content": "수직선 위를 움직이는 점 $P$의 시각 $t(t\\ge0)$에서의 속도가 $v(t)=t^2-6t+8$이다. 가속도가 $0$이 되는 시각을 $t=k$라 할 때, 시각 $t=0$에서 $t=k$까지 점 $P$가 움직인 거리는? [4.2점]",
    "choices": [
      "$\\dfrac{22}3$",
      "$8$",
      "$\\dfrac{26}3$",
      "$\\dfrac{28}3$",
      "$10$"
    ],
    "answer": "①",
    "solution": "가속도는 속도를 미분한 값이다.\n$a(t)=v'(t)=2t-6$\n$a(k)=0$에서 $2k-6=0$이므로 $k=3$이다.\n$v(t)=(t-2)(t-4)$이므로 $0\\le t<2$에서 양수, $2<t\\le3$에서 음수이다.\n원시함수를 $V(t)=\\dfrac{t^3}3-3t^2+8t$라 하면\n$V(0)=0$\n$V(2)=\\dfrac83-12+16=\\dfrac{20}3$\n$V(3)=9-27+24=6$\n이동거리 $=\\displaystyle\\int_0^2v(t)\\,dt-\\int_2^3v(t)\\,dt$\n$=\\dfrac{20}3-\\left(6-\\dfrac{20}3\\right)=\\dfrac{22}3$\n따라서 정답은 ①이다.",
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
      "속도와 거리",
      "운동 시각 결정 후 속도 부호별 거리 적분"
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
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "운동 시각 결정 후 속도 부호별 거리 적분",
    "decisiveStep": "가속도 2t−6이 0인 시각은 t=3이고 그 전에 t=2에서 속도가 양수에서 음수로 바뀌므로 [0,2]의 속도 적분값에서 [2,3]의 속도 적분값을 뺀다.",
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
    "content": "삼차함수 $f(x)$의 도함수 $y=f'(x)$와 이차함수 $g(x)$의 도함수 $y=g'(x)$의 그래프가 다음 그림과 같다. 두 그래프의 교점의 $x$좌표는 $-3$, $1$이다. 함수 $h(x)=g(x)-f(x)$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은?\n<div class=\"question-note-box\">〈 보 기 〉\nㄱ. 열린구간 $(-3,1)$에서 함수 $h(x)$는 감소한다.\nㄴ. 함수 $h(x)$는 $x=1$에서 극댓값을 갖는다.\nㄷ. $h(-3)h(1)>0$이면 방정식 $h(x)=0$은 한 실근만을 갖는다.</div> [4.2점]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$h'(x)=g'(x)-f'(x)$이므로 두 도함수 그래프의 높이를 비교한다.\n그림에서 $x<-3$과 $x>1$에서는 $h'(x)<0$, $-3<x<1$에서는 $h'(x)>0$이다.\nㄱ. $(-3,1)$에서 $h$는 증가한다. 따라서 ㄱ은 거짓이다.\nㄴ. $x=1$에서 $h'$의 부호가 양수에서 음수로 바뀌므로 $h$는 극댓값을 갖는다. 따라서 ㄴ은 참이다.\nㄷ. $h$는 최고차항의 계수가 음수인 삼차함수이고, $h(-3)$은 극솟값, $h(1)$은 극댓값이다.\n$h(-3)h(1)>0$이면 두 극값은 모두 양수이거나 모두 음수이다.\n두 극값이 모두 양수이면 $x>1$에서만 $x$축을 한 번 만나고, 모두 음수이면 $x<-3$에서만 한 번 만난다.\n따라서 방정식 $h(x)=0$은 한 실근만을 가지므로 ㄷ은 참이다.\n옳은 것은 ㄴ, ㄷ이다.\n\n따라서 정답은 ⑤이다.",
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
      "증가·감소와 극값",
      "도함수 그래프의 상대 높이로 증감과 실근 개수 판단"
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
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "도함수 그래프의 상대 높이로 증감과 실근 개수 판단",
    "decisiveStep": "두 그래프의 높이를 비교해 h′=g′−f′의 부호가 −3과 1을 경계로 음·양·음임을 확인하면, 두 극값이 같은 부호일 때 양쪽 바깥 구간 중 한 곳에서만 x축을 한 번 만난다.",
    "sourceQid": 12,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 12,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "image": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사3/q12-problem.svg",
    "imageAlt": "포물선은 f의 도함수, 직선은 g의 도함수이며 두 그래프는 x좌표 −3, 1에서 만난다.",
    "imageSize": "full"
  },
  {
    "id": 13,
    "content": "함수 $f(x)$는 모든 실수 $x$에 대하여 $f(x+4)=f(x)$를 만족시키고 $f(x)=\\begin{cases}x^2&(0\\le x<1)\\\\1&(1\\le x<3)\\\\(4-x)^2&(3\\le x<4)\\end{cases}$이다. $\\displaystyle\\int_{-1}^k f(x)\\,dx=16$일 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "③",
    "solution": "한 주기 $4$ 동안의 적분값을 구한다.\n$\\displaystyle\\int_0^4f(x)\\,dx=\\int_0^1x^2\\,dx+\\int_1^3 1\\,dx+\\int_3^4(4-x)^2\\,dx$\n$=\\dfrac13+2+\\dfrac13=\\dfrac83$\n주기함수이므로 어느 점에서 시작하더라도 길이 $4$인 구간의 적분값은 $\\dfrac83$이다.\n$16=6\\times\\dfrac83$이므로 $-1$부터 여섯 주기만큼 적분하면 된다.\n$k=-1+6\\times4=23$\n$f$는 음이 아니고 어떤 길이의 구간에서도 적분값이 양수이므로 이 $k$는 유일하다.\n\n따라서 정답은 ③이다.",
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
      "정적분의 성질",
      "주기함수의 한 주기 정적분 누적"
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
    "primaryMethod": "주기함수의 한 주기 정적분 누적",
    "decisiveStep": "길이가 4인 한 주기의 적분값이 1/3+2+1/3=8/3이므로 목표값 16을 채우려면 x=−1에서 시작해 여섯 주기만큼 이동한다.",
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
    "content": "함수 $f(x)=2x^3+ax^2-6x$가 다음 조건을 만족시킬 때, $f(-1)$의 최솟값은? (단, $a$는 상수이다.)\n<div class=\"question-note-box\">(가) 닫힌구간 $[-2,0]$에서 감소한다.\n(나) 닫힌구간 $[1,3]$에서 증가한다.</div> [4.3점]",
    "choices": [
      "$\\dfrac{17}2$",
      "$9$",
      "$\\dfrac{19}2$",
      "$10$",
      "$\\dfrac{21}2$"
    ],
    "answer": "①",
    "solution": "$f'(x)=6x^2+2ax-6$이다.\n$[-2,0]$에서 감소하려면 $f'(x)\\le0$이어야 한다.\n$f'$은 아래로 볼록한 이차함수이므로 이 구간에서 최댓값은 양 끝점 중 하나에서 나온다.\n$f'(-2)=18-4a\\le0$, $f'(0)=-6<0$\n따라서 $a\\ge\\dfrac92$이다.\n$a\\ge\\dfrac92$이면 $x\\in[1,3]$에서 $6x^2-6\\ge0$, $2ax>0$이므로 $f'(x)>0$이다.\n따라서 두 조건을 모두 만족시키는 범위는 $a\\ge\\dfrac92$이다.\n$f(-1)=-2+a+6=a+4\\ge\\dfrac92+4=\\dfrac{17}2$이다.\n\n따라서 정답은 ①이다.",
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
      "증가·감소와 극값",
      "구간의 증감 조건을 도함수 부호로 변환"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-120",
    "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
    "templateKey": "TPL_MONOTONICITY_CONDITION",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMA_RESTRICTED_DOMAIN"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "구간의 증감 조건을 도함수 부호로 변환",
    "decisiveStep": "아래로 볼록한 이차함수 f′의 [−2,0]에서의 최댓값은 끝점에서 나오므로 f′(−2)=18−4a≤0과 f′(0)=−6에서 a≥9/2를 얻고, 이 범위에서는 [1,3]의 증가 조건도 성립한다.",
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
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(1)$의 값은?\n<div class=\"question-note-box\">(가) 모든 실수 $x$에 대하여 $f(-x)=-f(x)$이다.\n(나) 방정식 $f(x)=k$의 서로 다른 실근의 개수가 $2$가 되도록 하는 모든 실수 $k$의 제곱의 합은 $5832$이다.</div> [4.4점]",
    "choices": [
      "$-32$",
      "$-30$",
      "$-28$",
      "$-26$",
      "$-24$"
    ],
    "answer": "④",
    "solution": "(가)에 의해 $f$는 기함수이므로 $f(x)=x^3+ax$로 쓸 수 있다.\n서로 다른 실근이 두 개인 높이가 존재하므로 $a<0$이다.\n$a=-3r^2$ $(r>0)$라 놓으면 $f'(x)=3(x-r)(x+r)$이다.\n극댓값은 $f(-r)=2r^3$, 극솟값은 $f(r)=-2r^3$이다.\n$f(x)=k$의 서로 다른 실근이 두 개인 경우는 $k=2r^3$ 또는 $k=-2r^3$이다.\n(나)에 의해 $(2r^3)^2+(-2r^3)^2=5832$\n$8r^6=5832$에서 $r^6=729$, $r=3$이다.\n$a=-27$이므로 $f(1)=1-27=-26$이다.\n\n따라서 정답은 ④이다.",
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
      "방정식·부등식",
      "두 실근을 만드는 수평선과 기함수 극값"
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
      "COND_FUNCTION_TYPE_RESTRICTION",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "두 실근을 만드는 수평선과 기함수 극값",
    "decisiveStep": "기함수 f(x)=x³−3r²x에서 r>0으로 놓으면 서로 다른 두 실근을 만드는 높이는 두 극값 ±2r³이므로 제곱합 조건이 8r⁶=5832로 바뀐다.",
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
    "content": "$f(0)=-1$, $g(0)=3$인 두 다항함수 $f(x)$, $g(x)$가 다음 조건을 만족시킨다. $f(2)-g(-1)$의 값은?\n<div class=\"question-note-box\">(가) $f'(x)+g'(x)=4x+1$\n(나) $f'(x)g(x)+f(x)g'(x)=6x^2+12x-1$</div> [4.4점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "①",
    "solution": "(가)를 적분하면 $f(x)+g(x)=2x^2+x+C$이다.\n$f(0)+g(0)=2$이므로 $C=2$이다.\n(나)의 좌변은 $\\{f(x)g(x)\\}'$이므로 적분하면\n$f(x)g(x)=2x^3+6x^2-x+D$이다.\n$f(0)g(0)=-3$이므로 $D=-3$이다.\n$f+g=(2x^2-1)+(x+3)$\n$fg=(2x^2-1)(x+3)$\n합과 곱이 같으므로\n$\\{f(x)-(2x^2-1)\\}\\{f(x)-(x+3)\\}=0$이다.\n두 인수는 다항식이고 그 곱이 모든 $x$에서 $0$이다.\n따라서 한 인수는 영다항식이므로 $f(x)$, $g(x)$는 다항함수 $2x^2-1$, $x+3$ 중 하나씩이다.\n$f(0)=-1$이므로 $f(x)=2x^2-1$, $g(x)=x+3$이다.\n$f(2)-g(-1)=7-2=5$\n\n따라서 정답은 ①이다.",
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
      "조건을 이용한 함수 결정",
      "합과 곱의 도함수 적분으로 두 함수 복원"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-113",
    "problemTypeKey": "PT_INDEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_DERIVATIVE_TO_FUNCTION",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_FACTOR_IDENTIFICATION"
    ],
    "conditionKeys": [
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "합과 곱의 도함수 적분으로 두 함수 복원",
    "decisiveStep": "적분으로 얻은 합과 곱에서 {f(x)−(2x²−1)}{f(x)−(x+3)}=0이 항등적으로 성립하므로 두 다항식 중 하나는 영다항식이고 f(0)=−1에 따라 f(x)=2x²−1로 정해진다.",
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
    "content": "시각 $t=0$일 때 원점을 동시에 출발하여 수직선 위를 움직이는 두 점 $P$, $Q$의 시각 $t(t\\ge0)$에서의 속도가 각각 $v_P(t)=4-t$, $v_Q(t)=3t^2-12t$이다. &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은?\n<div class=\"question-note-box\">〈 보 기 〉\nㄱ. 시각 $t=1$일 때 두 점은 같은 방향으로 움직인다.\nㄴ. $0\\le t\\le4$일 때 두 점 사이의 거리의 최댓값은 $40$이다.\nㄷ. 시각 $t=0$에서 $t=5$까지 점 $Q$가 움직인 거리는 $25$이다.</div> [4.7점]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $v_P(1)=3>0$, $v_Q(1)=-9<0$이다.\n두 점의 운동 방향은 서로 반대이므로 ㄱ은 거짓이다.\n\nㄴ. 두 점의 위치를 구하면\n$x_P(t)=\\displaystyle\\int_0^t(4-u)\\,du=4t-\\dfrac12t^2$\n$x_Q(t)=\\displaystyle\\int_0^t(3u^2-12u)\\,du=t^3-6t^2$이다.\n$0\\le t\\le4$에서 $x_P\\ge0$, $x_Q\\le0$이므로 거리 $D=x_P-x_Q$이다.\n$D'(t)=4+11t-3t^2=(4-t)(3t+1)\\ge0$\n따라서 최댓값은 $D(4)=8-(-32)=40$이다. ㄴ은 참이다.\n\nㄷ. $v_Q(t)=3t(t-4)$이므로 $0<t<4$에서 음의 방향, $t>4$에서 양의 방향으로 움직인다.\n$x_Q(0)=0$, $x_Q(4)=-32$, $x_Q(5)=-25$\n이동거리 $=32+\\{-25-(-32)\\}=32+7=39$이다.\n따라서 ㄷ은 거짓이다.\n\n옳은 것은 ㄴ뿐이므로 정답은 ②이다.",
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
      "속도와 거리",
      "두 점의 위치 차와 이동거리 구분"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-119",
    "problemTypeKey": "PT_MOTION_BY_INTEGRAL",
    "templateKey": "TPL_VELOCITY_TO_POSITION_DISTANCE",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_RESTRICTED_DOMAIN_DERIVATIVE_OPTIMIZATION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "두 점의 위치 차와 이동거리 구분",
    "decisiveStep": "[0,4]에서 두 점 사이의 거리 D는 D′(t)=(4−t)(3t+1)≥0이므로 t=4에서 최대가 되고, Q의 이동거리는 이때 방향이 바뀌므로 전후에 움직인 거리 32와 7을 더한다.",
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
    "content": "다항함수 $f(x)$가 모든 실수 $x$에 대하여 $\\displaystyle\\int_{-2}^x(3t+6)f(t)\\,dt=2\\int_{-2}^x(x+2)f(t)\\,dt$를 만족시킨다. $f(0)=8$일 때, $f(-3)-2f'(-3)$의 값은? [4.7점]",
    "choices": [
      "$-20$",
      "$-16$",
      "$-12$",
      "$-8$",
      "$-4$"
    ],
    "answer": "③",
    "solution": "우변의 $x+2$는 적분변수 $t$에 관계없는 상수이다.\n양변을 미분하면 $(3x+6)f(x)=2\\int_{-2}^x f(t)\\,dt+2(x+2)f(x)$이다.\n정리하면 $(x+2)f(x)=2\\int_{-2}^x f(t)\\,dt$이다.\n다시 미분하면 $f(x)+(x+2)f'(x)=2f(x)$이다.\n따라서 $(x+2)f'(x)=f(x)$이다.\n$f(0)=8$이므로 $f$는 영다항식이 아니다. 차수를 $n$이라 하면 최고차항 비교로 $n=1$이다.\n$f(x)=Ax+B$를 대입하면 $A(x+2)=Ax+B$이므로 $B=2A$이다.\n$f(0)=2A=8$에서 $A=4$이므로 $f(x)=4x+8$, $f'(x)=4$이다.\n$f(-3)-2f'(-3)=-4-8=-12$\n\n따라서 정답은 ③이다.",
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
      "정적분과 함수",
      "변수 상한 적분관계를 미분하여 다항함수 결정"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-116",
    "problemTypeKey": "PT_DEFINITE_INTEGRAL_FUNCTION_RELATION",
    "templateKey": "TPL_DIFFERENTIATE_INTEGRAL_RELATION",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_DEGREE_DETERMINATION",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "변수 상한 적분관계를 미분하여 다항함수 결정",
    "decisiveStep": "우변의 x+2를 적분 밖으로 꺼내 양변을 두 번 미분하면 (x+2)f′(x)=f(x)가 되므로 f(0)=8인 다항함수의 최고차항을 비교해 일차함수임을 알아낸다.",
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
    "content": "두 사차함수 $f(x)$와 $g(x)$가 다음 조건을 만족시킨다. 두 곡선 $y=f(x)$와 $y=g(x)$로 둘러싸인 두 부분 중 $x\\ge0$에 있는 부분의 넓이는?\n<div class=\"question-note-box\">(가) 모든 실수 $x$에 대하여 $f(-x)=f(x)$, $g(-x)=g(x)$이다.\n(나) 두 그래프는 세 점에서 만나고, 그 교점의 $x$좌표는 각각 $-2$, $0$, $2$이다.\n(다) $\\displaystyle\\int_{-1}^1 f(x)\\,dx=\\dfrac43$, $\\displaystyle\\int_0^1 g(x)\\,dx=\\dfrac95$</div> [4.8점]",
    "choices": [
      "$\\dfrac{64}{15}$",
      "$\\dfrac{68}{15}$",
      "$\\dfrac{72}{15}$",
      "$\\dfrac{76}{15}$",
      "$\\dfrac{80}{15}$"
    ],
    "answer": "①",
    "solution": "$h(x)=f(x)-g(x)$라 놓으면 $h$는 짝함수이다.\n교점의 $x$좌표가 $-2$, $0$, $2$이므로 $h(x)=A x^2(x^2-4)$이다.\n$f$가 짝함수이므로 $\\displaystyle\\int_0^1 f(x)\\,dx=\\dfrac12\\times\\dfrac43=\\dfrac23$이다.\n따라서 $\\displaystyle\\int_0^1h(x)\\,dx=\\dfrac23-\\dfrac95=-\\dfrac{17}{15}$이다.\n$A\\displaystyle\\int_0^1(x^4-4x^2)\\,dx=A\\left(\\dfrac15-\\dfrac43\\right)=-\\dfrac{17}{15}$\n$A=1$이므로 $h(x)=x^4-4x^2$이다.\n$0\\le x\\le2$에서 $h(x)\\le0$이므로 구하는 넓이는\n$-\\displaystyle\\int_0^2h(x)\\,dx=\\int_0^2(4x^2-x^4)\\,dx$\n$=\\left[\\dfrac43x^3-\\dfrac15x^5\\right]_0^2=\\dfrac{32}3-\\dfrac{32}5=\\dfrac{64}{15}$\n\n따라서 정답은 ①이다.",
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
      "넓이",
      "교점과 정적분 자료로 차함수와 넓이 결정"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-122",
    "problemTypeKey": "PT_AREA_BY_DEFINITE_INTEGRAL",
    "templateKey": "TPL_AREA_FROM_INTEGRAL_DATA",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_ODD_EVEN_FUNCTION_INTEGRATION",
      "CC_POLYNOMIAL_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_FUNCTION_TYPE_RESTRICTION",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "교점과 정적분 자료로 차함수와 넓이 결정",
    "decisiveStep": "짝함수인 두 사차함수의 차는 교점의 x좌표 −2, 0, 2로부터 Ax²(x²−4)로 정해지며, [0,1]에서의 적분값 2/3−9/5=−17/15로 A를 구한다.",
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
    "content": "최고차항의 계수가 $1$인 삼차함수 $f(x)$에 대하여 구간 $(-\\infty,t]$에서의 $f(x)$의 최댓값을 $g(t)$라 하자. 함수 $g$가 다음 조건을 만족시킬 때, $f(1)$의 최솟값은?\n<div class=\"question-note-box\">(가) 함수 $g(x)$는 $x=-1$에서 미분가능하지 않다.\n(나) $g(-4)=g(-1)=4$이다.</div> [4.8점]",
    "choices": [
      "$42$",
      "$46$",
      "$50$",
      "$54$",
      "$58$"
    ],
    "answer": "④",
    "solution": "$f$가 극대가 되는 $x$좌표를 $a$, 극댓값을 $M$이라 하자.\n$g$는 $f$가 처음 높이 $M$에 도달한 뒤 같은 높이로 일정하게 유지되다가 $f$가 다시 $M$을 넘어서는 점에서 미분가능하지 않다.\n극대점 $x=a$에서는 $f'(a)=0$이므로 $g$의 좌우미분계수가 모두 $0$이다.\n일정한 구간의 오른쪽 끝점에서는 $g$의 왼쪽 미분계수가 $0$, 오른쪽 미분계수가 양수이므로 미분가능하지 않다.\n따라서 (가)에 의해 그 일정한 구간이 끝나는 점은 $x=-1$이다.\n(나)에 의해 $[-4,-1]$에서 $g$는 $4$로 일정하므로 $M=4$이고 $a\\le-4$이다.\n$f(a)=4$, $f'(a)=0$, $f(-1)=4$이므로\n$f(x)-4=(x-a)^2(x+1)$이다.\n$f(1)=4+2(1-a)^2$\n$a\\le-4$이므로 $1-a\\ge5$이다.\n따라서 $f(1)\\ge4+2\\times25=54$이고, $a=-4$일 때 등호가 성립한다.\n\n따라서 정답은 ④이다.",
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
      "최대·최소",
      "누적최댓값의 평탄구간과 삼차함수 중근 복원"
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
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "누적최댓값의 평탄구간과 삼차함수 중근 복원",
    "decisiveStep": "g가 미분가능하지 않은 x=−1은 높이 4로 일정한 구간의 오른쪽 끝이고 그 왼쪽 끝 a는 −4 이하이므로, f(a)=4와 f′(a)=0을 이용해 f(x)−4=(x−a)²(x+1)로 놓는다.",
    "sourceQid": 20,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 20,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "subUnitClassificationDepth": "complete_documented",
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사3/q20-solution.svg",
    "solutionImageAlt": "등호가 성립하는 a=-4일 때의 f와 g의 일정한 구간이다. g는 -4부터 -1까지 높이 4를 유지하고, 그 구간 밖에서는 f와 같다.",
    "solutionImageCaption": "등호가 성립하는 a=-4일 때의 f와 g의 일정한 구간이다. g는 -4부터 -1까지 높이 4를 유지하고, 그 구간 밖에서는 f와 같다.",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "content": "서답형 1. (서술형) 함수 $f(x)=-x^3+ax^2+bx-2$가 $x_1<x_2$인 모든 두 실수 $x_1$, $x_2$에 대하여 $f(x_1)>f(x_2)$를 만족시키고 $f(1)=-3$이다. 실수 $b$의 값의 범위를 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$-3\\le b\\le0$",
    "solution": "$f$가 실수 전체에서 감소하므로 $f'(x)\\le0$이어야 한다.\n$f'(x)=-3x^2+2ax+b$\n$f(1)=-1+a+b-2=-3$에서 $a+b=0$이므로 $b=-a$이다.\n$-3x^2+2ax-a\\le0$이 모든 실수에서 성립해야 한다.\n이차식의 최고차항 계수가 음수이므로 판별식이 $0$ 이하이어야 한다.\n$(2a)^2-4(-3)(-a)\\le0$\n$4a(a-3)\\le0$에서 $0\\le a\\le3$이다.\n$b=-a$이므로 $\\boxed{-3\\le b\\le0}$이다.\n양 끝값에서도 도함수가 한 점에서만 $0$이고 나머지에서 음수이므로 엄격한 감소 조건이 유지된다.",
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
      "증가·감소와 극값",
      "전구간 단조성과 도함수 판별식"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-120",
    "problemTypeKey": "PT_DERIVATIVE_MONOTONICITY",
    "templateKey": "TPL_MONOTONICITY_CONDITION",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_ALWAYS_POSITIVE_QUADRATIC_DERIVATIVE",
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "전구간 단조성과 도함수 판별식",
    "decisiveStep": "f(1)=−3에서 얻은 b=−a를 도함수에 대입하면 모든 실수에서 f′(x)≤0일 조건은 판별식 4a(a−3)≤0이 되고, 등호일 때도 한 점에서만 도함수가 0이므로 경계를 포함한다.",
    "sourceQid": 21,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 21,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "originalNumber": "서답형 1",
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 22,
    "content": "서답형 2. (서술형) 실수 전체에서 연속인 함수 $f(x)=\\begin{cases}x^3-3x^2-9x&(x<4)\\\\-2x+a&(x\\ge4)\\end{cases}$에 대하여 모든 극댓값의 합을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$-15$",
    "solution": "$x=4$에서 연속이므로 $64-48-36=-8+a$이다.\n$a=-12$이고 $f(4)=-20$이다.\n$x<4$에서 $f'(x)=3x^2-6x-9=3(x+1)(x-3)$이다.\n$x<-1$에서 증가, $-1<x<3$에서 감소, $3<x<4$에서 증가한다.\n따라서 $x=-1$에서 극댓값 $f(-1)=-1-3+9=5$를 갖고, $x=3$에서는 극솟값을 갖는다.\n$x>4$에서는 $f'(x)=-2<0$이므로 감소한다.\n$x=4$를 기준으로 증가에서 감소로 바뀌므로 $f(4)=-20$도 극댓값이다.\n따라서 모든 극댓값의 합은 $5+(-20)=\\boxed{-15}$이다.",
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
      "증가·감소와 극값",
      "조각 내부와 연결점의 극값 구분"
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
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "조각 내부와 연결점의 극값 구분",
    "decisiveStep": "삼차식 부분의 극대점 x=−1 외에 접합점 x=4에서도 왼쪽은 증가하고 오른쪽은 감소하므로 연속 조건으로 얻은 f(4)=−20도 극댓값에 포함한다.",
    "sourceQid": 22,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 22,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "originalNumber": "서답형 2",
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 23,
    "content": "서답형 3. (서술형) 두 상수 $a$, $b$에 대하여 실수 전체에서 연속인 함수 $f(x)=\\begin{cases}ax+b&(x\\le-1)\\\\-ax+2&(x>-1)\\end{cases}$가 $\\displaystyle\\int_{-2}^1f(x)\\,dx=\\int_0^1f(x)\\,dx$를 만족시킨다. $f(-3)f(2)$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$60$",
    "solution": "$x=-1$에서 연속이므로 $-a+b=a+2$, 즉 $b=2a+2$이다.\n양변에서 $\\int_0^1f(x)\\,dx$를 빼면 $\\int_{-2}^0f(x)\\,dx=0$이다.\n$\\displaystyle\\int_{-2}^{-1}(ax+b)\\,dx+\\int_{-1}^0(-ax+2)\\,dx=0$\n$\\left(-\\dfrac{3a}2+b\\right)+\\left(\\dfrac a2+2\\right)=0$\n$-a+b+2=0$\n$b=2a+2$를 대입하면 $a+4=0$이므로 $a=-4$, $b=-6$이다.\n$f(-3)=12-6=6$\n$f(2)=8+2=10$\n따라서 $f(-3)f(2)=6\\times10=\\boxed{60}$이다.",
    "questionType": "서술형",
    "points": 5,
    "standardCourse": "미적분I",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "standardUnitOrder": 7,
    "subUnitKey": "H22-M1-07-DEFINITE_INTEGRAL_PROPERTIES",
    "subUnit": "정적분의 성질",
    "category": "정적분",
    "layoutTag": "grid",
    "wide": false,
    "tags": [
      "정적분의 성질",
      "연속 조건과 구간 분할 적분의 연립"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-117",
    "problemTypeKey": "PT_DEFINITE_INTEGRAL_OPERATION",
    "templateKey": "TPL_DEFINITE_PROPERTY_TRANSFORM",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_FUNCTION_CONTINUITY",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "연속 조건과 구간 분할 적분의 연립",
    "decisiveStep": "공통 적분 구간 [0,1]을 제거한 뒤 [−2,0]을 x=−1에서 나누어 얻은 −a+b+2=0과 연속 조건 b=2a+2를 연립한다.",
    "sourceQid": 23,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 23,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "originalNumber": "서답형 3",
    "subUnitClassificationDepth": "complete_documented"
  },
  {
    "id": 24,
    "content": "서답형 4. (서술형) 다항함수 $f(x)$가 모든 실수 $x$에 대하여 $\\displaystyle\\int_0^x\\{f(t)-20\\}\\,dt=x^3-\\dfrac3{14}x^2\\int_{-1}^1f(t)\\,dt$를 만족시킨다. 함수 $g(x)=\\begin{cases}f(-x)&(x<0)\\\\f(x)&(x\\ge0)\\end{cases}$의 그래프와 직선 $y=k$는 서로 다른 네 점에서 만나고, 이들로 둘러싸인 세 부분의 넓이는 모두 같다. $k f(k+1)$의 값을 구하는 과정을 서술하시오. (단, $k$는 상수이다.) [6점]",
    "choices": [],
    "answer": "$-14$",
    "solution": "$I=\\displaystyle\\int_{-1}^1f(t)\\,dt$라 놓는다.\n주어진 등식의 양변을 미분하면 $f(x)-20=3x^2-\\dfrac37 Ix$이다.\n$I=\\displaystyle\\int_{-1}^1\\left(3x^2-\\dfrac37Ix+20\\right)\\,dx$\n홀함수인 일차항의 적분은 $0$이므로 $I=2+40=42$이다.\n$f(x)=3x^2-18x+20=3(x-3)^2-7$이다.\n$g(x)=f(|x|)$이므로 그래프는 $y$축 대칭이고, 양의 쪽 포물선의 대칭축은 $x=3$이다.\n양의 두 교점의 $x$좌표를 $\\alpha$, $\\beta$라 하면 $0<\\alpha<3<\\beta$이고 $\\alpha+\\beta=6$이다.\n가운데 넓이는 $A=2\\displaystyle\\int_0^\\alpha(f(x)-k)\\,dx$이다.\n오른쪽 넓이는 포물선의 대칭성에 의해 $B=2\\displaystyle\\int_\\alpha^3(k-f(x))\\,dx$이다.\n$A=B$를 정리하면 $\\displaystyle\\int_0^3(f(x)-k)\\,dx=0$이다.\n$\\left[x^3-9x^2+(20-k)x\\right]_0^3=0$\n$27-81+60-3k=0$에서 $k=2$이다.\n$-7<2<20$이므로 서로 다른 네 교점 조건도 만족한다.\n$k f(k+1)=2f(3)=2(-7)=\\boxed{-14}$이다.",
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
      "넓이",
      "정적분 관계의 함수 결정과 대칭 넓이 조건"
    ],
    "curriculum": "2022",
    "rpmPrimaryRecordId": "H2-M2-RPM-096",
    "problemTypeKey": "PT_AREA_BY_DEFINITE_INTEGRAL",
    "templateKey": "TPL_AREA_CONDITION_MODEL_DETERMINATION",
    "difficultyBucket": 5,
    "crossConceptKeys": [
      "CC_FUNDAMENTAL_THEOREM_OF_CALCULUS_LEIBNIZ",
      "CC_ODD_EVEN_FUNCTION_INTEGRATION",
      "CC_PARABOLA_AXIS_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "primaryMethod": "정적분 관계의 함수 결정과 대칭 넓이 조건",
    "decisiveStep": "g의 y축 대칭과 오른쪽 포물선의 대칭축 x=3을 이용해 가운데와 오른쪽 넓이를 각각 절반씩 비교하면 두 넓이가 같다는 조건을 ∫₀³(f(x)−k)dx=0으로 바꿀 수 있다.",
    "sourceQid": 24,
    "provenance": {
      "sourceArchiveFile": "archive/exams/original/high/h2/2final/26_순천고_2학기_기말_고2_미적분I_기출.js",
      "sourceQid": 24,
      "mode": "EXAM_FOLLOWUP",
      "difficultyProfile": "SOURCE_BALANCED"
    },
    "originalNumber": "서답형 4",
    "subUnitClassificationDepth": "complete_documented",
    "solutionImage": "assets/images/26_순천고_2학기_기말_고2_미적분I_유사3/q24-solution.svg",
    "solutionImageAlt": "k=2일 때 가운데 넓이 A와 양쪽 넓이 B가 같으며, 대칭을 이용해 적분 구간을 [0,3]으로 줄인다.",
    "solutionImageCaption": "k=2일 때 가운데 넓이 A와 양쪽 넓이 B가 같으며, 대칭을 이용해 적분 구간을 [0,3]으로 줄인다.",
    "solutionImageSize": "full",
    "solutionImageScale": 90
  }
];
