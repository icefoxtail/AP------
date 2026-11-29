import {fileURLToPath} from 'node:url';
import {objectSha,bytesSha} from '../../pipeline-core/canonical.mjs';
import {pythonWorker} from './worker.mjs';
import {typesetter} from './typography.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from '../verify-rendered-layout.mjs';
import {Stop,isDomainCode,esc,overlaps} from './quadratic-inequality-chain-v1.mjs';
import {noteCandidate} from './score-candidate.mjs';

// A standalone axis-aligned ellipse figure (ellipse-figure-v1): the author states the standard-form
// ellipse and the fact-level points/lines of the stored solution only.  `ellipse_figure.py` derives
// every focus, vertex, mirror point and tangency exactly; this module draws one coordinate plane and
// the figure; `ellipse_figure_observer.py` re-derives the same facts with its own code and reads the
// FINAL SVG back (never the numbers computed here).  A rotated ellipse has no field to be written in,
// and a circle (a == b) or a hyperbola is refused with an explicit code.
export const FIGURE_CAPABILITY='ellipse-figure-v1';
export const MODEL_VERSION='ELLIPSE_FIGURE_MODEL_v1',SPEC_VERSION='ELLIPSE_FIGURE_SPEC_v1',SVG_VERSION='ellipse-figure-svg-v1';
const OBSERVER_SCRIPT=fileURLToPath(new URL('ellipse_figure_observer.py',import.meta.url));
const PUBLICATION_VIEWPORT=Object.freeze({width:1440,height:1000});
const PAD_UNITS=0.75,MARGIN_PX=34,COORD_MARGIN_X=140,COORD_MARGIN_Y=56,MAX_SCALE=40,MAX_NAME_LEADER_SCALE=100,MIN_SCALE=8,MAX_PLOT_W=460,MAX_PLOT_H=360;
const FILL={LIGHT:'#eeeeee',MEDIUM:'#d8d8d8',NONE:'none'};
const AXIS_INK='#444';
const STYLE={
  axis:'fill="none" stroke="#444" stroke-width="1.1"',
  axisHead:'fill="#444" stroke="none"',
  curve:'fill="none" stroke="#111" stroke-width="1.7"',
  segment:'fill="none" stroke="#111" stroke-width="1.3"',
  segmentDashed:'fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="7 5"',
  line:'fill="none" stroke="#111" stroke-width="1.3"',
  point:'fill="#111" stroke="none"',
  rightAngle:'fill="none" stroke="#111" stroke-width="1.1"'
};
const bad=code=>{throw Error(code);};
const isPlain=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
const onlyKeys=(value,keys,code)=>{if(!isPlain(value)||Object.keys(value).some(key=>!keys.includes(key)))bad(code);};
const r6=value=>{const v=Math.round(value*1e6)/1e6;return v===0?0:v;};
const px2=value=>String(Math.round(value*100)/100);
const POINT_ID=/^[A-Z][0-9']?$/;
const ELLIPSE_ID=/^[A-Za-z][A-Za-z0-9_]{0,7}$/;

const TOP_KEYS=['capability','ellipse','ellipses','points','segments','polygons','lines','caption','sourceConditions','newVisualInformation','sourceQuote','accessibilityDescription','coordinateLeader'];
const ELLIPSE_KEYS=['center','semiAxisSquared','majorAxis'];
const PAIR_ELLIPSE_KEYS=[...ELLIPSE_KEYS,'id'];
const POINT_KEYS=['id','kind','side','end','x','y','branch','of','label','ellipseId','coordinates'];
const SEGMENT_KEYS=['id','from','to','label','dashed'];
const POLYGON_KEYS=['id','points','fill'];
const LINE_KEYS=['id','slope','intercept','label','tangent','ellipseId'];

function validateEllipse(ellipse,keys){
  onlyKeys(ellipse,keys,'ELLIPSE_PLAN_INVALID');
  if(!Array.isArray(ellipse.center)||ellipse.center.length!==2)bad('ELLIPSE_CENTER_INVALID');
  onlyKeys(ellipse.semiAxisSquared,['major','minor'],'ELLIPSE_AXES_INVALID');
  if(!['X','Y'].includes(ellipse.majorAxis))bad('ELLIPSE_MAJOR_AXIS_UNSUPPORTED');
}

function validatePair(plan){
  if('ellipse' in plan)bad('ELLIPSE_PLAN_INVALID');
  if(!Array.isArray(plan.ellipses)||plan.ellipses.length!==2)bad('ELLIPSE_PAIR_COUNT_INVALID');
  const ids=new Set();
  for(const ellipse of plan.ellipses){
    if(!ellipse||typeof ellipse!=='object'||Array.isArray(ellipse))bad('ELLIPSE_PLAN_INVALID');
    if(typeof ellipse.id!=='string'||!ELLIPSE_ID.test(ellipse.id))bad('ELLIPSE_ELLIPSE_ID_INVALID');
    if(ids.has(ellipse.id))bad('ELLIPSE_ELLIPSE_ID_DUPLICATE');
    ids.add(ellipse.id);
    validateEllipse(ellipse,PAIR_ELLIPSE_KEYS);
  }
  return ids;
}

function validateAccessibleName(plan){
  if(!Object.hasOwn(plan,'accessibilityDescription'))return;
  const validText=text=>typeof text==='string'&&text.trim()&&text.length<=500&&!/[\r\n]/.test(text);
  if(!validText(plan.accessibilityDescription))bad('INVALID_ACCESSIBILITY_DESCRIPTION');
  if(!plan.arch&&!validText(plan.caption))bad('PLAN_CAPTION_REQUIRED');
}

// --- conic (parabola, hyperbola, circle, ellipse; one `conic` or a `conics` list of up to four) plans: a root `conic` field; the plan shape is checked here, every value in conic_figure.py -------------------------------
const CONIC_TOP_KEYS=['capability','conic','conics','points','segments','polygons','lines','caption','sourceConditions','newVisualInformation','sourceQuote','arch','accessibilityDescription','pointNameLeader'];
const CONIC_POINT_KEYS={ORIGIN:['id','kind','label','coordinates'],FOCUS:['id','kind','label','coordinates','side','curve'],VERTEX:['id','kind','label','coordinates','side','curve'],
  CENTER:['id','kind','label','coordinates','curve'],POINT:['id','kind','x','y','label','coordinates'],
  ON_CONIC:['id','kind','x','y','branch','sign','label','coordinates','curve'],LINE_CONIC:['id','kind','line','which','label','coordinates','curve'],LINE_LINE:['id','kind','lines','label','coordinates'],
  FOOT:['id','kind','from','onto','rightAngle','label','coordinates'],CONIC_CONIC:['id','kind','curves','which','label','coordinates'],TANGENT_FROM:['id','kind','from','which','label','coordinates','curve']};
const CONIC_KEYS_BY_KIND={PARABOLA:['kind','vertex','p','axis'],HYPERBOLA:['kind','center','aSquared','bSquared','transverse'],
  CIRCLE:['kind','center','rSquared'],ELLIPSE:['kind','center','aSquared','bSquared','major']};
const CONIC_LINE_KEYS=['id','role','label','dashed','hidden','x','y','slope','intercept','through','sign','tangent','at','curve'];
const MAX_CONIC_CURVES=4;
const LINE_ID=/^[A-Za-z][A-Za-z0-9_]{0,7}$/;

export function validateConicPlan(plan){
  if('ellipse' in plan||'ellipses' in plan)bad('CONIC_PLAN_CONFLICT');
  onlyKeys(plan,CONIC_TOP_KEYS,'ELLIPSE_PLAN_INVALID');
  if(plan.capability!==FIGURE_CAPABILITY)bad('ELLIPSE_PLAN_INVALID');
  if('conic' in plan&&'conics' in plan)bad('CONIC_PLAN_CONFLICT');
  let rows;
  if('conics' in plan){
    if(!Array.isArray(plan.conics)||!plan.conics.length)bad('CONIC_PARAMETER_INVALID');
    if(plan.conics.length>MAX_CONIC_CURVES)bad('CONIC_TOO_MANY_CURVES');
    rows=plan.conics;
  }else rows=[plan.conic];
  const curveIds=new Set();
  for(const row of rows){
    if(!isPlain(row)||typeof row.kind!=='string')bad('CONIC_PARAMETER_INVALID');
    if('conics' in plan){
      if(typeof row.id!=='string'||!LINE_ID.test(row.id)||curveIds.has(row.id))bad('CONIC_PARAMETER_INVALID');
      curveIds.add(row.id);
    }
    onlyKeys(row,('conics' in plan?['id','label']:[]).concat(CONIC_KEYS_BY_KIND[row.kind]??CONIC_KEYS_BY_KIND.PARABOLA),'CONIC_PARAMETER_INVALID');
    if(!(row.kind in CONIC_KEYS_BY_KIND))bad('CONIC_KIND_UNSUPPORTED');
    if(row.label!==undefined&&(typeof row.label!=='string'||!row.label.trim()||row.label.length>40))bad('CONIC_LINE_LABEL_INVALID');
  }
  if(Object.hasOwn(plan,'arch')){
    onlyKeys(plan.arch,['ground','laser'],'PARABOLIC_ARCH_INVALID');
    if(Array.isArray(plan.conics)||plan.conic?.kind!=='PARABOLA'||plan.conic.axis!=='Y'
      ||!LINE_ID.test(plan.arch.ground??'')||!LINE_ID.test(plan.arch.laser??'')||plan.arch.ground===plan.arch.laser)bad('PARABOLIC_ARCH_INVALID');
  }
  validateAccessibleName(plan);
  const kinds=new Set(rows.map(row=>row.kind));
  const points=plan.points??[];
  if(!Array.isArray(points)||points.length>10)bad('ELLIPSE_POINT_INVALID');
  const ids=new Set();
  for(const point of points){
    if(!isPlain(point))bad('ELLIPSE_POINT_INVALID');
    if(typeof point.id!=='string'||!POINT_ID.test(point.id))bad('ELLIPSE_POINT_ID_INVALID');
    if(ids.has(point.id))bad('ELLIPSE_POINT_ID_DUPLICATE');
    ids.add(point.id);
    if(!(point.kind in CONIC_POINT_KEYS))bad('ELLIPSE_POINT_INVALID');
    onlyKeys(point,CONIC_POINT_KEYS[point.kind],'ELLIPSE_POINT_INVALID');
  }
  if(plan.pointNameLeader!==undefined){
    if(!Array.isArray(plan.pointNameLeader)||plan.pointNameLeader.length>points.length||
      plan.pointNameLeader.some(id=>typeof id!=='string')||new Set(plan.pointNameLeader).size!==plan.pointNameLeader.length||
      plan.pointNameLeader.some(id=>!points.some(point=>point.id===id&&point.label!==false&&point.coordinates!==true)))bad('CONIC_POINT_NAME_LEADER_INVALID');
  }
  for(const segment of plan.segments??[]){
    onlyKeys(segment,SEGMENT_KEYS,'ELLIPSE_SEGMENT_INVALID');
    if(!ids.has(segment.from)||!ids.has(segment.to)||segment.from===segment.to)bad('ELLIPSE_SEGMENT_INVALID');
  }
  for(const polygon of plan.polygons??[]){
    onlyKeys(polygon,POLYGON_KEYS,'ELLIPSE_POLYGON_INVALID');
    if(!Array.isArray(polygon.points)||polygon.points.length<3||polygon.points.length>6)bad('ELLIPSE_POLYGON_INVALID');
    if(polygon.points.some(id=>!ids.has(id)))bad('ELLIPSE_POLYGON_UNKNOWN_POINT');
  }
  for(const line of plan.lines??[]){
    onlyKeys(line,CONIC_LINE_KEYS,'ELLIPSE_LINE_INVALID');
    if(line.role==='ASYMPTOTE'&&!kinds.has('HYPERBOLA'))bad('CONIC_ASYMPTOTE_REQUIRES_HYPERBOLA');
    if(line.role==='DIRECTRIX'&&!kinds.has('PARABOLA'))bad('CONIC_DIRECTRIX_REQUIRES_PARABOLA');
    if(typeof line.id!=='string'||!LINE_ID.test(line.id))bad('ELLIPSE_LINE_INVALID');
    if(line.label!==undefined&&(typeof line.label!=='string'||!line.label.trim()||line.label.length>40))bad('CONIC_LINE_LABEL_INVALID');
  }
  if(!Array.isArray(plan.sourceConditions))bad('ELLIPSE_PLAN_INVALID');
  if(!Array.isArray(plan.newVisualInformation))bad('ELLIPSE_PLAN_INVALID');
  return plan;
}

export function validateEllipseFigurePlan(plan){
  if(isPlain(plan)&&('conic' in plan||'conics' in plan))return validateConicPlan(plan);
  onlyKeys(plan,TOP_KEYS,'ELLIPSE_PLAN_INVALID');
  if(plan.capability!==FIGURE_CAPABILITY)bad('ELLIPSE_PLAN_INVALID');
  validateAccessibleName(plan);
  const pair='ellipses' in plan;
  const ellipseIds=pair?validatePair(plan):null;
  if(!pair)validateEllipse(plan.ellipse,ELLIPSE_KEYS);
  const points=plan.points??[];
  if(!Array.isArray(points)||points.length>10)bad('ELLIPSE_POINT_INVALID');
  const ids=new Set();
  for(const point of points){
    onlyKeys(point,POINT_KEYS,'ELLIPSE_POINT_INVALID');
    if(point.coordinates!==undefined&&typeof point.coordinates!=='boolean')bad('ELLIPSE_POINT_INVALID');
    if(typeof point.id!=='string'||!POINT_ID.test(point.id))bad('ELLIPSE_POINT_ID_INVALID');
    if(ids.has(point.id))bad('ELLIPSE_POINT_ID_DUPLICATE');
    ids.add(point.id);
    if(!['FOCUS','VERTEX','ON_ELLIPSE','OPPOSITE','ORIGIN','POINT'].includes(point.kind))bad('ELLIPSE_POINT_INVALID');
    if(point.ellipseId!==undefined){
      if(!pair||!ellipseIds.has(point.ellipseId))bad('ELLIPSE_POINT_ELLIPSE_ID_INVALID');
    }else if(pair&&['FOCUS','VERTEX','ON_ELLIPSE'].includes(point.kind))bad('ELLIPSE_POINT_ELLIPSE_ID_REQUIRED');
  }
  // coordinateLeader (the field graph plans use): the coordinates of these points stand in free space on a leader that starts at the point
  if(plan.coordinateLeader!==undefined){
    if(!Array.isArray(plan.coordinateLeader)||plan.coordinateLeader.length>points.length||new Set(plan.coordinateLeader).size!==plan.coordinateLeader.length)bad('ELLIPSE_COORDINATE_LEADER_INVALID');
    for(const id of plan.coordinateLeader)if(!points.some(point=>point.id===id&&point.coordinates===true))bad('ELLIPSE_COORDINATE_LEADER_INVALID');
  }
  for(const segment of plan.segments??[]){
    onlyKeys(segment,SEGMENT_KEYS,'ELLIPSE_SEGMENT_INVALID');
    if(!ids.has(segment.from)||!ids.has(segment.to)||segment.from===segment.to)bad('ELLIPSE_SEGMENT_INVALID');
  }
  for(const polygon of plan.polygons??[]){
    onlyKeys(polygon,POLYGON_KEYS,'ELLIPSE_POLYGON_INVALID');
    if(!Array.isArray(polygon.points)||polygon.points.length<3||polygon.points.length>6)bad('ELLIPSE_POLYGON_INVALID');
    if(polygon.points.some(id=>!ids.has(id)))bad('ELLIPSE_POLYGON_UNKNOWN_POINT');
  }
  for(const line of plan.lines??[]){
    if(isPlain(line)&&'role' in line)bad('CONIC_DIRECTRIX_REQUIRES_PARABOLA');
    onlyKeys(line,LINE_KEYS,'ELLIPSE_LINE_INVALID');
    if(line.label!==undefined)bad('ELLIPSE_LINE_LABEL_UNSUPPORTED');
    if(typeof line.slope!=='string'||typeof line.intercept!=='string')bad('ELLIPSE_LINE_INVALID');
    if(line.ellipseId!==undefined&&(!pair||!ellipseIds.has(line.ellipseId)))bad('ELLIPSE_LINE_ELLIPSE_ID_INVALID');
  }
  if(!Array.isArray(plan.sourceConditions))bad('ELLIPSE_PLAN_INVALID');
  if(!Array.isArray(plan.newVisualInformation))bad('ELLIPSE_PLAN_INVALID');
  return plan;
}

export async function solveEllipseFigure(plan){
  validateEllipseFigurePlan(plan);
  let response;
  try{response=await pythonWorker({action:'ellipse',ellipsePlan:plan},{timeoutMs:30000});}
  catch(error){bad('ELLIPSE_MODEL_WORKER_ERROR:'+String(error?.message??error));}
  if(response?.status!=='OK')bad(String(response?.result?.code??'ELLIPSE_MODEL_ERROR'));
  if(response.result?.modelVersion!==MODEL_VERSION)bad('ELLIPSE_MODEL_VERSION_MISMATCH');
  return response.result;
}

// --- layout: one uniform scale on both axes, taken from the exact model ---------------------------------------------------------------
function layoutOf(model){
  const bbox=model.bbox,roomPx=roomExtra.get(model)??0;
  const unitsW=(bbox.maxX-bbox.minX)+2*PAD_UNITS,unitsH=(bbox.maxY-bbox.minY)+2*PAD_UNITS;
  // A compact conic needs more room between its strokes, not just wider outer margins.
  const scale=Math.min(model.pointNameLeader?.length?MAX_NAME_LEADER_SCALE:MAX_SCALE,MAX_PLOT_W/unitsW,MAX_PLOT_H/unitsH);
  if(!(scale>=MIN_SCALE))bad('ELLIPSE_FIGURE_TOO_LARGE');
  // a figure with coordinate labels gets a wider frame so the labels have free room beside the strokes
  const wide=(model.points??[]).some(point=>point.coordinates===true),MX=(wide?COORD_MARGIN_X:MARGIN_PX)+roomPx,MY=(wide?COORD_MARGIN_Y:MARGIN_PX)+roomPx;
  const belowGroundRoom=model.arch?20:0;
  const width=Math.ceil(unitsW*scale)+2*MX,height=Math.ceil(unitsH*scale)+2*MY+belowGroundRoom;
  const baseX=bbox.minX-PAD_UNITS,baseY=bbox.minY-PAD_UNITS;
  const px=x=>MX+(x-baseX)*scale,py=y=>height-MY-belowGroundRoom-(y-baseY)*scale;
  return {size:{width,height},scale,baseX,baseY,unitsW,unitsH,px,py,...(model.arch?{arch:true}:{}),
    rect:{x0:px(baseX),y0:py(baseY+unitsH),x1:px(baseX+unitsW),y1:py(baseY)}};
}

// When the labels find no room beside the strokes (ELLIPSE_LABEL_NO_ROOM at the font the figure is really composed at), the caller widens the frame on every side by the next of ELLIPSE_FRAME_STEPS px,
// asks the size again, measures the typography for it and composes again (render-plan). The first attempt is always the frame the figure has always had, so a figure that fits keeps its bytes.
export const ELLIPSE_FRAME_STEPS=Object.freeze([0,24,48,80,120]);
const roomExtra=new WeakMap();
export const setEllipseFrameExtra=(model,extra)=>{if(!ELLIPSE_FRAME_STEPS.includes(extra))throw Error('ELLIPSE_FRAME_EXTRA_INVALID');roomExtra.set(model,extra);};

export function ellipseFigureSize(model){
  const {size}=layoutOf(model);
  return {...size};
}

const num=value=>Number(value.value);
// exact value text ("-3/4", "3*sqrt(3)/2", "2*sqrt(3)") -> TeX for a coordinate label; the observer re-reads it numerically
function exactTex(text){
  const raw=String(text).replace(/\s+/g,''),sign=raw.startsWith('-')?'-':'';
  const [top,den,...rest]=raw.replace(/^-/,'').split('/');
  const m=/^(?:(\d+)\*)?sqrt\((\d+)\)$/.exec(top);
  if(rest.length||(!m&&!/^\d+$/.test(top))||(den!==undefined&&!/^\d+$/.test(den)))bad('CONIC_COORDINATE_FORM_UNSUPPORTED');
  const numerator=m?`${m[1]&&m[1]!=='1'?m[1]:''}\\sqrt{${m[2]}}`:top;
  return sign+(den===undefined?numerator:`\\frac{${numerator}}{${den}}`);
}


function clipLine(line,layout){
  const m=Number(line.slope.value),n=Number(line.intercept.value);
  const {baseX,baseY,unitsW,unitsH}=layout;
  const left=baseX,right=baseX+unitsW,bottom=baseY,top=baseY+unitsH;
  const candidates=[];
  const add=(x,y)=>{if(x>=left-1e-9&&x<=right+1e-9&&y>=bottom-1e-9&&y<=top+1e-9)candidates.push([x,y]);};
  add(left,m*left+n);add(right,m*right+n);
  if(Math.abs(m)>1e-12){add((bottom-n)/m,bottom);add((top-n)/m,top);}
  if(candidates.length<2)bad('ELLIPSE_LINE_OUTSIDE_VIEWPORT');
  let best=null;
  for(let i=0;i<candidates.length;i++)for(let j=i+1;j<candidates.length;j++){
    const distance=Math.hypot(candidates[i][0]-candidates[j][0],candidates[i][1]-candidates[j][1]);
    if(!best||distance>best.distance)best={distance,a:candidates[i],b:candidates[j]};
  }
  if(!best||best.distance<1e-6)bad('ELLIPSE_LINE_OUTSIDE_VIEWPORT');
  return best;
}

function ellipseSamples(cx,cy,rx,ry,count=720){
  const rows=[];
  for(let i=0;i<count;i++){
    const theta=i*2*Math.PI/count;
    rows.push([cx+rx*Math.cos(theta),cy+ry*Math.sin(theta)]);
  }
  return rows;
}

// --- labels: a neutral name sits next to its own point and never covers the curve, a segment or another name ----------------------------------
function labelCandidates(point,cx,cy,wide=false){
  const dx=point.x-cx,dy=point.y-cy;
  const base=Math.abs(dx)+Math.abs(dy)<1e-9?Math.PI/4:Math.atan2(dy,dx);
  const rows=[];
  for(const offset of [0,20,-20,40,-40,65,-65,90,-90,120,-120,150,-150,180]){
    const angle=base+offset*Math.PI/180;
    for(const distance of wide?[10,13,16,20,24,28,32,36,40,46,52,58,64,72,80,90,100,115,130,150]:[10,13,16,20,24,28,32,36,40]){
      rows.push({dx:Math.cos(angle)*distance,dy:Math.sin(angle)*distance,distance});
    }
  }
  return rows;
}

export function placeLabels(entries,layout,obstacles,roomOpts={}){   // roomOpts.room: label-room 'LEADER' (a measure with no near place goes on a leader) / 'BEST' (the roomiest place, recorded in roomOpts.degrade)
  // entries: {key,width,height,anchorX,anchorY,pointX,pointY,role,...}; returns boxes in place.
  const placed=[];
  const placedBoxes=[];const placedPoints=[];const placedLeaders=[];
  const hitsBox=(box,other,gap=2)=>!(box.x+box.width+gap<other.x||other.x+other.width+gap<box.x||box.y+box.height+gap<other.y||other.y+other.height+gap<box.y);
  const pointInBox=(x,y,box,margin=2)=>x>=box.x-margin&&x<=box.x+box.width+margin&&y>=box.y-margin&&y<=box.y+box.height+margin;
  const boxDistance=(x,y,box)=>{
    const dx=Math.max(box.x-x,0,x-(box.x+box.width)),dy=Math.max(box.y-y,0,y-(box.y+box.height));
    return Math.hypot(dx,dy);
  };
  const pointSegmentDistance=(point,a,b)=>{
    const dx=b[0]-a[0],dy=b[1]-a[1],length2=dx*dx+dy*dy||1;
    const t=Math.max(0,Math.min(1,((point[0]-a[0])*dx+(point[1]-a[1])*dy)/length2));
    return Math.hypot(point[0]-(a[0]+t*dx),point[1]-(a[1]+t*dy));
  };
  const nearestBoxPoint=(point,box)=>[
    Math.max(box.x,Math.min(point[0],box.x+box.width)),
    Math.max(box.y,Math.min(point[1],box.y+box.height))];
  const leaderFor=(box,entry)=>{
    if(!entry.requiresLeader)return null;
    let anchor=[entry.pointX,entry.pointY];const start=nearestBoxPoint(anchor,box);
    if(entry.role==='point'){
      // a point's leader stops 4.5 px short of the dot so it never runs through it
      const reach=Math.hypot(anchor[0]-start[0],anchor[1]-start[1])||1;
      anchor=[anchor[0]+(start[0]-anchor[0])*4.5/reach,anchor[1]+(start[1]-anchor[1])*4.5/reach];
    }
    const length=Math.hypot(anchor[0]-start[0],anchor[1]-start[1]);
    if(length<8||length>(entry.role==="point"?120:64))return false;
    const leader={a:start,b:anchor,ownerSegment:entry.ownerSegment};
    const steps=Math.max(2,Math.ceil(Math.max(0,length-3)/2));
    for(let i=0;i<=steps;i++){
      const along=Math.min(length-3,length*i/steps),t=length?along/length:0;
      const x=start[0]+(anchor[0]-start[0])*t,y=start[1]+(anchor[1]-start[1])*t;
      if(obstacles.points.some(point=>!(entry.role==='point'&&point.key===entry.pointId)&&Math.hypot(point.x-x,point.y-y)<3.5))return false;
      if(obstacles.curve.some(sample=>Math.hypot(sample[0]-x,sample[1]-y)<2.5))return false;
      for(const segment of obstacles.segments){
        if(pointSegmentDistance([x,y],segment.a,segment.b)<2.5)return false;
      }
      for(const placedBox of placedBoxes){if(pointInBox(x,y,placedBox,1.5))return false;}
      for(const other of placedLeaders){if(pointSegmentDistance([x,y],other.a,other.b)<2.5)return false;}
    }
    // The connector must meet the owner segment only at its midpoint, not run along it.
    if(entry.ownerSegment&&pointSegmentDistance([start[0]+(anchor[0]-start[0])*Math.max(0,(length-4)/length),
      start[1]+(anchor[1]-start[1])*Math.max(0,(length-4)/length)],entry.ownerSegment.a,entry.ownerSegment.b)<2)return false;
    return leader;
  };
  const blocked=(box,entry)=>{
    const edge=entry.coordinates||layout.arch?12:4;
    if(box.x<edge||box.y<edge||box.x+box.width>layout.size.width-edge||box.y+box.height>layout.size.height-edge)return true;
    for(const point of obstacles.points){
      // A point label sits close to its own dot but must still clear the drawn circle.
      const own=!!entry.pointId&&point.key===entry.pointId;
      if(pointInBox(point.x,point.y,box,own?5:3))return true;
    }
    for(const sample of obstacles.curve){if(pointInBox(sample[0],sample[1],box,1.5))return true;}
    for(const segment of obstacles.segments){
      // Dense enough that a box cannot slip between two samples on a long axis.
      const length=Math.hypot(segment.b[0]-segment.a[0],segment.b[1]-segment.a[1]);
      const steps=Math.max(20,Math.ceil(length/2));
      for(let i=0;i<=steps;i++){
        const t=i/steps;
        const x=segment.a[0]+(segment.b[0]-segment.a[0])*t,y=segment.a[1]+(segment.b[1]-segment.a[1])*t;
        if(pointInBox(x,y,box,3.5))return true;
      }
    }
    for(const other of placedBoxes){if(hitsBox(box,other,3))return true;}
    for(const spot of placedPoints){if(pointInBox(spot.x,spot.y,box,2))return true;}
    return false;
  };
  for(const entry of entries){
    let best=null;
    for(const delta of entry.candidates){
      if(entry.coordinates&&delta.distance>40)continue;
      const box={x:r6(entry.centerX+delta.dx-entry.width/2),y:r6(entry.centerY+delta.dy-entry.height/2),width:entry.width,height:entry.height};
      if(blocked(box,entry))continue;
      const leader=leaderFor(box,entry);if(leader===false)continue;
      const clearance=Math.min(...obstacles.points.filter(point=>point.key!==entry.pointId)
        .map(point=>boxDistance(point.x,point.y,box)).concat([40]));
      // The arch has adjacent points on one baseline: proximity must win over empty space.
      const score=layout.arch&&entry.role==='point'?-delta.distance:clearance*0.5-delta.distance*0.15;
      if(!best||score>best.score)best={box,score,leader};
    }
    if(!best&&entry.fallbacks){
      // A line name with no room beside the line: a free spot joined to the line by a leader.
      for(const fallback of entry.fallbacks){
        const anchored={...entry,pointX:fallback.pointX,pointY:fallback.pointY,centerX:fallback.centerX,centerY:fallback.centerY,requiresLeader:true,
          ...(fallback.ownerSegment?{ownerSegment:fallback.ownerSegment}:{})};
        for(const delta of fallback.candidates){
          const box={x:r6(anchored.centerX+delta.dx-entry.width/2),y:r6(anchored.centerY+delta.dy-entry.height/2),width:entry.width,height:entry.height};
          if(blocked(box,anchored))continue;
          const leader=leaderFor(box,anchored);if(!leader)continue;
          const score=-delta.distance;
          if(!best||score>best.score)best={box,score,leader,anchored};
        }
        if(best)break;
      }
    }
    if(!best&&entry.fallbacks){
      // Still no room: a diagonal leader would meet a slanted line too shallowly, so the box is set corner-first
      // on the leader's ray (its nearest corner then lies on the ray and the leader runs straight along it).
      for(const fallback of entry.fallbacks){
        const anchored={...entry,pointX:fallback.pointX,pointY:fallback.pointY,centerX:fallback.centerX,centerY:fallback.centerY,requiresLeader:true};
        for(const delta of fallback.candidates){
          const reach=Math.hypot(delta.dx,delta.dy);
          if(!(Math.abs(delta.dx)>0.2*reach&&Math.abs(delta.dy)>0.2*reach))continue;
          const box={x:r6(anchored.centerX+delta.dx+Math.sign(delta.dx)*entry.width/2-entry.width/2),
            y:r6(anchored.centerY+delta.dy+Math.sign(delta.dy)*entry.height/2-entry.height/2),width:entry.width,height:entry.height};
          if(blocked(box,anchored))continue;
          const leader=leaderFor(box,anchored);if(!leader)continue;
          const score=-delta.distance;
          if(!best||score>best.score)best={box,score,leader,anchored};
        }
        if(best)break;
      }
    }
    if(!best&&entry.role==='point'&&!entry.coordinates&&entry.farCandidates){
      // a name that found no place within 40 px (a point where several strokes cross) may sit up to 60 px away
      for(const delta of entry.farCandidates){
        const box={x:r6(entry.centerX+delta.dx-entry.width/2),y:r6(entry.centerY+delta.dy-entry.height/2),width:entry.width,height:entry.height};
        if(blocked(box,entry))continue;
        const leader=leaderFor(box,entry);if(leader===false)continue;
        const score=-delta.distance;
        if(!best||score>best.score)best={box,score,leader};
      }
    }
    if(!best&&entry.role==='point'&&entry.coordinates){
      // no room beside the dot: a free spot for the coordinates, joined to the dot by a leader
      const anchored={...entry,requiresLeader:true};
      for(const delta of entry.candidates){
        const box={x:r6(entry.centerX+delta.dx-entry.width/2),y:r6(entry.centerY+delta.dy-entry.height/2),width:entry.width,height:entry.height};
        if(blocked(box,anchored))continue;
        const leader=leaderFor(box,anchored);if(!leader)continue;
        const score=-delta.distance;
        if(!best||score>best.score)best={box,score,leader,anchored};
      }
    }
    if(!best&&entry.role==='measure'&&!entry.requiresLeader&&(roomOpts.room==='LEADER'||roomOpts.room==='BEST')){
      // label-room LEADER: the measure stands in free space and a leader from the middle of its own segment leads to it (the exact value is written as it always was)
      const anchored={...entry,requiresLeader:true};
      // farther places than the near ones (the leader starts at the middle of its own segment): the same eight directions, 48..92 px out. Built here, not in the spec, so the spec (and its hash) is what it always was.
      const seg=entry.ownerSegment,len=Math.hypot(seg.b[0]-seg.a[0],seg.b[1]-seg.a[1])||1,nx=-(seg.b[1]-seg.a[1])/len,ny=(seg.b[0]-seg.a[0])/len;
      const farDirections=[[nx,ny],[nx,-ny],[-nx,ny],[-nx,-ny],[Math.SQRT1_2,Math.SQRT1_2],[Math.SQRT1_2,-Math.SQRT1_2],[-Math.SQRT1_2,Math.SQRT1_2],[-Math.SQRT1_2,-Math.SQRT1_2]];
      const leaderCandidates=[];for(const distance of [48,56,66,78,92])for(const [dx,dy] of farDirections)leaderCandidates.push({dx:dx*distance,dy:dy*distance,distance});
      for(const delta of leaderCandidates){
        const box={x:r6(entry.centerX+delta.dx-entry.width/2),y:r6(entry.centerY+delta.dy-entry.height/2),width:entry.width,height:entry.height};
        if(blocked(box,anchored))continue;
        const leader=leaderFor(box,anchored);if(!leader)continue;
        const score=-delta.distance;
        if(!best||score>best.score)best={box,score,leader,anchored};
      }
    }
    if(!best&&!entry.nameLeader&&roomOpts.room==='BEST'&&roomOpts.degrade){
      // label-room best place: the candidate that touches the least (blocked boxes counted by area), kept with the shortfall recorded
      let pick=null;
      for(const delta of [...entry.candidates,...(entry.farCandidates??[])]){
        const box={x:r6(entry.centerX+delta.dx-entry.width/2),y:r6(entry.centerY+delta.dy-entry.height/2),width:entry.width,height:entry.height};
        const edge=entry.coordinates||layout.arch?12:4;
        if(box.x<edge||box.y<edge||box.x+box.width>layout.size.width-edge||box.y+box.height>layout.size.height-edge)continue;
        const over=placedBoxes.reduce((sum,other)=>sum+Math.max(0,Math.min(box.x+box.width,other.x+other.width)-Math.max(box.x,other.x))*Math.max(0,Math.min(box.y+box.height,other.y+other.height)-Math.max(box.y,other.y)),0);
        const ink=obstacles.curve.filter(sample=>pointInBox(sample[0],sample[1],box,1.5)).length+obstacles.segments.filter(segment=>pointInBox((segment.a[0]+segment.b[0])/2,(segment.a[1]+segment.b[1])/2,box,3.5)).length;
        const cost=over*10+ink+delta.distance*0.05;
        if(!pick||cost<pick.cost)pick={box,cost,over,ink,distance:delta.distance};
      }
      if(pick){
        roomOpts.degrade.unplaced('ELLIPSE_LABEL_NO_ROOM',entry.key,{overlapAreaPx2:Math.round(pick.over*100)/100,strokeSamplesInBox:pick.ink,distanceFromTargetPx:Math.round(pick.distance*100)/100,labelHeightPx:Math.round(entry.height*100)/100});
        best={box:pick.box,score:-pick.cost,leader:null};
      }
    }
    if(!best)throw new Stop('ELLIPSE_LABEL_NO_ROOM',{label:entry.key});
    const chosen=best.anchored??entry;
    placed.push({...chosen,box:best.box,leader:best.leader??null});
    placedBoxes.push(best.box);
    if(!(entry.role==='line'&&!best.leader))placedPoints.push({x:chosen.pointX,y:chosen.pointY});
    if(best.leader)placedLeaders.push(best.leader);
  }
  return placed;
}

function segmentMeasureLabels(plan,model,layout,segmentLabelCounts){
  const labels=[];
  for(const segment of plan.segments??[]){
    if(!segment.label)continue;
    const from=model.points.find(row=>row.id===segment.from),to=model.points.find(row=>row.id===segment.to);
    const ax=layout.px(num(from.x)),ay=layout.py(num(from.y)),bx=layout.px(num(to.x)),by=layout.py(num(to.y));
    // The primitive is serialized to 0.01 px. Anchor owner leaders to those visible endpoint bytes,
    // so the rendered-layout audit sees the leader touch the owner only at its endpoint.
    const visible=(value)=>Math.round(value*100)/100;
    const va=[visible(ax),visible(ay)],vb=[visible(bx),visible(by)];
    const mx=(va[0]+vb[0])/2,my=(va[1]+vb[1])/2;
    const length=Math.hypot(bx-ax,by-ay)||1;
    const nx=-(by-ay)/length,ny=(bx-ax)/length;
    const candidates=[];
    // The measure sits off the segment. Besides the two normals, the four diagonals are offered so a
    // segment that runs through an axis still finds a place clear of both the segment and the axes.
    const directions=[[nx,ny],[nx,-ny],[-nx,ny],[-nx,-ny],
      [Math.SQRT1_2,Math.SQRT1_2],[Math.SQRT1_2,-Math.SQRT1_2],[-Math.SQRT1_2,Math.SQRT1_2],[-Math.SQRT1_2,-Math.SQRT1_2]];
    for(const [dx,dy] of directions)for(const distance of [10,14,18,22,26,30,36,42]){
      candidates.push({dx:dx*distance,dy:dy*distance,distance});
    }
    labels.push({key:`measure-${segment.id}`,role:'measure',segmentId:segment.id,text:segment.label,
      requiresLeader:segmentLabelCounts.get(segment.label)>1,ownerSegment:{a:va,b:vb},
      pointX:mx,pointY:my,centerX:mx,centerY:my,candidates});
  }
  return labels;
}

// --- spec and SVG ------------------------------------------------------------------------------------------------------------------------------
export function ellipseFigureSpec(plan,model){
  if(plan?.capability!==FIGURE_CAPABILITY)bad('ELLIPSE_PLAN_INVALID');
  if(model.mode==='CONIC')return conicFigureSpec(plan,model);
  const layout=layoutOf(model);
  const pair=Array.isArray(model.ellipses);
  const shapes=pair?model.ellipses:[{id:null,center:model.center,semiAxis:model.semiAxis,majorAxis:model.majorAxis}];
  const shapeCenter=shape=>({x:layout.px(num(shape.center.x)),y:layout.py(num(shape.center.y))});
  const along=shape=>{
    const A=shape.semiAxis.major.value,B=shape.semiAxis.minor.value;
    return shape.majorAxis==='X'?{x:A,y:B}:{x:B,y:A};
  };
  const center=shapeCenter(shapes[0]);
  const {width,height}=layout.size;
  const prims=[];
  const axisX={x1:r6(layout.rect.x0),y1:r6(layout.py(0)),x2:r6(layout.rect.x1),y2:r6(layout.py(0))};
  const axisY={x1:r6(layout.px(0)),y1:r6(layout.rect.y1),x2:r6(layout.px(0)),y2:r6(layout.rect.y0)};
  prims.push({t:'line',id:'axis-x',role:'axis',cls:'axis',data:{axis:'x'},layer:10,...axisX});
  prims.push({t:'line',id:'axis-y',role:'axis',cls:'axis',data:{axis:'y'},layer:10,...axisY});
  prims.push({t:'polygon',id:'axis-x-head',role:'axis-head',cls:'axisHead',fill:AXIS_INK,layer:11,
    points:[[axisX.x2,axisX.y2],[axisX.x2-9,axisX.y2-3.6],[axisX.x2-9,axisX.y2+3.6]],data:{axis:'x'}});
  prims.push({t:'polygon',id:'axis-y-head',role:'axis-head',cls:'axisHead',fill:AXIS_INK,layer:11,
    points:[[axisY.x2,axisY.y2],[axisY.x2-3.6,axisY.y2+9],[axisY.x2+3.6,axisY.y2+9]],data:{axis:'y'}});
  for(const polygon of plan.polygons??[]){
    const points=polygon.points.map(id=>{
      const point=model.points.find(row=>row.id===id);
      return [layout.px(num(point.x)),layout.py(num(point.y))];
    });
    prims.push({t:'polygon',id:`polygon-${polygon.id}`,role:'polygon',cls:'polygon',layer:20,
      points:points.map(([x,y])=>[r6(x),r6(y)]),fill:FILL[polygon.fill??'LIGHT'],data:{points:polygon.points.join(',')}});
  }
  for(const shape of shapes){
    const sc=shapeCenter(shape),ax=along(shape);
    if(pair){
      prims.push({t:'ellipse',id:`ellipse-${shape.id}`,role:'ellipse',cls:'curve',layer:25,
        cx:r6(sc.x),cy:r6(sc.y),rx:r6(ax.x*layout.scale),ry:r6(ax.y*layout.scale),data:{ellipse:shape.id}});
    }else{
      prims.push({t:'ellipse',id:'ellipse',role:'ellipse',cls:'curve',layer:25,
        cx:r6(sc.x),cy:r6(sc.y),rx:r6(ax.x*layout.scale),ry:r6(ax.y*layout.scale),data:{}});
    }
  }
  const segmentLabelCounts=new Map();
  for(const segment of plan.segments??[])if(segment.label)segmentLabelCounts.set(segment.label,(segmentLabelCounts.get(segment.label)||0)+1);
  for(const segment of plan.segments??[]){
    const from=model.points.find(row=>row.id===segment.from),to=model.points.find(row=>row.id===segment.to);
    prims.push({t:'line',id:`segment-${segment.id}`,role:'segment',cls:segment.dashed?'segmentDashed':'segment',layer:30,
      x1:r6(layout.px(num(from.x))),y1:r6(layout.py(num(from.y))),x2:r6(layout.px(num(to.x))),y2:r6(layout.py(num(to.y))),
      data:{from:segment.from,to:segment.to}});
  }
  for(const line of plan.lines??[]){
    const exact=model.lines.find(row=>row.id===line.id);
    if(!exact)bad('ELLIPSE_LINE_INVALID');
    const clipped=clipLine(exact,layout);
    prims.push({t:'line',id:`line-${line.id}`,role:'line',cls:'line',layer:30,
      x1:r6(layout.px(clipped.a[0])),y1:r6(layout.py(clipped.a[1])),x2:r6(layout.px(clipped.b[0])),y2:r6(layout.py(clipped.b[1])),
      data:{line:line.id}});
  }
  for(const point of model.points){
    prims.push({t:'circle',id:`point-${point.id}`,role:'point',cls:'point',layer:40,
      cx:r6(layout.px(num(point.x))),cy:r6(layout.py(num(point.y))),r:3.2,data:{point:point.id}});
  }
  const labels=[];
  const curve=[];
  for(const shape of shapes){
    const sc=shapeCenter(shape),ax=along(shape);
    curve.push(...ellipseSamples(sc.x,sc.y,ax.x*layout.scale,ax.y*layout.scale));
  }
  const obstacles={points:[],curve,
    segments:prims.filter(prim=>prim.role==='segment').map(prim=>({a:[prim.x1,prim.y1],b:[prim.x2,prim.y2]}))};
  const centerOfPoint=point=>shapeCenter(shapes.find(shape=>shape.id===point.ellipseId)||shapes[0]);
  for(const point of model.points){
    const px=layout.px(num(point.x)),py=layout.py(num(point.y));
    obstacles.points.push({key:point.id,x:px,y:py});
    if(!point.labels)continue;
    const lc=centerOfPoint(point);
    // coordinates:true on a point writes ID(x,y) beside it (the exact values of the point the model derived; the independent observer reads both numbers back)
    const withCoordinates=point.coordinates===true;
    labels.push({key:`point-${point.id}`,role:'point',pointId:point.id,text:withCoordinates?`${point.id}(${exactTex(point.x.exact)},${exactTex(point.y.exact)})`:point.id,
      pointX:px,pointY:py,centerX:px,centerY:py,...(withCoordinates?{coordinates:true}:{}),...(withCoordinates&&plan.coordinateLeader?.includes(point.id)?{requiresLeader:true}:{}),candidates:labelCandidates({x:px,y:py},lc.x,lc.y,withCoordinates)});
  }
  labels.push(...segmentMeasureLabels(plan,model,layout,segmentLabelCounts));
  return {schemaVersion:SPEC_VERSION,size:{width,height},prims,labels,layout:{
    scale:layout.scale,origin:{x:layout.px(0),y:layout.py(0)},rect:layout.rect},model:{majorAxis:model.majorAxis}};
}

// --- conic (parabola) figure: the same plane, scale, label placement and observer contract as the ellipse figure ------------------------------
const AXIS_INK_CONIC=AXIS_INK;

function axisPrims(layout){
  const prims=[];
  const axisX={x1:r6(layout.rect.x0),y1:r6(layout.py(0)),x2:r6(layout.rect.x1),y2:r6(layout.py(0))};
  const axisY={x1:r6(layout.px(0)),y1:r6(layout.rect.y1),x2:r6(layout.px(0)),y2:r6(layout.rect.y0)};
  prims.push({t:'line',id:'axis-x',role:'axis',cls:'axis',data:{axis:'x'},layer:10,...axisX});
  prims.push({t:'line',id:'axis-y',role:'axis',cls:'axis',data:{axis:'y'},layer:10,...axisY});
  prims.push({t:'polygon',id:'axis-x-head',role:'axis-head',cls:'axisHead',fill:AXIS_INK_CONIC,layer:11,
    points:[[axisX.x2,axisX.y2],[axisX.x2-9,axisX.y2-3.6],[axisX.x2-9,axisX.y2+3.6]],data:{axis:'x'}});
  prims.push({t:'polygon',id:'axis-y-head',role:'axis-head',cls:'axisHead',fill:AXIS_INK_CONIC,layer:11,
    points:[[axisY.x2,axisY.y2],[axisY.x2-3.6,axisY.y2+9],[axisY.x2+3.6,axisY.y2+9]],data:{axis:'y'}});
  return prims;
}

// A line of the plan clipped to the plane window (vertical and horizontal lines have no slope form).
function clipConicLine(line,layout){
  const {baseX,baseY,unitsW,unitsH}=layout;
  const left=baseX,right=baseX+unitsW,bottom=baseY,top=baseY+unitsH;
  if(line.type==='VERTICAL'){
    const x=num(line.x);
    if(x<left-1e-9||x>right+1e-9)bad('ELLIPSE_LINE_OUTSIDE_VIEWPORT');
    return {a:[x,bottom],b:[x,top]};
  }
  if(line.type==='HORIZONTAL'){
    const y=num(line.y);
    if(y<bottom-1e-9||y>top+1e-9)bad('ELLIPSE_LINE_OUTSIDE_VIEWPORT');
    return {a:[left,y],b:[right,y]};
  }
  return clipLine(line,layout);
}

// The part of the parabola inside the plane window, as runs of model points (the vertex is always a sample).
function parabolaRuns(conic,layout,count=320){
  const h=num(conic.vertex.x),k=num(conic.vertex.y),p=num(conic.p),axisX=conic.axis==='X';
  const {baseX,baseY,unitsW,unitsH}=layout;
  const left=baseX,right=baseX+unitsW,bottom=baseY,top=baseY+unitsH,eps=1e-9;
  const at=axisX?s=>[h+s*s/(4*p),k+s]:s=>[h+s,k+s*s/(4*p)];
  const inside=pt=>pt[0]>=left-eps&&pt[0]<=right+eps&&pt[1]>=bottom-eps&&pt[1]<=top+eps;
  const reach=axisX?Math.max(Math.abs(bottom-k),Math.abs(top-k)):Math.max(Math.abs(left-h),Math.abs(right-h));
  const edge=(sIn,sOut)=>{
    let lo=sIn,hi=sOut;
    for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(inside(at(mid)))lo=mid;else hi=mid;}
    return at(lo);
  };
  const runs=[];let run=null,prevS=null,prevIn=false;
  for(let i=0;i<=count;i++){
    const s=-reach+2*reach*i/count,pt=at(s),isIn=inside(pt);
    if(isIn){
      if(!run){run=[];runs.push(run);if(prevS!==null&&!prevIn)run.push(edge(s,prevS));}
      run.push(pt);
    }else if(run){run.push(edge(prevS,s));run=null;}
    prevS=s;prevIn=isIn;
  }
  return runs.filter(row=>row.length>=2);
}

