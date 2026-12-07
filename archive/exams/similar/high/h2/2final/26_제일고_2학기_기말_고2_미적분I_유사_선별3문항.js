window.examTitle = "26_제일고_2학기_기말_고2_미적분I_유사_선별3문항";
window.questionBank = [
  {
    "id": 1,
    "content": "수직선 위를 움직이는 점 $\\mathrm{P}$의 시각 $t$에서의 속도 $v(t)$의 그래프가 다음 그림과 같다. 시각 $7$에서의 위치에서 시각 $2$에서의 위치를 뺀 값이 $4$일 때, 시각 $1$에서 $9$까지 점 $\\mathrm{P}$의 이동 거리를 구하면? (단, $a>0$이고, 꺾은선의 각 부분은 선분이다.)",
    "choices": [
      "$13$",
      "$18$",
      "$20$",
      "$24$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "속도 그래프에서 가로축 위의 넓이는 더하고, 아래의 넓이는 빼면 변위가 된다.\n$4$와 $6$에서의 속도가 각각 $a$, $-a$이고 그 사이가 선분이므로, $t=5$에서 속도가 $0$이다.\n$t=2$부터 $7$까지의 변위는 $2a+\\frac a2-\\frac a2-a=a$이다. 따라서 $a=4$이다.\n이동 거리는 변위와 달리 속도의 절댓값의 적분이므로 가로축 아래 넓이도 양수로 더한다.\n$t=1$과 $9$에서 속도의 크기는 모두 $\\frac a2$이다.\n구간을 $[1,2],[2,4],[4,5],[5,6],[6,8],[8,9]$로 나누면,\n이동 거리는 $\\frac{3a}{4}+2a+\\frac a2+\\frac a2+2a+\\frac{3a}{4}=\\frac{13a}{2}=26$이다.\n따라서 정답은 ⑤이다.",
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "curriculum": "2022",
    "standardCourse": "미적분I",
    "category": "속도와 거리",
    "standardUnitKey": "H22-M1-08",
    "standardUnit": "정적분의 활용",
    "subUnitKey": "H22-M1-08-DISTANCE",
    "subUnit": "속도와 거리",
    "rpmPrimaryRecordId": "H2-M2-RPM-119",
    "problemTypeKey": "PT_MOTION_BY_INTEGRAL",
    "templateKey": "TPL_VELOCITY_TO_POSITION_DISTANCE",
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
    "image": "assets/images/26_제일고_2학기_기말_고2_미적분I_유사_선별3문항/q01-problem.svg",
    "imageAlt": "시간에 따른 속도 v(t)의 꺾은선 그래프. 꼭짓점은 (0,0), (2,a), (4,a), (6,−a), (8,−a), (10,0).",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_유사_선별3문항/q01-solution.svg",
    "solutionImageAlt": "1부터 5까지의 위쪽 넓이 13과 5부터 9까지의 아래쪽 넓이 13을 더한다.",
    "solutionImageCaption": "파란 위쪽과 주황 아래쪽은 각각 넓이 13이다. 아래쪽도 빼지 않고 더해 이동거리 26을 얻는다."
  },
  {
    "id": 2,
    "content": "시각 $t$에 수직선 위를 움직이는 점 $\\mathrm{P}$의 위치를 $$x(t)=\\frac14t^4-\\frac83t^3+8t^2+mt\\quad(0\\le t\\le5)$$라 하자. $0<t<5$에서 점 $\\mathrm{P}$의 운동 방향이 정확히 세 번 바뀌도록 하는 모든 정수 $m$의 합은? (단, 속도의 부호가 그 시각의 직전과 직후에 서로 다를 때만 방향이 바뀐 것으로 센다.)",
    "choices": [
      "$-15$",
      "$-10$",
      "$-6$",
      "$-4$",
      "$4$"
    ],
    "answer": "②",
    "solution": "위치를 미분한 속도는 다음과 같다.\n$v(t)=t(t-4)^2+m$이다.\n$v'(t)=(t-4)(3t-4)$이므로 속도는 $(0,\\frac43)$에서 증가, $(\\frac43,4)$에서 감소, $(4,5)$에서 증가한다.\n극대·극소에서는 속도가 $0$이어도 부호가 바뀌지 않는다. 따라서 세 열린구간 안에서 속도가 각각 한 번씩 $0$을 지나야 한다.\n그러려면 $v(0)=m<0$, $v(\\frac43)=m+\\frac{256}{27}>0$, $v(4)=m<0$, $v(5)=m+5>0$이어야 한다.\n각 구간에서 속도가 단조이므로 이 조건들은 세 번의 방향 전환을 보장한다.\n조건을 한데 모으면 $-5<m<0$이다. $m=-5$의 마지막 영점은 끝점 $t=5$이므로 세지 않는다.\n따라서 정수는 $-4,-3,-2,-1$이고 그 합은 $-10$이다. 정답은 ②이다.",
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "curriculum": "2022",
    "standardCourse": "미적분I",
    "category": "속도와 가속도",
    "standardUnitKey": "H22-M1-05",
    "standardUnit": "도함수의 활용",
    "subUnitKey": "H22-M1-05-VELOCITY_ACCELERATION",
    "subUnit": "속도와 가속도",
    "rpmPrimaryRecordId": "H2-M2-RPM-125",
    "problemTypeKey": "PT_DERIVATIVE_MOTION",
    "templateKey": "TPL_MOTION_EVENT_ANALYSIS",
    "difficultyBucket": 4,
    "crossConceptKeys": [
      "CC_VELOCITY_FROM_POSITION_DERIVATIVE",
      "CC_DIRECTION_CHANGE_ZERO_VELOCITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_유사_선별3문항/q02-solution.svg",
    "solutionImageAlt": "시각 0, 4/3, 4, 5에서의 표본 속도가 각각 음수, 양수, 음수, 양수여서 속도 그래프가 가로축을 세 번 지난다.",
    "solutionImageCaption": "m=−2인 한 예다. 세 구간을 나누는 4/3과 4를 기준으로 속도는 증가, 감소, 증가한다. 처음부터 끝까지 부호는 음, 양, 음, 양 순으로 바뀐다."
  },
  {
    "id": 3,
    "content": "함수 $f(x)=-(x^2-4)^2$에 대하여, 실수 $t$마다 닫힌구간 $[t-1,t+1]$에서의 $f(x)$의 최댓값을 $g(t)$라 하자. $g$가 미분 가능하지 않은 모든 $t$에서 우미분계수에서 좌미분계수를 뺀 값을 각각 구할 때, 그 값들의 합은?",
    "choices": [
      "$-24$",
      "$0$",
      "$12$",
      "$24$",
      "$32$"
    ],
    "answer": "④",
    "solution": "$f$는 짝함수이고, $x=\\pm2$에서 높이 $0$인 최댓값을 갖는다.\n$[t-1,t+1]$이 $-2$ 또는 $2$를 포함하면 $g(t)=0$이다. 이는 $t\\in[-3,-1]\\cup[1,3]$일 때다.\n$t<-3$이면 왼쪽 봉우리로 올라가는 구간이므로 오른쪽 끝 $t+1$에서 최대이다. $t>3$이면 대칭으로 왼쪽 끝 $t-1$에서 최대이다.\n$-1<t<1$이면 이동 구간은 $(-2,2)$ 안에 있다. 여기서는 $|x|$가 클수록 $f(x)$가 크다.\n따라서 $-1<t<0$에서는 $g(t)=f(t-1)$이고, $0<t<1$에서는 $g(t)=f(t+1)$이다. $t=0$에서는 두 끝값이 같다.\n$f'(x)=-4x(x^2-4)$이므로 $f'(-2)=f'(2)=0$이다. 따라서 $t=-3,-1,1,3$에서는 상수 조각과 만나는 양쪽 기울기가 일치한다.\n$t=0$에서 왼쪽 기울기는 $-12$, 오른쪽 기울기는 $12$이다.\n다른 곳에서는 각 조각이 미분 가능하다. 따라서 구하는 합은 $12-(-12)=24$이고, 정답은 ④이다.",
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "tags": [],
    "curriculum": "2022",
    "standardCourse": "미적분I",
    "category": "미분가능 조건",
    "standardUnitKey": "H22-M1-03",
    "standardUnit": "미분계수",
    "subUnitKey": "H22-M1-03-DIFFERENTIABILITY_CONDITION",
    "subUnit": "미분가능 조건",
    "rpmPrimaryRecordId": "H2-M2-RPM-126",
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "templateKey": "TPL_NONDIFFERENTIABILITY_STRUCTURE",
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
    "solutionImage": "assets/images/26_제일고_2학기_기말_고2_미적분I_유사_선별3문항/q03-solution.svg",
    "solutionImageAlt": "두 수평 구간 사이에서 높이 −9의 모서리가 한 개 나타난다. 네 수평 구간 경계의 기울기는 모두 0이다.",
    "solutionImageCaption": "가운데 꺾이는 점 A는 (0, −9)이다. t=−3, −1, 1, 3에서는 수평인 부분과 매끄럽게 이어진다."
  }
];
