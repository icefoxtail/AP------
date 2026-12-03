import {fileURLToPath} from 'node:url';
import {objectSha,bytesSha} from '../../pipeline-core/canonical.mjs';
import {pythonWorker} from './worker.mjs';import {typesetter} from './typography.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from '../verify-rendered-layout.mjs';
import {Stop} from './quadratic-inequality-chain-v1.mjs';
import {readAccessibilityDescription} from './accessibility-description.mjs';
import {solveRecurrenceGraph} from './state-transition-model.mjs';
import {layoutRecurrence} from './state-transition-layout.mjs';
import {candidateSvg} from './state-transition-svg.mjs';
import {checkStateSolutionRole} from './state-transition-role.mjs';
export const FIGURE_CAPABILITY='state-transition-figure-v1';
const OBSERVER=fileURLToPath(new URL('state-transition-observer-worker.py',import.meta.url));
export function checkStateTransitionPlan(plan){
 const keys=['capability','state','caption','sourceConditions','newVisualInformation','sourceQuote','accessibilityDescription'];
 if(!plan||typeof plan!=='object'||Array.isArray(plan)||Object.keys(plan).some(k=>!keys.includes(k))||plan.capability!==FIGURE_CAPABILITY)throw Error('STATE_PLAN_INVALID');
 const raw=plan.state;if(!raw||typeof raw!=='object'||Array.isArray(raw)||Object.keys(raw).some(k=>!['divisor','increment','states','positions','sides'].includes(k)))throw Error('STATE_PLAN_INVALID');
 readAccessibilityDescription(plan);const {positions,sides={},...source}=raw;const model=solveRecurrenceGraph(source);layoutRecurrence(model,positions,sides);return {source,positions,sides,model};
}
export const stateTransitionSize=()=>({width:1000,height:600});
export async function composeStateTransitionFigure({plan,model,identity,typographyPolicy,browser,item}={}){
 const lineage={planSha256:null,modelSha256:null,typographyPolicySha256:null,specSha256:null,fragmentSha256s:null,svgSha256:null,staticAuditSha256:null,renderedLayoutSha256:null};const state={svg:null,staticAudit:{status:'NOT_RUN'},renderedLayout:{status:'NOT_RUN'}};
 const outcome=(status,detail=null)=>({schemaVersion:status==='COMPOSED'?'construction-candidate-svg-v1':'state-transition-svg-v1',status,detail,svg:status==='COMPOSED'?state.svg:null,lineage:{...lineage},staticAudit:state.staticAudit,renderedLayout:state.renderedLayout,layoutRepairs:[],productionAuthorized:false});let ownBrowser;
 try{
  // A solution identity alone is insufficient: require the caller's explicit solution item.
  try{checkStateSolutionRole({item,plan});}catch(error){throw new Stop(error.message);}
  if(identity?.surface!=='SOLUTION_VISUAL')throw new Stop('STATE_ROLE_CONFLICT');
  if(!typographyPolicy||!Number.isFinite(typographyPolicy.baseFontPx)||typographyPolicy.baseFontPx<11||typographyPolicy.baseFontPx>120||!Number.isFinite(typographyPolicy.displayScale)||!(typographyPolicy.displayScale>0))throw new Stop('STATE_TYPOGRAPHY_UNSUPPORTED');
  const fresh=checkStateTransitionPlan(plan);if(objectSha(fresh)!==objectSha(model))throw new Stop('STATE_MODEL_MISMATCH');
  const layout=layoutRecurrence(model.model,model.positions,model.sides);Object.assign(lineage,{planSha256:objectSha(plan),modelSha256:objectSha(model),typographyPolicySha256:objectSha(typographyPolicy),specSha256:objectSha(layout)});
  const svg=candidateSvg(model.model,layout,typesetter(),identity,typographyPolicy.baseFontPx,readAccessibilityDescription(plan)??'조건에 따른 수의 이동과 순환을 나타낸 그림이다.');lineage.svgSha256=bytesSha(Buffer.from(svg,'utf8'));
  let response;try{response=await pythonWorker({svg,source:model.source,positions:model.positions,sides:model.sides,description:readAccessibilityDescription(plan)??'조건에 따른 수의 이동과 순환을 나타낸 그림이다.'},{script:OBSERVER});}catch(e){throw new Stop('WORKER_ERROR',{stage:'stateAudit',code:String(e?.message??e)});}
  if(response?.status!=='OK')throw new Stop('WORKER_ERROR',{stage:'stateAudit',code:response?.result?.code??null});const audit=response.result;lineage.staticAuditSha256=objectSha(audit);state.staticAudit={status:audit.status,errors:audit.errors};
  if(audit.status!=='PASS'||audit.finalSvgSha256!==lineage.svgSha256)throw new Stop('STATE_STATIC_AUDIT_FAIL',{errors:audit.errors});
  const display={width:1000*typographyPolicy.displayScale,height:600*typographyPolicy.displayScale};const page=await(browser??(ownBrowser=await launchBrowser())).newPage({viewport:{width:Math.max(1,Math.ceil(display.width)),height:Math.max(1,Math.ceil(display.height))}});
  let result;try{result=analyzeRenderedLayout(await captureAtDisplaySize(page,svg,display,{publicationViewport:{width:1440,height:1000}}));}finally{await page.close();}
  lineage.renderedLayoutSha256=objectSha({svgSha256:lineage.svgSha256,layout:result});state.renderedLayout={status:result.status,display,errors:result.errors};if(result.status!=='PASS')throw new Stop('STATE_RENDERED_LAYOUT_FAIL',{errors:result.errors});state.svg=svg;return outcome('COMPOSED');
 }catch(e){if(!(e instanceof Stop))throw e;return outcome(e.status,e.detail)}finally{if(ownBrowser)await ownBrowser.close();}
}