// Only the physical arch between its two ground contacts. Sample the vertex and laser contact exactly.
function parabolicArchRun(conic,arch,count=160){
  const h=num(conic.vertex.x),k=num(conic.vertex.y),p=num(conic.p);
  const from=num(arch.from),to=num(arch.to);
  const xs=[...new Set([from,to,h,num(arch.contactX),...Array.from({length:count-1},(_,i)=>from+(i+1)*(to-from)/count)])].sort((a,b)=>a-b);
  return [xs.map(x=>[x,k+(x-h)**2/(4*p)])];
}

// One branch of the hyperbola (side +1 / -1 of the transverse axis) inside the plane window, as runs of model points.
function hyperbolaRuns(conic,layout,side,count=400){
  const h=num(conic.center.x),k=num(conic.center.y),a=Math.sqrt(num(conic.aSquared)),b=Math.sqrt(num(conic.bSquared)),axisX=conic.transverse==='X';
  const {baseX,baseY,unitsW,unitsH}=layout;
  const left=baseX,right=baseX+unitsW,bottom=baseY,top=baseY+unitsH,eps=1e-9;
  const at=axisX?t=>[h+side*a*Math.cosh(t),k+b*Math.sinh(t)]:t=>[h+b*Math.sinh(t),k+side*a*Math.cosh(t)];
  const inside=pt=>pt[0]>=left-eps&&pt[0]<=right+eps&&pt[1]>=bottom-eps&&pt[1]<=top+eps;
  // |other coordinate - centre| <= reach everywhere in the window, so t in [-asinh(reach/b), asinh(reach/b)] covers it
  const span=axisX?Math.max(Math.abs(bottom-k),Math.abs(top-k)):Math.max(Math.abs(left-h),Math.abs(right-h));
  const tMax=Math.asinh(span/b)+0.05;
  const edge=(tIn,tOut)=>{
    let lo=tIn,hi=tOut;
    for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(inside(at(mid)))lo=mid;else hi=mid;}
    return at(lo);
  };
  const runs=[];let run=null,prevT=null,prevIn=false;
  for(let i=0;i<=count;i++){
    const t=-tMax+2*tMax*i/count,pt=at(t),isIn=inside(pt);
    if(isIn){
      if(!run){run=[];runs.push(run);if(prevT!==null&&!prevIn)run.push(edge(t,prevT));}
      run.push(pt);
    }else if(run){run.push(edge(prevT,t));run=null;}
    prevT=t;prevIn=isIn;
  }
  return runs.filter(row=>row.length>=2);
}

