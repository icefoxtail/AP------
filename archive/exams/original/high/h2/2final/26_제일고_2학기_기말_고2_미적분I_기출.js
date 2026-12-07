window.examTitle = "26_제일고_2학기_기말_고2_미적분I_기출";
window.questionBank = [
  {
    "id": 1,
    "points": 3.5,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "정적분 $\\displaystyle\\int_0^2 (x-2)\\,dx$의 값은? (3.5점)",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "원시함수는 $\\dfrac{x^2}{2}-2x$이다.\n따라서 $[x^2/2-2x]_0^2=2-4=-2$이다.",
    "curriculum": "2022",
    "category": "정적분의 계산",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "difficultyBucket": 1,
    "crossConceptKeys": [
      "CC_DEFINITE_INTEGRAL",
      "CC_POLYNOMIAL_ANTIDERIVATIVE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "subUnitKey": "H22-M1-07-DEFINITE_INTEGRAL_CALCULATION",
    "subUnit": "정적분의 계산",
    "rpmPrimaryRecordId": "H2-M2-RPM-086"
  },
  {
    "id": 2,
    "points": 3.9,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "다음 함수 $f(x)=x^3-6x^2+16$의 극값으로 옳은 것은? (3.9점)",
    "choices": [
      "극댓값: $16$, 극솟값: $-16$",
      "극댓값: $8$, 극솟값: $-8$",
      "극댓값: $16$, 극솟값: 없다",
      "극댓값: 없다, 극솟값: $-8$",
      "극댓값: $6$, 극솟값: $-6$"
    ],
    "answer": "①",
    "solution": "$f'(x)=3x(x-4)$이다.\n$x=0$에서 양→음이므로 극댓값은 $f(0)=16$이다.\n$x=4$에서 음→양이므로 극솟값은 $f(4)=-16$이다.",
    "curriculum": "2022",
    "category": "극값과 최대·최소",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 1,
    "crossConceptKeys": [
      "CC_CUBIC_FUNCTION_EXTREMA_VALUES",
      "CC_DERIVATIVE_SIGN_EXTREMA_ANALYSIS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "rpmPrimaryRecordId": "H2-M2-RPM-070",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q02-solution.svg",
    "solutionImageAlt": "가로좌표 0에서는 증가하다 감소하여 높이 16, 가로좌표 4에서는 감소하다 증가하여 높이 −16이다.",
    "solutionImageCaption": "가로좌표 0에서는 증가하다 감소하여 높이 16, 가로좌표 4에서는 감소하다 증가하여 높이 −16이다."
  },
  {
    "id": 3,
    "points": 3.9,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "곡선 $y=f(x)$ 위의 점 $(x,f(x))$에서의 접선의 기울기가 $4x+3$이다. 이 곡선이 점 $(1,1)$을 지날 때, 함수 $f(x)$를 구하면? (3.9점)",
    "choices": [
      "$f(x)=4x^2-3x$",
      "$f(x)=4x^2+3x-6$",
      "$f(x)=2x^2-3x^2+2$",
      "$f(x)=2x^2+3x-4$",
      "$f(x)=2x^2-6x+5$"
    ],
    "answer": "④",
    "solution": "$f'(x)=4x+3$이므로 $f(x)=2x^2+3x+C$이다.\n$f(1)=1$에서 $2+3+C=1$이므로 $C=-4$이다.",
    "curriculum": "2022",
    "category": "적분상수와 초기조건",
    "standardUnitKey": "H22-M1-06",
    "standardUnit": "부정적분",
    "difficultyBucket": 1,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_ANTIDERIVATIVE",
      "CC_TANGENCY"
    ],
    "conditionKeys": [
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-06-INITIAL_CONDITION",
    "subUnit": "적분상수와 초기조건",
    "rpmPrimaryRecordId": "H2-M2-RPM-085"
  },
  {
    "id": 4,
    "points": 4.2,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "함수 $f(x)=x^3-3x+1$에 대하여 다음 구간 $[0,3]$에서 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? (4.2점)",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$f'(x)=3(x-1)(x+1)$이어서 구간에서 비교할 점은 $x=0,1,3$이다.\n$f(0)=1$, $f(1)=-1$, $f(3)=19$이다.\n따라서 $M+m=19+(-1)=18$이다.",
    "curriculum": "2022",
    "category": "극값과 최대·최소",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_RESTRICTED_DOMAIN_DERIVATIVE_OPTIMIZATION"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "rpmPrimaryRecordId": "H2-M2-RPM-071",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q04-solution.svg",
    "solutionImageAlt": "비교하는 닫힌구간은 0부터 3까지이다. 왼쪽 끝 높이 1, 내부에서 가장 낮은 곳 −1, 오른쪽 끝 높이 19를 비교한다.",
    "solutionImageCaption": "비교하는 닫힌구간은 0부터 3까지이다. 왼쪽 끝 높이 1, 내부에서 가장 낮은 곳 −1, 오른쪽 끝 높이 19를 비교한다."
  },
  {
    "id": 5,
    "points": 4.2,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "함수 $f(x)=\\begin{cases}-3x^2+a &(x\\le1)\\\\2x-1 &(x>1)\\end{cases}$가 모든 실수 $x$에서 연속일 때<br>$\\displaystyle\\int_0^2 f(x)\\,dx$의 값은? (단, $a$는 상수) (4.2점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$x=1$에서 연속이므로 $-3+a=2-1$에서 $a=4$이다.\n$\\int_0^1(-3x^2+4)\\,dx=3$이다.\n$\\int_1^2(2x-1)\\,dx=2$이므로 합은 $5$이다.",
    "curriculum": "2022",
    "category": "연속 조건과 미정계수",
    "standardUnitKey": "H22-M1-02",
    "standardUnit": "함수의 연속",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_FUNCTION_CONTINUITY",
      "CC_DEFINITE_INTEGRAL"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-02-CONTINUITY_CONDITION",
    "subUnit": "연속 조건과 미정계수",
    "rpmPrimaryRecordId": "H2-M2-RPM-058",
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q05-solution.svg",
    "solutionImageAlt": "가로좌표 1에서 두 조각이 이어지고, 파란 넓이는 0부터 1, 주황 넓이는 1부터 2의 적분이다.",
    "solutionImageCaption": "가로좌표 1에서 두 조각이 이어지고, 파란 넓이는 0부터 1, 주황 넓이는 1부터 2의 적분이다."
  },
  {
    "id": 6,
    "points": 4.2,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "다항함수 $f(x)$가 모든 실수 $x$에 대하여<br>$$\\int_2^x f(t)\\,dt=x^3-5x+a$$<br>를 만족할 때, $a+f(2)$의 값은? (단, $a$는 상수) (4.2점)",
    "choices": [
      "$-4$",
      "$-1$",
      "$2$",
      "$6$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$x=2$를 대입하면 $0=8-10+a$이므로 $a=2$이다.\n양변을 미분하면 $f(x)=3x^2-5$이므로 $f(2)=7$이다.\n따라서 $a+f(2)=9$이다.",
    "curriculum": "2022",
    "category": "정적분과 함수의 관계",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_DEFINITE_INTEGRAL_PARAMETER_SOLVING",
      "CC_POLYNOMIAL_DERIVATIVE_RULE"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_FUNCTION_TYPE_RESTRICTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-07-VARIABLE_LIMIT_INTEGRAL",
    "subUnit": "정적분과 함수의 관계",
    "rpmPrimaryRecordId": "H2-M2-RPM-091"
  },
  {
    "id": 7,
    "points": 4.4,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "연속함수 $f(x)=x^3+6x^2-4x$에 대하여<br>$$\\int_{-3}^{2} f(x)\\,dx-\\int_{-3}^{1} f(x)\\,dx+\\int_{-2}^{1} f(x)\\,dx$$<br>의 값은? (4.4점)",
    "choices": [
      "$24$",
      "$28$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "③",
    "solution": "앞의 두 적분의 차는 $\\int_1^2 f(x)\\,dx$이다.\n세 번째 항을 더하면 $\\int_{-2}^2 f(x)\\,dx$가 된다.\n홀수차항은 상쇄되므로 $2\\int_0^2 6x^2\\,dx=32$이다.",
    "curriculum": "2022",
    "category": "정적분의 성질",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_DEFINITE_INTEGRAL_INTERVAL_ADDITIVITY",
      "CC_ODD_EVEN_FUNCTION_INTEGRATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-07-DEFINITE_INTEGRAL_PROPERTIES",
    "subUnit": "정적분의 성질",
    "rpmPrimaryRecordId": "H2-M2-RPM-089"
  },
  {
    "id": 8,
    "points": 4.5,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "함수 $f(x)=\\displaystyle\\int_0^x(-t^2+a)\\,dt$에 대하여<br>$\\displaystyle\\lim_{x\\to3}\\dfrac{f(x)-f(3)}{x-3}=-5$일 때, $f(1)$의 값은? (단, $a$는 상수) (4.5점)",
    "choices": [
      "$1$",
      "$\\dfrac 53$",
      "$\\dfrac 73$",
      "$3$",
      "$\\dfrac{11}{3}$"
    ],
    "answer": "⑤",
    "solution": "주어진 극한값은 $f'(3)$이다.\n$f'(x)=-x^2+a$이므로 $-9+a=-5$에서 $a=4$이다.\n$f(1)=[-t^3/3+4t]_0^1=11/3$이다.",
    "curriculum": "2022",
    "category": "정적분과 함수의 관계",
    "standardUnitKey": "H22-M1-07",
    "standardUnit": "정적분",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_DERIVATIVE_DEFINITION_LIMIT",
      "CC_DEFINITE_INTEGRAL"
    ],
    "conditionKeys": [
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-07-VARIABLE_LIMIT_INTEGRAL",
    "subUnit": "정적분과 함수의 관계",
    "rpmPrimaryRecordId": "H2-M2-RPM-090"
  },
  {
    "id": 9,
    "points": 4.3,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "원점을 출발하여 수직선 위를 움직이는 점 P의 시각 $t$에서의 속도 $v(t)$의 그래프가 다음 그림과 같다. 시각 $t=3$에서의 위치가 $5$일 때, 시각 $t=1$에서 $t=8$까지 점 P가 움직인 거리는? (단, $a$는 상수이고, $0\\le t\\le 9$) (4.3점)",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$0$초부터 $3$초까지의 변위는 $\\frac a2+2a=\\frac52a=5$이므로 $a=2$이다.\n이동 거리는 속도 그래프와 가로축 사이 넓이의 합이다.\n$[1,3],[3,4],[4,6],[6,7],[7,8]$의 넓이를 더하면 $2a+\\frac a2+a+\\frac a2+\\frac a2=\\frac92a=9$이다.",
    "image": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q09.png",
    "imageAlt": "시간에 따른 점 P의 속도 그래프",
    "curriculum": "2022",
    "category": "속도와 거리",
    "standardUnitKey": "H22-M1-08",
    "standardUnit": "정적분의 활용",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_INTEGRAL_DISPLACEMENT_AND_DISTANCE",
      "CC_POLYGON_AREA_INTEGRATION",
      "CC_DIRECTION_CHANGE_ZERO_VELOCITY"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-08-DISTANCE",
    "subUnit": "속도와 거리",
    "rpmPrimaryRecordId": "H2-M2-RPM-094",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q09-solution.svg",
    "solutionImageAlt": "이동 거리를 묻는 1에서 8까지만 나타냈다. 시각 7부터 8까지의 주황 넓이도 이동 거리에 더한다.",
    "solutionImageCaption": "이동 거리를 묻는 1에서 8까지만 나타냈다. 시각 7부터 8까지의 주황 넓이도 이동 거리에 더한다."
  },
  {
    "id": 10,
    "points": 4.5,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "다항함수 $f(x)$의 도함수 $y=f'(x)$의 그래프가 다음 그림과 같을 때, 보기 중 옳은 것을 있는 대로 고른 것은?<br>&lt;보기&gt;<br>ㄱ. $f(x)$는 구간 $(-\\infty,-4]$에서 감소한다.<br>ㄴ. $f(x)$는 구간 $[-2,4]$에서 증가한다.<br>ㄷ. $f(x)$는 $x=1$에서 극값을 갖는다.<br>ㄹ. $f(x)$는 $x=6$에서 극솟값을 갖는다. (4.5점)",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ: $x<-4$에서 $f'(x)>0$이므로 거짓이다.\nㄴ: $-2<x<4$에서 $f'(x)>0$이므로 참이다.\nㄷ: $x=1$에서 $f'(1)>0$이므로 거짓이다.\nㄹ: $x=6$의 좌우에서 $f'(x)$가 음에서 양으로 바뀌므로 참이다.",
    "image": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q10.png",
    "imageAlt": "함수 f의 도함수 그래프",
    "curriculum": "2022",
    "category": "함수의 증가와 감소",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 2,
    "crossConceptKeys": [
      "CC_FUNCTION_MONOTONICITY",
      "CC_DERIVATIVE_SIGN_EXTREMA_ANALYSIS"
    ],
    "conditionKeys": [
      "COND_FUNCTION_TYPE_RESTRICTION"
    ],
    "integrationPattern": "REINTERPRETATION",
    "subUnitKey": "H22-M1-05-INCREASE_DECREASE",
    "subUnit": "함수의 증가와 감소",
    "rpmPrimaryRecordId": "H2-M2-RPM-069",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q10-solution.svg",
    "solutionImageAlt": "가로좌표 −4, −2, 4, 6을 기준으로 증가와 감소가 바뀐다. 6에서는 왼쪽 감소와 오른쪽 증가가 만난다.",
    "solutionImageCaption": "파랑은 도함수가 양수라 증가하는 곳, 주황은 음수라 감소하는 곳이다. 6의 왼쪽 감소와 오른쪽 증가가 만나 극솟값이다."
  },
  {
    "id": 11,
    "points": 4.5,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "다음 그림과 같이 곡선 $y=4-x^2$과 $x$축으로 둘러싸인 부분에 내접하는 사다리꼴 ABCD의 넓이가 최대일 때, 점 A의 좌표를 구하면? (단, 점 A는 제1사분면 위의 점) (4.5점)",
    "choices": [
      "$\\left(\\dfrac12,\\dfrac{15}{4}\\right)$",
      "$\\left(\\dfrac23,\\dfrac{32}{9}\\right)$",
      "$\\left(\\dfrac53,\\dfrac{11}{9}\\right)$",
      "$(1,3)$",
      "$\\left(\\dfrac32,\\dfrac74\\right)$"
    ],
    "answer": "②",
    "solution": "A의 $x$좌표를 $u$라 하면 $0<u<2$이고 높이는 $4-u^2$이다.\n윗변은 $2u$, 아랫변은 $4$이므로 넓이는 $S(u)=(u+2)(4-u^2)$이다.\n$S'(u)=-(u+2)(3u-2)$의 부호가 $u=2/3$에서 양→음으로 변한다.\n따라서 A의 좌표는 $(2/3,32/9)$이다.",
    "image": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q11.png",
    "imageAlt": "포물선과 x축 위의 사다리꼴 ABCD",
    "curriculum": "2022",
    "category": "도함수와 그래프의 도형 활용",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_RESTRICTED_DOMAIN_DERIVATIVE_OPTIMIZATION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-05-GEOMETRIC_APPLICATION",
    "subUnit": "도함수와 그래프의 도형 활용",
    "rpmPrimaryRecordId": "H2-M2-RPM-072",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q11-solution.svg",
    "solutionImageAlt": "최대 넓이 때의 사다리꼴에서 윗변 오른쪽 끝 좌표를 표시한다. 그 점의 세로좌표는 사다리꼴의 높이이다.",
    "solutionImageCaption": "최대 넓이 때의 사다리꼴에서 윗변 오른쪽 끝 좌표를 표시한다. 그 점의 세로좌표는 사다리꼴의 높이이다."
  },
  {
    "id": 12,
    "points": 4.5,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "함수 $f(x)=x^3+6$의 역함수를 $g(x)$라 하자. 곡선 $y=f(x)$ 및 $y=g(x)$와 직선 $y=-x+16$으로 둘러싸인 도형의 넓이는? (4.5점)",
    "choices": [
      "$84$",
      "$96$",
      "$108$",
      "$120$",
      "$132$"
    ],
    "answer": "④",
    "solution": "$f$는 증가함수이므로 $f$와 역함수 $g$의 교점은 $y=x$ 위에 있다.\n$x^3-x+6=(x+2)(x^2-2x+3)=0$에서 두 곡선은 $(-2,-2)$에서 만난다.\n$f(x)=-x+16$에서 $(x-2)(x^2+2x+5)=0$이므로 교점은 $(2,14)$이다.\n직선 $y=-x+16$과 $y=x$의 교점은 $(8,8)$이다.\n두 곡선과 직선이 $y=x$에 대하여 대칭이므로, $y=x$ 위쪽 넓이의 2배를 구한다.\n위쪽 넓이는 $\\int_{-2}^{2}(x^3+6-x)\\,dx+\\int_2^8(16-2x)\\,dx=24+36=60$이다.\n따라서 전체 넓이는 $120$이다.",
    "curriculum": "2022",
    "category": "정적분을 이용한 넓이",
    "standardUnitKey": "H22-M1-08",
    "standardUnit": "정적분의 활용",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_INVERSE_GRAPH_SYMMETRY",
      "CC_DEFINITE_INTEGRAL_AREA_DECOMPOSITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-08-AREA",
    "subUnit": "정적분을 이용한 넓이",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q12-solution.svg",
    "solutionImageAlt": "점 A(-2,-2)에서 만나는 파란 원함수와 주황 역함수는 점선 y=x에 대칭이다. 색칠한 위쪽을 x=2에서 나누고 넓이를 두 배 한다.",
    "solutionImageCaption": "점 A(-2,-2)에서 만나는 파란 원함수와 주황 역함수는 점선 y=x에 대칭이다. 색칠한 위쪽을 x=2에서 나누고 넓이를 두 배 한다."
  },
  {
    "id": 13,
    "points": 4.7,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "$0<x<4$일 때, 두 함수 $f(x)=5x^3-8x^2+k$와 $g(x)=7x^2+2$에 대하여 부등식 $f(x)\\ge g(x)$가 성립하도록 하는 실수 $k$의 최솟값은? (4.7점)",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "①",
    "solution": "주어진 부등식을 $k\\ge -5x^3+15x^2+2$로 바꾼다.\n$h(x)=-5x^3+15x^2+2$라 놓으면 $h'(x)=15x(2-x)$이다.\n$0<x<2$에서 증가하고 $2<x<4$에서 감소하므로 최댓값은 $h(2)=22$이다.\n모든 $x$에서 부등식이 성립하도록 하는 $k$의 최솟값은 $22$이다.",
    "curriculum": "2022",
    "category": "극값과 최대·최소",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_INEQUALITY_DERIVATIVE",
      "CC_RESTRICTED_DOMAIN_DERIVATIVE_OPTIMIZATION"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소"
  },
  {
    "id": 14,
    "points": 4.7,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "방정식 $x^4+12x+3=4x^3+2x^2+k$가 서로 다른 세 개의 양의 근과 한 개의 음의 근을 갖도록 하는 실수 $k$의 값의 범위는? (4.7점)",
    "choices": [
      "$-6<k<0$",
      "$-6<k<3$",
      "$0<k<10$",
      "$3<k<10$",
      "$4<k<12$"
    ],
    "answer": "④",
    "solution": "$h(x)=x^4-4x^3-2x^2+12x+3$이라 놓고 $h(x)=k$의 교점 개수를 센다.\n$h'(x)=4(x+1)(x-1)(x-3)$이므로 $x=-1,1,3$에서 증가·감소가 바뀐다.\n$h(-1)=-6,\\ h(0)=3,\\ h(1)=10,\\ h(3)=-6$이다.\n양의 근이 세 개이려면 $(0,1),(1,3),(3,\\infty)$에서 각각 한 번씩 만나야 하므로 $3<k<10$이다.\n이때 $x=-1$과 $x=0$ 사이에는 교점이 없고, $(-\\infty,-1)$에서 한 번 만나므로 음의 근도 한 개이다.",
    "curriculum": "2022",
    "category": "방정식의 근의 개수와 그래프",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_HORIZONTAL_LINE_INTERSECTIONS",
      "CC_LOCAL_EXTREMA_INTERSECTION_BOUNDS"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "subUnitKey": "H22-M1-05-ROOT_COUNT",
    "subUnit": "방정식의 근의 개수와 그래프",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q14-solution.svg",
    "solutionImageAlt": "A(-1,-6), B(1,10), C(3,-6)는 극점이다. 높이 3에서는 x=0이 근이 되고, 높이 10에서는 B에서 접하므로 두 높이는 제외한다.",
    "solutionImageCaption": "A(-1,-6), B(1,10), C(3,-6)는 극점이다. 높이 3에서는 x=0이 근이 되고, 높이 10에서는 B에서 접하므로 두 높이는 제외한다."
  },
  {
    "id": 15,
    "points": 4.7,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "원점을 출발하여 수직선 위를 움직이는 점 $\\mathrm{P}$의 시각 $t$에서의 위치 $x$가 $$x=t^4-6t^3+12t^2+mt$$이다. 점 $\\mathrm{P}$가 출발 후 계속하여 움직이는 동안 운동 방향이 세 번만 바뀌도록 하는 정수 $m$의 값을 구하면? (4.7점)",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "②",
    "solution": "속도는 $v(t)=4t^3-18t^2+24t+m$이다.\n$v'(t)=12(t-1)(t-2)$이므로 $v$는 $(0,1)$에서 증가, $(1,2)$에서 감소, $(2,\\infty)$에서 증가한다.\n방향이 세 번 바뀌려면 세 구간에서 속도의 부호가 각각 한 번씩 바뀌어야 한다.\n따라서 $v(0)=m<0,\\ v(1)=10+m>0,\\ v(2)=8+m<0$이어야 한다.\n$-10<m<-8$을 만족하는 정수는 $m=-9$뿐이다.",
    "curriculum": "2022",
    "category": "도함수의 활용",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_VELOCITY_FROM_POSITION_DERIVATIVE",
      "CC_DIRECTION_CHANGE_ZERO_VELOCITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q15-solution.svg",
    "solutionImageAlt": "m=-9인 속도 그래프다. t=0에서 음수, t=1에서 양수, t=2에서 다시 음수이고 이후 양수가 되므로 진행 방향이 세 번 바뀐다.",
    "solutionImageCaption": "m=-9인 속도 그래프다. t=0에서 음수, t=1에서 양수, t=2에서 다시 음수이고 이후 양수가 되므로 진행 방향이 세 번 바뀐다."
  },
  {
    "id": 16,
    "points": 4.9,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "좌표평면에서 두 함수 $f(x)=6x^3-x$, $g(x)=|x-a|$의 그래프가 서로 다른 두 점에서 만나도록 하는 모든 실수 $a$의 값의 합은? (4.9점)",
    "choices": [
      "$-\\frac{4}{9}$",
      "$-\\frac{7}{18}$",
      "$\\frac{5}{9}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$"
    ],
    "answer": "①",
    "solution": "$r=1/\\sqrt6$이라 하면 $6x^3-x\\ge0$인 범위는 $[-r,0]$과 $[r,\\infty)$이다.\n이 범위에서 교점 조건은 $a=x+(6x^3-x)=6x^3$ 또는 $a=x-(6x^3-x)=2x-6x^3$이다.\n$[r,\\infty)$에서는 첫 식의 값이 $r$부터 증가하고 두 번째 식의 값은 $r$부터 계속 감소하므로, 어떤 $a$에서도 교점은 한 개이다. $a=r$에서 두 식의 $x=r$은 같은 점이다.\n$[-r,0]$에서 $6x^3$은 $-r$부터 $0$까지 증가한다.\n같은 구간에서 $2x-6x^3$은 $x=-1/3$에서 최솟값 $-4/9$를 갖고, 양끝의 값은 각각 $-r,0$이다.\n따라서 $a=-4/9$에서는 최솟값을 주는 $x=-1/3$ 하나만, $a=0$에서는 두 식에 공통인 $x=0$ 하나만 생긴다.\n$-4/9<a<0$이면 서로 다른 두 점이 생기고, 그 밖의 $a$에서는 이 구간의 교점이 없다.\n전체 교점을 두 개로 만드는 $a$의 합은 $-4/9+0=-4/9$이다.",
    "curriculum": "2022",
    "category": "방정식의 근의 개수와 그래프",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 5,
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE_EQUATION",
      "CC_GRAPH_INTERSECTION_COUNT"
    ],
    "conditionKeys": [
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "subUnitKey": "H22-M1-05-ROOT_COUNT",
    "subUnit": "방정식의 근의 개수와 그래프",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q16-solution.svg",
    "solutionImageAlt": "음수 쪽 후보를 x=-1/√6부터 x=0까지만 그렸다. 수평선 a=-4/9는 파란 곡선에 한 번 닿고 a=0에서는 두 곡선이 같은 점 O를 지난다.",
    "solutionImageCaption": "음수 쪽 후보를 x=-1/√6부터 x=0까지만 그렸다. 수평선 a=-4/9는 파란 곡선에 한 번 닿고 a=0에서는 두 곡선이 같은 점 O를 지난다."
  },
  {
    "id": 17,
    "points": 5.2,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "함수 $f(x)=|-x^3+3x^2-2|$과 실수 $t$에 대하여 닫힌구간 $[t,t+2]$에서의 $f(x)$의 최댓값을 $g(t)$라 하자. 서로 다른 두 실수 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)에 대하여 함수 $g(t)$는 $t=\\alpha$와 $t=\\beta$에서만 미분 가능하지 않을 때, $\\alpha+\\beta$의 값은? (5.2점)",
    "choices": [
      "$1$",
      "$\\frac12$",
      "$0$",
      "$-\\frac12$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "$u=x-1$로 놓으면 $f(1+u)=|3u-u^3|$이므로 $f$의 그래프는 $x=1$에 대하여 대칭이다.\n$-1\\le x\\le3$에서는 $f(x)\\le2$이고 특히 $x=0,2$에서 $f(x)=2$이다.\n$-1\\le t\\le1$이면 $[t,t+2]$는 $[-1,3]$에 속하고 $0$과 $2$ 중 적어도 하나를 포함하므로 $g(t)=2$이다.\n$x<-1$에서는 $f(x)>2$이며 $f$가 감소한다. 따라서 $t<-1$이면 왼쪽 끝 $x=t$에서 최댓값이 나온다.\n대칭으로 $t>1$이면 오른쪽 끝 $x=t+2$에서 최댓값이 나온다.\n따라서 $g(t)$는 $t=-1$에서 왼쪽 미분계수 $-9$와 오른쪽 미분계수 $0$이 달라 미분 불가능하고, 대칭인 $t=1$에서도 미분 불가능하다.\n그 밖의 구간에서는 각 식이 미분 가능하므로 $\\alpha+\\beta=-1+1=0$이다.",
    "curriculum": "2022",
    "category": "미분가능 조건",
    "standardUnitKey": "H22-M1-03",
    "standardUnit": "미분계수",
    "difficultyBucket": 5,
    "crossConceptKeys": [
      "CC_AXIS_OF_SYMMETRY_INTERVAL_CASES",
      "CC_MONOTONE_EXTREMA",
      "CC_PIECEWISE_FUNCTION"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "subUnitKey": "H22-M1-03-DIFFERENTIABILITY_CONDITION",
    "subUnit": "미분가능 조건",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q17-solution.svg",
    "solutionImageAlt": "이동 구간의 최댓값 g(t)는 -1에서 1까지 높이 2로 일정하다. 양끝에서 바깥 조각과 중앙 조각의 기울기가 달라진다.",
    "solutionImageCaption": "이동 구간의 최댓값 g(t)는 -1에서 1까지 높이 2로 일정하다. 양끝에서 바깥 조각과 중앙 조각의 기울기가 달라진다."
  },
  {
    "id": 18,
    "points": 5.2,
    "questionType": "객관식",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "양수 $a$와 실수 전체에서 정의된 함수 $$g(x)=\\int_0^x(t^2-4)\\{|t^2-1|-a\\}\\,dt$$에 대하여 함수 $g(x)$가 실수 전체에서 극값을 갖지 않을 때, $15\\times\\{g(1)-g(-1)\\}$의 값은? (5.2점)",
    "choices": [
      "$154$",
      "$194$",
      "$224$",
      "$254$",
      "$284$"
    ],
    "answer": "④",
    "solution": "미적분의 기본정리를 쓰면 $g'(x)=(x^2-4)(|x^2-1|-a)$이다.\n$x=2$를 지날 때 $x^2-4$의 부호가 바뀐다. 만약 $3-a\\ne0$이라면 두 번째 인수의 부호는 이 근처에서 일정하므로 $g'$의 부호가 바뀌어 극값이 생긴다.\n따라서 $a=3$이다.\n이때 $|x|\\ge1$에서는 $g'(x)=(x^2-4)^2$, $|x|\\le1$에서는 $g'(x)=(4-x^2)(x^2+2)>0$이다. 실제로 $g$는 전체에서 증가하므로 극값이 없다.\n$g'(t)$가 짝함수이므로 $g(1)-g(-1)=2\\int_0^1(-t^4+2t^2+8)\\,dt$이다.\n따라서 $15\\{g(1)-g(-1)\\}=30\\left(-\\frac15+\\frac23+8\\right)=254$이다.",
    "curriculum": "2022",
    "category": "극값과 최대·최소",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_FUNDAMENTAL_THEOREM_OF_CALCULUS",
      "CC_CRITICAL_POINTS_SIGN_CHANGE",
      "CC_ODD_EVEN_FUNCTION_INTEGRATION"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "rpmPrimaryRecordId": "H2-M2-RPM-070",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "templateKey": "TPL_EXTREMA_STRUCTURE_COUNT",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q18-solution.svg",
    "solutionImageAlt": "도함수 그래프는 x=-2와 x=2에서 x축에 닿기만 하고 나머지 모든 곳에서 x축 위에 있다.",
    "solutionImageCaption": "a=3일 때 y=g′(x)의 그래프"
  },
  {
    "id": 19,
    "points": 4,
    "questionType": "서술형",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "※ 서술형 정답은 답안지의 [서술형 답란]에 검정 혹은 파란색 볼펜으로 기재합니다.<br>[서술형 1] 함수 $f(x)$의 한 부정적분이 $x^3-3x^2+11x-6$일 때, $f(-1)$의 값을 풀이 과정과 함께 서술하시오. (4점, 부분점수 있음)",
    "choices": [],
    "answer": "$20$",
    "solution": "한 부정적분을 미분하면 원래 함수가 된다.\n$f(x)=(x^3-3x^2+11x-6)'=3x^2-6x+11$이다.\n따라서 $f(-1)=3+6+11=20$이다.",
    "curriculum": "2022",
    "category": "부정적분의 뜻",
    "standardUnitKey": "H22-M1-06",
    "standardUnit": "부정적분",
    "difficultyBucket": 1,
    "crossConceptKeys": [
      "CC_POLYNOMIAL_DERIVATIVE_RULE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "subUnitKey": "H22-M1-06-ANTIDERIVATIVE_CONCEPT",
    "subUnit": "부정적분의 뜻",
    "rpmPrimaryRecordId": "H2-M2-RPM-080"
  },
  {
    "id": 20,
    "points": 6,
    "questionType": "서술형",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "[서술형 2] 실수 전체의 집합에서 정의된 두 함수 $f(x)$, $g(x)$가 $(g\\circ f)(x)=(f\\circ g)(x)=x$를 만족시킨다.<br>$f(x)=x^3+ax^2-(a^2-12)x-10$이고 $g(6)=2$일 때, 실수 $a$의 값을 풀이 과정과 함께 서술하시오. (6점, 부분점수 있음)",
    "choices": [],
    "answer": "$-2$",
    "solution": "$(f\\circ g)(6)=6$이고 $g(6)=2$이므로 $f(2)=6$이다.\n$f(2)=22+4a-2a^2=6$을 정리하면 $(a-4)(a+2)=0$이다.\n$a=4$이면 $f(2)=f(-2)=6$이다. 서로 다른 입력에서 같은 값이 나오므로 역함수가 존재할 수 없다.\n$a=-2$이면 $f'(x)=3(x-\\frac23)^2+\\frac{20}{3}>0$이므로 $f$는 일대일이다.\n이 삼차함수는 양끝에서 각각 $-\\infty$, $\\infty$로 향하므로 치역은 실수 전체다. 따라서 역함수 조건을 만족하는 값은 $a=-2$이다.",
    "curriculum": "2022",
    "category": "함수의 증가와 감소",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 3,
    "crossConceptKeys": [
      "CC_INVERSE_IDENTITY_RELATION",
      "CC_INVERSE_FUNCTION_EXISTENCE_MONOTONICITY"
    ],
    "conditionKeys": [
      "COND_FUNCTION_BIJECTION",
      "COND_FUNCTION_VALUE_CONSTRAINT",
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "subUnitKey": "H22-M1-05-INCREASE_DECREASE",
    "subUnit": "함수의 증가와 감소",
    "rpmPrimaryRecordId": "H2-M2-RPM-069"
  },
  {
    "id": 21,
    "points": 10,
    "questionType": "서술형",
    "standardCourse": "미적분I",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "content": "[서술형 3] 이차함수 $f(x)$에 대하여 함수 $$g(x)=\\int_0^x(x-t)f(t)\\,dt$$가 다음 조건을 만족시킨다.<br>(가) 함수 $g(x)$는 $x=3$에서 극댓값 $\\dfrac{27}{4}$을 갖는다.<br>(나) 함수 $g(x)$는 오직 $1$개의 극값을 갖는다.<br>함수 $f(x)$를 풀이 과정과 함께 서술하시오. (10점, 부분점수 있음)",
    "choices": [],
    "answer": "$f(x)=-3x^2+6x$",
    "solution": "$g(x)=x\\int_0^xf(t)\\,dt-\\int_0^xtf(t)\\,dt$로 나누어 미분하면 $g'(x)=\\int_0^xf(t)\\,dt$이다.\n따라서 $g'(0)=0$, $g''(x)=f(x)$이고, $g'$는 삼차함수이다.\n$x=3$에서 극댓값을 가지므로 $g'(3)=0$이며 $3$을 지날 때 $g'$의 부호가 바뀐다.\n$g$가 다른 극값을 갖지 않으려면 $x=0$에서 $g'$의 부호가 바뀌지 않아야 한다. 따라서 $0$은 짝수 중복도의 근이고, 삼차인 $g'$에서 $0$은 중근, $3$은 단근이다.\n그러므로 $g'(x)=kx^2(x-3)$이다.\n$g(0)=0$이므로 $\\frac{27}{4}=g(3)=k\\int_0^3x^2(x-3)\\,dx=-\\frac{27k}{4}$에서 $k=-1$이다.\n따라서 $f(x)=g''(x)=-3x^2+6x$이다. 실제로 $g'(x)=-x^2(x-3)$은 $3$에서만 양에서 음으로 바뀐다.",
    "curriculum": "2022",
    "category": "극값과 최대·최소",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "difficultyBucket": 5,
    "crossConceptKeys": [
      "CC_FUNDAMENTAL_THEOREM_OF_CALCULUS",
      "CC_DERIVATIVE_SIGN_EXTREMA_ANALYSIS",
      "CC_FUNCTION_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FUNCTION_TYPE_RESTRICTION",
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "subUnitKey": "H22-M1-05-EXTREMA_MAXIMUM_MINIMUM",
    "subUnit": "극값과 최대·최소",
    "rpmPrimaryRecordId": "H2-M2-RPM-070",
    "problemTypeKey": "PT_DERIVATIVE_EXTREMA",
    "templateKey": "TPL_EXTREMA_VALUE_PARAMETER",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_기출/q21-solution.svg",
    "solutionImageAlt": "가로좌표 0에서는 양의 부호가 유지되고 가로좌표 3에서는 양에서 음으로 부호가 바뀐다.",
    "solutionImageCaption": "y=g′(x)는 x=0에서 x축에 닿고 x=3에서 지난다."
  }
];
