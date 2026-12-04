// Plane-figure marks (middle-school stage 1): angle arcs, equal-length ticks, parallel arrows, segment expression labels, highlighted circle arcs.
// A plan's `planeMarks` is the author's statement of facts the figure shows; this module checks each statement against the model's points
// (the SymPy snapshot) and turns it into visual-engine objects. The independent check of the FINAL SVG is plane-marks-observer-worker.py,
// which recomputes every fact from the Cindy peer's points and from the drawn primitives.
// The marks also work on a coordinate construction plan (SOURCE_COORDINATES with axes): the same facts, drawn on the same source frame.
import {selectDimensionOutline} from './dimension-figure-boundary.mjs';
import {prepareDimensionBoundary,exteriorDimensionSide} from './dimension-boundary.mjs';
import {regionSpec,regionPointRefs} from './plane-regions.mjs';
import {isPaletteName} from './palette.mjs';
import {vectorTipIds,vectorArrows,checkVectorFacts} from './plane-vectors.mjs';
export const PLANE_RECIPE='PLANE_FIGURE_v1';
export const isPlaneFigure=plan=>plan?.mathPlan?.realization?.recipeId===PLANE_RECIPE;
export const COORDINATE_RECIPE='SOURCE_COORDINATE_AXES_v1';
export const isCoordinateFigure=(plan,model)=>plan?.mathPlan?.realization?.recipeId===COORDINATE_RECIPE&&model?.coordinateMode==='SOURCE_COORDINATES';
export const planeMarksAllowed=(plan,model)=>isPlaneFigure(plan)||isCoordinateFigure(plan,model);
// hiddenPointStyle "NONE" (a plane figure or a coordinate figure with axes): the points listed in hiddenPointNames are drawn with no dot and no name.
// The independent observer is told these ids from the PLAN, never from the engine, and expects no marker at them (every other point must keep its dot).
// A coordinate figure is recognised by its recipe here; phase2 also checks the model's coordinate mode and refuses the style on any other figure.
// `unmarkedPointNames` (with the default style) picks single hidden points that get no dot, the others keeping theirs (the four read points of a coordinate
// figure keep their dots while the feet of the perpendiculars that only guide the dashed segments draw none).
export const unmarkedPointIds=plan=>{
  if(!(isPlaneFigure(plan)||plan?.mathPlan?.realization?.recipeId===COORDINATE_RECIPE))return [];
  // (G3) the point that ends a vector arrow and starts none is drawn without its dot (the dot would cover the arrow head)
  const base=plan?.hiddenPointStyle==='NONE'?(Array.isArray(plan.hiddenPointNames)?[...plan.hiddenPointNames]:[]):(Array.isArray(plan?.unmarkedPointNames)?[...plan.unmarkedPointNames]:[]);
  return [...new Set([...base,...vectorTipIds(plan)])];
};
// Texts of a plan that write point names (caption and the labels of marks/lengths), for the check that a nameless point is never named in text.
export function planNameTexts(plan,exceptPointId){
  const out=[],add=value=>{if(typeof value==='string')out.push(value);else if(value&&typeof value==='object'&&!Array.isArray(value)){add(value.text);add(value.math);}};
  add(plan?.caption);
  const marks=plan?.planeMarks&&typeof plan.planeMarks==='object'?plan.planeMarks:{};
  for(const row of Array.isArray(marks.angles)?marks.angles:[])add(row?.label);
  for(const row of Array.isArray(marks.arcs)?marks.arcs:[])add(row?.label);
  for(const row of Array.isArray(marks.regions)?marks.regions:[])add(row?.label);
  for(const row of Array.isArray(marks.expressionLabels)?marks.expressionLabels:[])add(row?.text);
  for(const row of Array.isArray(marks.dimensions)?marks.dimensions:[])add(row?.label);
  for(const row of Array.isArray(marks.pathLabels)?marks.pathLabels:[])add(row?.label);
  for(const callout of Array.isArray(marks.callouts)?marks.callouts:[]){   // E37: the texts a callout's own marks write
    for(const row of Array.isArray(callout?.dimensions)?callout.dimensions:[])add(row?.label);
    for(const row of Array.isArray(callout?.marks?.expressionLabels)?callout.marks.expressionLabels:[])add(row?.text);
    for(const row of Array.isArray(callout?.angles)?callout.angles:[])add(row?.label);
  }
  // A free text label anchored AT a point (at: its id) is how the figure writes that point's own label (P(a,b) beside P): it never counts against that point.
  for(const row of Array.isArray(marks.textLabels)?marks.textLabels:[])if(!(typeof row?.at==='string'&&row.at===exceptPointId))add(row?.text);
  for(const row of Array.isArray(plan?.scalarLabels)?plan.scalarLabels:[]){add(row?.prefix);add(row?.unit);}
  return out;
}
/** True when `text` writes the point id as a name (a capital letter run such as AB or an id beside non-letters); TeX commands such as \angle are ignored. */
export function textNamesPoint(text,id){
  const plain=String(text).replace(/\\[A-Za-z]+/gu,' ');
  const escaped=id.replace(/[.*+?^${}()|[\]\\]/gu,'\\$&');
  return new RegExp('(?<![a-z0-9_])'+escaped+"(?![a-z0-9_\u2032\u2033'])",'u').test(plain);
}
export const ANGLE_TOLERANCE_DEGREES=0.5;
const ID=/^[A-Za-z][A-Za-z0-9_-]{0,31}$/;
// The anchor of a segment's expression label and the other anchors the layout may try (data coordinates), from its labelAt: START / MID / END or a fraction
// 0..1 from the segment's first end. `band` is the part of the segment a stated labelAt keeps the label in (the wide search of the layout stays inside it).
export function segmentLabelSite(row,p,q){
  const at=row.labelAt;
  if(at!==undefined&&!['START','MID','END'].includes(at)&&!(typeof at==='number'&&Number.isFinite(at)&&at>=0&&at<=1))throw Error('SEGMENT_LABEL_AT_INVALID:'+row.id);
  const lerp=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
  if(typeof at==='number'){
    const near=[.1,-.1,.2,-.2].map(step=>Math.min(.95,Math.max(.05,at+step)));
    return {at:lerp(at),others:near.map(lerp),band:[Math.max(0,at-.2),Math.min(1,at+.2)]};
  }
  const mid=at==='START'?lerp(0):at==='END'?lerp(1):[(p[0]+q[0])/2,(p[1]+q[1])/2];
  const others=(at==='START'?[0.06,0.15,0.3]:at==='END'?[0.94,0.85,0.7]:[0.3,0.7]).map(lerp);
  return {at:mid,others,band:at==='START'?[0,.25]:at==='END'?[.75,1]:null};
}
const KEYS={planeMarks:['dimensionBoundary','angles','equalLengths','parallels','expressionLabels','arcs','traces','regions','facts','dimensions','pathLabels','textLabels','angleSums','commonSides','quadrants','callouts','vectors','vectorOps','equalAreas','equalAngles','segmentColors','lineColors','pointRings'],
  equalAngles:['angles','color','fillColor'],segmentColors:['segments','color'],lineColors:['lines','color'],
  quadrants:['id','quadrant','label','fill','factRole'],textLabels:['id','at','text','labelKind','labelWeight','anchor','factRole'],angleSums:['id','angles','label','at','anchor','factRole'],commonSides:['id','segment','text','labelWeight','labelAt','factRole'],
  dimensions:['id','from','to','label','labelKind','labelWeight','unit','side','style','offset','offsetPx','extension','crossArcs','value','factRole','boundaryLoop','labelPlacement'],
  pathLabels:['id','points','label','labelKind','labelWeight','unit','value','factRole','closed','anchor','side','leader'],
  angles:['id','refs','side','arcs','ring','style','value','label','labelKind','labelPlacement','equalGroup','emphasisGroup','factRole','noLabel','straight','over','arcScale','angleDimension','color','fillColor'],
  equalLengths:['id','count','segments','pathMark','markStyle','color'],parallels:['id','count','segments','lines','color'],
  expressionLabels:['id','ownerSegment','text','factRole','labelKind','labelWeight','unit','labelAt','ownership','side'],
  arcs:['id','circle','center','from','to','side','label','labelKind','labelWeight','unit','labelPlacement','highlight','factRole','color','dashed','openEnds'],
  traces:['id','center','radius','through','spanDeg','span','labelAt','label','labelKind','labelWeight','unit','factRole'],
  facts:['kind','circle','points','center','contact','tangent']};
const FACT_ROLES=['GIVEN','DERIVED_INTERMEDIATE','CONCLUSION'];
// emphasisGroup (angles): angles of one group draw their arcs in one colour (group 1 red, 2 blue, 3 green), so an angle that belongs to two relations
// (a pair of corresponding angles AND a pair of vertical angles) shows which relation each arc belongs to; equalGroup (the arc count) is independent of it.
export const ANGLE_EMPHASIS_GROUPS=3;
export const ANGLE_LABEL_PLACEMENTS=['AUTO','LEADER'];
export const ARC_LABEL_PLACEMENTS=['AUTO','LEADER'];
export const EQUAL_PATH_MARKS=['AUTO','TICK','BRACKET'];
// labelWeight MATH (E32, opt-in): a plain-text label (labelKind TEXT) is drawn in the weight of the math labels beside it; without it a TEXT label keeps its thin face
export const LABEL_WEIGHTS=['MATH'];
// pathLabels[].anchor / side (E37): where along the path the label's leader starts (START = near the first point, END = near the last, or a fraction 0 < t < 1 of the path's length) and
// on which side of the path, walking from the first point to the last, the label stands (LEFT or RIGHT as the page shows it). Neither is for a closed (perimeter) label.
export const PATH_LABEL_ANCHORS={START:0.15,END:0.85};
export const PATH_LABEL_SIDES=['LEFT','RIGHT'];
export const pathLabelAnchorFraction=anchor=>typeof anchor==='string'&&Object.hasOwn(PATH_LABEL_ANCHORS,anchor)?PATH_LABEL_ANCHORS[anchor]:(typeof anchor==='number'&&Number.isFinite(anchor)&&anchor>0&&anchor<1?anchor:null);
const weightOf=(row,kind,where)=>{
  if(row.labelWeight===undefined)return {};
  if(!LABEL_WEIGHTS.includes(row.labelWeight)||kind!=='TEXT')bad('MARK_LABEL_WEIGHT_INVALID:'+where+':'+row.id);
  return {labelWeight:'MATH'};
};
// markStyle (E32): TICK (default, 1 to 3 ticks) or CIRCLE (1 or 2 small open circles on the segment); groups are told apart by style and count, so five or six equal groups fit
export const EQUAL_MARK_STYLES=['TICK','CIRCLE'];
export const TRACE_JOIN_MAX_DEGREES=300;   // a joined trace arc (the stated intersections plus spanDeg) may sweep at most this far round its centre
// A label's `unit` (cm, m, mm) is written after a MATH label's expression; a TEXT label is plain Korean text and takes none.
// (P-C) length, mass, volume, time, speed and area/volume powers: the units a textbook length or value label carries. The list only grew (cm m mm kg were all there was); the code for a unit not in it is unchanged.
export const LABEL_UNITS=['cm','m','mm','km','kg','g','mg','mL','L','dL','s','min','h','ha','km/h','m/s','cm/s','m/min','cm^2','m^2','mm^2','km^2','cm^3','m^3','mm^3'];
const bad=code=>{throw Error(code);};
const keysOk=(row,allowed,where)=>{for(const key of Object.keys(row))if(!allowed.includes(key))bad('MARK_FIELD_UNKNOWN:'+where+'.'+key);};
const numberOf=value=>{const n=typeof value==='string'&&value.trim()!==''?Number(value):value;return typeof n==='number'&&Number.isFinite(n)?n:null;};
const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]];
const norm=v=>Math.hypot(v[0],v[1]);
export function angleBetween(a,v,c){
  const u=sub(a,v),w=sub(c,v),nu=norm(u),nw=norm(w);
  if(nu<=1e-12||nw<=1e-12)return null;
  return Math.acos(Math.max(-1,Math.min(1,(u[0]*w[0]+u[1]*w[1])/(nu*nw))))*180/Math.PI;
}
const list=(value,where)=>{if(value===undefined)return [];if(!Array.isArray(value))bad('MARK_FIELD_INVALID:'+where);return value;};

