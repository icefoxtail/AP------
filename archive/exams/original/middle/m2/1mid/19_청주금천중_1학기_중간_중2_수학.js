window.examData = {
  title: "19_청주금천중_1학기_중간_중2_수학",
  questions: [
    {
      id: 1,
      question: "다음은 순환소수 $0.5\\dot{1}$을 분수로 나타내는 과정이다. $\\square$ 안에 들어갈 수로 옳지 않은 것은?<br><div class=\"passage-box\" style=\"border: 1px solid #333; padding: 10px; margin: 8px 0;\">$x=0.51111\\cdots$이라 하면,<br>$\\fbox{1}x=5.1111\\cdots \\qquad \\cdots\\cdots\\text{㉠}$<br>$\\fbox{2}x=51.1111\\cdots \\qquad \\cdots\\cdots\\text{㉡}$<br>㉡에서 ㉠을 변끼리 빼면<br>$\\fbox{3}x=\\fbox{4} \\qquad \\therefore x=\\fbox{5}$</div>",
      choices: [
        "10",
        "100",
        "90",
        "23",
        "$\\frac{23}{45}$"
      ],
      answer: "④",
      solution: "$10x=5.111\\cdots$, $100x=51.111\\cdots$이다. 두 식을 빼면 $90x=46$이므로 $x=23/45$이다. 네 번째 칸은 $23$이 아니라 $46$이다."
    },
    {
      id: 2,
      question: "다음을 모두 만족시키는 분수 $\\frac{a}{140}$가 있다. 이 때, $a$의 값을 구하면?<br><div class=\"passage-box\" style=\"border: 1px solid #333; padding: 10px; margin: 8px 0;\">$\\circ$ $a$는 11의 배수이다.<br>$\\circ$ $a$는 두 자리의 자연수이다.<br>$\\circ$ $\\frac{a}{140}$를 소수로 나타내면 유한소수이다.</div>",
      choices: [
        "11",
        "33",
        "55",
        "77",
        "99"
      ],
      answer: "④",
      solution: "$140=2^2\\cdot5\\cdot7$이므로 $7$이 약분되어야 한다. $11$과 $7$의 공배수 중 두 자리 자연수는 $77$이다."
    },
    {
      id: 3,
      question: "다음 순환소수에 대한 설명 중 옳지 않은 것은?",
      choices: [
        "순환소수는 모두 무한소수이다.",
        "무한소수는 유리수가 아니다.",
        "모든 정수는 유리수이다.",
        "유한소수와 순환소수는 모두 유리수이다.",
        "순환소수는 모두 분수로 나타낼 수 있다."
      ],
      answer: "②",
      solution: "$0.333\\cdots=\\dfrac13$은 무한소수이면서 유리수이다. 따라서 무한소수가 유리수가 아니라는 ②는 틀렸다."
    },
    {
      id: 4,
      question: "다음 순환소수의 표현으로 옳지 않은 것은?",
      choices: ["$2.042042\\cdots = 2.\\dot{0}4\\dot{2}$", "$1.231231\\cdots = \\dot{1}.2\\dot{3}$", "$0.454545\\cdots = 0.\\dot{4}\\dot{5}$", "$-2.3444\\cdots = -2.3\\dot{4}$", "$-3.3333\\cdots = -3.\\dot{3}$"],
      answer: "②",
      solution: "$1.231231\\cdots$의 순환마디는 $231$이다. 소수점 아래의 첫 번째와 세 번째 숫자 위에 점을 찍어 $1.\\dot2 3\\dot1$로 나타내야 한다."
    },
    {
      id: 5,
      question: "다음 중에서 옳은 것은?",
      choices: [
        "$a^8 \\div a^4 = a^2$",
        "$a^3 \\times a^4 = a^{12}$",
        "$\\left(\\frac{b^2}{a^3}\\right)^3 = \\frac{b^6}{a^9}$",
        "$(2ab^2)^3 = 6a^3b^6$",
        "$a^5 \\div a^5 = 0$"
      ],
      answer: "③",
      solution: "분자와 분모를 각각 세제곱하면 $\\left(\\dfrac{b^2}{a^3}\\right)^3=\\dfrac{b^6}{a^9}$이다. ①, ②, ④, ⑤의 좌변은 각각 $a^4,a^7,8a^3b^6,1$이다."
    },
    {
      id: 6,
      question: "다음 중에서 옳은 것은?",
      choices: [
        "$4x^3y^5 \\times (-xy)^2 = -4x^5y^7$",
        "$2x(1-x^2) = 2x-2x^2$",
        "$\\frac{10x^3y^2-8xy}{2xy}=5x^2y-4$",
        "$2x^3y^2 \\div 5x^2y = \\frac{2}{5}x^5y^3$",
        "$(4x^2-8xy)\\div (-2x) = -2x-4y$"
      ],
      answer: "③",
      solution: "③의 분자 각 항을 $2xy$로 나누면 $\\dfrac{10x^3y^2}{2xy}-\\dfrac{8xy}{2xy}=5x^2y-4$이다."
    },
    {
      id: 7,
      question: "$\\frac{2x^2-3x+2}{3}-\\frac{x^2-2x+3}{2}$을 간단히 하면?",
      choices: [
        "$\\frac{x^2-5}{6}$",
        "$\\frac{x^2-12x-5}{6}$",
        "$\\frac{x^2-x-5}{5}$",
        "$x^2-12x-5$",
        "$6(x^2-5)$"
      ],
      answer: "①",
      solution: "분모를 $6$으로 통분하면 $\\dfrac{2(2x^2-3x+2)-3(x^2-2x+3)}6=\\dfrac{x^2-5}6$이다."
    },
    {
      id: 8,
      question: "$x^2+2x+1$에서 어떤 식을 빼야 할 것을 잘못하여 더했더니 $-2x^2+5x+7$이 되었다. 이때 바르게 계산한 식이 $ax^2+bx+c$일 때, 수 $a, b, c$에 대하여 $abc$의 값을 구하면?",
      choices: [
        "$-4$",
        "5",
        "15",
        "20",
        "$-20$"
      ],
      answer: "④",
      solution: "잘못 더한 식은 $(-2x^2+5x+7)-(x^2+2x+1)=-3x^2+3x+6$이다. 이를 원래 식에서 빼면 $4x^2-x-5$이다. 따라서 $abc=4(-1)(-5)=20$이다."
    },
    {
      id: 9,
      question: "$\\frac{4^5+4^5}{27^3+27^3+27^3}\\times \\frac{3^7+3^7}{8^3+8^3+8^3}$을 간단히 하면?",
      choices: [
        "4",
        "8",
        "$\\frac{4}{27}$",
        "$\\frac{4}{81}$",
        "$\\frac{8}{81}$"
      ],
      answer: "⑤",
      solution: "같은 수의 합을 곱으로 바꾸면 $\\dfrac{2\\cdot2^{10}}{3\\cdot3^9}\\cdot\\dfrac{2\\cdot3^7}{3\\cdot2^9}=\\dfrac{2^3}{3^4}=\\dfrac8{81}$이다."
    },
    {
      id: 10,
      question: "$(-3x^A y^2)^2 \\times \\frac{8}{3}x^3y^B \\div (-2x^2y^2)^3 = Cx^3$일 때, 수 $A, B, C$에 대하여 $A+B+C$의 값을 구하면?",
      choices: [
        "1",
        "2",
        "3",
        "5",
        "8"
      ],
      answer: "②",
      solution: "좌변은 $-3x^{2A-3}y^{B-2}$이다. $2A-3=3,B-2=0$이므로 $A=3,B=2,C=-3$이다. 합은 $2$이다."
    },
    {
      id: 11,
      question: "다음 중 일차부등식이 아닌 것은?",
      choices: [
        "$3x-1 < 1$",
        "$-x+4 > -2x$",
        "$0 \\le -1+3x$",
        "$2x-1 \\ge 2x$",
        "$x^2+1 < x^2-x$"
      ],
      answer: "④",
      solution: "④에서 양변에 $2x$를 빼면 $-1\\ge0$이 되어 미지수가 사라진다. ⑤는 이차항이 소거되어 $1<-x$인 일차부등식이다."
    },
    {
      id: 12,
      question: "$a<b$일 때, 다음 보기 중 옳지 않은 것의 개수는? (단, $a, b$는 양수)<br><div class=\"passage-box\" style=\"border: 1px solid #333; padding: 10px; margin: 8px 0;\"><div style=\"display: grid; grid-template-columns: 1fr 1fr; row-gap: 8px;\"><div>ㄱ. $-2a > -2b$</div><div>ㄴ. $3a-2 < 3b-2$</div><div>ㄷ. $\\frac{a}{4}-1 < \\frac{b}{4}-1$</div><div>ㄹ. $\\frac{1}{a} < \\frac{1}{b}$</div><div>ㅁ. $ab > b^2$</div><div>ㅂ. $-\\frac{3}{a}+1 < -\\frac{3}{b}+1$</div></div></div>",
      choices: [
        "1개",
        "2개",
        "3개",
        "4개",
        "5개"
      ],
      answer: "②",
      solution: "$0<a<b$이므로 $\\dfrac1a>\\dfrac1b$이고 $ab<b^2$이다. 따라서 ㄹ, ㅁ이 틀렸다. ㅂ은 역수의 양변에 음수 $-3$을 곱하여 방향이 바뀌므로 옳다."
    },
    {
      id: 13,
      question: "일차부등식 $x+8 > 4x-1$을 만족시키는 자연수 $x$의 값들의 합은?",
      choices: [
        "1",
        "3",
        "6",
        "10",
        "15"
      ],
      answer: "②",
      solution: "이항하면 $9>3x$이므로 $x<3$이다. 자연수는 $1,2$이므로 합은 $3$이다."
    },
    {
      id: 14,
      question: "다음 두 일차부등식의 해가 같을 때, 수 $a$의 값을 구하면?<br><div class=\"passage-box\" style=\"border: 1px solid #333; padding: 10px; margin: 8px 0; text-align: center;\">$\\frac{x-1}{2} < \\frac{x+1}{3}$, &nbsp;&nbsp;&nbsp;&nbsp; $0.21x-0.7 < a-0.13x$</div>",
      choices: [
        "1",
        "2",
        "0",
        "$-1$",
        "$-2$"
      ],
      answer: "①",
      solution: "첫 부등식은 $3(x-1)<2(x+1)$이므로 $x<5$이다. 둘째는 $0.34x<a+0.7$이다. 경계가 같아야 하므로 $a+0.7=0.34\\cdot5=1.7$에서 $a=1$이다."
    },
    {
      id: 15,
      question: "은영이가 집에서 자전거를 타고 갈 때는 시속 $9\\text{km}$로 달리고, 돌아올 때는 시속 $6\\text{km}$로 달려서 1시간 30분 이내에 집으로 돌아오려고 한다. (단, 갈 때와 올 때의 거리는 같다.) 은영이는 집에서 최대 몇 $\\text{km}$ 떨어진 지점까지 갔다 올 수 있는지 구하면?",
      choices: [
        "4.6km",
        "4.8km",
        "5km",
        "5.2km",
        "5.4km"
      ],
      answer: "⑤",
      solution: "편도 거리를 $x\\,\\mathrm{km}$라 하면 $\\dfrac x9+\\dfrac x6\\le\\dfrac32$이다. 양변에 $18$을 곱하면 $5x\\le27$이므로 최대 거리는 $5.4\\,\\mathrm{km}$이다."
    },
    {
      id: 16,
      question: "[서술형 1]<br>두 분수 $\\frac{5}{14}$와 $\\frac{11}{66}$에 자연수 $A$를 곱하면 모두 유한소수로 나타낼 수 있을 때, $A$의 값 중에서 가장 작은 수를 구하시오.",
      choices: [],
      answer: "$21$",
      solution: "$\\dfrac5{14}=\\dfrac5{2\\cdot7}$이고 $\\dfrac{11}{66}=\\dfrac16=\\dfrac1{2\\cdot3}$이다. 두 분모에서 $7$과 $3$이 모두 약분되어야 하므로 $A$의 최솟값은 두 수의 최소공배수 $21$이다."
    },
    {
      id: 17,
      question: "[서술형 2]<br>$2^{16}\\times 3\\times 5^{13}$은 $n$자리의 자연수가 되고, 그 자연수의 각 자리의 숫자의 합은 $a$이다. 이때, $a+n$의 값을 구하시오.",
      choices: [],
      answer: "$21$",
      solution: "$2^{16}\\cdot3\\cdot5^{13}=2^3\\cdot3\\cdot10^{13}=24\\cdot10^{13}$이다. $24$ 뒤에 $0$이 $13$개 있으므로 $n=15$이고 $a=2+4=6$이다. 따라서 합은 $21$이다."
    },
    {
      id: 18,
      question: "[서술형 3]<br>$x=\\frac{12}{7}, y=\\frac{1}{5}$일 때, $2x-\\{3y+(8y^2-6xy)\\div 4y\\}$의 값을 구하려고 한다.<br>(1) 주어진 식을 계산하시오.<br>(2) (1)의 결과에 $x=\\frac{12}{7}, y=\\frac{1}{5}$을 대입하여 주어진 식의 값을 구하시오.",
      choices: [],
      answer: "(1) $\\dfrac72x-5y$ (2) $5$",
      solution: "나눗셈을 먼저 하면 $(8y^2-6xy)\\div4y=2y-\\dfrac32x$이다. 따라서 주어진 식은 $2x-(3y+2y-\\dfrac32x)=\\dfrac72x-5y$이다.<br>대입하면 $\\dfrac72\\cdot\\dfrac{12}7-5\\cdot\\dfrac15=6-1=5$이다."
    },
    {
      id: 19,
      question: "[서술형 4]<br>일차부등식 $7x-5 < a-bx$의 해를 수직선 위에 나타내면 다음 그림과 같다. 이 때 $b-a$의 값을 구하시오. (단, $a$와 $b$는 수이다.)<br><img src=\"assets/images/19_청주금천중_1학기_중간_중2_수학/q19.png\">",
      choices: [],
      answer: "$-2$",
      solution: "수직선에서 $1$을 제외하고 왼쪽이 표시되었으므로 해는 $x<1$이다. $(7+b)x<a+5$에서 $7+b>0$이고 $\\dfrac{a+5}{7+b}=1$이다. 따라서 $a+5=7+b$이므로 $b-a=-2$이다.",
      "solutionImage": "assets/images/19_청주금천중_1학기_중간_중2_수학/q19-solution.svg",
      "solutionImageAlt": "해설 그림: 수직선에서 1보다 왼쪽 부분이 파란 굵은 선으로 표시되어 있고, 1에는 열린 점이 있다.",
      "solutionImageCaption": "7x−5<a−bx에서 (7+b)x<a+5이다. 해가 x<1이므로 7+b>0이고 (a+5)/(7+b)=1, 즉 a+5=7+b이다. 따라서 b−a=−2이고 답은 −2이다.",
      "solutionImageSize": "full"
    },
    {
      id: 20,
      question: "[서술형 5]<br>어떤 전자제품에 원가의 $30\\%$의 이익을 붙여서 정가를 정하였다. 이 전자 제품의 정가에서 $20\\%$를 할인하여 판매하였더니 이익이 1500원 이상이었을 때, 이 전자 제품의 원가는 얼마 이상인지 구하시오.",
      choices: [],
      answer: "$37500$원 이상",
      solution: "원가가 $x$원이면 정가는 $1.3x$원이고 판매가는 $1.3x\\cdot0.8=1.04x$원이다. 이익이 $0.04x\\ge1500$이므로 $x\\ge37500$이다."
    }
  ]
};
