window.examTitle = "26_제일고_1학기_중간_고2_기하_유사3";
window.examDisplayTitle = "";

window.questionBank = [
  {
    "id": 1,
    "score": 3.4,
    "questionType": "객관식",
    "content": "포물선 $y^2=4px$가 점 $(3,6)$을 지날 때, 이 포물선의 초점과 준선 사이의 거리는?",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$12$",
      "$24$"
    ],
    "answer": "②",
    "solution": "포물선이 점 $(3,6)$을 지나므로 $x=3$, $y=6$을 $y^2=4px$에 대입한다.\n$6^2=4p\\times3$\n$36=12p$\n$p=3$\n\n포물선 $y^2=4px$의 초점은 $(p,0)$, 준선은 $x=-p$이므로\n초점 $(3,0)$, 준선 $x=-3$\n초점과 준선 사이의 거리는\n$3-(-3)=6$\n\n그러므로 정답은 ②이다.",
    "variantNote": "방정식에서 초점 좌표 구하기 → 포물선 위의 점을 주고 초점과 준선 사이 거리 구하기",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q01-solution.svg",
    "solutionImageAlt": "초점 F는 (3,0)이고 준선은 x=−3이다. 그 사이 수직 거리는 6이다.",
    "solutionImageCaption": "초점 F는 (3,0)이고 준선은 x=−3이다. 그 사이 수직 거리는 6이다."
  },
  {
    "id": 2,
    "score": 3.6,
    "questionType": "객관식",
    "content": "오른쪽 그림과 같이 포물선의 초점 $F$를 지나는 직선과 포물선이 만나는 두 점 $A$와 $B$에서 준선 $l$에 내린 수선의 발을 각각 $M$과 $N$이라 하자. $\\overline{AB}=14$이고 $\\overline{AM}-\\overline{BN}=4$일 때, 선분 $AF$의 길이는? [그림: 오른쪽으로 열린 포물선과 수직인 준선 $l$, 초점 $F$를 지나는 직선이 포물선과 만나는 두 점 $A$(위)와 $B$(아래), 점 $A$, $B$에서 준선 $l$에 내린 수선의 발 $M$, $N$과 직각 표시]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$10$",
      "$18$"
    ],
    "answer": "③",
    "solution": "포물선 위의 점은 초점까지의 거리와 준선까지의 거리가 같으므로\n$\\overline{AF}=\\overline{AM}$\n$\\overline{BF}=\\overline{BN}$\n\n$F$가 선분 $AB$ 위에 있으므로\n$\\overline{AB}=\\overline{AF}+\\overline{BF}=\\overline{AM}+\\overline{BN}=14$\n\n이 식과 $\\overline{AM}-\\overline{BN}=4$를 변끼리 더하면\n$2\\overline{AM}=18$\n$\\overline{AM}=9$\n$\\overline{AF}=\\overline{AM}=9$\n\n그러므로 정답은 ③이다.",
    "variantNote": "AM, BN을 주고 AB 구하기 → AB와 AM-BN을 주고 AF 구하기",
    "image": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q02-problem.svg",
    "imageAlt": "오른쪽으로 열린 포물선의 초점을 지나는 현의 끝이 A와 B이다. M과 N은 각각 준선에 내린 수선의 발이다.",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q02-solution.svg",
    "solutionImageAlt": "포물선의 정의에서 AF=AM, BF=BN이다. 초점이 현 안에 있으므로 두 길이의 합이 AB가 된다.",
    "solutionImageCaption": "포물선의 정의에서 AF=AM, BF=BN이다. 초점이 현 안에 있으므로 두 길이의 합이 AB가 된다."
  },
  {
    "id": 3,
    "score": 3.7,
    "questionType": "객관식",
    "content": "타원 $3x^2+ky^2=24$의 두 초점의 좌표가 $(0,2)$, $(0,-2)$일 때, 상수 $k$의 값은? (단, $k>0$)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "양변을 $24$로 나누어 타원의 표준형으로 나타내면\n$\\dfrac{x^2}{8}+\\dfrac{y^2}{\\dfrac{24}{k}}=1$\n\n두 초점이 $y$축 위에 있으므로 장축이 $y$축 위에 있고\n$\\dfrac{24}{k}>8$\n$c=2$이므로\n$\\dfrac{24}{k}-8=c^2=2^2=4$\n$\\dfrac{24}{k}=12$\n$k=2$\n\n그러므로 정답은 ②이다.",
    "variantNote": "가로 장축 표준형에서 계수 구하기 → 일반형 식에서 세로 장축 초점 조건으로 계수 구하기",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q03-solution.svg",
    "solutionImageAlt": "두 초점이 y축에 있으므로 반장축도 y축 방향이고, 중심에서 초점까지 거리는 2이다.",
    "solutionImageCaption": "두 초점이 y축에 있으므로 반장축도 y축 방향이고, 중심에서 초점까지 거리는 2이다."
  },
  {
    "id": 4,
    "score": 3.7,
    "questionType": "객관식",
    "content": "타원 $\\frac{x^2}{12}+\\frac{y^2}{6}=1$ 위의 점 $(2,2)$에서의 접선과 $x$축, $y$축으로 둘러싸인 삼각형의 넓이는?",
    "choices": [
      "$\\frac{9}{2}$",
      "$9$",
      "$12$",
      "$18$",
      "$36$"
    ],
    "answer": "②",
    "solution": "타원 $\\dfrac{x^2}{12}+\\dfrac{y^2}{6}=1$ 위의 점 $(2,2)$에서의 접선의 방정식은\n$\\dfrac{2x}{12}+\\dfrac{2y}{6}=1$\n$\\dfrac{x}{6}+\\dfrac{y}{3}=1$\n\n$x$절편은 $6$, $y$절편은 $3$이므로 접선과 두 좌표축으로 둘러싸인 도형은 밑변 $6$, 높이 $3$인 직각삼각형이다.\n$\\dfrac{1}{2}\\times6\\times3=9$\n\n그러므로 정답은 ②이다.",
    "variantNote": "접선이 지나는 다른 점의 좌표 구하기 → 접선과 좌표축이 만드는 삼각형의 넓이 구하기",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q04-solution.svg",
    "solutionImageAlt": "(2,2)에서의 접선은 x축과 y축에 각각 6, 3의 절편을 만든다.",
    "solutionImageCaption": "(2,2)에서의 접선은 x축과 y축에 각각 6, 3의 절편을 만든다."
  },
  {
    "id": 5,
    "score": 3.7,
    "questionType": "객관식",
    "content": "쌍곡선 $\\frac{(x+2)^2}{9}-\\frac{(y-1)^2}{16}=-1$에 대한 다음 설명 중 옳은 것은?",
    "choices": [
      "타원 $\\frac{(x+2)^2}{11}+\\frac{(y-1)^2}{36}=1$과 두 초점의 좌표가 같다.",
      "초점의 좌표는 $(3,1)$, $(-7,1)$이다.",
      "꼭짓점의 좌표는 $(1,1)$, $(-5,1)$이다.",
      "쌍곡선 위의 임의의 한 점 $P$와 두 초점 $F$, $F'$에 대하여 $|PF-PF'|=6$이다.",
      "점근선의 방정식은 $y=\\pm\\frac{4}{3}(x-2)+1$이다."
    ],
    "answer": "①",
    "solution": "양변에 $-1$을 곱하여 우변을 $1$로 만들면\n$\\dfrac{(y-1)^2}{16}-\\dfrac{(x+2)^2}{9}=1$\n중심은 $(-2,1)$이고 주축은 $y$축에 평행하다.\n$a^2=9$, $b^2=16$이므로\n$c^2=a^2+b^2=25$\n$c=5$\n\n① 타원 $\\dfrac{(x+2)^2}{11}+\\dfrac{(y-1)^2}{36}=1$은 중심이 $(-2,1)$이고 장축이 $y$축에 평행하다.\n$c^2=36-11=25$\n두 초점은 $(-2,1\\pm5)$로 쌍곡선의 초점과 같다. (옳다)\n\n② 쌍곡선의 초점은 $(-2,1\\pm5)$이므로 $(-2,6)$, $(-2,-4)$이다. (옳지 않다)\n\n③ 꼭짓점은 $(-2,1\\pm4)$이므로 $(-2,5)$, $(-2,-3)$이다. (옳지 않다)\n\n④ 두 초점까지의 거리의 차의 절댓값은 주축의 길이 $2b=8$이다. (옳지 않다)\n\n⑤ 점근선의 방정식은 $y-1=\\pm\\dfrac{4}{3}(x+2)$이다. (옳지 않다)\n\n그러므로 정답은 ①이다.",
    "variantNote": "가로 주축 쌍곡선에서 옳지 않은 것 찾기 → 세로 주축 쌍곡선에서 옳은 것 찾기",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q05-solution.svg",
    "solutionImageAlt": "두 곡선은 중심과 초점 F, F′을 공유한다. 쌍곡선의 꼭짓점 A, A′ 및 점근선은 초점과 구별된다.",
    "solutionImageCaption": "두 곡선은 중심과 초점 F, F′을 공유한다. 쌍곡선의 꼭짓점 A, A′ 및 점근선은 초점과 구별된다."
  },
  {
    "id": 6,
    "score": 3.4,
    "questionType": "객관식",
    "content": "다음 중 공간에서 평면이 하나로 결정되는 조건으로 옳은 것은?",
    "choices": [
      "서로 다른 세 점",
      "꼬인 위치에 있는 두 직선",
      "한 직선 위의 서로 다른 네 점",
      "한 점에서 만나는 서로 다른 세 직선",
      "일직선 위에 있지 않은 서로 다른 세 점"
    ],
    "answer": "⑤",
    "solution": "각 조건이 평면을 유일하게 결정하는지 확인한다.\n① 서로 다른 세 점이 한 직선 위에 있으면 이 세 점을 지나는 평면은 무수히 많다.\n② 꼬인 위치에 있는 두 직선은 한 평면 위에 있지 않으므로 두 직선을 모두 포함하는 평면이 존재하지 않는다.\n③ 한 직선 위의 서로 다른 네 점은 결국 한 직선을 결정하므로 이 직선을 포함하는 평면은 무수히 많다.\n④ 한 점에서 만나는 세 직선은 한 평면 위에 있지 않을 수 있으므로 평면을 하나로 결정하지 못한다.\n⑤ 일직선 위에 있지 않은 서로 다른 세 점은 평면을 하나로 결정한다.\n\n그러므로 정답은 ⑤이다.",
    "variantNote": "평면의 결정조건이 아닌 것 찾기 → 꼬인 위치·한 점 위 세 직선 등을 포함하여 평면 결정조건인 것 찾기"
  },
  {
    "id": 7,
    "score": 3.7,
    "questionType": "객관식",
    "content": "두 초점이 $(0,5)$, $(0,-5)$이고 한 점근선의 방정식이 $y=\\frac{4}{3}x$인 쌍곡선 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=-1$의 주축의 길이는? (단, $a>0$, $b>0$)",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "쌍곡선 $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=-1$의 점근선의 방정식은 $y=\\pm\\dfrac{b}{a}x$이므로\n$\\dfrac{b}{a}=\\dfrac{4}{3}$\n$a=3k$, $b=4k$ ($k>0$)로 놓는다.\n\n두 초점이 $(0,\\pm5)$이므로 $c=5$이고\n$a^2+b^2=c^2$\n$9k^2+16k^2=25$\n$25k^2=25$\n$k=1$\n$a=3$, $b=4$\n\n초점이 $y$축 위에 있으므로 주축은 $y$축 위에 있고 그 길이는 $2b$이다.\n$2b=2\\times4=8$\n\n그러므로 정답은 ④이다.",
    "variantNote": "가로 주축 길이와 점근선으로 a+b 구하기 → 세로 주축 초점과 점근선으로 주축 길이 구하기",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q07-solution.svg",
    "solutionImageAlt": "세로로 열린 쌍곡선의 초점은 y축에 있다. 점근선 기울기 4/3을 결정하는 두 반축 중 주축은 세로 반축 4의 두 배다.",
    "solutionImageCaption": "세로로 열린 쌍곡선의 초점은 y축에 있다. 점근선 기울기 4/3을 결정하는 두 반축 중 주축은 세로 반축 4의 두 배다."
  },
  {
    "id": 8,
    "score": 4,
    "questionType": "객관식",
    "content": "두 초점이 $(3,5)$와 $(3,-9)$인 타원이 $x$축과 서로 다른 두 점에서 만난다. 이 타원이 $x$축과 만나는 두 점 사이의 거리가 $24$일 때, 이 타원의 장축의 길이는?",
    "choices": [
      "$14$",
      "$22$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "④",
    "solution": "두 초점 $F(3,5)$, $F'(3,-9)$의 중점이 타원의 중심이므로\n중심은 $(3,-2)$\n\n두 초점이 직선 $x=3$ 위에 있으므로 타원은 직선 $x=3$에 대하여 대칭이다.\n$x$축과 만나는 두 점 사이의 거리가 $24$이므로 두 교점은 $x=3$에서 좌우로 $12$만큼씩 떨어져 있다.\n한 교점은 $P(15,0)$이다.\n\n타원의 정의에서 장축의 길이는 $\\overline{PF}+\\overline{PF'}$이다.\n$\\overline{PF}=\\sqrt{(15-3)^2+(0-5)^2}=\\sqrt{144+25}=13$\n$\\overline{PF'}=\\sqrt{(15-3)^2+(0+9)^2}=\\sqrt{144+81}=15$\n$13+15=28$\n\n그러므로 정답은 ④이다.",
    "variantNote": "장축 길이를 주고 축과의 두 교점 사이 거리 구하기 → 축과의 두 교점 사이 거리를 주고 장축 길이 구하기",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q08-solution.svg",
    "solutionImageAlt": "x축의 두 교점 P, Q는 중심을 지나는 수직선 x=3에 대해 대칭이다. 어느 교점에서나 두 초점거리의 합이 장축 길이이다.",
    "solutionImageCaption": "x축의 두 교점 P, Q는 중심을 지나는 수직선 x=3에 대해 대칭이다. 어느 교점에서나 두 초점거리의 합이 장축 길이이다."
  },
  {
    "id": 9,
    "score": 4,
    "questionType": "객관식",
    "content": "포물선 $x^2=12y$ 위의 점 $(a,b)$에서의 접선이 타원 $\\frac{(x-2)^2}{9}+\\frac{(y+1)^2}{4}=1$의 넓이를 이등분할 때, $a+b$의 값은? (단, $a>0$)",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$12$",
      "$18$"
    ],
    "answer": "③",
    "solution": "타원의 넓이를 이등분하는 직선은 타원의 중심 $(2,-1)$을 지난다.\n\n$x^2=12y=4\\times3\\times y$이므로 점 $(a,b)$에서의 접선의 방정식은\n$ax=2\\times3(y+b)$\n$ax=6(y+b)$\n\n이 직선이 $(2,-1)$을 지나므로\n$2a=6(-1+b)$\n$2a=-6+6b$\n\n점 $(a,b)$가 포물선 위의 점이므로\n$a^2=12b$\n$6b=\\dfrac{a^2}{2}$\n이것을 위 식에 대입하면\n$2a=-6+\\dfrac{a^2}{2}$\n$a^2-4a-12=0$\n$(a-6)(a+2)=0$\n$a>0$이므로 $a=6$\n$b=\\dfrac{6^2}{12}=3$\n$a+b=6+3=9$\n\n그러므로 정답은 ③이다.",
    "variantNote": "y^2=-8x와 x축 위 타원 중심 조건 → x^2=12y와 이차방정식 연립이 필요한 일반 타원 중심 조건",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q09-solution.svg",
    "solutionImageAlt": "타원 중심 C를 지나는 포물선의 접선은 두 후보가 있다. 양의 x좌표에 해당하는 접점 P만 조건에 맞는다.",
    "solutionImageCaption": "타원 중심 C를 지나는 포물선의 접선은 두 후보가 있다. 양의 x좌표에 해당하는 접점 P만 조건에 맞는다."
  },
  {
    "id": 10,
    "score": 3.7,
    "questionType": "객관식",
    "content": "다음 그림과 같은 정사면체 $ABCD$와 정팔면체 $EFGHIJ$에 대하여 모서리 $AB$와 모서리 $CD$가 이루는 각의 크기를 $\\theta_1$, 모서리 $EG$와 모서리 $HI$가 이루는 각의 크기를 $\\theta_2$라 할 때, $\\sin\\theta_1+\\cos\\theta_2$의 값은? [그림: 왼쪽에 꼭짓점이 위 $A$, 왼쪽 $B$, 아래 $C$, 오른쪽 $D$인 정사면체 $ABCD$, 오른쪽에 위 꼭짓점 $E$, 아래 꼭짓점 $J$, 가운데 정사각형의 네 꼭짓점이 앞 왼쪽부터 시계 반대 방향으로 $F$, $G$, $H$, $I$인 정팔면체 $EFGHIJ$]",
    "choices": [
      "$\\frac{2+\\sqrt{3}}{2}$",
      "$\\frac{3}{2}$",
      "$\\frac{\\sqrt{3}+1}{2}$",
      "$1$",
      "$\\frac{\\sqrt{3}}{2}$"
    ],
    "answer": "②",
    "solution": "정사면체 $ABCD$에서 모서리 $CD$의 중점을 $M$이라 하자.\n정삼각형 $ACD$, $BCD$에서 중선 $AM$, $BM$은 모두 $CD$에 수직이다.\n따라서 $CD$는 평면 $ABM$에 수직이므로 평면 $ABM$ 위의 직선 $AB$와도 수직이다.\n$\\theta_1=90^\\circ$\n$\\sin\\theta_1=1$\n\n정팔면체 $EFGHIJ$에서 사각형 $FGHI$는 정사각형이므로 $FG\\parallel HI$이다.\n따라서 직선 $EG$와 $HI$가 이루는 각은 $EG$와 $FG$가 이루는 각과 같다.\n면 $EFG$는 정삼각형이므로\n$\\theta_2=\\angle EGF=60^\\circ$\n$\\cos\\theta_2=\\dfrac{1}{2}$\n\n$\\sin\\theta_1+\\cos\\theta_2=1+\\dfrac{1}{2}=\\dfrac{3}{2}$\n\n그러므로 정답은 ②이다.",
    "variantNote": "정팔면체의 다른 꼬인 모서리 쌍(EG, HI) 선택 및 sinθ1+cosθ2로 식 변경",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q10-solution.svg",
    "solutionImageAlt": "정사면체에서 CD는 AM과 BM에 수직이다. 정팔면체에서는 HI와 평행한 FG를 대신 보고 정삼각형 EGF의 각을 읽는다.",
    "solutionImageCaption": "정사면체에서 CD는 AM과 BM에 수직이다. 정팔면체에서는 HI와 평행한 FG를 대신 보고 정삼각형 EGF의 각을 읽는다.",
    "image": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q10.svg"
  },
  {
    "id": 11,
    "score": 3.7,
    "questionType": "객관식",
    "content": "다음은 타원의 방정식을 구하는 과정이다. 빈칸 (가), (나), (다)에 들어갈 것으로 알맞은 것을 순서대로 나열한 것은?<br><br>좌표평면에서 두 점 $F(c,0)$과 $F'(-c,0)$을 초점으로 하고 두 초점에서의 거리의 합이 $2a$ $(a>c>0)$인 타원의 방정식을 구해 보자.<br>타원 위의 점을 $P(x,y)$라 하면 타원의 정의에 의하여<br>$\\overline{PF}+\\overline{PF'}=2a$<br>이므로<br>$\\sqrt{(x-c)^2+y^2}+\\sqrt{(x+c)^2+y^2}=2a$<br>$\\sqrt{(x-c)^2+y^2}=2a-\\sqrt{(x+c)^2+y^2}$<br>이다.<br>이 식의 양변을 제곱하여 정리하면<br>$a\\sqrt{(x+c)^2+y^2}=$ (가)<br>이고, 다시 양변을 제곱하여 정리하면<br>$(a^2-c^2)x^2+a^2y^2=$ (나)<br>이다. 이때 $a>c>0$이므로 (다) $=b^2$으로 놓으면<br>$b^2x^2+a^2y^2=a^2b^2$<br>이고, 양변을 $a^2b^2$으로 나누면<br>$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$",
    "choices": [
      "$a^2+cx,\\quad a^2(a^2-c^2),\\quad a^2-c^2$",
      "$a^2-cx,\\quad a^2(a^2-c^2),\\quad a^2-c^2$",
      "$a^2+cx,\\quad a^2(c^2-a^2),\\quad c^2-a^2$",
      "$a^2-cx,\\quad a^2(a^2+c^2),\\quad a^2+c^2$",
      "$a^2+cx,\\quad a^2(a^2+c^2),\\quad a^2+c^2$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{(x-c)^2+y^2}=2a-\\sqrt{(x+c)^2+y^2}$의 양변을 제곱하면\n$(x-c)^2+y^2=4a^2-4a\\sqrt{(x+c)^2+y^2}+(x+c)^2+y^2$\n$x^2-2cx+c^2=4a^2-4a\\sqrt{(x+c)^2+y^2}+x^2+2cx+c^2$\n$4a\\sqrt{(x+c)^2+y^2}=4a^2+4cx$\n양변을 $4$로 나누면\n$a\\sqrt{(x+c)^2+y^2}=a^2+cx$\n(가) $=a^2+cx$\n\n다시 양변을 제곱하면\n$a^2\\{(x+c)^2+y^2\\}=(a^2+cx)^2$\n$a^2x^2+2a^2cx+a^2c^2+a^2y^2=a^4+2a^2cx+c^2x^2$\n$(a^2-c^2)x^2+a^2y^2=a^4-a^2c^2=a^2(a^2-c^2)$\n(나) $=a^2(a^2-c^2)$\n\n$a>c>0$이므로 $a^2-c^2>0$이고, $a^2-c^2=b^2$으로 놓을 수 있다.\n(다) $=a^2-c^2$\n\n그러므로 정답은 ①이다.",
    "variantNote": "쌍곡선 방정식 유도 빈칸 → 타원 방정식 유도 빈칸 추론으로 변경"
  },
  {
    "id": 12,
    "score": 4.2,
    "questionType": "객관식",
    "content": "오른쪽 그림과 같이 두 점 $F(5,0)$과 $F'(-5,0)$을 초점으로 하고 주축의 길이가 $6$인 쌍곡선이 있다. 두 점 $F$와 $F'$을 지름의 양 끝점으로 하는 원과 쌍곡선이 만나는 한 점을 $P$라 할 때, 삼각형 $PF'F$의 넓이는? [그림: 원점 $O$가 중심이고 두 초점 $F'(-5,0)$, $F(5,0)$을 지름의 양 끝점으로 하는 원과 쌍곡선이 제1사분면에서 만나는 점 $P$를 꼭짓점으로 하는 삼각형 $PF'F$]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$25$",
      "$32$"
    ],
    "answer": "③",
    "solution": "$\\overline{F'F}$가 원의 지름이므로 원주각의 성질에서\n$\\angle F'PF=90^\\circ$\n\n직각삼각형 $PF'F$에서 피타고라스 정리에 의하여\n$\\overline{PF'}^2+\\overline{PF}^2=\\overline{F'F}^2=10^2=100$\n\n$P$는 쌍곡선 위의 점이고 주축의 길이가 $6$이므로\n$|\\overline{PF'}-\\overline{PF}|=6$\n양변을 제곱하면\n$(\\overline{PF'}-\\overline{PF})^2=36$\n$\\overline{PF'}^2+\\overline{PF}^2-2\\overline{PF'}\\cdot\\overline{PF}=36$\n$100-2\\overline{PF'}\\cdot\\overline{PF}=36$\n$\\overline{PF'}\\cdot\\overline{PF}=32$\n\n삼각형 $PF'F$의 넓이는\n$\\dfrac{1}{2}\\overline{PF'}\\cdot\\overline{PF}=\\dfrac{1}{2}\\times32=16$\n\n그러므로 정답은 ③이다.",
    "variantNote": "삼각형의 넓이를 주고 주축 길이 구하기 → 주축 길이를 주고 삼각형의 넓이 구하기",
    "image": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q12-problem.svg",
    "imageAlt": "지름의 두 끝점은 쌍곡선의 초점 F′, F이고 첫 사분면 교점 P에서 삼각형을 만든다.",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q12-solution.svg",
    "solutionImageAlt": "F′F가 지름이므로 P에서 직각이다. 두 빗변이 아닌 변의 거리 차는 쌍곡선의 주축 길이 6이다.",
    "solutionImageCaption": "F′F가 지름이므로 P에서 직각이다. 두 빗변이 아닌 변의 거리 차는 쌍곡선의 주축 길이 6이다."
  },
  {
    "id": 13,
    "score": 4.2,
    "questionType": "객관식",
    "content": "다음과 같은 타원 $C_1$과 쌍곡선 $C_2$의 두 초점이 일치할 때, 상수 $a$의 값은?<br><br>$C_1:\\ 9x^2+4y^2-36x+8y+4=0$<br>$C_2:\\ 3x^2-2y^2-12x-4y+a=0$",
    "choices": [
      "$4$",
      "$6$",
      "$16$",
      "$20$",
      "$40$"
    ],
    "answer": "③",
    "solution": "두 곡선을 각각 표준형으로 바꾼다.\n\n타원 $C_1$을 완전제곱식으로 정리하면\n$9(x^2-4x+4)+4(y^2+2y+1)=-4+36+4$\n$9(x-2)^2+4(y+1)^2=36$\n$\\dfrac{(x-2)^2}{4}+\\dfrac{(y+1)^2}{9}=1$\n중심은 $(2,-1)$이고 장축은 $y$축에 평행하다.\n$c_1^2=9-4=5$\n\n쌍곡선 $C_2$를 완전제곱식으로 정리하면\n$3(x^2-4x+4)-2(y^2+2y+1)=-a+12-2$\n$3(x-2)^2-2(y+1)^2=10-a$\n두 곡선의 중심이 모두 $(2,-1)$이므로 초점이 같으려면 쌍곡선의 주축도 $y$축에 평행해야 한다.\n따라서 $y^2$항의 계수가 양의 값이 되도록 양변에 $-1$을 곱하면\n$2(y+1)^2-3(x-2)^2=a-10$\n$a-10>0$이므로 양변을 $a-10$으로 나누면\n$\\dfrac{(y+1)^2}{\\dfrac{a-10}{2}}-\\dfrac{(x-2)^2}{\\dfrac{a-10}{3}}=1$\n$c_2^2=\\dfrac{a-10}{2}+\\dfrac{a-10}{3}=\\dfrac{5(a-10)}{6}$\n\n초점이 같으므로 $c_1^2=c_2^2$에서\n$\\dfrac{5(a-10)}{6}=5$\n$a-10=6$\n$a=16$\n\n그러므로 정답은 ③이다.",
    "variantNote": "가로 장축 타원의 상수항 미지수 구하기 → 세로 주축 쌍곡선의 상수항 미지수 구하기",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q13-solution.svg",
    "solutionImageAlt": "두 곡선의 중심은 (2,−1)이며 초점이 지나는 공통 세로축 위에서 같은 두 초점을 갖는다.",
    "solutionImageCaption": "두 곡선의 중심은 (2,−1)이며 초점이 지나는 공통 세로축 위에서 같은 두 초점을 갖는다."
  },
  {
    "id": 14,
    "score": 4,
    "questionType": "객관식",
    "content": "타원 $\\frac{x^2}{4}+\\frac{y^2}{9}=1$ 위의 점과 이 타원과 만나지 않는 직선 $2x+y-k=0$ ($k>0$) 사이의 거리의 최솟값이 $2\\sqrt{5}$일 때, 상수 $k$의 값은?",
    "choices": [
      "$5$",
      "$7$",
      "$10$",
      "$15$",
      "$17$"
    ],
    "answer": "④",
    "solution": "직선 $2x+y-k=0$의 기울기는 $-2$이다.\n기울기가 $-2$이고 타원 $\\dfrac{x^2}{4}+\\dfrac{y^2}{9}=1$에 접하는 직선의 방정식은\n$y=-2x\\pm\\sqrt{4\\times(-2)^2+9}$\n$y=-2x\\pm\\sqrt{25}$\n$y=-2x\\pm5$\n$2x+y-5=0$, $2x+y+5=0$\n\n$k>0$이고 직선 $2x+y-k=0$이 타원과 만나지 않으므로 $k>5$이다.\n따라서 이 직선에 가까운 접선은 $2x+y-5=0$이다.\n\n타원 위의 점과 직선 $2x+y-k=0$ 사이의 거리의 최솟값은 두 평행선 $2x+y-5=0$, $2x+y-k=0$ 사이의 거리와 같으므로\n$\\dfrac{|-k-(-5)|}{\\sqrt{2^2+1^2}}=2\\sqrt{5}$\n$\\dfrac{k-5}{\\sqrt{5}}=2\\sqrt{5}$\n$k-5=10$\n$k=15$\n\n그러므로 정답은 ④이다.",
    "variantNote": "직선을 주고 최소 거리 구하기 → 최소 거리를 주고 직선의 상수 k 구하기",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q14-solution.svg",
    "solutionImageAlt": "외부 직선과 평행한 타원의 가까운 쪽 접선에서 최소 거리가 정해진다. P에서 외부 직선으로 내린 수선이 그 거리이다.",
    "solutionImageCaption": "외부 직선과 평행한 타원의 가까운 쪽 접선에서 최소 거리가 정해진다. P에서 외부 직선으로 내린 수선이 그 거리이다."
  },
  {
    "id": 15,
    "score": 4.4,
    "questionType": "객관식",
    "content": "다음 그림과 같이 쌍곡선 $x^2-y^2=3$ 위의 점 $P(2,1)$에서의 접선을 $l$이라 하자. 원점 $O$에서 직선 $l$에 내린 수선의 발을 $H$, 직선 $OH$가 쌍곡선과 제2사분면에서 만나는 점을 $Q$라 할 때, 삼각형 $PQH$의 넓이는? [그림: 쌍곡선 $x^2-y^2=3$과 제1사분면 위의 점 $P(2,1)$에서의 접선 $l$, 원점 $O$에서 직선 $l$에 내린 수선의 발 $H$, 직선 $OH$가 쌍곡선과 제2사분면에서 만나는 점 $Q$]",
    "choices": [
      "$\\frac{16}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{6}{5}$",
      "$2$",
      "$\\frac{32}{5}$"
    ],
    "answer": "①",
    "solution": "쌍곡선 $x^2-y^2=3$ 위의 점 $P(2,1)$에서의 접선 $l$의 방정식은\n$2x-y=3$\n\n$l$의 기울기가 $2$이므로 원점을 지나고 $l$에 수직인 직선 $OH$의 기울기는 $-\\dfrac{1}{2}$이다.\n$y=-\\dfrac{1}{2}x$\n\n$H$는 $l$과 $OH$의 교점이므로 $2x-y=3$에 $y=-\\dfrac{1}{2}x$를 대입하면\n$2x+\\dfrac{1}{2}x=3$\n$\\dfrac{5}{2}x=3$\n$x=\\dfrac{6}{5}$, $y=-\\dfrac{3}{5}$\n$H\\left(\\dfrac{6}{5},-\\dfrac{3}{5}\\right)$\n\n$Q$는 직선 $OH$와 쌍곡선의 교점이므로 $y=-\\dfrac{1}{2}x$를 $x^2-y^2=3$에 대입하면\n$x^2-\\dfrac{1}{4}x^2=3$\n$\\dfrac{3}{4}x^2=3$\n$x^2=4$\n$Q$는 제2사분면 위의 점이므로 $x=-2$, $y=1$\n$Q(-2,1)$\n\n$P(2,1)$, $Q(-2,1)$은 $y$좌표가 같으므로 $\\overline{PQ}$는 $x$축과 평행하다.\n$\\overline{PQ}=2-(-2)=4$\n$H$에서 직선 $PQ$ ($y=1$)까지의 거리는\n$1-\\left(-\\dfrac{3}{5}\\right)=\\dfrac{8}{5}$\n\n삼각형 $PQH$의 넓이는\n$\\dfrac{1}{2}\\times4\\times\\dfrac{8}{5}=\\dfrac{16}{5}$\n\n그러므로 정답은 ①이다.",
    "variantNote": "선분 QH 길이의 제곱 구하기 → 직각삼각형 PQH의 넓이 구하기",
    "image": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q15-problem.svg",
    "imageAlt": "P에서의 접선 l에 원점에서 수선을 내리면 발이 H이고, 그 수직선은 제2사분면의 쌍곡선에서 Q와 만난다.",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q15-solution.svg",
    "solutionImageAlt": "PQ는 수평이고 그 길이는 4이다. H에서 직선 PQ까지 수직 높이는 8/5이다.",
    "solutionImageCaption": "PQ는 수평이고 그 길이는 4이다. H에서 직선 PQ까지 수직 높이는 8/5이다."
  },
  {
    "id": 16,
    "score": 4.4,
    "questionType": "객관식",
    "content": "$0$이 아닌 실수 $p$에 대하여 포물선 $x^2=4py$와 직선 $y=9p$가 만나는 한 점을 $A$라 하고, 점 $A$에서 $y$축에 내린 수선의 발을 $H$라 하자. 포물선의 초점 $F$에 대하여 $\\overline{AF}=20$일 때, $\\overline{AH}$의 값은?",
    "choices": [
      "$6$",
      "$8$",
      "$12$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "포물선 $x^2=4py$의 준선은 $y=-p$이다.\n$A$의 $y$좌표가 $9p$이므로 $A$에서 준선까지의 거리는\n$|9p-(-p)|=10|p|$\n\n포물선의 정의에서 $\\overline{AF}$는 $A$에서 준선까지의 거리와 같으므로\n$10|p|=20$\n$|p|=2$\n\n$A$의 $x$좌표를 $x_A$라 하면 $A$는 직선 $y=9p$와 포물선의 교점이므로\n$x_A^2=4p\\times9p=36p^2$\n$|x_A|=6|p|$\n\n$H$는 $A$에서 $y$축에 내린 수선의 발이므로 $\\overline{AH}=|x_A|$이다.\n$\\overline{AH}=6|p|=6\\times2=12$\n\n그러므로 정답은 ③이다.",
    "variantNote": "준선과 수선의 발 사이 거리 BH 조건 → y축 대칭 포물선 x^2=4py에서 초점 거리 AF 조건",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q16-solution.svg",
    "solutionImageAlt": "p=2인 배치에서 AF와 준선까지의 거리가 20으로 같다. p가 음수인 배치는 x축 대칭이므로 AH의 길이는 그대로이다.",
    "solutionImageCaption": "p=2인 배치에서 AF와 준선까지의 거리가 20으로 같다. p가 음수인 배치는 x축 대칭이므로 AH의 길이는 그대로이다."
  },
  {
    "id": 17,
    "score": 4.4,
    "questionType": "객관식",
    "content": "다음 그림과 같이 점 $(5,0)$에서 타원 $25x^2+9y^2=225$에 그은 두 접선의 접점을 각각 $P$와 $Q$라 하고, 타원의 두 초점 중에서 하나를 $F$라 할 때, 삼각형 $PQF$의 넓이는? [그림: 타원 $25x^2+9y^2=225$와 점 $(5,0)$에서 이 타원에 그은 두 접선의 접점 $P$(제1사분면), $Q$(제4사분면), 타원의 $y$축 위 두 초점 중 위쪽에 있는 초점 $F$를 꼭짓점으로 하는 삼각형 $PQF$]",
    "choices": [
      "$\\frac{18}{5}$",
      "$\\frac{27}{5}$",
      "$\\frac{41}{5}$",
      "$\\frac{72}{5}$",
      "$\\frac{36}{5}$"
    ],
    "answer": "⑤",
    "solution": "양변을 $225$로 나누면\n$\\dfrac{x^2}{9}+\\dfrac{y^2}{25}=1$\n장축이 $y$축 위에 있고 $c^2=25-9=16$이므로 두 초점은 $(0,4)$, $(0,-4)$이다.\n\n접점을 $(x_1,y_1)$이라 하면 접선의 방정식은\n$\\dfrac{x_1x}{9}+\\dfrac{y_1y}{25}=1$\n이 접선이 점 $(5,0)$을 지나므로\n$\\dfrac{5x_1}{9}=1$\n$x_1=\\dfrac{9}{5}$\n\n접점이 타원 위의 점이므로 $x_1=\\dfrac{9}{5}$를 타원의 방정식에 대입하면\n$\\dfrac{1}{9}\\times\\left(\\dfrac{9}{5}\\right)^2+\\dfrac{y_1^2}{25}=1$\n$\\dfrac{9}{25}+\\dfrac{y_1^2}{25}=1$\n$y_1^2=16$\n$y_1=\\pm4$\n$P\\left(\\dfrac{9}{5},4\\right)$, $Q\\left(\\dfrac{9}{5},-4\\right)$\n\n두 초점 $(0,\\pm4)$는 모두 직선 $PQ$ ($x=\\dfrac{9}{5}$)까지의 거리가 $\\dfrac{9}{5}$로 같으므로 $F(0,4)$로 잡아도 된다.\n$\\overline{PQ}=4-(-4)=8$\n삼각형 $PQF$의 넓이는\n$\\dfrac{1}{2}\\times8\\times\\dfrac{9}{5}=\\dfrac{36}{5}$\n\n그러므로 정답은 ⑤이다.",
    "variantNote": "가로 타원과 y축 위 외부점에서의 삼각형 둘레 → 세로 타원과 x축 위 외부점에서의 삼각형 넓이",
    "image": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q17-problem.svg",
    "imageAlt": "바깥점 (5,0)에서 그은 위·아래 접선의 접점은 P와 Q이다. 두 초점 중 위쪽을 F로 표시했다.",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q17-solution.svg",
    "solutionImageAlt": "두 접점은 같은 x좌표를 가지므로 PQ는 세로이다. F에서 PQ까지의 거리는 9/5이다.",
    "solutionImageCaption": "두 접점은 같은 x좌표를 가지므로 PQ는 세로이다. F에서 PQ까지의 거리는 9/5이다."
  },
  {
    "id": 18,
    "score": 4.6,
    "questionType": "객관식",
    "content": "$F(3,0)$과 $F'(-6,0)$을 초점으로 갖고 장축의 길이가 $15$인 타원 $C'$가 있다. $\\overline{FF'}=\\overline{FP}$인 타원 $C'$ 위의 점 $P$에 대하여 $\\overline{FP}$를 $2:1$로 내분하는 점을 $Q$라 하자. 한 초점이 $F$인 타원 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$이 점 $Q$를 지날 때, $ab$의 값은? (단, $a>0$, $b>0$)",
    "choices": [
      "$12$",
      "$15$",
      "$16$",
      "$20$",
      "$25$"
    ],
    "answer": "④",
    "solution": "$\\overline{FF'}=3-(-6)=9$이므로 $\\overline{FP}=9$이다.\n타원 $C'$의 장축의 길이가 $15$이므로 $\\overline{PF}+\\overline{PF'}=15$\n$\\overline{PF'}=15-9=6$\n\n$P(x,y)$라 하고 두 초점까지의 거리를 식으로 나타내면\n$(x-3)^2+y^2=81$\n$(x+6)^2+y^2=36$\n아래 식에서 위 식을 빼면\n$(x+6)^2-(x-3)^2=36-81$\n$18x+27=-45$\n$18x=-72$\n$x=-4$\n이것을 첫째 식에 대입하면\n$(-4-3)^2+y^2=81$\n$y^2=81-49=32$\n\n$Q(x_Q,y_Q)$는 $\\overline{FP}$를 $2:1$로 내분하는 점이므로\n$x_Q=\\dfrac{1\\times3+2\\times(-4)}{2+1}=-\\dfrac{5}{3}$\n$y_Q=\\dfrac{1\\times0+2y}{2+1}=\\dfrac{2}{3}y$\n$y_Q^2=\\dfrac{4}{9}y^2=\\dfrac{128}{9}$\n\n타원 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$의 한 초점이 $F(3,0)$이므로\n$a^2-b^2=9$\n$b^2=a^2-9$\n$a^2=A$ ($A>9$)로 놓고 $Q$의 좌표를 대입하면\n$\\dfrac{25}{9A}+\\dfrac{128}{9(A-9)}=1$\n양변에 $9A(A-9)$를 곱하면\n$25(A-9)+128A=9A(A-9)$\n$153A-225=9A^2-81A$\n$9A^2-234A+225=0$\n$A^2-26A+25=0$\n$(A-1)(A-25)=0$\n$A>9$이므로 $a^2=25$, $b^2=25-9=16$\n$a=5$, $b=4$\n$ab=5\\times4=20$\n\n그러므로 정답은 ④이다.",
    "variantNote": "세로 초점 타원과 1:2 내분점 → 가로 초점 타원과 2:1 내분점으로 변경",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q18-solution.svg",
    "solutionImageAlt": "P는 처음 타원 위에서 두 초점까지 거리가 9와 6이다. FP 위에 놓인 내분점 Q는 초점 F를 공유하는 두 번째 타원 위에 있다.",
    "solutionImageCaption": "P는 처음 타원 위에서 두 초점까지 거리가 9와 6이다. FP 위에 놓인 내분점 Q는 초점 F를 공유하는 두 번째 타원 위에 있다."
  },
  {
    "id": 19,
    "score": 4.6,
    "questionType": "객관식",
    "content": "그림과 같이 타원 $\\frac{x^2}{a^2}+\\frac{y^2}{20}=1$의 두 초점을 $F$와 $F'$이라 하자. 점 $F$를 지나고 $x$축에 수직인 직선 위의 제1사분면의 점 $A$에 대하여 삼각형 $AF'F$는 $\\angle AFF'=90^\\circ$이고 $\\overline{AF'}=17$인 직각삼각형이다. 선분 $AF$와 타원이 만나는 점을 $P$라 할 때, 삼각형 $PF'F$의 둘레의 길이가 $20$이다. 이때 삼각형 $AF'F$의 넓이는? (단, $a>2\\sqrt{5}$) [그림: 타원 $\\frac{x^2}{a^2}+\\frac{y^2}{20}=1$의 두 초점 $F'$(왼쪽), $F$(오른쪽)에 대하여 점 $F$를 지나고 $x$축에 수직인 직선 위의 제1사분면의 점 $A$, 선분 $AF$가 타원과 만나는 점 $P$, 직각표시가 된 직각삼각형 $AF'F$]",
    "choices": [
      "$15$",
      "$40$",
      "$60$",
      "$68$",
      "$120$"
    ],
    "answer": "③",
    "solution": "타원의 두 초점을 $F(c,0)$, $F'(-c,0)$ ($c>0$)이라 하면\n$a^2-c^2=20$\n\n$P$는 타원 위의 점이므로 $\\overline{PF}+\\overline{PF'}=2a$이고, $\\overline{FF'}=2c$이다.\n삼각형 $PF'F$의 둘레의 길이가 $20$이므로\n$2a+2c=20$\n$a+c=10$\n\n$a^2-c^2=(a+c)(a-c)=20$에 $a+c=10$을 대입하면\n$10(a-c)=20$\n$a-c=2$\n$a+c=10$, $a-c=2$를 연립하면\n$a=6$, $c=4$\n$\\overline{FF'}=2c=8$\n\n직각삼각형 $AF'F$에서 $\\angle AFF'=90^\\circ$이므로 피타고라스 정리에 의하여\n$\\overline{AF}=\\sqrt{17^2-8^2}=\\sqrt{289-64}=\\sqrt{225}=15$\n\n삼각형 $AF'F$의 넓이는\n$\\dfrac{1}{2}\\times\\overline{FF'}\\times\\overline{AF}=\\dfrac{1}{2}\\times8\\times15=60$\n\n그러므로 정답은 ③이다.",
    "variantNote": "직각삼각형 변의 길이로 타원 삼각형의 둘레 구하기 → 타원 삼각형 둘레와 빗변으로 직각삼각형 넓이 구하기",
    "image": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q19-problem.svg",
    "imageAlt": "두 초점 F′, F와 F의 위쪽에 있는 A를 이었다. 선분 AF가 타원과 만나는 점은 P이다.",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q19-solution.svg",
    "solutionImageAlt": "작은 삼각형의 둘레에서 초점 간 거리를 구한 뒤, 큰 직각삼각형의 밑변 8과 높이 15를 얻는다.",
    "solutionImageCaption": "작은 삼각형의 둘레에서 초점 간 거리를 구한 뒤, 큰 직각삼각형의 밑변 8과 높이 15를 얻는다."
  },
  {
    "id": 20,
    "score": 4.6,
    "questionType": "객관식",
    "content": "포물선 $(y-4)^2=-24(x-6)$ 위의 점 $P$와 두 점 $F(0,4)$, $F'(0,-4)$에 대하여 $\\overline{PF}+\\overline{PF'}$의 값이 최소가 되도록 하는 점 $P$를 $P_0$이라 하자. 이때, $|\\overline{QF}-\\overline{QF'}|=\\frac{\\overline{P_0F}+\\overline{P_0F'}}{3}$을 만족시키는 점 $Q$가 나타내는 곡선 $C$의 방정식은?",
    "choices": [
      "$\\frac{x^2}{4}-\\frac{y^2}{12}=1$",
      "$\\frac{y^2}{12}-\\frac{x^2}{4}=1$",
      "$\\frac{y^2}{4}-\\frac{x^2}{20}=1$",
      "$\\frac{x^2}{4}-\\frac{y^2}{20}=1$",
      "$\\frac{y^2}{4}-\\frac{x^2}{12}=1$"
    ],
    "answer": "⑤",
    "solution": "$(y-4)^2=-24(x-6)=4\\times(-6)(x-6)$이므로 꼭짓점은 $(6,4)$, $p=-6$이다.\n초점은 $(6-6,4)=(0,4)$로 $F$와 같고, 준선은 $x=6-(-6)=12$이다.\n\n포물선 위의 점 $P(x,y)$는 $x\\le6<12$이므로 $P$에서 준선까지의 거리는 $12-x$이다.\n포물선의 정의에서\n$\\overline{PF}=12-x$\n$\\overline{PF'}=\\sqrt{x^2+(y+4)^2}\\ge|x|$\n이므로\n$\\overline{PF}+\\overline{PF'}\\ge12-x+|x|$\n\n$x\\ge0$이면 $12-x+|x|=12$\n$x<0$이면 $12-x+|x|=12-2x>12$\n따라서 최솟값 $12$는 $x\\ge0$이고 $y+4=0$일 때 가능하다.\n$y=-4$를 포물선의 방정식에 대입하면\n$(-4-4)^2=-24(x-6)$\n$64=-24x+144$\n$x=\\dfrac{10}{3}$\n$x\\ge0$을 만족시키므로 $P_0\\left(\\dfrac{10}{3},-4\\right)$이고\n$\\overline{P_0F}+\\overline{P_0F'}=12$\n\n점 $Q$의 조건은\n$|\\overline{QF}-\\overline{QF'}|=\\dfrac{12}{3}=4$\n두 초점이 $F(0,4)$, $F'(0,-4)$이고 주축의 길이가 $4$인 쌍곡선이므로 주축은 $y$축 위에 있다.\n$2b=4$, $b=2$\n$c=4$이므로 $a^2=c^2-b^2=16-4=12$\n$\\dfrac{y^2}{4}-\\dfrac{x^2}{12}=1$\n\n그러므로 정답은 ⑤이다.",
    "variantNote": "아래로 열린 포물선과 가로 초점 쌍곡선 → 왼쪽으로 열린 포물선과 세로 초점 쌍곡선으로 변경",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q20-solution.svg",
    "solutionImageAlt": "포물선 위의 P에서 F와의 거리는 준선까지의 거리와 같다. P를 F′와 같은 높이에서 잡으면 거리 합이 최소가 된다. 그 값으로 두 초점거리 차를 정한 뒤 세로 쌍곡선을 얻는다.",
    "solutionImageCaption": "포물선 위의 P에서 F와의 거리는 준선까지의 거리와 같다. P를 F′와 같은 높이에서 잡으면 거리 합이 최소가 된다. 그 값으로 두 초점거리 차를 정한 뒤 세로 쌍곡선을 얻는다."
  },
  {
    "id": 21,
    "score": 6,
    "questionType": "서술형",
    "content": "양수 $a$, $p$에 대하여 포물선 $x^2=4py$와 직선 $y=a$가 제1사분면에서 만나는 점을 $P$, 제2사분면에서 만나는 점을 $Q$라 하자. 포물선 위의 두 점 $P$, $Q$에서 그은 두 접선의 교점을 $A$라 할 때, $\\angle PAQ=60^\\circ$이고 삼각형 $APQ$의 넓이는 $48\\sqrt{3}$이다. 이때 $a+p$의 값을 풀이과정과 함께 서술하시오.",
    "choices": [],
    "answer": "8",
    "solution": "$y=a$를 $x^2=4py$에 대입하면\n$x^2=4ap$\n$x=\\pm2\\sqrt{ap}$\n$P(2\\sqrt{ap},a)$, $Q(-2\\sqrt{ap},a)$\n\n포물선 $x^2=4py$ 위의 점 $(x_1,y_1)$에서의 접선의 방정식은 $x_1x=2p(y+y_1)$이므로 $P$, $Q$에서의 접선은 각각\n$2\\sqrt{ap}\\,x=2p(y+a)$\n$-2\\sqrt{ap}\\,x=2p(y+a)$\n두 식을 더하면\n$0=4p(y+a)$\n$p>0$이므로 $y=-a$\n이를 대입하면 $x=0$\n$A(0,-a)$\n\n$A$가 $y$축 위에 있고 $P$, $Q$는 $y$축에 대하여 대칭이므로 $\\overline{AP}=\\overline{AQ}$이다.\n$\\angle PAQ=60^\\circ$이므로 삼각형 $APQ$는 정삼각형이고 $\\angle APQ=60^\\circ$이다.\n\n$PQ$의 중점을 $H(0,a)$라 하면\n$\\overline{PH}=2\\sqrt{ap}$\n$\\overline{AH}=a-(-a)=2a$\n직각삼각형 $APH$에서\n$\\tan60^\\circ=\\dfrac{\\overline{AH}}{\\overline{PH}}=\\dfrac{2a}{2\\sqrt{ap}}=\\sqrt{\\dfrac{a}{p}}$\n$\\sqrt{3}=\\sqrt{\\dfrac{a}{p}}$\n$a=3p$\n\n삼각형 $APQ$의 넓이는\n$\\dfrac{1}{2}\\times\\overline{PQ}\\times\\overline{AH}=\\dfrac{1}{2}\\times4\\sqrt{ap}\\times2a=4a\\sqrt{ap}$\n$a=3p$를 대입하고 $p>0$임을 이용하면\n$\\sqrt{ap}=\\sqrt{3p^2}=\\sqrt{3}\\,p$\n$4\\times3p\\times\\sqrt{3}\\,p=48\\sqrt{3}$\n$12\\sqrt{3}\\,p^2=48\\sqrt{3}$\n$p^2=4$\n$p=2$, $a=3p=6$\n\n따라서 $a+p=6+2=8$이다.",
    "variantNote": "y^2=4px와 x=a, 각 APQ=30° → x^2=4py와 y=a, 각 PAQ=60°(정삼각형) 조건으로 변경",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q21-solution.svg",
    "solutionImageAlt": "두 접점은 y축 대칭이고 접선의 교점 A는 중점 H의 반대쪽에 있다. 끼인각 60도로 삼각형 APQ는 정삼각형이 된다.",
    "solutionImageCaption": "두 접점은 y축 대칭이고 접선의 교점 A는 중점 H의 반대쪽에 있다. 끼인각 60도로 삼각형 APQ는 정삼각형이 된다."
  },
  {
    "id": 22,
    "score": 7,
    "questionType": "서술형",
    "content": "쌍곡선 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ ($a>0$, $b>0$) 위의 꼭짓점이 아닌 점 $P(x_1,y_1)$에서의 접선 $l$이 $x$축과 만나는 점을 $Q$라 하고, 점 $P$를 지나고 접선 $l$과 수직인 직선이 $x$축과 만나는 점을 $R$이라 하자. 원점 $O$에 대하여 $\\overline{OQ}\\times\\overline{OR}$의 값이 항상 일정함을 보이고, 그 값을 $a$, $b$를 사용하여 서술하시오. [그림: 쌍곡선 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$과 제1사분면 위의 점 $P(x_1,y_1)$에서의 접선 $l$, 접선 $l$이 $x$축과 만나는 점 $Q$, 점 $P$를 지나고 직선 $l$에 수직인 직선이 $x$축과 만나는 점 $R$]",
    "choices": [],
    "answer": "$a^2+b^2$",
    "solution": "점 $P(x_1,y_1)$은 꼭짓점이 아니므로 $y_1\\ne0$이고, $|x_1|\\ge a>0$이므로 $x_1\\ne0$이다.\n\n점 $P$에서의 접선 $l$의 방정식은\n$\\dfrac{x_1x}{a^2}-\\dfrac{y_1y}{b^2}=1$\n\n점 $Q$는 $l$과 $x$축의 교점이므로 $y=0$을 대입하면\n$\\dfrac{x_1x}{a^2}=1$\n$x=\\dfrac{a^2}{x_1}$\n$Q\\left(\\dfrac{a^2}{x_1},0\\right)$\n\n접선 $l$을 $y$에 대하여 정리하면\n$y=\\dfrac{b^2x_1}{a^2y_1}x-\\dfrac{b^2}{y_1}$\n$l$의 기울기는 $\\dfrac{b^2x_1}{a^2y_1}$이므로 $P$를 지나고 $l$에 수직인 직선의 기울기는 $-\\dfrac{a^2y_1}{b^2x_1}$이다.\n이 직선의 방정식은\n$y-y_1=-\\dfrac{a^2y_1}{b^2x_1}(x-x_1)$\n\n점 $R(x_R,0)$은 이 직선 위의 점이므로 $y=0$을 대입하면\n$-y_1=-\\dfrac{a^2y_1}{b^2x_1}(x_R-x_1)$\n$y_1\\ne0$이므로 양변을 $-y_1$로 나누면\n$1=\\dfrac{a^2}{b^2x_1}(x_R-x_1)$\n$x_R-x_1=\\dfrac{b^2x_1}{a^2}$\n$x_R=x_1+\\dfrac{b^2x_1}{a^2}=\\dfrac{x_1(a^2+b^2)}{a^2}$\n$R\\left(\\dfrac{x_1(a^2+b^2)}{a^2},0\\right)$\n\n$\\overline{OQ}=\\left|\\dfrac{a^2}{x_1}\\right|$, $\\overline{OR}=\\left|\\dfrac{x_1(a^2+b^2)}{a^2}\\right|$이므로\n$\\overline{OQ}\\times\\overline{OR}=\\left|\\dfrac{a^2}{x_1}\\times\\dfrac{x_1(a^2+b^2)}{a^2}\\right|=a^2+b^2$\n\n따라서 $\\overline{OQ}\\times\\overline{OR}$는 점 $P$의 위치에 관계없이 항상 $a^2+b^2$으로 일정하다.",
    "variantNote": "타원의 접선·법선 절편 곱(a^2-b^2) → 쌍곡선의 접선·법선 절편 곱(a^2+b^2) 증명으로 변경",
    "image": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q22.svg",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q22-solution.svg"
  },
  {
    "id": 23,
    "score": 7,
    "questionType": "서술형",
    "content": "초점이 $F(0,4)$, $F'(0,-4)$로 일치하는 쌍곡선 $\\frac{y^2}{4}-\\frac{x^2}{12}=1$과 타원 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ ($a>0$, $b>0$)이 있다. 두 곡선이 제1사분면에서 만나는 점이 $P$이고 $\\overline{PF}=3$일 때, 삼각형 $PF'O$의 넓이를 풀이과정과 함께 서술하시오. (단, $O$는 원점이다.)",
    "choices": [],
    "answer": "$3\\sqrt{3}$",
    "solution": "쌍곡선 $\\dfrac{y^2}{4}-\\dfrac{x^2}{12}=1$의 주축은 $y$축 위에 있고 주축의 길이는 $2\\times2=4$이다.\n제1사분면 위의 점 $P$는 쌍곡선의 위쪽 부분 위에 있으므로 위쪽 초점 $F(0,4)$에 더 가깝다.\n$\\overline{PF'}>\\overline{PF}$이므로 쌍곡선의 정의에서\n$\\overline{PF'}-\\overline{PF}=4$\n$\\overline{PF}=3$이므로\n$\\overline{PF'}=3+4=7$\n\n$P(x,y)$ ($x>0$, $y>0$)라 하고 두 초점까지의 거리를 식으로 나타내면\n$x^2+(y-4)^2=9$\n$x^2+(y+4)^2=49$\n아래 식에서 위 식을 빼면\n$(y+4)^2-(y-4)^2=40$\n$16y=40$\n$y=\\dfrac{5}{2}$\n이것을 첫째 식에 대입하면\n$x^2+\\left(\\dfrac{5}{2}-4\\right)^2=9$\n$x^2+\\dfrac{9}{4}=9$\n$x^2=\\dfrac{27}{4}$\n$x>0$이므로 $x=\\dfrac{3\\sqrt{3}}{2}$\n\n삼각형 $PF'O$의 밑변 $\\overline{F'O}=4$는 $y$축 위에 있으므로 높이는 $P$의 $x$좌표이다.\n\n따라서 삼각형 $PF'O$의 넓이는 $\\dfrac{1}{2}\\times4\\times\\dfrac{3\\sqrt{3}}{2}=3\\sqrt{3}$이다.",
    "variantNote": "가로 초점 공초점 곡선(높이가 y좌표) → 세로 초점 공초점 곡선(높이가 x좌표)으로 변경",
    "solutionImage": "assets/images/26_제일고_1학기_중간_고2_기하_유사3/q23-solution.svg",
    "solutionImageAlt": "두 곡선은 세로축의 두 초점을 공유한다. 첫 사분면의 교점에서 위·아래 초점까지의 거리는 3과 7이고, 삼각형의 높이는 P의 x좌표이다.",
    "solutionImageCaption": "두 곡선은 세로축의 두 초점을 공유한다. 첫 사분면의 교점에서 위·아래 초점까지의 거리는 3과 7이고, 삼각형의 높이는 P의 x좌표이다."
  }
];
