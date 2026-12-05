window.examMeta = {
  "stem": "19_강남여고_1학기_기말_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1final/19_강남여고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 30,
  "totalScore": 100,
  "generatedAt": "2026-11-22",
  "intakeStatus": "MATH_REVIEW_ONLY",
  "imported": false
};
window.questionBank = [
  {
    "id": 1,
    "type": "객관식",
    "points": 2,
    "content": "$3^2 \\times 27^{\\frac{1}{3}}$의 값을 $a$, $\\log_{12} 3 + \\log_{12} 4$의 값을 $b$라 할 때, $a + b$의 값은?",
    "choices": [
      "$28$",
      "$29$",
      "$30$",
      "$31$",
      "$32$"
    ],
    "answer": "①",
    "solution": "$a = 3^2 \\times (3^3)^{\\frac{1}{3}} = 9 \\times 3 = 27$이고, $b = \\log_{12} 3 + \\log_{12} 4 = \\log_{12}(3 \\times 4) = \\log_{12} 12 = 1$이다. 따라서 $a + b = 27 + 1 = 28$이고 정답은 ①이다."
  },
  {
    "id": 2,
    "type": "객관식",
    "points": 2,
    "content": "지수함수 $y = 3^{2x}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동시켰더니 함수 $y = 81 \\times 3^{2x} - 4$의 그래프가 되었다. $m - n$의 값은?",
    "choices": [
      "$-6$",
      "$-2$",
      "$0$",
      "$2$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$y = 3^{2x}$을 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하면 $$y = 3^{2(x - m)} + n = 3^{-2m} \\cdot 3^{2x} + n$$ 이를 $y = 81 \\times 3^{2x} - 4$와 비교하면 $n = -4$이고 $3^{-2m} = 81 = 3^4$이므로 $-2m = 4$, 즉 $m = -2$이다. 따라서 $m - n = -2 - (-4) = 2$이고 정답은 ④이다."
  },
  {
    "id": 3,
    "type": "객관식",
    "points": 2,
    "content": "$\\frac{\\pi}{2} < \\theta < \\pi$이고 $\\sin\\theta = \\frac{3}{5}$일 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$\\frac{4}{5}$",
      "$-\\frac{4}{5}$",
      "$-\\frac{3}{5}$",
      "$-\\frac{2}{5}$",
      "$\\frac{3}{5}$"
    ],
    "answer": "②",
    "solution": "$\\sin^2\\theta + \\cos^2\\theta = 1$이므로 $$\\cos^2\\theta = 1 - \\left(\\frac{3}{5}\\right)^2 = \\frac{16}{25}$$ $\\frac{\\pi}{2} < \\theta < \\pi$인 제2사분면에서 $\\cos\\theta < 0$이므로 $\\cos\\theta = -\\frac{4}{5}$이다. 따라서 정답은 ②이다."
  },
  {
    "id": 4,
    "type": "객관식",
    "points": 2.5,
    "content": "등차수열 ${a_n}$이 $a_2 = 5$, $a_6 = 29$일 때, $a_9$의 값은?",
    "choices": [
      "$43$",
      "$44$",
      "$45$",
      "$46$",
      "$47$"
    ],
    "answer": "⑤",
    "solution": "공차를 $d$라 하면 $a_6 - a_2 = 4d = 29 - 5 = 24$이므로 $d = 6$이다. 따라서 $a_9 = a_6 + 3d = 29 + 3 \\cdot 6 = 47$이고 정답은 ⑤이다."
  },
  {
    "id": 5,
    "type": "객관식",
    "points": 2.5,
    "content": "공비가 $3$인 등비수열 ${a_n}$에 대하여 $a_2 = 6$일 때, $a_5$의 값은?",
    "choices": [
      "$54$",
      "$108$",
      "$162$",
      "$216$",
      "$486$"
    ],
    "answer": "③",
    "solution": "공비가 $3$이므로 $a_5 = a_2 \\cdot 3^3 = 6 \\cdot 27 = 162$이다. 따라서 정답은 ③이다."
  },
  {
    "id": 6,
    "type": "객관식",
    "points": 2.5,
    "content": "두 수열 ${a_n}, {b_n}$에 대하여 $\\sum_{k=1}^{10} a_k = 12$, $\\sum_{k=1}^{10} b_k = 19$일 때, $\\sum_{k=1}^{10} (3a_k - b_k)$의 값은?",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "①",
    "solution": "시그마의 성질에 의하여 $$\\sum_{k=1}^{10} (3a_k - b_k) = 3\\sum_{k=1}^{10} a_k - \\sum_{k=1}^{10} b_k = 3 \\cdot 12 - 19 = 17$$ 따라서 정답은 ①이다."
  },
  {
    "id": 7,
    "type": "객관식",
    "points": 2.5,
    "content": "수열 ${a_n}$은 $a_1 = 2$이고, 모든 자연수 $n$에 대하여 $a_{n+1} = a_n + 2(-1)^n$을 만족시킨다. $a_{11}$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "점화식에 $n=1, 2, 3, \\ldots$을 차례로 대입하면 $a_2 = 2 - 2 = 0$, $a_3 = 0 + 2 = 2$, $a_4 = 2 - 2 = 0, \\ldots$ 따라서 수열 ${a_n}$은 $2, 0$이 반복되며, $11$은 홀수이므로 $a_{11} = 2$이다. 정답은 ④이다."
  },
  {
    "id": 8,
    "type": "객관식",
    "points": 3,
    "content": "서로 다른 두 양수 $a, b$가 다음 조건을 만족시킬 때, $a + b$의 값은?\n\n<조건> (가) 세 수 $-4, a, b$는 순서대로 등차수열을 이룬다. (나) 세 수 $a, -4, b$는 순서대로 등비수열을 이룬다.",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $2a = -4 + b$, 즉 $b = 2a + 4$이다. 조건 (나)에서 $(-4)^2 = ab$, 즉 $ab = 16$이다. 이를 대입하면 $a(2a + 4) = 16 \\implies a^2 + 2a - 8 = 0 \\implies (a + 4)(a - 2) = 0$이다. $a > 0$이므로 $a = 2$이고, 이때 $b = 2(2) + 4 = 8$이다. 따라서 $a + b = 2 + 8 = 10$이고 정답은 ②이다."
  },
  {
    "id": 9,
    "type": "객관식",
    "points": 3,
    "content": "$\\sum_{k=1}^n (6k - 5) = 225$를 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$$\\sum_{k=1}^n (6k - 5) = 6 \\cdot \\frac{n(n+1)}{2} - 5n = 3n^2 - 2n$$ $3n^2 - 2n = 225 \\implies 3n^2 - 2n - 225 = 0 \\implies (n - 9)(3n + 25) = 0$이다. $n$은 자연수이므로 $n = 9$이고 정답은 ⑤이다."
  },
  {
    "id": 10,
    "type": "객관식",
    "points": 3,
    "content": "등비수열 ${a_n}$의 첫째항부터 제$n$항까지의 합 $S_n$에 대하여 $\\frac{S_6}{S_3} = 10$일 때, $\\frac{a_7}{a_4}$의 값은?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "공비를 $r$이라 하면 $S_6 = S_3 + r^3 S_3 = (1 + r^3)S_3$이다. $S_3 \\ne 0$이므로 $\\frac{S_6}{S_3} = 1 + r^3 = 10 \\implies r^3 = 9$이다. 따라서 $\\frac{a_7}{a_4} = r^3 = 9$이고 정답은 ③이다."
  },
  {
    "id": 11,
    "type": "객관식",
    "points": 3,
    "content": "$\\sum_{k=2}^{35} \\frac{1}{(k-1)k} = \\frac{q}{p}$일 때, $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$69$",
      "$70$",
      "$71$",
      "$72$",
      "$73$"
    ],
    "answer": "①",
    "solution": "$\\frac{1}{(k-1)k} = \\frac{1}{k-1} - \\frac{1}{k}$이므로 $$\\sum_{k=2}^{35} \\left(\\frac{1}{k-1} - \\frac{1}{k}\\right) = 1 - \\frac{1}{35} = \\frac{34}{35}$$ $p = 35, q = 34$는 서로소이므로 $p + q = 69$이다. 정답은 ①이다."
  },
  {
    "id": 12,
    "type": "객관식",
    "points": 3,
    "content": "반지름의 길이가 $2$인 두 원 $\\mathrm{O}, \\mathrm{O}'$이 서로의 중심을 지나도록 만날 때, 두 원의 두 교점을 $\\mathrm{P}, \\mathrm{Q}$라 하고 두 원이 겹쳐진 부분의 둘레의 길이를 구하는 과정이다.\n\n<풀이> 삼각형 $\\mathrm{POO}'$은 (가) $\\overline{\\mathrm{PO}} = \\overline{\\mathrm{OO}'} = \\overline{\\mathrm{O}'\\mathrm{P}} = 2$인 정삼각형이므로 (나) $\\angle\\mathrm{POO}' = 60^\\circ$이고 중심각 $\\angle\\mathrm{POQ} = 120^\\circ$이다. (다) 호의 길이는 $r\\theta$이므로 원 $\\mathrm{O}$ 위의 호 $\\mathrm{PO}'\\mathrm{Q}$의 길이를 계산하면 (라) $2 \\times 120 = 240$이다. (마) 따라서 구하는 둘레의 길이는 $240 \\times 2 = 480$이다.\n\n위의 풀이 중 처음으로 틀린 부분을 찾으면?",
    "choices": [
      "(가)",
      "(나)",
      "(다)",
      "(라)",
      "(마)"
    ],
    "answer": "④",
    "solution": "호의 길이 공식 $l = r\\theta$에서 중심각 $\\theta$는 호도법(라디안)으로 나타내어야 한다. $120^\\circ = \\frac{2\\pi}{3}$이므로 호의 길이는 $2 \\times \\frac{2\\pi}{3} = \\frac{4\\pi}{3}$가 되어야 한다. (라)에서는 육십분법의 각 $120$을 그대로 곱했으므로 처음으로 틀린 부분은 (라)이다. 정답은 ④이다."
  },
  {
    "id": 13,
    "type": "객관식",
    "points": 3,
    "content": "소리의 세기가 $I(\\mathrm{W/m^2})$인 음원으로부터 $r(\\mathrm{m})$만큼 떨어진 지점에서 측정된 소리의 상대적 세기 $P$(데시벨)는 $P = 10\\left(12 + \\log\\frac{I}{r^2}\\right)$이다. 어떤 음원으로부터 $1\\mathrm{m}$ 떨어진 지점에서 측정된 소리의 상대적 세기가 $85$(데시벨)일 때, 같은 음원으로부터 $100\\mathrm{m}$ 떨어진 지점에서 측정된 소리의 상대적 세기 $a$(데시벨)의 값은?",
    "choices": [
      "$40$",
      "$45$",
      "$50$",
      "$55$",
      "$60$"
    ],
    "answer": "②",
    "solution": "$r=1$일 때와 $r=100$일 때의 상대적 세기의 차는 $$a - 85 = 10\\left(\\log\\frac{I}{100^2} - \\log\\frac{I}{1^2}\\right) = 10\\log\\frac{1}{10^4} = -40$$ 따라서 $a = 85 - 40 = 45$이고 정답은 ②이다."
  },
  {
    "id": 14,
    "type": "객관식",
    "points": 3,
    "content": "연이율 $4%$이고 $1$년마다 복리로 매년 말에 $20$만 원씩 $10$년 동안 적립할 때, $10$년 말까지 적립금의 원리합계는? (단, $1.04^{10} = 1.5$로 계산한다.)",
    "choices": [
      "$230$만 원",
      "$235$만 원",
      "$240$만 원",
      "$245$만 원",
      "$250$만 원"
    ],
    "answer": "⑤",
    "solution": "매년 말에 납입하는 기말불 원리합계는(단위: 만 원) $$20(1 + 1.04 + 1.04^2 + \\cdots + 1.04^9) = 20 \\cdot \\frac{1.04^{10} - 1}{1.04 - 1} = 20 \\cdot \\frac{1.5 - 1}{0.04} = 20 \\cdot 12.5 = 250$$ 따라서 $250$만 원이고 정답은 ⑤이다."
  },
  {
    "id": 15,
    "type": "객관식",
    "points": 3,
    "content": "$0 \\le x < 2\\pi$일 때, 방정식 $\\sin x = -\\frac{1}{4}$의 두 근을 $\\alpha, \\beta$라 하자. $\\cos\\left(\\alpha + \\beta - \\frac{\\pi}{6}\\right)$의 값은?",
    "choices": [
      "$-1$",
      "$-\\frac{1}{2}$",
      "$-\\frac{\\sqrt{3}}{2}$",
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{3}}{2}$"
    ],
    "answer": "③",
    "solution": "$0 \\le x < 2\\pi$에서 $\\sin x = -\\frac{1}{4}$의 두 근 $\\alpha, \\beta$는 직선 $x = \\frac{3\\pi}{2}$에 대하여 대칭이므로 $$\\frac{\\alpha + \\beta}{2} = \\frac{3\\pi}{2} \\implies \\alpha + \\beta = 3\\pi$$ 따라서 $$\\cos\\left(\\alpha + \\beta - \\frac{\\pi}{6}\\right) = \\cos\\left(3\\pi - \\frac{\\pi}{6}\\right) = \\cos\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2}$$ 따라서 정답은 ③이다."
  },
  {
    "id": 16,
    "type": "객관식",
    "points": 3,
    "content": "모든 실수 $x$에 대하여 이차부등식 $x^2 - 4x\\sin\\theta + 2 > 0$이 성립하도록 하는 $\\theta$의 값의 범위가 $0 \\le \\theta < a$ 또는 $b < \\theta \\le \\pi$일 때, $b - a$의 값은? (단, $0 \\le \\theta \\le \\pi$)",
    "choices": [
      "$\\frac{\\pi}{2}$",
      "$\\frac{2}{3}\\pi$",
      "$\\frac{3}{4}\\pi$",
      "$\\pi$",
      "$\\frac{4}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "모든 실수 $x$에 대하여 이차부등식이 성립하려면 판별식 $D < 0$이어야 한다. $$\\frac{D}{4} = (-2\\sin\\theta)^2 - 2 = 4\\sin^2\\theta - 2 < 0 \\implies \\sin^2\\theta < \\frac{1}{2}$$ $0 \\le \\theta \\le \\pi$에서는 $\\sin\\theta \\ge 0$이므로 $0 \\le \\sin\\theta < \\frac{\\sqrt{2}}{2}$이다. 따라서 $0 \\le \\theta < \\frac{\\pi}{4}$ 또는 $\\frac{3\\pi}{4} < \\theta \\le \\pi$이고, $a = \\frac{\\pi}{4}$, $b = \\frac{3\\pi}{4}$이므로 $b - a = \\frac{\\pi}{2}$이다. 정답은 ①이다."
  },
  {
    "id": 17,
    "type": "객관식",
    "points": 3.5,
    "content": "수열 ${a_n}$에서 $a_n = 4 + (-1)^n$일 때, 좌표평면 위의 점 $\\mathrm{P}_n$을 $\\mathrm{P}_n\\left(a_n\\cos\\frac{n\\pi}{2},\\ a_n\\sin\\frac{n\\pi}{2}\\right)$라 하자. 점 $\\mathrm{P}_{2020}$과 같은 점은?",
    "choices": [
      "$\\mathrm{P}_1$",
      "$\\mathrm{P}_2$",
      "$\\mathrm{P}_3$",
      "$\\mathrm{P}_4$",
      "$\\mathrm{P}_5$"
    ],
    "answer": "④",
    "solution": "$2020$은 짝수이므로 $a_{2020} = 4 + (-1)^{2020} = 5$이고, $\\frac{2020\\pi}{2} = 1010\\pi$이므로 $$\\mathrm{P}_{2020} = (5\\cos 1010\\pi,\\ 5\\sin 1010\\pi) = (5, 0)$$ $n = 4$일 때 $a_4 = 5$이고 $\\frac{4\\pi}{2} = 2\\pi$이므로 $\\mathrm{P}_4 = (5\\cos 2\\pi, 5\\sin 2\\pi) = (5, 0)$이다. 따라서 점 $\\mathrm{P}_{2020}$과 같은 점은 $\\mathrm{P}_4$이고 정답은 ④이다."
  },
  {
    "id": 18,
    "type": "객관식",
    "points": 3.5,
    "content": "두 등차수열 ${a_n}, {b_n}$에서 $a_1 + b_1 = 4$, $\\sum_{k=1}^{12} a_k + \\sum_{k=1}^{12} b_k = 108$일 때, $a_{12} + b_{12}$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "②",
    "solution": "두 등차수열의 합의 공식에 의하여 $$\\sum_{k=1}^{12} a_k + \\sum_{k=1}^{12} b_k = 6(a_1 + a_{12}) + 6(b_1 + b_{12}) = 6{(a_1 + b_1) + (a_{12} + b_{12})} = 108$$ 양변을 $6$으로 나누면 $(a_1 + b_1) + (a_{12} + b_{12}) = 18$이고, $a_1 + b_1 = 4$이므로 $a_{12} + b_{12} = 14$이다. 따라서 정답은 ②이다."
  },
  {
    "id": 19,
    "type": "객관식",
    "points": 3.5,
    "content": "자연수 $n$에 대하여 $n(n - 6)$의 세제곱근 중 실수인 것의 개수를 $f(n)$이라 하고, $n(n - 6)$의 네제곱근 중 실수인 것의 개수를 $g(n)$이라 하자. $f(n) > g(n)$을 만족시키는 모든 자연수 $n$의 값의 합은?",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "모든 실수 $a$에 대하여 $a$의 세제곱근 중 실수인 것은 항상 $1$개이므로 $f(n) = 1$이다. $a$의 네제곱근 중 실수인 것의 개수 $g(n)$은 $a > 0$이면 $2$, $a = 0$이면 $1$, $a < 0$이면 $0$이다. 따라서 $f(n) > g(n)$이 성립하려면 $g(n) = 0$, 즉 $n(n - 6) < 0$이어야 한다. 이를 만족하는 자연수 $n$은 $1, 2, 3, 4, 5$이므로 합은 $1 + 2 + 3 + 4 + 5 = 15$이다. 정답은 ⑤이다."
  },
  {
    "id": 20,
    "type": "객관식",
    "points": 3.5,
    "content": "사각형 $\\mathrm{ABCD}$에서 세 꼭짓점 $\\mathrm{A, B, D}$를 지나는 원의 반지름의 길이와 세 꼭짓점 $\\mathrm{B, C, D}$를 지나는 원의 반지름의 길이의 비가 $1 : 4$일 때, $\\log_2\\sin\\mathrm{A} - \\log_2\\sin\\mathrm{C}$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "두 삼각형 $\\mathrm{ABD}$와 $\\mathrm{BCD}$의 외접원의 반지름을 각각 $R_1, R_2$라 하면 공통 현 $\\mathrm{BD}$에 대하여 사인법칙을 적용할 때 $$\\overline{\\mathrm{BD}} = 2R_1\\sin\\mathrm{A} = 2R_2\\sin\\mathrm{C} \\implies \\frac{\\sin\\mathrm{A}}{\\sin\\mathrm{C}} = \\frac{R_2}{R_1} = 4$$ 따라서 $\\log_2\\sin\\mathrm{A} - \\log_2\\sin\\mathrm{C} = \\log_2\\frac{\\sin\\mathrm{A}}{\\sin\\mathrm{C}} = \\log_2 4 = 2$이고 정답은 ③이다."
  },
  {
    "id": 21,
    "type": "객관식",
    "points": 3.5,
    "content": "명제 ‘$0 \\le a \\le 2\\pi$인 실수 $a$에 대하여 $x$에 대한 방정식 $x = \\frac{1}{2}\\sin(x + a)$를 만족시키는 실수 $x$는 오직 $1$개 존재한다.’는 참이라고 한다. 방정식 $x = \\frac{1}{2}\\sin(x + a)$를 만족시키는 실수 $x$를 $f(a)$라 할 때, 함수 $f(a)$가 최댓값을 갖는 $a$의 값을 $\\alpha$, 최솟값을 갖는 $a$의 값을 $\\beta$라 하자. $\\frac{12(\\alpha + \\beta)}{\\pi}$의 값은?",
    "choices": [
      "$24$",
      "$18$",
      "$12$",
      "$30$",
      "$36$"
    ],
    "answer": "①",
    "solution": "$f(a) = \\frac{1}{2}\\sin(f(a) + a)$이므로 $-\\frac{1}{2} \\le f(a) \\le \\frac{1}{2}$이다. $f(a) = \\frac{1}{2}$이 되려면 $\\sin\\left(\\frac{1}{2} + \\alpha\\right) = 1$이어야 하고, $0 \\le \\alpha \\le 2\\pi$에서 $\\frac{1}{2} + \\alpha = \\frac{\\pi}{2}$, 즉 $\\alpha = \\frac{\\pi}{2} - \\frac{1}{2}$이다. $f(a) = -\\frac{1}{2}$이 되려면 $\\sin\\left(-\\frac{1}{2} + \\beta\\right) = -1$이어야 하고, $0 \\le \\beta \\le 2\\pi$에서 $-\\frac{1}{2} + \\beta = \\frac{3\\pi}{2}$, 즉 $\\beta = \\frac{3\\pi}{2} + \\frac{1}{2}$이다. 두 값 $\\alpha, \\beta$ 모두 $[0, 2\\pi]$에 속하므로 $\\alpha + \\beta = 2\\pi$이고, $$\\frac{12(\\alpha + \\beta)}{\\pi} = \\frac{12 \\cdot 2\\pi}{\\pi} = 24$$ 따라서 정답은 ①이다."
  },
  {
    "id": 22,
    "type": "객관식",
    "points": 3.5,
    "content": "다음은 모든 자연수 $n$에 대하여 $$\\frac{3}{2} + \\frac{6}{2^2} + \\frac{9}{2^3} + \\cdots + \\frac{3n}{2^n} = 6 - \\frac{3n + 6}{2^n} \\quad \\cdots\\cdots (*)$$ 이 성립함을 수학적 귀납법으로 증명한 것이다.\n\n(1) $n=1$일 때, $(\\text{좌변}) = \\frac{3}{2}$, $(\\text{우변}) = 6 - \\frac{9}{2} = \\frac{3}{2}$이므로 $(*)$이 성립한다. (2) $n=k$일 때 $(*)$이 성립한다고 가정하면 $$\\frac{3}{2} + \\frac{6}{2^2} + \\frac{9}{2^3} + \\cdots + \\frac{3k}{2^k} = 6 - \\frac{3k + 6}{2^k}$$ 위 등식의 양변에 $\\frac{3(k+1)}{2^{k+1}}$을 더하여 정리하면 $$\\begin{aligned} \\frac{3}{2} + \\frac{6}{2^2} + \\cdots + \\frac{3k}{2^k} + \\frac{3(k+1)}{2^{k+1}} &= 6 - \\frac{1}{2^k}\\left\\{(3k + 6) - (\\text{가})\\right\\} \\\\  &= 6 - \\frac{(\\text{나})}{2^{k+1}} \\end{aligned}$$ 따라서 $n=k+1$일 때도 $(*)$이 성립한다. (1), (2)에 의하여 모든 자연수 $n$에 대하여 $(*)$이 성립한다.\n\n위의 $(\\text{가}), (\\text{나})$에 알맞은 식을 각각 $f(k), g(k)$라 할 때, $f(1) \\times g(2)$의 값은?",
    "choices": [
      "$30$",
      "$35$",
      "$40$",
      "$45$",
      "$50$"
    ],
    "answer": "④",
    "solution": "$n=k$일 때의 등식 우변에 $\\frac{3(k+1)}{2^{k+1}}$을 더하면 $$\\begin{aligned} 6 - \\frac{3k + 6}{2^k} + \\frac{3(k+1)}{2^{k+1}} &= 6 - \\frac{1}{2^k}\\left\\{(3k + 6) - \\frac{3(k+1)}{2}\\right\\} \\\\  &= 6 - \\frac{2(3k+6) - 3(k+1)}{2^{k+1}} = 6 - \\frac{3k + 9}{2^{k+1}} \\end{aligned}$$ 따라서 $f(k) = \\frac{3(k+1)}{2}$, $g(k) = 3k + 9$이다. $f(1) = 3$, $g(2) = 15$이므로 $f(1) \\times g(2) = 3 \\times 15 = 45$이다. 정답은 ④이다."
  },
  {
    "id": 23,
    "type": "객관식",
    "points": 4,
    "content": "자연수 $n$에 대하여 좌표평면 위의 두 점 $\\mathrm{A}_n(2n, 3\\sqrt{n})$, $\\mathrm{B}_n(4n, 3\\sqrt{n})$과 원점 $\\mathrm{O}$를 꼭짓점으로 하는 삼각형 $\\mathrm{A}_n\\mathrm{OB}_n$의 무게중심을 $\\mathrm{G}_n$, 선분 $\\overline{\\mathrm{O}\\mathrm{G}_n}$의 길이를 $a_n$이라 하자. $m \\le a_n < m + 1$을 만족시키는 정수 $m$에 대하여 수열 ${b_n}$의 일반항을 $b_n = a_n - m$이라 하자. $\\sum_{k=1}^{80} \\frac{b_k}{\\sqrt{k}}$의 값은?",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "②",
    "solution": "무게중심 $\\mathrm{G}_n$의 좌표는 $$\\mathrm{G}_n = \\left(\\frac{2n + 4n + 0}{3},\\ \\frac{3\\sqrt{n} + 3\\sqrt{n} + 0}{3}\\right) = (2n, 2\\sqrt{n})$$ 따라서 $a_n = \\overline{\\mathrm{O}\\mathrm{G}_n} = \\sqrt{4n^2 + 4n} = 2\\sqrt{n^2 + n}$이다. $(2n)^2 = 4n^2 < 4n^2 + 4n < 4n^2 + 4n + 1 = (2n + 1)^2$이므로 $2n < a_n < 2n + 1$, 즉 $m = 2n$이다. 그러므로 $b_n = 2\\sqrt{n^2 + n} - 2n$이고 $$\\frac{b_k}{\\sqrt{k}} = 2(\\sqrt{k + 1} - \\sqrt{k})$$ 따라서 망원합을 계산하면 $$\\sum_{k=1}^{80} \\frac{b_k}{\\sqrt{k}} = 2\\sum_{k=1}^{80}(\\sqrt{k+1} - \\sqrt{k}) = 2(\\sqrt{81} - 1) = 2(9 - 1) = 16$$ 따라서 정답은 ②이다."
  },
  {
    "id": 24,
    "type": "객관식",
    "points": 4,
    "content": "임의의 두 자연수 $m, n$에 대하여 함수 $f(x)$가 다음 조건을 만족시킨다.\n\n<조건> (가) $f(3) = 1$ (나) $f(m) - f(n) = f\\left(\\frac{m}{n}\\right)$\n\n$\\sum_{k=3}^{26} \\frac{f\\left(\\frac{k}{k+1}\\right)}{f(k)f(k+1)}$의 값은? (단, $f(k) \\ne 0\\ (k = 3, 4, \\ldots, 27)$)",
    "choices": [
      "$-\\frac{1}{6}$",
      "$-\\frac{1}{3}$",
      "$-\\frac{1}{2}$",
      "$-\\frac{5}{6}$",
      "$-\\frac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "조건 (나)에서 $m=k$, $n=k+1$을 대입하면 $f\\left(\\frac{k}{k+1}\\right) = f(k) - f(k+1)$이다. 따라서 $$\\frac{f\\left(\\frac{k}{k+1}\\right)}{f(k)f(k+1)} = \\frac{f(k) - f(k+1)}{f(k)f(k+1)} = \\frac{1}{f(k+1)} - \\frac{1}{f(k)}$$ 한편 조건 (가), (나)에서 $f(9) - f(3) = f(3) = 1 \\implies f(9) = 2$, $f(27) - f(3) = f(9) = 2 \\implies f(27) = 3$이다. 그러므로 구하는 합은 $$\\sum_{k=3}^{26} \\left(\\frac{1}{f(k+1)} - \\frac{1}{f(k)}\\right) = \\frac{1}{f(27)} - \\frac{1}{f(3)} = \\frac{1}{3} - 1 = -\\frac{2}{3}$$ 따라서 정답은 ⑤이다."
  },
  {
    "id": 25,
    "type": "객관식",
    "points": 4,
    "content": "중심이 $\\mathrm{O}_1$이고 반지름의 길이가 $1$인 원 $C_1$이 중심이 $\\mathrm{O}_2$이고 반지름의 길이가 $4$인 원 $C_2$에 내접하고 있다. 중심이 $\\mathrm{O}_3$인 원 $C_3$이 원 $C_1$과 외접하고 원 $C_2$에 내접할 때, $\\angle\\mathrm{O}_1\\mathrm{O}_3\\mathrm{O}_2$의 이등분선이 선분 $\\mathrm{O}_1\\mathrm{O}_2$와 만나는 점을 $\\mathrm{A}$라 하자. $\\overline{\\mathrm{O}_1\\mathrm{A}} = 2\\overline{\\mathrm{O}_2\\mathrm{A}}$일 때, 선분 $\\mathrm{O}_3\\mathrm{A}$의 길이는?",
    "choices": [
      "$\\frac{2\\sqrt{2}}{3}$",
      "$\\sqrt{2}$",
      "$\\frac{4\\sqrt{2}}{3}$",
      "$\\frac{5\\sqrt{2}}{3}$",
      "$2\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "$C_1$이 $C_2$에 내접하므로 $\\overline{\\mathrm{O}_1\\mathrm{O}_2} = 4 - 1 = 3$이다. $\\overline{\\mathrm{O}_1\\mathrm{A}} = 2\\overline{\\mathrm{O}_2\\mathrm{A}}$이므로 $\\overline{\\mathrm{O}_1\\mathrm{A}} = 2$, $\\overline{\\mathrm{O}_2\\mathrm{A}} = 1$이다. 각의 이등분선 정리에 의해 $\\overline{\\mathrm{O}_1\\mathrm{O}_3} : \\overline{\\mathrm{O}_2\\mathrm{O}_3} = 2 : 1$이고, $C_3$의 반지름을 $r$이라 하면 $$\\overline{\\mathrm{O}_1\\mathrm{O}_3} = 1 + r,\\quad \\overline{\\mathrm{O}_2\\mathrm{O}_3} = 4 - r \\implies \\overline{\\mathrm{O}_1\\mathrm{O}_3} + \\overline{\\mathrm{O}_2\\mathrm{O}_3} = 5$$ 따라서 $\\overline{\\mathrm{O}_1\\mathrm{O}_3} = \\frac{10}{3}$, $\\overline{\\mathrm{O}_2\\mathrm{O}_3} = \\frac{5}{3}$이다. $\\mathrm{O}_1(0, 0)$, $\\mathrm{O}_2(3, 0)$, $\\mathrm{A}(2, 0)$, $\\mathrm{O}_3(x, y)$라 두면 $$x^2 + y^2 = \\frac{100}{9},\\quad (x - 3)^2 + y^2 = \\frac{25}{9}$$ 두 식을 빼면 $6x - 9 = \\frac{75}{9} = \\frac{25}{3} \\implies x = \\frac{26}{9}$, $y^2 = \\frac{100}{9} - \\frac{676}{81} = \\frac{224}{81}$이다. 따라서 $$\\overline{\\mathrm{O}_3\\mathrm{A}}^2 = \\left(\\frac{26}{9} - 2\\right)^2 + \\frac{224}{81} = \\frac{64 + 224}{81} = \\frac{288}{81} = \\frac{32}{9} \\implies \\overline{\\mathrm{O}_3\\mathrm{A}} = \\frac{4\\sqrt{2}}{3}$$ 따라서 정답은 ③이다."
  },
  {
    "id": 26,
    "type": "객관식",
    "points": 4,
    "content": "자연수 $k$에 대하여 집합 $A_k$를 $$A_k = \\left\\{(a, b) \\mid \\log_a b = \\frac{k}{2},\\ a\\text{와 }b\\text{는 }2\\text{ 이상 }100\\text{ 이하의 자연수}\\right\\}$$ 라 할 때, $n(A_k) = 1$인 모든 자연수 $k$의 값의 합은?",
    "choices": [
      "$27$",
      "$28$",
      "$29$",
      "$30$",
      "$31$"
    ],
    "answer": "①",
    "solution": "$\\log_a b = \\frac{k}{2}$는 $a^k = b^2$과 동치이다. (1) $k$가 홀수일 때: 어떤 자연수 $c \\ge 2$에 대하여 $a = c^2$, $b = c^k$ 꼴이어야 한다. $c^2 \\le 100$에서 $2 \\le c \\le 10$이고, $c^k \\le 100$을 만족하는 $(c, k)$를 세면 $k=1$일 때 $9$개, $k=3$일 때 $3$개($c=2, 3, 4$), $k=5$일 때 $1$개($c=2$), $k \\ge 7$일 때 $0$개이다. 따라서 홀수 중에서는 $k = 5$만 $n(A_k) = 1$이다. (2) $k = 2t$($t$는 자연수)로 짝수일 때: $b = a^t \\le 100$ ($a \\ge 2$)이다. $t=1, 2, 3, 4, 5, 6$일 때 가능한 $a$의 개수는 각각 $99, 9, 3, 2, 1, 1$이고 $t \\ge 7$이면 $0$개이다. 따라서 짝수 중에서는 $t=5, 6$ 즉 $k = 10, 12$일 때 $n(A_k) = 1$이다. 그러므로 모든 자연수 $k$의 합은 $5 + 10 + 12 = 27$이고 정답은 ①이다."
  },
  {
    "id": 27,
    "type": "서답형",
    "points": 5,
    "content": "[서술형 1] 다음 물음에 답하시오. [총 5점] (1) $\\sin 60^\\circ \\times \\cos 30^\\circ$의 값을 구하시오. [2점] (2) $a > 0$일 때, $\\sqrt{\\frac{a^4 + a^6 + a^8 + a^{10}}{a^{-8} + a^{-10} + a^{-12} + a^{-14}}}$을 간단히 하시오. [3점]",
    "choices": [],
    "answer": "(1) $\\frac{3}{4}$, (2) $a^9$",
    "solution": "(1) $\\sin 60^\\circ \\times \\cos 30^\\circ = \\frac{\\sqrt{3}}{2} \\times \\frac{\\sqrt{3}}{2} = \\frac{3}{4}$ (2) 분자와 분모에서 공통인수를 묶어 약분하면 $$\\frac{a^4 + a^6 + a^8 + a^{10}}{a^{-8} + a^{-10} + a^{-12} + a^{-14}} = \\frac{a^4(1 + a^2 + a^4 + a^6)}{a^{-14}(1 + a^2 + a^4 + a^6)} = a^{18}$$ $a > 0$이므로 $\\sqrt{a^{18}} = a^9$이다."
  },
  {
    "id": 28,
    "type": "서답형",
    "points": 5,
    "content": "[서술형 2] 함수 $f(x) = a\\tan(bx + c) + d$가 다음 조건을 만족시킬 때, 상수 $a, b, c, d$에 대하여 $abcd$의 값을 구하시오. (단, $b > 0$, $-\\pi \\le c < 0$) [5점]\n\n<조건> (가) 최소 양의 주기가 $\\frac{\\pi}{3}$인 주기함수이다. (나) $f(x)$의 그래프는 $y = a\\tan bx$의 그래프를 $x$축의 방향으로 $\\frac{\\pi}{6}$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다. (다) $f\\left(\\frac{5}{18}\\pi\\right) = \\sqrt{3} - 2$",
    "choices": [],
    "answer": "$3\\pi$",
    "solution": "조건 (가)와 $b > 0$에서 $\\frac{\\pi}{b} = \\frac{\\pi}{3} \\implies b = 3$이다. 조건 (나)에서 $$f(x) = a\\tan\\left\\{3\\left(x - \\frac{\\pi}{6}\\right)\\right\\} - 2 = a\\tan\\left(3x - \\frac{\\pi}{2}\\right) - 2$$ 이므로 $d = -2$이고, $-\\pi \\le c < 0$ 범위에서 $c = -\\frac{\\pi}{2}$이다. 조건 (다)에서 $$f\\left(\\frac{5\\pi}{18}\\right) = a\\tan\\left(\\frac{5\\pi}{6} - \\frac{\\pi}{2}\\right) - 2 = a\\tan\\frac{\\pi}{3} - 2 = \\sqrt{3}a - 2 = \\sqrt{3} - 2$$ 이므로 $a = 1$이다. 따라서 $abcd = 1 \\cdot 3 \\cdot \\left(-\\frac{\\pi}{2}\\right) \\cdot (-2) = 3\\pi$이다."
  },
  {
    "id": 29,
    "type": "서답형",
    "points": 5,
    "content": "[서술형 3] 수열 ${a_n}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 3n^2 - 2n + 4$일 때, 일반항 $a_n$과 $a_6 - a_1$의 값을 구하시오. (단, $a_n$과 $S_n$ 사이의 관계를 이용하여 풀이 과정을 작성할 것) [5점]",
    "choices": [],
    "answer": "$a_1 = 5,\\ a_n = 6n - 5\\ (n \\ge 2)$, $a_6 - a_1 = 26$",
    "solution": "$a_1 = S_1 = 3(1)^2 - 2(1) + 4 = 5$이다. $n \\ge 2$일 때 $$a_n = S_n - S_{n-1} = (3n^2 - 2n + 4) - {3(n-1)^2 - 2(n-1) + 4} = 6n - 5$$ ($n=1$을 대입하면 $1 \\ne a_1$이므로 $n \\ge 2$로 구분한다.) 따라서 $a_6 = 6 \\cdot 6 - 5 = 31$이므로 $a_6 - a_1 = 31 - 5 = 26$이다."
  },
  {
    "id": 30,
    "type": "서답형",
    "points": 5,
    "content": "[서술형 4] 등차수열 ${a_n}$이 다음 조건을 모두 만족시킨다.\n\n<조건> (가) $a_8 = 0$ (나) 모든 자연수 $n$에 대하여 $a_{n+1} > a_n$이다. (다) $a_4 a_{12} = -64$\n\n수열 ${a_n}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $S_n$의 최솟값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-56$",
    "solution": "등차수열 ${a_n}$의 공차를 $d$라 하면 조건 (나)에 의해 $d > 0$이다. 조건 (가)에서 $a_8 = 0$이므로 $a_n = (n - 8)d$이다. 조건 (다)에서 $a_4 = -4d$, $a_{12} = 4d$이므로 $$(-4d)(4d) = -16d^2 = -64 \\implies d^2 = 4 \\implies d = 2$$ 따라서 $a_n = 2(n - 8)$이고, $n = 1, 2, \\ldots, 7$에서 $a_n < 0$, $a_8 = 0$, $n \\ge 9$에서 $a_n > 0$이다. 그러므로 $S_n$의 최솟값은 $n=7$ 또는 $n=8$일 때 $$S_7 = \\sum_{k=1}^{7} 2(k - 8) = 2\\left(\\frac{7 \\cdot 8}{2} - 56\\right) = 2(28 - 56) = -56$$"
  }
];