// ---- free text labels (E30) -------------------------------------------------------------------------------------------------------------------
// planeMarks.textLabels:[{id,at,text,labelKind?,anchor?,factRole?}] writes a short label that no segment, angle or region owns: a quadrant name such as 제2사분면 at a
// source coordinate, the sign condition a>0, b<0, the label P(a,b) beside a point, the coordinates (-1,0) of a point the figure leaves unnamed.
// `at` is a source coordinate [x,y] (the label is centred there, anchor CENTER) or the id of a displayed point (the label stands beside it, on the side `anchor` names, or on the
// first free side without one). labelKind TEXT writes plain Korean text, MATH a formula; without labelKind a text with a Hangul syllable is TEXT, any other MATH.
export const TEXT_LABEL_ANCHORS=['CENTER','N','NE','E','SE','S','SW','W','NW'];
export const TEXT_LABEL_HANGUL=/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/u;
// (P-C) the relation, sign and figure characters a math label may carry (the serialization reads them all): added to the letters, digits and signs it always took.
export const TEXT_LABEL_MATH=/^[A-Za-z0-9 (),<>=+\-.\u00B0\u2248\u2245\u223D\u2261\u22A5\u2225\u2264\u2265\u2260\u00B1\u00D7\u00F7:%\u00B2\u00B3\u2220\u25B3\u25A1]{1,40}$/;
// (G3) A vector name inside a MATH label: vec(a) (one lower-case letter) or vec(AB) (two capital letters, each a point of the figure) is the only place a label may name a vector;
// the engine turns it into \vec{a} / \overrightarrow{AB}. A backslash or dollar sign written directly stays refused. Returns null, or the error code for the first bad name.
export function vectorLabelIssue(text,hasPoint){
  const source=String(text);
  if(!/(?<![A-Za-z])vec\s*\(/.test(source))return null;
  const names=[...source.matchAll(/(?<![A-Za-z])vec\(([^()]*)\)/g)];
  if(names.length!==(source.match(/(?<![A-Za-z])vec\s*\(/g)||[]).length)return 'VECTOR_LABEL_INVALID';
  for(const [,name] of names){
    if(!/^(?:[a-z]|[A-Z]{2})$/.test(name))return 'VECTOR_LABEL_INVALID';
    if(name.length===2&&!(name[0]!==name[1]&&[...name].every(ch=>hasPoint(ch))))return name[0]===name[1]?'VECTOR_LABEL_INVALID':'VECTOR_LABEL_UNKNOWN_POINT';
  }
  return null;
}
/**
 * (P-C) A label with a Hangul word and no labelKind (and no unit) in expressionLabels, dimensions, pathLabels or arcs is a plain-text label: the plan did not say MATH, and a math typesetter cannot
 * draw Hangul, so the old answer was a refusal (KOREAN_WORD_NEEDS_TEXT_LABEL). Returns the same plan object when no row changes; only rows that were refused before change.
 */
export function defaultHangulLabelKinds(plan){
  const marks=plan?.planeMarks;
  if(!marks||typeof marks!=='object')return plan;
  const fields={expressionLabels:'text',dimensions:'label',pathLabels:'label',arcs:'label'};
  let changed=false;const next={...marks};
  for(const [name,key] of Object.entries(fields)){
    if(!Array.isArray(marks[name]))continue;
    next[name]=marks[name].map(row=>{
      if(!row||typeof row!=='object'||row.labelKind!==undefined||row.unit!==undefined||typeof row[key]!=='string'||!TEXT_LABEL_HANGUL.test(row[key]))return row;
      changed=true;return {...row,labelKind:'TEXT'};
    });
  }
  return changed?{...plan,planeMarks:next}:plan;
}
export const textLabelKind=row=>row?.labelKind??(TEXT_LABEL_HANGUL.test(String(row?.text??''))?'TEXT':'MATH');
const PI_IN_LABEL=/(?<![A-Za-z])pi(?![A-Za-z])|\u03c0/u;   // pi or the letter π in a label
export const TEXT_LABEL_FUNCTIONS=/(?<![A-Za-z])(?:sqrt|abs|log|logb|ln|exp|sin|cos|tan|pi)(?![A-Za-z])/;
/** An angle value as the sum label writes it: 15, 37.5 (at most six decimals, no trailing zeros). */
export const angleNumberText=value=>String(Number(Number(value).toFixed(6)));
export const angleSumText=(a,b)=>angleNumberText(a)+'\u00B0+'+angleNumberText(b)+'\u00B0='+angleNumberText(a+b)+'\u00B0';
const TEXT_LABEL_COORDINATE=/^[A-Za-z]?\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)$/;
/** The model coordinates a textLabels row stands at, when `at` is a source coordinate pair (a point id adds no frame extent: the point is already in the frame). */
export function textLabelExtentPoints(plan){
  const rows=[...(Array.isArray(plan?.planeMarks?.textLabels)?plan.planeMarks.textLabels:[]),...(Array.isArray(plan?.planeMarks?.angleSums)?plan.planeMarks.angleSums:[])],out=[];
  for(const row of rows)if(Array.isArray(row?.at)&&row.at.length===2&&row.at.every(v=>typeof v==='number'&&Number.isFinite(v)))out.push([row.at[0],row.at[1]]);
  return out;
}

// ---- dimension lines (E7) --------------------------------------------------------------------------------------------------------------------
// planeMarks.dimensions:[{id,from,to,label,labelKind?,unit?,side,style?,offset?,value?,factRole?}] writes a length between two displayed points on a line
// parallel to them, on one screen side (ABOVE, BELOW, LEFT, RIGHT: the perpendicular that points that way), as a bar (default), arrows or a brace.
export const DIMENSION_SIDES=['ABOVE','BELOW','LEFT','RIGHT'];
export const DIMENSION_STYLES=['BAR','ARROW','BRACE','INLINE','CURVE'];
export const DIMENSION_FIRST_PX=24,DIMENSION_STEP_PX=44;   // the same px distances as the engine draws (the independent observer keeps its own copy)
// Length curve (style CURVE): a thin dashed circular arc between the two points that bulges out to one side, stopping a little short of both, with the label beyond
// its top. Its bulge (sagitta) is the tier distance, but at least 0.12 and at most 0.3 of the length, so a long side bulges in proportion and a short one never
// becomes a half circle. `side` may be "AUTO" (the default for CURVE): the side whose arc crosses fewer drawn segments and circles, then the side with more free
// room in front of the middle of the two points (up to 0.6 of the length), then the side away from the middle of the figure's points, then up, then left.
export const DIMENSION_CURVE_MIN_RATIO=0.12,DIMENSION_CURVE_MAX_RATIO=0.3;
export const dimensionCurveSagitta=(dist,length)=>Math.min(Math.max(dist,DIMENSION_CURVE_MIN_RATIO*length),DIMENSION_CURVE_MAX_RATIO*length);
const DIMENSION_CURVE_ROOM=0.6;   // AUTO side: a side with this many lengths of free room along the normal counts as fully roomy
const dimensionSideAuto=row=>!!row&&typeof row==='object'&&(row.boundaryLoop!==undefined||row.side==='AUTO'||(row.side===undefined&&row.style==='CURVE'));
export const hasAutoDimensionSide=plan=>Object.hasOwn(plan?.planeMarks??{},'dimensionBoundary')||(Array.isArray(plan?.planeMarks?.dimensions)?plan.planeMarks.dimensions:[]).some(dimensionSideAuto);
const MODEL_SIDE_VECTORS=[['ABOVE',[0,1]],['BELOW',[0,-1]],['LEFT',[-1,0]],['RIGHT',[1,0]]];   // model y points up (the screen's ABOVE)
const properCross=(p,q,r,s)=>{
  const o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const d1=o(r,s,p),d2=o(r,s,q),d3=o(p,q,r),d4=o(p,q,s);
  return ((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0));
};
/** The arc of a length curve from a to b bulging along the unit normal n by the sagitta h, as sampled points (model or screen coordinates alike), its ends
 *  trimmed by `trim` (a length along the arc) at both points. */
export function dimensionCurvePoints(a,b,n,h,trim=0,samples=48){
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]),R=(length*length/4+h*h)/(2*h),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],c=[mid[0]-n[0]*(R-h),mid[1]-n[1]*(R-h)];
  const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
  const t0=Math.atan2(a[1]-c[1],a[0]-c[0]),apex=Math.atan2(mid[1]+n[1]*h-c[1],mid[0]+n[0]*h-c[0]);
  // the sweep goes through the apex: of the two ways round, the one whose middle is the apex
  let sweep=wrap(Math.atan2(b[1]-c[1],b[0]-c[0])-t0);
  if(Math.abs(wrap(t0+sweep/2-apex))>1e-6)sweep-=Math.sign(sweep)*2*Math.PI;
  const cut=Math.sign(sweep)*Math.min(trim/R,Math.abs(sweep)/4),from=t0+cut,span=sweep-2*cut;
  return Array.from({length:samples+1},(_,i)=>[c[0]+R*Math.cos(from+span*i/samples),c[1]+R*Math.sin(from+span*i/samples)]);
}
function autoDimensionSide(a,b,plan,points,model,row){
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/length,(b[1]-a[1])/length],mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const segments=(plan.displaySegments||[]).map(s=>(Array.isArray(s?.refs)?s.refs:[]).map(id=>points[id]?.approximation)).filter(e=>e.length===2&&e[0]&&e[1]);
  // the circles drawn: the listed ones, or every model circle when none is listed (an SSS realization draws none: its circles are construction aids)
  const circleIds=plan.mathPlan?.realization?.recipeId==='SSS_POSITIVE_SIDE_v1'?[]:Array.isArray(plan.displayCircles)?plan.displayCircles:Object.keys(model?.circles||{});
  const circles=circleIds.map(id=>model?.circles?.[id]?.approximation).filter(c=>Array.isArray(c)&&c.length===3&&c.every(Number.isFinite));
  const all=Object.values(points).map(p=>p?.approximation).filter(Array.isArray),centroid=all.length?[all.reduce((s,p)=>s+p[0],0)/all.length,all.reduce((s,p)=>s+p[1],0)/all.length]:mid;
  // the arc's bulge in model units, from an estimate of the px scale (the figure and its circles fill about 0.8 of the canvas; the frame is not known yet)
  const xs=[...all.map(p=>p[0]),...circles.flatMap(([cx,_cy,r])=>[cx-r,cx+r])],ys=[...all.map(p=>p[1]),...circles.flatMap(([_cx,cy,r])=>[cy-r,cy+r])];
  const canvas=plan.coordinateCanvas??{width:384,height:320},span=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),length);
  const pxPerUnit=0.8*Math.min(canvas.width,canvas.height)/span,style=row?.style??'BAR',tier=Number.isInteger(row?.offset)?row.offset:1;
  const sagitta=(style==='CURVE'?dimensionCurveSagitta(dimensionDistance(style,tier,row?.offsetPx),length*pxPerUnit):dimensionDistance(style,tier,row?.offsetPx))/pxPerUnit;
  const score=n=>{
    const curve=style==='CURVE'?dimensionCurvePoints(a,b,n,sagitta,0.04*length,24):[a,[a[0]+n[0]*sagitta,a[1]+n[1]*sagitta],[b[0]+n[0]*sagitta,b[1]+n[1]*sagitta],b];let crossings=0;
    for(const [p,q] of segments)for(let i=1;i<curve.length;i++)if(properCross(curve[i-1],curve[i],p,q))crossings++;
    for(const [cx,cy,r] of circles)for(let i=1;i<curve.length;i++)if((Math.hypot(curve[i-1][0]-cx,curve[i-1][1]-cy)-r)*(Math.hypot(curve[i][0]-cx,curve[i][1]-cy)-r)<0)crossings++;
    // the room on that side: how far a ray from the middle of the two points runs before it meets a drawn segment or circle (capped: past
    // DIMENSION_CURVE_ROOM lengths both sides are roomy enough for the arc and its label, and the other rules decide)
    let free=DIMENSION_CURVE_ROOM*length;
    for(const [p,q] of segments){
      const e=[q[0]-p[0],q[1]-p[1]],den=n[0]*e[1]-n[1]*e[0];
      if(Math.abs(den)<1e-12)continue;
      const w=[p[0]-mid[0],p[1]-mid[1]],t=(w[0]*e[1]-w[1]*e[0])/den,u=(w[0]*n[1]-w[1]*n[0])/den;
      if(t>1e-9*length&&u>=-1e-9&&u<=1+1e-9)free=Math.min(free,t);
    }
    for(const [cx,cy,r] of circles){
      const w=[mid[0]-cx,mid[1]-cy],B=w[0]*n[0]+w[1]*n[1],C=w[0]*w[0]+w[1]*w[1]-r*r,disc=B*B-C;
      if(disc<0)continue;
      for(const t of [-B-Math.sqrt(disc),-B+Math.sqrt(disc)])if(t>1e-9*length)free=Math.min(free,t);
    }
    const away=(n[0]*(mid[0]-centroid[0])+n[1]*(mid[1]-centroid[1]))/length;
    return {crossings,free:Math.round(free/length*1e6),away:Math.abs(away)<0.02?0:away,up:n[1],left:-n[0]};
  };
  const [n1,n2]=[[-d[1],d[0]],[d[1],-d[0]]].map(n=>({n,s:score(n)}));
  const better=(x,y)=>x.s.crossings!==y.s.crossings?x.s.crossings<y.s.crossings:x.s.free!==y.s.free?x.s.free>y.s.free:x.s.away!==y.s.away?x.s.away>y.s.away:Math.abs(x.s.up-y.s.up)>1e-9?x.s.up>y.s.up:x.s.left>=y.s.left;
  const n=(better(n1,n2)?n1:n2).n;
  return MODEL_SIDE_VECTORS.reduce((best,[side,v])=>{const dot=n[0]*v[0]+n[1]*v[1];return dot>best.dot+1e-9?{side,dot}:best;},{side:'ABOVE',dot:-Infinity}).side;
}
/** The plan with every dimension whose side is AUTO (or a CURVE without a side) given its chosen screen side; the same plan object when there is none. */
export function resolveDimensionSides(plan,points,model){
  if(!hasAutoDimensionSide(plan))return plan;
  const rows = plan.planeMarks.dimensions;
  if (!Array.isArray(rows)) {
    if (Object.hasOwn(plan.planeMarks,'dimensionBoundary')) bad('DIMENSION_BOUNDARY_DIMENSIONS_REQUIRED');
    return plan;
  }
  const outline = selectDimensionOutline(plan,model,rows.some(row => dimensionSideAuto(row) && row?.boundaryLoop === undefined && row?.style !== 'INLINE'),points);
  let shared;
  if (outline) {
    try { shared = prepareDimensionBoundary(outline.loop,points,plan.displaySegments,'figure'); }
    catch (error) { if (outline.declared) throw error; }
  }
  const dimensions=rows.map(row=>{
    if (shared && row && row.boundaryLoop === undefined && ['BAR','ARROW','BRACE','CURVE'].includes(row.style??'BAR') && (outline.declared || dimensionSideAuto(row))) {
      const side=exteriorDimensionSide(shared, points[row.from]?.approximation, points[row.to]?.approximation, row.side, row.id);
      if (side) return {...row,side,boundaryLoop:outline.loop};
    }
    if(row?.boundaryLoop!==undefined){
      if(!['BAR','ARROW','BRACE','CURVE'].includes(row.style??'BAR'))bad('DIMENSION_BOUNDARY_STYLE_INVALID:'+row.id);
      const boundary=prepareDimensionBoundary(row.boundaryLoop,points,plan.displaySegments,row.id);
      const side=exteriorDimensionSide(boundary,points[row.from]?.approximation,points[row.to]?.approximation,row.side,row.id);
      if(!side)bad('DIMENSION_BOUNDARY_NOT_ON_EDGE:'+row.id);
      return side===row.side?row:{...row,side};
    }
    if(!dimensionSideAuto(row)||!points[row.from]||!points[row.to]||row.from===row.to)return row;
    const a=points[row.from].approximation,b=points[row.to].approximation;
    if(!(Math.hypot(b[0]-a[0],b[1]-a[1])>1e-9))return row;
    return {...row,side:autoDimensionSide(a,b,plan,points,model,row)};
  });
  return {...plan,planeMarks:{...plan.planeMarks,dimensions}};
}
// E32: offset "AUTO" stacks dimensions that share one line and side in tiers by themselves; extension NONE draws no extension lines; offsetPx moves the first tier
// closer to (or further from) the points; crossArcs lets the dimension line cross circular arcs; style INLINE writes the length on the segment itself (arrowheads at its
// two points, the label beside it) for a segment inside the figure.
export const DIMENSION_EXTENSIONS=['FULL','NONE'];
export const DIMENSION_OFFSET_PX_MIN=8,DIMENSION_OFFSET_PX_MAX=120,DIMENSION_MAX_TIER=3;
const dimensionDistance=(style,offset,offsetPx)=>style==='INLINE'?0:(offsetPx??DIMENSION_FIRST_PX)+DIMENSION_STEP_PX*(offset-1);
/** The tier (1..3) every dimension stands on, as {id:tier}: a number is kept, "AUTO" is the lowest tier whose rows on the same line and side do not overlap it (shorter spans first, so the
 *  longest total stands outermost). Rows that are not usable are skipped here (planeMarkSpec reports them). */
