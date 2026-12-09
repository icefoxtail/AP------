window.examTitle = "26_순천고_1학기_기말_고2_대수_유사6";
window.examDisplayTitle = "";

window.questionBank = [
  {
    "id": 1,
    "score": 3.2,
    "questionType": "객관식",
    "content": "$\\cos\\left(-\\dfrac{4}{3}\\pi\\right)$의 값은? [3.2점]",
    "choices": [
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "②",
    "solution": "코사인함수는 $\\cos(-\\theta)=\\cos\\theta$를 만족시키므로 각을 양수로 바꾼다.\n$\\cos\\left(-\\dfrac{4}{3}\\pi\\right)=\\cos\\dfrac{4}{3}\\pi$\n\n각 $\\dfrac{4}{3}\\pi=\\pi+\\dfrac{\\pi}{3}$는 제3사분면의 각이므로 코사인값이 음수이다.\n$\\cos\\left(\\pi+\\dfrac{\\pi}{3}\\right)=-\\cos\\dfrac{\\pi}{3}$\n$=-\\dfrac{1}{2}$\n\n따라서 정답은 ②이다.",
    "variantNote": "사인 함수와 양의 각 → 코사인 함수와 음의 각",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q01-solution.svg",
    "solutionImageAlt": "반지름 2인 원에서 −4π/3의 동경과 4π/3의 동경은 x축에 대하여 대칭이고 둘 다 x좌표가 −1이다. 따라서 코사인은 가로좌표를 반지름으로 나눈 −1/2이다.",
    "solutionImageCaption": "x축 대칭인 동경의 같은 가로좌표"
  },
  {
    "id": 2,
    "score": 3.2,
    "questionType": "객관식",
    "content": "공비가 $\\sqrt{2}$인 등비수열 $\\{a_n\\}$의 제5항이 $24$일 때, 첫째항은? [3.2점]",
    "choices": [
      "$3$",
      "$3\\sqrt{2}$",
      "$6$",
      "$6\\sqrt{2}$",
      "$12$"
    ],
    "answer": "③",
    "solution": "등비수열 $\\{a_n\\}$의 첫째항을 $a_1$, 공비를 $r$이라 하면 일반항은 $a_n=a_1 r^{n-1}$이다.\n공비가 $\\sqrt{2}$이고 제5항이 $24$이므로\n$a_5=a_1(\\sqrt{2})^{5-1}$\n$24=a_1(\\sqrt{2})^4$\n$24=4a_1$\n\n양변을 $4$로 나누면\n$a_1=6$\n\n따라서 정답은 ③이다.",
    "variantNote": "첫째항과 공비를 주고 제5항을 구하는 문제 → 공비와 제5항을 주고 첫째항을 구하는 문제"
  },
  {
    "id": 3,
    "score": 3.3,
    "questionType": "객관식",
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_2=19$, $a_5=10$일 때, $a_k=-2$를 만족시키는 자연수 $k$의 값은? [3.3점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하자.\n$a_5$와 $a_2$의 차는 공차의 $3$배이므로\n$a_5-a_2=3d$\n$10-19=3d$\n$d=-3$\n\n제$k$항은 제2항에서 $k-2$칸 뒤에 있으므로\n$a_k=a_2+(k-2)d$\n$-2=19-3(k-2)$\n$3(k-2)=21$\n$k-2=7$\n$k=9$\n\n따라서 정답은 ③이다.",
    "variantNote": "항의 번호를 주고 항의 값을 구하는 문제 → 항의 값을 주고 항의 번호를 구하는 문제"
  },
  {
    "id": 4,
    "score": 3.3,
    "questionType": "객관식",
    "content": "넓이가 $36\\pi$인 원에 내접하는 삼각형 $\\mathrm{ABC}$에서 $\\overline{BC}=8$일 때, $\\sin A$의 값은? [3.3점]",
    "choices": [
      "$\\dfrac{2}{9}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이를 $R$이라 하자.\n외접원의 넓이가 $36\\pi$이므로\n$\\pi R^2=36\\pi$\n$R^2=36$\n$R=6$\n\n변 $\\mathrm{BC}$는 각 $A$의 대변이므로 사인법칙에 의하여\n$\\dfrac{\\overline{BC}}{\\sin A}=2R$\n$\\dfrac{8}{\\sin A}=12$\n$\\sin A=\\dfrac{8}{12}$\n$=\\dfrac{2}{3}$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "원의 둘레와 사인값을 주고 변의 길이를 구하는 문제 → 원의 넓이와 변의 길이를 주고 사인값을 구하는 문제"
  },
  {
    "id": 5,
    "score": 3.5,
    "questionType": "객관식",
    "content": "두 양수 $a$, $b$와 실수 $c$에 대하여 함수 $y=a\\sin\\left(bx-\\dfrac{\\pi}{4}\\right)+c$의 최댓값이 $5$, 최솟값이 $-1$, 주기가 $\\dfrac{\\pi}{3}$일 때, $a+b+c$의 값은? [3.5점]",
    "choices": [
      "$5$",
      "$7$",
      "$8$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$a>0$이므로 사인함수의 최댓값과 최솟값은 각각 $a+c$, $-a+c$이다.\n주어진 최댓값과 최솟값에서\n$a+c=5$\n$-a+c=-1$\n\n두 식을 변끼리 더하면\n$2c=4$\n$c=2$\n\n$c=2$를 첫 번째 식에 대입하면\n$a=3$\n\n$b>0$이고 주기가 $\\dfrac{\\pi}{3}$이므로\n$\\dfrac{2\\pi}{b}=\\dfrac{\\pi}{3}$\n$b=6$\n\n따라서 구하는 값은\n$a+b+c=3+6+2$\n$=11$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "식의 계수를 주고 최댓값·최솟값·주기를 구하는 문제 → 최댓값·최솟값·주기를 주고 식의 미정계수를 구하는 문제",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q05-solution.svg",
    "solutionImageAlt": "곡선은 높이 −1과 5 사이에서 진동한다. 가운데 높이는 2이며 인접한 두 최고점의 가로 간격은 π/3이다.",
    "solutionImageCaption": "사인함수의 진폭과 중심선 및 한 주기"
  },
  {
    "id": 6,
    "score": 3.5,
    "questionType": "객관식",
    "content": "삼각형 $\\mathrm{ABC}$에서 $\\overline{BC}=8$, $\\cos B=\\dfrac{\\sqrt{7}}{4}$이고 삼각형 $\\mathrm{ABC}$의 넓이가 $18$일 때, 선분 $\\mathrm{AB}$의 길이는? [3.5점]",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$12$",
      "$18$"
    ],
    "answer": "①",
    "solution": "삼각함수의 성질 $\\sin^2 B+\\cos^2 B=1$을 이용하여 $\\sin B$의 값을 구한다.\n$\\sin^2 B=1-\\left(\\dfrac{\\sqrt{7}}{4}\\right)^2$\n$=1-\\dfrac{7}{16}$\n$=\\dfrac{9}{16}$\n\n$B$는 삼각형의 내각이므로 $\\sin B>0$이다.\n$\\sin B=\\dfrac{3}{4}$\n\n두 변 $\\overline{AB}$, $\\overline{BC}$와 그 끼인각 $B$를 이용한 삼각형 $\\mathrm{ABC}$의 넓이는 $18$이므로\n$\\dfrac{1}{2}\\cdot\\overline{AB}\\cdot 8\\cdot\\dfrac{3}{4}=18$\n$3\\overline{AB}=18$\n$\\overline{AB}=6$\n\n따라서 정답은 ①이다.",
    "variantNote": "두 변의 길이와 코사인값을 주고 넓이를 구하는 문제 → 넓이와 한 변의 길이, 코사인값을 주고 다른 한 변의 길이를 구하는 문제",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q06-solution.svg",
    "solutionImageAlt": "밑변 BC가 8이고 A에서 내린 높이는 AH=9/2이다. AB의 길이 6에 sin B=3/4를 곱한 것이 바로 이 수선의 길이이다.",
    "solutionImageCaption": "끼인각 B에서 생기는 높이"
  },
  {
    "id": 7,
    "score": 3.6,
    "questionType": "객관식",
    "content": "첫째항이 $3$인 등차수열 $\\{a_n\\}$의 첫째항부터 제$10$항까지의 합이 $120$일 때, 제$7$항은? [3.6점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$21$"
    ],
    "answer": "④",
    "solution": "등차수열 $\\{a_n\\}$의 첫째항부터 제$10$항까지의 합이 $120$이므로\n$\\dfrac{10(a_1+a_{10})}{2}=120$\n$5(3+a_{10})=120$\n$3+a_{10}=24$\n$a_{10}=21$\n\n등차수열 $\\{a_n\\}$의 공차를 $d$라 하면 $a_{10}=a_1+9d$이므로\n$21=3+9d$\n$9d=18$\n$d=2$\n\n따라서 제$7$항은\n$a_7=a_1+6d$\n$=3+6\\cdot 2$\n$=15$\n\n따라서 정답은 ④이다.",
    "variantNote": "첫째항과 제5항을 주고 합을 구하는 문제 → 첫째항과 합을 주고 제7항을 구하는 문제"
  },
  {
    "id": 8,
    "score": 3.8,
    "questionType": "객관식",
    "content": "수열 $\\{a_n\\}$의 일반항이 $a_n=2n-1$일 때, $\\displaystyle\\sum_{k=1}^{m}\\dfrac{1}{\\sqrt{a_k}+\\sqrt{a_{k+1}}}=2$를 만족시키는 자연수 $m$의 값은? [3.8점]",
    "choices": [
      "$4$",
      "$12$",
      "$13$",
      "$24$",
      "$25$"
    ],
    "answer": "②",
    "solution": "$a_k=2k-1$, $a_{k+1}=2k+1$이므로 분모를 유리화한다.\n$\\dfrac{1}{\\sqrt{a_k}+\\sqrt{a_{k+1}}}=\\dfrac{1}{\\sqrt{2k-1}+\\sqrt{2k+1}}$\n$=\\dfrac{\\sqrt{2k+1}-\\sqrt{2k-1}}{(2k+1)-(2k-1)}$\n$=\\dfrac{\\sqrt{2k+1}-\\sqrt{2k-1}}{2}$\n\n$k=1$부터 $m$까지 차례로 대입하여 더하면 가운데 항들이 소거된다.\n$\\sum_{k=1}^{m}\\dfrac{1}{\\sqrt{a_k}+\\sqrt{a_{k+1}}}=\\dfrac{1}{2}\\left\\{(\\sqrt{3}-\\sqrt{1})+(\\sqrt{5}-\\sqrt{3})+\\cdots+(\\sqrt{2m+1}-\\sqrt{2m-1})\\right\\}$\n$=\\dfrac{\\sqrt{2m+1}-1}{2}$\n\n이 값이 $2$이므로\n$\\dfrac{\\sqrt{2m+1}-1}{2}=2$\n$\\sqrt{2m+1}-1=4$\n$\\sqrt{2m+1}=5$\n$2m+1=25$\n$m=12$\n\n따라서 정답은 ②이다.",
    "variantNote": "일반항 $n+3$과 항수 $32$를 주고 합을 구하는 문제 → 일반항 $2n-1$과 합의 값을 주고 항수 $m$을 구하는 문제"
  },
  {
    "id": 9,
    "score": 4,
    "questionType": "객관식",
    "content": "삼각형 $\\mathrm{ABC}$에 대하여 $\\overline{BC}=a$, $\\overline{CA}=b$, $\\overline{AB}=c$, 넓이를 $S$라 할 때, $2S\\cos A=b^2\\sin A$를 만족시키는 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가? [4.0점]",
    "choices": [
      "$a=b$인 이등변삼각형",
      "$b=c$인 이등변삼각형",
      "$A=\\dfrac{\\pi}{2}$인 직각삼각형",
      "$B=\\dfrac{\\pi}{2}$인 직각삼각형",
      "$C=\\dfrac{\\pi}{2}$인 직각삼각형"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이는 두 변 $b$, $c$와 끼인각 $A$를 이용하여 $S=\\dfrac{1}{2}bc\\sin A$로 나타낼 수 있다.\n이를 주어진 식 $2S\\cos A=b^2\\sin A$에 대입하면\n$bc\\sin A\\cos A=b^2\\sin A$\n\n$A$는 삼각형의 내각이므로 $\\sin A>0$이고, 변의 길이 $b>0$이므로 양변을 $b\\sin A$로 나누면\n$c\\cos A=b$\n\n코사인법칙에 의하여\n$a^2=b^2+c^2-2bc\\cos A$\n$=b^2+c^2-2b(c\\cos A)$\n$=b^2+c^2-2b^2$\n$=c^2-b^2$\n\n그러므로 $a^2+b^2=c^2$이다.\n따라서 $\\angle C=\\dfrac{\\pi}{2}$인 직각삼각형이다.\n\n따라서 정답은 ⑤이다.",
    "variantNote": "탄젠트가 포함된 넓이 조건으로 이등변삼각형을 판정하는 문제 → 사인·코사인이 포함된 넓이 조건으로 직각삼각형을 판정하는 문제",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q09-solution.svg",
    "solutionImageAlt": "변 a=BC와 b=CA가 C에서 직각을 이루고, c=AB는 맞은편 빗변인 대표 모양이다. 구체적인 변의 길이는 주어지지 않아 그림에 쓰지 않았다.",
    "solutionImageCaption": "c를 빗변으로 하는 직각삼각형"
  },
  {
    "id": 10,
    "score": 4,
    "questionType": "객관식",
    "content": "두 수열 $\\{a_n\\}$, $\\{b_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{10}(2a_k-b_k)=9$, $\\displaystyle\\sum_{k=1}^{10}(a_k+b_k+1)=22$일 때, $\\displaystyle\\sum_{k=1}^{10}(a_k-2b_k)$의 값은? [4.0점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$2$",
      "$5$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$A=\\displaystyle\\sum_{k=1}^{10}a_k$, $B=\\displaystyle\\sum_{k=1}^{10}b_k$라 두자.\n첫 번째 조건에서\n$2A-B=9$\n\n두 번째 조건에서 상수 $1$을 $k=1$부터 $10$까지 더하면 $10$이므로\n$A+B+10=22$\n$A+B=12$\n\n두 식을 변끼리 더하면\n$3A=21$\n$A=7$\n\n$A=7$을 $A+B=12$에 대입하면\n$B=5$\n\n따라서 구하는 값은\n$\\sum_{k=1}^{10}(a_k-2b_k)=A-2B$\n$=7-2\\cdot 5$\n$=-3$\n\n따라서 정답은 ①이다.",
    "variantNote": "상수항이 없는 두 수열의 합의 연립 → 상수항이 포함된 시그마 식을 정리하여 연립하는 문제"
  },
  {
    "id": 11,
    "score": 4.1,
    "questionType": "객관식",
    "content": "삼각형 $\\mathrm{ABC}$가 다음 조건을 만족시킨다고 하자. 이때, 삼각형 $\\mathrm{ABC}$의 외접원의 넓이는? [4.1점]<br><div class=\"note-box\">(가) $\\cos A=-\\dfrac{1}{2}$<br>(나) $\\overline{AB}:\\overline{AC}=3:5$이다.<br>(다) 삼각형 $\\mathrm{ABC}$의 넓이는 $15\\sqrt{3}$이다.</div>",
    "choices": [
      "$\\dfrac{49}{3}\\pi$",
      "$\\dfrac{76}{3}\\pi$",
      "$\\dfrac{98}{3}\\pi$",
      "$\\dfrac{196}{3}\\pi$",
      "$196\\pi$"
    ],
    "answer": "④",
    "solution": "(가) $\\cos A=-\\dfrac{1}{2}$이고 $0^\\circ<A<180^\\circ$이므로\n$A=120^\\circ$\n\n(나) $\\overline{AB}:\\overline{AC}=3:5$이므로 $\\overline{AB}=3t$, $\\overline{AC}=5t$ ($t>0$)라 두자.\n\n(다) 삼각형 $\\mathrm{ABC}$의 넓이가 $15\\sqrt{3}$이므로\n$\\dfrac{1}{2}\\cdot 3t\\cdot 5t\\cdot\\sin 120^\\circ=15\\sqrt{3}$\n$\\dfrac{1}{2}\\cdot 15t^2\\cdot\\dfrac{\\sqrt{3}}{2}=15\\sqrt{3}$\n$\\dfrac{15\\sqrt{3}}{4}t^2=15\\sqrt{3}$\n$t^2=4$\n\n$t>0$이므로 $t=2$이고, $\\overline{AB}=6$, $\\overline{AC}=10$이다.\n\n코사인법칙에 의하여 $\\overline{BC}$의 길이를 구하면\n$\\overline{BC}^2=6^2+10^2-2\\cdot 6\\cdot 10\\cdot\\cos 120^\\circ$\n$=36+100-120\\cdot\\left(-\\dfrac{1}{2}\\right)$\n$=196$\n$\\overline{BC}=14$\n\n외접원의 반지름의 길이를 $R$이라 하면 사인법칙에 의하여\n$2R=\\dfrac{\\overline{BC}}{\\sin 120^\\circ}$\n$=\\dfrac{14}{\\dfrac{\\sqrt{3}}{2}}$\n$=\\dfrac{28}{\\sqrt{3}}$\n$R=\\dfrac{14}{\\sqrt{3}}$\n\n따라서 외접원의 넓이는\n$\\pi R^2=\\pi\\left(\\dfrac{14}{\\sqrt{3}}\\right)^2$\n$=\\dfrac{196}{3}\\pi$\n\n따라서 정답은 ④이다.",
    "variantNote": "예각 조건과 외접원 넓이를 주고 삼각형 넓이를 구하는 문제 → 둔각 조건과 삼각형 넓이를 주고 외접원 넓이를 구하는 문제",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q11-solution.svg",
    "solutionImageAlt": "AB=6, AC=10과 끼인각 120도로 결정된 삼각형을 외접원에 놓았다. A의 맞은편 변 BC는 14이고 O에서 B까지가 반지름이다.",
    "solutionImageCaption": "둔각 A의 대변과 외접원의 반지름"
  },
  {
    "id": 12,
    "score": 4.2,
    "questionType": "객관식",
    "content": "함수 $y=\\tan\\left(2x-\\dfrac{\\pi}{3}\\right)+4$의 그래프에 대한 설명으로 옳은 것은? [4.2점]",
    "choices": [
      "정의역은 $x\\ne\\dfrac{n\\pi}{2}+\\dfrac{5\\pi}{12}$ (단, $n$은 정수)인 실수 전체의 집합이다.",
      "주기는 $\\pi$이다.",
      "최솟값은 $4$이다.",
      "점 $\\left(\\dfrac{\\pi}{3},\\ 4\\right)$를 지난다.",
      "함수 $y=\\tan 2x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{3}$만큼, $y$축의 방향으로 $4$만큼 평행이동한 것이다."
    ],
    "answer": "①",
    "solution": "함수 $y=\\tan\\left(2x-\\dfrac{\\pi}{3}\\right)+4$의 성질을 보기별로 판단한다.\n\n① 탄젠트함수가 정의되지 않는 점근선은 각이 $n\\pi+\\dfrac{\\pi}{2}$ ($n$은 정수)일 때이므로\n$2x-\\dfrac{\\pi}{3}=n\\pi+\\dfrac{\\pi}{2}$\n$2x=n\\pi+\\dfrac{5\\pi}{6}$\n$x=\\dfrac{n\\pi}{2}+\\dfrac{5\\pi}{12}$\n따라서 정의역은 $x\\ne\\dfrac{n\\pi}{2}+\\dfrac{5\\pi}{12}$ ($n$은 정수)인 실수 전체의 집합이다. 참이다.\n\n② 탄젠트함수의 주기가 $\\pi$이므로 이 함수의 주기는 $\\dfrac{\\pi}{2}$이다. 거짓이다.\n\n③ 탄젠트함수의 치역은 실수 전체의 집합이므로 최솟값은 존재하지 않는다. 거짓이다.\n\n④ $x=\\dfrac{\\pi}{3}$을 대입하면\n$y=\\tan\\left(\\dfrac{2\\pi}{3}-\\dfrac{\\pi}{3}\\right)+4=\\sqrt{3}+4\\ne 4$\n이므로 점 $\\left(\\dfrac{\\pi}{3},\\ 4\\right)$를 지나지 않는다. 거짓이다.\n\n⑤ $y=\\tan\\left\\{2\\left(x-\\dfrac{\\pi}{6}\\right)\\right\\}+4$이므로 함수 $y=\\tan 2x$의 그래프를 $x$축의 방향으로 $\\dfrac{\\pi}{6}$만큼, $y$축의 방향으로 $4$만큼 평행이동한 것이다. 거짓이다.\n\n따라서 정답은 ①이다.",
    "variantNote": "옳지 않은 것을 고르는 문제 → 정의역·평행이동 등의 보기를 포함한 옳은 것 고르는 문제"
  },
  {
    "id": 13,
    "score": 4.2,
    "questionType": "객관식",
    "content": "첫째항이 $3$인 등비수열 $\\{a_n\\}$에 대하여 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n=45$, $S_{2n}=765$일 때, $\\displaystyle\\sum_{k=1}^{n}a_{2k-1}$의 값은? [4.2점]",
    "choices": [
      "$85$",
      "$255$",
      "$340$",
      "$510$",
      "$765$"
    ],
    "answer": "②",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$이라 하자.\n$S_{2n}$은 처음 $n$개 항의 합 $S_n$과 그다음 $n$개 항의 합 $r^n S_n$의 합이므로\n$S_{2n}=S_n(1+r^n)$\n$765=45(1+r^n)$\n$1+r^n=17$\n$r^n=16$\n\n$r=1$이면 $S_{2n}=2S_n$이어야 하므로 $r\\ne 1$이다.\n첫째항이 $3$인 등비수열의 합 공식을 적용하면\n$S_n=\\dfrac{3(r^n-1)}{r-1}=45$\n$\\dfrac{3(16-1)}{r-1}=45$\n$\\dfrac{45}{r-1}=45$\n$r=2$\n\n구하는 합 $\\displaystyle\\sum_{k=1}^{n}a_{2k-1}=a_1+a_3+\\cdots+a_{2n-1}$은 첫째항이 $a_1=3$, 공비가 $r^2=4$, 항의 개수가 $n$인 등비수열의 합이므로\n$\\sum_{k=1}^{n}a_{2k-1}=\\dfrac{3(4^n-1)}{4-1}$\n$=4^n-1$\n\n$4^n=(2^n)^2=(r^n)^2=16^2=256$이므로\n$4^n-1=256-1$\n$=255$\n\n따라서 정답은 ②이다.",
    "variantNote": "첫째항이 1이고 짝수 번째 항의 합을 구하는 문제 → 첫째항이 3이고 홀수 번째 항의 합을 구하는 문제"
  },
  {
    "id": 14,
    "score": 4.3,
    "questionType": "객관식",
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $S_n=n^2-7n+4$이다. $\\displaystyle\\sum_{k=1}^{7}|a_k|$의 값은? [4.3점]",
    "choices": [
      "$4$",
      "$16$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "③",
    "solution": "첫째항은 $S_1$과 같으므로\n$a_1=S_1=1^2-7\\cdot 1+4=-2$\n\n$n\\ge 2$일 때 $a_n=S_n-S_{n-1}$이므로\n$a_n=(n^2-7n+4)-\\{(n-1)^2-7(n-1)+4\\}$\n$=(n^2-7n+4)-(n^2-9n+12)$\n$=2n-8$\n\n따라서 제2항부터 제7항까지 차례로 구하면\n$a_2=-4,\\ a_3=-2,\\ a_4=0,\\ a_5=2,\\ a_6=4,\\ a_7=6$\n\n구하는 절댓값의 합은\n$\\sum_{k=1}^{7}|a_k|=|-2|+|-4|+|-2|+|0|+|2|+|4|+|6|$\n$=2+4+2+0+2+4+6$\n$=20$\n\n따라서 정답은 ③이다.",
    "variantNote": "양수에서 시작해 감소하는 수열의 절댓값 합 → 음수에서 시작해 증가하는 수열의 절댓값 합"
  },
  {
    "id": 15,
    "score": 4.4,
    "questionType": "객관식",
    "content": "다음 그림과 같이 $0\\le x<12$에서 함수 $y=6\\cos\\dfrac{\\pi}{3}x$의 그래프와 직선 $y=-3$이 만나는 네 점을 $x$좌표가 작은 것부터 차례로 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$라 하자. 이때, 삼각형 $\\mathrm{BOC}$의 넓이를 $S$, 선분 $\\mathrm{AD}$의 길이를 $l$이라 할 때, $S+l$의 값은? [4.4점]\n[그림: 0≤x<12에서 함수 y=6cos(πx/3)의 그래프(x=12에서 빈 동그라미)와 직선 y=-3이 만나는 네 점을 왼쪽부터 A, B, C, D라 하고, 원점 O와 두 점 B, C를 각각 선분으로 이은 그림]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$14$",
      "$20$"
    ],
    "answer": "④",
    "solution": "두 그래프의 교점에서는 $y$좌표가 같으므로\n$6\\cos\\dfrac{\\pi}{3}x=-3$\n$\\cos\\dfrac{\\pi}{3}x=-\\dfrac{1}{2}$\n\n$0\\le x<12$이므로 각의 범위는 $0\\le\\dfrac{\\pi}{3}x<4\\pi$이다.\n이 범위에서 코사인값이 $-\\dfrac{1}{2}$인 각은\n$\\dfrac{\\pi}{3}x=\\dfrac{2\\pi}{3},\\ \\dfrac{4\\pi}{3},\\ \\dfrac{8\\pi}{3},\\ \\dfrac{10\\pi}{3}$\n\n따라서 네 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$, $\\mathrm{D}$의 $x$좌표는 순서대로\n$2,\\ 4,\\ 8,\\ 10$\n\n두 점 $\\mathrm{B}(4,\\ -3)$, $\\mathrm{C}(8,\\ -3)$는 직선 $y=-3$ 위에 있으므로\n$\\overline{BC}=8-4=4$\n\n원점 $\\mathrm{O}$에서 직선 $y=-3$까지의 거리는 $3$이므로 삼각형 $\\mathrm{BOC}$의 넓이는\n$S=\\dfrac{1}{2}\\cdot 4\\cdot 3=6$\n\n선분 $\\mathrm{AD}$의 길이는\n$l=10-2=8$\n\n따라서 구하는 값은\n$S+l=6+8=14$\n\n따라서 정답은 ④이다.",
    "variantNote": "사인함수 그래프와 양의 상수함수 교점 → 코사인함수 그래프와 음의 상수함수 교점",
    "image": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q15-problem.svg",
    "imageAlt": "0에서 12 직전까지의 코사인 곡선과 높이 −3의 직선을 그린다. 네 교점을 왼쪽부터 A, B, C, D라 하고 원점에서 B와 C를 이었다. x=12 끝점은 비어 있고 교점의 x좌표는 표시하지 않았다.",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q15-solution.svg",
    "solutionImageAlt": "A, B, C, D의 가로좌표는 2, 4, 8, 10이다. 밑변 BC에 대하여 원점에서 높이 3의 수선을 내렸으며 바깥 두 점 A, D 사이의 가로 거리와 구분한다.",
    "solutionImageCaption": "두 주기에서 얻은 교점 좌표와 높이"
  },
  {
    "id": 16,
    "score": 4.4,
    "questionType": "객관식",
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, $S_n=2^{n+1}+12$가 성립한다. 이때, $\\displaystyle\\sum_{k=1}^{10}\\log_2 a_k$의 값은? [4.4점]",
    "choices": [
      "$45$",
      "$54$",
      "$55$",
      "$58$",
      "$65$"
    ],
    "answer": "④",
    "solution": "첫째항은 $S_1$과 같으므로\n$a_1=S_1=2^2+12=16=2^4$\n\n$n\\ge 2$일 때 $a_n=S_n-S_{n-1}$이므로\n$a_n=(2^{n+1}+12)-(2^n+12)$\n$=2^{n+1}-2^n$\n$=2^n$\n\n따라서 로그의 정의에 의하여\n$\\log_2 a_1=\\log_2 2^4=4$\n이고, $k\\ge 2$일 때\n$\\log_2 a_k=\\log_2 2^k=k$\n\n구하는 합은 첫째항과 제2항부터 제10항까지의 합을 나누어 계산하면\n$\\sum_{k=1}^{10}\\log_2 a_k=4+\\sum_{k=2}^{10}k$\n$=4+\\left(\\dfrac{10\\cdot 11}{2}-1\\right)$\n$=4+54$\n$=58$\n\n따라서 정답은 ④이다.",
    "variantNote": "첫째항부터 등비수열을 이루는 합 조건 → 첫째항이 따로 결정되는 합 조건으로 바꾸어 분리 계산"
  },
  {
    "id": 17,
    "score": 4.7,
    "questionType": "객관식",
    "content": "함수 $y=2|\\cos 3x|$의 그래프와 모든 자연수 $n$에 대하여 직선 $y=\\dfrac{2}{n\\pi}x$의 교점의 개수를 $f(n)$이라 하자. 이때, $f(1)+f(2)+f(3)$의 값은? [4.7점]",
    "choices": [
      "$24$",
      "$30$",
      "$33$",
      "$36$",
      "$39$"
    ],
    "answer": "⑤",
    "solution": "두 그래프의 교점의 $x$좌표는 방정식\n$2|\\cos 3x|=\\dfrac{2}{n\\pi}x$\n즉,\n$|\\cos 3x|=\\dfrac{x}{n\\pi}$\n의 실근과 같다.\n\n좌변은 $0$ 이상 $1$ 이하이므로 교점은 $0\\le x\\le n\\pi$인 범위에서만 생긴다.\n함수 $y=|\\cos 3x|$의 주기는 $\\dfrac{\\pi}{3}$이므로 구간 $[0,\\ n\\pi]$에는 주기가 $3n$번 반복된다.\n\n각 봉우리에서 교점이 최대 두 개인 이유를 확인하자.\n양의 한 봉우리를 $0\\le t\\le\\pi$의 사인 그래프로 옮겨 생각한다.\n단위원 위 두 각 $u,v$의 점을 잇는 현의 중점 높이는 $\\dfrac{\\sin u+\\sin v}{2}$이다.\n이 중점은 가운데 각 $(u+v)/2$의 반지름 안쪽에 있으므로, 같은 각의 원 위 점보다 낮다.\n양 끝각이 $0,\\pi$인 경우에도 현 중점의 높이는 $0$, 호 중점의 높이는 $1$이다.\n따라서 서로 다른 두 점의 가운데에서 사인 그래프는 두 점을 잇는 선분보다 높다.\n중점 비교를 반복하고 그래프가 끊어지지 않는 성질을 쓰면 구간 안의 모든 점에서도 같은 관계가 성립한다.\n직선을 빼도 이 관계는 그대로이다.\n교점이 세 개라면 가운데 교점이 양쪽 교점을 잇는 직선보다 높아야 하므로 모순이다.\n그러므로 양쪽에서 교점이 하나씩 존재하면 그 두 점이 전부이다.\n\n첫 번째 구간 $0\\le x\\le\\dfrac{\\pi}{6}$에서는 $|\\cos 3x|$가 $1$에서 $0$으로 감소하고 직선 $y=\\dfrac{x}{n\\pi}$는 $0$에서 $\\dfrac{1}{6n}$로 증가하므로 교점이 $1$개 생긴다.\n\n가운데 $3n-1$개의 구간 $\\left[\\dfrac{(2k-1)\\pi}{6},\\ \\dfrac{(2k+1)\\pi}{6}\\right]$ ($k=1,\\ 2,\\ \\ldots,\\ 3n-1$)에서는 양 끝점에서 $|\\cos 3x|=0$이고, 구간의 중점 $x=\\dfrac{k\\pi}{3}$에서 $|\\cos 3x|=1$이다.\n이때 $x=\\dfrac{k\\pi}{3}<n\\pi$이므로 직선의 $y$좌표는 $1$보다 작아 각 구간마다 올라갈 때와 내려갈 때 $2$개씩 교점이 생긴다.\n\n마지막 구간 $n\\pi-\\dfrac{\\pi}{6}\\le x\\le n\\pi$에서는 $|\\cos 3x|$가 $0$에서 $1$로 증가하고, 직선은 $1-\\dfrac{1}{6n}$에서 $1$로 증가한다.\n왼쪽 끝에서는 곡선이 직선보다 아래에 있다.\n$x=n\\pi$에서는 두 그래프의 $y$좌표가 모두 $1$이므로 이 점에서 만난다.\n끝점보다 왼쪽인 $x=n\\pi-d$를 잡자.\n$0<d<\\min\\left(\\dfrac\\pi6,\\dfrac{2}{9n\\pi}\\right)$로 잡을 수 있다.\n단위원에서 중심각 $3d$의 현의 길이는 호의 길이 $3d$ 이하이다.\n현의 길이의 제곱이 $2(1-\\cos3d)$이므로\n$1-\\cos3d\\le\\dfrac{9d^2}{2}<\\dfrac{d}{n\\pi}$이다.\n따라서 $|\\cos3x|=\\cos3d>1-\\dfrac{d}{n\\pi}=\\dfrac{x}{n\\pi}$이다.\n즉 끝점 바로 왼쪽에 곡선이 직선보다 위에 있는 점이 존재한다.\n위에서 보인 봉우리의 성질에 따라 끝점과 내부 교점 이외에 세 번째 교점은 생길 수 없다.\n따라서 이 구간 안쪽에서 한 번 더 만나고, 이 구간의 교점은 $2$개이다.\n\n그러므로 교점의 개수는\n$f(n)=1+2(3n-1)+2$\n$=6n+1$\n\n따라서\n$f(1)+f(2)+f(3)=7+13+19$\n$=39$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "절댓값 사인함수와 직선의 교점 개수 → 절댓값 코사인함수와 직선의 교점 개수"
  },
  {
    "id": 18,
    "score": 4.7,
    "questionType": "객관식",
    "content": "그림과 같이 $\\overline{AB}=6$, $\\overline{BC}=10$, $\\angle ABC=\\dfrac{2\\pi}{3}$인 삼각형 $\\mathrm{ABC}$가 있다. 선분 $\\mathrm{AC}$ 위의 점 $\\mathrm{P}$에서 두 직선 $\\mathrm{AB}$, $\\mathrm{BC}$에 내린 수선의 발을 각각 $\\mathrm{Q}$, $\\mathrm{R}$이라 하자. 선분 $\\mathrm{QR}$의 길이의 최솟값은? [4.7점]\n[그림: ∠ABC=2π/3, AB=6, BC=10인 삼각형 ABC에서 변 AC 위의 점 P로부터 두 직선 AB, BC에 각각 수선을 내려 그 발을 Q, R이라 하고, 직각 표시를 나타낸 그림]",
    "choices": [
      "$\\dfrac{15\\sqrt{3}}{14}$",
      "$\\dfrac{15}{7}$",
      "$\\dfrac{45}{14}$",
      "$\\dfrac{15\\sqrt{3}}{7}$",
      "$\\dfrac{45}{7}$"
    ],
    "answer": "③",
    "solution": "먼저 점 $Q$와 $R$이 각각 $B$와 겹치지 않는 경우를 보자.\n$\\angle BQP=\\angle BRP=\\dfrac{\\pi}{2}$이므로 네 점 $\\mathrm{B}$, $\\mathrm{Q}$, $\\mathrm{P}$, $\\mathrm{R}$은 선분 $\\mathrm{BP}$를 지름으로 하는 한 원 위에 있다.\n수선의 발의 위치에 따라 $\\angle QBR$은 $\\dfrac{\\pi}{3}$ 또는 $\\dfrac{2\\pi}{3}$이지만, 두 각의 사인값은 모두 $\\dfrac{\\sqrt{3}}{2}$이다.\n\n따라서 삼각형 $\\mathrm{BQR}$의 외접원의 지름의 길이가 $\\overline{BP}$이므로 사인법칙에 의하여\n$\\overline{QR}=\\overline{BP}\\sin(\\angle QBR)$\n$=\\overline{BP}\\sin\\dfrac{2\\pi}{3}$\n$=\\dfrac{\\sqrt{3}}{2}\\overline{BP}$\n\n$Q=B$이면 $BP\\perp AB$이다.\n남은 직각삼각형 $BPR$에서 $B$의 각은 $30^\\circ$이므로\n$QR=BR=BP\\cos30^\\circ=\\dfrac{\\sqrt3}{2}BP$이다.\n$R=B$인 경우도 직각삼각형 $BPQ$에서\n$QR=BQ=BP\\cos30^\\circ=\\dfrac{\\sqrt3}{2}BP$이다.\n\n$\\angle B=120^\\circ$이므로 $\\angle A$와 $\\angle C$는 모두 예각이다.\n따라서 $B$에서 직선 $AC$에 내린 수선의 발은 선분 $AC$의 내부에 있다.\n그 발을 $P$로 잡을 수 있으므로 최솟값이 실제로 얻어진다.\n\n그러므로 $\\overline{QR}$의 길이가 최소가 되려면 $\\overline{BP}$의 길이가 최소여야 하고, 이는 점 $\\mathrm{B}$에서 선분 $\\mathrm{AC}$에 내린 수선의 길이와 같다.\n\n삼각형 $\\mathrm{ABC}$에서 코사인법칙에 의하여\n$\\overline{AC}^2=6^2+10^2-2\\cdot 6\\cdot 10\\cdot\\cos\\dfrac{2\\pi}{3}$\n$=36+100-120\\cdot\\left(-\\dfrac{1}{2}\\right)$\n$=196$\n$\\overline{AC}=14$\n\n삼각형 $\\mathrm{ABC}$의 넓이를 $S$라 하면\n$S=\\dfrac{1}{2}\\cdot 6\\cdot 10\\cdot\\sin\\dfrac{2\\pi}{3}$\n$=15\\sqrt{3}$\n\n점 $\\mathrm{B}$에서 선분 $\\mathrm{AC}$에 내린 수선의 길이를 $h$라 하면\n$\\dfrac{1}{2}\\cdot 14\\cdot h=15\\sqrt{3}$\n$h=\\dfrac{15\\sqrt{3}}{7}$\n\n따라서 $\\overline{QR}$의 길이의 최솟값은\n$\\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{15\\sqrt{3}}{7}=\\dfrac{45}{14}$\n\n따라서 정답은 ③이다.",
    "variantNote": "예각삼각형에서 수선의 발 사이의 거리의 최솟값 → 둔각삼각형에서 직선의 연장선에 내린 수선의 발 사이의 거리의 최솟값",
    "image": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q18-problem.svg",
    "imageAlt": "B의 각이 2π/3인 삼각형에서 P는 AC 위의 예시 점이다. Q는 AB의 연장에, R은 BC 위에 놓여 PQ와 PR가 각각 두 직선에 수직이다.",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q18-solution.svg",
    "solutionImageAlt": "Q와 R의 직각 때문에 B,Q,P,R은 BP를 지름으로 하는 같은 원 위에 있다. 그림은 P가 AC로 내린 B의 수선 발일 때라 BP 길이가 가장 짧다.",
    "solutionImageCaption": "두 수선의 발을 지나는 지름 BP와 최소 위치"
  },
  {
    "id": 19,
    "score": 4.8,
    "questionType": "객관식",
    "content": "수열 $\\{a_n\\}$이 다음 조건을 모두 만족시킬 때, $a_3+a_4$의 값은? [4.8점]<br><div class=\"note-box\">(가) $|a_1|=1$<br>(나) 모든 자연수 $n$에 대하여 $|a_{n+1}|=3|a_n|$이다.<br>(다) $\\displaystyle\\sum_{k=1}^{5}a_k=61$</div>",
    "choices": [
      "$-18$",
      "$-9$",
      "$9$",
      "$18$",
      "$36$"
    ],
    "answer": "①",
    "solution": "조건 (가), (나)에 의하여 제1항부터 제5항까지의 절댓값은 차례로\n$1,\\ 3,\\ 9,\\ 27,\\ 81$\n이다.\n\n다섯 개의 항이 모두 양수라면 합은\n$1+3+9+27+81=121$\n이다.\n\n어떤 항의 부호를 양수에서 음수로 바꾸면 전체의 합은 그 항의 절댓값의 $2$배만큼 감소한다.\n음수인 항들의 절댓값의 합을 $T$라 하면 조건 (다)에 의하여\n$121-2T=61$\n$2T=60$\n$T=30$\n\n$1,\\ 3,\\ 9,\\ 27,\\ 81$ 중에서 몇 개를 더하여 $30$이 되는 경우는 $3+27$뿐이다.\n따라서 $a_2=-3$, $a_4=-27$이고 나머지 항은 모두 양수이므로\n$a_3=9$\n\n구하는 값은\n$a_3+a_4=9+(-27)$\n$=-18$\n\n따라서 정답은 ①이다.",
    "variantNote": "절댓값의 공비가 2인 6항 수열에서 a2+a4 구하기 → 절댓값의 공비가 3인 5항 수열에서 a3+a4 구하기"
  },
  {
    "id": 20,
    "score": 4.8,
    "questionType": "객관식",
    "content": "다음은 수열 $\\{a_n\\}$이 $a_1=\\dfrac{1}{3}$이고, 모든 자연수 $n$에 대하여 $\\displaystyle\\sum_{k=1}^{n}a_k=n(2n-1)a_n$을 만족시킬 때, 모든 자연수 $n$에 대하여<br>$a_n=\\dfrac{1}{(2n-1)(2n+1)}\\qquad\\cdots(*)$<br>임을 수학적 귀납법을 이용하여 증명한 것이다.<br><div class=\"note-box\">(ⅰ) $n=1$일 때, (좌변)$=\\dfrac{1}{3}$이고 (우변)$=\\dfrac{1}{1\\times 3}=\\dfrac{1}{3}$이므로 $(*)$이 성립한다.<br><br>(ⅱ) $n=m$일 때, $a_m=\\dfrac{1}{(2m-1)(2m+1)}$이 성립한다고 가정하자.<br>$n=m+1$일 때, $\\displaystyle\\sum_{k=1}^{m+1}a_k=(m+1)(2m+1)a_{m+1}$이다.<br>$\\displaystyle\\sum_{k=1}^{m+1}a_k=\\sum_{k=1}^{m}a_k+a_{m+1}$이고, 주어진 식과 가정에 의하여<br>$\\displaystyle\\sum_{k=1}^{m}a_k=m(2m-1)a_m=$<span style=\"display:inline-block;border:1px solid #777;padding:0 8px;min-width:34px;text-align:center;\">(가)</span> 이므로<br><span style=\"display:inline-block;border:1px solid #777;padding:0 8px;min-width:34px;text-align:center;\">(가)</span>$+a_{m+1}=(m+1)(2m+1)a_{m+1}$이다.<br>식을 $a_{m+1}$에 대하여 묶어서 정리하면<br><span style=\"display:inline-block;border:1px solid #777;padding:0 8px;min-width:34px;text-align:center;\">(가)</span>$=$<span style=\"display:inline-block;border:1px solid #777;padding:0 8px;min-width:34px;text-align:center;\">(나)</span>$\\times a_{m+1}$이다.<br>따라서 $a_{m+1}=\\dfrac{1}{(2m+1)(2m+3)}$이다.<br>그러므로 $n=m+1$일 때도 $(*)$이 성립한다.<br><br>(ⅰ), (ⅱ)에 의하여 모든 자연수 $n$에 대하여 $(*)$이 성립한다.</div><br>위의 (가), (나)에 알맞은 식을 각각 $f(m)$, $g(m)$이라 할 때, $f(4)\\times g(3)$의 값은? [4.8점]",
    "choices": [
      "$3$",
      "$12$",
      "$16$",
      "$24$",
      "$28$"
    ],
    "answer": "②",
    "solution": "(가) 귀납 가정 $a_m=\\dfrac{1}{(2m-1)(2m+1)}$을 $\\displaystyle\\sum_{k=1}^{m}a_k=m(2m-1)a_m$에 대입하면\n$f(m)=m(2m-1)\\cdot\\dfrac{1}{(2m-1)(2m+1)}$\n$=\\dfrac{m}{2m+1}$\n\n(나) $n=m+1$일 때의 관계식 $f(m)+a_{m+1}=(m+1)(2m+1)a_{m+1}$에서 $a_{m+1}$을 우변으로 이항하여 묶으면\n$f(m)=\\{(m+1)(2m+1)-1\\}a_{m+1}$\n$=(2m^2+3m+1-1)a_{m+1}$\n$=m(2m+3)a_{m+1}$\n이므로\n$g(m)=m(2m+3)$\n\n따라서 $f(4)=\\dfrac{4}{9}$, $g(3)=3\\cdot 9=27$이므로\n$f(4)\\times g(3)=\\dfrac{4}{9}\\times 27$\n$=12$\n\n따라서 정답은 ②이다.",
    "variantNote": "등식 2/{n(n+1)}의 수학적 귀납법 증명 빈칸 추론 → 등식 1/{(2n-1)(2n+1)}의 수학적 귀납법 증명 빈칸 추론"
  },
  {
    "id": 21,
    "score": 4,
    "questionType": "서술형",
    "content": "[서술형 1] 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_3=-33$, $S_8=-48$일 때, $S_n$이 최소가 되는 $n$의 값과 그때의 $S_n$의 최솟값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$n=7$, 최솟값: $-49$",
    "solution": "등차수열 $\\{a_n\\}$의 첫째항을 $a$, 공차를 $d$라 하면 첫째항부터 제$n$항까지의 합은\n$S_n=\\dfrac{n}{2}\\{2a+(n-1)d\\}$\n\n$S_3=-33$이므로\n$\\dfrac{3}{2}(2a+2d)=-33$\n$3(a+d)=-33$\n$a+d=-11\\qquad\\cdots\\text{①}$\n\n$S_8=-48$이므로\n$\\dfrac{8}{2}(2a+7d)=-48$\n$4(2a+7d)=-48$\n$2a+7d=-12\\qquad\\cdots\\text{②}$\n\n①의 양변에 $2$를 곱한 식 $2a+2d=-22$를 ②에서 빼면\n$5d=10$\n$d=2$\n\n$d=2$를 ①에 대입하면\n$a+2=-11$\n$a=-13$\n\n따라서 $S_n$을 $n$에 대한 식으로 나타내면\n$S_n=\\dfrac{n}{2}\\{-26+2(n-1)\\}$\n$=n(n-14)$\n$=n^2-14n$\n$=(n-7)^2-49$\n\n자연수 $n$에 대하여 $(n-7)^2\\ge 0$이므로 $n=7$일 때 $S_n$은 최솟값 $-49$를 갖는다.",
    "variantNote": "S_n이 최대가 되는 n의 값을 구하는 문제 → S_n이 최소가 되는 n의 값과 최솟값을 구하는 문제",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q21-solution.svg",
    "solutionImageAlt": "부분합의 이차식 y=(n−7)²−49를 포물선으로 그렸다. 표시한 실제 자연수점 6, 7, 8 중 꼭짓점 (7,−49)이 가장 낮고 n=7은 허용된다.",
    "solutionImageCaption": "부분합의 이차식과 정수 최소점"
  },
  {
    "id": 22,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 2] $0\\le x\\le 3\\pi$일 때, 부등식 $2\\cos^2\\left(\\dfrac{\\pi}{2}+x\\right)+\\cos\\left(\\dfrac{3\\pi}{2}-x\\right)-1\\ge 0$의 해를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\left\\{\\dfrac{\\pi}{2}\\right\\}\\cup\\left[\\dfrac{7\\pi}{6},\\ \\dfrac{11\\pi}{6}\\right]\\cup\\left\\{\\dfrac{5\\pi}{2}\\right\\}$",
    "solution": "삼각함수의 성질에 의하여 각을 변환하면\n$\\cos\\left(\\dfrac{\\pi}{2}+x\\right)=-\\sin x$\n$\\cos\\left(\\dfrac{3\\pi}{2}-x\\right)=-\\sin x$\n\n이를 주어진 부등식에 대입하면\n$2(-\\sin x)^2+(-\\sin x)-1\\ge 0$\n$2\\sin^2 x-\\sin x-1\\ge 0$\n$(2\\sin x+1)(\\sin x-1)\\ge 0$\n\n모든 실수 $x$에 대하여 $-1\\le\\sin x\\le 1$이므로 이 부등식을 만족시키는 $\\sin x$의 범위는\n$\\sin x\\le -\\dfrac{1}{2}$ 또는 $\\sin x=1$\n\n주어진 범위 $0\\le x\\le 3\\pi$에서 각 경우의 해를 구한다.\n\n먼저 $\\sin x\\le -\\dfrac{1}{2}$인 경우는 $0\\le x\\le 2\\pi$에서\n$\\dfrac{7\\pi}{6}\\le x\\le\\dfrac{11\\pi}{6}$\n이고, $2\\pi<x\\le 3\\pi$에서는 $\\sin x\\ge 0$이므로 해가 없다.\n\n다음으로 $\\sin x=1$인 경우는 $0\\le x\\le 3\\pi$에서\n$x=\\dfrac{\\pi}{2}$ 또는 $x=\\dfrac{5\\pi}{2}$\n\n따라서 구하는 부등식의 해는\n$\\left\\{\\dfrac{\\pi}{2}\\right\\}\\cup\\left[\\dfrac{7\\pi}{6},\\ \\dfrac{11\\pi}{6}\\right]\\cup\\left\\{\\dfrac{5\\pi}{2}\\right\\}$",
    "variantNote": "코사인으로 정리되는 삼각부등식 → 사인으로 정리되는 삼각부등식",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q22-solution.svg",
    "solutionImageAlt": "가로축 t는 x/π이다. 위 줄에는 7/6부터 11/6까지 두 끝을 포함하고, 아래에는 1/2 및 5/2의 두 고립된 점을 표시한다.",
    "solutionImageCaption": "닫힌 구간과 떨어진 두 점"
  },
  {
    "id": 23,
    "score": 4,
    "questionType": "서술형",
    "content": "[서술형 3] 삼각형 $\\mathrm{ABC}$에서 $2\\sin^2 A+3\\sin^2 B=4\\sin^2 C$일 때, $\\cos C$의 최솟값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$\\dfrac{\\sqrt{2}}{4}$",
    "solution": "삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이를 $R$이라 하고, 세 각 $A$, $B$, $C$의 대변의 길이를 각각 $a$, $b$, $c$라 하자.\n사인법칙에 의하여 $\\sin A=\\dfrac{a}{2R}$, $\\sin B=\\dfrac{b}{2R}$, $\\sin C=\\dfrac{c}{2R}$이므로 주어진 식에 대입하여 양변에 $4R^2$을 곱하면\n$2a^2+3b^2=4c^2$\n$c^2=\\dfrac{2a^2+3b^2}{4}$\n\n코사인법칙에 의하여\n$\\cos C=\\dfrac{a^2+b^2-c^2}{2ab}$\n$=\\dfrac{a^2+b^2-\\dfrac{2a^2+3b^2}{4}}{2ab}$\n$=\\dfrac{2a^2+b^2}{8ab}$\n$=\\dfrac{1}{8}\\left(\\dfrac{2a}{b}+\\dfrac{b}{a}\\right)$\n\n$a>0$, $b>0$이므로 산술평균과 기하평균의 관계에 의하여\n$\\dfrac{2a}{b}+\\dfrac{b}{a}\\ge 2\\sqrt{\\dfrac{2a}{b}\\cdot\\dfrac{b}{a}}=2\\sqrt{2}$\n\n따라서\n$\\cos C\\ge\\dfrac{1}{8}\\cdot 2\\sqrt{2}=\\dfrac{\\sqrt{2}}{4}$\n\n등호는 $\\dfrac{2a}{b}=\\dfrac{b}{a}$일 때 성립한다.\n$b^2=2a^2$\n$b=\\sqrt{2}a$\n\n이때 $c^2=\\dfrac{2a^2+3\\cdot 2a^2}{4}=2a^2$이므로 $c=\\sqrt{2}a$이고, 세 변 $a,\\ \\sqrt{2}a,\\ \\sqrt{2}a$로 삼각형이 만들어진다.\n따라서 $\\cos C$의 최솟값은 $\\dfrac{\\sqrt{2}}{4}$이다.",
    "variantNote": "관계식 sin^2 A + 2sin^2 B = 3sin^2 C → 관계식 2sin^2 A + 3sin^2 B = 4sin^2 C",
    "solutionImage": "assets/images/26_순천고_1학기_기말_고2_대수_유사6/q23-solution.svg",
    "solutionImageAlt": "스케일을 a=2로 잡으면 BC=2, CA=AB=2√2이다. 꼭짓점 A에서 내린 수선의 발은 BC의 중점이어서 이 삼각형이 등호 조건의 실제 예이다.",
    "solutionImageCaption": "등호 조건에서 실제로 만들어지는 이등변삼각형"
  },
  {
    "id": 24,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 4] 수열 $\\{a_n\\}$이 다음과 같이 귀납적으로 정의되어 있다.<br>$a_1=\\dfrac{1}{2}$, $a_{n+1}=a_n+\\dfrac{1}{(n+1)(n+2)}$ (단, $n$은 자연수)<br>모든 자연수 $n$에 대하여 $a_n=\\dfrac{n}{n+1}$이 성립함을 수학적 귀납법으로 증명하시오. [6점]",
    "choices": [],
    "answer": "증명",
    "solution": "모든 자연수 $n$에 대하여 등식 $a_n=\\dfrac{n}{n+1}$이 성립함을 수학적 귀납법으로 증명하자.\n\n(ⅰ) $n=1$일 때\n주어진 조건에서 $a_1=\\dfrac{1}{2}$이고,\n$\\dfrac{1}{1+1}=\\dfrac{1}{2}$\n이므로 $n=1$일 때 등식이 성립한다.\n\n(ⅱ) $n=k$ ($k$는 자연수)일 때 등식이 성립한다고 가정하자.\n즉,\n$a_k=\\dfrac{k}{k+1}$\n이라 가정한다.\n\n주어진 점화식의 $n$에 $k$를 대입하고 가정을 이용하면\n$a_{k+1}=a_k+\\dfrac{1}{(k+1)(k+2)}$\n$=\\dfrac{k}{k+1}+\\dfrac{1}{(k+1)(k+2)}$\n$=\\dfrac{k(k+2)+1}{(k+1)(k+2)}$\n$=\\dfrac{k^2+2k+1}{(k+1)(k+2)}$\n$=\\dfrac{(k+1)^2}{(k+1)(k+2)}$\n$=\\dfrac{k+1}{k+2}$\n이므로 $n=k+1$일 때도 등식이 성립한다.\n\n(ⅰ), (ⅱ)에 의하여 모든 자연수 $n$에 대하여 $a_n=\\dfrac{n}{n+1}$이 성립한다.",
    "variantNote": "a_n = 2 - 1/n의 수학적 귀납법 증명 → a_n = n/(n+1)의 수학적 귀납법 증명"
  }
];
