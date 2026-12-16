window.examData = {
  title: "19_부산사직여중_1학기_중간_중2_수학",
  questions: [
    {
      id: 1,
      question: "순환소수 $x=1.858585\\cdots$을 분수로 나타낼 때 이용할 수 있는 가장 간단한 식은?",
      choices: [
        "$1000x-100x$",
        "$1000x-x$",
        "$100x-10x$",
        "$100x-x$",
        "$10x-x$"
      ],
      answer: "④",
      solution: "순환마디가 $85$로 두 자리이다. $100x=185.8585\\cdots$에서 $x$를 빼면 소수 부분이 없어져 $100x-x=184$가 된다."
    },
    {
      id: 2,
      question: "분수 $\\frac{7}{2^3\\times 5\\times \\square}$을 소수로 나타내면 순환소수가 된다고 한다. $\\square$ 안의 수로 적당한 것은?",
      choices: [
        "7",
        "14",
        "21",
        "28",
        "35"
      ],
      answer: "③",
      solution: "분자를 약분한 뒤 분모에 $2,5$ 이외의 소인수가 남아야 한다. $21=3\\times7$을 넣으면 $7$을 약분해도 분모에 $3$이 남는다."
    },
    {
      id: 3,
      question: "순환소수 $0.1\\dot{9}\\dot{3}$를 기약분수로 나타내면 $\\frac{b}{a}$일 때, $a-b$의 값은?",
      choices: [
        "133",
        "163",
        "197",
        "205",
        "253"
      ],
      answer: "①",
      solution: "$x=0.193939\\cdots$라 하면 $1000x-10x=193-1=192$이다. $x=\\dfrac{192}{990}=\\dfrac{32}{165}$이므로 $a-b=165-32=133$이다."
    },
    {
      id: 4,
      question: "$\\frac{16}{45}=A+0.\\dot{1}$이다. $A$를 순환소수로 나타내면?",
      choices: [
        "$0.2\\dot{3}$",
        "$0.2\\dot{4}$",
        "$0.2\\dot{5}$",
        "$0.2\\dot{6}$",
        "$0.2\\dot{7}$"
      ],
      answer: "②",
      solution: "$0.\\dot1=\\dfrac19$이므로 $A=\\dfrac{16}{45}-\\dfrac19=\\dfrac{11}{45}=0.2444\\cdots=0.2\\dot4$이다."
    },
    {
      id: 5,
      question: "옳은 것을 모두 고르면? (정답 2개)",
      choices: [
        "모든 유리수는 유한소수이다.",
        "모든 순환소수는 유리수이다.",
        "무한소수는 모두 분수로 나타낼 수 있다.",
        "순환소수 중에는 유리수가 아닌 수도 있다.",
        "유한소수로 나타낼 수 없는 분수는 모두 순환소수로 나타낼 수 있다."
      ],
      answer: "②, ⑤",
      solution: "순환소수는 분수로 나타낼 수 있으므로 유리수이다. 분수를 소수로 나타내면 유한소수가 되거나 나머지가 반복되어 순환소수가 된다. 반면 순환하지 않는 무한소수는 유리수가 아니다. 따라서 ②, ⑤이다.",
      "solutionImage": "assets/images/19_부산사직여중_1학기_중간_중2_수학/q5-solution.svg",
      "solutionImageAlt": "해설 그림: 가로선 위에 순환소수 0.333..., 유한소수 0.5, 무리수 π가 왼쪽부터 놓여 있고, 앞의 두 수 아래에 유리수라는 묶음 표시가 있다.",
      "solutionImageCaption": "순환소수는 모두 분수로 나타낼 수 있으므로 유리수이다. 유한소수로 나타낼 수 없는 분수도 모두 순환소수로 나타낼 수 있다. 모든 유리수가 유한소수인 것은 아니고, 무한소수 중에는 순환소수가 아닌 무리수도 있다. 따라서 답은 ②, ⑤이다.",
      "solutionImageSize": "full",
      "solutionImageScale": 90
    },
    {
      id: 6,
      question: "분수 $\\frac{9}{250}$는 $\\frac{a}{10^n}$의 꼴로 고쳐서 유한소수로 나타낼 수 있다. 이때 $a+n$의 최솟값을 구하면? (단, $a, n$은 자연수)",
      choices: [
        "20",
        "25",
        "28",
        "30",
        "39"
      ],
      answer: "⑤",
      solution: "$250=2\\cdot5^3$이므로 분모가 $10$의 거듭제곱이 되려면 최소 $4$를 곱해야 한다. $\\dfrac9{250}=\\dfrac{36}{10^3}$이므로 최솟값은 $36+3=39$이다."
    },
    {
      id: 7,
      question: "계산이 옳은 것은?",
      choices: [
        "$\\left(-\\frac{b^3}{a^2}\\right)^4 = \\frac{b^7}{a^6}$",
        "$a^6\\div a^5\\div a = a$",
        "$(a^2)^3 \\div (a^3)^5 = a^9$",
        "$\\frac{a^4+a^4}{a^2+a^2+a^2+a^2} = \\frac{a^2}{2}$",
        "$(-x^2)^3 \\times (-x^4)^2 = x^{14}$"
      ],
      answer: "④",
      solution: "④의 좌변은 $\\dfrac{2a^4}{4a^2}=\\dfrac{a^2}2$이다. 나머지 좌변은 차례로 ① $\\dfrac{b^{12}}{a^8}$, ② $1$, ③ $\\dfrac1{a^9}$, ⑤ $-x^{14}$이다."
    },
    {
      id: 8,
      question: "직육면체의 밑면의 가로, 세로의 길이가 각각 $6a^2\\text{cm}, 2ab^2\\text{cm}$이고, 부피가 $72a^5b^5\\text{cm}^3$일 때, 높이를 구하면?",
      choices: [
        "$2ab^2\\text{cm}$",
        "$6ab^3\\text{cm}$",
        "$6a^2b^3\\text{cm}$",
        "$12ab^3\\text{cm}$",
        "$12a^2b^3\\text{cm}$"
      ],
      answer: "③",
      solution: "밑넓이는 $6a^2\\cdot2ab^2=12a^3b^2$이다. 부피를 밑넓이로 나누면 높이는 $\\dfrac{72a^5b^5}{12a^3b^2}=6a^2b^3\\,\\mathrm{cm}$이다."
    },
    {
      id: 9,
      question: "$\\frac{12x^2-9xy}{-3x}-\\frac{8y^2-4xy}{2y}$를 계산하면?",
      choices: [
        "$-2x-y$",
        "$-2x+y$",
        "$2x-7y$",
        "$2x+y$",
        "$6x-y$"
      ],
      answer: "①",
      solution: "각 항을 분모로 나누어 정리하면 $(-4x+3y)-(4y-2x)=-2x-y$이다."
    },
    {
      id: 10,
      question: "$-3x(x+2y+7)$을 전개한 식의 $x^2$의 계수와 $5x(-x+2y+4)$를 전개한 식의 $xy$의 계수의 합을 구하면?",
      choices: [
        "$-11$",
        "$-6$",
        "2",
        "7",
        "12"
      ],
      answer: "④",
      solution: "첫 식에서 $x^2$항은 $-3x^2$, 둘째 식에서 $xy$항은 $10xy$이다. 계수의 합은 $-3+10=7$이다."
    },
    {
      id: 11,
      question: "다음 계산 과정에서 (가)에 알맞은 식을 구하면?<br><div class=\"passage-box\" style=\"border: 1px solid #333; padding: 12px; margin: 8px 0; text-align: center;\"><div style=\"display: flex; align-items: center; justify-content: center; gap: 15px;\"><span>(가)</span><span>$\\xrightarrow{\\;\\times \\left(\\frac{2}{3}xy\\right)^2\\;}$</span><span>(나)</span><span>$\\xrightarrow{\\;\\div (-2x^4y)\\;}$</span><span>$-\\frac{1}{3}xy^2$</span></div></div>",
      choices: [
        "$-\\frac{9}{2}x^2y^3$",
        "$\\frac{2}{3}x^5y^3$",
        "$\\frac{3}{8x^4y}$",
        "$\\frac{3}{2xy^3}$",
        "$\\frac{3}{2}x^3y$"
      ],
      answer: "⑤",
      solution: "거꾸로 계산하면 (나)는 $(-\\dfrac13xy^2)(-2x^4y)=\\dfrac23x^5y^3$이다. 이를 $\\dfrac49x^2y^2$으로 나누면 (가)는 $\\dfrac32x^3y$이다."
    },
    {
      id: 12,
      question: "다음 $\\square$ 안에 알맞은 식을 구하면?<br><div class=\"passage-box\" style=\"border: 1px solid #333; padding: 10px; margin: 8px 0; text-align: center;\">$(-6a^3b^5)\\div \\square \\times 4ab^2 = -12ab^3$</div>",
      choices: [
        "$-2a^3b^3$",
        "$-a^3b^3$",
        "$2a^2b^3$",
        "$2a^3b^4$",
        "$3a^2b^4$"
      ],
      answer: "④",
      solution: "빈칸을 $X$라 하면 $-24a^4b^7=-12ab^3X$이다. 따라서 $X=2a^3b^4$이다."
    },
    {
      id: 13,
      question: "$A=3^{2019}$일 때, $3^{2020}+3^{2018}$을 $A$의 식으로 나타내면?",
      choices: [
        "$\\frac{4}{3}A$",
        "$\\frac{5}{3}A$",
        "$\\frac{10}{3}A$",
        "$3A$",
        "$\\frac{20}{3}A$"
      ],
      answer: "③",
      solution: "$3^{2020}=3A$, $3^{2018}=\\dfrac A3$이므로 합은 $3A+\\dfrac A3=\\dfrac{10}3A$이다."
    },
    {
      id: 14,
      question: "$A=-7x-6y+(3x^2-15xy)\\div (-3x)$, $B=\\frac{3x-5y}{2}-\\frac{2x-3y}{3}$일 때, $A+6B$를 $x, y$의 식으로 나타내면?",
      choices: [
        "$-8x-y$",
        "$-5x-y$",
        "$-3x-10y$",
        "$-2x-10y$",
        "$5x-9y$"
      ],
      answer: "③",
      solution: "$A=-7x-6y-x+5y=-8x-y$이다. $6B=3(3x-5y)-2(2x-3y)=5x-9y$이므로 합은 $-3x-10y$이다."
    },
    {
      id: 15,
      question: "다음 $\\square$ 안에 알맞은 다항식은?<br><div class=\"passage-box\" style=\"border: 1px solid #333; padding: 10px; margin: 8px 0; text-align: center;\">$5a-[2b-a-\\{3a-(\\square+4b)\\}]=10a-7b$</div>",
      choices: [
        "$-2a+b$",
        "$-a+b$",
        "$-a+2b$",
        "$a-2b$",
        "$2a+b$"
      ],
      answer: "②",
      solution: "빈칸을 $X$라 하면 좌변은 $5a-(2b-a-3a+X+4b)=9a-6b-X$이다. 따라서 $X=9a-6b-(10a-7b)=-a+b$이다."
    },
    {
      id: 16,
      question: "$\\frac{1}{6}x^2-\\frac{2}{3}x+\\frac{5}{2}-ax^2-\\frac{5}{6}x-1$을 계산하였더니 $x^2$의 계수와 $x$의 계수의 합이 $0$이었다. 이때, 상수 $a$의 값을 구하면?",
      choices: [
        "$-\\frac{4}{3}$",
        "$-\\frac{2}{3}$",
        "$-\\frac{1}{3}$",
        "$\\frac{2}{3}$",
        "$\\frac{4}{3}$"
      ],
      answer: "①",
      solution: "계수의 합은 $\\dfrac16-a-\\dfrac23-\\dfrac56=-\\dfrac43-a$이다. 이 값이 $0$이므로 $a=-\\dfrac43$이다."
    },
    {
      id: 17,
      question: "$a=-\\frac{1}{3}, b=\\frac{5}{2}$일 때, 다음 식의 값은?<br><div class=\"passage-box\" style=\"border: 1px solid #333; padding: 10px; margin: 8px 0; text-align: center;\">$(8a^2b-12ab^2)\\div 4ab-(ab-a^2)\\div \\left(-\\frac{1}{5}a\\right)$</div>",
      choices: [
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      answer: "①",
      solution: "두 나눗셈의 결과는 각각 $2a-3b$, $-5b+5a$이다. 차는 $-3a+2b=1+5=6$이다."
    },
    {
      id: 18,
      question: "다음은 이웃한 두 칸의 식을 더하여 아래 줄에 쓴 것이다. 맨 아래칸 $A$에 알맞은 것은?<br><img src=\"assets/images/19_부산사직여중_1학기_중간_중2_수학/q18.png\" alt=\"윗줄 세 칸, 가운데 줄 두 칸, 아랫줄 한 칸이 연결된 그림이다. 윗줄은 왼쪽부터 a+b, 빈칸, 2a−b이고 가운데 줄은 왼쪽 빈칸, 오른쪽 −4b이다. 맨 아래 칸은 A이다. 이웃한 두 칸은 그 바로 아래의 한 칸과 연결되어 있다.\">",
      choices: [
        "$-2a$",
        "$-a-6b$",
        "$-a+b$",
        "$a-10b$",
        "$2a+b$"
      ],
      answer: "②",
      solution: "윗줄 가운데 식은 $-4b-(2a-b)=-2a-3b$이다. 가운데 줄 왼쪽은 $(a+b)+(-2a-3b)=-a-2b$이므로 $A=-a-6b$이다.",
      "solutionImage": "assets/images/19_부산사직여중_1학기_중간_중2_수학/q18-solution.svg",
      "solutionImageAlt": "해설 그림: 세 칸인 맨 윗줄, 두 칸인 가운데 줄, 한 칸인 맨 아래 칸이 대각선으로 이어진 피라미드 모양 그림이다. 칸마다 a+b, −2a−3b, 2a−b, −a−2b, −4b, A=−a−6b가 적혀 있다.",
      "solutionImageCaption": "맨 윗줄 가운데 칸을 x라 하면 이웃한 두 칸을 더한 값이 −4b이므로 x+(2a−b)=−4b에서 x=−2a−3b이다. 왼쪽 가운데 칸은 (a+b)+(−2a−3b)=−a−2b이다. 따라서 A=(−a−2b)+(−4b)=−a−6b이다. 따라서 답은 ②이다.",
      "solutionImageSize": "full"
    },
    {
      id: 19,
      question: "$2^{31}$의 일의 자리의 숫자를 $a$, $3^{12}\\times 81^{24}$의 일의 자리의 숫자를 $b$라고 할 때, $a-b$의 값은?",
      choices: [
        "$-5$",
        "$-1$",
        "1",
        "5",
        "7"
      ],
      answer: "⑤",
      solution: "$2$의 거듭제곱의 일의 자리는 $2,4,8,6$이 반복된다. $31=4\\cdot7+3$이므로 $a=8$이다. $3^{12}\\cdot81^{24}=3^{108}$이고 $108$은 $4$의 배수이므로 $b=1$이다. 차는 $7$이다."
    }
  ]
};
