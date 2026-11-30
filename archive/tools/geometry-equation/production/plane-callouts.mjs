// Callouts (E37): a segment path, or an angle, pulled out of a plane figure and drawn again beside it, bigger, in the same picture.
// planeMarks.callouts:[{id,kind,...}] writes the pulled-out piece as extra points (the same names), segments and marks standing next to the main figure, so a short
// segment with several dimension lines, or a narrow angle with its arcs and labels, has room to be read. The main figure is unchanged.
//   kind SEGMENT: path:[ids] (2-6 displayed points) is straightened into one line, `scale` times as long (lengths only; default 1), horizontal (default) or vertical;
//                 dimensions:[...] are dimension lines between the path's own points (ids as in the main figure, offset AUTO stacks the tiers),
//                 marks:{equalLengths:[{id,count,segments:[[a,b],...]}],expressionLabels:[{id,segment:[a,b],text,...}]} mark its pieces.
//   kind ANGLE:   vertex + rays:[ids] (2-5 displayed points) is drawn again as a fan of rays of one length `radius` (model units) from the vertex, every direction unchanged
//                 (only lengths are enlarged, so every angle is the original's); angles:[{id,refs:[a,vertex,b],...}] are the angle marks of the fan (value, equal marks, labels).
//   at RIGHT (default) | LEFT | ABOVE | BELOW: the side of the main figure it stands on; gap (model units) is the clear space between them.
//   link: SEGMENT "ENDS" / ANGLE "VERTEX" joins the main figure's points to their copies with light dotted guide lines.
// The copies are real points of the picture named `<callout id>__<point id>`; its marks are the ordinary plane marks, written on the copies and checked by the same code
// (planeMarkSpec) and by the independent observer, which also reads the copies back against the main figure's own points.
import {vectorArrows} from './plane-vectors.mjs';
import {detailCalloutEntry} from './plane-detail-callout.mjs';
import {planeMarkSpec,dimensionSites,PLANE_RECIPE,isPlaneFigure,isCoordinateFigure,unmarkedPointIds} from './plane-marks.mjs';
export const CALLOUT_KINDS=['SEGMENT','ANGLE','DETAIL'];
export const CALLOUT_SIDES=['RIGHT','LEFT','ABOVE','BELOW'];
export const CALLOUT_ORIENTATIONS=['HORIZONTAL','VERTICAL'];
export const CALLOUT_LINKS={SEGMENT:['NONE','ENDS'],ANGLE:['NONE','VERTEX'],DETAIL:['VERTEX']};
export const CALLOUT_MAX=3,CALLOUT_PATH_MAX=6,CALLOUT_RAYS_MAX=5;
export const CALLOUT_RAY_MIN_DEGREES=0.5;   // two rays of one fan closer than this are one ray
export const CALLOUT_SCALE_MIN=0.5,CALLOUT_SCALE_MAX=4;
export const CALLOUT_ARC_SCALES=['PROPORTIONAL'];                // (G11) ANGLE only: the arcs of its angle marks follow the drawn ray length (the default keeps the fixed pixel size)
export const CALLOUT_DIM_FACTOR_MIN=0.6,CALLOUT_DIM_FACTOR_MAX=1.5,CALLOUT_DIM_FACTOR_DEFAULT=1.15;   // (G11) angleDimension.radiusFactor: the dimension arc's radius as a multiple of the ray length
export const CALLOUT_ANGLE_DIM_ID='angDim';
export const CALLOUT_SEP='__';
export const CALLOUT_ID=/^[A-Za-z][A-Za-z0-9]{0,7}$/;
const KEYS={SEGMENT:['id','kind','path','at','scale','gap','orientation','link','dimensions','marks','nameMode'],ANGLE:['id','kind','vertex','rays','at','radius','gap','link','angles','marks','arcScale','angleDimension'],DETAIL:['id','kind','focus','segments','rightAngle','window','scale','at','gap'],marks:['equalLengths','expressionLabels']};
const bad=code=>{throw Error(code);};
const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]];
const norm=v=>Math.hypot(v[0],v[1]);
const isObject=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
const numberOf=value=>{const n=typeof value==='string'&&value.trim()!==''?Number(value):value;return typeof n==='number'&&Number.isFinite(n)?n:null;};
const MARK_ID_KEYS=['angles','equalLengths','parallels','expressionLabels','arcs','traces','regions','dimensions','pathLabels','textLabels','angleSums','commonSides'];

