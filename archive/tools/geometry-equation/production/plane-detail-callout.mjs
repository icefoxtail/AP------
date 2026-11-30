// Cropped copies reference the resolved main figure; only the display projection is new.
const fail=(code,id)=>{throw Error('DETAIL_CALLOUT_'+code+':'+id);};

function validIds(ids,min,max){
  return Array.isArray(ids)&&ids.length>=min&&ids.length<=max
    &&ids.every(id=>typeof id==='string')&&new Set(ids).size===ids.length;
}

function strictlyInside([x,y],[left,right,bottom,top]){
  return left<x&&x<right&&bottom<y&&y<top;
}

function clipSegment(from,to,[left,right,bottom,top]){
  let start=0,end=1;
  for(const [axis,min,max] of [[0,left,right],[1,bottom,top]]){
    const delta=to[axis]-from[axis];
    if(delta===0){
      if(from[axis]<min||from[axis]>max)return null;
      continue;
    }
    const sides=[(min-from[axis])/delta,(max-from[axis])/delta];
    start=Math.max(start,Math.min(...sides));
    end=Math.min(end,Math.max(...sides));
  }
  if(end-start<=1e-9)return null;
  const at=t=>from.map((value,axis)=>value+t*(to[axis]-value));
  return [at(start),at(end)];
}

function detailPointNameRow(plan,id){
  return (plan.planeMarks?.textLabels||[]).find(row=>row?.at===id&&row.text===id&&row.labelKind==='MATH');
}

export function detailCalloutEntry(row,{plan,points,entry,bounds,span,gap,place,hidden,unmarked}){
  const {id,focus,segments,rightAngle,window,scale}=row;
  if(!validIds(focus,2,4))fail('FOCUS_INVALID',id);
  if(!validIds(segments,2,6))fail('SEGMENTS_INVALID',id);
  if(focus.some(point=>['g1','ray1','ray2','square'].includes(point)||segments.some(segment=>point==='crop-'+segment)))fail('RESERVED_FOCUS_ID',id);
  if(!Array.isArray(window)||window.length!==4||!window.every(Number.isFinite))fail('WINDOW_INVALID',id);
  const [left,right,bottom,top]=window,w=right-left,h=top-bottom;
  if(w<=0||h<=0||Math.max(w,h)>span)fail('WINDOW_INVALID',id);
  if(!Number.isFinite(scale)||scale<2||scale>6)fail('SCALE_INVALID',id);
  const at=point=>points[point]?.approximation;
  for(const point of focus){
    if(!at(point)||unmarked.has(point)||(hidden.has(point)&&!detailPointNameRow(plan,point)))fail('FOCUS_NOT_DRAWN',id+':'+point);
    if(!strictlyInside(at(point),window))fail('FOCUS_OUTSIDE_WINDOW',id+':'+point);
  }
  const angle=(plan.rightAngles||[]).find(angle=>angle.id===rightAngle);
  if(!angle||!focus.includes(angle.refs[1]))fail('RIGHT_ANGLE_INVALID',id);
  const [first,vertex,second]=angle.refs;
  const selected=new Map();
  let clipped=false;
  for(const sid of segments){
    const segment=(plan.displaySegments||[]).find(segment=>segment.id===sid);
    if(!segment||segment.refs.some(ref=>!at(ref)))fail('SEGMENT_UNKNOWN',id+':'+sid);
    if(segment.arrow)fail('SEGMENT_ARROW_UNSUPPORTED',id+':'+sid);
    const original=segment.refs.map(at);
    const ends=clipSegment(...original,window);
    if(!ends)fail('SEGMENT_OUTSIDE_WINDOW',id+':'+sid);
    clipped||=original.some(point=>!strictlyInside(point,window));
    selected.set(sid,{segment,ends});
  }
  if(!clipped)fail('NOT_CLIPPED',id);
  const origin=at(vertex);
  const rays=[first,second].map(point=>{
    const target=at(point);
    if(!target)fail('RIGHT_ANGLE_INVALID',id);
    const dx=target[0]-origin[0],dy=target[1]-origin[1],length=Math.hypot(dx,dy);
    if(length<=1e-9)fail('RIGHT_ANGLE_INVALID',id);
    let best=null,bestReach=1e-9;
    for(const {ends} of selected.values()){
      const offsets=ends.map(([x,y])=>[x-origin[0],y-origin[1]]);
      if(offsets.some(([x,y])=>Math.abs(dx*y-dy*x)/length>1e-8))continue;
      const projections=offsets.map(([x,y])=>(dx*x+dy*y)/length);
      if(Math.min(...projections)>1e-8)continue;
      const reach=Math.max(...projections);
      if(reach>bestReach){best=ends[projections.indexOf(reach)];bestReach=reach;}
    }
    if(!best)fail('RIGHT_ANGLE_SEGMENT_MISSING',id+':'+point);
    return best;
  });
  const extent=[[0,0],[w*scale,h*scale]];
  const shift=place(extent,entry.at,gap,bounds);
  const project=([x,y])=>[shift[0]+(x-left)*scale,shift[1]+(y-bottom)*scale];
  const {prefix}=entry;
  for(const point of focus)entry.local[point]=project(at(point));
  entry.extent=extent.map(offset=>offset.map((value,axis)=>value+shift[axis]));
  entry.guides.push({id:'g1',mainPoint:vertex,mainAt:at(vertex)});
  const objects=[...selected].map(([sid,{segment,ends}])=>({
    id:prefix+'crop-'+sid,kind:'SEGMENT',from:project(ends[0]),to:project(ends[1]),
    ...(segment.dashed===true?{dash:true}:{}),
    ...(segment.emphasis?{emphasis:segment.emphasis}:{}),
  }));
  const rayIds=rays.map((ray,index)=>{
    const rayId=prefix+'ray'+(index+1);
    objects.push({id:rayId,kind:'POINT',at:project(ray),name:null,marker:'NONE'});
    return rayId;
  });
  entry.squareAngleId=prefix+'square';
  objects.push({id:entry.squareAngleId,kind:'ANGLE_MARK',refs:[rayIds[0],prefix+vertex,rayIds[1]],value:90,squareSize:22});
  entry.detailObjects=objects;
  return entry;
}
