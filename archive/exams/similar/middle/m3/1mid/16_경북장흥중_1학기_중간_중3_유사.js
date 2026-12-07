window.examMeta = {
  "stem": "16_경북장흥중_1학기_중간_중3_유사",
  "source": "16_경북장흥중_1학기_중간_중3_수학.js",
  "curriculum": "2009",
  "grade": "중3",
  "semester": "1학기 중간",
  "totalQuestions": 24,
  "totalScore": 100,
  "intakeStatus": "MATH_REVIEW_ONLY",
  "imported": false
};
window.questionBank = [
  {
    "id": 1,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "다음 중 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{(-3)^2} = -3$",
      "$\\sqrt{\\dfrac{1}{16}} = \\dfrac{1}{2}$",
      "$-\\sqrt{0.\\dot{1}} = -\\dfrac{1}{3}$",
      "$(-5)^2$의 제곱근은 $\\pm\\sqrt{5}$이다.",
      "$0.9$의 양의 제곱근은 $0.3$이다."
    ],
    "answer": "③",
    "solution": "① $\\sqrt{(-3)^2} = 3 \\neq -3$ (거짓) ② $\\sqrt{\\dfrac{1}{16}} = \\dfrac{1}{4} \\neq \\dfrac{1}{2}$ (거짓) ③ $0.\\dot{1} = \\frac{1}{9}$이므로 $-\\sqrt{0.\\dot{1}} = -\\sqrt{\\frac{1}{9}} = -\\frac{1}{3}$이다. (참) ④ $(-5)^2 = 25$의 제곱근은 $\\pm 5$이다. (거짓) ⑤ $0.3^2 = 0.09 \\neq 0.9$이므로 거짓이다."
  },
  {
    "id": 2,
    "type": "객관식",
    "questionType": "객관식",
    "points": 5,
    "content": "자연수 $n$에 대하여 $\\langle n\\rangle$은 $\\sqrt{n}$과 가장 가까운 정수라고 할 때, $\\langle 1\\rangle + \\langle 2\\rangle + \\langle 3\\rangle + \\cdots + \\langle 12\\rangle$의 값을 구하면? [5점]",
    "choices": [
      "$25$",
      "$26$",
      "$27$",
      "$28$",
      "$29$"
    ],
    "answer": "④",
    "solution": "반올림 경계 $1.5^2 = 2.25$, $2.5^2 = 6.25$, $3.5^2 = 12.25$를 기준으로 구간을 나눈다.\n\n- $n = 1, 2$: $n < 2.25$이므로 $\\langle 1\\rangle = \\langle 2\\rangle = 1$ ($2$개)  \n- $n = 3, 4, 5, 6$: $2.25 < n < 6.25$이므로 $\\langle 3\\rangle = \\cdots = \\langle 6\\rangle = 2$ ($4$개)  \n- $n = 7, 8, 9, 10, 11, 12$: $6.25 < n < 12.25$이므로 $\\langle 7\\rangle = \\cdots = \\langle 12\\rangle = 3$ ($6$개) 따라서 합은 $1 \\times 2 + 2 \\times 4 + 3 \\times 6 = 2 + 8 + 18 = 28$이므로 정답은 ④이다."
  },
  {
    "id": 3,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "다음 중 무리수인 것을 모두 고르면? [4점]\n\n|  |  |  |\n| :---- | :---- | :---- |\n| ㉠ $\\pi$ | ㉡ $\\sqrt{16}$ | ㉢ $-\\sqrt{0.2}$ |\n| ㉣ $\\sqrt{\\dfrac{1}{9}}$ | ㉤ $6 - \\sqrt{9}$ | ㉥ $2 + \\sqrt{12}$ |",
    "choices": [
      "㉠, ㉥",
      "㉡, ㉣",
      "㉡, ㉢, ㉥",
      "㉠, ㉢, ㉥",
      "㉠, ㉢, ㉤, ㉥"
    ],
    "answer": "④",
    "solution": "㉠ $\\pi$ (무리수), ㉡ $\\sqrt{16} = 4$ (유리수), ㉢ $-\\sqrt{0.2} = -\\frac{1}{\\sqrt{5}}$ (무리수), ㉣ $\\sqrt{\\frac{1}{9}} = \\frac{1}{3}$ (유리수), ㉤ $6 - \\sqrt{9} = 3$ (유리수), ㉥ $2 + \\sqrt{12} = 2 + 2\\sqrt{3}$ (무리수). 따라서 무리수인 것은 ④ ㉠, ㉢, ㉥이다."
  },
  {
    "id": 4,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "$\\sqrt{a^2} = -a$, $\\sqrt{(-b)^2} = b$일 때, $a - \\sqrt{(-a)^2} + \\sqrt{9b^2}$을 간단히 하면? (단, $ab \\neq 0$) [4점]",
    "choices": [
      "$-3b$",
      "$3b$",
      "$2a + 3b$",
      "$2a - 3b$",
      "$2a + 9b$"
    ],
    "answer": "③",
    "solution": "$ab \\neq 0$이고 $\\sqrt{a^2} = -a$, $\\sqrt{(-b)^2} = b$이므로 $a < 0$, $b > 0$이다. $-a > 0$, $3b > 0$이므로 $\\quad \\sqrt{(-a)^2} = |-a| = -a, \\quad \\sqrt{9b^2} = |3b| = 3b$ 따라서 $a - (-a) + 3b = 2a + 3b$이므로 정답은 ③이다."
  },
  {
    "id": 5,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "수직선 위에 $A(1)$, $B(3)$이 있다. $P$는 $B$에서 왼쪽으로 $\\sqrt{1^2+2^2}$만큼, $Q$는 $A$에서 오른쪽으로 같은 거리만큼 떨어져 있다. $P,Q$에 대응하는 수를 각각 $a,b$라 할 때, $a+b$는? [4점]",
    "choices": [
      "$4$",
      "$2+\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$4+\\sqrt{5}$",
      "$2+2\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "$a=3-\\sqrt5$, $b=1+\\sqrt5$이므로 $a+b=4$이다.",
    "solutionImage": "assets/images/16_경북장흥중_1학기_중간_중3_유사/q05-solution.svg",
    "solutionImageAlt": "서로 다른 방향으로 √5만큼 움직인다. B에서 왼쪽으로 가면 P, A에서 오른쪽으로 가면 Q이다.",
    "solutionImageCaption": "서로 다른 방향으로 √5만큼 움직인다. B에서 왼쪽으로 가면 P, A에서 오른쪽으로 가면 Q이다."
  },
  {
    "id": 6,
    "type": "객관식",
    "questionType": "객관식",
    "points": 5,
    "content": "$\\sqrt{20a}$의 값이 자연수가 되게 하는 두 자리 자연수 $a$의 개수는? [5점]",
    "choices": [
      "$4$개",
      "$3$개",
      "$2$개",
      "$1$개",
      "$0$개"
    ],
    "answer": "②",
    "solution": "$20a = 2^2 \\times 5 \\times a$이므로 $\\sqrt{20a}$가 자연수가 되려면 $a = 5k^2$ ($k$는 자연수) 꼴이어야 한다. $10 \\le 5k^2 \\le 99$를 만족하는 자연수 $k$를 구하면\n\n- $k = 1$: $a = 5$ (한 자리 수 제외)  \n- $k = 2$: $a = 20$  \n- $k = 3$: $a = 45$  \n- $k = 4$: $a = 80$  \n- $k = 5$: $a = 125$ (세 자리 수 제외) 따라서 구하는 개수는 ② $3$개이다."
  },
  {
    "id": 7,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "다음 중 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{15} > 4$",
      "$1 - \\sqrt{3} > 0$",
      "$3 + \\sqrt{7} < \\sqrt{5} + \\sqrt{7}$",
      "$6 > \\sqrt{26} + 1$",
      "$\\sqrt{180} < \\sqrt{48} + 4\\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "① $4 = \\sqrt{16} > \\sqrt{15}$ (거짓) ② $1 < \\sqrt{3}$이므로 $1 - \\sqrt{3} < 0$ (거짓) ③ 양변에서 $\\sqrt{7}$을 빼면 $3 < \\sqrt{5}$인데 $3 = \\sqrt{9} > \\sqrt{5}$ (거짓) ④ 양변에서 $1$을 빼면 $5 > \\sqrt{26}$인데 $5 = \\sqrt{25} < \\sqrt{26}$ (거짓) ⑤ $\\sqrt{180} = 6\\sqrt{5}$, $\\sqrt{48} = 4\\sqrt{3}$이므로 좌변에서 우변을 빼면 $\\quad 6\\sqrt{5} - (4\\sqrt{3} + 4\\sqrt{5}) = 2\\sqrt{5} - 4\\sqrt{3} = \\sqrt{20} - \\sqrt{48} < 0$ 따라서 $\\sqrt{180} < \\sqrt{48} + 4\\sqrt{5}$는 참이므로 정답은 ⑤이다."
  },
  {
    "id": 8,
    "type": "객관식",
    "questionType": "객관식",
    "points": 3,
    "content": "$\\sqrt{\\dfrac{75}{2}} \\times \\sqrt{\\dfrac{8}{15}} \\div \\sqrt{2}$을 계산하면? [3점]",
    "choices": [
      "$\\sqrt{10}$",
      "$2\\sqrt{10}$",
      "$3\\sqrt{10}$",
      "$4\\sqrt{10}$",
      "$5\\sqrt{10}$"
    ],
    "answer": "①",
    "solution": "하나의 근호 안으로 모아 역수의 곱셈으로 바꾸어 약분하면 $\\quad \\sqrt{\\frac{75}{2} \\times \\frac{8}{15} \\times \\frac{1}{2}} = \\sqrt{5 \\times 2} = \\sqrt{10}$ 따라서 정답은 ①이다."
  },
  {
    "id": 9,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "아래 주어진 표는 제곱근표의 일부분이다. 이를 이용하여 제곱근을 소수로 나타낼 때, 옳은 것은? [4점]\n\n제곱근표\n\n| 수 | 0 | 1 | 2 | 3 |\n| :---: | :---: | :---: | :---: | :---: |\n| 2.2 | 1.483 | 1.487 | 1.490 | 1.493 |\n| 2.3 | 1.517 | 1.520 | 1.523 | 1.526 |\n| $\\vdots$ | $\\vdots$ | $\\vdots$ | $\\vdots$ | $\\vdots$ |\n| 3.1 | 1.761 | 1.764 | 1.766 | 1.769 |",
    "choices": [
      "$\\sqrt{2.32} \\fallingdotseq 1.517$",
      "$\\sqrt{3.13} \\fallingdotseq 1.766$",
      "$\\sqrt{0.221} \\fallingdotseq 0.1487$",
      "$\\sqrt{233} \\fallingdotseq 15.26$",
      "$\\sqrt{0.031} \\fallingdotseq 0.01761$"
    ],
    "answer": "④",
    "solution": "① 표에서 $\\sqrt{2.32} \\fallingdotseq 1.523$이다. (거짓) ② 표에서 $\\sqrt{3.13} \\fallingdotseq 1.769$이다. (거짓) ③ $\\sqrt{0.0221} = \\frac{\\sqrt{2.21}}{10} \\fallingdotseq 0.1487$이므로 $\\sqrt{0.221}$과 다르다. (거짓) ④ $\\sqrt{233} = \\sqrt{2.33 \\times 100} = 10\\sqrt{2.33} \\fallingdotseq 10 \\times 1.526 = 15.26$이다. (참) ⑤ $\\sqrt{0.031} = \\frac{\\sqrt{3.10}}{10} \\fallingdotseq 0.1761$이다. (거짓)"
  },
  {
    "id": 10,
    "type": "객관식",
    "questionType": "객관식",
    "points": 3,
    "content": "$\\sqrt{20} - \\sqrt{5} + \\sqrt{80} - 3\\sqrt{5}$을 계산하면? [3점]",
    "choices": [
      "$4\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$\\sqrt{5}$",
      "$-\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{20} = 2\\sqrt{5}$, $\\sqrt{80} = 4\\sqrt{5}$이므로 $\\quad 2\\sqrt{5} - \\sqrt{5} + 4\\sqrt{5} - 3\\sqrt{5} = (2 - 1 + 4 - 3)\\sqrt{5} = 2\\sqrt{5}$ 따라서 정답은 ③이다."
  },
  {
    "id": 11,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "$x = \\dfrac{3}{\\sqrt{7} + 2}$일 때, $x^2 + 4x - 2$의 값을 구하면? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$x$의 분모를 유리화하면 $\\quad x = \\frac{3(\\sqrt{7} - 2)}{(\\sqrt{7} + 2)(\\sqrt{7} - 2)} = \\frac{3(\\sqrt{7} - 2)}{7 - 4} = \\sqrt{7} - 2$ $x + 2 = \\sqrt{7}$의 양변을 제곱하면 $x^2 + 4x + 4 = 7 \\implies x^2 + 4x = 3$이다. 따라서 $x^2 + 4x - 2 = 3 - 2 = 1$이므로 정답은 ①이다."
  },
  {
    "id": 12,
    "type": "객관식",
    "questionType": "객관식",
    "points": 3,
    "content": "$\\sqrt{2} = a$, $\\sqrt{7} = b$라고 할 때, $\\sqrt{126}$을 $a$, $b$를 사용하여 나타내어라. [3점]",
    "choices": [
      "$ab$",
      "$3ab$",
      "$\\sqrt{3}ab$",
      "$ab^2$",
      "$a^2b$"
    ],
    "answer": "②",
    "solution": "$126 = 9 \\times 14 = 3^2 \\times 2 \\times 7$이므로 $\\quad \\sqrt{126} = \\sqrt{3^2 \\times 2 \\times 7} = 3\\sqrt{2}\\sqrt{7} = 3ab$ 따라서 정답은 ②이다."
  },
  {
    "id": 13,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "가로의 길이가 $(\\sqrt{3} + \\sqrt{6}),\\mathrm{cm}$, 세로의 길이가 $\\sqrt{3},\\mathrm{cm}$, 높이가 $\\sqrt{6},\\mathrm{cm}$인 직육면체의 겉넓이를 구하면? [4점]",
    "choices": [
      "$9 + 9\\sqrt{2}$",
      "$12 + 18\\sqrt{2}$",
      "$18 + 12\\sqrt{2}$",
      "$18 + 15\\sqrt{2}$",
      "$18 + 18\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "세 쌍의 마주보는 면의 넓이를 각각 구하면\n\n- $(\\sqrt{3} + \\sqrt{6}) \\times \\sqrt{3} = 3 + \\sqrt{18} = 3 + 3\\sqrt{2}$  \n- $\\sqrt{3} \\times \\sqrt{6} = \\sqrt{18} = 3\\sqrt{2}$  \n- $(\\sqrt{3} + \\sqrt{6}) \\times \\sqrt{6} = \\sqrt{18} + 6 = 6 + 3\\sqrt{2}$ 세 면의 넓이의 합은 $(3 + 6) + (3\\sqrt{2} + 3\\sqrt{2} + 3\\sqrt{2}) = 9 + 9\\sqrt{2}$이므로 직육면체의 겉넓이는 $2(9 + 9\\sqrt{2}) = 18 + 18\\sqrt{2}$이다."
  },
  {
    "id": 14,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "다음 중 $a^3 - 3a^2 - 10a$의 인수가 아닌 것은? [4점]",
    "choices": [
      "$a$",
      "$a + 2$",
      "$a - 5$",
      "$a^2 + 2$",
      "$a^2 - 3a - 10$"
    ],
    "answer": "④",
    "solution": "공통인수 $a$로 묶은 뒤 이차식을 인수분해하면 $\\quad a^3 - 3a^2 - 10a = a(a^2 - 3a - 10) = a(a - 5)(a + 2)$ 따라서 $a^2 + 2$는 인수가 아니므로 정답은 ④이다."
  },
  {
    "id": 15,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "$x = 2 + \\sqrt{5}$, $y = 2 - \\sqrt{5}$일 때, $x^2 - y^2$의 값을 구하면? [4점]",
    "choices": [
      "$12\\sqrt{5}$",
      "$8\\sqrt{5}$",
      "$4+4\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$-8\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$x + y = (2 + \\sqrt{5}) + (2 - \\sqrt{5}) = 4$, $x - y = (2 + \\sqrt{5}) - (2 - \\sqrt{5}) = 2\\sqrt{5}$이므로 $\\quad x^2 - y^2 = (x + y)(x - y) = 4 \\times 2\\sqrt{5} = 8\\sqrt{5}$ 따라서 정답은 ②이다."
  },
  {
    "id": 16,
    "type": "객관식",
    "questionType": "객관식",
    "points": 3,
    "content": "$3x^2 + 10x - 8 = (x + a)(bx + c)$일 때, $a + b + c$의 값을 구하면? (단, $a,b,c$는 정수이다.) [3점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$3x^2 + 10x - 8 = (x + 4)(3x - 2)$이므로 $a = 4$, $b = 3$, $c = -2$이다. 따라서 $a + b + c = 4 + 3 + (-2) = 5$이므로 정답은 ③이다."
  },
  {
    "id": 17,
    "type": "객관식",
    "questionType": "객관식",
    "points": 5,
    "content": "$3^6 - 1$의 약수의 개수를 구하면? [5점]",
    "choices": [
      "$6$개",
      "$8$개",
      "$12$개",
      "$14$개",
      "$16$개"
    ],
    "answer": "⑤",
    "solution": "합차공식을 적용하면 $\\quad 3^6 - 1 = (3^3)^2 - 1^2 = (3^3 + 1)(3^3 - 1) = 28 \\times 26$ 각 수를 소인수분해하면 $28 = 2^2 \\times 7$, $26 = 2 \\times 13$이므로 $\\quad 3^6 - 1 = 2^3 \\times 7^1 \\times 13^1$ 따라서 양의 약수의 개수는 $(3 + 1)(1 + 1)(1 + 1) = 4 \\times 2 \\times 2 = 16$개이다."
  },
  {
    "id": 18,
    "type": "객관식",
    "questionType": "객관식",
    "points": 5,
    "content": "$100$개의 다항식 $x^2 - 11x + 1$, $x^2 - 11x + 2$, $x^2 - 11x + 3$, $\\cdots$, $x^2 - 11x + 100$ 중에서 일차항의 계수와 상수항이 모두 정수인 두 일차식의 곱으로 인수분해 되는 다항식의 개수를 구하면? [5점]",
    "choices": [
      "$5$개",
      "$6$개",
      "$7$개",
      "$8$개",
      "$10$개"
    ],
    "answer": "①",
    "solution": "$x^2 - 11x + k = (x - \\alpha)(x - \\beta)$로 인수분해된다고 하면 $\\alpha + \\beta = 11$, $\\alpha\\beta = k > 0$이다. $\\alpha, \\beta$는 모두 자연수이므로 $\\alpha \\le \\beta$인 순서쌍 $(\\alpha, \\beta)$와 $k$의 값은 다음과 같다.\n\n- $(1, 10) \\to 10$, $(2, 9) \\to 18$, $(3, 8) \\to 24$, $(4, 7) \\to 28$, $(5, 6) \\to 30$ 모든 $k$가 $1 \\le k \\le 100$에 포함되므로 개수는 ① $5$개이다."
  },
  {
    "id": 19,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "$(3x - 1)(3x + 2) = (a + 2)^2 x^2 + 5$가 $x$에 관한 이차방정식이 되도록 하는 $a$의 값의 조건을 구하면? [4점]",
    "choices": [
      "$a \\neq 1, a \\neq 5$",
      "$a \\neq -5, a \\neq 1$",
      "$a \\neq -2, a \\neq 5$",
      "$a \\neq -2$",
      "$a \\neq 5$"
    ],
    "answer": "②",
    "solution": "좌변을 전개해 모든 항을 좌변으로 이항하면 $\\quad (9x^2 + 3x - 2) - (a + 2)^2 x^2 - 5 = 0$ $\\quad {9 - (a + 2)^2}x^2 + 3x - 7 = 0$ 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로 $\\quad 9 - (a + 2)^2 \\neq 0 \\implies (a + 2)^2 \\neq 9 \\implies a + 2 \\neq \\pm 3$ 따라서 $a \\neq -5, a \\neq 1$이므로 정답은 ②이다."
  },
  {
    "id": 20,
    "type": "객관식",
    "questionType": "객관식",
    "points": 4,
    "content": "이차방정식 $x^2 + kx + 25 = 0$이 중근을 가질 때, $k$의 값을 구하면? [4점]",
    "choices": [
      "$\\pm 5$",
      "$\\pm 8$",
      "$\\pm 9$",
      "$\\pm 20$",
      "$\\pm 10$"
    ],
    "answer": "⑤",
    "solution": "좌변이 완전제곱식이 되어야 하므로 $\\left(\\frac{k}{2}\\right)^2 = 25 \\implies k^2 = 100 \\implies k = \\pm 10$이다. 따라서 정답은 ⑤이다."
  },
  {
    "id": 21,
    "type": "서술형",
    "questionType": "서술형",
    "points": 5,
    "content": "【서술형1】 ① $\\sqrt{2017^2 + 1}$의 소수부분을 $a$ ($1$점), ② $\\sqrt{2017^2 - 2 \\times 2017}$의 정수부분을 $b$ ($2$점)라 할 때, ③ $\\dfrac{1 - ab}{a}$의 정수부분 ($2$점)을 구하시오. [5점]",
    "choices": [],
    "answer": "① $a = \\sqrt{2017^2 + 1} - 2017$ / ② $b = 2015$ / ③ $2019$",
    "solution": "① $2017^2 < 2017^2 + 1 < 2018^2$이므로 정수부분은 $2017$, 소수부분은 $a = \\sqrt{2017^2 + 1} - 2017$이다. [1점] ② $(2017 - 2)^2 = 2017^2 - 4 \\times 2017 + 4 < 2017^2 - 2 \\times 2017 < (2017 - 1)^2$이므로 $\\quad 2015 < \\sqrt{2017^2 - 2 \\times 2017} < 2016 \\implies b = 2015$ [2점] ③ $\\frac{1 - ab}{a} = \\frac{1}{a} - b$에서 $\\frac{1}{a} = \\frac{1}{\\sqrt{2017^2 + 1} - 2017} = \\sqrt{2017^2 + 1} + 2017$이므로 $\\quad \\frac{1 - ab}{a} = (\\sqrt{2017^2 + 1} + 2017) - 2015 = \\sqrt{2017^2 + 1} + 2$ $2017 < \\sqrt{2017^2 + 1} < 2018$에서 $2019 < \\frac{1 - ab}{a} < 2020$이므로 정수부분은 $2019$이다. [2점]"
  },
  {
    "id": 22,
    "type": "서술형",
    "questionType": "서술형",
    "points": 5,
    "content": "【서술형2】 $\\sqrt{27} - \\dfrac{6}{\\sqrt{3}} + \\sqrt{48}$을 계산하시오. [5점]",
    "choices": [],
    "answer": "$5\\sqrt{3}$",
    "solution": "$\\sqrt{27} = 3\\sqrt{3}$, $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$, $\\sqrt{48} = 4\\sqrt{3}$이므로 $\\quad \\sqrt{27} - \\frac{6}{\\sqrt{3}} + \\sqrt{48} = 3\\sqrt{3} - 2\\sqrt{3} + 4\\sqrt{3} = 5\\sqrt{3}$"
  },
  {
    "id": 23,
    "type": "서술형",
    "questionType": "서술형",
    "points": 5,
    "content": "【서술형3】 두 다항식 $a^2b - ab^2 - a + b$와 $(a - b)(b - c) - (a + c)(b - a)$를 ① 각각 인수분해(각 $2$점)하고 ② 두 다항식에 공통으로 들어 있는 인수($1$점)를 구하시오. [5점]",
    "choices": [],
    "answer": "① $(a - b)(ab - 1)$, $(a - b)(a + b)$ / ② $a - b$",
    "solution": "① 첫 번째 다항식: $a^2b - ab^2 - a + b = ab(a - b) - (a - b) = (a - b)(ab - 1)$ [2점] 두 번째 다항식: $b - a = -(a - b)$이므로 $\\quad (a - b)(b - c) + (a + c)(a - b) = (a - b){(b - c) + (a + c)} = (a - b)(a + b)$ [2점] ② 두 다항식에 공통으로 들어 있는 인수는 $a - b$이다. [1점]"
  },
  {
    "id": 24,
    "type": "서술형",
    "questionType": "서술형",
    "points": 5,
    "content": "【서술형4】 한 변의 길이가 $r\\,\\mathrm{m}$인 정사각형 모양의 공원 주변에 폭이 $2a\\,\\mathrm{m}$인 산책로가 있다. 바깥 경계도 공원과 변이 평행한 정사각형이다. 안팎 경계의 대응하는 변에서 같은 거리에 있는 정사각형의 둘레를 $l\\,\\mathrm{m}$라고 할 때, ① $l$을 $a$, $r$을 사용하여 나타내고($3$점), ② 이 산책로의 넓이를 $a$, $l$을 사용하여 나타내시오.($2$점) [5점]",
    "choices": [],
    "answer": "① $l = 4r + 8a$ (또는 $4(r + 2a)$) / ② $2al$",
    "solution": "① 산책로의 한가운데를 지나는 정사각형의 한 변의 길이는 $r + 2 \\times a = r + 2a$이다. 따라서 둘레의 길이는 $l = 4(r + 2a) = 4r + 8a$이다. [3점] ② 바깥쪽 큰 정사각형의 한 변의 길이는 $r + 4a$이므로 산책로의 넓이 $S$는 $\\quad S = (r + 4a)^2 - r^2 = {(r + 4a) + r}{(r + 4a) - r} = (2r + 4a) \\times 4a = 2a \\times 4(r + 2a) = 2al$ [2점]",
    "solutionImage": "assets/images/16_경북장흥중_1학기_중간_중3_유사/q24-solution.svg",
    "solutionImageAlt": "공원의 경계에서 양쪽으로 a m씩 넓히면 산책로 가운데의 점선 한 변이 r+2a m가 된다.",
    "solutionImageCaption": "공원의 경계에서 양쪽으로 a m씩 넓히면 산책로 가운데의 점선 한 변이 r+2a m가 된다."
  }
];
