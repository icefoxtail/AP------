window.examTitle = "25_금당고_1학기_기말_고2_수학I_유사";

window.questionBank = [
  {
    "id": 1,
    "questionType": "객관식",
    "content": "여섯 개의 수 $p, 5, q, 13, r, s$가 순서대로 등차수열을 이룰 때, $s-p$의 값은?",
    "choices": [
      "20",
      "24",
      "28",
      "32",
      "36"
    ],
    "answer": "①",
    "solution": "세 수 $5, q, 13$이 이 순서대로 등차수열을 이루므로 등차중항의 성질에 의해\n$2q=5+13$\n$2q=18$\n$q=9$\n\n이 수열의 공차를 $d$라 하면\n$d=q-5=9-5=4$\n\n$p$는 첫째항이고 $s$는 제$6$항이므로 두 수의 차는 공차의 $5$배이다.\n$s-p=5d$\n$=5\\times 4$\n$=20$\n\n따라서 정답은 ①이다.",
    "variantNote": "첫째항과 둘째항을 주고 중간 항의 차를 묻는 문제 → 중간 두 항을 주고 첫째항과 끝항의 차를 묻는 문제"
  },
  {
    "id": 2,
    "questionType": "객관식",
    "content": "등차수열 $3, 7, 11, 15, \\cdots$에서 제$n$항이 $47$일 때, $n$의 값은?",
    "choices": [
      "10",
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": "③",
    "solution": "주어진 등차수열의 첫째항은 $3$이고, 공차는\n$7-3=4$\n\n등차수열의 일반항 $a_n$은\n$a_n=3+(n-1)\\times 4$\n$=4n-1$\n\n제$n$항이 $47$이므로\n$4n-1=47$\n$4n=48$\n$n=12$\n\n따라서 정답은 ③이다.",
    "variantNote": "제10항의 값을 구하는 문제 → 특정 항의 값을 주고 항의 번호를 구하는 문제"
  },
  {
    "id": 3,
    "questionType": "객관식",
    "content": "공비가 $-2$이고 첫째항부터 제$5$항까지의 합이 $33$인 등비수열의 첫째항은?",
    "choices": [
      "1",
      "3",
      "6",
      "9",
      "11"
    ],
    "answer": "②",
    "solution": "구하는 첫째항을 $a$라 하면 공비가 $-2$이고 첫째항부터 제$5$항까지의 합이 $33$이므로 등비수열의 합 공식에 의해\n$\\dfrac{a\\{1-(-2)^5\\}}{1-(-2)}=33$\n$\\dfrac{a(1+32)}{3}=33$\n$\\dfrac{33a}{3}=33$\n$11a=33$\n$a=3$\n\n따라서 정답은 ②이다.",
    "variantNote": "첫째항과 공비를 주고 합을 구하는 문제 → 음수인 공비와 합을 주고 첫째항을 구하는 문제"
  },
  {
    "id": 4,
    "questionType": "객관식",
    "content": "반지름의 길이가 $2$인 원에 내접하는 $\\triangle ABC$에서 $A=\\dfrac{\\pi}{6}$, $B=\\dfrac{\\pi}{4}$일 때, $a$의 값과 $b$의 값을 알맞게 짝지은 것은?",
    "choices": [
      "$a=1, b=\\sqrt{2}$",
      "$a=1, b=2\\sqrt{2}$",
      "$a=2, b=\\sqrt{2}$",
      "$a=2\\sqrt{3}, b=2\\sqrt{2}$",
      "$a=2, b=2\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "외접원의 반지름의 길이가 $R=2$이므로 사인법칙에 의해\n$\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=2R=4$\n\n$A=\\dfrac{\\pi}{6}$이므로\n$a=4\\sin\\dfrac{\\pi}{6}$\n$=4\\times\\dfrac{1}{2}$\n$=2$\n\n$B=\\dfrac{\\pi}{4}$이므로\n$b=4\\sin\\dfrac{\\pi}{4}$\n$=4\\times\\dfrac{\\sqrt{2}}{2}$\n$=2\\sqrt{2}$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "한 변의 길이와 두 각을 주고 다른 변과 외접원의 반지름을 구하는 문제 → 외접원의 반지름과 두 각을 주고 두 변의 길이를 구하는 문제"
  },
  {
    "id": 5,
    "questionType": "객관식",
    "content": "세 변의 길이의 비가 $a:b:c=3:5:7$인 $\\triangle ABC$에서 가장 큰 각의 크기를 $\\theta$라 할 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{11}{14}$"
    ],
    "answer": "①",
    "solution": "세 변의 길이를 $a=3k$, $b=5k$, $c=7k$ ($k>0$)라 하자.\n삼각형에서 가장 큰 각은 가장 긴 변의 대각이므로 $\\theta=C$이다.\n\n코사인법칙에 의해\n$\\cos\\theta=\\dfrac{a^2+b^2-c^2}{2ab}$\n$=\\dfrac{(3k)^2+(5k)^2-(7k)^2}{2\\times 3k\\times 5k}$\n$=\\dfrac{9k^2+25k^2-49k^2}{30k^2}$\n$=\\dfrac{-15k^2}{30k^2}$\n$=-\\dfrac{1}{2}$\n\n따라서 정답은 ①이다.",
    "variantNote": "세 변의 길이를 주고 특정 각의 코사인값을 구하는 문제 → 세 변의 길이의 비를 주고 가장 큰 각의 코사인값을 구하는 문제"
  },
  {
    "id": 6,
    "questionType": "객관식",
    "content": "그림과 같이 $\\triangle ABC$에서 $\\overline{AC}=10$, $\\angle C=\\dfrac{\\pi}{3}$이고, $\\triangle ABC$의 넓이가 $15\\sqrt{3}$일 때, $\\overline{BC}$의 길이는?\n[그림: 삼각형 ABC에서 변 AC의 길이가 10, 각 C의 크기가 π/3으로 표시된 그림]",
    "choices": [
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": "⑤",
    "solution": "삼각형 $ABC$의 넓이 공식에 의해\n$\\dfrac{1}{2}\\times\\overline{AC}\\times\\overline{BC}\\times\\sin C=15\\sqrt{3}$\n\n주어진 값을 대입하면\n$\\dfrac{1}{2}\\times 10\\times\\overline{BC}\\times\\sin\\dfrac{\\pi}{3}=15\\sqrt{3}$\n$5\\times\\overline{BC}\\times\\dfrac{\\sqrt{3}}{2}=15\\sqrt{3}$\n$\\dfrac{5\\sqrt{3}}{2}\\overline{BC}=15\\sqrt{3}$\n$\\overline{BC}=6$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "두 변과 끼인각을 주고 삼각형의 넓이를 구하는 문제 → 넓이와 한 변, 끼인각을 주고 다른 변의 길이를 구하는 문제"
  },
  {
    "id": 7,
    "questionType": "객관식",
    "content": "두 수열 $\\{a_n\\}, \\{b_n\\}$에 대하여 $\\sum_{k=1}^{20}(2a_k+b_k)=50$, $\\sum_{k=1}^{20}(a_k-b_k+2)=50$일 때, $\\sum_{k=1}^{20}(a_k+2b_k)$의 값은?",
    "choices": [
      "10",
      "20",
      "30",
      "40",
      "50"
    ],
    "answer": "④",
    "solution": "$A=\\sum_{k=1}^{20}a_k$, $B=\\sum_{k=1}^{20}b_k$라 하자.\n\n첫 번째 조건식에서\n$2A+B=50$\n\n두 번째 조건식을 시그마의 성질을 이용하여 정리하면\n$A-B+\\sum_{k=1}^{20}2=50$\n$A-B+40=50$\n$A-B=10$\n\n두 식을 연립하여 더하면\n$3A=60$\n$A=20$\n\n$A=20$을 $A-B=10$에 대입하면\n$20-B=10$\n$B=10$\n\n따라서 구하는 값은\n$\\sum_{k=1}^{20}(a_k+2b_k)=A+2B$\n$=20+2\\times 10$\n$=40$\n\n따라서 정답은 ④이다.",
    "variantNote": "상수항의 위치와 항의 개수를 바꾸고, 한 수열의 합 대신 두 수열의 일차결합의 합을 구하는 문제"
  },
  {
    "id": 8,
    "questionType": "객관식",
    "content": "다음 그림과 같이 높이가 $6$이고 부피가 $96\\pi$인 원기둥이 있다. 윗면인 원의 둘레 위에 세 점 $A, B, C$를 잡아 삼각형 $ABC$를 만들었더니 $A=75^{\\circ}$, $B=60^{\\circ}$였다. 선분 $AB$의 길이는?\n[그림: 높이가 6인 원기둥의 윗면 원에 내접하는 삼각형 ABC에서 각 A가 75°, 각 B가 60°로 표시된 그림]",
    "choices": [
      "$2\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$4\\sqrt{3}$",
      "$6\\sqrt{2}$",
      "$8\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "원기둥의 밑면의 반지름의 길이를 $R$이라 하면 높이가 $6$이고 부피가 $96\\pi$이므로\n$\\pi R^2\\times 6=96\\pi$\n$R^2=16$\n$R=4$\n\n삼각형 $ABC$의 세 내각의 합은 $180^{\\circ}$이므로\n$C=180^{\\circ}-75^{\\circ}-60^{\\circ}=45^{\\circ}$\n\n삼각형 $ABC$는 반지름의 길이가 $4$인 원에 내접하므로 사인법칙에 의해\n$\\dfrac{\\overline{AB}}{\\sin 45^{\\circ}}=2R$\n$\\overline{AB}=8\\sin 45^{\\circ}$\n$=8\\times\\dfrac{\\sqrt{2}}{2}$\n$=4\\sqrt{2}$\n\n따라서 정답은 ②이다.",
    "variantNote": "한 변의 길이와 두 각을 주고 원기둥의 부피를 구하는 문제 → 원기둥의 부피와 두 각을 주고 삼각형의 한 변의 길이를 구하는 문제"
  },
  {
    "id": 9,
    "questionType": "객관식",
    "content": "둘레의 길이가 $36$이고 세 변의 길이의 비가 $9:10:17$인 삼각형의 내접원의 반지름의 길이는?",
    "choices": [
      "2",
      "3",
      "4",
      "6",
      "9"
    ],
    "answer": "①",
    "solution": "세 변의 길이를 $a=9k$, $b=10k$, $c=17k$ ($k>0$)라 하면 둘레의 길이가 $36$이므로\n$9k+10k+17k=36$\n$36k=36$\n$k=1$\n\n따라서 세 변의 길이는 $a=9$, $b=10$, $c=17$이다.\n\n코사인법칙에 의해\n$\\cos C=\\dfrac{9^2+10^2-17^2}{2\\times 9\\times 10}$\n$=\\dfrac{81+100-289}{180}$\n$=\\dfrac{-108}{180}$\n$=-\\dfrac{3}{5}$\n\n$0<C<\\pi$이므로 $\\sin C>0$이고\n$\\sin C=\\sqrt{1-\\left(-\\dfrac{3}{5}\\right)^2}$\n$=\\dfrac{4}{5}$\n\n삼각형의 넓이 $S$는\n$S=\\dfrac{1}{2}\\times 9\\times 10\\times\\dfrac{4}{5}=36$\n\n내접원의 반지름의 길이를 $r$이라 하면 삼각형의 둘레의 길이가 $36$이므로\n$\\dfrac{1}{2}r\\times 36=36$\n$18r=36$\n$r=2$\n\n따라서 정답은 ①이다.",
    "variantNote": "세 변의 길이를 직접 주는 문제 → 둘레의 길이와 세 변의 길이의 비를 주는 문제"
  },
  {
    "id": 10,
    "questionType": "객관식",
    "content": "다음 그림과 같이 한 변의 길이가 $5$인 정육각형 $ABCDEF$에서 변 $EF$를 $2:3$으로 내분하는 점을 $P$라 하자. $\\angle APF=\\theta$라 할 때, $\\cos\\theta$의 값은?\n[그림: 한 변의 길이가 5인 정육각형 ABCDEF에서 변 EF 위의 점 P에 대하여 선분 AP를 긋고 ∠APF=θ로 표시된 그림]",
    "choices": [
      "$\\dfrac{5}{14}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{9}{14}$",
      "$\\dfrac{11}{14}$",
      "$\\dfrac{13}{14}$"
    ],
    "answer": "④",
    "solution": "점 $P$가 변 $EF$를 $2:3$으로 내분하므로\n$\\overline{PF}=5\\times\\dfrac{3}{2+3}=3$\n\n정육각형의 한 내각의 크기는 $120^{\\circ}$이므로 $\\triangle APF$에서 $\\overline{AF}=5$, $\\overline{PF}=3$, $\\angle AFP=120^{\\circ}$이다.\n\n코사인법칙에 의해\n$\\overline{AP}^2=5^2+3^2-2\\times 5\\times 3\\cos 120^{\\circ}$\n$=25+9-30\\times\\left(-\\dfrac{1}{2}\\right)$\n$=34+15$\n$=49$\n\n길이는 양수이므로 $\\overline{AP}=7$이다.\n\n다시 $\\triangle APF$에서 코사인법칙을 적용하면\n$\\cos\\theta=\\dfrac{\\overline{AP}^2+\\overline{PF}^2-\\overline{AF}^2}{2\\times\\overline{AP}\\times\\overline{PF}}$\n$=\\dfrac{7^2+3^2-5^2}{2\\times 7\\times 3}$\n$=\\dfrac{49+9-25}{42}$\n$=\\dfrac{33}{42}$\n$=\\dfrac{11}{14}$\n\n따라서 정답은 ④이다.",
    "variantNote": "변의 중점을 잡은 정육각형 문제 → 변을 주어진 비로 내분하는 점을 잡은 정육각형 문제"
  },
  {
    "id": 11,
    "questionType": "객관식",
    "content": "$\\sum_{k=1}^{12}(k+2)^2-\\sum_{k=1}^{12}k(k+1)$의 값은?",
    "choices": [
      "238",
      "264",
      "282",
      "300",
      "312"
    ],
    "answer": "③",
    "solution": "두 시그마의 시작과 끝이 같으므로 하나의 시그마로 합쳐서 정리하면\n$\\sum_{k=1}^{12}\\{(k+2)^2-k(k+1)\\}$\n$=\\sum_{k=1}^{12}\\{(k^2+4k+4)-(k^2+k)\\}$\n$=\\sum_{k=1}^{12}(3k+4)$\n\n시그마의 성질과 자연수의 거듭제곱의 합 공식을 이용하면\n$3\\sum_{k=1}^{12}k+\\sum_{k=1}^{12}4$\n$=3\\times\\dfrac{12\\times 13}{2}+4\\times 12$\n$=234+48$\n$=282$\n\n따라서 정답은 ③이다.",
    "variantNote": "합의 구간과 이차식의 구성을 바꾼 시그마 계산 문제"
  },
  {
    "id": 12,
    "questionType": "객관식",
    "content": "모든 항이 양수인 등비수열 $\\{a_n\\}$에 대하여 $\\dfrac{a_3 a_7}{a_6}=4$, $a_4+a_8=20$일 때, $a_{10}$의 값은?",
    "choices": [
      "8",
      "16",
      "32",
      "64",
      "128"
    ],
    "answer": "③",
    "solution": "등비수열 $\\{a_n\\}$의 첫째항을 $a$, 공비를 $r$이라 하면 모든 항이 양수이므로 $a>0$, $r>0$이다.\n\n첫 번째 조건식에 일반항 $a_n=ar^{n-1}$을 대입하면\n$\\dfrac{ar^2\\cdot ar^6}{ar^5}=4$\n$ar^3=4$\n\n두 번째 조건식에 대입하면\n$ar^3+ar^7=20$\n$ar^3(1+r^4)=20$\n\n$ar^3=4$를 대입하면\n$4(1+r^4)=20$\n$1+r^4=5$\n$r^4=4$\n\n$r>0$이므로 $r^2=2$이다.\n따라서 구하는 값은\n$a_{10}=ar^9$\n$=ar^3\\cdot(r^2)^3$\n$=4\\times 2^3$\n$=32$\n\n따라서 정답은 ③이다.",
    "variantNote": "주어진 항의 비율과 합 조건 및 구하는 항의 번호를 바꾼 등비수열 문제"
  },
  {
    "id": 13,
    "questionType": "객관식",
    "content": "그림과 같이 반지름의 길이가 $R$인 원 $O$에 내접하는 삼각형 $ABC$가 있다. $\\overline{AB}=13$, $\\overline{AC}=10$, $\\cos A=\\dfrac{5}{13}$일 때, $24R$의 값은?\n[그림: 원 O에 내접하는 삼각형 ABC에서 변 AB의 길이가 13, 변 AC의 길이가 10, 원의 반지름 R이 표시된 그림]",
    "choices": [
      "169",
      "260",
      "312",
      "338",
      "507"
    ],
    "answer": "①",
    "solution": "삼각형 $ABC$에서 코사인법칙에 의해\n$\\overline{BC}^2=13^2+10^2-2\\times 13\\times 10\\times\\dfrac{5}{13}$\n$=169+100-100$\n$=169$\n\n길이는 양수이므로 $\\overline{BC}=13$이다.\n\n$0<A<\\pi$이므로 $\\sin A>0$이고\n$\\sin A=\\sqrt{1-\\left(\\dfrac{5}{13}\\right)^2}$\n$=\\dfrac{12}{13}$\n\n사인법칙에 의해\n$\\dfrac{\\overline{BC}}{\\sin A}=2R$\n$\\dfrac{13}{\\dfrac{12}{13}}=2R$\n$2R=\\dfrac{169}{12}$\n$R=\\dfrac{169}{24}$\n\n따라서 구하는 값은\n$24R=24\\times\\dfrac{169}{24}=169$\n\n따라서 정답은 ①이다.",
    "variantNote": "변의 길이와 코사인값을 바꾸고 이등변삼각형이 되도록 구성하여 외접원의 반지름을 구하는 문제"
  },
  {
    "id": 14,
    "questionType": "객관식",
    "content": "아래 그림과 같이 가로와 세로의 길이가 각각 $\\sqrt{3}n, n$인 직사각형의 두 대각선을 그어 생긴 삼각형을 $A_n$이라 하자. 이 삼각형 $A_n$에 외접하는 원의 넓이를 $a_n$이라 할 때, $\\sum_{k=1}^{12}a_k=p\\pi$이다. 상수 $p$의 값은?\n[그림: 가로의 길이가 각각 √3, 2√3, 3√3이고 세로의 길이가 각각 1, 2, 3인 직사각형의 두 대각선과 아래쪽 변으로 이루어진 삼각형 A_1, A_2, A_3 및 각 삼각형의 외접원이 순서대로 그려진 그림]",
    "choices": [
      "385",
      "650",
      "1300",
      "1950",
      "2600"
    ],
    "answer": "②",
    "solution": "직사각형의 대각선의 길이는 피타고라스 정리에 의해\n$\\sqrt{(\\sqrt{3}n)^2+n^2}=\\sqrt{4n^2}=2n$\n\n직사각형의 두 대각선은 서로를 이등분하므로 대각선의 교점에서 각 꼭짓점까지의 거리는 $n$이다.\n따라서 삼각형 $A_n$은 세 변의 길이가 $n, n, \\sqrt{3}n$인 이등변삼각형이다.\n\n길이가 $\\sqrt{3}n$인 변의 대각의 크기를 $\\theta$라 하면 코사인법칙에 의해\n$\\cos\\theta=\\dfrac{n^2+n^2-(\\sqrt{3}n)^2}{2\\times n\\times n}$\n$=\\dfrac{-n^2}{2n^2}$\n$=-\\dfrac{1}{2}$\n\n따라서 $\\theta=120^{\\circ}$이다.\n\n삼각형 $A_n$의 외접원의 반지름의 길이를 $R_n$이라 하면 사인법칙에 의해\n$\\dfrac{\\sqrt{3}n}{\\sin 120^{\\circ}}=2R_n$\n$\\dfrac{\\sqrt{3}n}{\\dfrac{\\sqrt{3}}{2}}=2R_n$\n$2n=2R_n$\n$R_n=n$\n\n그러므로 외접원의 넓이 $a_n$은\n$a_n=\\pi R_n^2=\\pi n^2$\n\n따라서\n$\\sum_{k=1}^{12}a_k=\\pi\\sum_{k=1}^{12}k^2$\n$=\\pi\\times\\dfrac{12\\times 13\\times 25}{6}$\n$=650\\pi$\n\n따라서 $p=650$이므로 정답은 ②이다.",
    "variantNote": "정삼각형이 나오던 직사각형 비율을 둔각이등변삼각형이 나오도록 가로·세로 비율을 바꾸고 합의 항 수를 바꾼 문제"
  },
  {
    "id": 15,
    "questionType": "객관식",
    "content": "모든 항이 양수인 등차수열 $\\{a_n\\}$이 $a_{10}=2a_1$, $\\sum_{k=1}^{16}\\dfrac{1}{\\sqrt{a_{k+1}}+\\sqrt{a_k}}=\\dfrac{2}{3}$을 만족시킬 때, $a_4$의 값은?",
    "choices": [
      "54",
      "81",
      "90",
      "99",
      "108"
    ],
    "answer": "⑤",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하면 모든 항이 양수이고 $a_{10}=2a_1$이므로 $d>0$이다.\n$a_1+9d=2a_1$\n$a_1=9d$\n\n두 번째 조건식의 일반항을 분모를 유리화하여 정리하면\n$\\dfrac{1}{\\sqrt{a_{k+1}}+\\sqrt{a_k}}=\\dfrac{\\sqrt{a_{k+1}}-\\sqrt{a_k}}{a_{k+1}-a_k}$\n$=\\dfrac{\\sqrt{a_{k+1}}-\\sqrt{a_k}}{d}$\n\n이를 시그마에 대입하면\n$\\dfrac{1}{d}\\sum_{k=1}^{16}(\\sqrt{a_{k+1}}-\\sqrt{a_k})=\\dfrac{1}{d}(\\sqrt{a_{17}}-\\sqrt{a_1})$\n\n$a_1=9d$이고 $a_{17}=a_1+16d=25d$이므로 대입하면\n$\\dfrac{1}{d}(\\sqrt{25d}-\\sqrt{9d})=\\dfrac{2}{3}$\n$\\dfrac{5\\sqrt{d}-3\\sqrt{d}}{d}=\\dfrac{2}{3}$\n$\\dfrac{2}{\\sqrt{d}}=\\dfrac{2}{3}$\n$\\sqrt{d}=3$\n$d=9$\n\n따라서 $a_1=9\\times 9=81$이므로\n$a_4=a_1+3d$\n$=81+3\\times 9$\n$=108$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "근호가 포함된 첫째항 관계식을 두 항의 배수 관계로 바꾸고 제4항을 구하는 문제"
  },
  {
    "id": 16,
    "questionType": "객관식",
    "content": "반지름의 길이가 $2\\sqrt{7}$인 원에 내접하고 $\\angle A=\\dfrac{2\\pi}{3}$인 삼각형 $ABC$가 있다. 점 $A$를 포함하지 않는 호 $BC$ 위의 점 $D$에 대하여 $\\sin(\\angle BCD)=\\dfrac{2\\sqrt{7}}{7}$일 때, 삼각형 $BCD$의 넓이는?\n[그림: 원에 내접하는 삼각형 ABC에서 ∠A=2π/3이고, 점 A를 포함하지 않는 호 BC 위의 점 D에 대하여 삼각형 BCD가 그려진 그림]",
    "choices": [
      "$16\\sqrt{3}$",
      "$20\\sqrt{3}$",
      "$24\\sqrt{3}$",
      "$32\\sqrt{3}$",
      "$40\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "원의 반지름의 길이가 $R=2\\sqrt{7}$이므로 $2R=4\\sqrt{7}$이다.\n\n삼각형 $ABC$에서 사인법칙에 의해\n$\\dfrac{\\overline{BC}}{\\sin\\dfrac{2\\pi}{3}}=4\\sqrt{7}$\n$\\overline{BC}=4\\sqrt{7}\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{21}$\n\n삼각형 $BCD$도 같은 원에 내접하므로 사인법칙에 의해\n$\\dfrac{\\overline{BD}}{\\sin(\\angle BCD)}=4\\sqrt{7}$\n$\\overline{BD}=4\\sqrt{7}\\times\\dfrac{2\\sqrt{7}}{7}=8$\n\n네 점 $A, B, D, C$가 한 원 위에 있으므로 내접사각형의 성질에 의해\n$\\angle BDC=\\pi-\\dfrac{2\\pi}{3}=\\dfrac{\\pi}{3}$\n\n$\\overline{CD}=x$라 두고 삼각형 $BCD$에 코사인법칙을 적용하면\n$(2\\sqrt{21})^2=8^2+x^2-2\\times 8\\times x\\cos\\dfrac{\\pi}{3}$\n$84=64+x^2-8x$\n$x^2-8x-20=0$\n$(x-10)(x+2)=0$\n\n길이는 양수이므로 $\\overline{CD}=10$이다.\n\n따라서 삼각형 $BCD$의 넓이는\n$\\dfrac{1}{2}\\times\\overline{BD}\\times\\overline{CD}\\times\\sin\\dfrac{\\pi}{3}=\\dfrac{1}{2}\\times 8\\times 10\\times\\dfrac{\\sqrt{3}}{2}$\n$=20\\sqrt{3}$\n\n따라서 정답은 ②이다.",
    "variantNote": "내접삼각형의 각 A를 둔각으로 바꾸고 두 변의 차 대신 삼각형 BCD의 넓이를 구하는 문제"
  },
  {
    "id": 17,
    "questionType": "객관식",
    "content": "모든 항이 자연수이고 다음 조건을 만족하는 수열 $\\{a_n\\}$에 대하여, 가능한 모든 $a_1$의 값의 합은?\n(가) 모든 자연수 $n$에 대하여 <div class=\"question-table-wrap\"><table class=\"question-table\"><tbody><tr><td rowspan=\"2\">$a_{n+1}=$</td><td>$\\dfrac{a_n}{3}$</td><td>($a_n$이 3의 배수인 경우)</td></tr><tr><td>$a_n+2$</td><td>($a_n$이 3의 배수가 아닌 경우)</td></tr></tbody></table></div>이다.\n(나) $n \\ge p$인 모든 자연수 $n$에 대하여 $a_{n+3}=a_n$이 성립하는 자연수 $p$의 최솟값은 3이다.",
    "choices": [
      "62",
      "80",
      "100",
      "106",
      "116"
    ],
    "answer": "⑤",
    "solution": "조건 (나)에 의해 $a_3$부터 $3$을 주기로 순환하므로 $a_3$에서 세 단계를 거치면 다시 $a_3$이 되어야 한다.\n\n세 단계 모두 $+2$이면 값이 $6$만큼 커지므로 순환하지 않는다.\n\n한 단계만 $\\div 3$인 경우 순환의 시작을 $3u$라 하면\n$3u\\to u\\to u+2\\to u+4$\n순환하려면 $u+4=3u$이어야 하므로 $u=2$이다.\n이때 순환은 $6\\to 2\\to 4\\to 6$이다.\n\n두 단계가 $\\div 3$인 경우 연산 순서가 $(\\div 3, \\div 3, +2)$이면 시작값을 $9v$라 할 때\n$9v\\to 3v\\to v\\to v+2$\n$v+2=9v$에서 $v=\\dfrac{1}{4}$이므로 자연수가 아니다.\n연산 순서가 $(\\div 3, +2, \\div 3)$이면 시작값을 $3v$라 할 때\n$3v\\to v\\to v+2\\to \\dfrac{v+2}{3}$\n$\\dfrac{v+2}{3}=3v$에서 $v=\\dfrac{1}{4}$이므로 자연수가 아니다.\n\n세 단계 모두 $\\div 3$이면 시작값을 $27w$라 할 때 $w=27w$에서 $w=0$이므로 자연수가 아니다.\n\n따라서 가능한 3주기 순환은 $6\\to 2\\to 4\\to 6$뿐이다.\n$p$의 최솟값이 $3$이 되려면 $a_3\\in\\{2, 4, 6\\}$이고 $a_2\\notin\\{2, 4, 6\\}$이어야 한다.\n\n$a_3=2$일 때 $a_2$로 가능한 자연수는 $6$뿐인데 $6\\in\\{2, 4, 6\\}$이므로 제외한다.\n\n$a_3=4$일 때 $a_2$로 가능한 자연수는 $2$ 또는 $12$이다.\n$a_2=2$는 순환에 포함되므로 제외하고, $a_2=12$일 때 가능한 $a_1$은 $10$ 또는 $36$이다.\n\n$a_3=6$일 때 $a_2$로 가능한 자연수는 $4$ 또는 $18$이다.\n$a_2=4$는 순환에 포함되므로 제외하고, $a_2=18$일 때 가능한 $a_1$은 $16$ 또는 $54$이다.\n\n따라서 가능한 모든 $a_1$의 값의 합은\n$10+36+16+54=116$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "나눗셈과 덧셈의 수열 규칙을 3의 배수 기준으로 바꾼 역추적 문제"
  },
  {
    "id": 18,
    "questionType": "객관식",
    "content": "그림과 같이 선분 $AB$를 지름으로 하는 반원의 호 $AB$ 위에 두 점 $C, D$가 있다. 선분 $AB$의 중점 $O$에 대하여 두 선분 $AD, CO$가 점 $E$에서 만나고, $\\angle CEA=\\dfrac{3}{4}\\pi$, $\\overline{ED}=5\\sqrt{2}$, $\\overline{CE}=6$이다. $\\overline{AC}^2+\\overline{CD}^2$의 값은?\n[그림: 선분 AB를 지름으로 하는 반원의 호 AB 위에 두 점 C, D가 있고, AB의 중점 O에 대하여 선분 AD와 CO가 점 E에서 만나며 ∠CEA=3π/4로 표시된 그림]",
    "choices": [
      "350",
      "442",
      "468",
      "494",
      "520"
    ],
    "answer": "④",
    "solution": "$\\angle CED=\\pi-\\dfrac{3}{4}\\pi=\\dfrac{\\pi}{4}$이므로 삼각형 $CED$에서 코사인법칙을 적용하면\n$\\overline{CD}^2=6^2+(5\\sqrt{2})^2-2\\times 6\\times 5\\sqrt{2}\\cos\\dfrac{\\pi}{4}$\n$=36+50-60$\n$=26$\n따라서 $\\overline{CD}=\\sqrt{26}$이다.\n\n삼각형 $CED$에서 $\\angle ECD$에 대하여 코사인법칙을 적용하면\n$(5\\sqrt{2})^2=6^2+26-2\\times 6\\times\\sqrt{26}\\cos(\\angle ECD)$\n$50=62-12\\sqrt{26}\\cos(\\angle ECD)$\n$\\cos(\\angle ECD)=\\dfrac{1}{\\sqrt{26}}$\n\n반원의 반지름의 길이를 $R$이라 하면 이등변삼각형 $OCD$에서 $O$로부터 변 $CD$에 내린 수선은 변 $CD$를 이등분하므로\n$\\cos(\\angle ECD)=\\dfrac{\\overline{CD}/2}{R}$\n$\\dfrac{1}{\\sqrt{26}}=\\dfrac{\\sqrt{26}/2}{R}$\n$R=13$\n\n선분 $CO$ 위에 점 $E$가 있으므로 $\\overline{OE}=13-6=7$이고, $\\overline{OA}=13$, $\\angle AEO=\\dfrac{\\pi}{4}$이다.\n$\\overline{AE}=x$라 두고 삼각형 $AEO$에서 코사인법칙을 적용하면\n$13^2=x^2+7^2-2\\times x\\times 7\\cos\\dfrac{\\pi}{4}$\n$169=x^2+49-7\\sqrt{2}x$\n$x^2-7\\sqrt{2}x-120=0$\n\n근의 공식에 의해\n$x=\\dfrac{7\\sqrt{2}\\pm\\sqrt{98+480}}{2}$\n$=\\dfrac{7\\sqrt{2}\\pm 17\\sqrt{2}}{2}$\n\n$x>0$이므로 $\\overline{AE}=12\\sqrt{2}$이다.\n\n삼각형 $AEC$에서 $\\angle CEA=\\dfrac{3\\pi}{4}$이므로 코사인법칙에 의해\n$\\overline{AC}^2=(12\\sqrt{2})^2+6^2-2\\times 12\\sqrt{2}\\times 6\\cos\\dfrac{3\\pi}{4}$\n$=288+36+144$\n$=468$\n\n따라서 구하는 값은\n$\\overline{AC}^2+\\overline{CD}^2=468+26=494$\n\n따라서 정답은 ④이다.",
    "variantNote": "반원 내부 선분의 길이를 바꾸고 두 선분의 제곱의 차 대신 합을 구하는 문제"
  },
  {
    "id": 19,
    "questionType": "서술형",
    "content": "[서술형 1] 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n=2n^2-n+k$이고 $a_1+a_4=17$일 때, 상수 $k$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "3",
    "solution": "$n=1$일 때, 첫째항 $a_1$은\n$a_1=S_1=2\\times 1^2-1+k=k+1$\n\n$n\\ge 2$일 때, 일반항 $a_n$은\n$a_n=S_n-S_{n-1}$\n$=(2n^2-n+k)-\\{2(n-1)^2-(n-1)+k\\}$\n$=(2n^2-n)-(2n^2-5n+3)$\n$=4n-3$\n\n$n=4$를 대입하면\n$a_4=4\\times 4-3=13$\n\n$a_1+a_4=17$이므로\n$(k+1)+13=17$\n$k=3$\n\n따라서 구하는 상수 $k$의 값은 $3$이다.",
    "variantNote": "합 $S_n$을 주고 항들의 합을 구하는 문제 → 미지수가 포함된 $S_n$과 항의 합을 주고 상수 $k$를 구하는 문제"
  },
  {
    "id": 20,
    "questionType": "서술형",
    "content": "[서술형 2] 집합 $A=\\left\\{x\\,\\middle|\\,2\\sin^2\\dfrac{\\pi x}{2}>1+\\sin\\dfrac{\\pi x}{2}\\right\\}$에 대하여 실수 전체의 집합에서 정의된 함수 $f(x)=\\begin{cases} 3 & (x\\in A) \\\\ 0 & (x\\notin A) \\end{cases}$가 있다. $\\sum_{k=1}^{n}kf(k)=408$을 만족시키는 자연수 $n$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "65",
    "solution": "부등식 $2\\sin^2\\dfrac{\\pi x}{2}-\\sin\\dfrac{\\pi x}{2}-1>0$에서 $t=\\sin\\dfrac{\\pi x}{2}$라 하면\n$(2t+1)(t-1)>0$\n\n$-1\\le t\\le 1$이므로\n$t<-\\dfrac{1}{2}$\n따라서 $\\sin\\dfrac{\\pi x}{2}<-\\dfrac{1}{2}$이다.\n\n자연수 $k$에 대하여 $\\sin\\dfrac{\\pi k}{2}$의 값은 $1, 0, -1, 0$이 차례로 반복되므로 조건을 만족시키는 자연수 $k$는 $k=4r-1$ ($r$은 자연수)의 꼴이다.\n따라서 $k=3, 7, 11, \\cdots$일 때만 $f(k)=3$이고, 그 외의 자연수 $k$에 대해서는 $f(k)=0$이다.\n\n$n$ 이하의 $4r-1$ 꼴의 자연수가 $r$개 있다고 하면\n$\\sum_{k=1}^{n}kf(k)=3\\sum_{j=1}^{r}(4j-1)$\n$=3\\times\\dfrac{r\\{3+(4r-1)\\}}{2}$\n$=3r(2r+1)$\n\n이 값이 $408$이므로\n$3r(2r+1)=408$\n$r(2r+1)=136$\n$2r^2+r-136=0$\n$(r-8)(2r+17)=0$\n\n$r$은 자연수이므로 $r=8$이다.\n마지막으로 더해진 항은 $k=4\\times 8-1=31$이고, 그 다음으로 $f(k)=3$이 되는 항은 $k=35$이다.\n\n따라서 $31\\le n\\le 34$이므로 최솟값은 $m=31$, 최댓값은 $M=34$이다.\n그러므로 $M+m=34+31=65$이다.",
    "variantNote": "코사인 부등식을 사인 부등식으로 바꾸고 선택되는 자연수의 나머지와 합 조건을 바꾼 문제"
  },
  {
    "id": 21,
    "questionType": "서술형",
    "content": "[서술형 3] 아래 그림과 같이 $\\angle ABC=90^{\\circ}$인 직각삼각형 $ABC$에 대하여, 세 정사각형 $ABED, BCGF, ACHI$는 서로 겹치지 않는다. 선분 $AC$의 길이가 $2$이고 세 선분 $\\overline{EF}^2, \\overline{DI}^2, \\overline{GH}^2$이 이 순서대로 등비수열을 이룬다. 세 삼각형 $BEF, ADI, CGH$의 넓이를 각각 $S_1, S_2, S_3$이라 할 때, $(S_1+S_2+S_3)^2=p+q\\sqrt{21}$이다. $p+5q$의 값을 구하는 과정을 서술하시오. (단, 모든 점은 같은 평면 위에 있고, $p, q$는 유리수이다.)\n[그림: ∠ABC=90°인 직각삼각형 ABC의 세 변을 각각 한 변으로 하는 세 정사각형 ABED, BCGF, ACHI가 서로 겹치지 않게 바깥쪽에 그려지고, 세 선분 EF, DI, GH가 이어진 그림]",
    "choices": [],
    "answer": "12",
    "solution": "$B=(0,0)$, $C=(a,0)$, $A=(0,b)$ ($a>0, b>0$)로 놓으면 $\\overline{BC}=a$, $\\overline{AB}=b$이고 피타고라스 정리에 의해\n$a^2+b^2=\\overline{AC}^2=4$\n\n세 정사각형이 서로 겹치지 않도록 바깥쪽에 놓이므로 각 점의 좌표를 다음과 같이 둘 수 있다.\n$E=(-b,0)$, $D=(-b,b)$, $F=(0,-a)$, $G=(a,-a)$, $I=(b, b+a)$, $H=(a+b, a)$\n\n따라서 각 선분의 길이의 제곱은 다음과 같다.\n$\\overline{EF}^2=b^2+a^2=4$\n$\\overline{DI}^2=(2b)^2+a^2=a^2+4b^2$\n$\\overline{GH}^2=b^2+(2a)^2=4a^2+b^2$\n\n세 수 $\\overline{EF}^2, \\overline{DI}^2, \\overline{GH}^2$이 이 순서대로 등비수열을 이루므로\n$(\\overline{DI}^2)^2=\\overline{EF}^2\\cdot\\overline{GH}^2$\n$(a^2+4b^2)^2=4(4a^2+b^2)$\n\n$b^2=4-a^2$을 대입하여 정리하면\n$(16-3a^2)^2=4(4+3a^2)$\n$256-96a^2+9a^4=16+12a^2$\n$9a^4-108a^2+240=0$\n$3a^4-36a^2+80=0$\n\n근의 공식에 의해\n$a^2=\\dfrac{36\\pm\\sqrt{1296-960}}{6}=6\\pm\\dfrac{2\\sqrt{21}}{3}$\n\n$0<a^2<4$이므로 $a^2=6-\\dfrac{2\\sqrt{21}}{3}$이고\n$b^2=4-a^2=\\dfrac{2\\sqrt{21}}{3}-2$\n\n세 삼각형 $BEF, ADI, CGH$는 각각 밑변과 높이가 $a, b$이거나 끼인각의 사인값이 같으므로 넓이는 모두 $\\dfrac{ab}{2}$이다.\n따라서 $S_1+S_2+S_3=\\dfrac{3ab}{2}$이고\n$(S_1+S_2+S_3)^2=\\dfrac{9}{4}a^2b^2$\n$=\\dfrac{9}{4}\\left(6-\\dfrac{2\\sqrt{21}}{3}\\right)\\left(\\dfrac{2\\sqrt{21}}{3}-2\\right)$\n$=\\dfrac{9}{4}\\cdot\\dfrac{16(\\sqrt{21}-4)}{3}$\n$=12\\sqrt{21}-48$\n\n그러므로 $p=-48$, $q=12$이다.\n따라서 $p+5q=-48+60=12$이다.",
    "variantNote": "빗변의 길이와 등비수열 조건을 선분의 제곱의 등비수열로 바꾼 문제"
  }
];
