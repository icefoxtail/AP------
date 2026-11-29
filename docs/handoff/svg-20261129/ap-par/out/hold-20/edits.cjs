const fs=require('fs');const base='D:/AP-par/data-wt/archive/exams/similar/middle/';
function edit(file,id,upd,img){const f=base+file;let t=fs.readFileSync(f,'utf8');
 global.window={};eval(t);const q=window.questionBank.find(q=>q.id==id);
 const m0=new RegExp('\\n( +)"id": '+id+',\\n').exec(t);const ind=m0[1];
 const nx=new RegExp('\\n'+ind+'"id": '+(id+1)+',\\n').exec(t);const a=m0.index,b=nx?nx.index:t.length;
 let blk=t.slice(a,b);
 for(const [k,v] of Object.entries(upd)){
  const oldS='"'+k+'": '+JSON.stringify(q[k],null,2).split('\n').join('\n'+ind);
  const n=blk.split(oldS).length-1; if(n!==1)throw new Error(file+' '+k+' matches '+n);
  blk=blk.replace(oldS,()=>'"'+k+'": '+JSON.stringify(v,null,2).split('\n').join('\n'+ind));}
 if(img&&!q.image){blk=blk.replace(m0[0],()=>'\n'+ind+'"id": '+id+',\n'+ind+'"image": "'+img+'",\n');}
 t=t.slice(0,a)+blk+t.slice(b);
 fs.writeFileSync(f,t);global.window={};eval(t);const q2=window.questionBank.find(q=>q.id==id);console.log(file,id,'ok',q2.answer,q2.image,window.questionBank.length);}
const L=a=>a.join('\n');
edit('m2/2final/25_삼산중_2학기_기말_중2_유사.js',11,{
 content:"$\\triangle ABC$의 변 $\\overline{AC}$ 위에 점 $D$가 있다. $\\overline{AB} = 9\\rm\\,cm$, $\\overline{AD} = 3\\rm\\,cm$, $\\overline{AC} = 27\\rm\\,cm$, $\\overline{BD} = 7\\rm\\,cm$일 때, 다음 <보기> 중 옳은 것을 있는 대로 고른 것은? [4점]\n<보기>\nㄱ. $\\triangle ABD \\sim \\triangle ACB$ ($AA$ 닮음) ㄴ. $\\angle ADB = \\angle ACB$ ㄷ. $\\overline{BC} = 21\\rm\\,cm$",
 solution:L(["$\\triangle ABD$와 $\\triangle ACB$에서",
 "$\\overline{AD} : \\overline{AB} = 3 : 9 = 1 : 3$",
 "$\\overline{AB} : \\overline{AC} = 9 : 27 = 1 : 3$",
 "$\\angle A$는 공통",
 "두 쌍의 대응변의 길이의 비가 같고 그 끼인각의 크기가 같으므로 $\\triangle ABD \\sim \\triangle ACB$ ($SAS$ 닮음)이다.",
 "ㄱ. 닮음 조건은 $SAS$ 닮음이므로 $AA$ 닮음이라고 한 것은 거짓이다.",
 "ㄴ. 대응점이 $A \\leftrightarrow A$, $B \\leftrightarrow C$, $D \\leftrightarrow B$이므로 $\\angle ADB$의 대응각은 $\\angle ABC$이다. 따라서 $\\angle ADB = \\angle ACB$는 거짓이다.",
 "ㄷ. 닮음비가 $1 : 3$이므로 $\\overline{BD} : \\overline{CB} = 1 : 3$이다.",
 "$7 : \\overline{BC} = 1 : 3$에서 $\\overline{BC} = 21\\rm\\,cm$이므로 참이다.",
 "따라서 옳은 것은 ㄷ뿐이므로 정답은 ②이다."])});
edit('m2/2mid/19_동산중_2학기_중간_중2_유사.js',15,{
 content:"평행사변형 $ABCD$에서 두 대각선의 교점을 $O$라 하자. $\\overline{AC} = 10\\text{ cm}$, $\\overline{BC} = 10\\text{ cm}$, $\\overline{BD} = 14\\text{ cm}$일 때, $\\triangle AOD$의 둘레의 길이는? [3점]",
 answer:"①",
 solution:L(["평행사변형의 대변의 길이는 같으므로 $\\overline{AD} = \\overline{BC} = 10\\text{ cm}$이다.",
 "두 대각선은 서로 다른 것을 이등분하므로",
 "$\\overline{OA} = \\dfrac{1}{2}\\overline{AC} = \\dfrac{1}{2} \\times 10 = 5\\text{ (cm)}$",
 "$\\overline{OD} = \\dfrac{1}{2}\\overline{BD} = \\dfrac{1}{2} \\times 14 = 7\\text{ (cm)}$",
 "따라서 $\\triangle AOD$의 둘레의 길이는",
 "$\\overline{OA} + \\overline{OD} + \\overline{AD} = 5 + 7 + 10 = 22\\text{ (cm)}$",
 "정답은 ①이다."])});