// A circle or an ellipse is one closed run (the window already holds all of it); the four axis ends are samples.
function roundRuns(conic,count=360){
  const h=num(conic.center.x),k=num(conic.center.y);
  let rx,ry;
  if(conic.kind==='CIRCLE')rx=ry=Math.sqrt(num(conic.rSquared));
  else{
    const a=Math.sqrt(num(conic.aSquared)),b=Math.sqrt(num(conic.bSquared));
    [rx,ry]=conic.major==='X'?[a,b]:[b,a];
  }
  const run=[];
  for(let i=0;i<=count;i++){
    const theta=i*2*Math.PI/count;
    run.push([h+rx*Math.cos(theta),k+ry*Math.sin(theta)]);
  }
  run[count]=run[0];
  return [run];
}

function conicCurveRuns(conic,layout){
  if(conic.kind==='PARABOLA')return parabolaRuns(conic,layout);
  if(conic.kind==='CIRCLE'||conic.kind==='ELLIPSE')return roundRuns(conic);
  bad('CONIC_KIND_UNSUPPORTED');
}

function conicFigureSpec(plan,model){
  const layout=layoutOf(model),{width,height}=layout.size;
  const manyCurves=Array.isArray(model.conics);
  const curveList=manyCurves?model.conics:[model.conic];
  const conic=curveList[0];
  const anchor=conic.kind==='PARABOLA'?conic.vertex:conic.center;
  const vertexPx={x:layout.px(num(anchor.x)),y:layout.py(num(anchor.y))};
  const prims=model.arch?[]:axisPrims(layout);
  const point=id=>model.points.find(row=>row.id===id);
  const toPx=(x,y)=>[layout.px(x),layout.py(y)];
  for(const polygon of plan.polygons??[]){
    const points=polygon.points.map(id=>toPx(num(point(id).x),num(point(id).y)));
    prims.push({t:'polygon',id:`polygon-${polygon.id}`,role:'polygon',cls:'polygon',layer:20,
      points:points.map(([x,y])=>[r6(x),r6(y)]),fill:FILL[polygon.fill??'LIGHT'],data:{points:polygon.points.join(',')}});
  }
  const toPxRuns=runs=>runs.map(run=>run.map(([x,y])=>{const [qx,qy]=toPx(x,y);return [r6(qx),r6(qy)];}));
  for(const one of curveList){
    const tag=manyCurves?{'curve-id':one.id}:{};
    const suffix=manyCurves?`-${one.id}`:'';
    if(one.kind==='HYPERBOLA'){
      for(const [side,name] of [[1,'POS'],[-1,'NEG']]){
        const runs=hyperbolaRuns(one,layout,side);
        if(!runs.length)bad('ELLIPSE_FIGURE_TOO_LARGE');
        prims.push({t:'path',id:`curve${suffix}-${name.toLowerCase()}`,role:'curve',cls:'curve',layer:25,runs:toPxRuns(runs),
          data:{curve:one.kind,...tag,branch:name}});
      }
    }else prims.push({t:'path',id:`curve${suffix}`,role:'curve',cls:'curve',layer:25,
      runs:toPxRuns(model.arch?parabolicArchRun(one,model.arch):conicCurveRuns(one,layout)),
      data:{curve:one.kind,...tag}});
  }
  const segmentLabelCounts=new Map();
  for(const segment of plan.segments??[])if(segment.label)segmentLabelCounts.set(segment.label,(segmentLabelCounts.get(segment.label)||0)+1);
  for(const segment of plan.segments??[]){
    const from=point(segment.from),to=point(segment.to);
    prims.push({t:'line',id:`segment-${segment.id}`,role:'segment',cls:segment.dashed?'segmentDashed':'segment',layer:30,
      x1:r6(layout.px(num(from.x))),y1:r6(layout.py(num(from.y))),x2:r6(layout.px(num(to.x))),y2:r6(layout.py(num(to.y))),
      data:{from:segment.from,to:segment.to}});
  }
  const drawnLines=[];
  for(const line of model.lines){
    if(line.hidden)continue;
    const clipped=clipConicLine(line,layout);
    const prim={t:'line',id:`line-${line.id}`,role:'line',cls:line.dashed?'segmentDashed':'line',layer:30,
      x1:r6(layout.px(clipped.a[0])),y1:r6(layout.py(clipped.a[1])),x2:r6(layout.px(clipped.b[0])),y2:r6(layout.py(clipped.b[1])),
      data:{line:line.id}};
    prims.push(prim);drawnLines.push({line,prim});
  }
  const bbox=model.bbox,center=toPx((bbox.minX+bbox.maxX)/2,(bbox.minY+bbox.maxY)/2);
  for(const row of model.points){
    if(!row.foot||!row.foot.rightAngle)continue;
    const owner=model.lines.find(line=>line.id===row.foot.onto),from=point(row.foot.from);
    const foot=toPx(num(row.x),num(row.y)),apex=toPx(num(from.x),num(from.y));
    const toward=[apex[0]-foot[0],apex[1]-foot[1]],reach=Math.hypot(toward[0],toward[1]);
    const e1=[toward[0]/reach,toward[1]/reach];
    let u=[num(owner.general.b),num(owner.general.a)];   // model direction (b,-a) with the pixel y axis flipped
    const norm=Math.hypot(u[0],u[1]);u=[u[0]/norm,u[1]/norm];
    if((center[0]-foot[0])*u[0]+(center[1]-foot[1])*u[1]<0)u=[-u[0],-u[1]];
    // The mark must not sit on another segment that leaves the foot: flip it to the free side of the line.
    const crowded=sign=>(model.segments??[]).some(segment=>{
      const other=segment.from===row.id?segment.to:segment.to===row.id?segment.from:null;
      if(!other||other===row.foot.from)return false;
      const target=point(other),away=toPx(num(target.x),num(target.y));
      const d=[away[0]-foot[0],away[1]-foot[1]],dl=Math.hypot(d[0],d[1])||1;
      const along=sign*(d[0]*u[0]+d[1]*u[1])/dl,across=(d[0]*e1[0]+d[1]*e1[1])/dl;
      return along>0.05&&across>0.05;
    });
    if(crowded(1)&&!crowded(-1))u=[-u[0],-u[1]];
    const size=Math.min(8,0.4*reach);
    prims.push({t:'polyline',id:`rightangle-${row.id}`,role:'right-angle',cls:'rightAngle',layer:35,
      points:[[foot[0]+e1[0]*size,foot[1]+e1[1]*size],
        [foot[0]+(e1[0]+u[0])*size,foot[1]+(e1[1]+u[1])*size],[foot[0]+u[0]*size,foot[1]+u[1]*size]].map(([x,y])=>[r6(x),r6(y)]),
      data:{foot:row.id}});
  }
  for(const row of model.points){
    if(model.arch&&!row.labels)continue;
    prims.push({t:'circle',id:`point-${row.id}`,role:'point',cls:'point',layer:40,
      cx:r6(layout.px(num(row.x))),cy:r6(layout.py(num(row.y))),r:3.2,data:{point:row.id}});
  }
  const labels=[];
  const groundLabels=new Set(model.arch?model.segments
    .filter(seg=>[plan.arch.ground,plan.arch.laser].includes(seg.id)).flatMap(seg=>seg.id===plan.arch.laser?[seg.to]:[seg.from,seg.to]):[]);
  for(const row of model.points){
    if(!row.labels)continue;
    const px=layout.px(num(row.x)),py=layout.py(num(row.y));
    const source=(plan.points??[]).find(one=>one.id===row.id);
    const text=source?.coordinates===true?`${row.id}(${exactTex(row.x.exact)},${exactTex(row.y.exact)})`:row.id;
    labels.push({key:`point-${row.id}`,role:'point',pointId:row.id,text,
      pointX:px,pointY:py,centerX:px,centerY:py,coordinates:source?.coordinates===true,
      ...(plan.pointNameLeader?.includes(row.id)?{requiresLeader:true,nameLeader:true}:{}),
      candidates:groundLabels.has(row.id)
        ?labelCandidates({x:px,y:py},px,py-1).filter(delta=>delta.dy>0&&Math.abs(delta.dx)<=8)
        :labelCandidates({x:px,y:py},vertexPx.x,vertexPx.y,source?.coordinates===true),
      farCandidates:source?.coordinates===true?null:labelCandidates({x:px,y:py},vertexPx.x,vertexPx.y,true).filter(delta=>delta.distance>40&&delta.distance<=64)});
  }
  for(const {line,prim} of drawnLines){
    if(!line.label)continue;
    const visible=value=>Math.round(value*100)/100;
    const va=[visible(prim.x1),visible(prim.y1)],vb=[visible(prim.x2),visible(prim.y2)];
    const length=Math.hypot(vb[0]-va[0],vb[1]-va[1])||1;
    const u=[(vb[0]-va[0])/length,(vb[1]-va[1])/length],n=[-u[1],u[0]];
    const at=t=>[va[0]+u[0]*length*t,va[1]+u[1]*length*t];
    const mid=at(0.5);
    const candidates=[];
    for(const t of [0.07,0.15,0.25,0.4,0.6,0.75,0.85,0.93]){
      const anchor=at(t);
      for(const side of [1,-1])for(const distance of [9,12,15,19,24,30]){
        candidates.push({dx:anchor[0]-mid[0]+n[0]*side*distance,dy:anchor[1]-mid[1]+n[1]*side*distance,
          distance:distance+20*Math.min(t,1-t)});
      }
    }
    // No room beside the line: the name goes to a free spot and a leader joins it to the line.
    const fallbacks=[];
    for(const t of [0.2,0.35,0.5,0.65,0.8]){
      const anchor=at(t),far=[];
      for(const [dx,dy] of [n,[-n[0],-n[1]],[Math.SQRT1_2*(n[0]+u[0]),Math.SQRT1_2*(n[1]+u[1])],[Math.SQRT1_2*(n[0]-u[0]),Math.SQRT1_2*(n[1]-u[1])],
        [-Math.SQRT1_2*(n[0]+u[0]),-Math.SQRT1_2*(n[1]+u[1])],[-Math.SQRT1_2*(n[0]-u[0]),-Math.SQRT1_2*(n[1]-u[1])]])
        for(const distance of [20,26,32,40,48])far.push({dx:dx*distance,dy:dy*distance,distance});
      fallbacks.push({pointX:anchor[0],pointY:anchor[1],centerX:anchor[0],centerY:anchor[1],candidates:far});
    }
    labels.push({key:`line-${line.id}`,role:'line',lineId:line.id,text:line.label,
      ownerSegment:{a:va,b:vb},pointX:mid[0],pointY:mid[1],centerX:mid[0],centerY:mid[1],candidates,fallbacks});
  }
  // A curve name: always a free spot joined to the curve by a leader that starts at the name and ends on the drawn path.
  for(const one of curveList){
    if(!one.label)continue;
    const prim=prims.find(row=>row.role==='curve'&&row.data['curve-id']===one.id&&row.data.branch!=='NEG');
    const run=prim.runs.reduce((best,row)=>row.length>best.length?row:best,[]);
    const fallbacks=[];
    for(const t of [0.12,0.3,0.5,0.7,0.88,0.2,0.4,0.6,0.8,0.05,0.95]){
      const index=Math.min(run.length-2,Math.max(1,Math.round(t*(run.length-1))));
      const anchor=run[index],prev=run[index-1],next=run[index+1];
      const length=Math.hypot(next[0]-prev[0],next[1]-prev[1])||1;
      const u=[(next[0]-prev[0])/length,(next[1]-prev[1])/length],n=[-u[1],u[0]];
      const far=[];
      for(const [dx,dy] of [n,[-n[0],-n[1]],[Math.SQRT1_2*(n[0]+u[0]),Math.SQRT1_2*(n[1]+u[1])],[Math.SQRT1_2*(n[0]-u[0]),Math.SQRT1_2*(n[1]-u[1])],
        [-Math.SQRT1_2*(n[0]+u[0]),-Math.SQRT1_2*(n[1]+u[1])],[-Math.SQRT1_2*(n[0]-u[0]),-Math.SQRT1_2*(n[1]-u[1])]])
        for(const distance of [22,28,34,42,50])far.push({dx:dx*distance,dy:dy*distance,distance});
      fallbacks.push({pointX:anchor[0],pointY:anchor[1],centerX:anchor[0],centerY:anchor[1],candidates:far,
        ownerSegment:{a:[anchor[0]-6*u[0],anchor[1]-6*u[1]],b:[anchor[0]+6*u[0],anchor[1]+6*u[1]]}});
    }
    const first=fallbacks[0];
    labels.push({key:`curve-${one.id}`,role:'curve',curveId:one.id,text:one.label,
      ownerSegment:first.ownerSegment,pointX:first.pointX,pointY:first.pointY,centerX:first.centerX,centerY:first.centerY,candidates:[],fallbacks});
  }
  labels.push(...segmentMeasureLabels(plan,model,layout,segmentLabelCounts));
  return {schemaVersion:SPEC_VERSION,size:{width,height},prims,labels,layout:{
    scale:layout.scale,origin:{x:layout.px(0),y:layout.py(0)},rect:layout.rect},model:{conic:curveList.map(one=>one.kind).join('+')}};
}

