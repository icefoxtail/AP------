window.examTitle = "26_효천고_1학기_기말_고2_대수_유사5";
window.examDisplayTitle = "";

window.questionBank = [
  {
    "id": 1,
    "score": 3.3,
    "questionType": "객관식",
    "content": "호의 길이가 $4\\pi$이고 넓이가 $20\\pi$인 부채꼴의 반지름의 길이는?",
    "choices": [
      "5",
      "10",
      "15",
      "20",
      "40"
    ],
    "answer": "②",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l$, 넓이를 $S$라 하면\n$S=\\dfrac{1}{2}rl$\n\n$l=4\\pi$, $S=20\\pi$를 대입하면\n$20\\pi=\\dfrac{1}{2}\\cdot r\\cdot4\\pi$\n$20\\pi=2\\pi r$\n$r=10$\n\n따라서 정답은 ②이다.",
    "variantNote": "반지름과 호의 길이로 넓이를 구하는 문제 → 호의 길이와 넓이를 주고 반지름의 길이를 구하는 문제"
  },
  {
    "id": 2,
    "score": 3.4,
    "questionType": "객관식",
    "content": "다음 함수 중 주기가 $\\dfrac{\\pi}{2}$인 함수는?",
    "choices": [
      "$f(x)=\\sin2x$",
      "$f(x)=|\\cos x|$",
      "$f(x)=\\tan x$",
      "$f(x)=|\\sin2x|$",
      "$f(x)=\\tan\\dfrac{x}{2}$"
    ],
    "answer": "④",
    "solution": "각 함수의 주기를 구하여 비교한다.\n\n① $f(x)=\\sin2x$의 주기는\n$\\dfrac{2\\pi}{2}=\\pi$\n\n② $f(x)=|\\cos x|$는 코사인함수의 음수 부분이 접혀 올라가므로 주기는\n$\\pi$\n\n③ $f(x)=\\tan x$의 주기는\n$\\pi$\n\n④ $f(x)=|\\sin2x|$는 $y=\\sin2x$의 주기가 $\\pi$이고 절댓값에 의해 함숫값이 $\\dfrac{\\pi}{2}$마다 반복되므로 주기는\n$\\dfrac{\\pi}{2}$\n\n⑤ $f(x)=\\tan\\dfrac{x}{2}$의 주기는\n$\\dfrac{\\pi}{\\dfrac{1}{2}}=2\\pi$\n\n따라서 주기가 $\\dfrac{\\pi}{2}$인 함수는 ④이므로 정답은 ④이다.",
    "variantNote": "주기가 π인 함수를 고르는 문제 → 목표 주기를 π/2로 바꾸고 보기 함수를 재구성한 문제"
  },
  {
    "id": 3,
    "score": 3.5,
    "questionType": "객관식",
    "content": "삼각형 ABC에서 $\\overline{AB}=8$, $\\overline{AC}=5$이고 삼각형 ABC의 넓이가 $12$일 때, $\\sin A$의 값은?",
    "choices": [
      "$\\dfrac{3}{10}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "③",
    "solution": "두 변 $AB$, $AC$의 끼인각이 $A$이므로 삼각형의 넓이 공식은\n$S=\\dfrac{1}{2}\\cdot\\overline{AB}\\cdot\\overline{AC}\\cdot\\sin A$\n\n주어진 값을 대입하면\n$12=\\dfrac{1}{2}\\cdot8\\cdot5\\cdot\\sin A$\n$12=20\\sin A$\n$\\sin A=\\dfrac{12}{20}$\n$\\sin A=\\dfrac{3}{5}$\n\n따라서 정답은 ③이다.",
    "variantNote": "두 변과 사인값으로 넓이를 구하는 문제 → 두 변과 넓이를 주고 사인값을 구하는 문제"
  },
  {
    "id": 4,
    "score": 3.6,
    "questionType": "객관식",
    "content": "제3항이 $6$이고 제8항이 $26$인 등차수열 $\\{a_n\\}$에서 $a_n=50$을 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "10",
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": "⑤",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$라 하자.\n제3항에서 제8항까지는 공차를 $5$번 더하므로\n$a_8=a_3+5d$\n\n$a_3=6$, $a_8=26$을 대입하면\n$26=6+5d$\n$5d=20$\n$d=4$\n\n제$n$항은 제3항에 공차를 $(n-3)$번 더한 것이므로\n$a_n=a_3+(n-3)d$\n$50=6+4(n-3)$\n$44=4(n-3)$\n$n-3=11$\n$n=14$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "두 항을 주고 특정 항의 값을 구하는 문제 → 두 항과 항의 값을 주고 항 번호를 구하는 문제"
  },
  {
    "id": 5,
    "score": 3.7,
    "questionType": "객관식",
    "content": "$\\displaystyle\\sum_{k=1}^{4}(k^3-k+a)=102$일 때, 상수 $a$의 값은?",
    "choices": [
      "3",
      "5",
      "6",
      "9",
      "12"
    ],
    "answer": "①",
    "solution": "합을 세 부분으로 나누어 계산한다.\n$\\displaystyle\\sum_{k=1}^{4}(k^3-k+a)=\\sum_{k=1}^{4}k^3-\\sum_{k=1}^{4}k+\\sum_{k=1}^{4}a$\n\n자연수의 합 공식으로\n$\\displaystyle\\sum_{k=1}^{4}k=\\dfrac{4\\cdot5}{2}=10$\n\n자연수의 세제곱의 합 공식으로\n$\\displaystyle\\sum_{k=1}^{4}k^3=\\left(\\dfrac{4\\cdot5}{2}\\right)^2=10^2=100$\n\n상수 $a$는 네 번 더해지므로\n$\\displaystyle\\sum_{k=1}^{4}a=4a$\n\n주어진 식에 대입하면\n$100-10+4a=102$\n$90+4a=102$\n$4a=12$\n$a=3$\n\n따라서 정답은 ①이다.",
    "variantNote": "식의 합을 직접 계산하는 문제 → 합의 값을 주고 일반항 안의 미정계수를 구하는 문제"
  },
  {
    "id": 6,
    "score": 3.7,
    "questionType": "객관식",
    "content": "$0\\le x\\le2\\pi$일 때, 부등식 $\\sqrt{3}\\tan\\left(x+\\dfrac{\\pi}{2}\\right)\\ge-1$의 해는?",
    "choices": [
      "$0<x\\le\\dfrac{\\pi}{3}$ 또는 $\\pi<x\\le\\dfrac{4\\pi}{3}$",
      "$0<x\\le\\dfrac{\\pi}{6}$ 또는 $\\pi<x\\le\\dfrac{7\\pi}{6}$",
      "$\\dfrac{\\pi}{3}\\le x<\\pi$ 또는 $\\dfrac{4\\pi}{3}\\le x<2\\pi$",
      "$\\dfrac{\\pi}{3}\\le x\\le\\dfrac{4\\pi}{3}$",
      "$\\dfrac{2\\pi}{3}\\le x<\\pi$ 또는 $\\dfrac{5\\pi}{3}\\le x<2\\pi$"
    ],
    "answer": "③",
    "solution": "양변을 양수 $\\sqrt{3}$으로 나누면\n$\\tan\\left(x+\\dfrac{\\pi}{2}\\right)\\ge-\\dfrac{\\sqrt{3}}{3}$\n\n$x=0,\\pi,2\\pi$에서는 탄젠트가 정의되지 않으므로 제외하고, 점근선 사이의 두 구간으로 나누어 생각한다.\n\n$0<x<\\pi$일 때,\n$\\dfrac{\\pi}{2}<x+\\dfrac{\\pi}{2}<\\dfrac{3\\pi}{2}$\n이 구간에서 탄젠트값이 $-\\dfrac{\\sqrt{3}}{3}$이 되는 각은 $\\pi-\\dfrac{\\pi}{6}=\\dfrac{5\\pi}{6}$이다.\n탄젠트는 이 구간에서 증가하므로 부등식을 만족하려면\n$x+\\dfrac{\\pi}{2}\\ge\\dfrac{5\\pi}{6}$\n$x\\ge\\dfrac{\\pi}{3}$\n구간 조건과 함께 쓰면 $\\dfrac{\\pi}{3}\\le x<\\pi$이다.\n\n$\\pi<x<2\\pi$일 때,\n$\\dfrac{3\\pi}{2}<x+\\dfrac{\\pi}{2}<\\dfrac{5\\pi}{2}$\n탄젠트의 주기가 $\\pi$이므로 이 구간에서 탄젠트값이 $-\\dfrac{\\sqrt{3}}{3}$이 되는 각은 $\\dfrac{5\\pi}{6}+\\pi=\\dfrac{11\\pi}{6}$이다.\n따라서\n$x+\\dfrac{\\pi}{2}\\ge\\dfrac{11\\pi}{6}$\n$x\\ge\\dfrac{4\\pi}{3}$\n구간 조건과 함께 쓰면 $\\dfrac{4\\pi}{3}\\le x<2\\pi$이다.\n\n따라서 해는 $\\dfrac{\\pi}{3}\\le x<\\pi$ 또는 $\\dfrac{4\\pi}{3}\\le x<2\\pi$이므로 정답은 ③이다.",
    "variantNote": "부등호 방향과 평행이동 부호를 바꾸어 탄젠트 부등식의 해를 구하는 문제",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q06-solution.svg",
    "solutionImageAlt": "두 증가 가지와 높이 -1의 가로선이 각각 한 점에서 만난다. 이 점부터 오른쪽 점근선 직전까지 부등식을 만족한다. 가로축 단위는 x/π이다.",
    "solutionImageCaption": "교점의 가로좌표는 π/3과 4π/3이다. 각 가지에서 수평선과 같거나 높은 쪽을 고른다."
  },
  {
    "id": 7,
    "score": 3.8,
    "questionType": "객관식",
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n=n^2+3n+40$일 때, $a_n<35$를 만족시키는 자연수 $n$의 개수는?",
    "choices": [
      "14",
      "15",
      "16",
      "17",
      "18"
    ],
    "answer": "②",
    "solution": "첫째항 $a_1$은 $S_1$과 같으므로\n$a_1=1^2+3\\cdot1+40=44$\n\n$n\\ge2$일 때,\n$a_n=S_n-S_{n-1}$\n$=(n^2+3n+40)-\\{(n-1)^2+3(n-1)+40\\}$\n$=(n^2+3n+40)-(n^2-2n+1+3n-3+40)$\n$=(n^2+3n+40)-(n^2+n+38)$\n$=2n+2$\n\n$n=1$일 때 $a_1=44$이므로 $a_1<35$를 만족시키지 않는다.\n\n$n\\ge2$일 때 부등식 $a_n<35$에 대입하면\n$2n+2<35$\n$2n<33$\n$n<\\dfrac{33}{2}$\n\n따라서 만족시키는 자연수 $n$은 $2,3,\\ldots,16$으로 모두 $15$개이다.\n\n따라서 정답은 ②이다.",
    "variantNote": "상수항이 0인 합 S_n → 상수항이 0이 아닌 합 S_n을 주어 첫째항을 따로 걸러내도록 바꾼 문제"
  },
  {
    "id": 8,
    "score": 3.9,
    "questionType": "객관식",
    "content": "등비수열 $\\{a_n\\}$에 대하여 수열 $\\{2a_{n+1}-a_n\\}$이 첫째항이 $14$, 공비가 $4$인 등비수열일 때, $a_4$의 값은?",
    "choices": [
      "32",
      "54",
      "64",
      "128",
      "512"
    ],
    "answer": "④",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$이라 하고, $b_n=2a_{n+1}-a_n$이라 하자.\n$a_{n+1}=ra_n$이므로\n$b_n=2ra_n-a_n=(2r-1)a_n$\n\n다음 항 $b_{n+1}$은\n$b_{n+1}=(2r-1)a_{n+1}=(2r-1)ra_n=rb_n$\n\n수열 $\\{b_n\\}$의 첫째항이 $b_1=14$로 $0$이 아니고 공비가 $4$이므로\n$r=4$\n\n첫째항 조건 $b_1=14$에 대입하면\n$(2\\cdot4-1)a_1=14$\n$7a_1=14$\n$a_1=2$\n\n따라서\n$a_4=a_1r^3=2\\cdot4^3=2\\cdot64=128$\n\n따라서 정답은 ④이다.",
    "variantNote": "새 수열의 식과 구하는 항 번호(a_5 → a_4)를 바꾼 문제"
  },
  {
    "id": 9,
    "score": 4,
    "questionType": "객관식",
    "content": "직선 $2x-y+3=0$과 평행하고 원점 O를 지나는 직선이 원 $x^2+y^2=5$와 만나는 점 중 제3사분면 위의 점을 P라 하자. 동경 $\\overline{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\sin\\theta+\\cos\\theta$의 값은?",
    "choices": [
      "$-\\dfrac{3\\sqrt{5}}{5}$",
      "$-\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{\\sqrt{5}}{5}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\dfrac{3\\sqrt{5}}{5}$"
    ],
    "answer": "①",
    "solution": "직선 $2x-y+3=0$, 즉 $y=2x+3$과 평행하고 원점을 지나는 직선의 방정식은\n$y=2x$\n\n이를 원의 방정식 $x^2+y^2=5$에 대입하면\n$x^2+(2x)^2=5$\n$5x^2=5$\n$x^2=1$\n$x=\\pm1$\n\n점 P는 제3사분면 위의 점이므로 $x<0$인 값을 택한다.\n$x=-1$, $y=2\\cdot(-1)=-2$\n따라서 점 P의 좌표는 $(-1,-2)$이고, $\\overline{OP}=\\sqrt{5}$이다.\n\n삼각함수의 정의에 의해\n$\\sin\\theta=\\dfrac{-2}{\\sqrt{5}}$, $\\cos\\theta=\\dfrac{-1}{\\sqrt{5}}$\n\n따라서\n$\\sin\\theta+\\cos\\theta=-\\dfrac{2}{\\sqrt{5}}-\\dfrac{1}{\\sqrt{5}}=-\\dfrac{3}{\\sqrt{5}}=-\\dfrac{3\\sqrt{5}}{5}$\n\n따라서 정답은 ①이다.",
    "variantNote": "수직 조건·제4사분면·두 삼각함수의 곱 → 평행 조건·제3사분면·두 삼각함수의 합으로 바꾼 문제",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q09-solution.svg",
    "solutionImageAlt": "원점을 지나는 평행선이 원과 만나는 제3사분면의 교점 P는 가로좌표 -1, 세로좌표 -2이다.",
    "solutionImageCaption": "같은 방향의 두 평행선과 제3사분면에 있는 교점 P를 확인한다."
  },
  {
    "id": 10,
    "score": 4.1,
    "questionType": "객관식",
    "content": "함수 $f(x)=a\\tan b(x+c)$의 그래프가 그림과 같고 $f\\left(\\dfrac{\\pi}{2}\\right)=2$일 때, 세 실수 $a,b,c$에 대하여 $a+b+c$의 값은? (단, $a>0$, $b>0$, $0<c<\\pi$)\n[그림: 좌표평면 위에 함수 $y=a\\tan b(x+c)$의 그래프가 그려져 있고, 점 $\\left(\\dfrac{\\pi}{4},0\\right)$을 지나며 직선 $x=\\dfrac{3}{4}\\pi$, $x=\\dfrac{7}{4}\\pi$가 서로 이웃한 두 점근선이다.]",
    "choices": [
      "$3-\\dfrac{1}{4}\\pi$",
      "$3+\\dfrac{1}{4}\\pi$",
      "$2+\\dfrac{3}{4}\\pi$",
      "$\\dfrac{5}{2}+\\dfrac{3}{4}\\pi$",
      "$3+\\dfrac{3}{4}\\pi$"
    ],
    "answer": "⑤",
    "solution": "그래프에서 이웃한 두 점근선이 $x=\\dfrac{3}{4}\\pi$, $x=\\dfrac{7}{4}\\pi$이므로 탄젠트함수의 주기는\n$\\dfrac{7}{4}\\pi-\\dfrac{3}{4}\\pi=\\pi$\n\n$b>0$일 때 $f(x)=a\\tan b(x+c)$의 주기는 $\\dfrac{\\pi}{b}$이므로\n$\\dfrac{\\pi}{b}=\\pi$\n$b=1$\n\n그래프가 점 $\\left(\\dfrac{\\pi}{4},0\\right)$을 지나므로\n$a\\tan\\left(\\dfrac{\\pi}{4}+c\\right)=0$\n$\\dfrac{\\pi}{4}+c=k\\pi$ ($k$는 정수)\n$c=k\\pi-\\dfrac{\\pi}{4}$\n\n$0<c<\\pi$에 대입하면\n$0<k\\pi-\\dfrac{\\pi}{4}<\\pi$\n$\\dfrac{1}{4}<k<\\dfrac{5}{4}$\n$k$는 정수이므로 $k=1$, 따라서 $c=\\dfrac{3}{4}\\pi$이다.\n\n이제 $f\\left(\\dfrac{\\pi}{2}\\right)=2$를 이용하면\n$a\\tan\\left(\\dfrac{\\pi}{2}+\\dfrac{3}{4}\\pi\\right)=2$\n$a\\tan\\dfrac{5\\pi}{4}=2$\n$a\\cdot1=2$\n$a=2$\n\n따라서\n$a+b+c=2+1+\\dfrac{3}{4}\\pi=3+\\dfrac{3}{4}\\pi$\n\n따라서 정답은 ⑤이다.",
    "variantNote": "그래프의 점근선·x절편과 상수 c의 범위를 바꾸어 미정계수를 구하는 문제",
    "image": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q10-problem.svg",
    "imageAlt": "가로축은 π 단위이다. 왼쪽 점선 L은 x=3π/4, 오른쪽 점선 M은 x=7π/4이고 두 점은 주어진 영점 및 함수값이다.",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q10-solution.svg",
    "solutionImageAlt": "두 이웃한 점근선의 거리, 주어진 영점 및 높이 2인 점을 서로 다른 표식으로 비교한다. 가로축 단위는 x/π이다.",
    "solutionImageCaption": "점근선 간격이 주기를 정한다. (π/4, 0)은 가로 이동, (π/2, 2)는 세로배율을 읽는 점이다."
  },
  {
    "id": 11,
    "score": 4.3,
    "questionType": "객관식",
    "content": "첫째항이 $1$, 공차가 $2$인 등차수열이 있다. 첫 번째 시행에서 이 수열의 홀수 번째 항을 지우고, 두 번째 시행에서 첫 번째 시행 후 남은 수열의 홀수 번째 항을 지운다. 이와 같은 시행을 반복할 때, 여섯 번째 시행 후 남은 수열의 제$4$항은?",
    "choices": [
      "255",
      "385",
      "511",
      "513",
      "1023"
    ],
    "answer": "③",
    "solution": "홀수 번째 항을 지우면 현재 수열의 제$2,4,6,\\ldots$항이 남는다.\n처음 원래 번호는 $1,2,3,4,\\ldots$이고,\n$1$회 시행 후에는 $2,4,6,8,\\ldots$,\n$2$회 시행 후에는 $4,8,12,16,\\ldots$이다.\n\n따라서 $m$회 시행 후 남은 수열의 첫 번째 항의 원래 번호는 $2^m$이고, 번호의 간격도 $2^m$이다.\n그러므로 $m$회 시행 후 제$k$항의 원래 번호는\n$k\\cdot2^m$\n\n$6$회 시행 후 제$4$항의 원래 번호는\n$4\\cdot2^6=4\\cdot64=256$\n\n원래 수열은 첫째항이 $1$, 공차가 $2$인 등차수열이므로 일반항은\n$a_n=1+(n-1)\\cdot2=2n-1$\n\n$n=256$을 대입하면\n$a_{256}=2\\cdot256-1=512-1=511$\n\n따라서 정답은 ③이다.",
    "variantNote": "짝수 번째 항을 지우는 시행 → 홀수 번째 항을 지우는 시행으로 바꾸어 첫 항의 원래 번호가 변하도록 바꾼 문제"
  },
  {
    "id": 12,
    "score": 4.5,
    "questionType": "객관식",
    "content": "$0\\le x\\le6$일 때, 방정식 $\\left|2\\sin\\dfrac{2}{3}\\pi x\\right|=1$을 만족시키는 실수 $x$의 개수는?",
    "choices": [
      "2",
      "4",
      "6",
      "8",
      "12"
    ],
    "answer": "④",
    "solution": "양변을 $2$로 나누면\n$\\left|\\sin\\dfrac{2\\pi x}{3}\\right|=\\dfrac{1}{2}$\n\n$t=\\dfrac{2\\pi x}{3}$라 하면 $0\\le x\\le6$에서\n$0\\le t\\le4\\pi$\n따라서 $0\\le t\\le4\\pi$에서 $|\\sin t|=\\dfrac{1}{2}$의 해의 개수를 구하면 된다.\n\n$|\\sin t|$의 주기는 $\\pi$이다.\n$0\\le t\\le\\pi$에서 $\\sin t\\ge0$이므로 $|\\sin t|=\\dfrac{1}{2}$은 $\\sin t=\\dfrac{1}{2}$과 같다.\n이 구간의 해는 $t=\\dfrac{\\pi}{6}$, $\\dfrac{5\\pi}{6}$의 $2$개이다.\n\n구간 $[0,4\\pi]$는 길이 $\\pi$인 구간 $4$개로 나뉘며, 경계 $t=0,\\pi,2\\pi,3\\pi,4\\pi$에서는 $|\\sin t|=0$이므로 해가 중복되지 않는다.\n따라서 전체 해의 개수는\n$2\\cdot4=8$\n\n따라서 정답은 ④이다.",
    "variantNote": "코사인 방정식 → 사인 방정식으로 바꾸고 x의 범위와 주기를 재설계한 문제",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q12-solution.svg",
    "solutionImageAlt": "가로축 0부터 6까지 네 봉우리가 있다. 상승과 하강에서 각각 높이 1의 가로선을 통과한다.",
    "solutionImageCaption": "동일한 봉우리마다 높이 1의 가로선과 두 번 만난다."
  },
  {
    "id": 13,
    "score": 4.7,
    "questionType": "객관식",
    "content": "$f(n)=1\\times n+2\\times(n-1)+3\\times(n-2)+\\cdots+n\\times1$\n$g(n)=1\\times3+2\\times4+3\\times5+\\cdots+n(n+2)$\n이라 할 때, 모든 자연수 $n$에 대하여 $g(n)-f(n)=an(n+1)(n+b)$이다. $\\dfrac{b}{a}$의 값은? (단, $a,b$는 상수이다.)",
    "choices": [
      "15",
      "30",
      "36",
      "42",
      "48"
    ],
    "answer": "②",
    "solution": "$f(n)$의 제$k$항은 $k(n+1-k)$이므로\n$\\displaystyle f(n)=\\sum_{k=1}^{n}k(n+1-k)=(n+1)\\sum_{k=1}^{n}k-\\sum_{k=1}^{n}k^2$\n$f(n)=(n+1)\\dfrac{n(n+1)}{2}-\\dfrac{n(n+1)(2n+1)}{6}$\n$=\\dfrac{n(n+1)\\{3(n+1)-(2n+1)\\}}{6}$\n$=\\dfrac{n(n+1)(n+2)}{6}$\n\n같은 방법으로 $g(n)$을 정리하면\n$\\displaystyle g(n)=\\sum_{k=1}^{n}k(k+2)=\\sum_{k=1}^{n}k^2+2\\sum_{k=1}^{n}k$\n$g(n)=\\dfrac{n(n+1)(2n+1)}{6}+2\\cdot\\dfrac{n(n+1)}{2}$\n$=\\dfrac{n(n+1)\\{(2n+1)+6\\}}{6}$\n$=\\dfrac{n(n+1)(2n+7)}{6}$\n\n두 식을 빼면\n$g(n)-f(n)=\\dfrac{n(n+1)(2n+7)}{6}-\\dfrac{n(n+1)(n+2)}{6}$\n$=\\dfrac{n(n+1)(n+5)}{6}$\n$=\\dfrac{1}{6}n(n+1)(n+5)$\n\n모든 자연수 $n$에 대하여 $an(n+1)(n+b)=\\dfrac{1}{6}n(n+1)(n+5)$가 성립하므로\n$a=\\dfrac{1}{6}$, $b=5$\n\n따라서\n$\\dfrac{b}{a}=5\\div\\dfrac{1}{6}=30$\n\n따라서 정답은 ②이다.",
    "variantNote": "수열 g(n)의 일반항 구조를 바꾸어 두 합의 차를 인수분해하고 계수를 비교하는 문제"
  },
  {
    "id": 14,
    "score": 4.8,
    "questionType": "객관식",
    "content": "그림과 같이 사각형 ABCD가 한 원에 내접하고 $\\overline{AB}=3$, $\\overline{AC}=6$, $\\overline{AD}=6$, $\\angle BAC=\\angle CAD$일 때, 이 원의 넓이는?\n[그림: 한 원에 내접하는 사각형 ABCD와 대각선 AC가 그려져 있고, $\\angle BAC$와 $\\angle CAD$가 같은 각으로 표시되어 있다.]",
    "choices": [
      "$\\dfrac{36}{7}\\pi$",
      "$\\dfrac{54}{7}\\pi$",
      "$\\dfrac{72}{7}\\pi$",
      "$\\dfrac{144}{7}\\pi$",
      "$\\dfrac{288}{7}\\pi$"
    ],
    "answer": "③",
    "solution": "$\\angle BAC=\\angle CAD=\\theta$라 하자.\n같은 원에서 크기가 같은 원주각에 대한 현의 길이는 같으므로 $\\overline{BC}=\\overline{CD}=x$라 둘 수 있다.\n\n삼각형 ABC에 코사인법칙을 적용하면\n$x^2=3^2+6^2-2\\cdot3\\cdot6\\cos\\theta=45-36\\cos\\theta$\n\n삼각형 ACD에 코사인법칙을 적용하면\n$x^2=6^2+6^2-2\\cdot6\\cdot6\\cos\\theta=72-72\\cos\\theta$\n\n두 식이 같으므로\n$45-36\\cos\\theta=72-72\\cos\\theta$\n$36\\cos\\theta=27$\n$\\cos\\theta=\\dfrac{3}{4}$\n\n이를 첫 번째 식에 대입하면\n$x^2=45-36\\cdot\\dfrac{3}{4}=45-27=18$\n$x>0$이므로 $x=3\\sqrt{2}$\n\n$\\theta$는 삼각형의 내각이므로 $\\sin\\theta>0$이다.\n$\\sin\\theta=\\sqrt{1-\\cos^2\\theta}=\\sqrt{1-\\dfrac{9}{16}}=\\dfrac{\\sqrt{7}}{4}$\n\n원의 반지름의 길이를 $R$이라 하면 삼각형 ABC에서 사인법칙에 의해\n$\\overline{BC}=2R\\sin\\theta$\n$3\\sqrt{2}=2R\\cdot\\dfrac{\\sqrt{7}}{4}$\n$R=\\dfrac{6\\sqrt{2}}{\\sqrt{7}}$\n\n따라서 이 원의 넓이는\n$\\pi R^2=\\pi\\cdot\\dfrac{72}{7}=\\dfrac{72}{7}\\pi$\n\n따라서 정답은 ③이다.",
    "variantNote": "외접원의 반지름을 구하는 문제 → 선분의 길이를 바꾸고 외접원의 넓이를 구하는 문제",
    "image": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q14-problem.svg",
    "imageAlt": "AB는 3, AC와 AD는 각각 6이다. 대각선 AC 양쪽의 두 각에 같은 표식이 있다.",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q14-solution.svg",
    "solutionImageAlt": "대각선 AC 양쪽의 원주각에 같은 표식을, 현 BC와 CD에도 같은 길이 표식을 했다.",
    "solutionImageCaption": "크기가 같은 두 원주각이 바라보는 현 BC와 CD의 길이는 같다."
  },
  {
    "id": 15,
    "score": 4.8,
    "questionType": "객관식",
    "content": "$3\\sin A=4\\sin B$, $\\overline{AB}=\\overline{AC}$인 삼각형 ABC에서 선분 $\\overline{BC}$의 중점을 D라 하자. $\\overline{AD}=5$일 때, 삼각형 ABC의 외접원의 넓이는?",
    "choices": [
      "$\\dfrac{81}{4}\\pi$",
      "$25\\pi$",
      "$\\dfrac{125}{4}\\pi$",
      "$45\\pi$",
      "$81\\pi$"
    ],
    "answer": "①",
    "solution": "$\\overline{BC}=a$, $\\overline{AB}=\\overline{AC}=b$라 하자.\n삼각형 ABC에서 사인법칙에 의해 $\\dfrac{\\sin A}{\\sin B}=\\dfrac{a}{b}$이므로 주어진 조건 $3\\sin A=4\\sin B$에 대입하면\n$3\\dfrac{a}{b}=4$\n$a=\\dfrac{4}{3}b$\n\n점 D는 밑변 $\\overline{BC}$의 중점이므로\n$\\overline{BD}=\\dfrac{a}{2}=\\dfrac{2}{3}b$\n\n이등변삼각형 ABC에서 꼭짓점 A와 밑변의 중점 D를 이은 선분은 밑변에 수직이므로 $\\overline{AD}\\perp\\overline{BC}$이다.\n직각삼각형 ABD에서\n$\\cos B=\\dfrac{\\overline{BD}}{\\overline{AB}}=\\dfrac{\\dfrac{2}{3}b}{b}=\\dfrac{2}{3}$\n\n$B$는 예각이므로 $\\sin B>0$이고\n$\\sin B=\\sqrt{1-\\cos^2 B}=\\sqrt{1-\\dfrac{4}{9}}=\\dfrac{\\sqrt{5}}{3}$\n\n직각삼각형 ABD에서 $\\overline{AD}=\\overline{AB}\\sin B$이므로\n$5=b\\cdot\\dfrac{\\sqrt{5}}{3}$\n$b=3\\sqrt{5}$\n\n삼각형 ABC의 외접원의 반지름의 길이를 $R$이라 하면 사인법칙에 의해\n$b=2R\\sin B$\n$3\\sqrt{5}=2R\\cdot\\dfrac{\\sqrt{5}}{3}$\n$R=\\dfrac{9}{2}$\n\n따라서 외접원의 넓이는\n$\\pi R^2=\\pi\\left(\\dfrac{9}{2}\\right)^2=\\dfrac{81}{4}\\pi$\n\n따라서 정답은 ①이다.",
    "variantNote": "외접원의 넓이를 주고 선분 AD의 길이를 구하는 문제 → 선분 AD의 길이를 주고 외접원의 넓이를 구하는 문제",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q15-solution.svg",
    "solutionImageAlt": "AD의 길이는 5이고, 왼쪽 직각삼각형에서 빗변은 b, 밑변은 그 3분의 2이다. 외접원은 A, B, C를 지난다.",
    "solutionImageCaption": "이등변삼각형의 중선 AD는 밑변에 수직이다."
  },
  {
    "id": 16,
    "score": 4.9,
    "questionType": "객관식",
    "content": "일반항이 $a_n=3n-2$인 등차수열 $\\{a_n\\}$에 대하여 집합 $A_k\\,(k=1,2,3,\\cdots)$는 $A_1=\\{1,4,7,10,13,16\\}$이고 다음 <조건>을 만족시킨다.\n\n<조건>\nㄱ. 집합 $A_k$는 수열 $\\{a_n\\}$의 항들 중 $(2k+4)$개의 연속한 항들을 원소로 하는 집합이다.\nㄴ. 집합 $A_{k+1}$의 가장 작은 원소는 집합 $A_k$의 가장 작은 원소보다 크다.\nㄷ. $n(A_k-A_{k+1})=4$\n\n예를 들어 $A_2=\\{13,16,19,22,25,28,31,34\\}$이다. $A_4\\cap A_p\\ne\\varnothing$을 만족시키는 자연수 $p$의 값들의 합은?",
    "choices": [
      "12",
      "14",
      "15",
      "18",
      "20"
    ],
    "answer": "④",
    "solution": "수열 $\\{a_n\\}$은 공차가 $3$인 증가수열이므로 원소의 크기 비교는 항 번호 비교로 대신할 수 있다.\n집합 $A_k$의 가장 작은 원소의 항 번호를 $s_k$라 하자.\n$A_1$은 제$1$항부터 제$6$항까지이므로 $s_1=1$이다.\n\n조건 ㄴ에 의해 $A_{k+1}$은 $A_k$보다 큰 항 번호에서 시작하고, 조건 ㄱ에 의해 원소의 개수도 $(2k+6)$개로 $A_k$의 원소 개수 $(2k+4)$개보다 많으므로 끝 항 번호도 $A_k$보다 크다.\n조건 ㄷ에서 $n(A_k-A_{k+1})=4$이므로 $A_{k+1}$에 포함되지 않는 $A_k$의 원소는 맨 앞의 $4$개 항이다.\n따라서 시작 항 번호는\n$s_{k+1}=s_k+4$\n\n수열 $\\{s_k\\}$는 첫째항이 $1$, 공차가 $4$인 등차수열이므로\n$s_k=1+4(k-1)=4k-3$\n\n$A_k$는 연속한 $(2k+4)$개의 항으로 이루어져 있으므로 끝 항 번호는\n$s_k+(2k+4)-1=(4k-3)+2k+3=6k$\n그러므로 $A_k$의 항 번호 범위는 $4k-3$부터 $6k$까지이다.\n\n$k=4$를 대입하면 $A_4$의 항 번호 범위는\n$4\\cdot4-3=13$부터 $6\\cdot4=24$까지이다.\n\n$A_p$의 항 번호 범위는 $4p-3$부터 $6p$까지이므로 $A_4\\cap A_p\\ne\\varnothing$이려면\n$4p-3\\le24$이고 $6p\\ge13$\n\n첫 번째 부등식에서\n$4p\\le27$\n$p\\le\\dfrac{27}{4}$\n\n두 번째 부등식에서\n$p\\ge\\dfrac{13}{6}$\n\n$p$는 자연수이므로 $p=3,4,5,6$이다.\n따라서 구하는 합은\n$3+4+5+6=18$\n\n따라서 정답은 ④이다.",
    "variantNote": "등차수열의 일반항, 원소 개수, 차집합 원소 개수 및 기준 집합(A_3 → A_4)을 모두 바꾼 문제"
  },
  {
    "id": 17,
    "score": 5,
    "questionType": "객관식",
    "content": "그림과 같이 $\\overline{AB}=21$인 평행사변형 ABCD가 있다. 이 도형을 대각선 $\\overline{BD}$를 따라 접어서 생기는 삼각형 EBC의 넓이가 평행사변형 ABCD의 넓이의 $\\dfrac{3}{14}$이고, $\\overline{CE}$, $\\overline{EB}$, $\\overline{BD}$의 길이가 이 순서대로 등비수열을 이룰 때, 선분 $\\overline{AD}$의 길이는?\n[그림: 평행사변형 ABCD를 대각선 BD를 따라 접어 점 A가 점 A'으로 옮겨지고, 선분 A'B와 변 DC가 점 E에서 만나는 도형이 그려져 있다.]",
    "choices": [
      "$\\sqrt{245}$",
      "$\\sqrt{249}$",
      "$5\\sqrt{10}$",
      "$\\sqrt{253}$",
      "$\\sqrt{257}$"
    ],
    "answer": "②",
    "solution": "평행사변형 ABCD에서 $\\overline{DC}=\\overline{AB}=21$이다.\n두 평행선 AB, DC 사이의 거리를 $h$라 하면 평행사변형 ABCD의 넓이는 $21h$, 삼각형 EBC의 넓이는 $\\dfrac{1}{2}\\overline{CE}\\cdot h$이다.\n\n넓이 비 조건에 의해\n$\\dfrac{\\dfrac{1}{2}\\overline{CE}\\cdot h}{21h}=\\dfrac{3}{14}$\n$h>0$이므로 약분하면\n$\\dfrac{\\overline{CE}}{42}=\\dfrac{3}{14}$\n$\\overline{CE}=9$\n\n따라서\n$\\overline{DE}=\\overline{DC}-\\overline{CE}=21-9=12$\n\n접은 도형의 성질에 의해 $\\angle DBE=\\angle ABD$이고, $\\overline{AB}\\parallel\\overline{DC}$이므로 엇각으로 $\\angle BDE=\\angle ABD$이다.\n그러므로 $\\angle DBE=\\angle BDE$이므로 삼각형 DBE는 이등변삼각형이고\n$\\overline{EB}=\\overline{DE}=12$\n\n세 길이 $\\overline{CE}$, $\\overline{EB}$, $\\overline{BD}$가 이 순서대로 등비수열을 이루므로\n$\\overline{EB}^2=\\overline{CE}\\cdot\\overline{BD}$\n$12^2=9\\cdot\\overline{BD}$\n$144=9\\cdot\\overline{BD}$\n$\\overline{BD}=16$\n\n$\\angle BDE=\\theta$라 두고 삼각형 DBE에 코사인법칙을 적용하면\n$\\overline{EB}^2=\\overline{BD}^2+\\overline{DE}^2-2\\cdot\\overline{BD}\\cdot\\overline{DE}\\cos\\theta$\n$12^2=16^2+12^2-2\\cdot16\\cdot12\\cos\\theta$\n$384\\cos\\theta=256$\n$\\cos\\theta=\\dfrac{2}{3}$\n\n$\\angle ABD=\\theta$이므로 삼각형 ABD에 코사인법칙을 적용하면\n$\\overline{AD}^2=\\overline{AB}^2+\\overline{BD}^2-2\\cdot\\overline{AB}\\cdot\\overline{BD}\\cos\\theta$\n$\\overline{AD}^2=21^2+16^2-2\\cdot21\\cdot16\\cdot\\dfrac{2}{3}$\n$\\overline{AD}^2=441+256-448=249$\n\n길이는 양수이므로\n$\\overline{AD}=\\sqrt{249}$\n\n따라서 정답은 ②이다.",
    "variantNote": "선분 AB의 길이와 삼각형 EBC의 넓이 비를 바꾸어 등비수열과 코사인법칙으로 선분 AD의 길이를 구하는 문제",
    "image": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q17-problem.svg",
    "imageAlt": "평행사변형의 AB는 21이다. BD를 따라 접은 A의 상과 B를 이은 선이 DC 위 E를 지나며, 삼각형 EBC에 음영을 넣었다.",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q17-solution.svg",
    "solutionImageAlt": "삼각형 EBC 옆에서 CE는 9, DE와 BE는 각각 12임을 읽는다. 등비 조건으로 구한 BD는 16이다.",
    "solutionImageCaption": "넓이 비로 CE를, 접기와 평행선으로 BE와 DE의 같음을 확인한다."
  },
  {
    "id": 18,
    "score": 3,
    "questionType": "단답형",
    "content": "[단답형 1] 제3항이 $12$이고 제6항이 $-96$인 등비수열 $\\{a_n\\}$의 일반항을 구하시오.",
    "choices": [],
    "answer": "$a_n=3(-2)^{n-1}$",
    "solution": "등비수열 $\\{a_n\\}$의 첫째항을 $a_1$, 공비를 $r$이라 하자.\n제3항에서 제6항까지는 공비를 $3$번 곱하므로\n$a_6=a_3r^3$\n\n주어진 값을 대입하면\n$-96=12r^3$\n$r^3=-8$\n$r=-2$\n\n제3항 조건 $a_3=12$에서\n$a_1r^2=12$\n$a_1(-2)^2=12$\n$4a_1=12$\n$a_1=3$\n\n따라서 일반항은\n$a_n=3(-2)^{n-1}$",
    "variantNote": "양수 공비의 제2항·제5항 → 음수 공비의 제3항·제6항으로 바꾼 문제"
  },
  {
    "id": 19,
    "score": 3,
    "questionType": "단답형",
    "content": "[단답형 2] 수열 $\\{a_n\\}$이 $a_5=25$, $a_{n+1}=a_n+2n\\,(n=1,2,3,\\cdots)$을 만족시킬 때, $a_1$의 값을 구하시오.",
    "choices": [],
    "answer": "$5$",
    "solution": "주어진 관계식 $a_{n+1}=a_n+2n$에 $n=1,2,3,4$를 차례로 대입하면\n$a_2=a_1+2$\n$a_3=a_2+4=a_1+6$\n$a_4=a_3+6=a_1+12$\n$a_5=a_4+8=a_1+20$\n\n$a_5=25$이므로\n$a_1+20=25$\n$a_1=5$",
    "variantNote": "첫째항을 주고 제5항을 구하는 문제 → 제5항을 주고 첫째항을 역으로 구하는 문제"
  },
  {
    "id": 20,
    "score": 5,
    "questionType": "서술형",
    "content": "[서술형 1] 각 $\\theta$가 제3사분면의 각이고 $\\sin\\theta-\\cos\\theta=\\dfrac{1}{3}$일 때, $\\sin\\theta+\\cos\\theta$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$-\\dfrac{\\sqrt{17}}{3}$",
    "solution": "주어진 식 $\\sin\\theta-\\cos\\theta=\\dfrac{1}{3}$의 양변을 제곱하면\n$(\\sin\\theta-\\cos\\theta)^2=\\dfrac{1}{9}$\n$\\sin^2\\theta-2\\sin\\theta\\cos\\theta+\\cos^2\\theta=\\dfrac{1}{9}$\n\n$\\sin^2\\theta+\\cos^2\\theta=1$을 대입하면\n$1-2\\sin\\theta\\cos\\theta=\\dfrac{1}{9}$\n$2\\sin\\theta\\cos\\theta=\\dfrac{8}{9}$\n\n이제 $(\\sin\\theta+\\cos\\theta)^2$의 값을 구하면\n$(\\sin\\theta+\\cos\\theta)^2=\\sin^2\\theta+2\\sin\\theta\\cos\\theta+\\cos^2\\theta$\n$=1+2\\sin\\theta\\cos\\theta$\n$=1+\\dfrac{8}{9}=\\dfrac{17}{9}$\n\n각 $\\theta$는 제3사분면의 각이므로 $\\sin\\theta<0$, $\\cos\\theta<0$이다.\n따라서 $\\sin\\theta+\\cos\\theta<0$이므로\n$\\sin\\theta+\\cos\\theta=-\\sqrt{\\dfrac{17}{9}}=-\\dfrac{\\sqrt{17}}{3}$",
    "variantNote": "제2사분면에서 합을 주고 차를 구하는 문제 → 제3사분면에서 차를 주고 합을 구하는 문제"
  },
  {
    "id": 21,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 2] 중심각의 크기가 $2$인 부채꼴의 둘레의 길이를 $k$, 넓이를 $S$라 할 때, $k+S=32$이다. 이 부채꼴의 반지름의 길이를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$4$",
    "solution": "부채꼴의 반지름의 길이를 $r\\,(r>0)$이라 하면 중심각의 크기가 $2$이므로 호의 길이는\n$l=r\\theta=2r$\n\n부채꼴의 둘레의 길이 $k$는 두 반지름과 호의 길이의 합이므로\n$k=2r+2r=4r$\n\n부채꼴의 넓이 $S$는\n$S=\\dfrac{1}{2}r^2\\theta=\\dfrac{1}{2}r^2\\cdot2=r^2$\n\n주어진 조건 $k+S=32$에 대입하면\n$4r+r^2=32$\n$r^2+4r-32=0$\n$(r+8)(r-4)=0$\n\n$r>0$이므로 구하는 반지름의 길이는 $4$이다.",
    "variantNote": "반지름을 주고 중심각을 구하는 문제 → 중심각을 주고 이차방정식을 세워 반지름을 구하는 문제"
  },
  {
    "id": 22,
    "score": 6,
    "questionType": "서술형",
    "content": "[서술형 3] 그림과 같은 평행사변형 ABCD에서 $\\overline{BC}=6$, $\\overline{CD}=4$, $\\overline{BD}=8$일 때, 두 대각선 AC와 BD의 교점을 O라 하자. 삼각형 OBC의 외접원의 반지름의 길이를 구하는 과정을 서술하시오.\n[그림: 평행사변형 ABCD의 두 대각선 AC, BD의 교점 O가 표시되어 있고, $\\overline{BC}=6$, $\\overline{CD}=4$, $\\overline{BD}=8$이 나타나 있다.]",
    "choices": [],
    "answer": "$\\dfrac{4\\sqrt{6}}{3}$",
    "solution": "평행사변형의 두 대각선은 서로 다른 것을 이등분하므로\n$\\overline{OB}=\\dfrac{\\overline{BD}}{2}=\\dfrac{8}{2}=4$\n\n$\\angle CBD=\\theta$라 하고 삼각형 BCD에 코사인법칙을 적용하면\n$\\overline{CD}^2=\\overline{BD}^2+\\overline{BC}^2-2\\cdot\\overline{BD}\\cdot\\overline{BC}\\cos\\theta$\n$4^2=8^2+6^2-2\\cdot8\\cdot6\\cos\\theta$\n$16=100-96\\cos\\theta$\n$96\\cos\\theta=84$\n$\\cos\\theta=\\dfrac{7}{8}$\n\n이제 삼각형 OBC에 코사인법칙을 적용하면\n$\\overline{OC}^2=\\overline{OB}^2+\\overline{BC}^2-2\\cdot\\overline{OB}\\cdot\\overline{BC}\\cos\\theta$\n$\\overline{OC}^2=4^2+6^2-2\\cdot4\\cdot6\\cdot\\dfrac{7}{8}$\n$\\overline{OC}^2=52-42=10$\n길이는 양수이므로 $\\overline{OC}=\\sqrt{10}$이다.\n\n$\\theta$는 삼각형의 내각이므로 $\\sin\\theta>0$이다.\n$\\sin\\theta=\\sqrt{1-\\cos^2\\theta}=\\sqrt{1-\\dfrac{49}{64}}=\\dfrac{\\sqrt{15}}{8}$\n\n삼각형 OBC의 외접원의 반지름의 길이를 $R$이라 하면 사인법칙에 의해\n$\\overline{OC}=2R\\sin\\theta$\n$\\sqrt{10}=2R\\cdot\\dfrac{\\sqrt{15}}{8}$\n$R=\\dfrac{4\\sqrt{10}}{\\sqrt{15}}=\\dfrac{4\\sqrt{2}}{\\sqrt{3}}=\\dfrac{4\\sqrt{6}}{3}$\n\n따라서 구하는 외접원의 반지름의 길이는 $\\dfrac{4\\sqrt{6}}{3}$이다.",
    "variantNote": "세 변의 길이를 바꾸고 외접원을 구하는 대상을 삼각형 OCD에서 삼각형 OBC로 바꾼 문제",
    "image": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q22-problem.svg",
    "imageAlt": "평행사변형에서 BC는 6, CD는 4, BD는 8이다. 대각선은 O에서 만나고 삼각형 OBC가 음영이다.",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사5/q22-solution.svg",
    "solutionImageAlt": "BO와 OD는 같은 길이이고 BO는 4이다. 삼각형 OBC의 세 꼭짓점을 지나는 원과 BC 길이 6을 표시했다.",
    "solutionImageCaption": "대각선이 이등분되어 생긴 BO와 삼각형 OBC의 외접원을 표시한다."
  },
  {
    "id": 23,
    "score": 7,
    "questionType": "서술형",
    "content": "[서술형 4] 첫째항이 자연수인 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여\n$a_{n+1}=\\begin{cases}\\dfrac{1}{2}a_n&(a_n\\text{이 짝수인 경우})\\\\a_n+3&(a_n\\text{이 홀수인 경우})\\end{cases}$\n를 만족시킬 때, $a_2+a_3=27$이 되도록 하는 모든 $a_1$의 값의 합을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$51$",
    "solution": "먼저 $a_2$가 짝수인지 홀수인지에 따라 경우를 나눈다.\n\n$a_2$가 짝수인 경우, $a_3=\\dfrac{1}{2}a_2$이므로 조건 $a_2+a_3=27$에 대입하면\n$a_2+\\dfrac{1}{2}a_2=27$\n$\\dfrac{3}{2}a_2=27$\n$a_2=18$\n$18$은 짝수이므로 가정에 맞는다.\n\n$a_2$가 홀수인 경우, $a_3=a_2+3$이므로 조건 $a_2+a_3=27$에 대입하면\n$a_2+(a_2+3)=27$\n$2a_2=24$\n$a_2=12$\n$12$는 짝수이므로 $a_2$가 홀수라는 가정에 어긋난다.\n따라서 가능한 값은 $a_2=18$뿐이다.\n\n이제 $a_2=18$이 되도록 하는 자연수 $a_1$을 찾는다.\n$a_1$이 짝수인 경우, $\\dfrac{1}{2}a_1=18$이므로\n$a_1=36$\n$36$은 자연수이고 짝수이므로 조건을 만족시킨다.\n\n$a_1$이 홀수인 경우, $a_1+3=18$이므로\n$a_1=15$\n$15$는 자연수이고 홀수이므로 조건을 만족시킨다.\n\n따라서 조건을 만족시키는 모든 $a_1$의 값은 $36$, $15$이고 그 합은\n$36+15=51$",
    "variantNote": "3의 배수 여부에 따른 귀납적 정의 → 짝수·홀수 여부에 따른 귀납적 정의로 바꾸어 역추적하는 문제"
  }
];
