const {execFileSync}=require("child_process");
const B="archive/exams/similar/";
const S=(f,id,o)=>execFileSync("node",["D:/AP-par/out/hold-19/setf.cjs",B+f,String(id),JSON.stringify(o)],{stdio:"inherit"});
S("high/h2/1mid/25_제일고_1학기_중간_고2_확률과통계_유사.js",10,{
content:String.raw`$1$부터 $9$까지 아홉 개의 자연수를 모두 사용하여 $3\times 3$ 모양으로 놓인 $9$개의 정사각형 칸을 채우려고 한다. 가운데 칸에는 홀수인 소수를 넣고 나머지 $8$칸에 남은 숫자를 채우는 경우의 수가 $7!\times n$일 때, 상수 $n$의 값은? (단, 한 칸에는 하나의 숫자만 넣고, 회전하여 일치하는 것은 같은 것으로 본다.)`,
solution:String.raw`(1) $1$부터 $9$까지의 자연수 중 홀수인 소수는 $3,\ 5,\ 7$이므로 가운데 칸에 넣는 방법은 $3$가지이다.
(2) 가운데 칸을 정한 뒤 남은 $8$개의 숫자를 바깥쪽 $8$칸에 놓는 방법은 $8!$가지이다.
(3) 판을 $90^\circ$, $180^\circ$, $270^\circ$ 회전하면 바깥쪽 숫자가 모두 서로 다르므로 처음 배열과 일치하는 경우는 없다. 즉 회전하여 같아지는 배열이 $4$가지씩 묶이고(가운데 숫자는 회전해도 그대로이다), 바깥쪽 $8$칸을 채우는 경우의 수는 $\dfrac{8!}{4}$가지이다.
(4) 따라서 전체 경우의 수는
$$3\times\frac{8!}{4}=3\times\frac{8\times 7!}{4}=3\times 2\times 7!=6\times 7!$$
이므로 $n=6$이다. 정답은 ③이다.`});
S("middle/m1/2final/23_연향중_2학기_기말_중1_유사.js",23,{
content:String.raw`어느 학급 학생 $6$명의 일주일 운동 시간(시간)을 조사하였더니 $2,\ 3,\ 3,\ 4,\ 5,\ 5$이었다. 이 자료를 도수분포표로 나타낼 때 $2$시간 이상 $6$시간 미만을 한 계급(크기 $4$시간)으로 하면, 다른 계급(크기 $2$시간)과 크기가 달라 올바른 도수분포표가 아니다. 도수분포표의 올바른 구성을 위한 문제점을 지적하고, 이 계급을 크기가 $2$시간인 두 계급으로 나누어 위 자료를 바르게 배치한 두 계급의 도수를 각각 구하시오.`,
solution:String.raw`(1) 도수분포표에서 모든 계급의 크기는 같아야 한다. $2$시간 이상 $6$시간 미만 계급만 크기가 $4$시간이어서 다른 계급(크기 $2$시간)과 같지 않다. 이것이 문제점이다.
(2) 이 계급을 크기가 $2$시간인 두 계급 $2$시간 이상 $4$시간 미만, $4$시간 이상 $6$시간 미만으로 나눈다.
(3) 자료 $2,\ 3,\ 3,\ 4,\ 5,\ 5$를 계급에 넣는다. $2$시간 이상 $4$시간 미만에는 $2,\ 3,\ 3$이 들어가므로 도수는 $3$명이다. $4$시간 이상 $6$시간 미만에는 $4,\ 5,\ 5$가 들어가므로 도수는 $3$명이다.
(4) 확인: $3+3=6$으로 전체 자료의 수와 같다.`});
S("middle/m2/1final/21_풍덕중_1학기_기말_중2_유사.js",21,{
content:String.raw`평행한 두 직선 $l$, $m$에 대하여 직선 $l$ 위에 두 점 $A$, $D$가 있고 직선 $m$ 위에 세 점 $B$, $E$, $C$가 이 순서대로 놓여 있으며, $\overline{AE} \parallel \overline{DC}$이다. $\square ABCD$의 넓이가 $26\text{cm}^2$이고 $\triangle DEC$의 넓이가 $12\text{cm}^2$일 때, $\triangle ABC$의 넓이는?`,
choices:[String.raw`$12\text{cm}^2$`,String.raw`$13\text{cm}^2$`,String.raw`$14\text{cm}^2$`,String.raw`$15\text{cm}^2$`,String.raw`$16\text{cm}^2$`],
answer:"③",
solution:String.raw`(1) $\overline{AE} \parallel \overline{DC}$이므로 밑변 $\overline{DC}$를 공통으로 하는 $\triangle DEC$와 $\triangle DAC$는 높이가 같다. (평행한 두 직선 사이의 거리는 일정하다.)
(2) 따라서 $\triangle DAC = \triangle DEC = 12\text{cm}^2$이다.
(3) $\square ABCD$는 대각선 $\overline{AC}$로 $\triangle ABC$와 $\triangle DAC$로 나뉘므로 $\square ABCD = \triangle ABC + \triangle DAC$이다.
(4) $\triangle ABC = 26 - 12 = 14\text{cm}^2$이다.
따라서 정답은 ③이다.`});
S("middle/m2/1final/22_매산중_1학기_기말_중2_유사.js",10,{solution:String.raw`함수 $f(x)=-4x+1$에서 $f(2)$는 $x$에 $2$를 대입한 값이다.
$f(2)=-4\times 2+1$
$=-8+1$
$=-7$
따라서 정답은 ③이다.`});
S("middle/m2/1final/25_왕의중_1학기_기말_중2_유사.js",12,{solution:String.raw`일차함수 $y=ax-2$에서 $x$의 값이 $1$만큼 증가할 때 $y$의 값의 증가량이 기울기 $a$이다.
$x$의 값이 $4$만큼 증가할 때 $y$의 값이 $8$만큼 감소하므로 ($y$의 증가량) $=-8$이다.
$a=\dfrac{(y\text{의 증가량})}{(x\text{의 증가량})}=\dfrac{-8}{4}=-2$
따라서 정답은 ②이다.`});
