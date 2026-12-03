// Internal WIP static stage. This does not authorize publishing the candidate.
import {typesetClockLabels} from './clock-labels-v1.mjs';
const f=n=>String(Number(n.toFixed(5)));
const at=(deg,r)=>[250+r*Math.sin(deg*Math.PI/180),220-r*Math.cos(deg*Math.PI/180)];
const line=(role,a,b,width,dashed=false)=>`<line id="clock-${role}" data-role="${role}" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="#111" stroke-width="${width}"${dashed?' stroke-dasharray="4 4"':''}/>`;
function lineBox(a,b,box){
  let lo=0,hi=1;const dx=b[0]-a[0],dy=b[1]-a[1];
  for(const [p,q] of [[-dx,a[0]-box.x],[dx,box.x+box.w-a[0]],[-dy,a[1]-box.y],[dy,box.y+box.h-a[1]]]){
    if(p===0){if(q<0)return false;}else{const t=q/p;if(p<0)lo=Math.max(lo,t);else hi=Math.min(hi,t);if(lo>hi)return false;}
  }return true;
}
const boxesMeet=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function boxMeetsCircle(box,c,r,outline=false){
  const x=Math.max(box.x,Math.min(c[0],box.x+box.w)),y=Math.max(box.y,Math.min(c[1],box.y+box.h));
  const min=Math.hypot(x-c[0],y-c[1]);
  const max=Math.max(...[[box.x,box.y],[box.x+box.w,box.y],[box.x,box.y+box.h],[box.x+box.w,box.y+box.h]].map(p=>Math.hypot(p[0]-c[0],p[1]-c[1])));
  return outline?min<=r+1.5&&max>=r-1.5:min<=r+1.5;
}
export function clockStaticSvg(model,identity,fontPx){
  const c=[250,220],a=at(model.angles.hour,155),b=at(model.angles.minute,155),p=at(model.angles.p,155);
  let body='<rect x="0" y="0" width="500" height="440" fill="white"/><circle id="clock-face" data-role="face" cx="250" cy="220" r="155" fill="none" stroke="#111" stroke-width="2"/>';
  const lines=[],add=(role,x,y,width,dashed=false)=>{lines.push([x,y,width]);body+=line(role,x,y,width,dashed);};
  for(let i=0;i<60;i++)add(`tick-${i}`,at(6*i,i%5?147:140),at(6*i,153),i%5?1:2);
  add('chord-pa',p,a,2);add('chord-pb',p,b,2);
  for(const [name,angle,width,length] of [['hour',model.angles.hour,7,.55],['minute',model.angles.minute,4,.73]]){
    const end=at(angle,155*length);add(name+'-hand',c,end,width);add(name+'-extension',end,at(angle,155),1.5,true);
  }
  for(const [role,point] of [['center',c],['hour-point',a],['minute-point',b],['p-point',p]])body+=`<circle id="clock-${role}" data-role="${role}" cx="${f(point[0])}" cy="${f(point[1])}" r="3.5" fill="#111"/>`;
  const {labels,fragments}=typesetClockLabels(model,identity,fontPx);
  const placed=[],directions=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  for(const label of labels){
    let chosen=null;const candidates=[[0,0]];
    for(const d of [8,16,24,32])for(const [x,y] of directions){const s=d/Math.hypot(x,y);candidates.push([x*s,y*s]);}
    for(const [dx,dy] of candidates){
      const box={x:label.x+dx,y:label.y+dy,w:label.width,h:label.height},pad={x:box.x-1.5,y:box.y-1.5,w:box.w+3,h:box.h+3};
      if(pad.x<12||pad.y<12||pad.x+pad.w>488||pad.y+pad.h>428||placed.some(v=>boxesMeet(pad,v))||lines.some(([u,v,w])=>lineBox(u,v,{x:pad.x-w/2,y:pad.y-w/2,w:pad.w+w,h:pad.h+w}))||boxMeetsCircle(pad,c,155,true)||[c,a,b,p].some(pt=>boxMeetsCircle(pad,pt,3.5)))continue;
      chosen=box;placed.push(pad);break;
    }
    if(!chosen)throw Error('CLOCK_LABEL_NO_ROOM:'+label.id);
    body+=`<g id="${label.id}" data-role="${label.id}" data-label-kind="COORDINATE_LABEL" data-priority="0" data-font-px="${f(fontPx)}" data-owner="${label.id}" data-fragment-sha="${label.fragment.fragmentSha256}" transform="translate(${f(chosen.x)} ${f(chosen.y)})">${label.fragment.svg}</g>`;
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 440" width="500" height="440" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="title desc" data-publication-profile="fragment-publication-spike-v1" data-safe-margin="12" style="max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round"><title id="title">시계와 원 위의 점</title><desc id="desc">시침과 분침, 원주 위의 점과 선분을 나타낸 그림.</desc>${body}</svg>`;
  return {svg,fragments};
}
