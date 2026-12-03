// WIP: validation and geometry only. Composition remains explicitly fail-closed.
// Do not publish until glyphs, independent final-byte observation, layout and
// rendered verification are connected and pass their respective gates.
import {clockModel} from './clock-model-v1.mjs';
import {clockStaticSvg} from './clock-static-v1.mjs';
import {auditClockStatic} from './clock-static-audit-v1.mjs';
import {bytesSha} from '../../pipeline-core/canonical.mjs';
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
  const audit=await auditClockStatic(plan.clock,candidate.svg,candidate.fragments);
  const sha=bytesSha(Buffer.from(candidate.svg,'utf8'));
  const valid=audit.status==='PASS' && audit.numeric.finalSvgSha256===sha && audit.glyph.finalSvgSha256===sha && audit.glyph.fragmentCount===16;
  return {status:valid?'STATIC_VERIFIED':'CLOCK_STATIC_AUDIT_FAILED',svg:valid?candidate.svg:null,audit,productionAuthorized:false};
}
export async function composeClockFigure(){
  return {status:'CLOCK_COMPOSITION_NOT_READY',svg:null,staticAudit:{status:'NOT_RUN'},renderedLayout:{status:'NOT_RUN'},productionAuthorized:false};
}