/** The callout rows of a plan ([] without any). */
export const calloutRows=plan=>Array.isArray(plan?.planeMarks?.callouts)?plan.planeMarks.callouts:[];
/** The main points a callout row draws again, from the row alone: a SEGMENT's path, an ANGLE's vertex and rays. */
export function calloutRowPoints(row){
  if(!isObject(row))return [];
  const points=row.kind==='ANGLE'?[row.vertex,...(Array.isArray(row.rays)?row.rays:[])]:row.kind==='DETAIL'?row.focus:row.path;
  return Array.isArray(points)?points.filter(id=>typeof id==='string'):[];
}
/** The copies a plan's callouts draw, from the plan alone: [{id:'<callout id>__<point id>',point:'<point id>'}]. */
export const calloutCopies=plan=>calloutRows(plan).flatMap(row=>isObject(row)&&typeof row.id==='string'?calloutRowPoints(row).map(point=>({id:row.id+CALLOUT_SEP+point,point})):[]);
/** The point ids a plan's callouts draw (their copies), from the plan alone: `<callout id>__<point id>`. */
export const calloutPointIds=plan=>calloutCopies(plan).map(copy=>copy.id);
/** The scoped id of a callout's own point, segment or mark. */
export const calloutScopedId=(calloutId,id)=>calloutId+CALLOUT_SEP+id;

/** Where the whole offsets set goes so that its box stands on side `at` of the main figure's box with `gap` between them: the translation of the offsets' origin. */
function place(offsets,at,gap,bounds){
  const xs=offsets.map(o=>o[0]),ys=offsets.map(o=>o[1]);
  const minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys),w=maxx-minx,h=maxy-miny;
  const cx=(bounds.xMin+bounds.xMax)/2,cy=(bounds.yMin+bounds.yMax)/2;
  const bx0=at==='RIGHT'?bounds.xMax+gap:at==='LEFT'?bounds.xMin-gap-w:cx-w/2;
  const by0=at==='ABOVE'?bounds.yMax+gap:at==='BELOW'?bounds.yMin-gap-h:cy-h/2;
  return [bx0-minx,by0-miny];
}

/**
 * The checked callouts of a plan, with every copy placed: [{id,kind,row,prefix,order,local,pieces,guides,scale,subPlan,subPoints,segmentIds}].
 * `points` are the displayed points of the main figure (id -> {approximation}); `bounds` {xMin,xMax,yMin,yMax} is the main figure's box (displayed points and extras, before any callout);
 * `hidden` the ids the plan draws without a name; `model` the construction model (a coordinate figure is told by its coordinateMode). Throws an UPPER_SNAKE code.
 */