export function resolveDimensionOffsets(plan,points,constructionModel){
  plan=resolveDimensionSides(plan,points,constructionModel);
  const rows=(Array.isArray(plan?.planeMarks?.dimensions)?plan.planeMarks.dimensions:[]).filter(row=>row&&typeof row==='object'&&points[row.from]&&points[row.to]&&row.from!==row.to&&DIMENSION_SIDES.includes(row.side));
  const model=new Map(rows.map(row=>{const a=points[row.from].approximation,b=points[row.to].approximation;return [row.id,{row,a,b,length:norm(sub(b,a))}];}));
  const all=[...model.values()].filter(item=>item.length>1e-12),scale=Math.max(1e-9,...all.map(item=>item.length));
  const sameLine=(p,q)=>{
    const d=[(p.b[0]-p.a[0])/p.length,(p.b[1]-p.a[1])/p.length];
    if(Math.abs(d[0]*(q.b[1]-q.a[1])-d[1]*(q.b[0]-q.a[0]))>1e-6*q.length)return false;
    return [q.a,q.b].every(point=>Math.abs(d[0]*(point[1]-p.a[1])-d[1]*(point[0]-p.a[0]))<=1e-6*scale);
  };
  const out={};
  const groups=[];
  for(const item of all){const group=groups.find(g=>g[0].row.side===item.row.side&&sameLine(g[0],item));if(group)group.push(item);else groups.push([item]);}
  for(const group of groups){
    const base=group[0],d=[(base.b[0]-base.a[0])/base.length,(base.b[1]-base.a[1])/base.length];
    const span=item=>{const s=[item.a,item.b].map(point=>(point[0]-base.a[0])*d[0]+(point[1]-base.a[1])*d[1]);return [Math.min(...s),Math.max(...s)];};
    const taken=[];   // {tier, span}
    for(const item of group)if(Number.isInteger(item.row.offset))taken.push({tier:item.row.offset,span:span(item)});
    for(const item of [...group].filter(item=>item.row.offset==='AUTO').sort((p,q)=>p.length-q.length||String(p.row.id).localeCompare(String(q.row.id)))){
      const [lo,hi]=span(item);
      let tier=1;
      while(taken.some(other=>other.tier===tier&&hi>other.span[0]+1e-6*scale&&other.span[1]>lo+1e-6*scale))tier++;
      if(tier>DIMENSION_MAX_TIER)bad('DIMENSION_TIERS_EXCEEDED:'+item.row.id);
      taken.push({tier,span:[lo,hi]});out[item.row.id]=tier;
    }
  }
  for(const item of all)if(Number.isInteger(item.row.offset))out[item.row.id]=item.row.offset;
  return out;
}
const DIMENSION_SIDE_VECTORS={BELOW:[0,1],ABOVE:[0,-1],LEFT:[-1,0],RIGHT:[1,0]};
/** A dimension's label text and unit: a trailing `\\,cm` (thin space and unit) written inside the label is the unit, so "24\\,cm" is the label 24 with unit cm. */
export function dimensionLabelParts(row){
  let label=row?.label,unit=row?.unit;
  if(typeof label==='string'){
    const m=/^(.*?)\s*\\,\s*(km\/h|m\/s|cm\/s|m\/min|(?:mm|cm|km|m)\^[23]|mm|cm|km|mg|kg|dL|mL|ha|min|m|g|s|h|L)$/u.exec(label);   // (P-C) the same units as LABEL_UNITS
    if(m&&m[1]!==''){if(unit!==undefined&&unit!==m[2])return {label,unit,conflict:true};label=m[1];unit=m[2];}
  }
  return {label,unit};
}
function dimensionFrame(p,q,side,offset,offsetPx,style){
  const length=Math.hypot(q[0]-p[0],q[1]-p[1]),d=[(q[0]-p[0])/length,(q[1]-p[1])/length],want=DIMENSION_SIDE_VECTORS[side];
  const score=v=>v[0]*want[0]+v[1]*want[1],candidates=[[-d[1],d[0]],[d[1],-d[0]]],n=score(candidates[0])>=score(candidates[1])?candidates[0]:candidates[1];
  const dist=dimensionDistance(style,offset,offsetPx);
  return {length,d,n,dist:style==='CURVE'?dimensionCurveSagitta(dist,length):dist,ok:score(n)>=0.2};
}

/** An equalLengths entry {"path":[ids]} (E32): displayed segments chained end to end through shared points; returns {rep: the first id, ids}. */
function equalPathEntry(entry,rowId,kind,plan,segEnds){
  if(kind!=='EQUAL_MARK')bad('PARALLEL_MARK_PATH_UNSUPPORTED:'+rowId);
  if(!entry||typeof entry!=='object'||Array.isArray(entry)||Object.keys(entry).join()!=='path'||!Array.isArray(entry.path)||entry.path.length<2||entry.path.length>6||entry.path.some(id=>typeof id!=='string')||new Set(entry.path).size!==entry.path.length)bad('EQUAL_MARK_PATH_INVALID:'+rowId);
  const refs=entry.path.map(id=>{const s=(plan.displaySegments||[]).find(row=>row.id===id);if(!s)bad('MARK_TARGET_UNKNOWN:'+id);return s.refs;});
  entry.path.forEach(segEnds);
  // the walk: the end of the first piece that the second piece shares is the joint; every later piece must contain the point the walk stands at
  const joint=refs[0].find(point=>refs[1].includes(point));
  if(joint===undefined)bad('EQUAL_MARK_PATH_NOT_CONNECTED:'+rowId+':'+entry.path[1]);
  let stand=refs[1].find(point=>point!==joint);
  for(let i=2;i<refs.length;i++){
    if(!refs[i].includes(stand))bad('EQUAL_MARK_PATH_NOT_CONNECTED:'+rowId+':'+entry.path[i]);
    stand=refs[i].find(point=>point!==stand);
  }
  return {rep:entry.path[0],ids:[...entry.path]};
}

/** angles[].over (E32): this angle's wedge encloses the wedges of the listed angles at the same vertex (a whole angle over its halves). Returns {id:{ring}} for the rows that have it:
 *  the ring is one outside every enclosed angle's ring (the outer arc), or the author's own ring when it is outside them too. */
export function resolveAngleOver(rows,at){
  const byId=new Map(rows.filter(row=>row&&typeof row==='object'&&typeof row.id==='string').map(row=>[row.id,row]));
  const wedgeOf=row=>{
    const [a,v,c]=row.refs.map(at),s=Math.atan2(a[1]-v[1],a[0]-v[0]),t=Math.atan2(c[1]-v[1],c[0]-v[0]),sweep=((t-s)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);
    return sweep>Math.PI?{start:t,sweep:2*Math.PI-sweep}:{start:s,sweep};
  };
  const within=(ray,wedge)=>{const off=((ray-wedge.start)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);return off<=wedge.sweep+1e-6||off>=2*Math.PI-1e-6;};
  const out={},busy=new Set();
  const ringOf=row=>{
    const base=row.ring??1;
    if(row.over===undefined)return base;
    if(out[row.id])return out[row.id].ring;
    if(busy.has(row.id))bad('ANGLE_OVER_INVALID:'+row.id);
    busy.add(row.id);
    if(!Array.isArray(row.over)||!row.over.length||new Set(row.over).size!==row.over.length||row.over.some(id=>typeof id!=='string'||id===row.id||!byId.has(id)))bad('ANGLE_OVER_INVALID:'+row.id);
    if(!Array.isArray(row.refs)||row.refs.length!==3||row.straight===true||(row.side??'INNER')!=='INNER')bad('ANGLE_OVER_INVALID:'+row.id);
    const mine=wedgeOf(row);let needed=1;
    for(const id of row.over){
      const child=byId.get(id);
      if(!Array.isArray(child.refs)||child.refs.length!==3||child.refs[1]!==row.refs[1]||child.straight===true||(child.side??'INNER')!=='INNER')bad('ANGLE_OVER_NOT_ENCLOSED:'+row.id+':'+id);
      const [a,v,c]=child.refs.map(at),inner=wedgeOf(child);
      if(!(within(Math.atan2(a[1]-v[1],a[0]-v[0]),mine)&&within(Math.atan2(c[1]-v[1],c[0]-v[0]),mine))||!(inner.sweep<mine.sweep-1e-6))bad('ANGLE_OVER_NOT_ENCLOSED:'+row.id+':'+id);
      needed=Math.max(needed,ringOf(child)+1);
    }
    busy.delete(row.id);
    const ring=row.ring===undefined?needed:row.ring;
    if(!Number.isInteger(ring)||ring<needed||ring>3)bad('ANGLE_OVER_RING_INVALID:'+row.id);
    out[row.id]={ring};
    return ring;
  };
  for(const row of rows)if(row&&typeof row==='object'&&row.over!==undefined)ringOf(row);
  return out;
}

/** (NEST) The angle rows with `over` filled in where a whole angle encloses other angles at its vertex and the author wrote neither `over` nor `ring` (the arcs of a nested pair would otherwise
 *  share one radius from their common ray, and the inner angle's label has no place to name it). Only the plane render's retry after a layout failure uses it, so a figure that composed as
 *  written is never changed. A row is enclosed when both its rays lie inside the other's wedge and its sweep is smaller. Returns the same array when nothing changes. */
export function inferNestedAngleOver(rows,at){
  const usable=row=>row&&typeof row==='object'&&typeof row.id==='string'&&Array.isArray(row.refs)&&row.refs.length===3&&row.straight!==true&&(row.side??'INNER')==='INNER'&&row.ring===undefined&&row.over===undefined&&row.refs.every(id=>{try{return Array.isArray(at(id));}catch{return false;}});
  const wedgeOf=row=>{
    const [a,v,c]=row.refs.map(at),s=Math.atan2(a[1]-v[1],a[0]-v[0]),t=Math.atan2(c[1]-v[1],c[0]-v[0]),sweep=((t-s)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);
    return sweep>Math.PI?{start:t,sweep:2*Math.PI-sweep}:{start:s,sweep};
  };
  const within=(ray,wedge)=>{const off=((ray-wedge.start)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);return off<=wedge.sweep+1e-6||off>=2*Math.PI-1e-6;};
  const candidates=rows.filter(usable);let changed=false;
  const out=rows.map(row=>{
    if(!usable(row))return row;
    const mine=wedgeOf(row),over=[];
    for(const other of candidates){
      if(other===row||other.refs[1]!==row.refs[1])continue;
      const [a,v,c]=other.refs.map(at),inner=wedgeOf(other);
      if(within(Math.atan2(a[1]-v[1],a[0]-v[0]),mine)&&within(Math.atan2(c[1]-v[1],c[0]-v[0]),mine)&&inner.sweep<mine.sweep-1e-6)over.push(other.id);
    }
    if(!over.length)return row;
    changed=true;return {...row,over};
  });
  return changed?out:rows;
}

// Returns {objects, factRolesByLabel}; throws an Error whose message is an UPPER_SNAKE code (optionally ':detail').
/** Segment colours of a plane figure (C1): Map segmentId -> palette colour, from planeMarks.segmentColors ([{segments:[ids],color}], corresponding sides or any
 *  sides that belong together) and from the `color` of an equalLengths / parallels row (its segments and marks share it). One colour = one relation: a colour
 *  used by two rows (SEGMENT_COLOR_GROUP_MISMATCH), a segment in two rows (SEGMENT_COLOR_DUPLICATE) or an unknown segment is refused. Rows that are not well
 *  formed are skipped here; planeMarkSpec reports them. */
export function collectSegmentColors(plan,segmentIds){
  const marks=plan?.planeMarks,out=new Map();
  if(!marks||typeof marks!=='object'||Array.isArray(marks))return out;
  const owner=new Map(),shapes=new Map((plan.displaySegments||[]).map(s=>[s.id,s]));
  const use=(color,source)=>{
    if(!isPaletteName(color))bad('SEGMENT_COLOR_INVALID:'+source);
    if(owner.has(color)&&owner.get(color)!==source)bad('SEGMENT_COLOR_GROUP_MISMATCH:'+color+':'+owner.get(color)+'&'+source);
    owner.set(color,source);
  };
  const claim=(sid,color)=>{
    if(typeof sid!=='string'||!segmentIds.has(sid))bad('SEGMENT_COLOR_UNKNOWN_SEGMENT:'+sid);
    if(out.has(sid))bad('SEGMENT_COLOR_DUPLICATE:'+sid);
    const shape=shapes.get(sid);
    if(shape&&(shape.emphasis!==undefined||shape.dashed||shape.arrow!==undefined))bad('SEGMENT_COLOR_INVALID:'+sid+':a coloured segment is not also emphasised, dashed or an arrow');
    out.set(sid,color);
  };
  const rows=marks.segmentColors;
  if(rows!==undefined){
    if(!Array.isArray(rows)||!rows.length||rows.length>5)bad('SEGMENT_COLOR_INVALID:segmentColors');
    rows.forEach((row,index)=>{
      if(!row||typeof row!=='object'||Array.isArray(row))bad('SEGMENT_COLOR_INVALID:segmentColors.'+index);
      keysOk(row,KEYS.segmentColors,'segmentColors');
      if(!Array.isArray(row.segments)||!row.segments.length)bad('SEGMENT_COLOR_INVALID:segmentColors.'+index+'.segments');
      use(row.color,'segmentColors.'+index);
      for(const sid of row.segments)claim(sid,row.color);
    });
  }
  for(const field of ['equalLengths','parallels'])for(const row of Array.isArray(marks[field])?marks[field]:[]){
    if(!row||typeof row!=='object'||row.color===undefined||!Array.isArray(row.segments))continue;
    use(row.color,field+'.'+row.id);
    for(const entry of row.segments){
      const ids=typeof entry==='string'?[entry]:Array.isArray(entry?.path)?entry.path:[];
      for(const sid of ids)claim(sid,row.color);
    }
  }
  return out;
}

/** Colours of the displayed LINES of a plane/coordinate figure (K): Map lineId -> palette colour, from planeMarks.lineColors ([{lines:[ids],color}]), so that two
 *  common tangents, a tangent and a secant, ... can be told apart. The ids are displayLines entries; one colour belongs to one row (LINE_COLOR_GROUP_MISMATCH), a
 *  line sits in one row (LINE_COLOR_DUPLICATE), an unknown or undisplayed line is refused (LINE_COLOR_UNKNOWN_LINE) and the caption has to name every colour used
 *  (LINE_COLOR_CAPTION_MISSING), because colour alone must not carry the meaning. */
