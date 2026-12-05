window.examMeta = {
  "stem": "19_순천여고_1학기_기말_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1final/19_순천여고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-28",
  "intakeStatus": "MATH_REVIEW_ONLY",
  "imported": false
};
window.questionBank = [
  {
    "id": 1,
    "type": "객관식",
    "points": 4.2,
    "content": "방정식 $\\log_5(x + 6) = 2$의 해는?",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "로그의 정의에 의하여 $$x + 6 = 5^2 = 25 \\implies x = 19$$ $x = 19$는 진수 조건 $x + 6 > 0$을 만족시키므로 해는 $19$이다. 정답은 ⑤이다."
  },
  {
    "id": 2,
    "type": "객관식",
    "points": 4.2,
    "content": "부등식 $\\left(\\dfrac{1}{2}\\right)^{x^2 - 6} > \\dfrac{1}{1024}$을 만족시키는 정수 $x$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{1}{1024} = \\left(\\dfrac{1}{2}\\right)^{10}$이므로 주어진 부등식은 $$\\left(\\frac{1}{2}\\right)^{x^2 - 6} > \\left(\\frac{1}{2}\\right)^{10}$$ 밑이 $0 < \\dfrac{1}{2} < 1$이므로 지수의 부등호 방향이 바뀌어 $$x^2 - 6 < 10 \\implies x^2 < 16 \\implies -4 < x < 4$$ 따라서 이를 만족시키는 정수 $x$는 $-3, -2, -1, 0, 1, 2, 3$의 $7$개이다. 정답은 ②이다."
  },
  {
    "id": 3,
    "type": "객관식",
    "points": 4.3,
    "content": "부등식 $\\log_5 x > \\log_5(2x - 10)$의 해가 $a < x < b$일 때, $ab$의 값은?",
    "choices": [
      "$50$",
      "$55$",
      "$60$",
      "$65$",
      "$70$"
    ],
    "answer": "①",
    "solution": "진수 조건에서 $x > 0$이고 $2x - 10 > 0$이므로 $x > 5$이다. 밑이 $5 > 1$이므로 부등호 방향이 유지되어 $$x > 2x - 10 \\implies x < 10$$ 따라서 공통 범위는 $5 < x < 10$이고, $a = 5, b = 10$이므로 $ab = 50$이다. 정답은 ①이다."
  },
  {
    "id": 4,
    "type": "객관식",
    "points": 4.3,
    "content": "볼록사각형 $\\mathrm{ABCD}$의 두 대각선 $\\mathrm{AC}, \\mathrm{BD}$의 길이는 각각 $7, 10$이고, 두 대각선이 이루는 각의 크기는 $\\dfrac{\\pi}{3}$이다. 사각형 $\\mathrm{ABCD}$의 넓이를 구하기 위하여 네 꼭짓점 $\\mathrm{A, B, C, D}$를 지나고 두 대각선 $\\mathrm{AC}, \\mathrm{BD}$에 각각 평행한 선분을 그었다. 사각형 $\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$\\dfrac{35}{2}$",
      "$\\dfrac{35\\sqrt{2}}{2}$",
      "$35$",
      "$35\\sqrt{2}$",
      "$\\dfrac{35\\sqrt{3}}{2}$"
    ],
    "answer": "⑤",
    "solution": "사각형 $\\mathrm{ABCD}$의 네 꼭짓점을 지나고 두 대각선 $\\mathrm{AC}, \\mathrm{BD}$에 평행한 직선들로 이루어진 평행사변형은 두 변의 길이가 $7, 10$이고 끼인각이 $\\dfrac{\\pi}{3}$이므로 넓이가 $7 \\cdot 10 \\sin\\dfrac{\\pi}{3} = 35\\sqrt{3}$이다. 사각형 $\\mathrm{ABCD}$의 넓이는 이 평행사변형 넓이의 절반이므로 $$S = \\frac{1}{2} \\times 7 \\times 10 \\sin\\frac{\\pi}{3} = 35 \\times \\frac{\\sqrt{3}}{2} = \\frac{35\\sqrt{3}}{2}$$ 정답은 ⑤이다."
  },
  {
    "id": 5,
    "type": "객관식",
    "points": 4.5,
    "content": "오른쪽 그림의 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 10$, $\\overline{\\mathrm{AC}} = 6$이고 $\\angle\\mathrm{BAD} = \\angle\\mathrm{DAC} = 60^\\circ$이 되도록 변 $\\mathrm{BC}$ 위에 점 $\\mathrm{D}$를 잡을 때, 선분 $\\mathrm{BD}$의 길이는?",
    "choices": [
      "$\\dfrac{33}{4}$",
      "$\\dfrac{35}{4}$",
      "$9$",
      "$\\dfrac{37}{4}$",
      "$\\dfrac{39}{4}$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{A} = 60^\\circ + 60^\\circ = 120^\\circ$이므로 $\\triangle\\mathrm{ABC}$에 코사인법칙을 적용하면 $$\\begin{aligned} \\overline{\\mathrm{BC}}^2 &= 10^2 + 6^2 - 2 \\cdot 10 \\cdot 6 \\cos 120^\\circ \\\\  &= 100 + 36 + 60 = 196 \\end{aligned}$$ 따라서 $\\overline{\\mathrm{BC}} = 14$이다. 한편 선분 $\\mathrm{AD}$가 $\\angle\\mathrm{A}$의 이등분선이므로 각의 이등분선 정리에 의하여 $$\\overline{\\mathrm{BD}} : \\overline{\\mathrm{DC}} = \\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 10 : 6 = 5 : 3$$ 그러므로 $$\\overline{\\mathrm{BD}} = \\frac{5}{5 + 3} \\cdot \\overline{\\mathrm{BC}} = \\frac{5}{8} \\times 14 = \\frac{35}{4}$$ 정답은 ②이다."
  },
  {
    "id": 6,
    "type": "객관식",
    "points": 4.4,
    "content": "해안가의 $\\mathrm{A}$지점과 $\\mathrm{B}$지점을 연결하는 방조제를 쌓아 간척지를 건설하려고 한다. $\\mathrm{C}$지점에서 $\\mathrm{A, B}$지점까지의 거리와 사잇각의 크기를 측정하였더니 $\\overline{\\mathrm{CA}} = 8\\,\\mathrm{km}$, $\\overline{\\mathrm{CB}} = 15\\,\\mathrm{km}$, $\\angle\\mathrm{ACB} = 53^\\circ$이었다. 이때 삼각형 $\\mathrm{ABC}$의 넓이는? (단, $\\cos 53^\\circ = 0.6$으로 계산한다.)",
    "choices": [
      "$48\\,\\mathrm{km}^2$",
      "$50\\,\\mathrm{km}^2$",
      "$52\\,\\mathrm{km}^2$",
      "$54\\,\\mathrm{km}^2$",
      "$56\\,\\mathrm{km}^2$"
    ],
    "answer": "①",
    "solution": "$0^\\circ < 53^\\circ < 90^\\circ$이므로 $\\sin 53^\\circ > 0$이고 $$\\sin 53^\\circ = \\sqrt{1 - \\cos^2 53^\\circ} = \\sqrt{1 - 0.6^2} = \\sqrt{0.64} = 0.8$$ 따라서 $\\triangle\\mathrm{ABC}$의 넓이는 $$S = \\frac{1}{2} \\times 8 \\times 15 \\times 0.8 = 60 \\times 0.8 = 48,(\\mathrm{km}^2)$$ 정답은 ①이다."
  },
  {
    "id": 7,
    "type": "객관식",
    "points": 4.3,
    "content": "삼각형 $\\mathrm{ABC}$의 꼭짓점 $\\mathrm{A}$에서 대변 $\\mathrm{BC}$ 또는 그 연장선에 내린 수선의 발을 $\\mathrm{H}$라 하면, 삼각형 $\\mathrm{ABC}$는 $B < 90^\\circ$일 때 $\\angle\\mathrm{C}$의 크기에 따라 다음과 같이 세 가지 경우로 나뉜다. (i) $C < 90^\\circ$일 때, $a = \\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}} = c\\cos B + b\\cos C$ (ii) $C = 90^\\circ$일 때, $\\cos C = \\boxed{\\text{(가)}}$이므로 $a = c\\cos B = c\\cos B + b\\cos C$ (iii) $C > 90^\\circ$일 때, $\\overline{\\mathrm{CH}} = b\\cos(180^\\circ - C) = b \\times \\boxed{\\text{(나)}}$이고 $a = \\overline{\\mathrm{BC}} = \\boxed{\\text{(다)}} = c\\cos B + b\\cos C$ 위의 (가), (나), (다)에 알맞은 것을 순서대로 나열한 것은?",
    "choices": [
      "$0,\\ \\cos C,\\ \\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}}$",
      "$0,\\ -\\cos C,\\ \\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}}$",
      "$0,\\ \\sin C,\\ \\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}}$",
      "$1,\\ -\\cos C,\\ \\overline{\\mathrm{BH}} + \\overline{\\mathrm{CH}}$",
      "$1,\\ -\\sin C,\\ \\overline{\\mathrm{BC}}$"
    ],
    "answer": "②",
    "solution": "- (ii) $C = 90^\\circ$일 때 $\\cos 90^\\circ = 0$이므로 $\\text{(가)} = 0$이다.  \n- (iii) $C > 90^\\circ$일 때 $\\cos(180^\\circ - C) = -\\cos C$이므로 $\\text{(나)} = -\\cos C$이다.  \n- 또한 $C > 90^\\circ$일 때 수선의 발 $\\mathrm{H}$는 변 $\\mathrm{BC}$의 $\\mathrm{C}$ 쪽 연장선 위에 있으므로 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}}$이다. 따라서 $\\text{(다)} = \\overline{\\mathrm{BH}} - \\overline{\\mathrm{CH}}$이다. 정답은 ②이다."
  },
  {
    "id": 8,
    "type": "객관식",
    "points": 4.6,
    "content": "직선 $y = \\dfrac{3}{10}x$와 함수 $y = \\sin\\pi x$의 그래프의 교점의 개수는?",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "①",
    "solution": "$F(x)=\\sin(\\pi x)-3x/10$이라 하자. $F$는 기함수이고, 양의 근은 $x\\le 10/3$이면서 $\\sin(\\pi x)>0$인 $(0,1)$ 또는 $(2,3)$에만 있다. 두 구간에서 $F''(x)=-\\pi^2\\sin(\\pi x)<0$이므로 각 반파에 근이 최대 두 개다. $F(0)=0$이고 $F(1/2)>0>F(1)$이므로 $(0,1)$에 한 개가 있다. $F(2)<0<F(5/2)$이고 $F(3)<0$이므로 $(2,3)$에 두 개가 있다. 대칭까지 포함하면 $2\\cdot 3+1=7$개로, 정답은 ①이다."
  },
  {
    "id": 9,
    "type": "객관식",
    "points": 4.7,
    "content": "오른쪽 그림에서 $\\overline{\\mathrm{AB}} = 14$, $\\angle\\mathrm{CAB} = 105^\\circ$, $\\angle\\mathrm{ABC} = 45^\\circ$, $\\angle\\mathrm{CAO} = 60^\\circ$, $\\angle\\mathrm{AOC} = 90^\\circ$일 때, $\\overline{\\mathrm{CO}}$의 길이는?",
    "choices": [
      "$6\\sqrt{6}$",
      "$7\\sqrt{6}$",
      "$8\\sqrt{6}$",
      "$9\\sqrt{6}$",
      "$10\\sqrt{6}$"
    ],
    "answer": "②",
    "solution": "$\\triangle\\mathrm{ABC}$에서 $\\angle\\mathrm{ACB} = 180^\\circ - (105^\\circ + 45^\\circ) = 30^\\circ$이다. 사인법칙에 의하여 $$\\frac{\\overline{\\mathrm{AC}}}{\\sin 45^\\circ} = \\frac{\\overline{\\mathrm{AB}}}{\\sin 30^\\circ} \\implies \\overline{\\mathrm{AC}} = 14 \\cdot \\frac{\\frac{\\sqrt{2}}{2}}{\\frac{1}{2}} = 14\\sqrt{2}$$ 직각삼각형 $\\mathrm{AOC}$에서 $\\angle\\mathrm{AOC} = 90^\\circ$, $\\angle\\mathrm{CAO} = 60^\\circ$이므로 $$\\overline{\\mathrm{CO}} = \\overline{\\mathrm{AC}}\\sin 60^\\circ = 14\\sqrt{2} \\times \\frac{\\sqrt{3}}{2} = 7\\sqrt{6}$$ 정답은 ②이다."
  },
  {
    "id": 10,
    "type": "객관식",
    "points": 4.4,
    "content": "삼각형 $\\mathrm{ABC}$의 세 변의 길이 $a, b, c$에 대하여 $a^2 = b^2 - bc + c^2$이 성립할 때, $\\cos A$의 값은?",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "④",
    "solution": "코사인법칙 $a^2 = b^2 + c^2 - 2bc\\cos A$와 주어진 식 $a^2 = b^2 + c^2 - bc$을 비교하면 $$-2bc\\cos A = -bc$$ $bc \\ne 0$이므로 $$\\cos A = \\frac{1}{2}$$ 정답은 ④이다."
  },
  {
    "id": 11,
    "type": "객관식",
    "points": 4.5,
    "content": "오른쪽 그림과 같이 원에 내접하는 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AD}} = 4$, $\\overline{\\mathrm{CD}} = 7$, $\\cos B = \\dfrac{2}{7}$일 때, $\\overline{\\mathrm{AC}}$의 길이는?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "사각형 $\\mathrm{ABCD}$가 원에 내접하므로 $B + D = 180^\\circ$이고, $\\cos D = \\cos(180^\\circ - B) = -\\cos B = -\\dfrac{2}{7}$이다. $\\triangle\\mathrm{ACD}$에 코사인법칙을 적용하면 $$\\begin{aligned} \\overline{\\mathrm{AC}}^2 &= 4^2 + 7^2 - 2 \\cdot 4 \\cdot 7 \\cos D \\\\  &= 16 + 49 - 56\\left(-\\frac{2}{7}\\right) \\\\  &= 65 + 16 = 81 \\end{aligned}$$ 따라서 $\\overline{\\mathrm{AC}} = 9$이다. 정답은 ③이다."
  },
  {
    "id": 12,
    "type": "객관식",
    "points": 4.3,
    "content": "첫째항이 $5$인 등차수열 ${a_n}$에서 제$2$항과 제$5$항은 절댓값이 같고 부호가 반대일 때, 이 수열의 공차는?",
    "choices": [
      "$-\\dfrac{10}{3}$",
      "$-3$",
      "$-\\dfrac{8}{3}$",
      "$-\\dfrac{7}{3}$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "등차수열 ${a_n}$의 공차를 $d$라 하면 $a_2 = 5 + d$, $a_5 = 5 + 4d$이다. 제$2$항과 제$5$항이 절댓값이 같고 부호가 반대이므로 $a_2 + a_5 = 0$이다. $$(5 + d) + (5 + 4d) = 0 \\implies 10 + 5d = 0 \\implies d = -2$$ 정답은 ⑤이다."
  },
  {
    "id": 13,
    "type": "객관식",
    "points": 4.4,
    "content": "공비가 양수인 등비수열 ${a_n}$에서 $a_2 + a_5 = 36$, $a_4 + a_7 = 144$일 때, 수열 ${a_n}$의 첫째항부터 제$6$항까지의 합을 구하면?",
    "choices": [
      "$120$",
      "$123$",
      "$126$",
      "$129$",
      "$132$"
    ],
    "answer": "③",
    "solution": "등비수열 ${a_n}$의 공비를 $r$ ($r > 0$)이라 하면 $$\\frac{a_4 + a_7}{a_2 + a_5} = r^2 = \\frac{144}{36} = 4 \\implies r = 2$$ $a_2 + a_5 = a_1(r + r^4) = a_1(2 + 16) = 18a_1 = 36$이므로 첫째항은 $a_1 = 2$이다. 따라서 첫째항부터 제$6$항까지의 합은 $$S_6 = \\frac{2(2^6 - 1)}{2 - 1} = 2(64 - 1) = 126$$ 정답은 ③이다."
  },
  {
    "id": 14,
    "type": "객관식",
    "points": 4.3,
    "content": "함수 $f(x)$가 $f(1) = 200$, $f(10) = 1400$을 만족시킬 때, $\\displaystyle\\sum_{k=1}^9 f(k + 1) - \\sum_{k=2}^{10} f(k - 1)$의 값은?",
    "choices": [
      "$900$",
      "$1000$",
      "$1100$",
      "$1200$",
      "$1300$"
    ],
    "answer": "④",
    "solution": "두 시그마를 펼쳐서 나타내면 $$\\begin{aligned} \\sum_{k=1}^9 f(k + 1) - \\sum_{k=2}^{10} f(k - 1) &= {f(2) + f(3) + \\cdots + f(9) + f(10)} - {f(1) + f(2) + \\cdots + f(9)} \\\\  &= f(10) - f(1) \\\\  &= 1400 - 200 = 1200 \\end{aligned}$$ 정답은 ④이다."
  },
  {
    "id": 15,
    "type": "객관식",
    "points": 4.5,
    "content": "매년 초에 $2$만 원씩 $1$년마다 연이율 $4\\%$의 복리로 $10$회 적립하였을 때, $10$년 말의 적립금의 원리합계는? (단, $1.04^{10} = 1.5$로 계산한다.)",
    "choices": [
      "$24$만 원",
      "$25$만 원",
      "$26$만 원",
      "$27$만 원",
      "$28$만 원"
    ],
    "answer": "③",
    "solution": "매년 초에 $2$만 원씩 연이율 $4\\%$의 복리로 $10$회 적립한 $10$년 말 원리합계(기수불)는 $$\\begin{aligned} S &= \\frac{2 \\times 1.04 \\times (1.04^{10} - 1)}{1.04 - 1} \\\\  &= \\frac{2.08 \\times (1.5 - 1)}{0.04} \\\\  &= 52 \\times 0.5 = 26,(\\text{만 원}) \\end{aligned}$$ 정답은 ③이다."
  },
  {
    "id": 16,
    "type": "객관식",
    "points": 4.7,
    "content": "$n \\ge m_0$인 모든 자연수 $n$에 대하여 부등식 $$2^n > n^2 \\quad \\cdots\\cdots \\text{①}$$ 이 성립함을 수학적 귀납법으로 증명한 것이다.\n\n(i) $n = m_0$일 때, ①의 식에서 $(\\text{좌변}) = a$, $(\\text{우변}) = b$이므로 $a > b$가 되어 ①이 성립한다. (ii) $n = k$ ($k \\ge m_0$)일 때 ①이 성립한다고 가정하면 $2^k > k^2$이다. $n = k + 1$일 때 $$2^{k+1} = 2 \\times 2^k > f(k) \\quad \\cdots\\cdots \\text{②}$$ 이때 $k \\ge m_0$이므로 $k^2 \\ge 5k = 2k + 3k > 2k + 1$ ($\\cdots\\cdots$ ③)이고, ②, ③에서 $$2^{k+1} > f(k) > g(k)$$ 이므로 $n = k + 1$일 때도 ①이 성립한다.\n\n위의 과정에서 $m_0$는 ①이 모든 자연수 $n \\ge m_0$에 대하여 성립하게 하는 가장 작은 자연수이고 $f(k) = 2k^2$, $g(k) = k^2 + 2k + 1$일 때, $m_0 + a + b + f(2) + g(2)$의 값은?",
    "choices": [
      "$73$",
      "$75$",
      "$77$",
      "$79$",
      "$81$"
    ],
    "answer": "④",
    "solution": "$2^n > n^2$이 $n \\ge m_0$인 모든 자연수에 대해 성립하는 가장 작은 $m_0$를 찾기 위해 $n=1, 2, 3, 4, 5$를 확인하면\n\n- $n=1$: $2 > 1$ (참)  \n- $n=2$: $4 = 4$ (거짓)  \n- $n=3$: $8 < 9$ (거짓)  \n- $n=4$: $16 = 16$ (거짓)  \n- $n=5$: $32 > 25$ (참) 따라서 $m_0 = 5$이고, $a = 2^5 = 32$, $b = 5^2 = 25$이다. 또한 $f(2) = 2 \\cdot 2^2 = 8$, $g(2) = 2^2 + 2\\cdot 2 + 1 = 9$이므로 $$m_0 + a + b + f(2) + g(2) = 5 + 32 + 25 + 8 + 9 = 79$$ 정답은 ④이다."
  },
  {
    "id": 17,
    "type": "객관식",
    "points": 4.6,
    "content": "수열 ${a_n}$이 다음 조건을 만족시킨다. (가) $a_1 = \\sqrt{5}$ (나) $a_{n+1} = a_n + \\dfrac{1}{\\sqrt{n + 4} + \\sqrt{n + 5}}$ ($n = 1, 2, 3, \\cdots$) 이때 $a_{77}$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "조건 (나)의 우변 분모를 유리화하면 $$a_{n+1} - a_n = \\sqrt{n + 5} - \\sqrt{n + 4}$$ $n = 1$부터 $76$까지 변끼리 더하여 축차대입하면 $$\\begin{aligned} a_{77} &= a_1 + \\sum_{n=1}^{76} \\left(\\sqrt{n + 5} - \\sqrt{n + 4}\\right) \\\\  &= \\sqrt{5} + (\\sqrt{81} - \\sqrt{5}) = \\sqrt{81} = 9 \\end{aligned}$$ 정답은 ④이다."
  },
  {
    "id": 18,
    "type": "객관식",
    "points": 4.8,
    "content": "어느 회사의 부부 동반 모임에 참석한 사람들은 서로 악수를 할 때 다음 규칙을 따른다고 한다. (가) 부부끼리는 악수하지 않는다. (나) 부부가 아닌 사람끼리는 반드시 한 번씩 악수한다. $n$쌍의 부부가 모인 모임에서 이루어진 악수의 총 횟수를 $a_n$이라 할 때, $\\displaystyle\\sum_{k=1}^{18} \\frac{2}{a_{k+1}} = \\frac{q}{p}$이다. $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$33$",
      "$35$",
      "$37$",
      "$39$",
      "$41$"
    ],
    "answer": "③",
    "solution": "$n$쌍의 부부는 총 $2n$명이므로 전체 악수 가능한 쌍의 수 $\\dfrac{2n(2n - 1)}{2} = n(2n - 1)$에서 부부 쌍 $n$을 빼면 $$a_n = n(2n - 1) - n = 2n^2 - 2n = 2n(n - 1)$$ 따라서 $a_{k+1} = 2k(k + 1)$이므로 $$\\begin{aligned} \\sum_{k=1}^{18} \\frac{2}{a_{k+1}} &= \\sum_{k=1}^{18} \\frac{1}{k(k + 1)} \\\\  &= \\sum_{k=1}^{18} \\left(\\frac{1}{k} - \\frac{1}{k + 1}\\right) \\\\  &= 1 - \\frac{1}{19} = \\frac{18}{19} \\end{aligned}$$ $p = 19, q = 18$이므로 $p + q = 37$이다. 정답은 ③이다."
  },
  {
    "id": 19,
    "type": "서답형",
    "points": 4,
    "content": "[서술형 1] 부등식 $\\log_2(x - 5) + \\log_2(x + 1) \\le 4$를 푸시오.",
    "choices": [],
    "answer": "$5 < x \\le 7$",
    "solution": "1) 진수 조건에 의하여 $x - 5 > 0$이고 $x + 1 > 0$이므로 $$x > 5$$  \n2) 주어진 부등식을 정리하면 $\\log_2{(x - 5)(x + 1)} \\le \\log_2 16$이고 밑 $2 > 1$이므로 $$\\begin{aligned} (x - 5)(x + 1) &\\le 16 \\\\  x^2 - 4x - 21 &\\le 0 \\\\  (x - 7)(x + 3) &\\le 0 \\\\  -3 \\le x &\\le 7 \\end{aligned}$$ 따라서 $x > 5$와 $-3 \\le x \\le 7$의 공통 범위는 $5 < x \\le 7$이다."
  },
  {
    "id": 20,
    "type": "서답형",
    "points": 5,
    "content": "[서술형 2] $\\triangle\\mathrm{ABC}$에 대하여 $b = 4\\sqrt{2}$, $c = 8$, $C = 45^\\circ$일 때, $\\angle\\mathrm{B}$의 크기를 구하시오.",
    "choices": [],
    "answer": "$30^\\circ$",
    "solution": "삼각형 $\\mathrm{ABC}$에서 사인법칙에 의하여 $$\\frac{b}{\\sin B} = \\frac{c}{\\sin C}$$ 주어진 값을 대입하면 $$\\frac{4\\sqrt{2}}{\\sin B} = \\frac{8}{\\sin 45^\\circ} = \\frac{8}{\\frac{\\sqrt{2}}{2}} = 8\\sqrt{2}$$ 따라서 $\\sin B = \\dfrac{4\\sqrt{2}}{8\\sqrt{2}} = \\dfrac{1}{2}$이다. 한편 $b = 4\\sqrt{2} < 8 = c$이므로 대변의 길이가 더 작은 각 $B$는 $B < C = 45^\\circ$여야 한다. 그러므로 $B = 30^\\circ$이다."
  },
  {
    "id": 21,
    "type": "서답형",
    "points": 5,
    "content": "[서술형 3] 수열 ${a_n}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 3n^2 + 2n$일 때, $\\displaystyle\\sum_{k=1}^{12} \\frac{1}{a_k a_{k+1}} = \\frac{q}{p}$를 만족시키는 서로소인 자연수 $p, q$에 대하여 $p - q$의 값을 구하시오.",
    "choices": [],
    "answer": "$373$",
    "solution": "$n = 1$일 때 $a_1 = S_1 = 3 + 2 = 5$이고, $n \\ge 2$일 때 $$a_n = S_n - S_{n-1} = (3n^2 + 2n) - {3(n - 1)^2 + 2(n - 1)} = 6n - 1$$ $n = 1$을 대입해도 $6(1) - 1 = 5$로 일치하므로 모든 자연수 $n$에 대하여 $a_n = 6n - 1$이다. 따라서 $\\dfrac{1}{a_k a_{k+1}} = \\dfrac{1}{(6k - 1)(6k + 5)} = \\dfrac{1}{6}\\left(\\dfrac{1}{6k - 1} - \\dfrac{1}{6k + 5}\\right)$이므로 $$\\begin{aligned} \\sum_{k=1}^{12} \\frac{1}{a_k a_{k+1}} &= \\frac{1}{6}\\sum_{k=1}^{12} \\left(\\frac{1}{6k - 1} - \\frac{1}{6k + 5}\\right) \\\\  &= \\frac{1}{6}\\left(\\frac{1}{5} - \\frac{1}{77}\\right) \\\\  &= \\frac{1}{6} \\times \\frac{72}{385} = \\frac{12}{385} \\end{aligned}$$ $p = 385, q = 12$는 서로소이므로 $p - q = 385 - 12 = 373$이다."
  },
  {
    "id": 22,
    "type": "서답형",
    "points": 6,
    "content": "[서술형 4] 다음 식의 값을 구하는 과정과 함께 답을 쓰시오. $$1 \\times 2 + (1 + 3) \\times 3 + (1 + 3 + 5) \\times 4 + \\cdots + (1 + 3 + 5 + \\cdots + 23) \\times 13$$",
    "choices": [],
    "answer": "$6734$",
    "solution": "$k$번째 항 ($k = 1, 2, \\dots, 12$)은 홀수 $1$부터 $2k - 1$까지의 합에 $k + 1$을 곱한 것이고, $$1 + 3 + 5 + \\cdots + (2k - 1) = k^2$$ 이므로 제$k$항은 $a_k = k^2(k + 1) = k^3 + k^2$이다. ($k=12$일 때 $2k-1=23, k+1=13$) 따라서 구하는 합은 $$\\begin{aligned} \\sum_{k=1}^{12} (k^3 + k^2) &= \\left(\\frac{12 \\cdot 13}{2}\\right)^2 + \\frac{12 \\cdot 13 \\cdot 25}{6} \\\\  &= 78^2 + 2 \\cdot 13 \\cdot 25 \\\\  &= 6084 + 650 = 6734 \\end{aligned}$$"
  }
];
