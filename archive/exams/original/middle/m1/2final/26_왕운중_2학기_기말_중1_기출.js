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
    solution: "오각형의 내각의 크기의 합은 $(5-2)\\times180^\\circ=540^\\circ$이다.\n그림에 주어진 네 내각의 크기를 더하면\n$90^\\circ+125^\\circ+110^\\circ+105^\\circ=430^\\circ$이다.\n따라서 $x=540^\\circ-430^\\circ=110^\\circ$이다.\n따라서 정답은 ①이다.",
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
    solution: "다각형의 각 꼭짓점에서 한 방향으로 잡은 외각의 크기의 합은 $360^\\circ$이다.\n그림에 주어진 네 외각의 크기의 합은\n$70^\\circ+60^\\circ+80^\\circ+70^\\circ=280^\\circ$이다.\n$x$와 이웃한 외각의 크기는 $360^\\circ-280^\\circ=80^\\circ$이다.\n한 꼭짓점의 내각과 외각의 합은 $180^\\circ$이므로\n$x=180^\\circ-80^\\circ=100^\\circ$이다.\n따라서 정답은 ⑤이다.",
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
    solution: "부채꼴의 반지름의 길이를 $r$ cm라 하자.\n부채꼴의 넓이 공식에 중심각 $30^\\circ$를 대입하면\n$\\pi r^2\\times\\dfrac{30}{360}=\\dfrac43\\pi$이다.\n$\\dfrac1{12}\\pi r^2=\\dfrac43\\pi$이므로\n$r^2=16$, 즉 $r=4$이다.\n부채꼴의 호의 길이는\n$2\\pi\\times4\\times\\dfrac{30}{360}=\\dfrac23\\pi$ cm이다.\n부채꼴이 한 바퀴 구를 때 두 반지름과 한 호가 차례로 직선에 닿는다.\n따라서 한 바퀴 이동 거리는\n$4+4+\\dfrac23\\pi=8+\\dfrac23\\pi$ cm이다.\n두 바퀴 이동 거리는\n$2\\times\\left(8+\\dfrac23\\pi\\right)=16+\\dfrac43\\pi$ cm이다.\n그러므로 $x=16$, $y=\\dfrac43$이고\n$\\dfrac{x}{y}=16\\div\\dfrac43=16\\times\\dfrac34=12$이다.\n따라서 정답은 ②이다.",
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
    solution: "정삼각형의 한 내각은 $60^\\circ$이다.\n정다면체의 한 꼭짓점에 모이는 면은 적어도 $3$개이고, 그 각의 합은 $360^\\circ$보다 작아야 한다.\n$60^\\circ\\times3=180^\\circ$, $60^\\circ\\times4=240^\\circ$, $60^\\circ\\times5=300^\\circ$이므로 $3,4,5$개가 모일 수 있다.\n$60^\\circ\\times6=360^\\circ$이므로 $6$개 이상은 모일 수 없다.\n학생A: 정삼각형으로 이루어진 것은 정사면체, 정팔면체, 정이십면체이므로 정십이면체를 말한 설명은 틀리다.\n학생B: 한 꼭짓점에 모이는 각의 합은 $360^\\circ$보다 작아야 하므로 옳다.\n학생C: 정삼각형의 한 내각이 $60^\\circ$임을 이용하므로 옳다.\n학생D: 한 꼭짓점에 모이는 면의 개수로 판단하므로 옳다.\n학생E: 면은 최대 $5$개까지 모일 수 있으므로 $4$개까지라는 설명은 틀리다.\n따라서 정답은 ①, ⑤이다."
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
    solution: "그림에서 [ㄱ]은 육각뿔대, [ㄴ]은 오각기둥, [ㄷ]은 육각뿔이다.\n[ㄱ]의 꼭짓점은 위아래 육각형에 각각 $6$개씩 있으므로 $6\\times2=12$개이다.\n[ㄴ]의 꼭짓점은 위아래 오각형에 각각 $5$개씩 있으므로 $5\\times2=10$개이다.\n[ㄷ]의 꼭짓점은 밑면에 $6$개, 꼭대기에 $1$개 있으므로 $6+1=7$개이다.\n따라서 꼭짓점의 개수는 $12>10>7$로 [ㄱ], [ㄴ], [ㄷ] 순서로 적어진다.\n① [ㄱ]은 칠각뿔대가 아니라 육각뿔대이므로 틀리다.\n② 세 도형의 면의 개수는 모두 $6$개가 아니므로 틀리다.\n③ [ㄱ]의 모서리는 $6\\times3=18$개, [ㄴ]은 $5\\times3=15$개이므로 틀리다.\n④ [ㄱ]의 밑면은 육각형, [ㄴ]의 밑면은 오각형이므로 틀리다.\n⑤ 꼭짓점의 개수가 순서대로 줄어드므로 옳다.\n따라서 정답은 ⑤이다.",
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
    solution: "한 원에서 중심각의 크기가 같으면 대응하는 호의 길이도 같다.\n$\\angle AOB=\\angle BOC$이므로 두 호 $AB$, $BC$의 길이가 같고, 두 현의 길이도 같다.\n따라서 $\\overline{AB}=\\overline{BC}$이다.\n삼각형에서 한 변의 길이는 다른 두 변의 길이의 합보다 작다.\n$\\overline{AC}<\\overline{AB}+\\overline{BC}$\n$=2\\overline{AB}$이다.\n반면 중심각은 $\\angle AOC=\\angle AOB+\\angle BOC=2\\angle AOB$이다.\n중심각은 $2$배가 되었지만 현의 길이는 $\\overline{AC}\\ne2\\overline{AB}$이다.\n그러므로 빈칸 ⑤에는 $\\overline{AC}$가 들어간다.\n따라서 정답은 ⑤이다.",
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
    solution: "정육각형의 중심과 이웃한 두 꼭짓점을 이으면 한 변의 길이가 $4$인 정삼각형이 생긴다.\n[그림1]에서 색칠한 정삼각형 한 개의 넓이를 $S$라 한다.\n정육각형의 한 중심각은 $360^\\circ\\div6=60^\\circ$이다.\n반지름이 $4$, 중심각이 $60^\\circ$인 부채꼴의 넓이는\n$\\pi\\times4^2\\times\\dfrac{60}{360}=\\dfrac83\\pi$이다.\n[그림2]의 꽃잎 한 개는 이 부채꼴 두 개에서 정삼각형 두 개를 뺀 부분이다.\n따라서 꽃잎 한 개의 넓이는\n$2\\times\\left(\\dfrac83\\pi-S\\right)=\\dfrac{16}3\\pi-2S$이다.\n같은 꽃잎이 $6$개이므로 색칠한 부분의 전체 넓이는\n$6\\times\\left(\\dfrac{16}3\\pi-2S\\right)=32\\pi-12S$이다.\n$a=32$, $b=12$이므로 $a-b=32-12=20$이다.\n따라서 정답은 ③이다.",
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
    solution: "길이가 같은 호는 중심각의 크기도 같으므로 호 $AP$와 호 $QB$의 중심각은 같다.\n③의 조건에서 호 $PQ:QB=5:2$이고 호 $AP=QB$이므로\n세 호 $AP:PQ:QB=2:5:2$이다.\n반원에 대한 중심각의 합은 $180^\\circ$이고 비의 합은 $2+5+2=9$이다.\n따라서 호 $PQ$에 대한 중심각은\n$\\angle POQ=180^\\circ\\times\\dfrac59=100^\\circ$이다.\n$OP=OQ$는 반지름이므로 $\\triangle POQ$는 이등변삼각형이다.\n따라서 두 밑각의 크기는 각각\n$\\angle PQO=\\dfrac{180^\\circ-100^\\circ}{2}=40^\\circ$이다.\n즉 $x=40^\\circ$이므로 ③의 설명이 옳다.\n따라서 정답은 ③이다.",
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
    solution: "회전체를 회전축을 포함하는 평면으로 자르면 주어진 사다리꼴과 같은 모양이 양쪽에 하나씩 나타난다.\n따라서 구하는 단면의 넓이는 사다리꼴 두 개의 넓이의 합이다.\n사다리꼴의 윗변과 아랫변의 길이는 각각 $14$ cm, $10$ cm이고 높이는 $6$ cm이다.\n사다리꼴 한 개의 넓이는\n$\\dfrac{(14+10)\\times6}{2}$\n$=\\dfrac{24\\times6}{2}=72\\,\\mathrm{cm}^2$이다.\n단면 전체의 넓이는 $72\\times2=144\\,\\mathrm{cm}^2$이다.\n따라서 정답은 ③이다.",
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
    solution: "철수: $n$각형의 내부 점 $P$를 모든 꼭짓점과 연결하면 꼭짓점 수만큼 삼각형이 생긴다.\n따라서 (가)는 $n$이다.\n삼각형 $n$개의 내각의 크기의 합은 $180^\\circ\\times n$이다.\n이 합에는 점 $P$를 둘러싼 각도 들어 있고, 그 각의 합은 $360^\\circ$이다.\n따라서 (나)는 $360^\\circ$이다.\n$n$각형의 내각의 크기의 합은\n$180^\\circ\\times n-360^\\circ$\n$=180^\\circ\\times(n-2)$이다.\n그러므로 (다)는 $n-2$이다.\n영희: 한 꼭짓점에서 내각과 외각의 합은 $180^\\circ$이므로 $n$개의 꼭짓점에서는 모두 $180^\\circ\\times n$이다.\n(외각의 크기의 합)$=180^\\circ\\times n-180^\\circ\\times(n-2)$\n$=180^\\circ\\times2=360^\\circ$이다.\n따라서 (라)는 $360^\\circ$이다.\n(가) $n$, (나) $360^\\circ$, (다) $n-2$, (라) $360^\\circ$이므로 정답은 ⑤이다."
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
    solution: "정이십각형의 한 꼭짓점은 나머지 $19$개 꼭짓점 중 자기 자신과 이웃한 두 꼭짓점으로는 대각선을 그을 수 없다.\n따라서 한 꼭짓점에서 그을 수 있는 대각선은 $20-3=17$개이다.\n$A,B,C,D$에서 각각 대각선을 그으면 일단 $17\\times4=68$개로 센다.\n그러나 양 끝점이 모두 $A,B,C,D$ 중에 있는 대각선은 두 번씩 세어진다.\n네 점을 두 개씩 잇는 선분은 $AB,AC,AD,BC,BD,CD$로 $6$개이다.\n그림에서 $A$와 $B$, $C$와 $D$는 각각 이웃하므로 $AB,CD$는 대각선이 아닌 변이다.\n따라서 네 점 사이의 대각선은 $AC,AD,BC,BD$의 $6-2=4$개이다.\n이 $4$개는 앞에서 각각 한 번씩 중복되었으므로\n구하는 대각선의 개수는 $68-4=64$개이다.\n따라서 정답은 ③이다.",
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
    solution: "그림은 구를 중심에서 서로 수직인 세 평면으로 나누어 $8$등분한 뒤 그중 한 부분을 잘라낸 모양이다.\n따라서 남은 부피는 구 전체 부피의 $\\dfrac78$이다.\n구의 반지름을 $r$ cm라 하면\n$\\dfrac78\\times\\dfrac43\\pi r^3=252\\pi$이다.\n$\\dfrac76r^3=252$이므로\n$r^3=252\\times\\dfrac67=216$이다.\n$6^3=216$이므로 $r=6$ cm이다.\n겉넓이는 남아 있는 구의 곡면과 잘려 생긴 평면 세 개를 더한다.\n남은 곡면의 넓이는\n$4\\pi\\times6^2\\times\\dfrac78$\n$=144\\pi\\times\\dfrac78=126\\pi\\,\\mathrm{cm}^2$이다.\n잘린 평면 한 개는 반지름 $6$ cm인 원의 $\\dfrac14$이므로 그 넓이는\n$\\pi\\times6^2\\times\\dfrac14=9\\pi\\,\\mathrm{cm}^2$이다.\n평면 세 개의 넓이는 $9\\pi\\times3=27\\pi\\,\\mathrm{cm}^2$이다.\n따라서 겉넓이는 $126\\pi+27\\pi=153\\pi\\,\\mathrm{cm}^2$이다.\n따라서 정답은 ②이다.",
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
    solution: "그림을 직선 $l$을 축으로 회전시키면 위쪽의 원뿔, 가운데의 원기둥, 아래쪽의 반구가 이어진다.\n세 입체의 반지름은 모두 $3$ cm이다.\n원뿔의 높이는 $3$ cm이므로 부피는\n$\\dfrac13\\pi\\times3^2\\times3$\n$=\\dfrac13\\times9\\times3\\pi=9\\pi\\,\\mathrm{cm}^3$이다.\n원기둥의 높이는 $6$ cm이므로 부피는\n$\\pi\\times3^2\\times6=54\\pi\\,\\mathrm{cm}^3$이다.\n반구의 부피는 같은 반지름의 구의 부피의 절반이므로\n$\\dfrac12\\times\\dfrac43\\pi\\times3^3$\n$=\\dfrac23\\times27\\pi=18\\pi\\,\\mathrm{cm}^3$이다.\n전체 부피는 $9\\pi+54\\pi+18\\pi=81\\pi\\,\\mathrm{cm}^3$이다.\n따라서 정답은 ①이다.",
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
    solution: "물이 찬 부분은 사각뿔대이지만, 색이 변하는 부분은 물에 닿은 종이의 안쪽 면이다.\n따라서 아래쪽 정사각형 밑면과 네 개의 사다리꼴 옆면을 더한다.\n밑면의 한 변이 $5$ cm이므로 밑면의 넓이는\n$5\\times5=25\\,\\mathrm{cm}^2$이다.\n사다리꼴 옆면의 평행한 두 변의 길이는 $5$ cm, $3$ cm이고 높이는 $4$ cm이다.\n옆면 한 개의 넓이는\n$\\dfrac{(5+3)\\times4}{2}$\n$=\\dfrac{8\\times4}{2}=16\\,\\mathrm{cm}^2$이다.\n네 옆면의 넓이는 $16\\times4=64\\,\\mathrm{cm}^2$이다.\n물의 윗면은 종이로 된 면이 아니므로 더하지 않는다.\n따라서 색이 변한 종이의 넓이는 $25+64=89\\,\\mathrm{cm}^2$이다.\n따라서 정답은 ①이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q14.png"
  },
  {
    id: 15,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음과 같은 도수분포표에서 오래 매달리기 기록이 0초 이상 10초 미만인 계급의 상대도수를 구하면?\n\n오래 매달리기 기록\n\n| 기록(초) | 학생 수(명) |\n| :---: | :---: |\n| $0$ 이상 $10$ 미만 | $8$ |\n| $\\vdots$ | $\\vdots$ |\n| $40$ 이상 $50$ 미만 | $2$ |\n| 합계 | $40$ |",
    choices: ["$0.2$", "$0.3$", "$0.4$", "$0.5$", "$0.6$"],
    answer: "①",
    solution: "상대도수는 한 계급의 도수를 전체 도수로 나누어 구한다.\n$0$초 이상 $10$초 미만인 계급의 도수는 $8$명이다.\n도수의 총합은 $40$명이므로 이 계급의 상대도수는\n$\\dfrac8{40}=\\dfrac15=0.2$이다.\n따라서 정답은 ①이다."
  },
  {
    id: 16,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 표는 철수네 중학교 1학년 1반과 2반 학생들의 하루 수면 시간을 조사하여 나타낸 도수와 상대도수의 분포표이다. $(B)-(A)+(C)$로 올바른 것은?\n\n하루 수면 시간\n<table><thead><tr><th rowspan='2'>수면 시간(시간)</th><th colspan='2'>학생 수(명)</th><th colspan='2'>상대도수</th></tr><tr><th>1반</th><th>2반</th><th>1반</th><th>2반</th></tr></thead><tbody><tr><td>$4$ 이상 $5$ 미만</td><td>$1$</td><td>$2$</td><td>$0.05$</td><td>$0.08$</td></tr><tr><td>$5$ 이상 $6$ 미만</td><td>$3$</td><td>$7$</td><td>$0.15$</td><td>$0.28$</td></tr><tr><td>$6$ 이상 $7$ 미만</td><td>$5$</td><td>$8$</td><td>$(A)$</td><td>$0.32$</td></tr><tr><td>$7$ 이상 $8$ 미만</td><td>$7$</td><td>$(C)$</td><td>$0.35$</td><td>$0.2$</td></tr><tr><td>$8$ 이상 $9$ 미만</td><td>$4$</td><td>$3$</td><td>$0.2$</td><td>$0.12$</td></tr><tr><td>합계</td><td>$20$</td><td>$25$</td><td>$(B)$</td><td></td></tr></tbody></table>",
    choices: ["$4.25$", "$4.75$", "$5.55$", "$5.75$", "$6.25$"],
    answer: "④",
    solution: "상대도수는 해당 계급의 도수를 그 반의 전체 학생 수로 나누어 구한다.\n1반의 전체 학생 수는 $20$명이고 $6$시간 이상 $7$시간 미만인 학생은 $5$명이다.\n따라서 $(A)=\\dfrac5{20}=0.25$이다.\n한 집단의 모든 계급에 대한 상대도수의 합은 $1$이므로 $(B)=1$이다.\n2반은 전체 $25$명이고 $7$시간 이상 $8$시간 미만의 상대도수가 $0.2$이다.\n따라서 $(C)=25\\times0.2=5$명이다.\n그러므로 $(B)-(A)+(C)$\n$=1-0.25+5$\n$=0.75+5=5.75$이다.\n따라서 정답은 ④이다."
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
    solution: "상대도수는 각 계급의 도수를 전체 도수로 나눈 값이다.\n① 한 계급의 도수는 $0$ 이상 전체 도수 이하이므로 상대도수는 $0$ 이상 $1$ 이하이다. 옳다.\n② 한 계급의 도수를 도수의 총합으로 나누는 것이 상대도수의 정의이므로 옳다.\n③ 예를 들어 $10$명 중 $2$명과 $20$명 중 $4$명의 상대도수는 모두 $0.2$이다. 옳다.\n④ 모든 계급의 상대도수를 더하면 분자는 도수의 총합, 분모도 도수의 총합이므로 $1$이다. 전체 학생 수가 많아져도 상대도수의 합은 커지지 않는다. 틀리다.\n⑤ 도수의 총합은 실제 학생 수이므로 $1$이 아닐 수 있다. 옳다.\n따라서 정답은 ④이다."
  },
  {
    id: 18,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_ORGANIZATION",
    subUnit: "도수분포표와 히스토그램", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음 그림은 연주네 학교 학생 35명의 앉은키를 조사하여 나타낸 히스토그램인데 그 일부가 찢어진 것이다. 앉은키가 70cm 이상 75cm 미만인 학생이 전체의 $\\frac27$일 때, 앉은키가 75cm 이상 80cm 미만인 학생 수를 구한 것은?",
    choices: ["8명", "9명", "10명", "11명", "12명"],
    answer: "④",
    solution: "전체 학생 수는 $35$명이다.\n$70$ cm 이상 $75$ cm 미만인 학생은 전체의 $\\dfrac27$이므로 그 수는\n$35\\times\\dfrac27=10$명이다.\n히스토그램의 남아 있는 막대에서 $60$~$65$ cm 계급은 $3$명, $65$~$70$ cm 계급은 $4$명이다.\n또 $80$~$85$ cm 계급은 $5$명, $85$~$90$ cm 계급은 $2$명이다.\n따라서 이 네 계급의 도수의 합은\n$3+4+5+2=14$명이다.\n구하는 $75$ cm 이상 $80$ cm 미만인 학생 수는 전체에서 다른 계급의 학생 수를 빼면 된다.\n$35-(14+10)=35-24=11$명이다.\n따라서 정답은 ④이다.",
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
    solution: "먼저 과수원 $B$에서 수확한 수박의 전체 개수를 구한다.\n그래프에서 $B$의 $11$브릭스 이상 $12$브릭스 미만인 수박의 상대도수는 $0.28$이다.\n이 계급의 수박이 $56$개이므로 $B$의 전체 수확량은\n$56\\div0.28=200$개이다.\n과수원 $A$는 과수원 $B$의 $1.5$배를 수확했으므로\n$A$의 전체 수확량은 $200\\times1.5=300$개이다.\n그래프에서 $9$브릭스 이상 $10$브릭스 미만인 계급의 상대도수는 $A$가 $0.24$, $B$가 $0.12$이다.\n따라서 해당 계급의 수박은 과수원 $A$에서\n$300\\times0.24=72$개이다.\n과수원 $B$에서는\n$200\\times0.12=24$개이다.\n두 과수원의 개수의 차는 $72-24=48$개이다.\n따라서 정답은 ③이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q19.png"
  },
  {
    id: 20,
    category: "통계", standardCourse: "중1 수학", standardUnitKey: "M1-08",
    standardUnit: "자료의 정리와 해석", subUnitKey: "M1-08-DATA_INTERPRETATION",
    subUnit: "자료의 해석", curriculum: "2022", courseKey: "M1-2",
    questionType: "객관식", layoutTag: "grid", wide: false, tags: [],
    content: "다음은 어느 반 학생 20명의 수학 수행평가 점수를 조사하여 나타낸 상대도수의 분포표이다. 이 상대도수의 분포표가 아래 〈조건〉을 모두 만족시킬 때, $a+b$의 값을 구한 것은? (5점)\n\n| 수학 수행평가 점수(점) | 상대도수 |\n| :---: | :---: |\n| $10$ 이상 $20$ 미만 | $a$ |\n| $20$ 이상 $30$ 미만 | $0.2$ |\n| $30$ 이상 $40$ 미만 | $b$ |\n| $40$ 이상 $50$ 미만 | $c$ |\n| 합계 | $1$ |\n\n〈조건〉\n(가) 학생 20명의 수학 수행평가 점수는 모두 자연수이다.\n(나) $a<0.2<b<c<1$\n(다) 이 자료의 중앙값은 38.5점이다.\n(라) 이 자료의 최빈값은 39점으로 유일하고, 39점을 받은 학생 수는 3명 이상이다.",
    choices: ["$0.4$", "$0.45$", "$0.5$", "$0.55$", "$0.6$"],
    answer: "②",
    solution: "전체 학생 수가 $20$명이므로 상대도수에 $20$을 곱하면 각 계급의 도수가 된다.\n네 계급의 도수를 순서대로 $u,4,v,w$명이라 하자.\n둘째 계급의 도수는 $20\\times0.2=4$명이다.\n조건 (나)에서 $a<0.2<b<c$이므로 도수도 $u<4<v<w$이다.\n도수는 $0$ 이상의 정수이므로 $u$는 $0,1,2,3$ 중 하나이고 $v$는 $5$ 이상이다.\n전체가 $20$명이므로 $u+4+v+w=20$, 즉 $u+v+w=16$이다.\n점수를 작은 순서대로 나열했을 때 중앙값은 $10$번째와 $11$번째 점수의 평균이다.\n중앙값이 $38.5$점이므로 $10$번째 점수는 $39$점보다 작다.\n만약 $11$번째 점수가 $40$점 이상이면 $39$점인 학생 $3$명 이상이 모두 $10$번째 이전에 있어 $10$번째도 $39$점 이상이 되므로 모순이다.\n따라서 $11$번째 점수는 $39$점, $10$번째 점수는 $38$점이다.\n$39$점을 받은 학생이 적어도 $3$명이므로 $11,12,13$번째 학생이 모두 $39$점을 받는다.\n$39$점은 $30$점 이상 $40$점 미만의 세 번째 계급에 속하므로 세 번째 계급까지의 누적 도수는 적어도 $13$명이다.\n즉 $u+4+v\\ge13$이다.\n이제 $u$의 값에 따라 가능한 $v,w$를 나누어 보자.\n$u=0$이면 $v<w$, $v+w=16$에서 $v=5,6,7$이고, $u+4+v$는 최대 $11$이다.\n$u=1$이면 $v<w$, $v+w=15$에서 $v=5,6,7$이고, $u+4+v$는 최대 $12$이다.\n$u=2$이면 $v<w$, $v+w=14$에서 $v=5,6$이고, $u+4+v$는 최대 $12$이다.\n$u=3$이면 $v<w$, $v+w=13$에서 $v=5,6$이다.\n이때 $u+4+v\\ge13$을 만족하려면 $3+4+v\\ge13$이므로 $v=6$이다.\n따라서 $w=16-3-6=7$이고 네 계급의 도수는 차례로 $3,4,6,7$명이다.\n$a=\\dfrac3{20}=0.15$, $b=\\dfrac6{20}=0.30$이므로\n$a+b=0.15+0.30=0.45$이다.\n따라서 정답은 ②이다."
  },
  {
    id: 21,
    category: "다각형", standardCourse: "중1 수학", standardUnitKey: "M1-06",
    standardUnit: "평면도형의 성질", subUnitKey: "M1-06-POLYGON_CIRCLE",
    subUnit: "다각형과 원", curriculum: "2022", courseKey: "M1-2",
    questionType: "서술형", layoutTag: "grid", wide: false, tags: [],
    content: "서답형 1. 다음 그림에서 $\\angle BAC=75^\\circ$일 때, $\\angle ADC$의 크기를 구하시오. (단, 점 $D$는 선분 $BC$ 위의 점이다.) (6점)",
    choices: [], answer: "$70^\\circ$",
    solution: "그림에서 $AD=BD$이므로 $\\triangle ABD$는 이등변삼각형이다.\n$\\angle BAD=\\angle ABD=x$라고 하자.\n삼각형 $ABD$의 내각의 합에서\n$\\angle ADB=180^\\circ-x-x=180^\\circ-2x$이다.\n$B,D,C$가 한 직선 위에 있으므로\n$\\angle ADC=180^\\circ-\\angle ADB$\n$=180^\\circ-(180^\\circ-2x)=2x$이다.\n또 $AD=AC$이므로 $\\triangle ADC$도 이등변삼각형이다.\n따라서 $\\angle ACD=\\angle ADC=2x$이다.\n삼각형 $ADC$의 내각의 합에서\n$\\angle DAC=180^\\circ-2x-2x=180^\\circ-4x$이다.\n$\\angle BAC=\\angle BAD+\\angle DAC=75^\\circ$이므로\n$x+(180^\\circ-4x)=75^\\circ$이다.\n$180^\\circ-3x=75^\\circ$\n$3x=105^\\circ$\n$x=35^\\circ$이다.\n따라서 구하는 $\\angle ADC=2x=2\\times35^\\circ=70^\\circ$이다.",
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
    solution: "큐드럼에 담을 수 있는 물의 부피는 바깥 원기둥의 부피에서 가운데 빈 원기둥의 부피를 뺀 값이다.\n그림에서 바깥 원기둥의 반지름은 $15$ cm, 가운데 빈 원기둥의 반지름은 $5$ cm이다.\n두 원기둥의 높이는 모두 $30$ cm이다.\n바깥 원기둥의 부피는\n$\\pi\\times15^2\\times30$\n$=\\pi\\times225\\times30=6750\\pi\\,\\mathrm{cm}^3$이다.\n가운데 빈 원기둥의 부피는\n$\\pi\\times5^2\\times30$\n$=\\pi\\times25\\times30=750\\pi\\,\\mathrm{cm}^3$이다.\n따라서 물이 들어갈 공간의 부피는\n$6750\\pi-750\\pi=6000\\pi\\,\\mathrm{cm}^3$이다.\n$1$분에 $150\\pi\\,\\mathrm{cm}^3$씩 채우므로 걸리는 시간은\n$6000\\pi\\div150\\pi=40$분이다.\n따라서 구하는 시간은 $40$분이다.",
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
    solution: "도수분포다각형에서 점의 가로좌표는 각 계급의 가운데 값이고, 세로좌표는 그 계급의 도수이다.\n그래프를 읽으면 $15$초 이상 $16$초 미만부터 $20$초 이상 $21$초 미만까지의 도수는 차례로 $1,5,8,6,4,1$명이다.\n(a) 기록이 느릴수록 시간이 길다.\n가장 느린 $20$초 이상 $21$초 미만인 학생이 $1$명이다.\n그다음으로 느린 $19$초 이상 $20$초 미만인 학생이 $4$명이므로 느린 순서로 $2$번째부터 $5$번째까지 이 계급에 속한다.\n따라서 (a)는 $a=19$, $b=20$이다.\n(b) 학생 전체의 수는 각 계급의 도수를 모두 더하면 된다.\n$1+5+8+6+4+1=25$명이므로 (b)는 $25$명이다.\n(c) 기록이 빠를수록 시간이 짧다.\n가장 빠른 $15$초 이상 $16$초 미만인 학생은 $1$명이다.\n그다음 $16$초 이상 $17$초 미만인 학생이 $5$명이므로 빠른 순서로 $2$번째부터 $6$번째까지 이 계급에 속한다.\n따라서 $3$번째로 빠른 학생은 $16$초 이상 $17$초 미만인 계급에 속한다.\n이 계급의 상대도수는\n$\\dfrac5{25}=\\dfrac15=0.2$이다.\n따라서 구하는 값은 (a) $a=19$, $b=20$이고, (b) $25$명, (c) $0.2$이다.",
    image: "assets/images/26_왕운중_2학기_기말_중1_기출/q23.png"
  }
];