const COLOR_WORDS={BLUE:/파랑|파란|청색/,WARM:/주황/,GREEN:/초록|녹색/,ROSE:/분홍/,VIOLET:/보라/};
export function collectLineColors(plan){
  const out=new Map(),marks=plan?.planeMarks;
  if(!marks||typeof marks!=='object'||Array.isArray(marks)||marks.lineColors===undefined)return out;
  const rows=marks.lineColors,lineIds=new Set(plan.displayLines||[]),owner=new Map();
  if(!Array.isArray(rows)||!rows.length||rows.length>5)bad('LINE_COLOR_INVALID:lineColors');
  rows.forEach((row,index)=>{
    if(!row||typeof row!=='object'||Array.isArray(row))bad('LINE_COLOR_INVALID:lineColors.'+index);
    keysOk(row,KEYS.lineColors,'lineColors');
    if(!Array.isArray(row.lines)||!row.lines.length)bad('LINE_COLOR_INVALID:lineColors.'+index+'.lines');
    if(!isPaletteName(row.color))bad('LINE_COLOR_INVALID:lineColors.'+index+'.color');
    if(owner.has(row.color))bad('LINE_COLOR_GROUP_MISMATCH:'+row.color+':lineColors.'+owner.get(row.color)+'&lineColors.'+index);
    owner.set(row.color,index);
    for(const id of row.lines){
      if(typeof id!=='string'||!lineIds.has(id))bad('LINE_COLOR_UNKNOWN_LINE:'+id);
      if(out.has(id))bad('LINE_COLOR_DUPLICATE:'+id);
      out.set(id,row.color);
    }
    if(!COLOR_WORDS[row.color].test(String(plan.caption??'')))bad('LINE_COLOR_CAPTION_MISSING:'+row.color);
  });
  return out;
}

