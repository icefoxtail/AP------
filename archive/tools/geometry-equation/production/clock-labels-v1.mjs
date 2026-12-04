// Draft label layer. Real archive composition remains disabled until final-byte
// geometry, glyph and placement observers and the rendered gate are connected.
import {typesetter} from './typography.mjs';
const at=(a,r)=>[250+r*Math.sin(a*Math.PI/180),220-r*Math.cos(a*Math.PI/180)];
export function clockLabelSpec(model){
  const labels=Array.from({length:12},(_,i)=>({id:`clock-numeral-${i+1}`,text:String(i+1),point:at((i+1)*30,117)}));
  for(const k of ['hour','minute','p']) labels.push({id:`clock-label-${k}`,text:model.names[k],point:at(model.angles[k],177)});
  labels.push({id:'clock-label-center',text:model.names.center,point:[264,235]});
  return labels;
}
export function typesetClockLabels(model,identity,fontPx){
  if(!Number.isFinite(fontPx)||fontPx<11)throw Error('CLOCK_FONT_INVALID');
  const make=typesetter(),fragments={},labels=[];
  for(const item of clockLabelSpec(model)){
    const fragment=make({id:item.id,owner:item.id,factRole:'GIVEN',fontPx,panelId:'clock',kind:'MATH',tex:item.text},identity);
    fragments[item.id]=fragment;
    const x=item.point[0]-fragment.intrinsic.width/2,y=item.point[1]-fragment.intrinsic.height/2;
    labels.push({...item,x,y,width:fragment.intrinsic.width,height:fragment.intrinsic.height,fragment});
  }
  return {labels,fragments};
}