function printPrim(prim){
  const data=Object.entries(prim.data??{}).map(([key,value])=>` data-${key}="${esc(value)}"`).join('');
  const head=`id="${prim.id}" data-role="${prim.role}"${data}`,style=STYLE[prim.cls];
  let tag;
  switch(prim.t){
    case 'line':tag=`<line ${head} x1="${px2(prim.x1)}" y1="${px2(prim.y1)}" x2="${px2(prim.x2)}" y2="${px2(prim.y2)}" ${style}/>`;break;
    case 'ellipse':tag=`<ellipse ${head} cx="${px2(prim.cx)}" cy="${px2(prim.cy)}" rx="${px2(prim.rx)}" ry="${px2(prim.ry)}" ${style}/>`;break;
    case 'path':tag=`<path ${head} d="${prim.runs.map(run=>run.map(([x,y],index)=>`${index?'L':'M'}${px2(x)} ${px2(y)}`).join(' ')).join(' ')}" ${style}/>`;break;
    case 'polyline':tag=`<polyline ${head} points="${prim.points.map(([x,y])=>px2(x)+','+px2(y)).join(' ')}" ${style}/>`;break;
    case 'circle':tag=`<circle ${head} cx="${px2(prim.cx)}" cy="${px2(prim.cy)}" r="${px2(prim.r)}" ${style}/>`;break;
    case 'polygon':tag=`<polygon ${head} points="${prim.points.map(([x,y])=>px2(x)+','+px2(y)).join(' ')}" fill="${prim.fill}" stroke="none"/>`;break;
    default:throw Error('ELLIPSE_PRIMITIVE_UNKNOWN');
  }
  return `<g data-layer="${prim.layer}">${tag}</g>`;
}