export function planeMarkSpec(plan,model,points,segmentIds){
  plan=resolveDimensionSides(plan,points,model);   // a dimension with side AUTO (a length curve by default) gets its chosen side first
  const marks=plan.planeMarks;
  if(marks===undefined)return {objects:[],factRolesByLabel:{}};
  if(!marks||typeof marks!=='object'||Array.isArray(marks))bad('PLANE_MARKS_INVALID');
  if(!planeMarksAllowed(plan,model))bad('PLANE_MARKS_REQUIRE_PLANE_FIGURE');
  keysOk(marks,KEYS.planeMarks,'planeMarks');
  const at=id=>{const p=points[id];if(!p)bad('MARK_TARGET_UNKNOWN:'+id);return p.approximation;};
  const used=new Set([...(plan.displaySegments||[]).map(s=>s.id),...(plan.rightAngles||[]).map(s=>s.id),...plan.mathPlan.nodes.map(n=>n.id)]);
  const claim=(id,where)=>{if(typeof id!=='string'||!ID.test(id))bad('MARK_ID_INVALID:'+where);if(used.has(id))bad('MARK_ID_DUPLICATE:'+id);used.add(id);};
  const segEnds=id=>{const s=(plan.displaySegments||[]).find(row=>row.id===id);if(!s||!segmentIds.has(id))bad('MARK_TARGET_UNKNOWN:'+id);return s.refs.map(at);};
  const objects=[],factRolesByLabel={};
  checkVectorFacts(plan,at);   // (G3) planeMarks.vectors / vectorOps against the model's points
  const vectorSegmentIds=new Set(vectorArrows(marks).map(arrow=>arrow.id));   // (G3) a vector arrow may lie over another vector on one line (a and 2a): neither is a competitor for the other's label
  const role=(row,fallback='GIVEN')=>{const r=row.factRole??fallback;if(!FACT_ROLES.includes(r))bad('MARK_FACT_ROLE_INVALID:'+row.id);return r;};
  const labelOf=(row,measuredText,allowNone)=>{
    if(row.noLabel===true)return null;
    const label=row.label!==undefined?String(row.label):measuredText;
    if(label==null||label==='')return allowNone?null:'';
    return label;
  };
  // `unit` on a label: only a known unit, only with a MATH label (never a plain TEXT, degree or angle-name label), only with a label to carry it.
  const unitOf=(row,kind,hasLabel,where)=>{
    if(row.unit===undefined)return null;
    if(!LABEL_UNITS.includes(row.unit))bad('MARK_UNIT_INVALID:'+where+':'+row.id);
    if(kind!=='MATH')bad('MARK_UNIT_REQUIRES_MATH_LABEL:'+row.id);
    if(!hasLabel)bad('MARK_UNIT_REQUIRES_LABEL:'+row.id);
    return row.unit;
  };
  // A plain Korean label (labelKind TEXT): one line of at most 40 characters.
  const plainTextOk=(text,where,id)=>{if(typeof text!=='string'||!text.trim()||text.length>40||/[\r\n\t\\$]/.test(text))bad('MARK_FIELD_INVALID:'+where+':'+id);};

  // --- angle arcs
  const groups=new Map(),angleInfo=new Map();
  const overInfo=resolveAngleOver(list(marks.angles,'angles'),at);   // angles[].over (E32): whole angles over their halves
  // equalAngles (C1): [{angles:[ids],color}] colours a whole group of equal angles at once; angles[].color colours one angle. One colour = one size of angle.
  // fillColor (two relations on one angle): angles[].fillColor / equalAngles[].fillColor is the sector's fill colour, a role of its own next to the arc colour `color`;
  // equal size is checked inside each role, and while any angle uses fillColor a colour name serves one role only (an arc colour is never also a fill colour)
  const angleGroupColor=new Map(),angleGroupFill=new Map(),colorSizes=new Map(),fillSizes=new Map();
  const usesFillColor=list(marks.angles,'angles').some(row=>row&&typeof row==='object'&&row.fillColor!==undefined)||list(marks.equalAngles,'equalAngles').some(group=>group&&typeof group==='object'&&group.fillColor!==undefined);
  const arcColorNames=new Set(),fillColorNames=new Set();
  list(marks.equalAngles,'equalAngles').forEach((group,index)=>{
    if(!group||typeof group!=='object'||Array.isArray(group))bad('MARK_FIELD_INVALID:equalAngles');
    keysOk(group,KEYS.equalAngles,'equalAngles');
    if((group.color===undefined&&group.fillColor===undefined)||(group.color!==undefined&&!isPaletteName(group.color))||(group.fillColor!==undefined&&!isPaletteName(group.fillColor)))bad('ANGLE_COLOR_INVALID:equalAngles.'+index);
    if(!Array.isArray(group.angles)||group.angles.length<2||group.angles.some(id=>typeof id!=='string')||new Set(group.angles).size!==group.angles.length)bad('ANGLE_COLOR_INVALID:equalAngles.'+index+'.angles');
    for(const id of group.angles){
      if(!list(marks.angles,'angles').some(row=>row?.id===id))bad('ANGLE_COLOR_INVALID:equalAngles.'+index+':unknown angle '+id);
      if(group.color!==undefined){
        if(angleGroupColor.has(id))bad('ANGLE_COLOR_GROUP_MISMATCH:'+id+':in two equalAngles groups');
        angleGroupColor.set(id,group.color);
      }
      if(group.fillColor!==undefined){
        if(angleGroupFill.has(id))bad('ANGLE_COLOR_GROUP_MISMATCH:'+id+':in two equalAngles fill groups');
        angleGroupFill.set(id,group.fillColor);
      }
    }
  });
  for(const row of list(marks.angles,'angles')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:angles');
    keysOk(row,KEYS.angles,'angles');claim(row.id,'angles');
    if(!Array.isArray(row.refs)||row.refs.length!==3||row.refs.some(r=>typeof r!=='string'))bad('MARK_FIELD_INVALID:angles.refs:'+row.id);
    if(new Set(row.refs).size!==3)bad('ANGLE_MARK_DEGENERATE:'+row.id);
    const [a,v,c]=row.refs.map(at);
    // straight:true (E30): the half turn from the ray VA to the ray VB on a straight line a-v-b; `side` then names the screen side (ABOVE, BELOW, LEFT, RIGHT) its semicircle faces
    if(row.straight!==undefined&&typeof row.straight!=='boolean')bad('MARK_FIELD_INVALID:angles.straight:'+row.id);
    const straight=row.straight===true;
    const inner=angleBetween(a,v,c);
    if(inner===null||inner<1e-6||(!straight&&inner>180-1e-6))bad('ANGLE_MARK_DEGENERATE:'+row.id);
    if(straight){
      if(Math.abs(inner-180)>ANGLE_TOLERANCE_DEGREES)bad('ANGLE_STRAIGHT_NOT_STRAIGHT:'+row.id);
      if(!DIMENSION_SIDES.includes(row.side))bad('ANGLE_STRAIGHT_SIDE_REQUIRED:'+row.id);
      const length=norm(sub(c,a)),d=[(c[0]-a[0])/length,-(c[1]-a[1])/length],want=DIMENSION_SIDE_VECTORS[row.side];     // model y points up, the screen's down
      const best=Math.max(...[[-d[1],d[0]],[d[1],-d[0]]].map(n=>n[0]*want[0]+n[1]*want[1]));
      if(best<0.2)bad('ANGLE_STRAIGHT_SIDE_AMBIGUOUS:'+row.id);
    }
    const side=straight?row.side:(row.side??'INNER');
    if(!straight&&!['INNER','OUTER'].includes(side))bad('MARK_FIELD_INVALID:angles.side:'+row.id);
    const measured=straight?180:side==='OUTER'?360-inner:inner;
    if(!straight&&inner<5)bad('ANGLE_ARC_TOO_SMALL:'+row.id);
    const declared=row.value===undefined?null:numberOf(row.value);
    if(row.value!==undefined&&(declared===null||declared<=0||declared>=360))bad('MARK_FIELD_INVALID:angles.value:'+row.id);
    if(declared!==null&&Math.abs(declared-measured)>ANGLE_TOLERANCE_DEGREES)bad('ANGLE_MARK_FACT_MISMATCH:'+row.id+':declared='+declared+':drawn='+measured.toFixed(3));
    const arcs=row.arcs??1;
    if(!Number.isInteger(arcs)||arcs<1||arcs>3)bad('ANGLE_ARC_COUNT_INVALID:'+row.id);
    const overRow=overInfo[row.id];
    const ring=row.ring??overRow?.ring??1;
    if(!Number.isInteger(ring)||ring<1||ring>3)bad('ANGLE_RING_INVALID:'+row.id);
    // Textbook look: a small filled sector by default (SECTOR); ARC keeps the stroke-only arcs (a whole angle over its halves draws arcs only).
    const style=row.style??(overRow?'ARC':'SECTOR');
    if(!['SECTOR','ARC'].includes(style))bad('ANGLE_MARK_STYLE_INVALID:'+row.id);
    if(overRow&&style!=='ARC')bad('ANGLE_OVER_STYLE_INVALID:'+row.id);
    const declaredKind=row.labelKind??'DEGREE';
    // DEGREE writes the value with a degree sign, NAME writes the angle by its letters (ABC -> the angle ABC) and MATH writes a symbol such as theta.
    if(!['DEGREE','NAME','MATH'].includes(declaredKind))bad('MARK_FIELD_INVALID:angles.labelKind:'+row.id);
    // A degree label names the declared value; a mark with neither a label nor `noLabel` states nothing a student can read.
    const text=labelOf(row,declared!==null?String(row.value).replace(/\.0+$/,''):(straight?'180':null),true);
    if(text===null&&row.noLabel!==true)bad('ANGLE_MARK_LABEL_REQUIRED:'+row.id);
    // (P-B) A MATH label that is exactly the letters of the angle's own three points (ABC for refs A,B,C or C,B,A; every point drawn under its own id, no display name) names the angle: it is written as NAME (the angle sign
    // is drawn). Any other MATH label (theta, 2x, a name that is not these points) is untouched.
    const nameOfRefs=ids=>ids.every(id=>/^[A-Z]$/.test(id)&&plan.pointNames?.[id]===undefined)?ids.join(''):null;
    const kind=declaredKind==='MATH'&&typeof text==='string'&&text!==''&&(text===nameOfRefs(row.refs)||text===nameOfRefs([...row.refs].reverse()))?'NAME':declaredKind;
    // A degree label is a number of degrees: pi in it is a radian measure, and the degree sign after it (pi/5 degrees) is a different, wrong value. Write it with labelKind MATH.
    if(kind==='DEGREE'&&text!==null&&PI_IN_LABEL.test(text))bad('ANGLE_DEGREE_LABEL_HAS_PI:'+row.id);
    angleInfo.set(row.id,{vertex:row.refs[1],value:declared});
    // color (C1): a palette colour for the sector and the arcs; angles of one colour must be the same size (0.5 degrees), and it replaces emphasisGroup
    if(row.color!==undefined&&!isPaletteName(row.color))bad('ANGLE_COLOR_INVALID:'+row.id);
    if(row.color!==undefined&&angleGroupColor.has(row.id)&&angleGroupColor.get(row.id)!==row.color)bad('ANGLE_COLOR_INVALID:'+row.id+':differs from its equalAngles group');
    const color=row.color??angleGroupColor.get(row.id);
    if(color!==undefined&&(row.emphasisGroup!==undefined||straight))bad('ANGLE_COLOR_INVALID:'+row.id+(straight?':a straight angle':':emphasisGroup'));
    if(color!==undefined){
      const seen=colorSizes.get(color);
      if(seen&&Math.abs(seen.measured-measured)>ANGLE_TOLERANCE_DEGREES)bad('ANGLE_COLOR_GROUP_MISMATCH:'+seen.id+'&'+row.id+':'+color+':'+seen.measured.toFixed(3)+'!='+measured.toFixed(3));
      if(!seen)colorSizes.set(color,{id:row.id,measured});
      arcColorNames.add(color);
    }
    // the fill role: the sector's fill colour is fillColor, else the colour; every sector of one fill colour is one size, and the fill needs a sector to stand in
    if(row.fillColor!==undefined&&!isPaletteName(row.fillColor))bad('ANGLE_COLOR_INVALID:'+row.id+':fillColor');
    if(row.fillColor!==undefined&&angleGroupFill.has(row.id)&&angleGroupFill.get(row.id)!==row.fillColor)bad('ANGLE_COLOR_INVALID:'+row.id+':fillColor differs from its equalAngles group');
    const fillColor=row.fillColor??angleGroupFill.get(row.id);
    if(fillColor!==undefined&&(straight||style!=='SECTOR'||row.emphasisGroup!==undefined))bad('ANGLE_COLOR_INVALID:'+row.id+':fillColor needs a SECTOR style angle'+(row.emphasisGroup!==undefined?' without emphasisGroup':''));
    const sectorFill=style==='SECTOR'?(fillColor??color):undefined;
    if(usesFillColor&&sectorFill!==undefined){
      const seen=fillSizes.get(sectorFill);
      if(seen&&Math.abs(seen.measured-measured)>ANGLE_TOLERANCE_DEGREES)bad('ANGLE_COLOR_GROUP_MISMATCH:'+seen.id+'&'+row.id+':'+sectorFill+':fill:'+seen.measured.toFixed(3)+'!='+measured.toFixed(3));
      if(!seen)fillSizes.set(sectorFill,{id:row.id,measured});
    }
    if(fillColor!==undefined)fillColorNames.add(fillColor);
    if(row.emphasisGroup!==undefined&&(!Number.isInteger(row.emphasisGroup)||row.emphasisGroup<1||row.emphasisGroup>ANGLE_EMPHASIS_GROUPS))bad('ANGLE_EMPHASIS_GROUP_INVALID:'+row.id);
    // labelPlacement LEADER (E12b): the label stands outside its angle on a leader from its own arc even where the angle has room for it; AUTO (default) keeps the old search.
    if(row.labelPlacement!==undefined&&!ANGLE_LABEL_PLACEMENTS.includes(row.labelPlacement))bad('ANGLE_LABEL_PLACEMENT_INVALID:'+row.id);
    if(row.labelPlacement==='LEADER'&&text===null)bad('ANGLE_LABEL_PLACEMENT_NEEDS_LABEL:'+row.id);
    // a whole angle over its halves writes its label outside its outer ring (on a leader) unless the author says otherwise
    const placement=row.labelPlacement??(overRow&&text!==null?'LEADER':undefined);
    if(row.equalGroup!==undefined){
      if(!Number.isInteger(row.equalGroup)||row.equalGroup<1)bad('MARK_FIELD_INVALID:angles.equalGroup:'+row.id);
      const g=groups.get(row.equalGroup)??{measured,arcs,style,ids:[]};
      if(Math.abs(g.measured-measured)>ANGLE_TOLERANCE_DEGREES)bad('ANGLE_EQUAL_GROUP_MISMATCH:'+row.id);
      if(g.arcs!==arcs)bad('ANGLE_EQUAL_GROUP_ARC_COUNT:'+row.id);
      if(g.style!==style)bad('ANGLE_EQUAL_GROUP_STYLE_MISMATCH:'+row.id);
      g.ids.push(row.id);groups.set(row.equalGroup,g);
    }
    // (G11) arcScale PROPORTIONAL: the arcs follow the drawn ray length; angleDimension {radiusFactor 0.6-1.5}: the angle written as a dimension arc with an arrowhead at each end (one arc, ARC style)
    if(row.arcScale!==undefined&&row.arcScale!=='PROPORTIONAL')bad('CALLOUT_ARC_SCALE_INVALID:'+row.id);
    if(row.angleDimension!==undefined){
      const dim=row.angleDimension,plainObject=!!dim&&typeof dim==='object'&&!Array.isArray(dim),factor=plainObject?(dim.radiusFactor===undefined?1.15:numberOf(dim.radiusFactor)):null;
      if(!plainObject||Object.keys(dim).some(key=>key!=='radiusFactor')||factor===null||factor<0.6||factor>1.5||straight||side==='OUTER'||arcs!==1||style!=='ARC')bad('CALLOUT_ANGLE_DIMENSION_INVALID:'+row.id);
    }
    const object={id:row.id,kind:'ANGLE_MARK',refs:row.refs,value:measured,arcs,style,...(ring>1?{ring}:{}),...(straight?{straight:true,straightSide:side}:{}),...(side==='OUTER'?{outer:true}:{}),...(row.emphasisGroup!==undefined?{emphasisGroup:row.emphasisGroup}:{}),...(color!==undefined?{color}:{}),...(fillColor!==undefined?{fillColor}:{}),...(placement==='LEADER'?{labelPlacement:'LEADER'}:{}),...(overRow?{over:[...row.over]}:{}),...(row.arcScale!==undefined?{arcScale:row.arcScale}:{}),...(row.angleDimension!==undefined?{angleDimension:{radiusFactor:numberOf(row.angleDimension.radiusFactor??1.15)}}:{})};
    if(text!==null){object.labelText=text;object.labelKind=kind;factRolesByLabel[row.id+'-label']=role(row);}
    objects.push(object);
  }
  for(const name of arcColorNames)if(fillColorNames.has(name))bad('ANGLE_COLOR_ROLE_CLASH:'+name+':an arc colour and a fill colour of different angles');
  const arcCounts=new Map();
  for(const [group,g] of groups){if(arcCounts.has(g.arcs))bad('ANGLE_EQUAL_GROUP_AMBIGUOUS:'+group+'&'+arcCounts.get(g.arcs));arcCounts.set(g.arcs,group);}

  // --- equal-length ticks and parallel arrows
  for(const [field,kind,max,codeLength] of [['equalLengths','EQUAL_MARK',3,'EQUAL_MARK_LENGTH_MISMATCH'],['parallels','PARALLEL_MARK',2,'PARALLEL_MARK_NOT_PARALLEL']]){
    const counts=new Map();
    for(const row of list(marks[field],field)){
      if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:'+field);
      keysOk(row,KEYS[field],field);claim(row.id,field);
      // parallels[].lines (E31): the arrows stand on displayed LINES (displayLines) instead of segments; one of `segments` / `lines`, never both.
      const onLines=field==='parallels'&&row.lines!==undefined;
      if(onLines&&row.segments!==undefined)bad('MARK_FIELD_INVALID:'+field+'.lines_and_segments:'+row.id);
      const refs=onLines?row.lines:row.segments;
      if(!Array.isArray(refs)||refs.length<2||(onLines&&(new Set(refs).size!==refs.length||refs.some(ref=>typeof ref!=='string'))))bad('MARK_FIELD_INVALID:'+field+(onLines?'.lines:':'.segments:')+row.id);
      // E32: an equalLengths entry may be a whole path, {"path":[segment ids]}: pieces joined end to end (B-E-D), whose total length is the length that is equal
      const entries=onLines?refs.map(id=>({rep:id,ids:[id]})):refs.map(entry=>typeof entry==='string'?{rep:entry,ids:[entry]}:equalPathEntry(entry,row.id,kind,plan,segEnds));
      const flat=entries.flatMap(entry=>entry.ids);
      if(new Set(flat).size!==flat.length)bad('MARK_FIELD_INVALID:'+field+(onLines?'.lines:':'.segments:')+row.id);
      // pathMark (E32), for the path entries of an equalLengths row: AUTO (default) = ticks at the path's middle, or a bracket beside a straight path when the middle is too near an inner point;
      // TICK = ticks at the nearest clear place on the path; BRACKET = always the bracket
      if(row.pathMark!==undefined&&(kind!=='EQUAL_MARK'||!EQUAL_PATH_MARKS.includes(row.pathMark)||!entries.some(entry=>entry.ids.length>1)))bad('EQUAL_MARK_PATH_MARK_INVALID:'+row.id);
      if(!Number.isInteger(row.count)||row.count<1||row.count>max)bad('MARK_COUNT_INVALID:'+row.id);
      const markStyle=row.markStyle??'TICK';
      if(row.markStyle!==undefined&&(kind!=='EQUAL_MARK'||!EQUAL_MARK_STYLES.includes(row.markStyle)))bad('EQUAL_MARK_STYLE_INVALID:'+row.id);
      if(markStyle==='CIRCLE'&&(row.count>2||entries.some(entry=>entry.ids.length>1)))bad('EQUAL_MARK_STYLE_INVALID:'+row.id);
      const lineDirection=id=>{
        const fact=model.lines?.[id],displayed=Array.isArray(plan.displayLines)&&plan.displayLines.includes(id);
        if(!displayed||!fact||!Array.isArray(fact.approximation)||fact.approximation.length!==3)bad('MARK_TARGET_UNKNOWN:'+id);
        const [la,lb]=fact.approximation;return [lb,-la];
      };
      const ends=onLines?entries.map(entry=>[[0,0],lineDirection(entry.rep)]):entries.map(entry=>segEnds(entry.rep));
      if(kind==='EQUAL_MARK'){
        const lengths=entries.map(entry=>entry.ids.reduce((sum,id)=>{const [p,q]=segEnds(id);return sum+norm(sub(q,p));},0));
        if(lengths.some(l=>Math.abs(l-lengths[0])>1e-6*Math.max(1,lengths[0])))bad(codeLength+':'+row.id);
      }else{
        const units=ends.map(([p,q])=>{const d=sub(q,p),n=norm(d);return [d[0]/n,d[1]/n];});
        if(units.some(u=>Math.abs(u[0]*units[0][1]-u[1]*units[0][0])>Math.sin(ANGLE_TOLERANCE_DEGREES*Math.PI/180)))bad(codeLength+':'+row.id);
      }
      // Two groups of one kind with the same style and tick count could not be told apart.
      const groupKey=markStyle+':'+row.count;
      if(counts.has(groupKey))bad((kind==='EQUAL_MARK'?'EQUAL_MARK_GROUP_AMBIGUOUS:':'PARALLEL_MARK_GROUP_AMBIGUOUS:')+row.id+'&'+counts.get(groupKey));
      counts.set(groupKey,row.id);
      const paths=Object.fromEntries(entries.filter(entry=>entry.ids.length>1).map(entry=>[entry.rep,entry.ids]));
      // color (C1): the segments of this group and their marks are drawn in one palette colour (collectSegmentColors checks the rest)
      if(row.color!==undefined&&(!isPaletteName(row.color)||onLines))bad('SEGMENT_COLOR_INVALID:'+row.id);
      objects.push({id:row.id,kind,refs:entries.map(entry=>entry.rep),count:row.count,...(row.color!==undefined?{color:row.color}:{}),...(Object.keys(paths).length?{paths}:{}),...(row.pathMark!==undefined&&row.pathMark!=='AUTO'?{pathMark:row.pathMark}:{}),...(markStyle==='CIRCLE'?{markStyle:'CIRCLE'}:{})});
    }
  }

  collectLineColors(plan);   // lineColors: unknown/undisplayed/repeated lines, a repeated colour or a caption that does not name the colour are refused here
  collectSegmentColors(plan,segmentIds);   // segmentColors / coloured equalLengths and parallels: unknown, repeated or conflicting segments are refused here

  // --- segment expression labels
  for(const row of list(marks.expressionLabels,'expressionLabels')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:expressionLabels');
    keysOk(row,KEYS.expressionLabels,'expressionLabels');claim(row.id,'expressionLabels');
    const [p,q]=segEnds(row.ownerSegment);
    if(typeof row.text!=='string'||!row.text.trim()||row.text.length>40)bad('MARK_FIELD_INVALID:expressionLabels.text:'+row.id);
    const kind=row.labelKind??'MATH';
    if(!['MATH','TEXT'].includes(kind))bad('MARK_FIELD_INVALID:expressionLabels.labelKind:'+row.id);
    if(kind==='TEXT')plainTextOk(row.text,'expressionLabels.text',row.id);
    else{const issue=vectorLabelIssue(row.text,ch=>!!points[ch]);if(issue)bad(issue+':'+row.id);}
    const unit=unitOf(row,kind,true,'expressionLabels');
    // labelAt (E8b): START / END write the label at the first / second end of its segment (the order of the segment's refs), MID (default) at its middle;
    // (E31) a number 0..1 writes it that fraction of the way from the first end.
    const site=segmentLabelSite(row,p,q);
    // ownership NEAREST (E32): the label stands where its own segment is the nearest one by a small margin (a side of a small triangle among its other sides); STRICT (default) keeps the old margin
    if(row.ownership!==undefined&&!['STRICT','NEAREST'].includes(row.ownership))bad('SEGMENT_LABEL_OWNERSHIP_INVALID:'+row.id);
    // side (G3, the vector rows' label): LEFT / RIGHT of the segment walking from its first end to its second, as the page shows it; the layout tries that compass direction first
    if(row.side!==undefined&&!['LEFT','RIGHT'].includes(row.side))bad('MARK_FIELD_INVALID:expressionLabels.side:'+row.id);
    const sideDirection=row.side===undefined?null:(()=>{
      const d=sub(q,p),n=row.side==='LEFT'?[-d[1],d[0]]:[d[1],-d[0]],turn=Math.round(Math.atan2(n[1],n[0])/(Math.PI/4));
      return ['E','NE','N','NW','W','SW','S','SE'][((turn%8)+8)%8];
    })();
    objects.push({id:row.id,kind:'EQUATION_LABEL',target:row.ownerSegment,text:row.text,at:site.at,lineOwned:true,...(sideDirection?{preferred:sideDirection}:{}),...(vectorSegmentIds.has(row.ownerSegment)?{collinearOwners:true}:{}),
      alternateAt:site.others,gaps:[8,6,10,20,32,48],priority:1,...(site.band?{lineBand:site.band}:{}),
      ...(kind==='TEXT'?{labelKind:'TEXT'}:{}),...(unit?{unit}:{}),...(row.ownership==='NEAREST'?{ownership:'NEAREST'}:{}),...weightOf(row,kind,'expressionLabels')});
    factRolesByLabel[row.id]=role(row);
  }

  // --- free text labels (E30)
  for(const row of list(marks.textLabels,'textLabels')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:textLabels');
    keysOk(row,KEYS.textLabels,'textLabels');claim(row.id,'textLabels');
    if(typeof row.text!=='string'||!row.text.trim()||row.text.length>40)bad('TEXT_LABEL_TEXT_INVALID:'+row.id);
    const kind=textLabelKind(row);
    if(!['MATH','TEXT'].includes(kind))bad('MARK_FIELD_INVALID:textLabels.labelKind:'+row.id);
    if(kind==='TEXT')plainTextOk(row.text,'textLabels.text',row.id);
    else if(!TEXT_LABEL_MATH.test(row.text)||TEXT_LABEL_FUNCTIONS.test(row.text)||TEXT_LABEL_HANGUL.test(row.text))bad('TEXT_LABEL_MATH_UNSUPPORTED:'+row.id);
    if(kind==='MATH'){const issue=vectorLabelIssue(row.text,ch=>!!points[ch]);if(issue)bad(issue+':'+row.id);}
    const byPoint=typeof row.at==='string';
    let place;
    if(byPoint)place=at(row.at);
    else if(Array.isArray(row.at)&&row.at.length===2&&row.at.every(v=>typeof v==='number'&&Number.isFinite(v)))place=[row.at[0],row.at[1]];
    else bad('TEXT_LABEL_AT_INVALID:'+row.id);
    if(row.anchor!==undefined&&!TEXT_LABEL_ANCHORS.includes(row.anchor))bad('TEXT_LABEL_ANCHOR_INVALID:'+row.id);
    const anchor=row.anchor??(byPoint?undefined:'CENTER');
    // A coordinate pair written beside a point must be that point's coordinates (an optional one-letter name before it is not checked here).
    const written=byPoint&&kind==='MATH'?TEXT_LABEL_COORDINATE.exec(row.text.trim()):null;
    if(written&&(Math.abs(Number(written[1])-place[0])>1e-6||Math.abs(Number(written[2])-place[1])>1e-6))bad('TEXT_LABEL_COORDINATE_MISMATCH:'+row.id+':declared=('+written[1]+','+written[2]+'):point=('+Number(place[0].toFixed(6))+','+Number(place[1].toFixed(6))+')');
    objects.push({id:row.id,kind:'EQUATION_LABEL',target:byPoint?row.at:row.id,text:row.text,at:place,freeLabel:true,...(byPoint?{pointOwned:true}:{}),priority:1,...(anchor?{anchor}:{}),...(kind==='TEXT'?{labelKind:'TEXT'}:{}),...weightOf(row,kind,'textLabels')});
    factRolesByLabel[row.id]=role(row);
  }

  // --- quadrants (E31): the coordinate quadrant 1..4 tinted (fill LIGHT | MEDIUM, under every stroke, out to the edge of the drawn window) and/or named (label, plain Korean text such as
  // 제2사분면, inside the quadrant where it has the most room). Needs the drawn axes (SOURCE_COORDINATE_AXES_v1); a plan names each quadrant at most once.
  const quadrantsSeen=new Set();
  for(const row of list(marks.quadrants,'quadrants')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:quadrants');
    keysOk(row,KEYS.quadrants,'quadrants');claim(row.id,'quadrants');
    if(![1,2,3,4].includes(row.quadrant))bad('QUADRANT_INVALID:'+row.id);
    if(quadrantsSeen.has(row.quadrant))bad('QUADRANT_DUPLICATE:'+row.quadrant);
    quadrantsSeen.add(row.quadrant);
    if(model.coordinateMode!=='SOURCE_COORDINATES')bad('QUADRANTS_REQUIRE_AXES:'+row.id);
    if(row.label===undefined&&row.fill===undefined)bad('QUADRANT_EMPTY:'+row.id);
    if(row.fill!==undefined&&!['LIGHT','MEDIUM'].includes(row.fill))bad('QUADRANT_FILL_INVALID:'+row.id);
    if(row.label!==undefined){plainTextOk(row.label,'quadrants.label',row.id);if(row.label.length>12)bad('QUADRANT_LABEL_TOO_LONG:'+row.id);}
    objects.push({id:row.id,kind:'QUADRANT',quadrant:row.quadrant,...(row.fill?{fill:row.fill}:{}),...(row.label!==undefined?{labelText:row.label}:{})});
    if(row.label!==undefined)factRolesByLabel[row.id+'-label']=role(row);
  }

  // --- angle sums (E30): the equation of two angle marks at one vertex written as a label, A°+B°=S°, built from their declared values (so it is true by construction);
  // a stated `label` (the sum, with or without °) must equal it. `at` and `anchor` place it like a free text label (default: beside the shared vertex).
  for(const row of list(marks.angleSums,'angleSums')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:angleSums');
    keysOk(row,KEYS.angleSums,'angleSums');claim(row.id,'angleSums');
    if(!Array.isArray(row.angles)||row.angles.length!==2||row.angles.some(id=>typeof id!=='string')||row.angles[0]===row.angles[1])bad('ANGLE_SUM_ANGLES_INVALID:'+row.id);
    const infos=row.angles.map(id=>angleInfo.get(id)??bad('ANGLE_SUM_ANGLES_INVALID:'+row.id+':'+id));
    if(infos[0].vertex!==infos[1].vertex)bad('ANGLE_SUM_VERTEX_MISMATCH:'+row.id);
    if(infos.some(info=>info.value===null))bad('ANGLE_SUM_NEEDS_VALUES:'+row.id);
    const sum=infos[0].value+infos[1].value;
    if(row.label!==undefined){
      const stated=typeof row.label==='string'||typeof row.label==='number'?numberOf(String(row.label).replace(/\u00B0$/u,'')):null;
      if(stated===null||Math.abs(stated-sum)>ANGLE_TOLERANCE_DEGREES)bad('ANGLE_SUM_MISMATCH:'+row.id+':declared='+row.label+':sum='+angleNumberText(sum));
    }
    const byPoint=typeof row.at==='string',target=row.at===undefined?infos[0].vertex:row.at;
    let place;
    if(typeof target==='string')place=at(target);
    else if(Array.isArray(target)&&target.length===2&&target.every(v=>typeof v==='number'&&Number.isFinite(v)))place=[target[0],target[1]];
    else bad('ANGLE_SUM_AT_INVALID:'+row.id);
    if(row.anchor!==undefined&&!TEXT_LABEL_ANCHORS.includes(row.anchor))bad('ANGLE_SUM_ANCHOR_INVALID:'+row.id);
    const anchor=row.anchor??(typeof target==='string'?undefined:'CENTER');
    objects.push({id:row.id,kind:'EQUATION_LABEL',target:row.id,text:angleSumText(infos[0].value,infos[1].value),at:place,freeLabel:true,priority:1,...(anchor?{anchor}:{})});
    factRolesByLabel[row.id]=role(row,'DERIVED_INTERMEDIATE');
  }

  // --- common sides (E30): the word 공통 (or a short text of your own) beside a drawn segment that two figures share
  for(const row of list(marks.commonSides,'commonSides')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:commonSides');
    keysOk(row,KEYS.commonSides,'commonSides');claim(row.id,'commonSides');
    const [p,q]=segEnds(row.segment);
    const text=row.text??'공통';
    plainTextOk(text,'commonSides.text',row.id);
    if(text.length>6)bad('MARK_FIELD_INVALID:commonSides.text:'+row.id);
    const site=segmentLabelSite(row,p,q);
    objects.push({id:row.id,kind:'EQUATION_LABEL',target:row.segment,text,at:site.at,lineOwned:true,alternateAt:site.others,gaps:[8,6,10,20,32,48],priority:1,...(site.band?{lineBand:site.band}:{}),labelKind:'TEXT',...weightOf(row,'TEXT','commonSides')});
    factRolesByLabel[row.id]=role(row);
  }

  // --- dimension lines: a length between two points on a parallel line, with a bar, arrow or brace style
  const autoOffsets=resolveDimensionOffsets(plan,points,model);
  for(const row of list(marks.dimensions,'dimensions')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:dimensions');
    keysOk(row,KEYS.dimensions,'dimensions');claim(row.id,'dimensions');
    if(typeof row.from!=='string'||typeof row.to!=='string'||row.from===row.to)bad('MARK_FIELD_INVALID:dimensions.from:'+row.id);
    const a=at(row.from),b=at(row.to),distance=norm(sub(b,a));
    if(!(distance>1e-9))bad('DIMENSION_POINTS_COINCIDE:'+row.id);
    if(!DIMENSION_SIDES.includes(row.side))bad('DIMENSION_SIDE_INVALID:'+row.id);
    const style=row.style??'BAR';
    if(!DIMENSION_STYLES.includes(style))bad('DIMENSION_STYLE_INVALID:'+row.id);
    if(row.labelPlacement!==undefined && (style!=='CURVE' || !['OUTSIDE','CENTER_GAP'].includes(row.labelPlacement))){
      bad('DIMENSION_LABEL_PLACEMENT_INVALID:'+row.id);
    }
    // offset: 1..3, or "AUTO" (the tier is derived from the other dimensions on the same line and side)
    const offset=row.offset==='AUTO'?(autoOffsets[row.id]??bad('DIMENSION_OFFSET_INVALID:'+row.id)):(row.offset??1);
    if(!Number.isInteger(offset)||offset<1||offset>3)bad('DIMENSION_OFFSET_INVALID:'+row.id);
    if(row.extension!==undefined&&!DIMENSION_EXTENSIONS.includes(row.extension))bad('DIMENSION_EXTENSION_INVALID:'+row.id);
    if(row.offsetPx!==undefined&&(typeof row.offsetPx!=='number'||!Number.isFinite(row.offsetPx)||row.offsetPx<DIMENSION_OFFSET_PX_MIN||row.offsetPx>DIMENSION_OFFSET_PX_MAX))bad('DIMENSION_OFFSET_PX_INVALID:'+row.id);
    if(row.crossArcs!==undefined&&typeof row.crossArcs!=='boolean')bad('DIMENSION_CROSS_ARCS_INVALID:'+row.id);
    if(style==='CURVE'&&row.extension!==undefined)bad('DIMENSION_CURVE_FIELD_INVALID:'+row.id);   // a length curve has no extension lines
    if(style==='INLINE'&&(row.offset!==undefined&&row.offset!==1||row.offsetPx!==undefined||row.extension!==undefined||row.crossArcs!==undefined))bad('DIMENSION_INLINE_FIELD_INVALID:'+row.id);
    const parts=dimensionLabelParts(row);
    if(parts.conflict)bad('MARK_UNIT_INVALID:dimensions:'+row.id);
    const kind=row.labelKind??'MATH';
    if(!['MATH','TEXT'].includes(kind))bad('MARK_FIELD_INVALID:dimensions.labelKind:'+row.id);
    if(typeof parts.label!=='string'||!parts.label.trim()||parts.label.length>40)bad('DIMENSION_LABEL_REQUIRED:'+row.id);
    if(kind==='TEXT')plainTextOk(parts.label,'dimensions.label',row.id);
    const unit=unitOf({...row,unit:parts.unit},kind,true,'dimensions');
    if(row.value!==undefined){
      const declared=numberOf(row.value);
      if(declared===null||declared<=0)bad('MARK_FIELD_INVALID:dimensions.value:'+row.id);
      if(Math.abs(declared-distance)>1e-6*Math.max(1,declared))bad('DIMENSION_FACT_MISMATCH:'+row.id+':declared='+declared+':drawn='+distance.toFixed(6));
    }
    const frame=dimensionFrame(a,b,row.side,offset,row.offsetPx,style);
    if(!frame.ok)bad('DIMENSION_SIDE_AMBIGUOUS:'+row.id);
    objects.push({id:row.id,kind:'DIMENSION_LINE',refs:[row.from,row.to],side:row.side,style,offset,...(row.labelPlacement==='CENTER_GAP'?{labelPlacement:row.labelPlacement}:{}),...(row.offsetPx!==undefined?{offsetPx:row.offsetPx}:{}),...(row.extension==='NONE'?{extension:'NONE'}:{}),...(row.offset==='AUTO'?{autoOffset:true}:{}),labelText:parts.label,...(kind==='TEXT'?{labelKind:'TEXT'}:{}),...(unit?{unit}:{}),...weightOf(row,kind,'dimensions')});
    factRolesByLabel[row.id+'-label']=role(row);
  }

  // --- path total-length labels (E7): one label for the length of a whole bent path (three to eight points joined by drawn segments), tied to the path by a leader
  for(const row of list(marks.pathLabels,'pathLabels')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:pathLabels');
    keysOk(row,KEYS.pathLabels,'pathLabels');claim(row.id,'pathLabels');
    if(!Array.isArray(row.points)||row.points.length<3||row.points.length>8||row.points.some(id=>typeof id!=='string')||new Set(row.points).size!==row.points.length)bad('PATH_LABEL_POINTS_INVALID:'+row.id);
    if(row.closed!==undefined&&row.closed!==true)bad('PATH_LABEL_CLOSED_INVALID:'+row.id);
    if(row.anchor!==undefined&&(row.closed===true||pathLabelAnchorFraction(row.anchor)===null))bad('PATH_LABEL_ANCHOR_INVALID:'+row.id);
    if(row.side!==undefined&&(row.closed===true||!PATH_LABEL_SIDES.includes(row.side)))bad('PATH_LABEL_SIDE_INVALID:'+row.id);
    if(row.leader!==undefined&&!['AUTO','NEVER'].includes(row.leader))bad('PATH_LABEL_LEADER_INVALID:'+row.id);   // (G11) AUTO (default): a second round of places when the first finds none; NEVER: none
    const closed=row.closed===true,ring=closed?[...row.points,row.points[0]]:row.points;   // closed: the label is for a whole perimeter, the last point joins back to the first
    const coords=ring.map(at),pathSegments=[];let total=0;
    for(let i=0;i+1<ring.length;i++){
      const a=ring[i],b=ring[i+1];
      const hit=(plan.displaySegments||[]).find(s=>segmentIds.has(s.id)&&Array.isArray(s.refs)&&((s.refs[0]===a&&s.refs[1]===b)||(s.refs[0]===b&&s.refs[1]===a)));
      if(!hit)bad('PATH_LABEL_SEGMENT_NOT_DRAWN:'+row.id+':'+a+'-'+b);
      pathSegments.push(hit.id);total+=norm(sub(coords[i+1],coords[i]));
    }
    const parts=dimensionLabelParts(row);
    if(parts.conflict)bad('MARK_UNIT_INVALID:pathLabels:'+row.id);
    const kind=row.labelKind??'MATH';
    if(!['MATH','TEXT'].includes(kind))bad('MARK_FIELD_INVALID:pathLabels.labelKind:'+row.id);
    if(typeof parts.label!=='string'||!parts.label.trim()||parts.label.length>40)bad('PATH_LABEL_LABEL_REQUIRED:'+row.id);
    if(kind==='TEXT')plainTextOk(parts.label,'pathLabels.label',row.id);
    const unit=unitOf({...row,unit:parts.unit},kind,true,'pathLabels');
    if(row.value!==undefined){
      const declared=numberOf(row.value);
      if(declared===null||declared<=0)bad('MARK_FIELD_INVALID:pathLabels.value:'+row.id);
      if(Math.abs(declared-total)>1e-6*Math.max(1,declared))bad('PATH_LABEL_FACT_MISMATCH:'+row.id+':declared='+declared+':drawn='+total.toFixed(6));
    }
    // (G11) the pieces of the path that already carry another length (a dimension between their two ends, a segment label on them, another path label over them): the second round of
    // places never starts this label's leader on such a piece, or the total would read as that piece's own length
    const pairKey=(a,b)=>[a,b].sort().join('|'),labeled=new Set();
    if(!closed){
      const pieceIndex=new Map(pathSegments.map((sid,i)=>[pairKey(ring[i],ring[i+1]),i]));
      for(const d of Array.isArray(marks.dimensions)?marks.dimensions:[])if(d&&pieceIndex.has(pairKey(d.from,d.to)))labeled.add(pieceIndex.get(pairKey(d.from,d.to)));
      for(const e of Array.isArray(marks.expressionLabels)?marks.expressionLabels:[]){const i=pathSegments.indexOf(e?.ownerSegment);if(i>=0)labeled.add(i);}
      for(const other of Array.isArray(marks.pathLabels)?marks.pathLabels:[]){
        if(!other||other===row||!Array.isArray(other.points))continue;
        for(let i=0;i+1<other.points.length;i++)if(pieceIndex.has(pairKey(other.points[i],other.points[i+1])))labeled.add(pieceIndex.get(pairKey(other.points[i],other.points[i+1])));
      }
    }
    objects.push({id:row.id,kind:'PATH_LABEL',refs:[...row.points],segments:pathSegments,...(closed?{closed:true}:{}),...(row.anchor!==undefined?{anchorAt:pathLabelAnchorFraction(row.anchor)}:{}),...(row.side!==undefined?{side:row.side}:{}),...(row.leader==='NEVER'?{leader:'NEVER'}:{}),...(labeled.size?{labeledPieces:[...labeled].sort((a,b)=>a-b)}:{}),labelText:parts.label,...(kind==='TEXT'?{labelKind:'TEXT'}:{}),...(unit?{unit}:{}),...weightOf(row,kind,'pathLabels')});
    factRolesByLabel[row.id+'-label']=role(row);
  }

  // --- highlighted circle arcs
  const arcColorLengths=new Map();
  for(const row of list(marks.arcs,'arcs')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:arcs');
    keysOk(row,KEYS.arcs,'arcs');claim(row.id,'arcs');
    if(row.openEnds!==undefined&&(!Array.isArray(row.openEnds)||!row.openEnds.length||new Set(row.openEnds).size!==row.openEnds.length||row.openEnds.some(end=>!['from','to'].includes(end))))bad('ARC_OPEN_ENDS_INVALID:'+row.id);
    const circle=model.circles?.[row.circle];if(!circle)bad('MARK_TARGET_UNKNOWN:'+row.circle);
    const [cx,cy,r]=circle.approximation,center=at(row.center),start=at(row.from),end=at(row.to);
    if(Math.hypot(center[0]-cx,center[1]-cy)>1e-6*Math.max(1,r))bad('ARC_CENTER_MISMATCH:'+row.id);
    for(const [name,p] of [[row.from,start],[row.to,end]])if(Math.abs(norm(sub(p,center))-r)>1e-6*Math.max(1,r))bad('ARC_ENDPOINT_NOT_ON_CIRCLE:'+name);
    if(row.from===row.to||norm(sub(start,end))<1e-9)bad('ARC_ENDPOINTS_COINCIDE:'+row.id);
    const ccw=(((Math.atan2(end[1]-center[1],end[0]-center[0])-Math.atan2(start[1]-center[1],start[0]-center[0]))%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
    let sweep;
    if(row.side==='CCW'||row.side==='CW')sweep=row.side;
    else if(row.side===undefined||row.side==='MINOR'||row.side==='MAJOR'){
      if(Math.abs(ccw-Math.PI)<1e-9)bad('ARC_SIDE_AMBIGUOUS:'+row.id);
      const minorCcw=ccw<Math.PI;sweep=(row.side==='MAJOR')===minorCcw?'CW':'CCW';
    }else bad('MARK_FIELD_INVALID:arcs.side:'+row.id);
    const kind=row.labelKind??(row.unit!==undefined?'MATH':'DEGREE');   // a unit goes with a math label: it names a length, not an angle
    // TEXT writes the label as plain Korean text (a name such as "호 AB"); DEGREE, NAME and MATH are the angle-style math labels.
    if(!['DEGREE','NAME','MATH','TEXT'].includes(kind))bad('MARK_FIELD_INVALID:arcs.labelKind:'+row.id);
    if(kind==='TEXT'&&row.label!==undefined)plainTextOk(String(row.label),'arcs.label',row.id);
    // The same for an arc: a length such as 4pi is a MATH label (labelKind "MATH", or a unit); the default DEGREE kind would write 4pi with a degree sign.
    if(kind==='DEGREE'&&row.label!==undefined&&PI_IN_LABEL.test(String(row.label)))bad('ARC_DEGREE_LABEL_HAS_PI:'+row.id);
    const unit=unitOf(row,kind,row.label!==undefined,'arcs');
    if(row.dashed!==undefined&&(typeof row.dashed!=='boolean'||row.dashed&&row.highlight===false))bad('ARC_DASH_INVALID:'+row.id);
    const object={id:row.id,kind:'CIRCULAR_ARC',centerPoint:row.center,startPoint:row.from,endPoint:row.to,sweep,highlight:row.highlight!==false,...(row.dashed?{dash:true}:{})};
    // color (G13c, C1): a palette colour for the arc's line; arcs of one colour are one relation, so they must have the same length (radius x angle, relative 1e-6). An arc that is not drawn (highlight false) has no colour.
    if(row.color!==undefined){
      if(!isPaletteName(row.color)||row.highlight===false)bad('ARC_COLOR_INVALID:'+row.id);
      const length=r*(sweep==='CCW'?ccw:2*Math.PI-ccw);
      const same=arcColorLengths.get(row.color);
      if(same&&Math.abs(same.length-length)>1e-6*Math.max(1,same.length))bad('ARC_COLOR_GROUP_MISMATCH:'+same.id+'&'+row.id+':'+row.color);
      if(!same)arcColorLengths.set(row.color,{id:row.id,length});
      object.color=row.color;
    }
    // labelPlacement LEADER (E32): the label stands anywhere free, outside or inside the circle, on a leader that starts on this arc (a thin arc, several arcs of one circle); AUTO (default) is unchanged
    if(row.labelPlacement!==undefined){
      if(!ARC_LABEL_PLACEMENTS.includes(row.labelPlacement))bad('ARC_LABEL_PLACEMENT_INVALID:'+row.id);
      if(row.label===undefined)bad('ARC_LABEL_PLACEMENT_NEEDS_LABEL:'+row.id);
      if(row.labelPlacement==='LEADER')object.labelPlacement='LEADER';
    }
    if(row.label!==undefined){object.labelText=String(row.label);object.labelKind=kind;if(unit)object.unit=unit;factRolesByLabel[row.id+'-label']=role(row);Object.assign(object,weightOf(row,kind,'arcs'));}
    objects.push(object);
  }

  // --- construction traces (compass arcs): a thin arc of the declared radius around each intersection it produces
  for(const row of list(marks.traces,'traces')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:traces');
    keysOk(row,KEYS.traces,'traces');claim(row.id,'traces');
    const center=at(row.center);
    if(!row.radius||typeof row.radius!=='object'||Array.isArray(row.radius))bad('TRACE_RADIUS_INVALID:'+row.id);
    const radiusKeys=Object.keys(row.radius);
    if(radiusKeys.length!==1||!['point','segment'].includes(radiusKeys[0]))bad('TRACE_RADIUS_INVALID:'+row.id);
    let radiusPoint=null,radiusSegment=null,radius;
    if(radiusKeys[0]==='point'){
      radiusPoint=row.radius.point;
      if(typeof radiusPoint!=='string'||radiusPoint===row.center)bad('TRACE_RADIUS_INVALID:'+row.id);
      radius=norm(sub(at(radiusPoint),center));
    }else{
      radiusSegment=row.radius.segment;
      if(typeof radiusSegment!=='string')bad('TRACE_RADIUS_INVALID:'+row.id);
      const [p,q]=segEnds(radiusSegment);radius=norm(sub(q,p));
    }
    if(!(radius>1e-12))bad('TRACE_RADIUS_INVALID:'+row.id);
    if(!Array.isArray(row.through)||row.through.length<1||row.through.length>8||row.through.some(id=>typeof id!=='string'))bad('MARK_FIELD_INVALID:traces.through:'+row.id);
    if(new Set(row.through).size!==row.through.length)bad('TRACE_TARGETS_DEGENERATE:'+row.id);
    for(const id of row.through){
      if(id===row.center)bad('TRACE_TARGETS_DEGENERATE:'+row.id);
      const p=at(id);
      if(Math.abs(norm(sub(p,center))-radius)>1e-6*Math.max(1,radius))bad('TRACE_TARGET_NOT_ON_ARC:'+id);
    }
    const span=row.spanDeg===undefined?24:numberOf(row.spanDeg);
    if(span===null||span<2||span>120)bad('TRACE_SPAN_INVALID:'+row.id);
    // span JOIN (E8b): one continuous arc from the first to the last of the stated intersections (spanDeg/2 past each end) instead of a short arc around each.
    if(row.span!==undefined&&row.span!=='JOIN')bad('TRACE_SPAN_INVALID:'+row.id);
    const join=row.span==='JOIN'&&row.through.length>1;
    if(join){
      const angles=row.through.map(id=>{const p=at(id);return Math.atan2(p[1]-center[1],p[0]-center[0]);}).sort((p,q)=>p-q);
      let gap=2*Math.PI-(angles[angles.length-1]-angles[0]);
      for(let i=1;i<angles.length;i++)gap=Math.max(gap,angles[i]-angles[i-1]);
      if((2*Math.PI-gap)*180/Math.PI+span>TRACE_JOIN_MAX_DEGREES)bad('TRACE_JOIN_TOO_WIDE:'+row.id);
    }
    // labelAt (E8b): where around the circle the label stands: START / MID / END of the drawn arc (the counter-clockwise start, its middle, its other end) or a direction in degrees (0 = right, 90 = up).
    if(row.labelAt!==undefined){
      const named=['START','MID','END'].includes(row.labelAt),degrees=typeof row.labelAt==='number'&&Number.isFinite(row.labelAt);
      if(!named&&!degrees)bad('TRACE_LABEL_AT_INVALID:'+row.id);
      if(row.label===undefined)bad('TRACE_LABEL_AT_NEEDS_LABEL:'+row.id);
    }
    const label=row.label===undefined?null:String(row.label);
    const kind=row.labelKind??'MATH';
    if(!['MATH','TEXT'].includes(kind))bad('MARK_FIELD_INVALID:traces.labelKind:'+row.id);
    const unit=unitOf(row,kind,label!==null,'traces');
    // MATH: the construction order digit 1..99, or with a unit the length that radius stands for (a positive number or one letter);
    // TEXT: a plain Korean mark such as the order sign (up to 40 characters).
    if(label!==null){
      if(kind==='TEXT'){if(label.trim()===''||label.length>40||/[\r\n\t\\$]/.test(label))bad('TRACE_LABEL_INVALID:'+row.id);}
      else if(unit?!/^(?:[0-9]+(?:\.[0-9]+)?|[A-Za-z])$/.test(label)||/^0+(?:\.0+)?$/.test(label):!/^[1-9][0-9]?$/.test(label))bad('TRACE_LABEL_INVALID:'+row.id);
    }
    const object={id:row.id,kind:'TRACE_ARC',centerPoint:row.center,through:[...row.through],spanDeg:span,...(radiusPoint?{radiusPoint}:{radiusSegment}),...(join?{span:'JOIN'}:{}),...(row.labelAt!==undefined?{labelAt:row.labelAt}:{})};
    if(label!==null){object.labelText=label;if(kind==='TEXT')object.labelKind='TEXT';if(unit)object.unit=unit;factRolesByLabel[row.id+'-label']=role(row);Object.assign(object,weightOf(row,kind,'traces'));}
    objects.push(object);
  }

  // --- facts the final SVG must show (checked only by the observer, from the drawn primitives)
  for(const row of list(marks.facts,'facts')){
    if(!row||typeof row!=='object'||Array.isArray(row))bad('MARK_FIELD_INVALID:facts');
    keysOk(row,KEYS.facts,'facts');
    if(row.kind==='ON_CIRCLE'){
      if(!Array.isArray(row.points)||!row.points.length)bad('MARK_FIELD_INVALID:facts.points');
      row.points.forEach(at);
      if(!model.circles?.[row.circle])bad('MARK_TARGET_UNKNOWN:'+row.circle);
      if(!(plan.displayCircles??[]).includes(row.circle))bad('FACT_TARGET_NOT_DRAWN:'+row.circle);
    }else if(row.kind==='TANGENT_PERPENDICULAR'){
      at(row.center);at(row.contact);
      if(!(plan.displayLines??[]).includes(row.tangent)&&!segmentIds.has(row.tangent))bad('FACT_TARGET_NOT_DRAWN:'+row.tangent);
    }else bad('MARK_FIELD_INVALID:facts.kind');
  }
  // --- region fills (plane-regions.mjs)
  const regionFacts=regionSpec(plan,model,points,used);
  objects.push(...regionFacts.objects);Object.assign(factRolesByLabel,regionFacts.factRolesByLabel);
  return {objects,factRolesByLabel};
}

// Every point id a plane mark draws on: each must be a displayed point.
export function planeMarkPointRefs(plan){
  const marks=plan?.planeMarks;if(!marks||typeof marks!=='object')return [];
  const refs=[];
  for(const row of Array.isArray(marks.angles)?marks.angles:[])if(Array.isArray(row?.refs))refs.push(...row.refs);
  for(const row of Array.isArray(marks.arcs)?marks.arcs:[])refs.push(row?.center,row?.from,row?.to);
  for(const row of Array.isArray(marks.dimensions)?marks.dimensions:[])refs.push(row?.from,row?.to);
  for(const row of Array.isArray(marks.pathLabels)?marks.pathLabels:[])if(Array.isArray(row?.points))refs.push(...row.points);
  for(const row of Array.isArray(marks.textLabels)?marks.textLabels:[])if(typeof row?.at==='string')refs.push(row.at);
  for(const row of Array.isArray(marks.callouts)?marks.callouts:[]){if(Array.isArray(row?.path))refs.push(...row.path);if(row?.kind==='ANGLE'){refs.push(row.vertex);if(Array.isArray(row.rays))refs.push(...row.rays);}}   // E37: the points a callout draws again
  for(const row of Array.isArray(marks.angleSums)?marks.angleSums:[])if(typeof row?.at==='string')refs.push(row.at);
  for(const row of Array.isArray(marks.traces)?marks.traces:[]){refs.push(row?.center,row?.radius?.point,...(Array.isArray(row?.through)?row.through:[]));}
  for(const row of Array.isArray(marks.facts)?marks.facts:[]){if(Array.isArray(row?.points))refs.push(...row.points);refs.push(row?.center,row?.contact);}
  return [...refs,...regionPointRefs(plan)].filter(id=>typeof id==='string');
}

// ---- framing room for arc labels (E11) -------------------------------------------------------------------------------------------------
// A label on a circular arc stands OUTSIDE its circle (the layout tries the directions that point away from the centre, gap 14 px and up).
// The tight plane-figure frame leaves too little canvas there, so a plan with labelled arcs widens its model bounds until every label has
// room on the sides its arc faces. Sizes are px estimates at a conservative font (the policy font is 20 to 32 px, measured later); a plan
// without a labelled arc is returned unchanged, so every other figure keeps its frame byte for byte.
export const ARC_LABEL_FONT_ESTIMATE_PX=26;
const ARC_LABEL_FIRST_GAP_PX=18,ARC_LABEL_SAFE_PX=12,ARC_LABEL_VIEW_MARGIN_PX=32,ARC_LABEL_FACING=0.38;
export function arcLabelBoxEstimate(row){
  const text=String(row.label),font=ARC_LABEL_FONT_ESTIMATE_PX,kind=row.labelKind??(row.unit!==undefined?'MATH':'DEGREE');
  const hangul=/[ᄀ-ᇿ㄰-㆏㈀-㋿가-힯]/;
  let em;
  // a plain-text label with a symbol (△ABC=75cm², ∠A) stands taller and wider than its letters suggest (E32): the symbols take a full em and the line box is 1.5 em
  const symbolic=kind==='TEXT'&&/[△▲▽∠□◇∥⊥²³]/u.test(text);
  if(kind==='TEXT')em=[...text].reduce((sum,ch)=>sum+(hangul.test(ch)?1.05:/[△▲▽∠□◇∥⊥]/u.test(ch)?1.15:0.6),0);
  else{
    em=[...text.replace(/\s+/g,'')].length*0.62+(kind==='DEGREE'?0.45:kind==='NAME'?0.8:0);
    if(row.unit!==undefined)em+=String(row.unit).length*0.6+(/[A-Za-z]$/.test(text)?0.25:0);
  }
  return {width:Math.ceil(em*font),height:Math.ceil(font*(kind!=='TEXT'&&/[\/^_]|sqrt/.test(text)?2.0:symbolic?1.5:1.1))};
}
// Where each labelled arc's label hangs: the arc's middle (model units), the outward unit vector, the arc's own extreme points and the label size estimate.
export function arcLabelSites(plan,model,points){
  const rows=Array.isArray(plan?.planeMarks?.arcs)?plan.planeMarks.arcs:[],sites=[];
  for(const row of rows){
    if(!row||typeof row!=='object'||row.label===undefined)continue;
    try{
      const [cx,cy,r]=model.circles[row.circle].approximation,center=points[row.center].approximation,start=points[row.from].approximation,end=points[row.to].approximation;
      const a0=Math.atan2(start[1]-center[1],start[0]-center[0]);
      const ccw=(((Math.atan2(end[1]-center[1],end[0]-center[0])-a0)%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
      if(!(ccw>1e-9)||(Math.abs(ccw-Math.PI)<1e-9&&(row.side===undefined||row.side==='MINOR'||row.side==='MAJOR')))continue;
      const counter=row.side==='CCW'||(row.side!=='CW'&&(row.side==='MAJOR')!==(ccw<Math.PI));
      const span=counter?ccw:2*Math.PI-ccw,direction=counter?1:-1,middle=a0+direction*span/2;
      const extremes=[0,1,2,3].map(k=>k*Math.PI/2).filter(angle=>(((angle-a0)*direction)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)<=span).map(angle=>[cx+r*Math.cos(angle),cy+r*Math.sin(angle)]);
      sites.push({id:row.id,anchor:[cx+r*Math.cos(middle),cy+r*Math.sin(middle)],outward:[Math.cos(middle),Math.sin(middle)],extremes,...arcLabelBoxEstimate(row)});
    }catch{/* planeMarkSpec reports the real error */}
  }
  return sites;
}
// ---- joined trace arcs (E8b): the frame includes the whole arc, and room for its order label ----------------------------------------------------
// A trace arc with span JOIN (or a label with labelAt) may reach well past the displayed points, so a plane frame fitted to the points would clip it.
// Only a trace that uses one of those two new fields adds frame room; a plan with the old trace keeps its frame byte for byte.
/** The arcs a trace draws and the circle they lie on, from the displayed points (model units, angles in radians, counter-clockwise): {center,radius,arcs:[{start,sweep}],anchor}. */
function traceGeometry(plan,row,points){
  const center=points[row.center].approximation;let radius;
  if(row.radius?.point!==undefined)radius=norm(sub(points[row.radius.point].approximation,center));
  else{const s=(plan.displaySegments||[]).find(x=>x.id===row.radius?.segment);const [p,q]=s.refs.map(id=>points[id].approximation);radius=norm(sub(q,p));}
  const span=row.spanDeg===undefined?24:numberOf(row.spanDeg),pad=span*Math.PI/360,full=2*Math.PI;
  const angles=row.through.map(id=>{const p=points[id].approximation;return Math.atan2(p[1]-center[1],p[0]-center[0]);});
  let arcs;
  if(row.span==='JOIN'&&angles.length>1){
    const sorted=angles.map(a=>((a%full)+full)%full).sort((p,q)=>p-q);
    const gaps=sorted.map((a,i)=>(((sorted[(i+1)%sorted.length]-a)%full)+full)%full||full);
    const largest=gaps.indexOf(Math.max(...gaps));
    arcs=[{start:sorted[(largest+1)%sorted.length]-pad,sweep:full-gaps[largest]+2*pad}];
  }else arcs=angles.map(a=>({start:a-pad,sweep:2*pad}));
  const first=arcs[0],at=row.labelAt;
  const anchor=at==='START'?first.start:at==='END'?first.start+first.sweep:typeof at==='number'?at*Math.PI/180:(row.span==='JOIN'&&angles.length>1)||at==='MID'?first.start+first.sweep/2:angles[0];
  return {center,radius,arcs,anchor};
}
const traceExtremes=(geometry,arc)=>{
  const {center,radius}=geometry,full=2*Math.PI,out=[arc.start,arc.start+arc.sweep].map(a=>[center[0]+radius*Math.cos(a),center[1]+radius*Math.sin(a)]);
  for(let k=0;k<4;k++){const a=k*Math.PI/2;if((((a-arc.start)%full)+full)%full<=arc.sweep)out.push([center[0]+radius*Math.cos(a),center[1]+radius*Math.sin(a)]);}
  return out;
};
/** Model points a joined trace arc reaches (its ends and the axis extremes it passes), for the plane frame. */
export function traceJoinExtentPoints(plan,points){
  const rows=Array.isArray(plan?.planeMarks?.traces)?plan.planeMarks.traces:[],out=[];
  for(const row of rows){
    if(!row||typeof row!=='object'||row.span!=='JOIN'||!Array.isArray(row.through)||row.through.length<2)continue;
    try{const geometry=traceGeometry(plan,row,points);for(const arc of geometry.arcs)out.push(...traceExtremes(geometry,arc));}catch{/* planeMarkSpec reports the real error */}
  }
  return out;
}
/** The label sites of traces with a joined arc or a labelAt, in the shape arcLabelSites gives (anchor on the circle, outward unit vector, the arc's extreme points, label size). */
export function traceLabelSites(plan,points){
  const rows=Array.isArray(plan?.planeMarks?.traces)?plan.planeMarks.traces:[],sites=[];
  for(const row of rows){
    if(!row||typeof row!=='object'||row.label===undefined||(row.span!=='JOIN'&&row.labelAt===undefined)||!Array.isArray(row.through)||!row.through.length)continue;
    try{
      const geometry=traceGeometry(plan,row,points),{center,radius,anchor}=geometry;
      sites.push({id:row.id,anchor:[center[0]+radius*Math.cos(anchor),center[1]+radius*Math.sin(anchor)],outward:[Math.cos(anchor),Math.sin(anchor)],
        extremes:geometry.arcs.flatMap(arc=>traceExtremes(geometry,arc)),...arcLabelBoxEstimate({label:String(row.label),labelKind:row.labelKind??'MATH',unit:row.unit})});
    }catch{/* planeMarkSpec reports the real error */}
  }
  return sites;
}
export function arcLabelFraming(plan,model,points,bounds,canvas){
  if(!isPlaneFigure(plan))return bounds;
  const sites=[...arcLabelSites(plan,model,points),...traceLabelSites(plan,points)];
  if(!sites.length)return bounds;
  let {xMin,xMax,yMin,yMax}=bounds;
  for(const site of sites)for(const [x,y] of [site.anchor,...site.extremes]){xMin=Math.min(xMin,x);xMax=Math.max(xMax,x);yMin=Math.min(yMin,y);yMax=Math.max(yMax,y);}
  const M=ARC_LABEL_VIEW_MARGIN_PX,plotW=canvas.width-2*M,plotH=canvas.height-2*M;
  for(let pass=0;pass<80;pass++){
    const sx=Math.min(plotW/(xMax-xMin),plotH/(yMax-yMin)),left=M+(plotW-sx*(xMax-xMin))/2,top=M+(plotH-sx*(yMax-yMin))/2;
    const grow={left:0,right:0,top:0,bottom:0};
    for(const site of sites){
      const X=left+(site.anchor[0]-xMin)*sx,Y=top+(yMax-site.anchor[1])*sx,[ux,uy]=site.outward,gap=ARC_LABEL_FIRST_GAP_PX,safe=ARC_LABEL_SAFE_PX;
      if(ux>ARC_LABEL_FACING)grow.right=Math.max(grow.right,X+gap+site.width-(canvas.width-safe));
      if(ux<-ARC_LABEL_FACING)grow.left=Math.max(grow.left,safe-(X-gap-site.width));
      if(uy>ARC_LABEL_FACING)grow.top=Math.max(grow.top,safe-(Y-gap-site.height));
      if(uy<-ARC_LABEL_FACING)grow.bottom=Math.max(grow.bottom,Y+gap+site.height-(canvas.height-safe));
    }
    if(Math.max(grow.left,grow.right,grow.top,grow.bottom)<=0.05)break;
    xMin-=Math.max(grow.left,0)/sx;xMax+=Math.max(grow.right,0)/sx;yMin-=Math.max(grow.bottom,0)/sx;yMax+=Math.max(grow.top,0)/sx;
  }
  return {xMin,xMax,yMin,yMax};
}

// ---- framing room for dimension lines and their labels (E7) ------------------------------------------------------------------------------------
// A dimension line stands a fixed number of px outside its two points, with its label beyond it, so the tight plane frame has no canvas there. A plan with
// dimensions widens its model bounds on the sides they face until the lines, the labels (size estimated, as for arc labels) and a safe margin all fit; a
// plan without one is returned unchanged, so every other figure keeps its frame byte for byte.
const DIMENSION_LABEL_GAP_PX=8,DIMENSION_VIEW_SAFE_PX=14;
export function dimensionSites(plan,points,model){
  plan=resolveDimensionSides(plan,points,model);
  const rows=Array.isArray(plan?.planeMarks?.dimensions)?plan.planeMarks.dimensions:[],sites=[];
  let tiers={};try{tiers=resolveDimensionOffsets(plan,points,model);}catch{/* planeMarkSpec reports the real error */}
  for(const row of rows){
    if(!row||typeof row!=='object')continue;
    try{
      const a=points[row.from].approximation,b=points[row.to].approximation,parts=dimensionLabelParts(row),kind=row.labelKind??'MATH';
      sites.push({from:a,to:b,side:row.side,offset:row.offset==='AUTO'?(tiers[row.id]??1):(row.offset??1),offsetPx:row.offsetPx,style:row.style??'BAR',...arcLabelBoxEstimate({label:String(parts.label),labelKind:kind,unit:parts.unit})});
    }catch{/* planeMarkSpec reports the real error */}
  }
  return sites;
}
export function dimensionFraming(plan,model,points,bounds,canvas,extraSites=[]){
  if(!planeMarksAllowed(plan,model))return bounds;
  const sites=[...dimensionSites(plan,points,model),...extraSites];   // extraSites (E37): the dimension lines of the callouts
  if(!sites.length)return bounds;
  let {xMin,xMax,yMin,yMax}=bounds;
  for(let pass=0;pass<80;pass++){
    const M=ARC_LABEL_VIEW_MARGIN_PX,plotW=canvas.width-2*M,plotH=canvas.height-2*M;
    const sx=Math.min(plotW/(xMax-xMin),plotH/(yMax-yMin)),left=M+(plotW-sx*(xMax-xMin))/2,top=M+(plotH-sx*(yMax-yMin))/2;
    const grow={left:0,right:0,top:0,bottom:0};
    for(const site of sites){
      const P=[left+(site.from[0]-xMin)*sx,top+(yMax-site.from[1])*sx],Q=[left+(site.to[0]-xMin)*sx,top+(yMax-site.to[1])*sx];
      if(!(Math.hypot(Q[0]-P[0],Q[1]-P[1])>1e-9))continue;
      const {n,dist}=dimensionFrame(P,Q,site.side,site.offset,site.offsetPx,site.style);
      const support=Math.abs(n[0])*site.width/2+Math.abs(n[1])*site.height/2,reach=dist+DIMENSION_LABEL_GAP_PX+support,mid=[(P[0]+Q[0])/2,(P[1]+Q[1])/2];
      const centre=[mid[0]+n[0]*reach,mid[1]+n[1]*reach];
      const corners=[[P[0]+n[0]*dist,P[1]+n[1]*dist],[Q[0]+n[0]*dist,Q[1]+n[1]*dist],
        [centre[0]-site.width/2,centre[1]-site.height/2],[centre[0]+site.width/2,centre[1]-site.height/2],[centre[0]-site.width/2,centre[1]+site.height/2],[centre[0]+site.width/2,centre[1]+site.height/2]];
      for(const [X,Y] of corners){
        grow.left=Math.max(grow.left,DIMENSION_VIEW_SAFE_PX-X);grow.right=Math.max(grow.right,X-(canvas.width-DIMENSION_VIEW_SAFE_PX));
        grow.top=Math.max(grow.top,DIMENSION_VIEW_SAFE_PX-Y);grow.bottom=Math.max(grow.bottom,Y-(canvas.height-DIMENSION_VIEW_SAFE_PX));
      }
    }
    if(Math.max(grow.left,grow.right,grow.top,grow.bottom)<=0.05)break;
    xMin-=Math.max(grow.left,0)/sx;xMax+=Math.max(grow.right,0)/sx;yMin-=Math.max(grow.bottom,0)/sx;yMax+=Math.max(grow.top,0)/sx;
  }
  return {xMin,xMax,yMin,yMax};
}
