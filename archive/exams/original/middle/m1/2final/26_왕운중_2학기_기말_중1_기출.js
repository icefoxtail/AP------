// 2026 왕운중학교 1학년 2학기 2차 시험 · 2026-12-01
// Stage 1 transcription / independent answer audit.
// DRAFT ONLY: source diagrams, Table Engine tables, small-board explanations,
// metadata bindings and SVG assets are intentionally pending. Do not merge yet.
// Source pages: S28BW-826120114390_0018.jpg ... _0022.jpg (five pages).
window.examTitle = "26_왕운중_2학기_기말_중1_기출";

window.questionBank = [
  {
    id: 1,
    category: "다각형", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-POLYGON_CIRCLE",
    subUnit: "다각형과 원", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 오각형에서 $\\angle x$의 크기는?",
    choices: ["$110^\\circ$", "$115^\\circ$", "$120^\\circ$", "$125^\\circ$", "$130^\\circ$"],
    answer: "①",
    solution: "오각형의 내각의 합은 $540^\\circ$이다. 따라서 $x=540-(90+125+110+105)=110^\\circ$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q1.png"
  },
  {
    id: 2,
    category: "다각형", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-POLYGON_CIRCLE",
    subUnit: "다각형과 원", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림에서 $\\angle x$의 크기는? (3점)",
    choices: ["$80^\\circ$", "$85^\\circ$", "$90^\\circ$", "$95^\\circ$", "$100^\\circ$"],
    answer: "⑤",
    solution: "다각형의 외각의 합은 $360^\\circ$이므로 $x=180-[360-(70+60+80+70)]=100^\\circ$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q2.png"
  },
  {
    id: 3,
    category: "평면도형의 성질", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-PLANE_FIGURE_MEASURE",
    subUnit: "평면도형의 넓이와 둘레", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림과 같이 중심각의 크기가 $30^\\circ$이고, 넓이가 $\\frac43\\pi\\,\\mathrm{cm}^2$인 부채꼴을 직선 $l$ 위에서 2바퀴 굴렸을 때 이동한 거리가 $(x+y\\pi)\\,\\mathrm{cm}$라 할 때, $\\frac{x}{y}$의 값은?",
    choices: ["$\\frac{16}{3}$", "$12$", "$24$", "$\\frac{128}{3}$", "$48$"],
    answer: "②",
    solution: "$(30/360)\\pi r^2=4\\pi/3$에서 $r=4$. 두 바퀴 이동 거리는 지름 네 번의 길이와 호의 길이 두 번의 합인 $16+4\\pi/3$이므로 $x/y=16/(4/3)=12$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q3.png"
  },
  {
    id: 4,
    category: "입체도형", standardCourse: "중1 수학", standardUnitKey: "M1-07",
    standardUnit: "입체도형의 성질", subUnitKey: "M1-07-SOLID_FIGURE",
    subUnit: "다면체와 회전체", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음은 ‘면의 모양이 정삼각형인 정다면체는 3개뿐이다’라는 주제에 대해 학생들이 토의한 것이다. 잘못 설명한 학생을 모두 고르면? (정답 2개)",
    choices: [
      "학생A: 그 3개가 바로 정사면체, 정팔면체, 정십이면체야.",
      "학생B: 우선, 한 꼭짓점에 모이는 각의 합이 $360^\\circ$보다 작아야 해.",
      "학생C: 정삼각형의 한 내각의 크기가 $60^\\circ$임을 이용해보자.",
      "학생D: 응. 한 꼭짓점에 모인 면의 개수랑 관련지어 생각해보자.",
      "학생E: 그렇다면 면의 개수가 최대 4개까지 모일 수 있겠어!"
    ],
    answer: "①, ⑤",
    solution: "정삼각형 면으로 이루어진 정다면체는 정사면체·정팔면체·정이십면체이다. 한 꼭짓점에는 정삼각형 3개, 4개 또는 5개가 모일 수 있으므로 학생A와 학생E의 설명이 잘못되었다."
  },
  {
    id: 5,
    category: "입체도형", standardCourse: "중1 수학", standardUnitKey: "M1-07",
    standardUnit: "입체도형의 성질", subUnitKey: "M1-07-SOLID_FIGURE",
    subUnit: "다면체와 회전체", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 입체도형들에 대한 설명으로 옳은 것은? (3점)",
    choices: [
      "[ㄱ]은 칠각뿔대이다.",
      "세 입체도형 모두 육면체이다.",
      "모서리 개수는 [ㄴ]이 가장 많다.",
      "[ㄱ]과 [ㄴ]의 밑면의 모양은 같다.",
      "꼭짓점의 개수는 [ㄱ]-[ㄴ]-[ㄷ] 순서로 점점 적어진다."
    ],
    answer: "⑤",
    solution: "그림의 [ㄱ]은 각뿔대, [ㄴ]은 각기둥, [ㄷ]은 각뿔이다. 각각의 꼭짓점 수를 도형에서 세면 [ㄱ], [ㄴ], [ㄷ] 순서로 감소한다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q5.png"
  },
  {
    id: 6,
    category: "평면도형의 성질", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-POLYGON_CIRCLE",
    subUnit: "다각형과 원", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음은 주어진 원 $O$에서 현의 길이는 중심각의 크기에 정비례하지 않는 이유를 설명하는 과정이다. 빈칸에 들어갈 내용이 논리적 흐름에 알맞게 짝지어진 것은?\n\n제시된 원 $O$에서 $\\angle AOB=\\angle BOC$이면 두 [①]의 길이가 같으므로 $\\overline{AB}=\\overline{BC}$이다.\n한편, $\\triangle ABC$에서 $\\overline{AC}$ [②] $\\overline{AB}+\\overline{BC}=$ [③] 이다.\n즉, [④] $=2\\angle AOB$이지만 [⑤] $\\ne$ [③] 이므로 현의 길이는 중심각의 크기에 정비례하지 않는다.",
    choices: ["① 호", "② $>$", "③ $2\\overline{AC}$", "④ $\\angle ABC$", "⑤ $\\overline{AC}$"],
    answer: "⑤",
    solution: "$\\angle AOB=\\angle BOC$이므로 $\\overline{AB}=\\overline{BC}$이다. 삼각형의 두 변의 길이의 합은 나머지 한 변의 길이보다 크므로 $\\overline{AC}<\\overline{AB}+\\overline{BC}=2\\overline{AB}$이다. 한편 $\\angle AOC=2\\angle AOB$이지만 $\\overline{AC}\\ne2\\overline{AB}$이므로 빈칸 ⑤에 해당하는 것은 $\\overline{AC}$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q6.png"
  },
  {
    id: 7,
    category: "평면도형의 성질", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-PLANE_FIGURE_MEASURE",
    subUnit: "평면도형의 넓이와 둘레", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림은 한 변의 길이가 4인 정육각형의 6개의 꼭짓점을 각각 원의 중심으로 하여 반지름의 길이가 4인 원의 일부를 그린 것이다. [그림1]에서 색칠한 부분의 넓이가 $S$일 때, [그림2]에서 색칠한 부분의 넓이를 $S$를 이용하여 나타낸 것이 $a\\pi-bS$라 한다. $a-b$의 값은?",
    choices: ["$4$", "$10$", "$20$", "$30$", "$52$"],
    answer: "③",
    solution: "[그림1]의 색칠한 부분은 정육각형을 6등분한 정삼각형 한 개의 넓이 $S$이다. [그림2] 꽃잎 하나는 반지름 4, 중심각 $60^\\circ$인 부채꼴 두 개에서 그 정삼각형 두 개를 뺀 넓이므로 $2\\times(16\\pi/6-S)=16\\pi/3-2S$이다. 꽃잎 여섯 개의 넓이는 $32\\pi-12S$이므로 $a-b=32-12=20$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q7.png"
  },
  {
    id: 8,
    category: "평면도형의 성질", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-POLYGON_CIRCLE",
    subUnit: "다각형과 원", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림은 $\\overline{AB}$가 지름인 반원 $O$에서 $\\angle PQO=\\angle x$이고, $\\overset{\\frown}{AP}$와 $\\overset{\\frown}{QB}$의 길이가 같은 것을 나타낸 것이다. 그림에 대한 설명으로 옳은 것은? (5점)",
    choices: [
      "$\\overline{AP}=\\overline{PQ}$",
      "$\\triangle QOB$는 정삼각형이다.",
      "$\\overset{\\frown}{PQ}:\\overset{\\frown}{QB}=5:2$이면 $\\angle x=40^\\circ$이다.",
      "반지름의 길이가 $6\\,\\mathrm{cm}$이면 $\\overline{PQ}=6\\,\\mathrm{cm}$이다.",
      "$\\angle x=54^\\circ$이면 부채꼴 $AOQ$와 부채꼴 $QOB$의 넓이의 비는 $2:1$이다."
    ],
    answer: "③",
    solution: "③에서 세 호 $AP$, $PQ$, $QB$의 비는 $2:5:2$이므로 각각의 중심각은 $40^\\circ,100^\\circ,40^\\circ$이다. 이등변삼각형 $POQ$에서 $x=(180-100)/2=40^\\circ$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q8.png"
  },
  {
    id: 9,
    category: "입체도형", standardCourse: "중1 수학", standardUnitKey: "M1-07",
    standardUnit: "입체도형의 성질", subUnitKey: "M1-07-SOLID_FIGURE_MEASURE",
    subUnit: "입체도형의 겉넓이와 부피", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 사다리꼴 $ABCD$의 한 변을 회전축으로 하여 1회전시켜 만들어진 회전체를 회전축을 포함하는 평면으로 자른 단면의 넓이를 구한 것은?",
    choices: ["$288\\,\\mathrm{cm}^2$", "$252\\,\\mathrm{cm}^2$", "$144\\,\\mathrm{cm}^2$", "$128\\,\\mathrm{cm}^2$", "$72\\,\\mathrm{cm}^2$"],
    answer: "③",
    solution: "단면은 사다리꼴 2개를 붙인 모양이다. 넓이는 $2\\times(14+10)\\times6/2=144\\,\\mathrm{cm}^2$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q9.png"
  },
  {
    id: 10,
    category: "다각형", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-POLYGON_CIRCLE",
    subUnit: "다각형과 원", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음은 $n$각형의 외각의 크기의 합이 항상 $360^\\circ$임을 설명하는 과정이다. 빈칸 (가)~(라)에 알맞은 식 또는 수를 올바르게 구한 것을 고르면?\n\n철수: $n$각형의 내부에 한 점 $P$를 잡고, 점 $P$와 $n$각형의 각 꼭짓점을 선분으로 연결하면 $n$각형은 모두 (가) 개의 삼각형으로 나누어진다. 이때 (가) 개의 삼각형의 내각의 크기의 합에서 점 $P$에 모인 각의 크기의 합인 (나)를 빼면 $n$각형의 내각의 크기의 합을 구할 수 있어.\n\n영희: 한편, $n$각형의 한 꼭짓점에서 내각과 외각의 크기의 합은 $180^\\circ$이므로 $n$개의 꼭짓점에서의 내각과 외각의 크기의 총합은 $180^\\circ\\times n$이다. 따라서 (외각의 크기의 합)$=180^\\circ\\times n-180^\\circ\\times$(다)$=$ (라).",
    choices: [
      "(가) $n-2$, (나) $180^\\circ$, (다) $n-1$, (라) $180^\\circ$",
      "(가) $n-2$, (나) $360^\\circ$, (다) $n-2$, (라) $360^\\circ$",
      "(가) $n-2$, (나) $360^\\circ$, (다) $n-1$, (라) $360^\\circ$",
      "(가) $n$, (나) $180^\\circ$, (다) $n-1$, (라) $360^\\circ$",
      "(가) $n$, (나) $360^\\circ$, (다) $n-2$, (라) $360^\\circ$"
    ],
    answer: "⑤",
    solution: "내부 점과 각 꼭짓점을 연결하면 삼각형은 $n$개이고 내부 점 주위 각의 합은 $360^\\circ$이다. 내각의 합은 $180^\\circ n-360^\\circ=180^\\circ(n-2)$이므로 외각의 합은 $360^\\circ$. 따라서 (가)$n$, (나)$360^\\circ$, (다)$n-2$, (라)$360^\\circ$인 ⑤이다."
  },
  {
    id: 11,
    category: "다각형", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-POLYGON_CIRCLE",
    subUnit: "다각형과 원", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림은 정이십각형의 일부분이다. 이 정이십각형의 네 꼭짓점 $A,B,C,D$ 중 1개 이상을 양 끝점으로 하는 대각선의 개수는?",
    choices: ["60개", "62개", "64개", "66개", "68개"],
    answer: "③",
    solution: "한 꼭짓점에서 그을 수 있는 대각선은 $20-3=17$개이므로 네 꼭짓점에 대해 $68$개를 센다. 그림에서 $A,B$와 $C,D$는 각각 이웃하므로 네 꼭짓점 사이의 대각선은 $\\binom42-2=4$개이고, 이들은 두 번씩 세었다. 따라서 $68-4=64$개이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q11.png"
  },
  {
    id: 12,
    category: "입체도형", standardCourse: "중1 수학", standardUnitKey: "M1-07",
    standardUnit: "입체도형의 성질", subUnitKey: "M1-07-SOLID_FIGURE_MEASURE",
    subUnit: "입체도형의 겉넓이와 부피", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림과 같이 구의 일부를 잘라낸 입체도형의 부피가 $252\\pi\\,\\mathrm{cm}^3$일 때, 겉넓이를 구한 것은?",
    choices: ["$202\\pi\\,\\mathrm{cm}^2$", "$153\\pi\\,\\mathrm{cm}^2$", "$117\\pi\\,\\mathrm{cm}^2$", "$78\\pi\\,\\mathrm{cm}^2$", "$58\\pi\\,\\mathrm{cm}^2$"],
    answer: "②",
    solution: "구에서 팔분의 일 부분을 잘라냈다. $(7/8)(4\\pi r^3/3)=252\\pi$에서 $r=6$. 남은 구면은 $(7/8)4\\pi(6^2)=126\\pi$이고 새로 생긴 세 단면은 $3\\times(\\pi6^2/4)=27\\pi$이므로 겉넓이는 $153\\pi\\,\\mathrm{cm}^2$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q12.png"
  },
  {
    id: 13,
    category: "입체도형", standardCourse: "중1 수학", standardUnitKey: "M1-07",
    standardUnit: "입체도형의 성질", subUnitKey: "M1-07-SOLID_FIGURE_MEASURE",
    subUnit: "입체도형의 겉넓이와 부피", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 평면도형을 직선 $l$을 회전축으로 하여 1회전시킬 때 생기는 입체도형의 부피를 구한 것은?",
    choices: ["$81\\pi\\,\\mathrm{cm}^3$", "$89\\pi\\,\\mathrm{cm}^3$", "$99\\pi\\,\\mathrm{cm}^3$", "$101\\pi\\,\\mathrm{cm}^3$", "$117\\pi\\,\\mathrm{cm}^3$"],
    answer: "①",
    solution: "반지름이 3인 원뿔(높이 3), 원기둥(높이 6), 반구의 부피를 합하면 $(1/3)\\pi3^2\\times3+\\pi3^2\\times6+(2/3)\\pi3^3=9\\pi+54\\pi+18\\pi=81\\pi$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q13.png"
  },
  {
    id: 14,
    category: "입체도형", standardCourse: "중1 수학", standardUnitKey: "M1-07",
    standardUnit: "입체도형의 성질", subUnitKey: "M1-07-SOLID_FIGURE_MEASURE",
    subUnit: "입체도형의 겉넓이와 부피", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림은 밑면이 정사각형이고 옆면이 모두 합동인 사각뿔을 물이 닿으면 색이 변하는 특수 종이로 만든 것이다. 이 사각뿔에 물을 담았더니, 물이 채워진 부분의 모양이 사각뿔대가 되었다. 종이의 색이 변한 부분의 넓이를 구한 것은?",
    choices: ["$89\\,\\mathrm{cm}^2$", "$98\\,\\mathrm{cm}^2$", "$153\\,\\mathrm{cm}^2$", "$162\\,\\mathrm{cm}^2$", "$178\\,\\mathrm{cm}^2$"],
    answer: "①",
    solution: "물이 닿는 종이 부분은 밑면과 아래쪽 네 옆면이다. 밑면은 $5^2=25$, 한 옆면 사다리꼴은 $(5+3)\\times4/2=16$이므로 $25+4\\times16=89\\,\\mathrm{cm}^2$이다. 물의 윗면 $3^2$은 종이가 아니므로 더하지 않는다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q14.png"
  },
  {
    id: 15,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음과 같은 도수분포표에서 오래 매달리기 기록이 0초 이상 10초 미만인 계급의 상대도수를 구하면?\n\n[오래 매달리기 기록 / 기록(초) / 학생 수(명)]\n$0$ 이상 $10$ 미만: $8$명\n$\\vdots$\n$40$ 이상 $50$ 미만: $2$명\n합계: $40$명",
    choices: ["$0.2$", "$0.3$", "$0.4$", "$0.5$", "$0.6$"],
    answer: "①",
    solution: "상대도수는 해당 계급의 도수를 전체 도수로 나눈 값이므로 $8/40=0.2$이다."
  },
  {
    id: 16,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 표는 철수네 중학교 1학년 1반과 2반 학생들의 하루 수면 시간을 조사하여 나타낸 도수와 상대도수의 분포표이다. $(B)-(A)+(C)$로 올바른 것은?\n\n[하루 수면 시간(시간) / 학생 수(명) 1반, 2반 / 상대도수 1반, 2반]\n4 이상~5 미만: 1, 2 / 0.05, 0.08\n5~6: 3, 7 / 0.15, 0.28\n6~7: 5, 8 / (A), 0.32\n7~8: 7, (C) / 0.35, 0.2\n8~9: 4, 3 / 0.2, 0.12\n합계: 20, 25 / (B), 1",
    choices: ["$4.25$", "$4.75$", "$5.55$", "$5.75$", "$6.25$"],
    answer: "④",
    solution: "$(A)=5/20=0.25$, $(B)=1$, $(C)=25\\times0.2=5$. 따라서 $1-0.25+5=5.75$이다."
  },
  {
    id: 17,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 중 도수분포표와 상대도수에 대한 설명으로 옳지 않은 것은?",
    choices: [
      "각 계급의 상대도수는 0보다 크거나 같고 1보다 작거나 같다.",
      "어떤 계급의 상대도수는 그 계급의 도수를 도수의 총합으로 나눈 것이다.",
      "도수의 총합이 다른 두 집단은 도수가 달라도 상대도수가 같을 수 있다.",
      "도수의 총합이 클수록 상대도수의 총합도 커진다.",
      "도수의 총합은 1이 아닐 수 있다."
    ],
    answer: "④",
    solution: "각 계급의 상대도수의 합은 도수의 총합과 관계없이 항상 1이다. 따라서 ④가 틀린 설명이다."
  },
  {
    id: 18,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_ORGANIZATION",
    subUnit: "도수분포표와 히스토그램", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림은 연주네 학교 학생 35명의 앉은키를 조사하여 나타낸 히스토그램인데 그 일부가 찢어진 것이다. 앉은키가 70cm 이상 75cm 미만인 학생이 전체의 $\\frac27$일 때, 앉은키가 75cm 이상 80cm 미만인 학생 수를 구한 것은?",
    choices: ["8명", "9명", "10명", "11명", "12명"],
    answer: "②",
    solution: "70cm 이상 75cm 미만의 도수는 $35\\times2/7=10$명이다. 60~65, 65~70, 80~85 계급의 도수를 각각 3, 4, 9명으로 판독하면 75~80 계급은 $35-(3+4+10+9)=9$명이다. 단, 찢어진 오른쪽 막대의 높이를 깨끗한 원본으로 재확인해야 한다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q18.png"
  },
  {
    id: 19,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그래프는 두 과수원 $A$, $B$에서 수확한 수박의 당도에 대한 상대도수의 분포를 나타낸 것이다. 과수원 $A$의 수박 수확량이 과수원 $B$의 수박 수확량의 1.5배이고, 과수원 $B$에서 수확한 당도가 11 브릭스 이상 12 브릭스 미만인 수박이 56개이다. 이때 두 과수원에서 수확한 당도가 9 브릭스 이상 10 브릭스 미만인 수박 수의 차를 구한 것은?",
    choices: ["24개", "36개", "48개", "54개", "96개"],
    answer: "③",
    solution: "과수원 $B$의 해당 계급 상대도수는 0.28이므로 전체는 $56/0.28=200$개, $A$는 300개이다. 9~10 브릭스의 상대도수는 $A$가 0.24, $B$가 0.12이므로 차는 $300\\times0.24-200\\times0.12=48$개이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q19.png"
  },
  {
    id: 20,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음은 어느 반 학생 20명의 수학 수행평가 점수를 조사하여 나타낸 상대도수의 분포표이다. 이 상대도수의 분포표가 아래 <조건>을 모두 만족시킬 때, $a+b$의 값을 구한 것은? (5점)\n\n[수학 수행평가 점수(점) / 상대도수]\n10 이상~20 미만: $a$\n20~30: $0.2$\n30~40: $b$\n40~50: $c$\n합계: $1$\n\n<조건>\n(가) 학생 20명의 수학 수행평가 점수는 모두 자연수이다.\n(나) $a<0.2<b<c<1$\n(다) 이 자료의 중앙값은 38.5점이다.\n(라) 이 자료의 최빈값은 39점으로 유일하고, 39점을 받은 학생 수는 3명 이상이다.",
    choices: ["$0.4$", "$0.45$", "$0.5$", "$0.55$", "$0.6$"],
    answer: "②",
    solution: "전체가 20명이므로 계급별 도수는 정수이고 둘째 계급 도수는 4이다. 중앙값 38.5와 39점의 도수 3명 이상이라는 조건을 적용하면 계급별 도수는 $3,4,6,7$이다. 따라서 $a=3/20=0.15$, $b=6/20=0.30$이고 $a+b=0.45$이다."
  },
  {
    id: 21,
    category: "다각형", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-POLYGON_CIRCLE",
    subUnit: "다각형과 원", curriculum: "2022", courseKey: "M1-2",
    questionType: "서술형", layoutTag: "grid", wide: false, tags: [],
    content: "서답형 1. 다음 그림에서 $\\angle BAC=75^\\circ$일 때, $\\angle ADC$의 크기를 구하시오. (단, 점 $D$는 선분 $BC$ 위의 점이다.) (6점)",
    choices: [], answer: "$70^\\circ$",
    solution: "$AD=BD$이므로 $\\angle BAD=\\angle ABD=x$라 두면 $\\angle ADB=180^\\circ-2x$이다. $AD=AC$이므로 $\\angle ADC=\\angle ACD=2x$이다. $\\angle DAC=180^\\circ-4x$이고 $\\angle BAC=x+(180^\\circ-4x)=75^\\circ$이므로 $x=35^\\circ$, 따라서 $\\angle ADC=70^\\circ$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q21.png"
  },
  {
    id: 22,
    category: "입체도형", standardCourse: "중1 수학", standardUnitKey: "M1-07",
    standardUnit: "입체도형의 성질", subUnitKey: "M1-07-SOLID_FIGURE_MEASURE",
    subUnit: "입체도형의 겉넓이와 부피", curriculum: "2022", courseKey: "M1-2",
    questionType: "서술형", layoutTag: "grid", wide: false, tags: [],
    content: "서답형 2. 물이 부족한 지역에서 생활에 필요한 물을 얻기 위해 먼 곳까지 걸어가 물통에 물을 담은 다음 그 물통을 머리에 이거나 등에 지고 되돌아오는 일을 해야 하는데 이러한 수고스러움을 덜기 위해 개발된 이동형 물통이 ‘큐드럼’이다. 큐드럼의 모양이 아래와 같을 때, 1분에 $150\\pi\\,\\mathrm{cm}^3$만큼의 물을 담는다면 이 큐드럼에 물을 가득 채우는 데 몇 분이 걸리는지 구하시오. (7점)",
    choices: [], answer: "40분",
    solution: "바깥 원기둥의 반지름은 15cm, 가운데 구멍의 반지름은 5cm, 높이는 30cm이다. 용량은 $\\pi(15^2-5^2)\\times30=6000\\pi\\,\\mathrm{cm}^3$. 따라서 $6000\\pi/(150\\pi)=40$분이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q22.png"
  },
  {
    id: 23,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "서술형", layoutTag: "grid", wide: false, tags: [],
    content: "서답형 3. 다음은 재울이네 반 학생 전체의 100m 달리기 기록을 조사하여 나타낸 도수분포다각형이다. 그래프를 보고 다음 물음 (a)~(c)에 답하시오. (7점)\n\n(a) 100m 달리기 기록이 5번째로 느린 학생이 속하는 계급은 $a$초 이상 $b$초 미만이다. $a$와 $b$의 값은? (2점)\n(b) 재울이네 반 학생 전체의 수는? (3점)\n(c) 100m 달리기 기록이 3번째로 빠른 학생이 속하는 계급의 상대도수는? (2점)",
    choices: [], answer: "(a) $a=19$, $b=20$; (b) 25명; (c) $0.2$",
    solution: "도수는 15~16초부터 차례로 $1,5,8,6,4,1$명이므로 전체는 $25$명이다. 느린 쪽에서 첫 1명은 20~21초, 다음 4명은 19~20초 계급이므로 (a) $a=19,b=20$. 빠른 쪽에서 첫 1명은 15~16초이고 3번째 학생은 16~17초 계급이므로 (c) 상대도수는 $5/25=0.2$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q23.png"
  }
];
