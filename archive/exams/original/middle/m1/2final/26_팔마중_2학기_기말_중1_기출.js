// 2026 팔마중학교 1학년 2학기 2차 정기시험 · 2026-12-01
// Stage 2: printed stems, options, formulas, five AP tables, and fourteen source figure PNGs.
// DRAFT ONLY: answers, small-board solutions, complete metadata, and SVG plans follow.
// Pencil calculations and circled answers on the source scans are not transcribed.
window.examTitle = "26_팔마중_2학기_기말_중1_기출";

window.questionBank = [
  {
    id: 1,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "다음 조건을 모두 만족시키는 입체도형은? (3점)\n\n(가) 팔면체이다.\n(나) 밑면이 2개이고 합동이다.\n(다) 옆면이 모두 직사각형이다.",
    choices: ["사각뿔", "육각기둥", "육각뿔대", "칠각뿔", "칠각뿔대"],
    answer: "②",
    solution: "밑면이 서로 합동이고 옆면이 모두 직사각형인 입체도형은 각기둥이다.\n$n$각기둥은 밑면 $2$개와 옆면 $n$개로 이루어지므로 면의 수는 $n+2$개이다.\n팔면체이므로 $n+2=8$이다.\n따라서 $n=8-2=6$이다.\n조건에 맞는 입체도형은 육각기둥이므로 정답은 ②이다."
  },
  {
    id: 2,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q2.png",
    content: "다음 그림의 반원 $O$에서 $\\overline{AC}\\parallel\\overline{OD}$이고 $\\angle BOD=30^\\circ$, $\\overset{\\frown}{BD}=6\\,\\mathrm{cm}$일 때, $\\overset{\\frown}{AC}$의 길이를 구하면? (4점)",
    choices: ["$12\\,\\mathrm{cm}$", "$15\\,\\mathrm{cm}$", "$18\\,\\mathrm{cm}$", "$20\\,\\mathrm{cm}$", "$24\\,\\mathrm{cm}$"],
    answer: "⑤",
    solution: "$\\overline{AC}\\parallel\\overline{OD}$이므로 $\\angle CAO=\\angle BOD=30^\\circ$이다.\n$AO=CO$는 반원의 반지름이므로 $\\triangle AOC$는 이등변삼각형이다.\n따라서 $\\angle ACO=\\angle CAO=30^\\circ$이다.\n$\\angle AOC=180^\\circ-30^\\circ-30^\\circ=120^\\circ$이다.\n같은 원에서 호의 길이는 중심각의 크기에 비례한다.\n호 $BD$의 중심각은 $30^\\circ$이고 호 $AC$의 중심각은 $120^\\circ$이므로\n$\\overset{\\frown}{AC}=6\\times\\dfrac{120}{30}=24\\,\\mathrm{cm}$이다.\n따라서 정답은 ⑤이다."
  },
  {
    id: 3,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q3.png",
    content: "다음 그림과 같이 한 변의 길이가 $3\\,\\mathrm{cm}$인 정육각형에서 어두운 부분의 넓이를 구하면? (4점)",
    choices: ["$\\dfrac32\\pi\\,\\mathrm{cm}^2$", "$2\\pi\\,\\mathrm{cm}^2$", "$\\dfrac52\\pi\\,\\mathrm{cm}^2$", "$3\\pi\\,\\mathrm{cm}^2$", "$4\\pi\\,\\mathrm{cm}^2$"],
    answer: "④",
    solution: "정육각형의 한 내각의 크기는\n$\\dfrac{(6-2)\\times180^\\circ}{6}=120^\\circ$이다.\n색칠한 부분은 정육각형의 한 꼭짓점을 중심으로 하는 부채꼴이다.\n그 부채꼴의 반지름은 정육각형의 한 변인 $3\\,\\mathrm{cm}$이고, 중심각은 $120^\\circ$이다.\n따라서 넓이는\n$\\pi\\times3^2\\times\\dfrac{120}{360}=3\\pi\\,\\mathrm{cm}^2$이다.\n따라서 정답은 ④이다."
  },
  {
    id: 4,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "다음 보기에서 정다면체에 대한 설명으로 옳은 것을 모두 찾은 것은? (4점)\n\n[보기]\nㄱ. 정다면체는 모든 면이 합동인 정다각형이다.\nㄴ. 정십이면체의 각 면은 정삼각형이다.\nㄷ. 모든 면이 정육각형인 정다면체는 존재하지 않는다.\nㄹ. 정오각형으로 이루어진 정다면체는 한 꼭짓점에 모인 면이 4개이다.",
    choices: ["ㄱ, ㄴ", "ㄴ, ㄷ", "ㄱ, ㄷ", "ㄱ, ㄹ", "ㄱ, ㄴ, ㄹ"],
    answer: "③",
    solution: "ㄱ. 정다면체는 모든 면이 서로 합동인 정다각형이므로 옳다.\nㄴ. 정십이면체의 각 면은 정삼각형이 아니라 정오각형이므로 옳지 않다.\nㄷ. 정육각형의 한 내각은 $120^\\circ$이다. 한 꼭짓점에 정육각형 세 개가 모이면 각의 합이 $360^\\circ$가 되어 입체도형의 꼭짓점을 만들 수 없으므로 옳다.\nㄹ. 정오각형으로 이루어진 정다면체는 정십이면체이며, 한 꼭짓점에는 정오각형 세 개가 모이므로 옳지 않다.\n따라서 옳은 설명은 ㄱ, ㄷ이므로 정답은 ③이다."
  },
  {
    id: 5,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "다음 중에서 회전체와 회전축을 포함하는 평면으로 자른 단면을 잘못 짝지은 것은? (4점)",
    choices: ["원기둥-직사각형", "구-원", "반구-반원", "원뿔-직각삼각형", "원뿔대-사다리꼴"],
    answer: "④",
    solution: "회전축을 포함하는 평면으로 자르면 회전체의 축을 지나는 단면이 나타난다.\n① 원기둥의 단면은 직사각형이므로 옳다.\n② 구의 단면은 원이므로 옳다.\n③ 반구의 단면은 반원이므로 옳다.\n④ 원뿔의 단면은 두 모선의 길이가 같은 이등변삼각형이다. 직각삼각형이라고 정해지지 않으므로 잘못 짝지었다.\n⑤ 원뿔대의 단면은 사다리꼴이므로 옳다.\n따라서 정답은 ④이다."
  },
  {
    id: 6,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q6.png",
    content: "다음 그림과 같은 직사각형을 직선 $l$을 회전축으로 하여 1회전 시켜 회전체를 만들었다.\n이 회전체의 겉넓이를 구하면? (4점)",
    choices: ["$54\\pi\\,\\mathrm{cm}^2$", "$80\\pi\\,\\mathrm{cm}^2$", "$(32\\pi+48)\\,\\mathrm{cm}^2$", "$96\\pi\\,\\mathrm{cm}^2$", "$(54\\pi+48)\\,\\mathrm{cm}^2$"],
    answer: "②",
    solution: "직사각형을 오른쪽 변인 직선 $l$을 축으로 회전시키면 원기둥이 된다.\n회전축에서 왼쪽 변까지의 거리가 $4\\,\\mathrm{cm}$이므로 밑면의 반지름은 $4\\,\\mathrm{cm}$이다.\n직사각형의 세로 길이가 $6\\,\\mathrm{cm}$이므로 원기둥의 높이는 $6\\,\\mathrm{cm}$이다.\n옆넓이는 $2\\pi\\times4\\times6=48\\pi\\,\\mathrm{cm}^2$이다.\n두 밑면의 넓이의 합은 $2\\times\\pi\\times4^2=32\\pi\\,\\mathrm{cm}^2$이다.\n따라서 겉넓이는 $48\\pi+32\\pi=80\\pi\\,\\mathrm{cm}^2$이므로 정답은 ②이다."
  },
  {
    id: 7,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q7.png",
    content: "다음 그림에서 색칠한 부분의 넓이를 구하면? (4점)",
    choices: ["$(16-4\\pi)\\,\\mathrm{cm}^2$", "$(16+4\\pi)\\,\\mathrm{cm}^2$", "$(32-8\\pi)\\,\\mathrm{cm}^2$", "$(32+4\\pi)\\,\\mathrm{cm}^2$", "$(32+8\\pi)\\,\\mathrm{cm}^2$"],
    answer: "③",
    solution: "정사각형 $ABCD$의 한 변은 $4\\,\\mathrm{cm}$이므로 넓이는 $4\\times4=16\\,\\mathrm{cm}^2$이다.\n흰색 렌즈 모양은 중심이 $A$, $C$인 두 개의 $90^\\circ$ 부채꼴에서 각각 직각삼각형을 뺀 부분을 합친 것이다.\n반지름 $4\\,\\mathrm{cm}$인 $90^\\circ$ 부채꼴 하나의 넓이는\n$\\pi\\times4^2\\times\\dfrac{90}{360}=4\\pi\\,\\mathrm{cm}^2$이다.\n직각삼각형 하나의 넓이는 $\\dfrac{4\\times4}{2}=8\\,\\mathrm{cm}^2$이다.\n따라서 흰색 부분의 넓이는 $2(4\\pi-8)=8\\pi-16\\,\\mathrm{cm}^2$이다.\n색칠한 부분의 넓이는 정사각형에서 흰색 부분을 뺀\n$16-(8\\pi-16)=32-8\\pi\\,\\mathrm{cm}^2$이다.\n따라서 정답은 ③이다."
  },
  {
    id: 8,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q8.png",
    content: "다음 그림과 같은 직육면체를 세 꼭짓점 $B$, $G$, $D$를 지나는 평면으로 잘랐을 때 생기는 삼각뿔 $G-BCD$의 부피는? (4점)",
    choices: ["$32\\,\\mathrm{cm}^3$", "$36\\,\\mathrm{cm}^3$", "$48\\,\\mathrm{cm}^3$", "$64\\,\\mathrm{cm}^3$", "$96\\,\\mathrm{cm}^3$"],
    answer: "①",
    solution: "직육면체의 윗면은 가로 $8\\,\\mathrm{cm}$, 세로 $4\\,\\mathrm{cm}$인 직사각형이다.\n윗면의 삼각형 $BCD$는 이 직사각형의 절반이므로 넓이는\n$\\dfrac{8\\times4}{2}=16\\,\\mathrm{cm}^2$이다.\n꼭짓점 $G$에서 윗면 $BCD$까지의 수직 거리는 직육면체의 높이인 $6\\,\\mathrm{cm}$이다.\n삼각뿔의 부피는 $\\dfrac13\\times\\text{밑넓이}\\times\\text{높이}$이므로\n$\\dfrac13\\times16\\times6=32\\,\\mathrm{cm}^3$이다.\n따라서 정답은 ①이다."
  },
  {
    id: 9,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q9.png",
    content: "다음 그림과 같이 밑면은 한 변의 길이가 $12\\,\\mathrm{cm}$인 정사각형이고, 옆면은 높이가 $14\\,\\mathrm{cm}$인 이등변삼각형인 정사각뿔이 있다. 이 정사각뿔의 겉넓이는? (4점)",
    choices: ["$312\\,\\mathrm{cm}^2$", "$396\\,\\mathrm{cm}^2$", "$456\\,\\mathrm{cm}^2$", "$460\\,\\mathrm{cm}^2$", "$480\\,\\mathrm{cm}^2$"],
    answer: "⑤",
    solution: "정사각뿔의 밑면은 한 변이 $12\\,\\mathrm{cm}$인 정사각형이다.\n밑넓이는 $12\\times12=144\\,\\mathrm{cm}^2$이다.\n옆면 한 개는 밑변이 $12\\,\\mathrm{cm}$, 높이가 $14\\,\\mathrm{cm}$인 삼각형이다.\n옆면 한 개의 넓이는 $\\dfrac{12\\times14}{2}=84\\,\\mathrm{cm}^2$이다.\n옆면은 모두 네 개이므로 옆넓이는 $84\\times4=336\\,\\mathrm{cm}^2$이다.\n따라서 겉넓이는 $144+336=480\\,\\mathrm{cm}^2$이므로 정답은 ⑤이다."
  },
  {
    id: 10,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q10.png",
    content: "다음 그림은 반지름의 길이가 $6\\,\\mathrm{cm}$인 구의 $\\dfrac14$을 잘라 낸 것이다. 이 입체도형의 겉넓이를 구하면? (4점)",
    choices: ["$108\\pi\\,\\mathrm{cm}^2$", "$120\\pi\\,\\mathrm{cm}^2$", "$144\\pi\\,\\mathrm{cm}^2$", "$196\\pi\\,\\mathrm{cm}^2$", "$288\\pi\\,\\mathrm{cm}^2$"],
    answer: "③",
    solution: "반지름이 $6\\,\\mathrm{cm}$인 구에서 $\\dfrac14$을 잘랐으므로 구의 곡면은 $\\dfrac34$이 남는다.\n남은 구의 곡면 넓이는\n$4\\pi\\times6^2\\times\\dfrac34=108\\pi\\,\\mathrm{cm}^2$이다.\n잘라 낸 자리에는 반지름이 $6\\,\\mathrm{cm}$인 반원 모양의 평평한 면이 두 개 생긴다.\n반원 한 개의 넓이는 $\\dfrac12\\pi\\times6^2=18\\pi\\,\\mathrm{cm}^2$이다.\n따라서 전체 겉넓이는\n$108\\pi+18\\pi\\times2=144\\pi\\,\\mathrm{cm}^2$이므로 정답은 ③이다."
  },
  {
    id: 11,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q11.png",
    content: "다음 그림과 같이 원기둥 안에 지름의 길이가 $4\\,\\mathrm{cm}$인 공 3개가 꼭 맞게 들어 있다. 이때 원기둥에서 공 3개를 제외한 빈 공간의 부피는? (4점)",
    choices: ["$16\\pi\\,\\mathrm{cm}^3$", "$18\\pi\\,\\mathrm{cm}^3$", "$20\\pi\\,\\mathrm{cm}^3$", "$21\\pi\\,\\mathrm{cm}^3$", "$24\\pi\\,\\mathrm{cm}^3$"],
    answer: "①",
    solution: "공의 지름이 $4\\,\\mathrm{cm}$이므로 반지름은 $2\\,\\mathrm{cm}$이다.\n공이 원기둥에 꼭 맞으므로 원기둥의 밑면 반지름도 $2\\,\\mathrm{cm}$이다.\n공 세 개가 세로로 쌓였으므로 원기둥의 높이는 $4\\times3=12\\,\\mathrm{cm}$이다.\n원기둥의 부피는 $\\pi\\times2^2\\times12=48\\pi\\,\\mathrm{cm}^3$이다.\n공 한 개의 부피는 $\\dfrac43\\pi\\times2^3=\\dfrac{32}{3}\\pi\\,\\mathrm{cm}^3$이다.\n공 세 개의 부피는 $\\dfrac{32}{3}\\pi\\times3=32\\pi\\,\\mathrm{cm}^3$이다.\n따라서 빈 공간의 부피는 $48\\pi-32\\pi=16\\pi\\,\\mathrm{cm}^3$이므로 정답은 ①이다."
  },
  {
    id: 12,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q12.png",
    content: "다음 그림과 같이 반지름의 길이가 $4\\,\\mathrm{cm}$인 원이 한 변의 길이가 $20\\,\\mathrm{cm}$인 정삼각형의 둘레를 따라 한 바퀴 돌았을 때, 원의 중심이 움직인 거리를 구하면? (5점)",
    choices: ["$(8\\pi+60)\\,\\mathrm{cm}$", "$(\\dfrac{16}3\\pi+60)\\,\\mathrm{cm}$", "$(16\\pi+60)\\,\\mathrm{cm}$", "$(\\dfrac{32}3\\pi+80)\\,\\mathrm{cm}$", "$(8\\pi+80)\\,\\mathrm{cm}$"],
    answer: "①",
    solution: "원의 중심은 삼각형의 각 변을 따라 움직이는 동안 그 변과 평행하게 이동한다.\n정삼각형의 세 변의 길이는 모두 $20\\,\\mathrm{cm}$이므로 직선으로 움직이는 거리의 합은 $20\\times3=60\\,\\mathrm{cm}$이다.\n각 꼭짓점에서는 중심이 꼭짓점을 중심으로 반지름 $4\\,\\mathrm{cm}$인 원호를 그리며 움직인다.\n정삼각형의 한 내각은 $60^\\circ$이므로 각 꼭짓점에서 돌아가는 각은 $180^\\circ-60^\\circ=120^\\circ$이다.\n세 꼭짓점에서 돌아가는 각의 합은 $120^\\circ\\times3=360^\\circ$이다.\n따라서 원호 길이의 합은 $2\\pi\\times4\\times\\dfrac{360}{360}=8\\pi\\,\\mathrm{cm}$이다.\n원의 중심이 움직인 전체 거리는 $(60+8\\pi)\\,\\mathrm{cm}$이므로 정답은 ①이다."
  },
  {
    id: 13,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "다음 자료의 최빈값이 $80$일 때, 중앙값은? (3점)\n\n$71,\\ x,\\ 78,\\ 75,\\ 80$",
    choices: ["$71$", "$75$", "$78$", "$79$", "$80$"],
    answer: "③",
    solution: "자료 $71,\\ x,\\ 78,\\ 75,\\ 80$에서 $x$를 제외한 네 수는 모두 서로 다르다.\n$80$이 최빈값이 되려면 $80$이 가장 자주 나타나야 하므로 $x=80$이다.\n자료를 작은 수부터 나열하면 $71,\\ 75,\\ 78,\\ 80,\\ 80$이다.\n자료가 $5$개이므로 중앙값은 가운데인 세 번째 값 $78$이다.\n따라서 정답은 ③이다."
  },
  {
    id: 14,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "다음 표는 A, B 두 학생의 6회에 걸친 수학 점수를 조사하여 나타낸 것이다.\n\n| 학생 | 1회 | 2회 | 3회 | 4회 | 5회 | 6회 |\n| --- | --- | --- | --- | --- | --- | --- |\n| A(점) | 8 | 8 | 9 | 7 | 10 | 8 |\n| B(점) | 6 | 9 | 8 | 10 | 8 | 7 |\n\n보기 중 옳은 것을 모두 고른 것은? (4점)\n\n[보기]\nㄱ. A의 점수의 평균과 최빈값은 같다.\nㄴ. B의 점수의 평균, 중앙값, 최빈값은 모두 같다.\nㄷ. A의 수학 성적이 B의 수학 성적보다 우수하다.\nㄹ. A의 점수의 중앙값이 B의 점수의 중앙값보다 더 작다.",
    choices: ["ㄱ, ㄷ", "ㄴ, ㄷ", "ㄴ, ㄹ", "ㄱ, ㄴ, ㄷ", "ㄴ, ㄷ, ㄹ"],
    answer: "②",
    solution: "A의 점수 합은 $8+8+9+7+10+8=50$점이므로 평균은 $\\dfrac{50}{6}=\\dfrac{25}{3}$점이다.\nA의 최빈값은 $8$점이고, 작은 순서로 나열하면 $7,8,8,8,9,10$이므로 중앙값도 $8$점이다.\nB의 점수 합은 $6+9+8+10+8+7=48$점이므로 평균은 $\\dfrac{48}{6}=8$점이다.\nB의 점수를 나열하면 $6,7,8,8,9,10$이므로 중앙값과 최빈값도 모두 $8$점이다.\nㄱ. A의 평균 $\\dfrac{25}{3}$점과 최빈값 $8$점은 같지 않으므로 옳지 않다.\nㄴ. B의 평균·중앙값·최빈값은 모두 $8$점이므로 옳다.\nㄷ. A의 평균 $\\dfrac{25}{3}$점이 B의 평균 $8$점보다 크므로 옳다.\nㄹ. A와 B의 중앙값은 모두 $8$점이므로 옳지 않다.\n따라서 옳은 설명은 ㄴ, ㄷ이므로 정답은 ②이다."
  },
  {
    id: 15,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "다음은 A반 학생들이 1분 동안 실시한 팔굽혀펴기 횟수를 조사하여 나타낸 줄기와 잎 그림이다. 이 줄기와 잎 그림에 대한 설명으로 옳지 않은 것은? (4점)\n\n팔굽혀펴기 횟수 (0|5는 5회)\n\n| 줄기 | 잎 |\n| --- | --- |\n| 0 | 5 8 9 |\n| 1 | 0 1 2 3 5 7 |\n| 2 | 2 3 5 7 8 |\n| 3 | 2 5 |",
    choices: ["A반 학생은 16명이다.", "잎이 가장 적은 줄기는 3이다.", "팔굽혀펴기 횟수가 20회 이상인 학생은 7명이다.", "팔굽혀펴기를 5번째로 많이 한 학생은 27회이다.", "팔굽혀펴기를 가장 많이 한 학생과 가장 적게 한 학생의 팔굽혀펴기 횟수의 차는 30회이다."],
    answer: "④",
    solution: "줄기와 잎 그림에서 줄기별 학생 수는 차례로 $3,6,5,2$명이다.\n① 전체 학생 수는 $3+6+5+2=16$명이므로 옳다.\n② 잎이 가장 적은 줄기는 잎이 두 개인 줄기 $3$이므로 옳다.\n③ $20$회 이상인 학생 수는 줄기 $2$의 $5$명과 줄기 $3$의 $2$명을 합한 $7$명이므로 옳다.\n④ 횟수가 많은 순으로 $35,32,28,27,25,\\ldots$이므로 다섯 번째는 $27$회가 아니라 $25$회이다. 따라서 옳지 않다.\n⑤ 가장 많은 횟수와 가장 적은 횟수의 차는 $35-5=30$회이므로 옳다.\n따라서 옳지 않은 설명은 ④이다."
  },
  {
    id: 16,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "다음은 B반 학생 30명이 1년 동안 읽은 책의 수를 조사하여 나타낸 도수분포표이다. 다음 중 옳지 않은 것은? (4점)\n\n읽은 책의 수\n\n| 책의 수(권) | 학생 수(명) |\n| --- | --- |\n| 0 이상 ~ 5 미만 | 9 |\n| 5 이상 ~ 10 미만 | 8 |\n| 10 이상 ~ 15 미만 | $A$ |\n| 15 이상 ~ 20 미만 | 4 |\n| 20 이상 ~ 25 미만 | 3 |\n| 합계 | 30 |",
    choices: ["계급의 크기는 5권이다.", "$A$의 값은 6이다.", "책을 전혀 읽지 않은 학생도 있다.", "가장 많은 학생이 속하는 계급은 0권 이상 5권 미만이다.", "1년 동안 읽은 책의 수가 10번째로 많은 학생이 속하는 계급은 10권 이상 15권 미만이다."],
    answer: "③",
    solution: "전체 학생이 $30$명이므로 빈도 $A$는 $A=30-(9+8+4+3)=6$명이다.\n① 각 계급은 $0$~$5$, $5$~$10$처럼 폭이 $5$권이므로 옳다.\n② $A=6$이므로 옳다.\n③ $0$권 이상 $5$권 미만인 학생이 $9$명이라는 사실만 알 수 있다. 이들이 실제로 $0$권을 읽었는지는 알 수 없으므로 옳지 않다.\n④ 가장 큰 도수는 첫 번째 계급의 $9$명이므로 옳다.\n⑤ 책을 가장 많이 읽은 학생부터 세면 $20$권 이상인 $3$명, $15$권 이상 $20$권 미만인 $4$명을 합하여 $7$명이다. 따라서 열 번째 학생은 그다음인 $10$권 이상 $15$권 미만 계급에 속하므로 옳다.\n따라서 옳지 않은 설명은 ③이다."
  },
  {
    id: 17,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q17.png",
    content: "다음은 어느 동호회 회원 25명이 지난 일주일 동안 걸은 거리를 조사하여 나타낸 히스토그램이다. 이 히스토그램에 대한 설명으로 옳지 않은 것은? (4점)",
    choices: ["계급의 개수는 7개이다.", "계급의 크기는 $10\\,\\mathrm{km}$이다.", "도수가 가장 큰 계급은 $20\\,\\mathrm{km}$ 이상 $30\\,\\mathrm{km}$ 미만이다.", "$30\\,\\mathrm{km}$를 걸은 회원이 속하는 계급의 도수는 4명이다.", "$40\\,\\mathrm{km}$ 이상을 걸은 회원은 전체의 $30\\%$이다."],
    answer: "⑤",
    solution: "히스토그램에서 각 계급의 도수를 읽으면\n$0$~$10\\,\\mathrm{km}$는 $2$명, $10$~$20\\,\\mathrm{km}$는 $5$명, $20$~$30\\,\\mathrm{km}$는 $8$명이다.\n$30$~$40\\,\\mathrm{km}$는 $4$명, $40$~$50\\,\\mathrm{km}$는 $2$명, $50$~$60\\,\\mathrm{km}$는 $3$명, $60$~$70\\,\\mathrm{km}$는 $1$명이다.\n도수의 합은 $2+5+8+4+2+3+1=25$명으로 전체 인원과 일치한다.\n① 계급은 $7$개이므로 옳다.\n② 계급의 크기는 $10\\,\\mathrm{km}$이므로 옳다.\n③ 도수가 가장 큰 계급은 도수 $8$인 $20$ 이상 $30$ 미만이므로 옳다.\n④ $30\\,\\mathrm{km}$는 $30$ 이상 $40$ 미만 계급에 속하고, 그 도수는 $4$명이므로 옳다.\n⑤ $40\\,\\mathrm{km}$ 이상 걸은 회원은 $2+3+1=6$명이다.\n전체에서 차지하는 비율은 $\\dfrac{6}{25}\\times100=24\\%$이므로 $30\\%$라는 설명은 옳지 않다.\n따라서 정답은 ⑤이다."
  },
  {
    id: 18,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "다음 표는 어느 중학교 1학년 학생 400명의 키를 조사하여 나타낸 도수와 상대도수의 분포표이다. 다음 표에서 $A+B+C+D$의 값을 구하면? (4점)\n\n1학년 학생들의 키\n\n| 키(cm) | 학생 수(명) | 상대도수 |\n| --- | --- | --- |\n| 145 이상 ~ 150 미만 | 40 | $A$ |\n| 150 이상 ~ 155 미만 | 100 | 0.25 |\n| 155 이상 ~ 160 미만 | 140 | 0.35 |\n| 160 이상 ~ 165 미만 | 80 | $B$ |\n| 165 이상 ~ 170 미만 | $C$ | 0.1 |\n| 합계 | 400 | $D$ |",
    choices: ["$41.3$", "$42.5$", "$43.8$", "$52.5$", "$61.3$"],
    answer: "①",
    solution: "상대도수는 해당 계급의 도수를 전체 도수로 나눈 값이다.\n첫 번째 계급의 상대도수는 $A=\\dfrac{40}{400}=0.1$이다.\n네 번째 계급의 상대도수는 $B=\\dfrac{80}{400}=0.2$이다.\n다섯 번째 계급은 상대도수가 $0.1$이므로 학생 수는 $C=400\\times0.1=40$명이다.\n모든 계급의 상대도수의 합은 $1$이므로 $D=1$이다.\n따라서 $A+B+C+D=0.1+0.2+40+1=41.3$이다.\n따라서 정답은 ①이다."
  },
  {
    id: 19,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q19.png",
    content: "다음은 A, B 두 중학교 학생들이 겨울 방학 동안 읽은 책의 수에 대한 상대도수의 분포를 나타낸 그래프이다. 보기 중 옳은 것을 모두 고른 것은? (4점)\n\n[보기]\nㄱ. A 중학교 학생 수와 B 중학교 학생 수는 같다.\nㄴ. A, B 두 중학교에서 6권 이상 8권 미만인 계급의 도수는 같다.\nㄷ. B 중학교에서 책을 10권 이상 읽은 학생은 전체의 25%이다.\nㄹ. 책을 8권 이상 10권 미만 읽은 학생 수는 A 중학교보다 B 중학교가 더 많다.",
    choices: ["ㄱ", "ㄷ", "ㄱ, ㄷ", "ㄴ, ㄹ", "ㄴ, ㄷ, ㄹ"],
    answer: "②",
    solution: "상대도수는 각 계급의 학생 수를 그 학교의 전체 학생 수로 나눈 값이다.\nㄱ. 상대도수 그래프만으로는 두 학교의 전체 학생 수를 알 수 없으므로 옳다고 할 수 없다.\nㄴ. $6$권 이상 $8$권 미만 계급의 상대도수가 같아도 각 학교의 전체 학생 수를 모르므로 실제 도수가 같다고 할 수 없다.\nㄷ. B 중학교에서 $10$권 이상 $12$권 미만인 계급의 상대도수는 $0.20$이고, $12$권 이상 $14$권 미만은 $0.05$이다.\n따라서 $10$권 이상 읽은 학생의 상대도수는 $0.20+0.05=0.25$로 전체의 $25\\%$이므로 옳다.\nㄹ. $8$권 이상 $10$권 미만 계급의 상대도수는 B가 더 크지만 전체 학생 수를 모르므로 B의 실제 학생 수가 더 많다고 단정할 수 없다.\n따라서 옳은 설명은 ㄷ뿐이므로 정답은 ②이다."
  },
  {
    id: 20,
    questionType: "객관식", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q20.png",
    content: "다음 그래프는 동전 쌓기 대회에 참가한 학생 50명의 기록을 조사하여 나타낸 상대도수의 그래프에서 일부가 찢어진 것이다. 기록이 $45\\,\\mathrm{cm}$ 이상인 학생이 전체의 $30\\%$일 때, 기록이 $40\\,\\mathrm{cm}$ 이상 $45\\,\\mathrm{cm}$ 미만인 학생 수를 구하면? (5점)",
    choices: ["6명", "9명", "11명", "13명", "15명"],
    answer: "④",
    solution: "상대도수의 합은 모든 계급을 합하면 $1$이다.\n그래프에서 기록이 $25$ 이상 $30\\,\\mathrm{cm}$ 미만인 계급의 상대도수는 $0.06$이다.\n$30$ 이상 $35\\,\\mathrm{cm}$ 미만은 $0.14$, $35$ 이상 $40\\,\\mathrm{cm}$ 미만은 $0.24$이다.\n따라서 $40\\,\\mathrm{cm}$ 미만인 세 계급의 상대도수 합은 $0.06+0.14+0.24=0.44$이다.\n문제에서 $45\\,\\mathrm{cm}$ 이상인 학생의 상대도수는 $30\\%=0.30$이라고 했다.\n그러므로 $40$ 이상 $45\\,\\mathrm{cm}$ 미만 계급의 상대도수는 $1-0.44-0.30=0.26$이다.\n전체 학생이 $50$명이므로 구하는 학생 수는 $50\\times0.26=13$명이다.\n따라서 정답은 ④이다."
  },
  {
    id: 21,
    questionType: "서술형", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q21.png",
    content: "서술형 1. 다음 그림과 같은 원뿔의 전개도에서 부채꼴의 중심각의 크기를 구하고 그 풀이과정을 서술하시오. (5점, 부분점수 있음)",
    choices: [], answer: "$144^\\circ$",
    solution: "원뿔의 밑면 반지름은 $4\\,\\mathrm{cm}$이고 모선의 길이는 $10\\,\\mathrm{cm}$이다.\n원뿔의 옆면을 펼치면 반지름이 $10\\,\\mathrm{cm}$인 부채꼴이 된다.\n이 부채꼴의 호의 길이는 원뿔 밑면의 둘레와 같으므로 $2\\pi\\times4=8\\pi\\,\\mathrm{cm}$이다.\n반지름 $10\\,\\mathrm{cm}$인 원 전체의 둘레는 $2\\pi\\times10=20\\pi\\,\\mathrm{cm}$이다.\n부채꼴의 중심각을 $x^\\circ$라 하면 $\\dfrac{x}{360}=\\dfrac{8\\pi}{20\\pi}=\\dfrac25$이다.\n따라서 $x=360\\times\\dfrac25=144$이다.\n그러므로 부채꼴의 중심각은 $144^\\circ$이다."
  },
  {
    id: 22,
    questionType: "서술형", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    image: "assets/images/26_팔마중_2학기_기말_중1_기출/q22.png",
    content: "서술형 2. 원뿔 모양의 그릇 A에 물을 가득 채운 후 비어 있는 원기둥 모양의 그릇 B에 모두 부었더니 다음 그림과 같았다. 이때 $x$의 값을 구하고 그 풀이과정을 서술하시오. (단, 그릇의 두께는 무시한다.) (5점, 부분점수 있음)",
    choices: [], answer: "$6\\,\\mathrm{cm}$",
    solution: "그릇 A는 밑면 반지름이 $3\\,\\mathrm{cm}$, 높이가 $8\\,\\mathrm{cm}$인 원뿔이다.\n원뿔 A에 가득 찬 물의 부피는 $\\dfrac13\\pi\\times3^2\\times8=24\\pi\\,\\mathrm{cm}^3$이다.\n그릇 B는 밑면 반지름이 $2\\,\\mathrm{cm}$인 원기둥이다.\nB에 담긴 물의 높이가 $x\\,\\mathrm{cm}$이므로 물의 부피는 $\\pi\\times2^2\\times x=4\\pi x\\,\\mathrm{cm}^3$이다.\n물을 모두 옮겼으므로 두 부피는 같다.\n$4\\pi x=24\\pi$이고, 양변을 $4\\pi$로 나누면 $x=6$이다.\n따라서 $x=6\\,\\mathrm{cm}$이다."
  },
  {
    id: 23,
    questionType: "서술형", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "서술형 3. 다음 5개의 변량 $5,\\ 7,\\ x,\\ x+1,\\ x+3$의 평균과 중앙값이 같을 때 $x$값을 모두 구하고 그 풀이과정을 서술하시오. (단, $x$는 자연수이다.) (5점, 부분점수 있음)",
    choices: [], answer: "$3,\\ 8$",
    solution: "다섯 수의 합은 $5+7+x+(x+1)+(x+3)=3x+16$이다.\n따라서 평균은 $M=\\dfrac{3x+16}{5}$이다.\n자료가 $5$개이므로 중앙값은 작은 순서로 놓았을 때 세 번째 수이며, 반드시 주어진 수 $5,7,x,x+1,x+3$ 중 하나이다.\n평균과 중앙값이 같으므로 $M$을 각각의 수와 같다고 놓아 가능한 자연수 $x$를 찾는다.\n$M=5$이면 $3x+16=25$이므로 $x=3$이다.\n$M=7$이면 $3x+16=35$이므로 $x=\\dfrac{19}{3}$으로 자연수가 아니다.\n$M=x$이면 $3x+16=5x$이므로 $x=8$이다.\n$M=x+1$이면 $3x+16=5x+5$이므로 $x=\\dfrac{11}{2}$로 자연수가 아니다.\n$M=x+3$이면 $3x+16=5x+15$이므로 $x=\\dfrac12$로 자연수가 아니다.\n$x=3$일 때 수를 나열하면 $3,4,5,6,7$로, 평균과 중앙값이 모두 $5$이다.\n$x=8$일 때는 $5,7,8,9,11$로, 평균과 중앙값이 모두 $8$이다.\n따라서 조건을 만족하는 자연수 $x$는 $3$과 $8$이다."
  },
  {
    id: 24,
    questionType: "서술형", standardCourse: "중1 수학",
    category: "", standardUnitKey: "", standardUnit: "", subUnitKey: "", subUnit: "",
    layoutTag: "grid", wide: false, tags: [],
    content: "서술형 4. 다음 표는 A반 학생들의 통학 시간을 조사하여 나타낸 도수분포표이다. 통학 시간이 15분 이상인 학생이 전체의 20%일 때, 통학 시간이 5분 이상 10분 미만인 계급의 상대도수를 구하고 그 풀이과정을 서술하시오. (5점, 부분점수 있음)\n\n통학 시간\n\n| 통학 시간(분) | 학생 수(명) |\n| --- | --- |\n| 0 이상 ~ 5 미만 | 3 |\n| 5 이상 ~ 10 미만 |  |\n| 10 이상 ~ 15 미만 | 5 |\n| 15 이상 ~ 20 미만 |  |\n| 20 이상 ~ 25 미만 | 1 |\n| 합계 | 25 |",
    choices: [], answer: "$0.48$",
    solution: "전체 학생 수는 $25$명이다.\n통학 시간이 $15$분 이상인 학생은 전체의 $20\\%$이므로 $25\\times0.2=5$명이다.\n$20$분 이상 $25$분 미만인 학생이 $1$명이므로 $15$분 이상 $20$분 미만인 학생은 $5-1=4$명이다.\n전체 학생 수에서 다른 계급의 학생 수를 빼면 $5$분 이상 $10$분 미만인 학생은 $25-(3+5+4+1)=12$명이다.\n상대도수는 그 계급의 도수를 전체 도수로 나눈 값이다.\n따라서 구하는 상대도수는 $\\dfrac{12}{25}=0.48$이다."
  }
];