edit('m2/2mid/19_이수중_2학기_중간_중2_유사.js',24,{
 content:"[서답형 3] $\\overline{AB} // \\overline{CD}$, $\\overline{AE} // \\overline{BC}$이고 점 $E$가 선분 $BD$ 위에 있을 때, $\\overline{AB} = 8\\text{ cm}$, $\\overline{CD} = 12\\text{ cm}$, $\\overline{AE} = 10\\text{ cm}$이다. 다음 물음에 답하시오. [5점]\n\n- (1) $\\triangle ABE$와 $\\triangle CDB$가 서로 닮은 도형임을 설명하시오.  \n- (2) $\\overline{BC}$의 길이를 구하시오.",
 answer:"(1) $\\triangle ABE \\sim \\triangle CDB$ ($\\text{AA}$ 닮음) / (2) $15\\text{ cm}$",
 solution:L(["(1) $\\triangle ABE$와 $\\triangle CDB$에서",
 "$\\overline{AB} // \\overline{CD}$이므로 엇각의 크기가 같아 $\\angle ABE = \\angle CDB$이다.",
 "$\\overline{AE} // \\overline{BC}$이므로 엇각의 크기가 같아 $\\angle AEB = \\angle CBD$이다.",
 "두 쌍의 대응각의 크기가 각각 같으므로 $\\triangle ABE \\sim \\triangle CDB$ ($\\text{AA}$ 닮음)이다.",
 "(2) 대응변의 길이의 비가 같으므로 $\\overline{AB} : \\overline{CD} = \\overline{AE} : \\overline{CB}$이다.",
 "$8 : 12 = 10 : \\overline{BC}$",
 "$2 : 3 = 10 : \\overline{BC}$",
 "$2 \\times \\overline{BC} = 30$이므로 $\\overline{BC} = 15\\text{ (cm)}$이다."])});
edit('m2/2mid/25_연향중_2학기_중간_중2_유사.js',12,{
 content:"$\\angle C = 90^\\circ$인 직각삼각형 $ABC$에서 $\\angle A$의 이등분선과 변 $BC$의 교점을 $D$라 하자. $\\overline{AB} = 20\\text{ cm}$, $\\overline{CD} = 5\\text{ cm}$일 때, $\\triangle ABD$의 넓이는?",
 choices:["$30\\text{ cm}^2$","$40\\text{ cm}^2$","$50\\text{ cm}^2$","$60\\text{ cm}^2$","$100\\text{ cm}^2$"],
 answer:"③",
 solution:L(["점 $D$에서 변 $AB$에 내린 수선의 발을 $H$라 하자.",
 "$\\triangle ACD$와 $\\triangle AHD$에서 $\\angle ACD = \\angle AHD = 90^\\circ$, $\\angle CAD = \\angle HAD$, $\\overline{AD}$는 공통이므로 $\\triangle ACD \\equiv \\triangle AHD$ ($RHA$ 합동)이다.",
 "따라서 $\\overline{DH} = \\overline{CD} = 5\\text{ cm}$이다.",
 "$\\triangle ABD$는 밑변이 $\\overline{AB} = 20\\text{ cm}$, 높이가 $\\overline{DH} = 5\\text{ cm}$이므로",
 "$\\triangle ABD = \\dfrac{1}{2} \\times 20 \\times 5 = 50\\text{ (cm}^2\\text{)}$",
 "정답은 ③이다."])});
edit('m3/1mid/21_왕운중_1학기_중간_중3_유사.js',20,{
 solution:L(["밑면의 반지름이 $\\sqrt{3}\\text{ cm}$, 높이가 $2\\sqrt{5}\\text{ cm}$인 원기둥이다.",
 "부피 $A = \\pi \\times (\\sqrt{3})^2 \\times 2\\sqrt{5} = 6\\sqrt{5}\\pi\\ (\\text{cm}^3)$",
 "겉넓이 $B = 2 \\times \\pi(\\sqrt{3})^2 + 2\\pi \\times \\sqrt{3} \\times 2\\sqrt{5} = 6\\pi + 4\\sqrt{15}\\pi\\ (\\text{cm}^2)$",
 "$\\dfrac{B}{A} = \\dfrac{6\\pi + 4\\sqrt{15}\\pi}{6\\sqrt{5}\\pi} = \\dfrac{6 + 4\\sqrt{15}}{6\\sqrt{5}}$",
 "분모를 유리화하기 위해 분자와 분모에 $\\sqrt{5}$를 곱하면",
 "$\\dfrac{(6 + 4\\sqrt{15})\\sqrt{5}}{6 \\times 5} = \\dfrac{6\\sqrt{5} + 20\\sqrt{3}}{30}$",
 "$= \\dfrac{\\sqrt{5}}{5} + \\dfrac{2\\sqrt{3}}{3} = \\dfrac{2}{3}\\sqrt{3} + \\dfrac{1}{5}\\sqrt{5}$",
 "$a = \\dfrac{2}{3}$, $b = \\dfrac{1}{5}$이므로 $a + b = \\dfrac{2}{3} + \\dfrac{1}{5} = \\dfrac{13}{15}$이다."])},
 'assets/images/21_왕운중_1학기_중간_중3_유사/q20-problem.svg');