// The browser reads a curve path as a sampled polyline whose chords cut each corner of the printed path by a few hundredths of a pixel, so a name leader that comes from the inside of a
// bend (a parabola name whose leader meets the arm from the opening: 26 복성고 2mid Q12) and ends exactly on the stroke crosses such a chord and fails as
// LEADER_CROSSING:leader-curve-<id>:curve-<id>.  composeEllipseFigure retries once with curveLeaderStop: the leader then ends that many pixels short of the curve (the observer allows 0.9 px
// between the leader end and the curve, the 0.9 px line still touches the 1.5 px stroke).  A figure that passes the first time keeps its bytes.
export const CURVE_LEADER_STOP=0.4;
export function stopCurveLeaderShort(leader,stop=CURVE_LEADER_STOP){
  const dx=leader.b[0]-leader.a[0],dy=leader.b[1]-leader.a[1],length=Math.hypot(dx,dy);
  if(!(length>8+stop))return leader;
  return {...leader,b:[leader.b[0]-dx/length*stop,leader.b[1]-dy/length*stop]};
}

export async function renderEllipseSvg({plan,model,identity,typographyPolicy,stopCurveLeaders=false,room,degrade}){
  if(!typographyPolicy||!Number.isFinite(typographyPolicy.baseFontPx)||!(typographyPolicy.displayScale>0))throw new Stop('TYPOGRAPHY_POLICY_INVALID');
  const spec=ellipseFigureSpec(plan,model);
  const font=typographyPolicy.baseFontPx,typeset=typesetter(),prepared=[];
  for(const label of spec.labels){
    let fragment;
    try{fragment=typeset({id:label.key,owner:`ellipse-${label.key}`,factRole:'DERIVED_INTERMEDIATE',fontPx:font,
      panelId:'ellipse-figure',kind:'MATH',tex:label.text},identity);}
    catch(error){if(!isDomainCode(error))throw error;throw new Stop('ELLIPSE_TYPESET_ERROR',{labelId:label.key,code:error.message});}
    prepared.push({...label,width:fragment.intrinsic.width,height:fragment.intrinsic.height,fragment});
  }
  const placed=placeLabels(prepared,layoutOf(model),ellipseLabelObstacles(spec,room),{room,degrade});
  const {width,height}=spec.size;
  let body=`<rect width="${width}" height="${height}" fill="#fff"/>`;
  const accessible=plan.accessibilityDescription!==undefined;
  const scopedLabels=accessible&&!model.arch;
  function labelId(item){
    const needsPrefix=(scopedLabels&&item.role!=='measure')||(model.arch&&item.role==='point');
    return needsPrefix?'label-'+item.key:item.key;
  }
  for(const prim of [...spec.prims].sort((a,b)=>a.layer-b.layer))body+=printPrim(prim);
  const lineage={planSha256:objectSha(plan),modelSha256:objectSha(model),typographyPolicySha256:objectSha(typographyPolicy),
    specSha256:null,fragmentSha256s:{},svgSha256:null,staticAuditSha256:null,renderedLayoutSha256:null};
  lineage.specSha256=objectSha(spec);
  for(const item of placed)if(item.leader){
    if(stopCurveLeaders&&item.role==='curve')item.leader=stopCurveLeaderShort(item.leader);
    const ownerAttr=item.role==='point'?`data-owner-point="${esc(item.pointId)}"`:item.role==='line'?`data-owner-line="${esc(item.lineId)}"`:item.role==='curve'?`data-owner-curve="${esc(item.curveId)}"`:`data-owner-segment="${item.segmentId}"`;
    const ownerLabel=scopedLabels?labelId(item):item.key;
    body+=`<g data-layer="50"><line id="leader-${item.key}" data-role="leader" data-owner-label="${ownerLabel}" ${ownerAttr} data-label="${item.key}" stroke="#555" stroke-width="0.9" fill="none" x1="${r6(item.leader.a[0])}" y1="${r6(item.leader.a[1])}" x2="${r6(item.leader.b[0])}" y2="${r6(item.leader.b[1])}"/></g>`;
  }
  for(const item of placed){
    const box=item.box;
    const extra=item.role==='point'?` data-point="${esc(item.pointId)}"`:item.role==='line'?` data-line="${esc(item.lineId)}"`:item.role==='curve'?` data-curve-id="${esc(item.curveId)}"`:` data-segment="${esc(item.segmentId)}"`;
    const role=item.role==='point'?'point':item.role==='line'?'line':item.role==='curve'?'curve':'measure';
    body+=`<g data-layer="90"><g id="${labelId(item)}" data-label-kind="COORDINATE_LABEL" data-label-role="${role}" data-priority="0" data-font-px="${font}" data-owner="ellipse-${item.key}"${extra} data-tex="${esc(item.text)}" data-fragment-sha="${item.fragment.fragmentSha256}" data-box="${r6(box.x)},${r6(box.y)},${r6(box.width)},${r6(box.height)}" transform="translate(${r6(box.x)} ${r6(box.y)})">${item.fragment.svg}</g></g>`;
    lineage.fragmentSha256s[item.key]=item.fragment.fragmentSha256;
  }
  const names=accessible||model.arch?`<title id="visual-title">${esc(plan.caption??'포물선 모양 조형물')}</title><desc id="visual-desc">${esc(plan.accessibilityDescription??'포물선 호의 양 끝은 지면에 닿고, 지면에서 시작하는 선분은 호에 접한다.')}</desc>`:'';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet" role="img"${names?' aria-labelledby="visual-title visual-desc"':''} data-ellipse-figure="${FIGURE_CAPABILITY}" ${model.mode==='CONIC'?`data-conic="${(model.conic?[model.conic]:model.conics).map(one=>one.kind).join('+')}"`:`data-major-axis="${model.majorAxis}"`} data-publication-profile="fragment-publication-spike-v1" data-safe-margin="6" style="max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round">${names}${body}</svg>`;
  lineage.svgSha256=bytesSha(Buffer.from(svg,'utf8'));
  return {status:'RENDERED',svg,lineage,spec};
}

