const fs=require('fs');
const f='D:/AP-par/data-wt/archive/exams/original/middle/m2/2mid/19_동산중_2학기_중간_중2_수학.js';
let s=fs.readFileSync(f,'utf8');
const M=(x)=>'$@mathrm{'+x+'}$';
const A=(x)=>'$@overline{@mathrm{'+x+'}}$';
const D={
13:['①',"<p>조건: $@overline{@mathrm{AB}}=@overline{@mathrm{AC}}$인 이등변삼각형 $@mathrm{ABC}$, $@angle@mathrm{C}=80^@circ$, $@overline{@mathrm{BD}}$는 $@angle@mathrm{B}$의 이등분선<br/>구할 대상: $@angle@mathrm{ADB}$</p><p>1) $@overline{@mathrm{AB}}=@overline{@mathrm{AC}}$이므로 밑각이 같아 $@angle@mathrm{B}=@angle@mathrm{C}=80^@circ$이다.<br/>2) 삼각형 $@mathrm{ABC}$의 내각의 합이 $180^@circ$이므로 $@angle@mathrm{A}=180^@circ-80^@circ-80^@circ=20^@circ$이다.<br/>3) $@overline{@mathrm{BD}}$가 $@angle@mathrm{B}$를 이등분하므로 $@angle@mathrm{ABD}=80^@circ@div2=40^@circ$이다.<br/>4) 삼각형 $@mathrm{ABD}$에서 $@angle@mathrm{ADB}=180^@circ-20^@circ-40^@circ=120^@circ$이다.</p><p>따라서 정답은 ①이다.</p>"],
18:['②',"<p>조건: 마름모 $@mathrm{ABCD}$, $@overline{@mathrm{AC}}$ 위의 점 $@mathrm{E}$에 대해 $@overline{@mathrm{AE}}=@overline{@mathrm{BE}}$, $@angle@mathrm{EAD}=50^@circ$<br/>구할 대상: $@angle@mathrm{EBC}$</p><p>1) $@mathrm{E}$가 $@overline{@mathrm{AC}}$ 위에 있으므로 $@angle@mathrm{CAD}=@angle@mathrm{EAD}=50^@circ$이다.<br/>2) 마름모의 대각선은 꼭짓점의 각을 이등분하므로 $@angle@mathrm{BAC}=@angle@mathrm{CAD}=50^@circ$이고 $@angle@mathrm{BAD}=100^@circ$이다.<br/>3) 마름모의 이웃한 두 각의 합은 $180^@circ$이므로 $@angle@mathrm{ABC}=180^@circ-100^@circ=80^@circ$이다.<br/>4) $@overline{@mathrm{AE}}=@overline{@mathrm{BE}}$이므로 삼각형 $@mathrm{ABE}$는 이등변삼각형이고 $@angle@mathrm{ABE}=@angle@mathrm{BAE}=50^@circ$이다.<br/>5) $@angle@mathrm{EBC}=@angle@mathrm{ABC}-@angle@mathrm{ABE}=80^@circ-50^@circ=30^@circ$이다.</p><p>검산: 삼각형 $@mathrm{ABE}$에서 $@angle@mathrm{AEB}=180^@circ-50^@circ-50^@circ=80^@circ$이므로 $@angle@mathrm{BEC}=100^@circ$이다. $@angle@mathrm{ECB}=@angle@mathrm{BAC}=50^@circ$이므로 삼각형 $@mathrm{EBC}$에서 $100^@circ+50^@circ+30^@circ=180^@circ$이다.</p><p>따라서 정답은 ②이다.</p>"],
21:['①, ⑤',"<p>조건: 사각형의 성질에 관한 다섯 설명<br/>구할 대상: 옳지 않은 것 2개</p><p>① 마름모의 두 대각선은 항상 서로 다른 것을 이등분한다. 이 성질만으로는 정사각형이 되지 않는다(대각선의 길이가 같아야 정사각형이다). 옳지 않다.<br/>② 등변사다리꼴은 밑각이 같으므로 한 내각이 $90^@circ$이면 네 내각이 모두 $90^@circ$가 되어 직사각형이다. 옳다.<br/>③ 직사각형은 평행사변형이므로 대각선이 서로 이등분한다. 여기에 대각선이 수직이면 마름모 조건도 만족하여 정사각형이다. 옳다.<br/>④ 평행사변형에서 두 대각선의 길이가 같으면 직사각형이다. 옳다.<br/>⑤ 등변사다리꼴에서 이웃한 두 변의 길이가 같아도 네 변이 모두 같아지지는 않는다(예: 윗변과 아랫변의 길이가 다른 경우). 마름모가 아닐 수 있으므로 옳지 않다.</p><p>따라서 옳지 않은 것은 ①, ⑤이다.</p>"],
23:['17.5°',"<p>조건: $@overline{@mathrm{AB}}=@overline{@mathrm{AC}}$, $@angle@mathrm{BAC}=40^@circ$, $@mathrm{E}$는 삼각형 $@mathrm{ABC}$의 내심, $@mathrm{F}$는 삼각형 $@mathrm{EBC}$의 내심<br/>구할 대상: $@angle@mathrm{EBF}$</p><p>1) $@angle@mathrm{B}=@angle@mathrm{C}=(180^@circ-40^@circ)@div2=70^@circ$이다.<br/>2) 내심 $@mathrm{E}$는 각의 이등분선의 교점이므로 $@angle@mathrm{EBC}=70^@circ@div2=35^@circ$이다.<br/>3) $@mathrm{F}$는 삼각형 $@mathrm{EBC}$의 내심이므로 $@overline{@mathrm{BF}}$는 $@angle@mathrm{EBC}$를 이등분한다.<br/>4) 따라서 $@angle@mathrm{EBF}=35^@circ@div2=17.5^@circ$이다.</p><p>정답은 $17.5^@circ$이다.</p>"],
};
for(const [id,[a,sol0]] of Object.entries(D)){
  const sol=sol0.replace(/@/g,'\\');
  const i=s.indexOf('    "id": '+id+',\n');
  if(i<0) throw id;
  const key='    "answer": "",\n    "solution": "",';
  const j=s.indexOf(key,i);
  const nxt=s.indexOf('    "id": ',i+5);
  if(j<0||(nxt>0&&j>nxt)) throw 'blk'+id;
  s=s.slice(0,j)+'    "answer": '+JSON.stringify(a)+',\n    "solution": '+JSON.stringify(sol)+','+s.slice(j+key.length);
}
fs.writeFileSync(f,s);
