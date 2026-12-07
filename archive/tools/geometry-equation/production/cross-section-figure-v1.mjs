import {fileURLToPath} from 'node:url';
import {pythonWorker} from './worker.mjs';
import {typesetter} from './typography.mjs';
import {PALETTE} from './palette.mjs';
import {objectSha,bytesSha} from '../../pipeline-core/canonical.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from '../verify-rendered-layout.mjs';
import {readAccessibilityDescription} from './accessibility-description.mjs';

// Draft: independent final-byte observer and rendered layout are required before publication.
export const FIGURE_CAPABILITY='cross-section-figure-v1';
const SCRIPT=fileURLToPath(new URL('cross-section-model-worker.py',import.meta.url));
const OBSERVER=fileURLToPath(new URL('cross-section-observer-worker.py',import.meta.url));
const keys=(o,a)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>a.includes(k));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const top=['capability','section','caption','sourceConditions','newVisualInformation','sourceQuote','accessibilityDescription'];
export async function checkCrossSectionPlan(plan){
  if(!keys(plan,top)||plan.capability!==FIGURE_CAPABILITY)throw Error('SECTION_PLAN_INVALID');
  readAccessibilityDescription(plan);
  if(typeof plan.caption!=='string'||!plan.caption.trim()||plan.caption.length>200||/[\r\n]/.test(plan.caption))throw Error('SECTION_CAPTION_INVALID');
  if(plan.section?.parameter && !plan.caption.includes('한 예'))throw Error('SECTION_PARAMETER_EXAMPLE_REQUIRED');
  const response=await pythonWorker({section:plan.section},{script:SCRIPT});
  if(response.status!=='OK')throw Error(response.result?.code??'SECTION_MODEL_INVALID');
  return response.result;
}
export const crossSectionFigureSize=()=>({width:600,height:420});
const project=([x,y,z])=>[0.866025403784*x-0.5*y,-0.25*x-0.433012701892*y-0.866025403784*z];
function sectionVertices(axis,shape,t,w){
 if(axis==='X')return shape==='SQUARE'?[[t,0,0],[t,w,0],[t,w,w],[t,0,w]]:[[t,0,0],[t,w,0],[t,w/2,w*Math.sqrt(3)/2]];
 return shape==='SQUARE'?[[0,0,t],[w,0,t],[w,w,t],[0,w,t]]:[[0,0,t],[w,0,t],[0,w,t]];
}
export function buildCrossSectionPrimitives(m){
 const lo=m.domain[0], rows=m.samples.map(([t,w])=>sectionVertices(m.axis,m.shape,t-lo,w));
 const section=sectionVertices(m.axis,m.shape,m.sample-lo,m.sideAtSample);
 return {outlines:section.map((_,j)=>rows.map(row=>row[j])),section,ends:[rows[0],rows.at(-1)]};
}
export function crossSectionStatic({plan,model,identity,typographyPolicy}){
 const p=buildCrossSectionPrimitives(model),span=model.domain[1]-model.domain[0], maxSide=Math.max(...model.samples.map(row=>row[1]));
 const axes=model.axis==='X'?[[[0,0,0],[span*1.08,0,0],'x-axis'],[[0,0,0],[0,maxSide*1.12,0],'y-axis']]:[[[0,0,0],[0,0,span*1.08],'height-axis']];
 const all=[...p.outlines.flat(),...p.section,...axes.flatMap(a=>a.slice(0,2))].map(project);
 let minX=Math.min(...all.map(v=>v[0])),maxX=Math.max(...all.map(v=>v[0])),minY=Math.min(...all.map(v=>v[1])),maxY=Math.max(...all.map(v=>v[1]));
 if(maxX-minX<1e-7||maxY-minY<1e-7)throw Error('SECTION_PROJECTION_DEGENERATE');
 const scale=Math.min(410/(maxX-minX),210/(maxY-minY));
 const map=v=>{const q=project(v);return [100+(q[0]-minX)*scale,150+(q[1]-minY)*scale]};
 const n=v=>Number(v.toFixed(3));
 const pts=v=>v.map(q=>map(q).map(n).join(',')).join(' ');
 const parts=['<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420" role="img" lang="ko" aria-labelledby="visual-title visual-desc" data-safe-margin="12" data-cross-section-version="v1" style="max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round">',`<title id="visual-title">${esc(plan.caption)}</title><desc id="visual-desc">${esc(plan.accessibilityDescription??'밑면과 그에 수직이거나 평행한 단면을 나타낸 그림이다.')}</desc>`,'<rect width="600" height="420" fill="#fff"/>'];
 for(const [from,to,id] of axes){const a=map(from),b=map(to),dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy),ux=dx/length,uy=dy/length;
  const left=[b[0]-9*ux+4*uy,b[1]-9*uy-4*ux],right=[b[0]-9*ux-4*uy,b[1]-9*uy+4*ux];
  parts.push(`<line data-role="axis" data-axis-id="${id}" x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="#111" stroke-width="1.2"/><polyline points="${left.map(n).join(',')} ${b.map(n).join(',')} ${right.map(n).join(',')}" fill="none" stroke="#111" stroke-width="1.2"/>`);
 }
 for(let i=0;i<p.outlines.length;i++)parts.push(`<polyline data-outline="${i}" points="${pts(p.outlines[i])}" fill="none" stroke="${model.axis==='X'&&i===1?PALETTE.BLUE.line:'#111'}" stroke-width="1.6"/>`);
 for(let i=0;i<2;i++){const first=map(p.ends[i][0]);if(p.ends[i].some(v=>Math.hypot(...map(v).map((x,j)=>x-first[j]))>0.01))parts.push(`<polygon data-end="${i}" points="${pts(p.ends[i])}" fill="none" stroke="${model.axis==='Z'&&i===0?PALETTE.BLUE.line:'#111'}" stroke-width="1.4"/>`);}
 parts.push(`<polygon data-section="representative" points="${pts(p.section)}" fill="none" stroke="${PALETTE.WARM.line}" stroke-width="2.05"/>`);
 const font=typographyPolicy.baseFontPx,typeset=typesetter(),placed=[];
 // Test actual projected edges, not their bounding boxes; include a margin for stroke and browser rounding.
 const edges=[];const addPath=(points,closed=false)=>{for(let i=1;i<points.length;i++)edges.push([points[i-1],points[i]]);if(closed&&points.length>2)edges.push([points.at(-1),points[0]]);};
 for(const row of p.outlines)addPath(row.map(map));for(const row of p.ends)addPath(row.map(map),true);addPath(p.section.map(map),true);
 for(const [a,b] of axes)addPath([map(a),map(b)]);
 const hitsBox=(a,b,box,pad=5)=>{const [x,y,w,h]=box,lo=[x-pad,y-pad],hi=[x+w+pad,y+h+pad],d=[b[0]-a[0],b[1]-a[1]];let t0=0,t1=1;for(let i=0;i<2;i++){if(Math.abs(d[i])<1e-9){if(a[i]<lo[i]||a[i]>hi[i])return false;continue;}let u=(lo[i]-a[i])/d[i],v=(hi[i]-a[i])/d[i];if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)return false;}return true;};
 const freeBox=box=>box[0]>=32&&box[1]>=32&&box[0]+box[2]<=568&&box[1]+box[3]<=388&&placed.every(b=>box[0]+box[2]+4<=b[0]||b[0]+b[2]+4<=box[0]||box[1]+box[3]+4<=b[1]||b[1]+b[3]+4<=box[1])&&!edges.some(([a,b])=>hitsBox(a,b,box));
 const label=(id,tex,xy,kind='MATH',alternatives=[])=>{const frag=typeset({id,owner:id,factRole:'GIVEN',kind,...(kind==='TEXT'?{text:tex}:{tex}),fontPx:font},identity);
  if(id==='formula'&&!freeBox([xy[0],xy[1],frag.intrinsic.width,frag.intrinsic.height]))throw Error('SECTION_HEADER_NO_ROOM');
  if(alternatives.length){const candidates=[xy,...alternatives.map(f=>f(frag.intrinsic))];xy=candidates.find(([x,y])=>x>=32&&y>=32&&x+frag.intrinsic.width<=568&&y+frag.intrinsic.height<=388&&placed.every(b=>x+frag.intrinsic.width+2<=b[0]||b[0]+b[2]+2<=x||y+frag.intrinsic.height+2<=b[1]||b[1]+b[3]+2<=y));if(!xy)throw Error('SECTION_LABEL_NO_ROOM:'+id);}
  placed.push([xy[0],xy[1],frag.intrinsic.width,frag.intrinsic.height]);parts.push(`<g id="${id}" data-label-id="${id}" data-label-kind="MATH_LABEL" data-priority="0" data-font-px="${font}" data-owner="${id}" data-fragment-sha="${frag.fragmentSha256}" data-box="${n(xy[0])},${n(xy[1])},${n(frag.intrinsic.width)},${n(frag.intrinsic.height)}" transform="translate(${n(xy[0])} ${n(xy[1])})">${frag.svg}</g>`);};
 if(model.representativeParameter)label('example','한 예',[430,40],'TEXT');
 const nearest=(id,tex,anchor,directions)=>{const f=typeset({id,owner:id,factRole:'GIVEN',kind:'MATH',tex,fontPx:font},identity),{width:w,height:h}=f.intrinsic;
  for(const gap of [10,18,28,40,55,75,100,130])for(const [dx,dy] of [...directions,...Array.from({length:32},(_,i)=>[Math.cos(i*Math.PI/16),Math.sin(i*Math.PI/16)])]){const box=[anchor[0]+dx*(gap+w/2)-w/2,anchor[1]+dy*(gap+h/2)-h/2,w,h];if(freeBox(box)){
   if(gap>28){const end=[Math.max(box[0],Math.min(anchor[0],box[0]+w)),Math.max(box[1],Math.min(anchor[1],box[1]+h))],vx=end[0]-anchor[0],vy=end[1]-anchor[1],length=Math.hypot(vx,vy),ux=vx/length,uy=vy/length;
    const start=[anchor[0]+ux*5,anchor[1]+uy*5],finish=[end[0]-ux*5,end[1]-uy*5];
    const cross=(u,v,w)=>(v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0]);
    if(edges.some(([u,v])=>cross(start,finish,u)*cross(start,finish,v)<0&&cross(u,v,start)*cross(u,v,finish)<0))continue;
    parts.push(`<line id="leader-${id}" data-role="leader" data-owner-label="${id}" x1="${n(anchor[0]+ux*5)}" y1="${n(anchor[1]+uy*5)}" x2="${n(end[0]-ux*5)}" y2="${n(end[1]-uy*5)}" fill="none" stroke="#555" stroke-width="0.9"/>`);
   }
   label(id,tex,box.slice(0,2));return;
  }}
  throw Error('SECTION_LABEL_NO_ROOM:'+id);
 };
 const a=map(p.section[0]),b=map(p.section[1]);
 nearest('sample','x',a,[[0,1],[1,1],[1,0],[-1,1],[0,-1],[-1,0],[1,-1],[-1,-1]]);
 if(model.names.axis)nearest('axis-point',model.names.axis,a,[[-1,1],[-1,0],[0,-1],[1,1],[-1,-1],[1,0],[0,1],[1,-1]]);
 if(model.names.curve)nearest('curve-point',model.names.curve,b,[[-1,-1],[0,-1],[-1,0],[1,-1],[-1,1],[1,0],[0,1],[1,1]]);
 label('formula',(model.axis==='X'?'y=':'')+model.sideTex,[40,40]);
 const loPt=map(p.ends[0][0]),hiPt=map(p.ends[1][0]);
 const xEnd=map(axes[0][1]);
 if(model.axis==='Z') nearest('axis-x','x',xEnd,[[0,-1],[1,-1],[-1,-1],[1,0]]);
 else label('axis-x','x',[xEnd[0]+7,xEnd[1]-4]);
 if(model.axis==='X'){const yEnd=map(axes[1][1]);label('axis-y','y',[yEnd[0]-20,yEnd[1]-20]);}
 nearest('lower',model.boundTex[0],loPt,[[-1,1],[-1,0],[0,1],[-1,-1],[0,-1],[1,1],[1,0],[1,-1]]);
 nearest('upper',model.boundTex[1],hiPt,[[0,1],[1,1],[1,0],[0,-1],[-1,1],[-1,0],[1,-1],[-1,-1]]);
 parts.push('</svg>');return {svg:parts.join(''),primitives:p};
}
export async function composeCrossSectionFigure({plan,model,identity,typographyPolicy,browser}={}){
 const lineage={planSha256:null,modelSha256:null,typographyPolicySha256:null,svgSha256:null,staticAuditSha256:null,renderedLayoutSha256:null};
 let ownBrowser=null,staticAudit={status:'NOT_RUN'},renderedLayout={status:'NOT_RUN'},svg=null;
 const outcome=(status,detail=null)=>({schemaVersion:'construction-candidate-svg-v1',status,detail,svg:status==='COMPOSED'?svg:null,lineage,staticAudit,renderedLayout,layoutRepairs:[],productionAuthorized:false});
 try{
  if(!typographyPolicy||!Number.isFinite(typographyPolicy.baseFontPx)||typographyPolicy.baseFontPx<11||!Number.isFinite(typographyPolicy.displayScale)||typographyPolicy.displayScale<=0)throw Error('TYPOGRAPHY_POLICY_INVALID');
  const expected=await checkCrossSectionPlan(plan);if(objectSha(expected)!==objectSha(model))throw Error('SECTION_MODEL_MISMATCH');
  lineage.planSha256=objectSha(plan);lineage.modelSha256=objectSha(model);lineage.typographyPolicySha256=objectSha(typographyPolicy);
  svg=crossSectionStatic({plan,model,identity,typographyPolicy}).svg;lineage.svgSha256=bytesSha(Buffer.from(svg,'utf8'));
  const observed=await pythonWorker({section:plan.section,svg},{script:OBSERVER});lineage.staticAuditSha256=objectSha(observed.result);
  const errors=[...(observed.result?.errors??[])];if(observed.result?.finalSvgSha256!==lineage.svgSha256)errors.push('SECTION_AUDIT_SVG_BYTES_MISMATCH');
  staticAudit={status:observed.status==='OK'&&observed.result?.status==='PASS'&&!errors.length?'PASS':'FAIL',errors};
  if(staticAudit.status!=='PASS')return outcome('SECTION_STATIC_AUDIT_FAILED',{errors});
  const display={width:600*typographyPolicy.displayScale,height:420*typographyPolicy.displayScale};
  const page=await (browser??(ownBrowser=await launchBrowser())).newPage({viewport:{width:Math.ceil(display.width),height:Math.ceil(display.height)}});
  let layout;try{layout=analyzeRenderedLayout(await captureAtDisplaySize(page,svg,display,{publicationViewport:{width:1440,height:1000}}));}finally{await page.close();}
  lineage.renderedLayoutSha256=objectSha({svgSha256:lineage.svgSha256,layout});renderedLayout={status:layout.status,display,errors:layout.errors};
  if(layout.status!=='PASS')return outcome('SECTION_RENDERED_LAYOUT_FAIL',{errors:layout.errors});
  return outcome('COMPOSED');
 }catch(error){return outcome('SECTION_COMPOSE_ERROR',{message:String(error?.message??error)});}
 finally{if(ownBrowser)await ownBrowser.close();}
}
