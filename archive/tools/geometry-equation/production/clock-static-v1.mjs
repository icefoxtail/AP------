// Internal WIP static stage. This does not authorize publishing the candidate.
import {typesetClockLabels} from './clock-labels-v1.mjs';
const f=n=>String(Number(n.toFixed(5)));
const at=(deg,r)=>[250+r*Math.sin(deg*Math.PI/180),220-r*Math.cos(deg*Math.PI/180)];
const line=(role,a,b,width,dashed=false)=>`<line data-role="${role}" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="#111" stroke-width="${width}"${dashed?' stroke-dasharray="4 4"':''}/>`;
export function clockStaticSvg(model,identity,fontPx){
  const c=[250,220],a=at(model.angles.hour,155),b=at(model.angles.minute,155),p=at(model.angles.p,155);
  let body='<rect x="0" y="0" width="500" height="440" fill="white"/><circle data-role="face" cx="250" cy="220" r="155" fill="none" stroke="#111" stroke-width="2"/>';
  for(let i=0;i<60;i++)body+=line(`tick-${i}`,at(6*i,i%5?147:140),at(6*i,153),i%5?1:2);
  body+=line('chord-pa',p,a,2)+line('chord-pb',p,b,2);
  for(const [name,angle,width,length] of [['hour',model.angles.hour,7,.55],['minute',model.angles.minute,4,.73]]){
    const end=at(angle,155*length);body+=line(name+'-hand',c,end,width)+line(name+'-extension',end,at(angle,155),1.5,true);
  }
  for(const [role,point] of [['center',c],['hour-point',a],['minute-point',b],['p-point',p]])body+=`<circle data-role="${role}" cx="${f(point[0])}" cy="${f(point[1])}" r="3.5" fill="#111"/>`;
  const {labels,fragments}=typesetClockLabels(model,identity,fontPx);
  for(const label of labels){
    body+=`<g id="${label.id}" data-role="${label.id}" data-label-kind="COORDINATE_LABEL" data-owner="${label.id}" data-fragment-sha="${label.fragment.fragmentSha256}" transform="translate(${f(label.x)} ${f(label.y)})">${label.fragment.svg}</g>`;
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 440" role="img" aria-labelledby="title desc"><title id="title">시계와 원 위의 점</title><desc id="desc">시침과 분침, 원주 위의 점과 선분을 나타낸 그림.</desc>${body}</svg>`;
  return {svg,fragments};
}
