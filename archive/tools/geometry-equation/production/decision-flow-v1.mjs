import {fileURLToPath} from 'node:url';
import {objectSha,bytesSha} from '../../pipeline-core/canonical.mjs';
import {pythonWorker} from './worker.mjs';
import {typesetter} from './typography.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from '../verify-rendered-layout.mjs';
import {Stop,esc,isDomainCode} from './quadratic-inequality-chain-v1.mjs';
import {readAccessibilityDescription} from './accessibility-description.mjs';
import {solveDecisionFlow} from './decision-flow-model.mjs';
import {buildDecisionFlowLayout} from './decision-flow-layout.mjs';
export const FIGURE_CAPABILITY='decision-flowchart-figure-v1';
const OBSERVER=fileURLToPath(new URL('decision-flow-observer-worker.py',import.meta.url));
export function checkDecisionFlowPlan(plan){
  const keys=['capability','flow','caption','sourceConditions','newVisualInformation','sourceQuote','accessibilityDescription'];
  if(!plan || typeof plan!=='object' || Array.isArray(plan) || Object.keys(plan).some(k=>!keys.includes(k)) || plan.capability!==FIGURE_CAPABILITY) throw Error('FLOW_PLAN_INVALID');
  readAccessibilityDescription(plan); return solveDecisionFlow(plan.flow);
}
export const decisionFlowSize=()=>({width:960,height:490});
export async function composeDecisionFlowFigure({plan,model,identity,typographyPolicy,browser}={}){
  const lineage={planSha256:null,modelSha256:null,typographyPolicySha256:null,specSha256:null,fragmentSha256s:null,svgSha256:null,staticAuditSha256:null,renderedLayoutSha256:null};
  const state={svg:null,staticAudit:{status:'NOT_RUN'},renderedLayout:{status:'NOT_RUN'}};
  const outcome=(status,detail=null)=>({schemaVersion:status==='COMPOSED'?'construction-candidate-svg-v1':'decision-flow-svg-v1',status,detail,svg:status==='COMPOSED'?state.svg:null,lineage:{...lineage},staticAudit:state.staticAudit,renderedLayout:state.renderedLayout,layoutRepairs:[],productionAuthorized:false});
  let ownBrowser;
  try{
    if(!typographyPolicy || !Number.isFinite(typographyPolicy.baseFontPx) || !(typographyPolicy.displayScale>0)) throw new Stop('TYPOGRAPHY_POLICY_INVALID');
    const actual=checkDecisionFlowPlan(plan); if(objectSha(actual)!==objectSha(model)) throw new Stop('FLOW_MODEL_MISMATCH');
    const spec=buildDecisionFlowLayout(model), font=typographyPolicy.baseFontPx, type=typesetter();
    Object.assign(lineage,{planSha256:objectSha(plan),modelSha256:objectSha(model),typographyPolicySha256:objectSha(typographyPolicy),specSha256:objectSha(spec)});
    let body='<rect width="960" height="490" fill="#fff"/>'; const hashes={};
    for(const edge of spec.edges){
      const id=`${edge.from}-${edge.answer==='예'?'yes':'no'}`;
      body+=`<line id="edge-${id}" data-from="${edge.from}" data-to="${edge.to}" data-answer="${edge.answer}" x1="${edge.x1}" y1="${edge.y1}" x2="${edge.x2}" y2="${edge.y2}" stroke="#222" stroke-width="2.5"/><polygon id="arrow-${id}" points="${edge.x2},${edge.y2} ${edge.head[0]},${edge.head[1]} ${edge.head[2]},${edge.head[3]}" fill="#222"/>`;
    }
    for(const node of spec.nodes){
      const x=node.x-node.width/2,y=node.y-node.height/2;
      const shape=node.type==='DECISION'?`<polygon points="${node.x},${y} ${x+node.width},${node.y} ${node.x},${y+node.height} ${x},${node.y}"`:`<rect x="${x}" y="${y}" width="${node.width}" height="${node.height}" rx="6"`;
      body+=`${shape} id="node-${node.id}" data-node-type="${node.type}" fill="#fff" stroke="#222" stroke-width="2.5"/>`;
    }
    const labels=[...spec.nodes.map(n=>({id:`label-${n.id}`,text:n.label,x:n.x,y:n.y,maxWidth:n.type==='DECISION'?n.width*.66:n.width-12,maxHeight:n.type==='DECISION'?n.height*.48:n.height-12})),...spec.edges.map(e=>({id:`answer-${e.from}-${e.answer==='예'?'yes':'no'}`,text:e.answer,x:e.labelX,y:e.labelY,maxWidth:70,maxHeight:40}))];
    for(const l of labels){
      let f;try{f=type({id:l.id,owner:l.id,factRole:'DERIVED_INTERMEDIATE',fontPx:font,panelId:'decision-flow',kind:'TEXT',text:l.text},identity);}catch(e){if(!isDomainCode(e))throw e;throw new Stop('FLOW_TYPESET_ERROR',{id:l.id,code:e.message});}
      const w=f.intrinsic.width,h=f.intrinsic.height;if(w>l.maxWidth||h>l.maxHeight)throw new Stop('FLOW_LABEL_NO_ROOM',{id:l.id,width:w,height:h});
      const x=l.x-w/2,y=l.y-h/2; hashes[l.id]=f.fragmentSha256;
      body+=`<g id="${l.id}" data-label-kind="COORDINATE_LABEL" data-label-role="flow-label" data-priority="0" data-owner="${l.id}" data-fragment-sha="${f.fragmentSha256}" data-text="${esc(l.text)}" data-font-px="${font}" data-box="${x},${y},${w},${h}" transform="translate(${x} ${y})">${f.svg}</g>`;
    }
    lineage.fragmentSha256s=hashes;
    const description=readAccessibilityDescription(plan)??'조건에 따라 예와 아니오로 나누어 결과에 이르는 순서도이다.';
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 490" width="960" height="490" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="visual-title visual-desc" data-decision-flowchart="${FIGURE_CAPABILITY}" data-publication-profile="fragment-publication-spike-v1" data-safe-margin="10" style="max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round"><title id="visual-title">조건 분기 순서도</title><desc id="visual-desc">${esc(description)}</desc>${body}</svg>`;
    lineage.svgSha256=bytesSha(Buffer.from(svg,'utf8'));
    if(process.env.APMS_DRAFT_DIR)(await import('node:fs')).writeFileSync(process.env.APMS_DRAFT_DIR+'/'+(process.env.APMS_DRAFT_TAG||'draft')+'-decision-flow.svg',svg);
    let response;try{response=await pythonWorker({flow:plan.flow,svg,description},{script:OBSERVER});}catch(e){throw new Stop('WORKER_ERROR',{stage:'flowAudit',code:String(e?.message??e)});}
    if(response?.status!=='OK')throw new Stop('WORKER_ERROR',{stage:'flowAudit',code:response?.result?.code??null});
    const audit=response.result;lineage.staticAuditSha256=objectSha(audit);state.staticAudit={status:audit.status,errors:audit.errors};
    if(audit.status!=='PASS'||audit.finalSvgSha256!==lineage.svgSha256)throw new Stop('FLOW_STATIC_AUDIT_FAIL',{errors:audit.errors});
    const display={width:960*typographyPolicy.displayScale,height:490*typographyPolicy.displayScale};
    const page=await (browser??(ownBrowser=await launchBrowser())).newPage({viewport:{width:Math.max(1,Math.ceil(display.width)),height:Math.max(1,Math.ceil(display.height))}});
    let result;try{result=analyzeRenderedLayout(await captureAtDisplaySize(page,svg,display,{publicationViewport:{width:1440,height:1000}}));}finally{await page.close();}
    lineage.renderedLayoutSha256=objectSha({svgSha256:lineage.svgSha256,layout:result});state.renderedLayout={status:result.status,display,errors:result.errors};
    if(result.status!=='PASS')throw new Stop('FLOW_RENDERED_LAYOUT_FAIL',{errors:result.errors});
    state.svg=svg;return outcome('COMPOSED');
  }catch(error){if(!(error instanceof Stop))throw error;return outcome(error.status,error.detail);}finally{if(ownBrowser)await ownBrowser.close();}
}