export function calloutEntries(plan,points,bounds,hidden=new Set(),model=undefined){
  const rows=plan?.planeMarks?.callouts;
  if(rows===undefined)return [];
  if(!Array.isArray(rows)||!rows.length||rows.length>CALLOUT_MAX)bad('CALLOUTS_INVALID');
  // (G11) a coordinate figure with axes (SOURCE_COORDINATE_AXES_v1, SOURCE_COORDINATES) takes callouts too: `bounds` is then its main frame (axis extent plus the room the names need)
  if(!isPlaneFigure(plan)&&!isCoordinateFigure(plan,model))bad('CALLOUT_REQUIRES_PLANE_FIGURE');
  const taken=new Set([...(plan.displaySegments||[]).map(s=>s.id),...(plan.rightAngles||[]).map(s=>s.id),...plan.mathPlan.nodes.map(n=>n.id)]);
  for(const key of MARK_ID_KEYS)for(const row of Array.isArray(plan.planeMarks[key])?plan.planeMarks[key]:[])if(row&&typeof row.id==='string')taken.add(row.id);
  const seen=new Set();
  if(rows.filter(row=>row?.kind==='DETAIL').length>1)bad('DETAIL_CALLOUT_COUNT_INVALID');
  return rows.map((row,rowIndex)=>{
    // the code names the JSON path of the bad row so the plan author does not have to guess which callout it is
    if(!isObject(row)||typeof row.id!=='string'||!CALLOUT_ID.test(row.id))bad('CALLOUT_ID_INVALID:planeMarks.callouts['+rowIndex+'].id');
    const cid=row.id,prefix=cid+CALLOUT_SEP;
    if(seen.has(cid)||[...taken].some(id=>id===cid||id.startsWith(prefix)))bad('CALLOUT_ID_DUPLICATE:'+cid);
    seen.add(cid);
    if(!CALLOUT_KINDS.includes(row.kind))bad('CALLOUT_KIND_INVALID:'+cid);
    if(row.kind==='SEGMENT'&&row.arcScale!==undefined)bad('CALLOUT_ARC_SCALE_INVALID:'+cid);
    if(row.kind==='SEGMENT'&&row.angleDimension!==undefined)bad('CALLOUT_ANGLE_DIMENSION_INVALID:'+cid);
    if(row.arcScale!==undefined&&!CALLOUT_ARC_SCALES.includes(row.arcScale))bad('CALLOUT_ARC_SCALE_INVALID:'+cid);
    for(const key of Object.keys(row))if(!KEYS[row.kind].includes(key))bad('CALLOUT_FIELD_INVALID:'+cid+'.'+key);
    const at=row.at??'RIGHT';
    if(!CALLOUT_SIDES.includes(at))bad('CALLOUT_AT_INVALID:'+cid);
    const link=row.link??(row.kind==='DETAIL'?'VERTEX':'NONE');
    if(!CALLOUT_LINKS[row.kind].includes(link))bad('CALLOUT_LINK_INVALID:'+cid);
    if(row.nameMode!==undefined&&!['HIDDEN','SOURCE'].includes(row.nameMode))bad('CALLOUT_NAME_MODE_INVALID:'+cid);
    if(['HIDDEN','SOURCE'].includes(row.nameMode)&&link!=='ENDS')bad('CALLOUT_UNNAMED_NEEDS_LINK:'+cid);
    const unmarked=new Set(unmarkedPointIds(plan));
    const main=id=>{
      if(typeof id!=='string'||!points[id])bad('MARK_TARGET_UNKNOWN:'+id);
      if(row.nameMode==='HIDDEN'||(row.nameMode==='SOURCE'&&hidden.has(id))){
        if(!hidden.has(id))bad('CALLOUT_UNNAMED_POINT_HAS_NAME:'+cid+':'+id);
        if(unmarked.has(id))bad('CALLOUT_SOURCE_POINT_UNDRAWN:'+cid+':'+id);
      }else if(hidden.has(id))bad('CALLOUT_POINT_HIDDEN:'+cid+':'+id);
      return points[id].approximation;
    };
    const span=Math.max(bounds.xMax-bounds.xMin,bounds.yMax-bounds.yMin,1e-9);
    const gap=row.gap===undefined?0.3*span:numberOf(row.gap);
    if(gap===null||!(gap>0)||gap>10*span)bad('CALLOUT_GAP_INVALID:'+cid);
    const entry={id:cid,kind:row.kind,row,prefix,at,link,local:{},order:[],pieces:[],guides:[],...(row.nameMode==='SOURCE'?{hiddenNames:new Set(hidden)}:{})};
    // ---- the geometry of the copies
    if(row.kind==='DETAIL'){
      if(!isPlaneFigure(plan))bad('DETAIL_CALLOUT_REQUIRES_PLANE_FIGURE');
      return detailCalloutEntry(row,{plan,points,entry,bounds,span,gap,place,hidden,unmarked});
    }
    if(row.kind==='SEGMENT'){
      const path=row.path;
      if(!Array.isArray(path)||path.length<2||path.length>CALLOUT_PATH_MAX||path.some(id=>typeof id!=='string')||new Set(path).size!==path.length)bad('CALLOUT_PATH_INVALID:'+cid);
      // (G3) the pulled-out copy of a piece never carries an arrow head: a piece that is a drawn vector arrow is refused rather than copied without its head
      for(let i=1;i<path.length;i++)if(vectorArrows(plan.planeMarks).some(arrow=>(arrow.from===path[i-1]&&arrow.to===path[i])||(arrow.from===path[i]&&arrow.to===path[i-1])))bad('CALLOUT_VECTOR_UNSUPPORTED:'+cid);
      const coords=path.map(main),lengths=coords.slice(1).map((p,i)=>norm(sub(p,coords[i])));
      if(lengths.some(length=>!(length>1e-9)))bad('CALLOUT_PATH_DEGENERATE:'+cid);
      const scale=row.scale===undefined?1:numberOf(row.scale);
      if(scale===null||scale<CALLOUT_SCALE_MIN||scale>CALLOUT_SCALE_MAX)bad('CALLOUT_SCALE_INVALID:'+cid);
      const orientation=row.orientation??'HORIZONTAL';
      if(!CALLOUT_ORIENTATIONS.includes(orientation))bad('CALLOUT_ORIENTATION_INVALID:'+cid);
      // the pulled-out line runs the way the path runs on the page: left to right when the path's end is to the right of its start (horizontal), downwards when it goes down (vertical)
      const chord=sub(coords[coords.length-1],coords[0]);
      const direction=orientation==='HORIZONTAL'?[chord[0]>=0?1:-1,0]:[0,chord[1]<=0?-1:1];
      const offsets=[[0,0]];let run=0;
      for(const length of lengths){run+=length*scale;offsets.push([direction[0]*run,direction[1]*run]);}
      const shift=place(offsets,at,gap,bounds);
      path.forEach((id,i)=>{entry.local[id]=[offsets[i][0]+shift[0],offsets[i][1]+shift[1]];});
      entry.order=[...path];entry.scale=scale;entry.mainLengths=lengths;
      entry.pieces=path.slice(1).map((id,i)=>({id:'s'+(i+1),from:path[i],to:id,mainLength:lengths[i]}));
      if(link==='ENDS')entry.guides=[path[0],path[path.length-1]].map((id,i)=>({id:'g'+(i+1),mainPoint:id,mainAt:coords[i?path.length-1:0]}));
    }
    if(row.kind==='ANGLE'){
      const {vertex,rays}=row;
      if(typeof vertex!=='string'||!Array.isArray(rays)||rays.length<2||rays.length>CALLOUT_RAYS_MAX||rays.some(id=>typeof id!=='string')||new Set(rays).size!==rays.length||rays.includes(vertex))bad('CALLOUT_RAYS_INVALID:'+cid);
      const v=main(vertex),vectors=rays.map(id=>sub(main(id),v)),lengths=vectors.map(norm);
      if(lengths.some(length=>!(length>1e-9)))bad('CALLOUT_RAY_DEGENERATE:'+cid);
      const units=vectors.map((vec,i)=>[vec[0]/lengths[i],vec[1]/lengths[i]]);
      for(let i=0;i<units.length;i++)for(let j=i+1;j<units.length;j++)if(Math.acos(Math.max(-1,Math.min(1,units[i][0]*units[j][0]+units[i][1]*units[j][1])))*180/Math.PI<CALLOUT_RAY_MIN_DEGREES)bad('CALLOUT_RAYS_COINCIDE:'+cid);
      // every ray of the fan is as long as `radius` (default 0.7 of the longest main ray): only lengths are enlarged, every direction is the main figure's own
      const radius=row.radius===undefined?0.7*Math.max(...lengths):numberOf(row.radius);
      if(radius===null||!(radius>0)||radius>20*span)bad('CALLOUT_RADIUS_INVALID:'+cid);
      const offsets=[[0,0],...units.map(u=>[u[0]*radius,u[1]*radius])];
      // (G11) a dimension arc stands beyond the rays and its label beyond that: the box that is placed holds them too (the copies themselves stay where the rays are)
      const placed=[...offsets];
      if(isObject(row.angleDimension)){
        const factor=numberOf(row.angleDimension.radiusFactor??CALLOUT_DIM_FACTOR_DEFAULT)??CALLOUT_DIM_FACTOR_DEFAULT,refs=Array.isArray(row.angleDimension.refs)&&row.angleDimension.refs.length===2?row.angleDimension.refs:rays.slice(0,2);
        const ua=units[rays.indexOf(refs[0])],ub=units[rays.indexOf(refs[1])];
        if(ua&&ub){
          const ta=Math.atan2(ua[1],ua[0]),tb=Math.atan2(ub[1],ub[0]),sweep=((tb-ta+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,r=radius*Math.min(Math.max(factor,CALLOUT_DIM_FACTOR_MIN),CALLOUT_DIM_FACTOR_MAX);
          for(let i=0;i<=8;i++)placed.push([r*Math.cos(ta+sweep*i/8),r*Math.sin(ta+sweep*i/8)]);
          placed.push([1.3*r*Math.cos(ta+sweep/2),1.3*r*Math.sin(ta+sweep/2)]);
        }
      }
      const shift=place(placed,at,gap,bounds);
      entry.local[vertex]=[shift[0],shift[1]];
      rays.forEach((id,i)=>{entry.local[id]=[offsets[i+1][0]+shift[0],offsets[i+1][1]+shift[1]];});
      entry.order=[vertex,...rays];entry.radius=radius;entry.vertex=vertex;entry.rays=[...rays];
      entry.pieces=rays.map((id,i)=>({id:'r'+(i+1),from:vertex,to:id}));
      if(link==='VERTEX')entry.guides=[{id:'g1',mainPoint:vertex,mainAt:v}];
    }
    // ---- the marks, written with the main figure's ids and moved onto the copies
    entry.segmentIds=new Set(entry.pieces.map(piece=>prefix+piece.id));
    const pieceOf=(pair,where,id)=>{
      if(!Array.isArray(pair)||pair.length!==2||pair.some(v=>typeof v!=='string'))bad('CALLOUT_SEGMENT_UNKNOWN:'+cid+'.'+where+':'+id);
      const piece=entry.pieces.find(p=>(p.from===pair[0]&&p.to===pair[1])||(p.from===pair[1]&&p.to===pair[0]));
      if(!piece)bad('CALLOUT_SEGMENT_UNKNOWN:'+cid+'.'+where+':'+id);
      return prefix+piece.id;
    };
    const inside=(id,where,rowId)=>{if(typeof id!=='string'||!(id in entry.local))bad('CALLOUT_TARGET_UNKNOWN:'+cid+'.'+where+':'+rowId);return prefix+id;};
    const marks={};
    const list=(value,where)=>{if(value===undefined)return [];if(!Array.isArray(value))bad('CALLOUT_FIELD_INVALID:'+cid+'.'+where);return value;};
    const object=(value,where)=>{if(!isObject(value))bad('CALLOUT_FIELD_INVALID:'+cid+'.'+where);return value;};
    const dimensions=list(row.dimensions,'dimensions').map(d=>{
      object(d,'dimensions');
      const from=inside(d.from,'dimensions',d.id),to=inside(d.to,'dimensions',d.id);
      if(d.from===d.to)bad('CALLOUT_TARGET_UNKNOWN:'+cid+'.dimensions:'+d.id);
      // a length curve's AUTO side is chosen on the main figure; a callout copy names its side itself
      if(d.side==='AUTO'||(d.side===undefined&&d.style==='CURVE'))bad('CALLOUT_DIMENSION_SIDE_AUTO_UNSUPPORTED:'+cid+'.'+d.id);
      const out={...d,id:prefix+d.id,from,to};
      if(d.value!==undefined){
        // a declared value is the length on the page (the main figure's path between the two points); the copy is `scale` times as long
        const i=entry.order.indexOf(d.from),j=entry.order.indexOf(d.to),declared=numberOf(d.value);
        const main=entry.mainLengths.slice(Math.min(i,j),Math.max(i,j)).reduce((s,v)=>s+v,0);
        if(declared===null||declared<=0)bad('MARK_FIELD_INVALID:dimensions.value:'+d.id);
        if(Math.abs(declared-main)>1e-6*Math.max(1,declared))bad('CALLOUT_DIMENSION_FACT_MISMATCH:'+cid+'.'+d.id+':declared='+declared+':main='+Number(main.toFixed(6)));
        out.value=declared*entry.scale;
      }
      return out;
    });
    if(dimensions.length)marks.dimensions=dimensions;
    // angle marks of a fan: an angle between two of its rays at its vertex, written with the main figure's ids (the same value, equal marks, labels)
    const angleRows=list(row.angles,'angles').map(a=>{
      object(a,'angles');
      if(!Array.isArray(a.refs)||a.refs.length!==3||a.refs[1]!==entry.vertex||a.refs[0]===a.refs[2])bad('CALLOUT_ANGLE_REFS_INVALID:'+cid+'.'+a.id);
      const refs=a.refs.map(id=>inside(id,'angles',a.id));
      const out={...a,id:prefix+a.id,refs,...(row.arcScale!==undefined?{arcScale:row.arcScale}:{})};
      if(a.over!==undefined)out.over=Array.isArray(a.over)?a.over.map(id=>typeof id==='string'?prefix+id:id):a.over;
      return out;
    });
    // (G11) angleDimension {text,radiusFactor?,refs?}: the angle between two rays written as a dimension arc (arrowheads at both ends) with its value or name beyond it
    if(row.angleDimension!==undefined){
      const d=row.angleDimension,badDim=()=>bad('CALLOUT_ANGLE_DIMENSION_INVALID:'+cid);
      if(!isObject(d)||Object.keys(d).some(key=>!['text','radiusFactor','refs','factRole'].includes(key))||typeof d.text!=='string'||!d.text.trim()||d.text.length>24||/[\r\n$]/.test(d.text))badDim();
      const factor=d.radiusFactor===undefined?CALLOUT_DIM_FACTOR_DEFAULT:numberOf(d.radiusFactor);
      if(factor===null||factor<CALLOUT_DIM_FACTOR_MIN||factor>CALLOUT_DIM_FACTOR_MAX)badDim();
      const pair=d.refs===undefined?(row.rays.length===2?row.rays:null):d.refs;
      if(!Array.isArray(pair)||pair.length!==2||pair[0]===pair[1]||pair.some(id=>!row.rays.includes(id)))badDim();
      if(angleRows.some(r=>r.id===prefix+CALLOUT_ANGLE_DIM_ID))badDim();
      const degrees=/^\s*(\d+(?:\.\d+)?)\s*°\s*$/u.exec(d.text);
      entry.angleDim={refs:pair,factor};
      angleRows.push({id:prefix+CALLOUT_ANGLE_DIM_ID,refs:[prefix+pair[0],prefix+entry.vertex,prefix+pair[1]],style:'ARC',arcs:1,angleDimension:{radiusFactor:factor},
        ...(degrees?{value:Number(degrees[1]),label:degrees[1],labelKind:'DEGREE'}:{label:d.text.trim(),labelKind:'MATH'}),...(d.factRole!==undefined?{factRole:d.factRole}:{})});
    }
    if(angleRows.length)marks.angles=angleRows;
    const extra=row.marks===undefined?{}:object(row.marks,'marks');
    for(const key of Object.keys(extra))if(!KEYS.marks.includes(key))bad('CALLOUT_FIELD_INVALID:'+cid+'.marks.'+key);
    const equal=list(extra.equalLengths,'marks.equalLengths').map(e=>{
      object(e,'marks.equalLengths');
      return {...e,id:prefix+e.id,segments:list(e.segments,'marks.equalLengths.segments').map(pair=>pieceOf(pair,'marks.equalLengths',e.id))};
    });
    if(equal.length)marks.equalLengths=equal;
    const labels=list(extra.expressionLabels,'marks.expressionLabels').map(x=>{
      object(x,'marks.expressionLabels');
      const {segment,...rest}=x;
      return {...rest,id:prefix+x.id,ownerSegment:pieceOf(segment,'marks.expressionLabels',x.id)};
    });
    if(labels.length)marks.expressionLabels=labels;
    // ---- the scoped plan the ordinary mark code checks: its points are the copies, its segments the pieces
    entry.subPoints=Object.fromEntries(Object.entries(entry.local).map(([id,at2])=>[prefix+id,{approximation:at2}]));
    entry.subPlan={mathPlan:{realization:{recipeId:PLANE_RECIPE},nodes:Object.keys(entry.local).map(id=>({id:prefix+id}))},
      displaySegments:entry.pieces.map(piece=>({id:prefix+piece.id,refs:[prefix+piece.from,prefix+piece.to]})),planeMarks:marks};
    return entry;
  });
}

/** The model points the copies stand at, for the plane frame. */
export const calloutExtentPoints=entries=>entries.flatMap(entry=>{
  if(entry.extent)return entry.extent;
  const out=Object.values(entry.local).map(at=>[at[0],at[1]]);
  if(entry.angleDim){
    // (G11) the dimension arc stands at `factor` times the rays, its label a little beyond: sample the arc and one point past its middle
    const [v,a,b]=[entry.vertex,...entry.angleDim.refs].map(id=>entry.local[id]),ta=Math.atan2(a[1]-v[1],a[0]-v[0]),tb=Math.atan2(b[1]-v[1],b[0]-v[0]),sweep=((tb-ta+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,r=entry.radius*entry.angleDim.factor;
    for(let i=0;i<=8;i++)out.push([v[0]+r*Math.cos(ta+sweep*i/8),v[1]+r*Math.sin(ta+sweep*i/8)]);
    out.push([v[0]+1.3*r*Math.cos(ta+sweep/2),v[1]+1.3*r*Math.sin(ta+sweep/2)]);
  }
  return out;
});

/** The dimension sites of every callout's own dimension lines (the frame leaves room for them like for the main figure's). */
export const calloutDimensionSites=entries=>entries.flatMap(entry=>entry.subPlan?dimensionSites(entry.subPlan,entry.subPoints):[]);

/**
 * The spec objects of the callouts: the copies (a point with the main point's display name, so the picture shows the same name), the pieces, the guide lines, and the marks
 * the ordinary plane-mark code builds on the copies. Returns {objects,factRolesByLabel}.
 */
export function calloutSpec(plan,model,entries,pointNames){
  const objects=[],factRolesByLabel={};
  for(const entry of entries){
    const {prefix}=entry;
    for(const [id,at] of Object.entries(entry.local)){
      const hideName=entry.row.nameMode==='HIDDEN'||entry.hiddenNames?.has(id);
      objects.push({id:prefix+id,kind:'POINT',at:[at[0],at[1]],name:hideName?null:pointNames.tex(id)});
      const node=plan.mathPlan.nodes.find(n=>n.id===id);
      if(!hideName)factRolesByLabel[prefix+id+'-name']=node?.factRole??'GIVEN';
    }
    for(const piece of entry.pieces)objects.push({id:prefix+piece.id,kind:'SEGMENT',from:[...entry.local[piece.from]],to:[...entry.local[piece.to]]});
    for(const guide of entry.guides)objects.push({id:prefix+guide.id,kind:'SEGMENT',from:[...guide.mainAt],to:[...entry.local[guide.mainPoint]],guide:true});
    if(entry.detailObjects){objects.push(...entry.detailObjects);continue;}
    const built=planeMarkSpec(entry.subPlan,model,entry.subPoints,entry.segmentIds);
    objects.push(...built.objects);Object.assign(factRolesByLabel,built.factRolesByLabel);
  }
  return {objects,factRolesByLabel};
}
