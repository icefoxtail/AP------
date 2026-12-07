import {objectSha,bytesSha} from '../../pipeline-core/canonical.mjs';
import {auditCycloid} from './cycloid-observer-v1.mjs';
import {PALETTE, COLORED_SEGMENT_WIDTH} from './palette.mjs';
import {typesetter} from './typography.mjs';
import {readAccessibilityDescription} from './accessibility-description.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from '../verify-rendered-layout.mjs';
export const FIGURE_CAPABILITY='cycloid-figure-v1';
const plain=x=>x&&typeof x==='object'&&!Array.isArray(x);
const only=(x,keys)=>plain(x)&&Object.keys(x).every(k=>keys.includes(k));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const round=x=>Number(x.toFixed(5));
export function checkCycloidPlan(plan){
 if(!only(plan,['capability','cycloid','caption','accessibilityDescription','sourceConditions','newVisualInformation','sourceQuote'])||plan.capability!==FIGURE_CAPABILITY)throw Error('CYCLOID_PLAN_INVALID');
 readAccessibilityDescription(plan);
 const c=plan.cycloid;
 if(!only(c,['radius','mode','anglePi','height'])||!Number.isFinite(c.radius)||c.radius<=0||c.radius>100)throw Error('CYCLOID_PLAN_INVALID');
 if(c.mode==='ROLLING_CIRCLE'){
  if(c.height!==undefined||!Array.isArray(c.anglePi)||c.anglePi.length!==2||!c.anglePi.every(Number.isSafeInteger)||c.anglePi[1]<=0||c.anglePi[0]<=0||c.anglePi[0]>=2*c.anglePi[1])throw Error('CYCLOID_ANGLE_INVALID');
  return {radius:c.radius,mode:c.mode,theta:Math.PI*c.anglePi[0]/c.anglePi[1]};
 }
 if(c.mode==='HORIZONTAL_INTERSECTIONS'){
  if(c.anglePi!==undefined||!Number.isFinite(c.height)||c.height<=0||c.height>=2*c.radius)throw Error('CYCLOID_HEIGHT_INVALID');
  return {radius:c.radius,mode:c.mode,height:c.height,theta:Math.acos(1-c.height/c.radius)};
 }
 throw Error('CYCLOID_MODE_INVALID');
}
// Reserve 8px outside the stroked rolling circle; ordinary plans retain their exact frame.
export function cycloidFrame(model){
 let left=0,right=0;
 if(model?.mode==='ROLLING_CIRCLE'){
  const cx=54+65*model.theta;
  left=Math.max(0,Math.ceil(8-(cx-65)));
  right=Math.max(0,Math.ceil(cx+65-(520-8)));
 }
 return {left,right,width:520+left+right,height:240};
}
export const cycloidFigureSize=model=>{const {width,height}=cycloidFrame(model);return {width,height};};
// Equal units in both directions are essential: the rolling circle must remain circular.
export function cycloidGeometry(model){
 const {radius:r,theta:t,mode}=model,origin=[54+cycloidFrame(model).left,190],scale=65;
 const xy=(x,y)=>[round(origin[0]+scale*x/r),round(origin[1]-scale*y/r)];
 const curve=t=>xy(r*(t-Math.sin(t)),r*(1-Math.cos(t)));
 const point=curve(t),other=curve(2*Math.PI-t),center=xy(r*t,r);
 return {origin,scale,point,other,center,curve,mode};
}
function pathCurve(curve,a,b,steps=160){return Array.from({length:steps+1},(_,i)=>{const [x,y]=curve(a+(b-a)*i/steps);return `${i?'L':'M'}${x} ${y}`;}).join(' ');}
export async function composeCycloidFigure({plan,model,identity,typographyPolicy,browser}={}){
 const lineage={planSha256:null,modelSha256:null,typographyPolicySha256:null,svgSha256:null,renderedLayoutSha256:null};
 let ownBrowser=null, staticAudit={status:'NOT_RUN'};
 const result=(status,detail=null,svg=null,layout={status:'NOT_RUN'})=>({schemaVersion:'construction-candidate-svg-v1',status,detail,svg,lineage,staticAudit,renderedLayout:layout,layoutRepairs:[],productionAuthorized:false});
 try{
  if(!typographyPolicy||!Number.isFinite(typographyPolicy.baseFontPx)||typographyPolicy.baseFontPx<11||!Number.isFinite(typographyPolicy.displayScale)||typographyPolicy.displayScale<=0)throw Error('TYPOGRAPHY_POLICY_INVALID');
  const expected=checkCycloidPlan(plan);if(objectSha(model)!==objectSha(expected))throw Error('CYCLOID_MODEL_MISMATCH');
  const {width,height,left,right}=cycloidFrame(model),g=cycloidGeometry(model),font=typographyPolicy.baseFontPx;
  lineage.planSha256=objectSha(plan);lineage.modelSha256=objectSha(model);lineage.typographyPolicySha256=objectSha(typographyPolicy);
  const labels=[{id:'origin',tex:'O',x:34+left,y:194},{id:'x',tex:'x',x:492+left+right,y:191},{id:'y',tex:'y',x:39+left,y:14},{id:'end',tex:`${2*model.radius}\\pi`,x:54+left+65*2*Math.PI-12,y:198}];
  let extra='';
  if(model.mode==='ROLLING_CIRCLE'){
    const [cx,cy]=g.center,[px,py]=g.point;
    extra=`<circle data-role="rolling-circle" cx="${cx}" cy="${cy}" r="65" fill="none" stroke="${PALETTE.WARM.line}" stroke-width="1.8" stroke-dasharray="6 4"/><circle data-role="P" cx="${px}" cy="${py}" r="3" fill="#111"/>`;
    labels.push({id:'P',tex:'P',x:px-23,y:py-20});
  }else{
    const [ax,ay]=g.point,[bx,by]=g.other;
    extra=`<line data-role="given-height" x1="${54+left}" y1="${ay}" x2="${480+left+right}" y2="${ay}" stroke="${PALETTE.WARM.line}" stroke-width="1.6" stroke-dasharray="6 4"/><path data-role="highlighted-arc" d="${pathCurve(g.curve,model.theta,2*Math.PI-model.theta,100)}" fill="none" stroke="${PALETTE.BLUE.line}" stroke-width="4"/><circle data-role="A" cx="${ax}" cy="${ay}" r="3" fill="#111"/><circle data-role="B" cx="${bx}" cy="${by}" r="3" fill="#111"/>`;
    labels.push({id:'A',tex:'A',x:ax-20,y:ay-23},{id:'B',tex:'B',x:bx+7,y:by-23},{id:'height',tex:String(model.height),x:35+left,y:ay-10});
  }
  const typeset=typesetter();let glyphs='';
  for(const label of labels){const f=typeset({id:label.id,owner:label.id,factRole:'SOURCE_CONDITION',fontPx:font,panelId:'cycloid',kind:'MATH',tex:label.tex},identity);if(label.x<0||label.y<0||label.x+f.intrinsic.width>width||label.y+f.intrinsic.height>height)throw Error('CYCLOID_LABEL_OUT_OF_BOUNDS');glyphs+=`<g data-label-id="${label.id}" data-font-px="${font}" data-tex="${esc(label.tex)}" transform="translate(${label.x} ${label.y})">${f.svg}</g>`;}
  const description=readAccessibilityDescription(plan)??'좌표평면 위의 사이클로이드와 주어진 조건을 나타낸 그림.';
  const title=typeof plan.caption==='string'&&plan.caption.trim()?plan.caption:'사이클로이드';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="visual-title visual-desc" data-engine-version="cycloid-figure-v1" style="max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round"><title id="visual-title">${esc(title)}</title><desc id="visual-desc">${esc(description)}</desc><rect width="${width}" height="${height}" fill="white"/><path d="M${30+left} 190 H${482+left+right} M${477+left+right} 186 L${482+left+right} 190 L${477+left+right} 194 M${54+left} 205 V23 M${50+left} 28 L${54+left} 23 L${58+left} 28" fill="none" stroke="#111" stroke-width="1.5"/><path data-role="cycloid" d="${pathCurve(g.curve,0,2*Math.PI)}" fill="none" stroke="${PALETTE.BLUE.line}" stroke-width="${COLORED_SEGMENT_WIDTH}"/>${extra}${glyphs}</svg>`;
  lineage.svgSha256=bytesSha(Buffer.from(svg));
  staticAudit=auditCycloid(plan,svg);if(staticAudit.status!=='PASS'||staticAudit.finalSvgSha256!==lineage.svgSha256)return result('CYCLOID_STATIC_AUDIT_FAIL',{errors:staticAudit.errors});
  const display={width:width*typographyPolicy.displayScale,height:height*typographyPolicy.displayScale};
  const page=await (browser??(ownBrowser=await launchBrowser())).newPage({viewport:{width:Math.ceil(display.width),height:Math.ceil(display.height)}});let observed;
  try{observed=analyzeRenderedLayout(await captureAtDisplaySize(page,svg,display,{publicationViewport:{width:1440,height:1000}}));}finally{await page.close();}
  lineage.renderedLayoutSha256=objectSha({svgSha256:lineage.svgSha256,layout:observed});
  const layout={status:observed.status,display,errors:observed.errors};
  if(observed.status!=='PASS')return result('CYCLOID_RENDERED_LAYOUT_FAIL',{errors:observed.errors},null,layout);
  return result('COMPOSED',null,svg,layout);
 }catch(error){return result(error.message??'CYCLOID_COMPOSE_ERROR');}finally{if(ownBrowser)await ownBrowser.close();}
}