export async function auditEllipseSvg({plan,svg}){
  let response;
  try{response=await pythonWorker({ellipsePlan:plan,svg},{script:OBSERVER_SCRIPT,timeoutMs:30000});}
  catch(error){throw new Stop('WORKER_ERROR',{stage:'ellipseAudit',code:String(error?.message??error)});}
  if(response?.status!=='OK')throw new Stop('WORKER_ERROR',{stage:'ellipseAudit',code:response?.result?.code??null});
  return response.result;
}

// Every drawn stroke a point name must stay clear of: the curve, the axes, the segments, the tangent
// lines and the polygon edges (the Archive rendered-layout audit reads each of them as geometry).
export function ellipseLabelObstacles(spec,room){
  const curve=[];
  for(const prim of spec.prims.filter(prim=>prim.role==='ellipse')){
    curve.push(...ellipseSamples(prim.cx,prim.cy,prim.rx,prim.ry));
  }
  const segments=[];
  for(const prim of spec.prims){
    if(prim.role==='segment'||prim.role==='axis'||prim.role==='line')segments.push({a:[prim.x1,prim.y1],b:[prim.x2,prim.y2]});
    if(prim.role==='right-angle')for(let index=1;index<prim.points.length;index++)segments.push({a:prim.points[index-1],b:prim.points[index]});
    if(prim.role==='curve')for(const run of prim.runs)for(let index=0;index<run.length;index++){
      curve.push(run[index]);
      if(index===0)continue;
      // a sample every ~1.5 px so a label box cannot slip between two vertices of the path
      const [x0,y0]=run[index-1],[x1,y1]=run[index],steps=Math.ceil(Math.hypot(x1-x0,y1-y0)/1.5);
      for(let step=1;step<steps;step++)curve.push([x0+(x1-x0)*step/steps,y0+(y1-y0)*step/steps]);
    }
    if(room&&prim.role==='axis-head')prim.points.forEach((start,index)=>{   // label-room: a leader must not cross an axis arrow head either (the rendered check refuses it)
      const end=prim.points[(index+1)%prim.points.length];segments.push({a:start,b:end});
    });
    if(prim.role==='polygon')prim.points.forEach((start,index)=>{
      const end=prim.points[(index+1)%prim.points.length];segments.push({a:start,b:end});
    });
  }
  return {
    points:spec.prims.filter(prim=>prim.role==='point').map(prim=>({key:prim.data.point,x:prim.cx,y:prim.cy})),
    curve,
    segments
  };
}

