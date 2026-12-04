window.examTitle = "26_제일고_1학기_기말_고2_대수_유사";

window.questionBank = [
  {
    "id": 1,
    "score": 4,
    "questionType": "객관식",
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}}=6\\sqrt{2}$이고 $\\angle C=45^\\circ$일 때, 삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이는?",
    "choices": [
      "$6$",
      "$6\\sqrt{2}$",
      "$6\\sqrt{3}$",
      "$12$",
      "$12\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "각 $C$의 맞은편 변이 $\\mathrm{AB}$이므로 외접원의 반지름의 길이를 $R$이라 하면 사인법칙에 의해\n$\\dfrac{\\overline{\\mathrm{AB}}}{\\sin C}=2R$\n\n$\\overline{\\mathrm{AB}}=6\\sqrt{2}$, $C=45^\\circ$를 대입하면\n$\\dfrac{6\\sqrt{2}}{\\sin 45^\\circ}=2R$\n$\\dfrac{6\\sqrt{2}}{\\dfrac{\\sqrt{2}}{2}}=2R$\n$12=2R$\n$R=6$\n\n따라서 정답은 ①이다.",
    "variantNote": "외접원의 반지름과 각의 크기를 주고 변의 길이를 구하는 문제 → 변의 길이와 각의 크기를 주고 외접원의 반지름의 길이를 구하는 문제"
  },
  {
    "id": 2,
    "score": 4,
    "questionType": "객관식",
    "content": "공차가 $3$인 등차수열 $\\{a_n\\}$에 대하여 $a_4=7$일 때, 일반항 $a_n$은?",
    "choices": [
      "$a_n=3n-7$",
      "$a_n=3n-5$",
      "$a_n=3n-2$",
      "$a_n=3n+4$",
      "$a_n=4n-9$"
    ],
    "answer": "②",
    "solution": "등차수열 $\\{a_n\\}$의 첫째항을 $a_1$, 공차를 $d$라 하면\n$a_n=a_1+(n-1)d$\n\n$d=3$, $a_4=7$이므로\n$a_4=a_1+3\\cdot 3$\n$7=a_1+9$\n$a_1=-2$\n\n따라서 일반항 $a_n$은\n$a_n=-2+(n-1)\\cdot 3$\n$=-2+3n-3$\n$=3n-5$\n\n따라서 정답은 ②이다.",
    "variantNote": "첫째항과 공차를 직접 주는 조건 → 공차와 제4항을 주고 일반항을 구하는 조건"
  },
  {
    "id": 3,
    "score": 4,
    "questionType": "객관식",
    "content": "$\\displaystyle\\sum_{k=3}^{n}k^2=199$를 만족시키는 자연수 $n$의 값은? (단, $n\\ge 3$)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "제곱의 합 공식을 이용하기 위해 첫째항부터의 합으로 나타내면\n$\\displaystyle\\sum_{k=3}^{n}k^2=\\sum_{k=1}^{n}k^2-(1^2+2^2)$\n$=\\displaystyle\\sum_{k=1}^{n}k^2-5$\n\n주어진 식에 대입하면\n$\\displaystyle\\sum_{k=1}^{n}k^2-5=199$\n$\\displaystyle\\sum_{k=1}^{n}k^2=204$\n\n제곱의 합 공식에 의해\n$\\dfrac{n(n+1)(2n+1)}{6}=204$\n$n(n+1)(2n+1)=1224$\n\n$n=8$을 대입하면\n$8\\cdot 9\\cdot 17=1224$\n\n따라서 자연수 $n$의 값은 $8$이므로 정답은 ③이다.",
    "variantNote": "합의 값을 구하는 문제 → 합의 값을 주고 위끝 $n$을 구하는 문제"
  },
  {
    "id": 4,
    "score": 4,
    "questionType": "객관식",
    "content": "임의의 두 수열 $\\{a_n\\}$과 $\\{b_n\\}$에 대하여 항상 성립하는 것만을 <보기>에서 있는 대로 고른 것은?<br><br><보기><br>ㄱ. $\\displaystyle\\sum_{k=1}^{n}(a_k+2)=\\sum_{k=1}^{n}a_k+2n$<br>ㄴ. $\\displaystyle\\sum_{k=1}^{n}a_k^2=\\left(\\sum_{k=1}^{n}a_k\\right)^2$<br>ㄷ. $\\displaystyle\\sum_{k=1}^{n}(a_k-b_k)=\\sum_{k=1}^{n}a_k-\\sum_{k=1}^{n}b_k$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. 상수 $2$를 $n$번 더하면 $2n$이므로\n$\\displaystyle\\sum_{k=1}^{n}(a_k+2)=\\sum_{k=1}^{n}a_k+\\sum_{k=1}^{n}2$\n$=\\displaystyle\\sum_{k=1}^{n}a_k+2n$\n따라서 ㄱ은 항상 성립한다.\n\nㄴ. $n=2$, $a_1=1$, $a_2=1$일 때\n$\\displaystyle\\sum_{k=1}^{2}a_k^2=1^2+1^2=2$\n$\\displaystyle\\left(\\sum_{k=1}^{2}a_k\\right)^2=(1+1)^2=4$\n두 값이 다르므로 ㄴ은 항상 성립하지 않는다.\n\nㄷ. 합의 기호의 성질에 의해\n$\\displaystyle\\sum_{k=1}^{n}(a_k-b_k)=(a_1-b_1)+\\cdots+(a_n-b_n)$\n$=(a_1+\\cdots+a_n)-(b_1+\\cdots+b_n)$\n$=\\displaystyle\\sum_{k=1}^{n}a_k-\\sum_{k=1}^{n}b_k$\n따라서 ㄷ은 항상 성립한다.\n\n그러므로 항상 성립하는 것은 ㄱ, ㄷ이므로 정답은 ④이다.",
    "variantNote": "5개 명제 중 옳은 것 1개 고르기 → <보기>에서 옳은 것만을 있는 대로 고르기"
  },
  {
    "id": 5,
    "score": 4.1,
    "questionType": "객관식",
    "content": "첫째항이 $-15$이고, 첫째항부터 제$6$항까지의 합 $S_6$이 $-30$인 등차수열 $\\{a_n\\}$에 대한 설명으로 옳은 것은?",
    "choices": [
      "공차는 $3$이다.",
      "$a_8=15$이다.",
      "$S_{10}=30$이다.",
      "첫째항부터 제$n$항까지의 합 $S_n$은 $2n^2-19n$이다.",
      "처음으로 양수가 되는 항은 제$6$항이다."
    ],
    "answer": "③",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하자.\n첫째항이 $-15$이고 $S_6=-30$이므로 등차수열의 합 공식에 의해\n$\\dfrac{6\\{2\\cdot(-15)+(6-1)d\\}}{2}=-30$\n$3(-30+5d)=-30$\n$-30+5d=-10$\n$5d=20$\n$d=4$\n따라서 ①은 옳지 않다.\n\n일반항 $a_n$은\n$a_n=-15+(n-1)\\cdot 4$\n$=4n-19$\n\n$n=8$을 대입하면\n$a_8=4\\cdot 8-19$\n$=13$\n따라서 ②는 옳지 않다.\n\n첫째항부터 제$n$항까지의 합 $S_n$은\n$S_n=\\dfrac{n\\{2\\cdot(-15)+(n-1)\\cdot 4\\}}{2}$\n$=\\dfrac{n(4n-34)}{2}$\n$=2n^2-17n$\n\n$n=10$을 대입하면\n$S_{10}=2\\cdot 10^2-17\\cdot 10$\n$=200-170$\n$=30$\n따라서 ③은 옳다.\n\n$S_n=2n^2-17n$이므로 ④는 옳지 않다.\n\n$a_n>0$에서\n$4n-19>0$\n$n>\\dfrac{19}{4}$\n따라서 처음으로 양수가 되는 항은 제$5$항이므로 ⑤는 옳지 않다.\n\n그러므로 정답은 ③이다.",
    "variantNote": "두 항의 값을 주고 성질을 묻는 문제 → 첫째항과 부분합을 주고 성질을 묻는 문제"
  },
  {
    "id": 6,
    "score": 4.1,
    "questionType": "객관식",
    "content": "$\\displaystyle\\sum_{k=1}^{10}(k+1)^3-3\\sum_{k=2}^{10}k(k+1)$의 값은?",
    "choices": [
      "$3025$",
      "$3029$",
      "$3035$",
      "$3041$",
      "$3051$"
    ],
    "answer": "④",
    "solution": "두 합의 범위를 같게 맞추기 위해 첫 번째 합에서 $k=1$일 때의 항을 분리하면\n$\\displaystyle\\sum_{k=1}^{10}(k+1)^3-3\\sum_{k=2}^{10}k(k+1)$\n$=2^3+\\displaystyle\\sum_{k=2}^{10}\\{(k+1)^3-3k(k+1)\\}$\n\n합 안의 식을 전개하면\n$(k+1)^3-3k(k+1)=k^3+3k^2+3k+1-3k^2-3k$\n$=k^3+1$\n\n따라서 구하는 값은\n$8+\\displaystyle\\sum_{k=2}^{10}(k^3+1)$\n$=8+\\displaystyle\\sum_{k=1}^{10}(k^3+1)-(1^3+1)$\n$=6+\\displaystyle\\sum_{k=1}^{10}k^3+\\sum_{k=1}^{10}1$\n\n세제곱의 합 공식에 의해\n$\\displaystyle\\sum_{k=1}^{10}k^3=\\left\\{\\dfrac{10(10+1)}{2}\\right\\}^2$\n$=55^2$\n$=3025$\n\n또한 $\\displaystyle\\sum_{k=1}^{10}1=10$이므로 구하는 값은\n$6+3025+10=3041$\n\n따라서 정답은 ④이다.",
    "variantNote": "같은 범위의 두 합의 차를 구하는 문제 → 시작 항이 다른 두 합의 차에서 범위를 맞추어 계산하는 문제"
  },
  {
    "id": 7,
    "score": 4.4,
    "questionType": "객관식",
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\sin A=2\\sin B\\cos C$가 성립할 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가?",
    "choices": [
      "$\\triangle\\mathrm{ABC}$는 정삼각형",
      "$\\overline{\\mathrm{BC}}=\\overline{\\mathrm{AC}}$인 이등변삼각형",
      "$\\angle A=90^\\circ$인 직각삼각형",
      "$\\angle C=90^\\circ$인 직각삼각형",
      "$\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$인 이등변삼각형"
    ],
    "answer": "⑤",
    "solution": "각 $A, B, C$의 맞은편 변의 길이를 각각 $a=\\overline{\\mathrm{BC}}$, $b=\\overline{\\mathrm{CA}}$, $c=\\overline{\\mathrm{AB}}$라 하고, 외접원의 반지름의 길이를 $R$이라 하자.\n사인법칙에 의해\n$\\sin A=\\dfrac{a}{2R}$, $\\sin B=\\dfrac{b}{2R}$\n\n코사인법칙에 의해\n$\\cos C=\\dfrac{a^2+b^2-c^2}{2ab}$\n\n이를 주어진 식 $\\sin A=2\\sin B\\cos C$에 대입하면\n$\\dfrac{a}{2R}=2\\cdot\\dfrac{b}{2R}\\cdot\\dfrac{a^2+b^2-c^2}{2ab}$\n\n양변에 $2R$을 곱하고 약분하면\n$a=\\dfrac{a^2+b^2-c^2}{a}$\n$a^2=a^2+b^2-c^2$\n$b^2=c^2$\n\n$b>0$, $c>0$이므로 $b=c$이다.\n그러므로 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}$인 이등변삼각형이다.\n\n따라서 정답은 ⑤이다.",
    "variantNote": "변의 길이와 코사인값의 관계식 → 사인값과 코사인값의 관계식을 사인·코사인법칙으로 변형해 삼각형 판별하기"
  },
  {
    "id": 8,
    "score": 4.4,
    "questionType": "객관식",
    "content": "세 모서리의 길이가 $l$, $m$, $n$인 직육면체에서 $l$, $m$, $n$이 이 순서대로 등비수열을 이룬다. 이 직육면체의 부피가 $64$이고 모든 모서리의 길이의 합이 $56$일 때, 이 직육면체의 겉넓이는?",
    "choices": [
      "$56$",
      "$112$",
      "$128$",
      "$144$",
      "$168$"
    ],
    "answer": "②",
    "solution": "세 모서리의 길이 $l, m, n$은 양수이고 이 순서대로 등비수열을 이루므로\n$m^2=ln$\n\n부피가 $64$이므로\n$lmn=64$\n$m\\cdot m^2=64$\n$m^3=64$\n$m>0$이므로 $m=4$이고, $ln=16$이다.\n\n모든 모서리의 길이의 합이 $56$이므로\n$4(l+m+n)=56$\n$l+m+n=14$\n$m=4$를 대입하면\n$l+n=10$\n\n따라서 직육면체의 겉넓이는\n$2(lm+mn+nl)=2\\{m(l+n)+ln\\}$\n$=2(4\\cdot 10+16)$\n$=2\\cdot 56$\n$=112$\n\n따라서 정답은 ②이다.",
    "variantNote": "부피와 겉넓이를 주고 모든 모서리의 길이의 합을 구하는 문제 → 부피와 모든 모서리의 길이의 합을 주고 겉넓이를 구하는 문제"
  },
  {
    "id": 9,
    "score": 4.4,
    "questionType": "객관식",
    "content": "등차수열 $\\{a_n\\}$에 대하여 수열 $\\{b_n\\}$을 $b_n=a_n+a_{n+1}\\ (n=1, 2, 3, \\cdots)$이라 하자. $b_2=16$, $b_6=48$일 때, $a_8$의 값은?",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$34$"
    ],
    "answer": "④",
    "solution": "등차수열 $\\{a_n\\}$의 첫째항을 $a_1$, 공차를 $d$라 하면\n$a_n=a_1+(n-1)d$\n\n따라서 $b_2$와 $b_6$은\n$b_2=a_2+a_3=(a_1+d)+(a_1+2d)=2a_1+3d$\n$b_6=a_6+a_7=(a_1+5d)+(a_1+6d)=2a_1+11d$\n\n주어진 값을 대입하면\n$2a_1+3d=16$\n$2a_1+11d=48$\n\n아래 식에서 위 식을 빼면\n$8d=32$\n$d=4$\n\n$d=4$를 $2a_1+3d=16$에 대입하면\n$2a_1+12=16$\n$2a_1=4$\n$a_1=2$\n\n따라서 구하는 값은\n$a_8=2+7\\cdot 4=30$\n\n따라서 정답은 ④이다.",
    "variantNote": "첫째항과 $b_{10}$을 주는 조건 → $b_2$와 $b_6$의 두 항을 주고 $a_8$을 구하는 조건"
  },
  {
    "id": 10,
    "score": 4.5,
    "questionType": "객관식",
    "content": "수열 $\\{c_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{40}\\cos(k\\pi)c_k=-12$, $\\displaystyle\\sum_{k=1}^{20}c_{2k}=20$일 때, $\\displaystyle\\sum_{k=1}^{20}c_{2k-1}$의 값은?",
    "choices": [
      "$-32$",
      "$-8$",
      "$8$",
      "$12$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "자연수 $k$에 대하여 $\\cos(k\\pi)=(-1)^k$이므로 $k$가 홀수이면 $-1$, 짝수이면 $1$이다.\n\n따라서 주어진 합을 홀수 번째 항과 짝수 번째 항으로 나누면\n$\\displaystyle\\sum_{k=1}^{40}\\cos(k\\pi)c_k=-c_1+c_2-c_3+c_4-\\cdots-c_{39}+c_{40}$\n$=-\\displaystyle\\sum_{k=1}^{20}c_{2k-1}+\\sum_{k=1}^{20}c_{2k}$\n\n주어진 두 값을 대입하면\n$-\\displaystyle\\sum_{k=1}^{20}c_{2k-1}+20=-12$\n$-\\displaystyle\\sum_{k=1}^{20}c_{2k-1}=-32$\n$\\displaystyle\\sum_{k=1}^{20}c_{2k-1}=32$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "홀수항과 짝수항의 합을 주고 교대합을 구하는 문제 → 교대합과 짝수항의 합을 주고 홀수항의 합을 구하는 문제"
  },
  {
    "id": 11,
    "score": 4.5,
    "questionType": "객관식",
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n=n^2+2n$일 때, $\\displaystyle\\sum_{k=1}^{m}\\dfrac{1}{a_k a_{k+1}}=\\dfrac{4}{27}$을 만족시키는 자연수 $m$의 값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "첫째항은 $S_1$과 같으므로\n$a_1=S_1=1^2+2\\cdot 1=3$\n\n$n\\ge 2$일 때 $a_n=S_n-S_{n-1}$이므로\n$a_n=(n^2+2n)-\\{(n-1)^2+2(n-1)\\}$\n$=(n^2+2n)-(n^2-2n+1+2n-2)$\n$=(n^2+2n)-(n^2-1)$\n$=2n+1$\n\n$n=1$을 대입해도 $2\\cdot 1+1=3=a_1$이므로 모든 자연수 $n$에 대하여 $a_n=2n+1$이다.\n따라서\n$\\dfrac{1}{a_k a_{k+1}}=\\dfrac{1}{(2k+1)(2k+3)}$\n$=\\dfrac{1}{2}\\left(\\dfrac{1}{2k+1}-\\dfrac{1}{2k+3}\\right)$\n\n$k=1$부터 $m$까지의 합을 펼치면\n$\\displaystyle\\sum_{k=1}^{m}\\dfrac{1}{a_k a_{k+1}}=\\dfrac{1}{2}\\left\\{\\left(\\dfrac{1}{3}-\\dfrac{1}{5}\\right)+\\left(\\dfrac{1}{5}-\\dfrac{1}{7}\\right)+\\cdots+\\left(\\dfrac{1}{2m+1}-\\dfrac{1}{2m+3}\\right)\\right\\}$\n$=\\dfrac{1}{2}\\left(\\dfrac{1}{3}-\\dfrac{1}{2m+3}\\right)$\n$=\\dfrac{1}{2}\\cdot\\dfrac{2m}{3(2m+3)}$\n$=\\dfrac{m}{3(2m+3)}$\n\n주어진 조건에 의해\n$\\dfrac{m}{3(2m+3)}=\\dfrac{4}{27}$\n$27m=12(2m+3)$\n$9m=4(2m+3)$\n$9m=8m+12$\n$m=12$\n\n따라서 정답은 ③이다.",
    "variantNote": "합의 값을 구하는 문제 → 합의 값을 주고 위끝 $m$을 구하는 문제"
  },
  {
    "id": 12,
    "score": 4.5,
    "questionType": "객관식",
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\angle A+\\angle B:\\angle B+\\angle C:\\angle C+\\angle A=4:5:3$이고 $\\overline{\\mathrm{AB}}=8\\sqrt{3}$일 때, 삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이는?",
    "choices": [
      "$2\\sqrt{3}$",
      "$4$",
      "$6$",
      "$4\\sqrt{3}$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "주어진 비에 따라 양수 $t$에 대하여\n$A+B=4t$, $B+C=5t$, $C+A=3t$\n\n세 식을 모두 더하면\n$2(A+B+C)=12t$\n$A+B+C=6t$\n\n삼각형의 세 내각의 합은 $180^\\circ$이므로\n$6t=180^\\circ$\n$t=30^\\circ$\n\n따라서 각 $C$의 크기는\n$C=(A+B+C)-(A+B)$\n$=6t-4t$\n$=2t$\n$=60^\\circ$\n\n외접원의 반지름의 길이를 $R$이라 하면 사인법칙에 의해\n$\\dfrac{\\overline{\\mathrm{AB}}}{\\sin C}=2R$\n\n$\\overline{\\mathrm{AB}}=8\\sqrt{3}$, $C=60^\\circ$를 대입하면\n$\\dfrac{8\\sqrt{3}}{\\sin 60^\\circ}=2R$\n$\\dfrac{8\\sqrt{3}}{\\dfrac{\\sqrt{3}}{2}}=2R$\n$16=2R$\n$R=8$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "외접원의 반지름을 주고 변의 길이를 구하는 문제 → 변의 길이를 주고 외접원의 반지름의 길이를 구하는 문제"
  },
  {
    "id": 13,
    "score": 4.5,
    "questionType": "객관식",
    "content": "삼각형 $\\mathrm{ABC}$의 둘레의 길이가 $30$이고 $\\sin A:\\sin B:\\sin C=3:5:7$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$5\\sqrt{3}$",
      "$\\dfrac{15\\sqrt{3}}{2}$",
      "$10\\sqrt{3}$",
      "$12\\sqrt{3}$",
      "$15\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "각 $A, B, C$의 맞은편 변의 길이를 각각 $a, b, c$라 하자.\n사인법칙에 의해 세 변의 길이의 비는 대응하는 사인값의 비와 같으므로\n$a:b:c=\\sin A:\\sin B:\\sin C=3:5:7$\n\n양수 $t$에 대하여 $a=3t$, $b=5t$, $c=7t$라 놓으면 둘레의 길이가 $30$이므로\n$3t+5t+7t=30$\n$15t=30$\n$t=2$\n\n따라서 세 변의 길이는 $a=6$, $b=10$, $c=14$이다.\n코사인법칙을 이용하여 $\\cos C$를 구하면\n$\\cos C=\\dfrac{a^2+b^2-c^2}{2ab}$\n$=\\dfrac{6^2+10^2-14^2}{2\\cdot 6\\cdot 10}$\n$=\\dfrac{36+100-196}{120}$\n$=\\dfrac{-60}{120}$\n$=-\\dfrac{1}{2}$\n\n$0^\\circ<C<180^\\circ$이므로 $C=120^\\circ$이고 $\\sin C=\\dfrac{\\sqrt{3}}{2}$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는\n$\\dfrac{1}{2}ab\\sin C=\\dfrac{1}{2}\\cdot 6\\cdot 10\\cdot\\dfrac{\\sqrt{3}}{2}$\n$=15\\sqrt{3}$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "삼각형의 넓이를 주고 둘레의 길이를 구하는 문제 → 둘레의 길이를 주고 삼각형의 넓이를 구하는 문제"
  },
  {
    "id": 14,
    "score": 4.5,
    "questionType": "객관식",
    "content": "두 함수 $y=4x^2$, $y=x^2$의 그래프와 직선 $x=k\\ (k>0)$가 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 직선 $x=k$가 $x$축과 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{OC}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{AC}}$가 이 순서대로 등비수열을 이룰 때, 양수 $k$의 값은? (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [
      "$4$",
      "$8$",
      "$16$",
      "$32$",
      "$64$"
    ],
    "answer": "①",
    "solution": "직선 $x=k$와 두 곡선의 교점은 각각\n$\\mathrm{A}(k, 4k^2)$, $\\mathrm{B}(k, k^2)$\n이고, $x$축과의 교점은 $\\mathrm{C}(k, 0)$이다.\n\n$k>0$이므로 세 선분의 길이는\n$\\overline{\\mathrm{OC}}=k$\n$\\overline{\\mathrm{BC}}=k^2$\n$\\overline{\\mathrm{AC}}=4k^2$\n\n$\\overline{\\mathrm{OC}}$, $\\overline{\\mathrm{BC}}$, $\\overline{\\mathrm{AC}}$가 이 순서대로 등비수열을 이루므로\n$\\overline{\\mathrm{BC}}^2=\\overline{\\mathrm{OC}}\\cdot\\overline{\\mathrm{AC}}$\n$(k^2)^2=k\\cdot 4k^2$\n$k^4=4k^3$\n\n$k>0$이므로 양변을 $k^3$으로 나누면\n$k=4$\n\n따라서 정답은 ①이다.",
    "variantNote": "무리함수 그래프의 교점과 등비수열 → 이차함수 그래프의 교점과 등비수열"
  },
  {
    "id": 15,
    "score": 5,
    "questionType": "객관식",
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, 모든 자연수 $n$에 대하여 $2S_n=(n+3)a_{n+1}$이 성립한다. $a_1=10$일 때, $a_{10}$의 값은?",
    "choices": [
      "$12$",
      "$13$",
      "$15$",
      "$24$",
      "$26$"
    ],
    "answer": "②",
    "solution": "주어진 식에 $n=1$을 대입하면\n$2S_1=4a_2$\n$S_1=a_1=10$이므로\n$20=4a_2$\n$a_2=5$\n\n$n\\ge 2$일 때 주어진 식에서 $n$과 $n-1$일 때의 식을 나란히 쓰면\n$2S_n=(n+3)a_{n+1}$\n$2S_{n-1}=(n+2)a_n$\n\n첫째 식에서 둘째 식을 빼면 $S_n-S_{n-1}=a_n$이므로\n$2a_n=(n+3)a_{n+1}-(n+2)a_n$\n$(n+4)a_n=(n+3)a_{n+1}$\n$a_{n+1}=\\dfrac{n+4}{n+3}a_n$\n\n이 식에 $n=2, 3, \\cdots, 9$를 차례로 대입하면\n$a_3=\\dfrac{6}{5}a_2$, $a_4=\\dfrac{7}{6}a_3$, $\\cdots$, $a_{10}=\\dfrac{13}{12}a_9$\n\n변끼리 모두 곱하여 약분하면\n$a_{10}=a_2\\cdot\\dfrac{6}{5}\\cdot\\dfrac{7}{6}\\cdot\\dfrac{8}{7}\\cdots\\dfrac{13}{12}$\n$=5\\cdot\\dfrac{13}{5}$\n$=13$\n\n따라서 정답은 ②이다.",
    "variantNote": "관계식 $2S_n=(n+2)a_{n+1}$을 $2S_n=(n+3)a_{n+1}$로 바꾸어 점화식과 초기항 관계 변형"
  },
  {
    "id": 16,
    "score": 5,
    "questionType": "객관식",
    "content": "그림과 같이 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}=10$, $\\overline{\\mathrm{AC}}=12$인 삼각형 $\\mathrm{ABC}$에 대하여 선분 $\\mathrm{BC}$를 지름으로 하는 반원이 선분 $\\mathrm{AC}$와 만나는 점 중 $\\mathrm{C}$가 아닌 점을 $\\mathrm{D}$라 하자. 호 $\\mathrm{CD}$ 위의 점 $\\mathrm{E}$를 $\\overline{\\mathrm{DE}}=\\overline{\\mathrm{CE}}$가 되도록 잡을 때, 선분 $\\mathrm{CE}$의 길이는?<br>[그림: $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}=10$, $\\overline{\\mathrm{AC}}=12$인 삼각형 $\\mathrm{ABC}$에서 선분 $\\mathrm{BC}$를 지름으로 하는 반원이 선분 $\\mathrm{AC}$와 만나는 점을 $\\mathrm{D}$, 호 $\\mathrm{CD}$ 위의 $\\overline{\\mathrm{DE}}=\\overline{\\mathrm{CE}}$인 점을 $\\mathrm{E}$로 하여 선분 $\\mathrm{BD}$, $\\mathrm{DE}$, $\\mathrm{CE}$를 그은 그림]",
    "choices": [
      "$\\sqrt{10}$",
      "$2\\sqrt{3}$",
      "$\\sqrt{14}$",
      "$4$",
      "$\\sqrt{17}$"
    ],
    "answer": "①",
    "solution": "삼각형 $\\mathrm{ABC}$에서 코사인법칙에 의해\n$\\cos C=\\dfrac{\\overline{\\mathrm{AC}}^2+\\overline{\\mathrm{BC}}^2-\\overline{\\mathrm{AB}}^2}{2\\cdot\\overline{\\mathrm{AC}}\\cdot\\overline{\\mathrm{BC}}}$\n$=\\dfrac{12^2+10^2-10^2}{2\\cdot 12\\cdot 10}$\n$=\\dfrac{144}{240}$\n$=\\dfrac{3}{5}$\n\n선분 $\\mathrm{BC}$가 반원의 지름이므로 $\\angle\\mathrm{BDC}=90^\\circ$이다.\n직각삼각형 $\\mathrm{BCD}$에서\n$\\overline{\\mathrm{CD}}=\\overline{\\mathrm{BC}}\\cos C$\n$=10\\cdot\\dfrac{3}{5}$\n$=6$\n\n반원의 중심을 $\\mathrm{O}$, 현 $\\mathrm{CD}$의 중점을 $\\mathrm{H}$라 하자.\n반지름의 길이는 $\\overline{\\mathrm{OC}}=\\overline{\\mathrm{OE}}=5$이고, $\\overline{\\mathrm{CH}}=\\dfrac{1}{2}\\overline{\\mathrm{CD}}=3$이다.\n원의 중심에서 현의 중점을 이은 선분은 현에 수직이므로 $\\overline{\\mathrm{OH}}\\perp\\overline{\\mathrm{CD}}$이다.\n직각삼각형 $\\mathrm{OHC}$에서 피타고라스 정리에 의해\n$\\overline{\\mathrm{OH}}=\\sqrt{\\overline{\\mathrm{OC}}^2-\\overline{\\mathrm{CH}}^2}$\n$=\\sqrt{5^2-3^2}$\n$=4$\n\n$\\overline{\\mathrm{DE}}=\\overline{\\mathrm{CE}}$이므로 점 $\\mathrm{E}$는 선분 $\\mathrm{CD}$의 수직이등분선 위에 있고, 점 $\\mathrm{H}$는 선분 $\\mathrm{OE}$ 위에 있다.\n따라서\n$\\overline{\\mathrm{EH}}=\\overline{\\mathrm{OE}}-\\overline{\\mathrm{OH}}$\n$=5-4$\n$=1$\n\n직각삼각형 $\\mathrm{EHC}$에서 피타고라스 정리에 의해\n$\\overline{\\mathrm{CE}}=\\sqrt{\\overline{\\mathrm{CH}}^2+\\overline{\\mathrm{EH}}^2}$\n$=\\sqrt{3^2+1^2}$\n$=\\sqrt{10}$\n\n따라서 정답은 ①이다.",
    "variantNote": "이등변삼각형의 조건을 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}$로 바꾸고, 삼각형 $\\mathrm{EDC}$의 넓이 대신 선분 $\\mathrm{CE}$의 길이를 묻도록 변형"
  },
  {
    "id": 17,
    "score": 5,
    "questionType": "객관식",
    "content": "그림과 같이 점 $\\mathrm{O}$가 중심이고 반지름의 길이가 $3$인 원이 있다. 원 밖의 한 점 $\\mathrm{P}$에서 원에 그은 두 접선의 접점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, $\\mathrm{A}$, $\\mathrm{B}$가 아닌 원 위의 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}}=\\dfrac{24}{5}$일 때, $\\overline{\\mathrm{AP}}$의 길이는?<br>[그림: 점 $\\mathrm{O}$가 중심인 원 위의 세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$로 이루어진 삼각형 $\\mathrm{ABC}$와 원 밖의 점 $\\mathrm{P}$에서 원에 그은 두 접선 $\\mathrm{PA}$, $\\mathrm{PB}$를 그린 그림]",
    "choices": [
      "$3$",
      "$\\dfrac{16}{5}$",
      "$4$",
      "$\\dfrac{24}{5}$",
      "$5$"
    ],
    "answer": "③",
    "solution": "원 밖의 한 점 $\\mathrm{P}$에서 원에 그은 두 접선의 길이는 같으므로 $\\overline{\\mathrm{PA}}=\\overline{\\mathrm{PB}}$이고, 반지름의 길이가 같으므로 $\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OB}}=3$이다.\n따라서 선분 $\\mathrm{OP}$는 선분 $\\mathrm{AB}$의 수직이등분선이다.\n두 선분 $\\mathrm{OP}$와 $\\mathrm{AB}$의 교점을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{OP}}\\perp\\overline{\\mathrm{AB}}$이고\n$\\overline{\\mathrm{AM}}=\\dfrac{1}{2}\\overline{\\mathrm{AB}}=\\dfrac{12}{5}$\n\n직각삼각형 $\\mathrm{OMA}$에서 피타고라스 정리에 의해\n$\\overline{\\mathrm{OM}}=\\sqrt{\\overline{\\mathrm{OA}}^2-\\overline{\\mathrm{AM}}^2}$\n$=\\sqrt{3^2-\\left(\\dfrac{12}{5}\\right)^2}$\n$=\\sqrt{9-\\dfrac{144}{25}}$\n$=\\sqrt{\\dfrac{81}{25}}$\n$=\\dfrac{9}{5}$\n\n반지름과 접선은 접점에서 수직이므로 $\\angle\\mathrm{OAP}=90^\\circ$이다.\n두 직각삼각형 $\\mathrm{OMA}$와 $\\mathrm{OAP}$는 $\\angle\\mathrm{AOM}$을 공통으로 가지므로 닮음이다.\n대응하는 변의 길이의 비에 의해\n$\\dfrac{\\overline{\\mathrm{OM}}}{\\overline{\\mathrm{OA}}}=\\dfrac{\\overline{\\mathrm{OA}}}{\\overline{\\mathrm{OP}}}$\n$\\dfrac{\\dfrac{9}{5}}{3}=\\dfrac{3}{\\overline{\\mathrm{OP}}}$\n$\\dfrac{3}{5}=\\dfrac{3}{\\overline{\\mathrm{OP}}}$\n$\\overline{\\mathrm{OP}}=5$\n\n직각삼각형 $\\mathrm{OAP}$에서 피타고라스 정리에 의해\n$\\overline{\\mathrm{AP}}=\\sqrt{\\overline{\\mathrm{OP}}^2-\\overline{\\mathrm{OA}}^2}$\n$=\\sqrt{5^2-3^2}$\n$=4$\n\n따라서 정답은 ③이다.",
    "variantNote": "접선의 길이를 주고 현의 길이를 구하는 문제 → 현의 길이를 주고 접선의 길이를 구하는 문제"
  },
  {
    "id": 18,
    "score": 5.1,
    "questionType": "객관식",
    "content": "모든 항이 자연수인 수열 $\\{a_n\\}$에 대하여 다음 조건을 모두 만족시키는 $a_1$의 값의 합은?<br><br>(가) $a_5=6$<br>(나) $1&lt;a_1&lt;20$<br>(다) 모든 자연수 $n$에 대하여 $a_{n+1}=\\begin{cases}a_n+1&(a_n\\text{이 홀수인 경우})\\\\\\dfrac{1}{2}a_n+2&(a_n\\text{이 짝수인 경우})\\end{cases}$가 성립한다.",
    "choices": [
      "$70$",
      "$75$",
      "$81$",
      "$87$",
      "$97$"
    ],
    "answer": "④",
    "solution": "앞 항을 $y$, 그다음 항을 $z$라 하여 $z$로부터 가능한 $y$를 거꾸로 구하자.\n$y$가 홀수이면 $z=y+1$이므로 $y=z-1$이고, 이는 $z-1$이 양의 홀수일 때만 가능하다.\n$y$가 짝수이면 $z=\\dfrac{1}{2}y+2$이므로 $y=2(z-2)$이고, 이는 $z\\ge 3$일 때 양의 짝수가 되어 가능하다.\n\n먼저 $a_5=6$에서\n$a_4=6-1=5$ 또는 $a_4=2(6-2)=8$\n둘 다 조건을 만족하므로 $a_4\\in\\{5, 8\\}$이다.\n\n가능한 $a_3$을 구하면\n$a_4=5$일 때, $5-1=4$는 홀수가 아니므로 제외되고 $a_3=2(5-2)=6$만 가능하다.\n$a_4=8$일 때, $a_3=8-1=7$ 또는 $a_3=2(8-2)=12$가 가능하다.\n따라서 $a_3\\in\\{6, 7, 12\\}$이다.\n\n가능한 $a_2$를 구하면\n$a_3=6$일 때, $a_2=6-1=5$ 또는 $a_2=2(6-2)=8$이다.\n$a_3=7$일 때, $7-1=6$은 홀수가 아니므로 제외되고 $a_2=2(7-2)=10$만 가능하다.\n$a_3=12$일 때, $a_2=12-1=11$ 또는 $a_2=2(12-2)=20$이다.\n따라서 $a_2\\in\\{5, 8, 10, 11, 20\\}$이다.\n\n마지막으로 가능한 $a_1$을 구하자.\n$a_2=5$일 때, $5-1=4$는 홀수가 아니므로 제외되고 $a_1=2(5-2)=6$만 가능하다.\n$a_2=8$일 때, $a_1=8-1=7$ 또는 $a_1=2(8-2)=12$이다.\n$a_2=10$일 때, $a_1=10-1=9$ 또는 $a_1=2(10-2)=16$이다.\n$a_2=11$일 때, $11-1=10$은 홀수가 아니므로 제외되고 $a_1=2(11-2)=18$만 가능하다.\n$a_2=20$일 때, $a_1=20-1=19$ 또는 $a_1=2(20-2)=36$이다.\n\n따라서 가능한 $a_1$은 $6, 7, 9, 12, 16, 18, 19, 36$이고, 이 중 $1<a_1<20$을 만족시키는 값은\n$6, 7, 9, 12, 16, 18, 19$\n\n구하는 합은\n$6+7+9+12+16+18+19=87$\n\n따라서 정답은 ④이다.",
    "variantNote": "3의 배수 여부에 따른 귀납적 정의 → 홀수/짝수 여부에 따른 귀납적 정의로 분기 조건 변경"
  },
  {
    "id": 19,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 1] 다음 그림과 같이 두 직선 $y=3x$와 $y=\\dfrac{1}{2}x$가 이루는 각의 크기를 $\\theta$라 할 때, $\\theta$의 값을 구하는 과정을 서술하시오. (단, $0^\\circ&lt;\\theta&lt;90^\\circ$이다.)<br>[그림: 좌표평면의 제1사분면과 제3사분면을 지나는 두 직선 $y=3x$와 $y=\\dfrac{1}{2}x$가 원점에서 만나고, 제1사분면에서 두 직선이 이루는 예각을 $\\theta$로 표시한 그림]",
    "choices": [],
    "answer": "$45^\\circ$",
    "solution": "직선 $y=3x$ 위의 점 $\\mathrm{P}(1, 3)$과 직선 $y=\\dfrac{1}{2}x$ 위의 점 $\\mathrm{Q}(2, 1)$을 잡으면, 원점 $\\mathrm{O}(0, 0)$에 대하여 $\\angle\\mathrm{POQ}=\\theta$이다.\n\n두 점 사이의 거리 공식에 의해\n$\\overline{\\mathrm{OP}}^2=(1-0)^2+(3-0)^2=10$\n$\\overline{\\mathrm{OQ}}^2=(2-0)^2+(1-0)^2=5$\n$\\overline{\\mathrm{PQ}}^2=(2-1)^2+(1-3)^2=5$\n\n따라서 $\\overline{\\mathrm{OP}}=\\sqrt{10}$, $\\overline{\\mathrm{OQ}}=\\sqrt{5}$이다.\n삼각형 $\\mathrm{OPQ}$에서 코사인법칙을 적용하면\n$\\cos\\theta=\\dfrac{\\overline{\\mathrm{OP}}^2+\\overline{\\mathrm{OQ}}^2-\\overline{\\mathrm{PQ}}^2}{2\\cdot\\overline{\\mathrm{OP}}\\cdot\\overline{\\mathrm{OQ}}}$\n$=\\dfrac{10+5-5}{2\\cdot\\sqrt{10}\\cdot\\sqrt{5}}$\n$=\\dfrac{10}{10\\sqrt{2}}$\n$=\\dfrac{\\sqrt{2}}{2}$\n\n$0^\\circ<\\theta<90^\\circ$이므로 $\\theta=45^\\circ$이다.",
    "variantNote": "두 직선이 이루는 둔각을 구하는 문제 → 제1사분면에서 두 직선이 이루는 예각을 구하는 문제"
  },
  {
    "id": 20,
    "score": 7,
    "questionType": "서술형",
    "content": "[서술형 2] 등비수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n=2\\cdot 3^n+k$일 때, $a_5-k$의 값을 구하는 과정을 서술하시오. (단, $k$는 상수이다.)",
    "choices": [],
    "answer": "$326$",
    "solution": "첫째항은 $S_1$과 같으므로\n$a_1=S_1=2\\cdot 3^1+k=6+k$\n\n제$2$항과 제$3$항은 이웃한 부분합의 차로 구하면\n$a_2=S_2-S_1=(2\\cdot 3^2+k)-(6+k)=18-6=12$\n$a_3=S_3-S_2=(2\\cdot 3^3+k)-(18+k)=54-18=36$\n\n등비수열 $\\{a_n\\}$의 공비를 $r$이라 하면\n$r=\\dfrac{a_3}{a_2}=\\dfrac{36}{12}=3$\n\n첫째항과 제$2$항 사이에도 같은 공비 $3$이 적용되므로\n$a_2=3a_1$\n$12=3(6+k)$\n$4=6+k$\n$k=-2$\n\n따라서 $a_1=6+(-2)=4$이고 공비가 $3$이므로\n$a_5=a_1r^4=4\\cdot 3^4=4\\cdot 81=324$\n\n그러므로 구하는 값은\n$a_5-k=324-(-2)=326$",
    "variantNote": "공비가 $2$인 등비수열의 합에서 $k+l$을 구하는 문제 → 공비가 $3$인 등비수열의 합에서 $a_5-k$를 구하는 문제"
  },
  {
    "id": 21,
    "score": 7,
    "questionType": "서술형",
    "content": "[서술형 3] 수열 $\\{a_n\\}$을 $a_n=2^{2n-1}+1\\ (n=1, 2, 3, \\cdots)$으로 정의할 때, 모든 자연수 $n$에 대하여 $a_n$이 $3$의 배수임을 수학적 귀납법으로 증명하시오.",
    "choices": [],
    "answer": "증명",
    "solution": "(i) $n=1$일 때,\n$a_1=2^1+1=3$이므로 $a_1$은 $3$의 배수이다.\n\n(ii) $n=k$일 때 $a_k$가 $3$의 배수라고 가정하면, 어떤 정수 $m$에 대하여\n$2^{2k-1}+1=3m$\n\n$n=k+1$일 때,\n$a_{k+1}=2^{2(k+1)-1}+1$\n$=2^{2k+1}+1$\n$=4\\cdot 2^{2k-1}+1$\n$=4(2^{2k-1}+1)-3$\n\n여기에 $2^{2k-1}+1=3m$을 대입하면\n$a_{k+1}=4\\cdot 3m-3$\n$=3(4m-1)$\n\n$m$이 정수이므로 $4m-1$도 정수이다.\n따라서 $n=k+1$일 때도 $a_{k+1}$은 $3$의 배수이다.\n\n(i), (ii)에 의해 모든 자연수 $n$에 대하여 $a_n=2^{2n-1}+1$은 $3$의 배수이다.",
    "variantNote": "$4^n-1$이 $3$의 배수임을 증명하는 문제 → $2^{2n-1}+1$이 $3$의 배수임을 증명하는 문제"
  }
];
