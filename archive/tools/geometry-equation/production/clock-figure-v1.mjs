// WIP: validation and geometry only. Composition remains explicitly fail-closed.
// Do not publish until glyphs, independent final-byte observation, layout and
// rendered verification are connected and pass their respective gates.
import {clockModel} from './clock-model-v1.mjs';
import {clockStaticSvg} from './clock-static-v1.mjs';
import {auditClockStatic} from './clock-static-audit-v1.mjs';
import {bytesSha,objectSha} from '../../pipeline-core/canonical.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from '../verify-rendered-layout.mjs';
export {clockLabelSpec,typesetClockLabels} from './clock-labels-v1.mjs';
export const FIGURE_CAPABILITY='analog-clock-figure-v1';
const FIELDS=new Set(['capability','clock','caption','sourceConditions','newVisualInformation','sourceQuote','accessibilityDescription']);
const SAFE_DESCRIPTION='시침과 분침, 원주 위의 점과 선분을 나타낸 그림.';
export function checkClockPlan(plan){
  if(!plan || typeof plan!=='object' || Array.isArray(plan) || Object.keys(plan).some(k=>!FIELDS.has(k)) || plan.capability!==FIGURE_CAPABILITY) throw Error('CLOCK_PLAN_INVALID');
  for(const k of ['caption','accessibilityDescription']) if(plan[k]!==undefined && plan[k]!==SAFE_DESCRIPTION) throw Error('CLOCK_TEXT_UNSUPPORTED');
  return clockModel(plan.clock);
}
export const clockFigureSize=()=>({width:500,height:440});
export async function buildClockStaticCandidate(plan,identity,fontPx){
  const model=checkClockPlan(plan),candidate=clockStaticSvg(model,identity,fontPx);
  const audit=await auditClockStatic(plan.clock,candidate.svg,candidate.fragments,fontPx);
  const sha=bytesSha(Buffer.from(candidate.svg,'utf8'));
  const valid=audit.status==='PASS' && audit.numeric.finalSvgSha256===sha && audit.glyph.finalSvgSha256===sha && audit.glyph.fragmentCount===16;
  return {status:valid?'STATIC_VERIFIED':'CLOCK_STATIC_AUDIT_FAILED',svg:valid?candidate.svg:null,audit,productionAuthorized:false};
}
export async function composeClockFigure({plan,model,identity,typographyPolicy,browser}={}){
  const lineage={planSha256:null,modelSha256:null,typographyPolicySha256:null,svgSha256:null,staticAuditSha256:null,renderedLayoutSha256:null};
  let ownBrowser=null,staticAudit={status:'NOT_RUN'},renderedLayout={status:'NOT_RUN'};
  const outcome=(status,detail=null,svg=null)=>({schemaVersion:'construction-candidate-svg-v1',status,detail,svg,lineage,staticAudit,renderedLayout,layoutRepairs:[],productionAuthorized:false});
  try{
    if(!typographyPolicy||!Number.isFinite(typographyPolicy.baseFontPx)||typographyPolicy.baseFontPx<11||!Number.isFinite(typographyPolicy.displayScale)||typographyPolicy.displayScale<=0)return outcome('TYPOGRAPHY_POLICY_INVALID');
    const expected=checkClockPlan(plan);
    if(objectSha(expected)!==objectSha(model))return outcome('CLOCK_MODEL_MISMATCH');
    lineage.planSha256=objectSha(plan);lineage.modelSha256=objectSha(model);lineage.typographyPolicySha256=objectSha(typographyPolicy);
    const candidate=await buildClockStaticCandidate(plan,identity,typographyPolicy.baseFontPx);
    staticAudit={status:candidate.status==='STATIC_VERIFIED'?'PASS':'FAIL',errors:[...(candidate.audit?.numeric?.errors??[]),...(candidate.audit?.glyph?.errors??[])]};
    lineage.staticAuditSha256=objectSha(candidate.audit);
    if(staticAudit.status!=='PASS')return outcome('CLOCK_STATIC_AUDIT_FAILED',{errors:staticAudit.errors});
    lineage.svgSha256=bytesSha(Buffer.from(candidate.svg,'utf8'));
    const display={width:500*typographyPolicy.displayScale,height:440*typographyPolicy.displayScale};
    const page=await (browser??(ownBrowser=await launchBrowser())).newPage({viewport:{width:Math.max(1,Math.ceil(display.width)),height:Math.max(1,Math.ceil(display.height))}});
    let layout;
    try{layout=analyzeRenderedLayout(await captureAtDisplaySize(page,candidate.svg,display,{publicationViewport:{width:1440,height:1000}}));}finally{await page.close();}
    lineage.renderedLayoutSha256=objectSha({svgSha256:lineage.svgSha256,layout});
    renderedLayout={status:layout.status,display,errors:layout.errors};
    if(layout.status!=='PASS')return outcome('CLOCK_RENDERED_LAYOUT_FAIL',{errors:layout.errors});
    // A direct candidate carries no authorization: the ordinary Archive capture
    // must verify the real source-bound measurement and its browser evidence.
    return outcome('COMPOSED',null,candidate.svg);
  }catch(error){return outcome('CLOCK_COMPOSE_ERROR',{message:String(error?.message??error)});}
  finally{if(ownBrowser)await ownBrowser.close();}
}