// room 'LEADER' / degrade (label-room.mjs): see the set and stat composers.
export async function composeEllipseFigure({plan,model,identity,typographyPolicy,browser,room,degrade}){
  const lineage={planSha256:null,modelSha256:null,typographyPolicySha256:null,specSha256:null,fragmentSha256s:null,
    svgSha256:null,staticAuditSha256:null,renderedLayoutSha256:null};
  const state={svg:null,staticAudit:{status:'NOT_RUN'},renderedLayout:{status:'NOT_RUN'}};
  const outcome=(status,detail=null)=>({schemaVersion:status==='COMPOSED'?'construction-candidate-svg-v1':SVG_VERSION,
    status,detail,svg:status==='COMPOSED'||status==='BEST_EFFORT'?state.svg:null,lineage:{...lineage},staticAudit:state.staticAudit,
    renderedLayout:state.renderedLayout,layoutRepairs:[],productionAuthorized:false});
  let ownBrowser=null;
  try{
    // One pass renders, audits and measures the figure.  A browser LEADER_CROSSING on a curve-name leader is a grazing end on a corner of the sampled path, so the figure is
    // composed once more with its curve leaders ended short of the stroke (stopCurveLeaders); every other outcome, and a figure that passes the first time, is as before.
    const pass=async stopCurveLeaders=>{
    const rendered=await renderEllipseSvg({plan,model,identity,typographyPolicy,stopCurveLeaders,room,degrade});
    Object.assign(lineage,rendered.lineage);state.svg=rendered.svg;
    let audit;
    try{audit=await auditEllipseSvg({plan,svg:rendered.svg});}
    catch(error){
      if(!(error instanceof Stop))throw error;
      if(degrade){degrade.observed('static-audit',[error.status]);return outcome('BEST_EFFORT',{degrees:degrade.items});}
      return outcome('ELLIPSE_FIGURE_STATIC_AUDIT_FAIL',{code:error.status,detail:error.detail});
    }
    lineage.staticAuditSha256=objectSha(audit);
    const errors=[...(audit.errors??[])];
    if(audit.status==='PASS'&&audit.finalSvgSha256!==lineage.svgSha256)errors.push('STATIC_AUDIT_SVG_BYTES_MISMATCH');
    state.staticAudit={status:audit.status==='PASS'&&!errors.length?'PASS':'FAIL',errors};
    if(state.staticAudit.status!=='PASS'){if(degrade){degrade.observed('static-audit',errors);return outcome('BEST_EFFORT',{degrees:degrade.items});}return outcome('ELLIPSE_FIGURE_STATIC_AUDIT_FAIL',{errors});}
    const {width,height}=rendered.spec.size;
    const display={width:width*typographyPolicy.displayScale,height:height*typographyPolicy.displayScale};
    const page=await (browser??(ownBrowser??=await launchBrowser())).newPage({viewport:{width:Math.max(1,Math.ceil(display.width)),height:Math.max(1,Math.ceil(display.height))}});
    let layout;
    try{layout=analyzeRenderedLayout(await captureAtDisplaySize(page,rendered.svg,display,{publicationViewport:PUBLICATION_VIEWPORT}));}
    finally{await page.close();}
    lineage.renderedLayoutSha256=objectSha({svgSha256:lineage.svgSha256,layout});
    state.renderedLayout={status:layout.status,display,errors:layout.errors,...(layout.displayTextBelow11px?{displayTextBelow11px:true,displayTextBelow11pxLabelCount:layout.displayTextBelow11pxLabelCount}:{})};
    // Score gate acceptance (off unless a scored re-render turned it on): noteCandidate() answers true when the violations score PASS, and the figure then goes on to the archive capture.
    // A best-effort pass (R1-2 degrade) never reaches noteCandidate: its figure is already a deliberate second best.
    const scoredAccepted=layout.status!=='PASS'&&!degrade&&noteCandidate({site:'figure',svg:rendered.svg,violations:layout.violations,errors:layout.errors});
    if(layout.status!=='PASS'&&!scoredAccepted){if(degrade){degrade.observed('rendered-layout',layout.errors);return outcome('BEST_EFFORT',{degrees:degrade.items});}return outcome('ELLIPSE_FIGURE_RENDERED_LAYOUT_FAIL',{errors:layout.errors});}
    return degrade?outcome('BEST_EFFORT',{degrees:degrade.items}):outcome('COMPOSED');
    };
    const first=await pass(false);
    if(first.status==='ELLIPSE_FIGURE_RENDERED_LAYOUT_FAIL'&&first.detail.errors.some(code=>/^LEADER_CROSSING:leader-curve-/.test(code)))return await pass(true);
    return first;
  }catch(error){
    if(!(error instanceof Stop))throw error;
    return outcome(error.status,error.detail);
  }finally{if(ownBrowser)await ownBrowser.close();}
}
