// WIP: validation and geometry only. Composition remains explicitly fail-closed.
// Do not publish until glyphs, independent final-byte observation, layout and
// rendered verification are connected and pass their respective gates.
import {clockModel} from './clock-model-v1.mjs';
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
export async function composeClockFigure(){
  return {status:'CLOCK_COMPOSITION_NOT_READY',svg:null,staticAudit:{status:'NOT_RUN'},renderedLayout:{status:'NOT_RUN'},productionAuthorized:false};
}
