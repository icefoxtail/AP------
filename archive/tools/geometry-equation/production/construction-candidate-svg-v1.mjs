import {fileURLToPath} from 'node:url';
import {objectSha,bytesSha} from '../../pipeline-core/canonical.mjs';
import {pythonWorker} from './worker.mjs';
import {assetIdentity} from './contracts.mjs';
import {specFor,displayGeometryInventory,exactValue} from './phase2.mjs';
import {typesetter} from './typography.mjs';
import {reconstruct,compareReconstruction} from './cindy-observer.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from '../verify-rendered-layout.mjs';
import {bindMeasuredOwnerSafeLabelRepair} from './layout-repair.mjs';
import {auditMeasuredOwnerSafeLabelRepair} from './layout-repair-audit.mjs';
import {unmarkedPointIds,isPlaneFigure,hasAutoDimensionSide,resolveDimensionSides} from './plane-marks.mjs';
import {calloutPointIds} from './plane-callouts.mjs';
import {noteCandidate} from './score-candidate.mjs';
import {classify as scoreClassify} from '../ops/score/score.mjs';
// Score gate: an observer failure whose every finding is a quality finding (a deduction in ops/score/score-table.json) does not end the compose here: the other observers still run so the candidate and all violations are kept.
// The failure that is finally thrown is the same one, first, as before; only the extra record (score-candidate.mjs) is new.
const softAudit=errors=>errors.length>0&&errors.every(text=>scoreClassify(String(text)).track==='DEDUCT');
const auditViolations=(errors,degrees)=>errors.map(text=>{const parts=String(text).split(':');return{code:parts[0],...(parts.length>1?{id:parts.slice(1).join(':')}:{}),...(degrees&&degrees[text]?{degree:degrees[text]}:{})};});

export const CANDIDATE_SVG_VERSION='construction-candidate-svg-v1';
const CAPABILITY='construction-spike-v1';
const POLICY_VERSION='REQUESTED_PROFILE_TYPOGRAPHY_v1';
const OBSERVER_SCRIPT=fileURLToPath(new URL('primitive-observer-worker.py',import.meta.url));
// Quadratic polynomial graphs and piecewise polynomial graphs (HEADER_BAND formula) follow the runPhase2 graph route: graph observer instead of the Cindy peer.
const GRAPH_CAPABILITIES=new Set(['polynomial-spike-v1','piecewise-polynomial-spike-v1','rational-spike-v1','sqrt-affine-spike-v1','absolute-value-spike-v1','piecewise-affine-spike-v1','exponential-affine-spike-v1','logarithmic-affine-spike-v1','trigonometric-spike-v1','exp-log-pair-spike-v1','piecewise-discontinuous-spike-v1','multi-curve-figure-v1']);
const GRAPH_OBSERVER_SCRIPT=fileURLToPath(new URL('graph-observer-worker.py',import.meta.url));
const PLANE_MARKS_OBSERVER_SCRIPT=fileURLToPath(new URL('plane-marks-observer-worker.py',import.meta.url));
// A plan with plane marks (angle arcs, ticks, ...) or styled segments is also read back by the plane-marks observer.
const usesPlaneMarks=plan=>!!plan?.planeMarks||(plan?.displaySegments||[]).some(segment=>segment.dashed||segment.arrow||segment.emphasis);
const observerFrame=({aspectPolicy,...frame}={})=>frame;
// Same publication viewport display-profile-audit.mjs hands to captureAtDisplaySize.
const PUBLICATION_VIEWPORT=Object.freeze({width:1440,height:1000});
// multi-curve-figure-v1 needs its own CURVE_<id>[_POS|_NEG] branch tags for the graph observer, while the shared semantic
// grammar only accepts LEFT/RIGHT/PIECE_n/REF_ tags. Reserve one exact REF_ tag per curve primitive for prepare/build, then
// put the declared CURVE_ value back on the built bytes before any audit or capture reads them.
function reserveCurveBranches(spec){
  const taken=new Set((spec.objects??[]).map(object=>object?.branch).filter(value=>typeof value==='string'));
  const tags=new Map(),multiCurveTickGround={};let index=1;
  const objects=(spec.objects??[]).map(object=>{
    if(typeof object?.branch!=='string'||!(object.branch.startsWith('CURVE_')||object.branch.startsWith('EMPH_')))return object;
    let reserved;do{reserved='REF_MC'+String(index++);}while(taken.has(reserved));
    taken.add(reserved);tags.set(reserved,object.branch);
    if(object.kind==='FUNCTION_GRAPH'&&/^CURVE_[A-Za-z][A-Za-z0-9_-]{0,15}(?:_(?:L|R|POS|NEG))?$/.test(object.branch)){
      const fullId='f-'+object.branch.slice(6);
      const side=/_(L|R|POS|NEG)$/.exec(fullId);
      const sideId=side?fullId.slice(0,-side[0].length)+'-'+{L:'left',R:'right',POS:'positive',NEG:'negative'}[side[1]]:null;
      if(object.id===fullId||object.id===sideId)multiCurveTickGround[reserved]=object.id;
    }
    return {...object,branch:reserved};
  });
  const displayFacts=Object.keys(multiCurveTickGround).length
    ?{...spec.displayFacts,multiCurveTickGround}:spec.displayFacts;
  return {spec:{...spec,objects,displayFacts},tags};
}
function restoreCurveBranches(svg,tags){
  if(!tags.size)return svg;
  for(const [reserved,branch] of tags){
    const token='data-branch="'+reserved+'"',count=svg.split(token).length-1;
    if(count!==1)throw new Stop('WORKER_ERROR',{stage:'build',code:'CURVE_BRANCH_TAG_NOT_RESTORED'});
    svg=svg.split(token).join('data-branch="'+branch+'"');
  }
  return svg;
}

// Reuse the existing curve-contact rule for a repeated y-axis intercept.
// The graph model has already been checked against the plan. Only its two
// continuous exponential curves can receive the conventional f/g object IDs.
export function sharedExponentialTickSpec(plan,spec,unresolved){
  if(plan.capability!=='multi-curve-figure-v1'||unresolved?.length!==1)return null;
  const curves=plan.graphPlan?.multiCurveFeatures?.curves;
  if(curves?.length!==2||!['f','g'].every(id=>curves.some(curve=>curve.id===id)))return null;
  const intercepts=[];
  for(const curve of curves){
    const branch=curve.branches?.[0],coefficients=curve.coefficients;
    if(curve.kind!=='EXPONENTIAL'||curve.shiftX!=='0'||curve.branches?.length!==1||branch.side!=='FUNCTION'
      ||!Array.isArray(coefficients)||coefficients.length!==3
      ||![coefficients[0],coefficients[2]].every(value=>typeof value==='string'&&/^-?\d{1,9}$/.test(value)))return null;
    intercepts.push(Number(coefficients[0])+Number(coefficients[2]));
  }
  const [intercept,other]=intercepts;
  if(intercept!==other||String(unresolved[0]?.id??unresolved[0])!=='tick-y-'+intercept+'-label')return null;
  const axis=spec.viewport;
  if(!(axis.xMin<0&&axis.xMax>0&&axis.yMin<intercept&&intercept<axis.yMax))return null;
  const replacements=new Map();
  for(const id of ['f','g']){
    if(spec.objects.some(object=>object.id===id))return null;
    const graphs=spec.objects.filter(object=>object.kind==='FUNCTION_GRAPH'&&object.branch==='CURVE_'+id);
    if(graphs.length!==1||graphs[0].id!=='f-'+id||!(graphs[0].domain[0]<0&&graphs[0].domain[1]>0))return null;
    replacements.set(graphs[0],id);
  }
  return {...spec,objects:spec.objects.map(object=>replacements.has(object)?{...object,id:replacements.get(object)}:object)};
}
const LINEAGE_KEYS=['planSha256','modelSha256','typographyPolicySha256','specSha256','fragmentSha256s','measurementsSha256','svgSha256','witnessSha256','staticAuditSha256','renderedLayoutSha256'];

// Internal control flow only: every domain outcome is returned as a status; anything else is a defect and propagates.
class Stop extends Error{constructor(status,detail=null){super(status);this.status=status;this.detail=detail;}}
const digest=(value,field,status)=>{try{return objectSha(value);}catch(error){throw new Stop(status,{field,code:error.code||error.message,...(error.path?{path:error.path}:{})});}};
const errorText=error=>String(error?.message??error);
// A domain refusal is a plain Error whose message is an UPPER_SNAKE code (optionally ':detail'); TypeError and friends are defects.
const isDomainCode=error=>error?.constructor===Error&&/^[A-Z][A-Z0-9_]*(?::|$)/.test(error.message);

function checkPolicy(policy){
  const finite=value=>typeof value==='number'&&Number.isFinite(value);
  const bad=reason=>{throw new Stop('TYPOGRAPHY_POLICY_INVALID',{reason});};
  if(!policy||typeof policy!=='object'||policy.schemaVersion!==POLICY_VERSION)bad('SCHEMA_VERSION');
  const {baseFontPx,displayScale,fontFloorCssPx}=policy;
  if(![baseFontPx,displayScale,fontFloorCssPx].every(finite))bad('NON_FINITE');
  // The typesetter rejects fonts below 11 and a non-positive scale has no display size.
  if(displayScale<=0||baseFontPx<11||fontFloorCssPx<11)bad('RANGE');
  // 2026-11-23 (owner): the DISPLAYED font (baseFontPx*displayScale) is no longer required to reach fontFloorCssPx ("students zoom in"); the authored font above (>= 11) is. The rendered layout lists such labels as displayTextBelow11px.
}

// The identity must be exactly what contracts.mjs assetIdentity() derives from its own questionUid, surface and visualRole.
// It is handed to the typesetter unchanged, so the question, surface and role are bound into every fragment namespace.
function checkIdentity(identity){
  const bad=(reason,fields)=>{throw new Stop('FRAGMENT_IDENTITY_INVALID',{reason,...(fields?{fields}:{})});};
  if(!identity||typeof identity!=='object'||Array.isArray(identity))bad('MISSING');
  let expected;
  try{expected=assetIdentity(identity.questionUid,identity.surface,identity.visualRole);}
  catch(error){bad('NOT_RECOMPUTABLE',[errorText(error)]);}
  const fields=[...Object.keys(expected).filter(key=>identity[key]!==expected[key]),...Object.keys(identity).filter(key=>!Object.hasOwn(expected,key))];
  if(fields.length)bad('FIELD_MISMATCH',fields);
}

// The Cindy peer is also what the static audit later compares the final XML against, so it is returned.
function bindModelToPlan(plan,model){
  let peer,comparison;
  try{peer=reconstruct(plan.mathPlan);comparison=compareReconstruction(model,peer);}
  catch(error){
    // Only the peer's own domain errors are statuses; a TypeError or any other exception is a defect and propagates.
    const code=errorText(error);
    if(code.startsWith('UNSUPPORTED_CINDY_'))throw new Stop('UNSUPPORTED_NUMERIC_SCOPE',{code});
    if(code.startsWith('CINDY_'))throw new Stop('MODEL_PLAN_MISMATCH',{code});
    throw error;
  }
  if(comparison.status!=='PASS')throw new Stop('MODEL_PLAN_MISMATCH',{errors:comparison.errors??null,failedIds:(comparison.rows??[]).filter(row=>!(row.delta<=comparison.tolerance)).map(row=>row.id)});
  return peer;
}

async function call(worker,stage,payload,options){
  let response;
  try{response=await (options?worker(payload,options):worker(payload));}
  catch(error){throw new Stop('WORKER_ERROR',{stage,code:errorText(error)});}
  if(response?.status!=='OK')throw new Stop('WORKER_ERROR',{stage,workerStatus:response?.status??null,code:response?.result?.code??null});
  return response.result;
}

/**
 * One opt-in path from a construction plan and its SymPy snapshot to a candidate SVG:
 * spec -> prepare -> fragment typeset -> Chrome fragment measurement -> build -> static primitive audit -> rendered layout audit.
 * The typography policy is caller supplied and unverified; no Archive preflight, size selection or provider runs.
 * An owner-label relocation from the build is accepted only with `repairContext` ({measuredPolicy: the R1-a measureArchiveTypographyPolicy
 * outcome whose policy is `typographyPolicy`, sourceRef: fileRef of the exam JS, which also holds the solution}); it is bound with the
 * runPhase2 binder and browser audit (676-705), and captureArchiveCandidate re-checks the binding against the same measured policy.
 * The binder's refs mean something narrower than in runPhase2: solutionRef is the whole exam JS (not solution.txt), measurementRef is the
 * Archive envelope row, profilePolicySha256 the typography policy hash and policyRefsSha256 the hash of the measurement evidence.
 * One build has no repair budget: its repairs are bounded by its labels.
 * `worker` carries only prepare and build; the static observer always runs on the real pythonWorker.
 */
export async function composeConstructionCandidate({plan,model,identity,typographyPolicy,repairContext=null,worker=pythonWorker,browser,compositePanel=false,lastResort=false}={}){
  const lineage=Object.fromEntries(LINEAGE_KEYS.map(key=>[key,null]));
  const state={svg:null,staticAudit:{status:'NOT_RUN'},renderedLayout:{status:'NOT_RUN'},layoutRepairs:[]};
  // Opt-in failure evidence only. These bytes never enter an acceptance decision or replace a final asset.
  const diagnostic=process.env.APMS_LAYOUT_DIAGNOSTICS_DIR?{plan,identity,typographyPolicy}:null;
  let ownBrowser=null;
  const outcome=(status,detail=null)=>({schemaVersion:CANDIDATE_SVG_VERSION,status,detail,svg:status==='COMPOSED'?state.svg:null,lineage:{...lineage},staticAudit:state.staticAudit,renderedLayout:state.renderedLayout,layoutRepairs:status==='COMPOSED'?state.layoutRepairs:[],typographyPolicyProvenance:'CALLER_SUPPLIED_UNVERIFIED',sizeSelection:'NOT_RUN',actualArchive:'NOT_RUN',independentVisualReview:'NOT_RUN',productionAuthorized:false,qualification:'NOT_RUN',...(status==='LAYOUT_INVENTORY_INCOMPLETE'&&state.bestEffort?{bestEffort:state.bestEffort}:{})});
  const chrome=async()=>browser??(ownBrowser??=await launchBrowser());
  try{
    const graph=GRAPH_CAPABILITIES.has(plan?.capability)&&!!plan.graphPlan&&!plan.mathPlan;
    if(!graph&&(plan?.capability!==CAPABILITY||!plan.mathPlan||plan.mathPlan.schemaVersion!==CAPABILITY||plan.graphPlan))throw new Stop('UNSUPPORTED_CAPABILITY');
    // A panel drawn without its formula header exists only inside a three-panel composite, which writes that formula itself.
    if(graph&&Object.hasOwn(plan.graphPlan,'compositeHeader')&&!compositePanel)throw new Stop('UNSUPPORTED_CAPABILITY',{reason:'COMPOSITE_HEADER_OUTSIDE_COMPOSITE'});
    lineage.planSha256=digest(plan,'plan','INPUT_NOT_CANONICAL');
    checkPolicy(typographyPolicy);
    lineage.typographyPolicySha256=digest(typographyPolicy,'typographyPolicy','INPUT_NOT_CANONICAL');
    checkIdentity(identity);
    lineage.modelSha256=digest(model,'model','INPUT_NOT_CANONICAL');
    let peer=null;
    if(graph){
      // runPhase2 604-605: the independent graph observer audits the model's own polyline against the (framed) graph plan.
      if(typeof model?.svg!=='string')throw new Stop('MODEL_PLAN_MISMATCH',{reason:'GRAPH_MODEL_SVG_MISSING'});
      const binding=await call(pythonWorker,'modelBinding',{action:'modelBinding',graphPlan:plan.graphPlan,svg:model.svg,transform:observerFrame(model.transform)},{script:GRAPH_OBSERVER_SCRIPT,timeoutMs:120000});
      if(binding.status!=='PASS')throw new Stop('MODEL_PLAN_MISMATCH',{errors:binding.errors??null});
    }else peer=bindModelToPlan(plan,model);

    let spec;
    try{spec=specFor(plan,model,identity.assetId);}catch(error){if(!isDomainCode(error))throw error;throw new Stop('SPEC_ERROR',{code:error.message});}
    if(graph&&identity.surface==='PROBLEM_VISUAL')spec.displayFacts.preferTickSide=true;
    if(Object.hasOwn(plan,'accessibilityDescription')){
      const description=plan.accessibilityDescription;
      if(typeof description!=='string'||!description.trim()||description.length>500||/[\r\n]/.test(description))throw new Stop('SPEC_ERROR',{code:'INVALID_ACCESSIBILITY_DESCRIPTION'});
      spec.description=description;
    }
    // Every spec family writes title:plan.caption; a plan without a top-level caption left the title undefined and surfaced only as a
    // NON_JSON_VALUE on spec. Name the real cause (the figure needs the plan-level caption string, also its SVG <title>).
    if(spec.title===undefined)throw new Stop('SPEC_ERROR',{code:'PLAN_CAPTION_REQUIRED',path:'caption'});
    lineage.specSha256=digest(spec,'spec','OUTPUT_NOT_CANONICAL');
    let bridged=reserveCurveBranches(spec);
    if(diagnostic)diagnostic.spec=bridged.spec;
    // runPhase2 633-670 widens the formula panel to the measured formula; here the panel keeps the spec width and the composed layout audit
    // (inventory + rendered layout) rejects a formula that does not fit, so graph families without a HEADER_BAND (cubic/quartic) compose too.
    let prepared=await call(worker,'prepare',{action:'prepare',spec:bridged.spec});
    if(diagnostic)diagnostic.prepared=prepared;

    // Re-enactment of runPhase2 (phase2.mjs, base commit d0bd40de6) 622-628: owner-bound fragments at the policy base font.
    const typeset=typesetter(),fragments={};
    for(const label of prepared.labels){
      if(label.kind==='CONDITION_BOX')throw new Stop('UNSUPPORTED_MULTILINE_LABEL',{labelId:label.id});
      const numericTick=label.kind==='GRAPH_ANNOTATION'&&/^[-−\d.]+$/.test(label.text);
      const role=spec.displayFacts.factRolesByLabel?.[label.id]||plan.mathPlan?.nodes.find(node=>node.id===label.target)?.factRole||'DERIVED_INTERMEDIATE';
      try{fragments[label.id]=typeset({id:label.id,owner:label.target||label.id,factRole:role,fontPx:typographyPolicy.baseFontPx,...(Array.isArray(label.parts)?{kind:'MIXED',parts:label.parts}:label.math||label.kind==='POINT_NAME'||numericTick?{kind:'MATH',tex:label.tex||label.text.replaceAll('−','-')}:{kind:'TEXT',text:label.text,...(label.weight==='MATH'?{weight:'MATH'}:{})})},identity);}
      catch(error){if(!isDomainCode(error))throw error;throw new Stop('FRAGMENT_TYPESET_ERROR',{labelId:label.id,code:error.message});}
    }
    lineage.fragmentSha256s=Object.fromEntries(Object.entries(fragments).map(([id,fragment])=>[id,fragment.fragmentSha256]));

    // Re-enactment of runPhase2 631: each fragment measured once in Chrome (getBBox + getBoundingClientRect).
    const measurements={},page=await (await chrome()).newPage();
    try{
      for(const [id,fragment] of Object.entries(fragments)){
        await page.setContent(fragment.svg);
        const bbox=await page.locator('svg').first().evaluate(element=>{const box=element.getBBox(),rect=element.getBoundingClientRect();return {x:box.x,y:box.y,width:box.width,height:box.height,viewportWidth:rect.width,viewportHeight:rect.height};});
        if(bbox.width<=0||bbox.height<=0)throw new Stop('FRAGMENT_BROWSER_MEASUREMENT_MISSING',{labelId:id});
        // Chrome snaps the fragment viewport to a 1/64 px layout unit. Within that unit the typesetter box is the measurement, so the
        // owner-label repair binder (which requires the fragment box and the measurement to be identical) can bind; beyond it Chrome's value stands.
        const snap=(measured,intrinsic)=>Math.abs(measured-intrinsic)<=1/64?intrinsic:measured;
        measurements[id]=[snap(bbox.viewportWidth,fragment.intrinsic.width),snap(bbox.viewportHeight,fragment.intrinsic.height)];fragment.observedBBox=bbox;
      }
    }finally{await page.close();}
    lineage.measurementsSha256=digest(measurements,'measurements','OUTPUT_NOT_CANONICAL');
    if(diagnostic)Object.assign(diagnostic,{measurements,fragments});

    // Chrome quantizes CSS dimensions to 1/64 px. Keep the verifier's 0.25 CSS px
    // allowance in user units even when the requested display size rounds down.
    const minimumDisplayScale=typographyPolicy.displayScale-1/(64*Math.min(spec.viewport.width,spec.viewport.height));
    const tickLeaderClearance=6+.25/Math.max(Number.EPSILON,minimumDisplayScale)+1e-3;
    const build=spec=>call(worker,'build',{action:'build',spec,measurements,fragments,tickLeaderClearance,...(lastResort?{lastResort:true}:{})});
    let built=await build(bridged.spec);
    const retrySpec=sharedExponentialTickSpec(plan,spec,built.witness?.layout?.unresolved);
    if(retrySpec&&!built.witness.layout.suppressed?.length){
      const retryBridge=reserveCurveBranches(retrySpec);
      try{
        const retryPrepared=await call(worker,'prepare',{action:'prepare',spec:retryBridge.spec});
        // Reuse the measured fragments only when their exact label inventory is untouched.
        if(objectSha(retryPrepared.labels)===objectSha(prepared.labels)){
          const retryBuilt=await build(retryBridge.spec);
          const layout=retryBuilt.witness?.layout;
          if(layout?.unresolved?.length===0&&layout.suppressed?.length===0){
            spec=retrySpec;bridged=retryBridge;prepared=retryPrepared;built=retryBuilt;
            lineage.specSha256=digest(spec,'spec','OUTPUT_NOT_CANONICAL');
            if(diagnostic)Object.assign(diagnostic,{spec:bridged.spec,prepared});
          }
        }
      }catch(error){if(!(error instanceof Stop))throw error;}
    }
    // Freeze the raw worker return before branch restoration/text-free decoration mutates built.svg.
    if(diagnostic){diagnostic.built=structuredClone(built);diagnostic.builtSvgStage='RAW_WORKER_BUILD';}
    if(typeof built.svg!=='string'||!built.svg.includes('<svg')||!built.witness?.layout)throw new Stop('WORKER_ERROR',{stage:'build',code:'BUILD_RESULT_INVALID'});
    built.svg=restoreCurveBranches(built.svg,bridged.tags);
    // E32: an axis-free plane figure that draws no label at all (a trapezoid of unnamed points with only marks) is not refused for having none when its plan carries a caption (the caption says it):
    // the root says so (data-text-free), and the rendered-layout check reads that mark, here and in the Archive replay of the same bytes
    if(isPlaneFigure(plan)&&typeof plan.caption==='string'&&plan.caption.trim()!==''&&!prepared.labels.length&&!built.svg.includes('data-text-free='))built.svg=built.svg.replace('<svg ','<svg data-text-free="true" ');
    const {svg,witness}=built,{unresolved,suppressed,repairs=[]}=witness.layout;
    lineage.svgSha256=bytesSha(Buffer.from(svg,'utf8'));
    lineage.witnessSha256=digest(witness,'witness','OUTPUT_NOT_CANONICAL');
    if(![unresolved,suppressed,repairs].every(Array.isArray))throw new Stop('WORKER_ERROR',{stage:'build',code:'BUILD_WITNESS_LAYOUT_INVALID'});
    // Opt-in diagnostic: keep the incomplete candidate beside the failure so a person can see what the layout could not place (never read by any gate).
    if(process.env.APMS_DRAFT_DIR&&(unresolved.length||suppressed.length))(await import('node:fs')).writeFileSync((process.env.APMS_DRAFT_DIR)+'/'+(process.env.APMS_DRAFT_TAG||'draft')+'-'+Date.now()+'.svg',svg);
    // Opt-in diagnostic: the inputs of the build call (spec, measurements, fragments) beside the draft, so the label layout can be re-run offline without the browser stages.
    if(process.env.APMS_DRAFT_DIR&&(unresolved.length||suppressed.length))(await import('node:fs')).writeFileSync((process.env.APMS_DRAFT_DIR)+'/'+(process.env.APMS_DRAFT_TAG||'draft')+'-'+Date.now()+'.build.json',JSON.stringify({spec:bridged.spec,measurements,fragments,lastResort:lastResort===true,unresolved,suppressed,trace:witness.layout?.trace}));
    // (G11) a path total-length label (pathLabels[].id) found no place even in the second round (or leader:NEVER forbids it): its own code with the label's id
    const pathRowIds=new Set((Array.isArray(plan?.planeMarks?.pathLabels)?plan.planeMarks.pathLabels:[]).map(row=>row?.id));
    const stuckIds=[...unresolved,...suppressed].map(id=>String(id?.id??id)),stuckPath=stuckIds.length&&stuckIds.every(id=>id.endsWith('-label')&&pathRowIds.has(id.slice(0,-'-label'.length)))?stuckIds[0]:null;
    if(stuckPath)throw new Stop('PATH_LABEL_NO_ROOM',{id:stuckPath.slice(0,-'-label'.length),unresolved,suppressed});
    // a region's value on a leader (LEADER / AUTO_LEADER) starts on a dot inside its own region only: when no spot of that region is free of every other region, stroke and point, there is no
    // boundary start to fall back on, so the label is refused under its own code with the region's id
    const leaderRegionIds=new Set((Array.isArray(plan?.planeMarks?.regions)?plan.planeMarks.regions:[]).filter(row=>row?.label!==undefined&&['LEADER','AUTO_LEADER'].includes(row.labelPlacement)).map(row=>row.id));
    const stuckRegion=stuckIds.find(id=>id.endsWith('-label')&&leaderRegionIds.has(id.slice(0,-'-label'.length)));
    if(stuckRegion)throw new Stop('REGION_LEADER_NO_INNER_SPOT',{id:stuckRegion.slice(0,-'-label'.length),unresolved,suppressed});
    // (G11) the label of a callout's angle dimension (kX__angDim-label) found no room, not even on a leader: its own code, so the author moves it (radiusFactor, radius, at) instead of retrying elsewhere
    if([...unresolved,...suppressed].some(id=>/__angDim-label$/.test(String(id?.id??id))))throw new Stop('CALLOUT_ANGLE_DIMENSION_NO_ROOM',{unresolved,suppressed});
    // (AXV) a label that names a value on an axis (an interval end such as -4π/3) found no place that reads as that axis's tick of its own value: its own code. It is never moved far from the axis or onto a leader (it would read as a y value or as another line's label); the plan (viewport, the other labels or lines near that x) has to change.
    const axisValueIds=new Set((bridged.spec.objects??[]).filter(row=>row?.axisValue).map(row=>row.id)),axisStuck=[...unresolved,...suppressed].map(id=>String(id?.id??id)).filter(id=>axisValueIds.has(id));
    if(axisStuck.length)throw new Stop('AXIS_VALUE_LABEL_NO_PLACE',{labelIds:axisStuck,unresolved,suppressed});
    if(unresolved.length||suppressed.length){
      // label-room best place: the candidate as the layout drew it (the labels it could not place are missing) is kept for the caller to put beside the failure; the failure itself is unchanged
      const labelKind=id=>{const label=prepared.labels.find(row=>row.id===id);return label?{id,kind:label.kind,...(typeof label.text==='string'&&label.text.length<=24?{text:label.text}:{})}:{id};};
      state.bestEffort={svg,labelCount:prepared.labels.length,unresolved:unresolved.map(id=>labelKind(String(id?.id??id))),suppressed:suppressed.map(id=>labelKind(String(id?.id??id)))};
      throw new Stop('LAYOUT_INVENTORY_INCOMPLETE',{unresolved,suppressed});
    }
    // Binding a repair needs Archive profile/policy refs: without repairContext never accept one silently.
    if(repairs.length&&!repairContext)throw new Stop('LAYOUT_REPAIR_NOT_BOUND',{repairs});
    if(repairs.length){
      const measured=repairContext.measuredPolicy,sourceRef=repairContext.sourceRef,archiveRow=measured?.evidence?.archiveRow;
      const badContext=reason=>{throw new Stop('LAYOUT_REPAIR_CONTEXT_INVALID',{reason});};
      if(measured?.status!=='MEASURED'||measured.provenance!=='ARCHIVE_MEASURED'||!measured.policy)badContext('NOT_ARCHIVE_MEASURED');
      let measuredPolicySha=null;
      try{measuredPolicySha=objectSha(measured.policy);}catch{}
      if(measured.policySha256!==lineage.typographyPolicySha256||measuredPolicySha!==measured.policySha256)badContext('POLICY_NOT_THE_COMPOSED_POLICY');
      if(!archiveRow||!sourceRef)badContext('REFS_MISSING');
      // A graph model carries its base math SVG; a construction model has none, so its canonical model hash stands for the base math.
      const baseMathSha256=typeof model.svg==='string'?bytesSha(Buffer.from(model.svg)):lineage.modelSha256;
      // runPhase2 674-689 with its inputs: the source exam JS is also the solution ref (the solution text lives in it).
      const ownerPointMarkers=prepared.prepared.primitives.filter(value=>value.role==='point').map(value=>({id:value.id,geometry:[...value.at,value.radius]}));
      const sourceConditionsSha256=objectSha(plan.sourceConditions||[]);
      const sourceFactsSha256=objectSha({sourceConditions:plan.sourceConditions||[],newVisualInformation:plan.newVisualInformation||[],mathPlan:plan.mathPlan||null,graphPlan:plan.graphPlan||null});
      const labelInventory=prepared.labels.map(value=>({id:value.id,kind:value.kind,target:value.target??null,text:value.text,sourceMath:value.sourceMath??null,factRole:spec.displayFacts.factRolesByLabel?.[value.id]??null}));
      const candidateSvgBytes=Buffer.from(svg),repairPage=await (await chrome()).newPage();
      try{
        for(const repair of repairs){
          const label=prepared.labels.find(value=>value.id===repair?.labelId),fragment=fragments[repair?.labelId],measurement=measurements[repair?.labelId];
          let binding,audit;
          try{
            binding=bindMeasuredOwnerSafeLabelRepair({identity,sourceRef,solutionRef:sourceRef,planSha256:lineage.planSha256,sourceConditionsSha256,sourceFactsSha256,labelInventorySha256:objectSha(labelInventory),baseMathSvgSha256:baseMathSha256,measurementRef:archiveRow,policyRefsSha256:objectSha(measured.evidence),profilePolicySha256:measured.policySha256,requestedSizeClass:measured.policy.requestedSizeClass,repair,candidateSvgBytes,expectedLabel:label,pointMarkers:ownerPointMarkers,measurement,fragment});
            audit=await auditMeasuredOwnerSafeLabelRepair({binding,candidateSvgBytes,pointMarkers:ownerPointMarkers,page:repairPage});
          }catch(error){if(!isDomainCode(error))throw error;throw new Stop('LAYOUT_REPAIR_BINDING_FAIL',{labelId:repair?.labelId??null,code:error.message});}
          state.layoutRepairs.push({repairInput:binding.repairInput,repairInputSha256:binding.repairInputSha256,repairOutput:binding.repairOutput,repairOutputSha256:binding.repairOutputSha256,candidateSvgSha256:binding.candidateSvgSha256,audit});
        }
      }finally{await repairPage.close();}
    }

    // Re-enactment of runPhase2 708-713: the displayed inventory's Cindy peer values against the final XML.
    const displayed=graph?null:displayGeometryInventory(plan,model),peerOf=(ids,values)=>ids?Object.fromEntries(Object.keys(ids).map(id=>[id,values[id]])):null;
    // Always the real worker and observer: a caller-supplied worker could otherwise answer PASS for any SVG.
    // Graph lines are audited against the plan's own exact slope and intercept (a=slope, b=-1, c=intercept for ax+by+c=0).
    // A piecewise polynomial's referenceLines are y=c (a=0, b=-1, c) or, with slope and intercept, y=m*x+c (a=m, b=-1, c).
    const graphLines=graph?Object.fromEntries([...(plan.graphPlan.lines||[]).map(line=>['line-'+line.id,[exactValue(line.slope),-1,exactValue(line.intercept)]]),...((plan.capability==='piecewise-polynomial-spike-v1'||plan.capability==='piecewise-discontinuous-spike-v1')?(plan.graphPlan.referenceLines||[]).map(line=>['line-'+line.id,[line.slope===undefined?0:exactValue(String(line.slope)),-1,exactValue(String(line.slope===undefined?line.y:line.intercept))]]):[])]):null;
    const audit=await call(pythonWorker,'staticAudit',{svg,points:peerOf(displayed?.points,peer?.points),lines:graph?graphLines:peerOf(displayed?.lines,peer?.lines),circles:peerOf(displayed?.circles,peer?.circles),segments:plan.displaySegments||[],rightAngles:plan.rightAngles||[],transform:witness.coordinateModel,fragments,coordinateMode:model.coordinateMode??'FUNCTION_GRAPH',unmarkedPoints:unmarkedPointIds(plan),...(calloutPointIds(plan).length?{extraPoints:calloutPointIds(plan)}:{}),
      // The equation labels of displayed SOURCE_LINEs (E31): the observer reads each one's owner, place and, for a free text, glyphs back from the final XML.
      hiddenCoordinateLabels:graph?[]:(plan.coordinateLabels||[]).filter(id=>(plan.hiddenPointNames||[]).includes(id)),
      lineLabels:graph?[]:(plan.lineLabels||[]).map(row=>({id:row.nodeId+'-equation',owner:row.nodeId,...(row.labelAt!==undefined?{labelAt:row.labelAt}:{}),...(row.text!==undefined?{text:row.text}:{}),...(row.values!==undefined?{values:row.values}:{})}))},{script:OBSERVER_SCRIPT});
    // runPhase2 715: graphs also need the graph observer on the final SVG at the intrinsic scale.
    const graphAudit=graph?await call(pythonWorker,'graphAudit',{graphPlan:plan.graphPlan,svg,transform:{...observerFrame(witness.coordinateModel),displayScale:1}},{script:GRAPH_OBSERVER_SCRIPT,timeoutMs:120000}):null;
    // The plane-marks observer recomputes every stated angle, length, parallel and arc fact from the Cindy peer's points and the drawn primitives.
    const planeAudit=!graph&&usesPlaneMarks(plan)?await call(pythonWorker,'planeMarksAudit',{svg,points:peer.points,marks:(hasAutoDimensionSide(plan)?resolveDimensionSides(plan,displayGeometryInventory(plan,model).points,model).planeMarks:plan.planeMarks)||{},hiddenPointNames:plan.hiddenPointNames||[],pointNames:plan.pointNames||{},unmarkedPoints:unmarkedPointIds(plan),segments:plan.displaySegments||[],rightAngles:plan.rightAngles||[],transform:witness.coordinateModel,...(Array.isArray(spec.displayFacts.axisBounds)?{axisBounds:spec.displayFacts.axisBounds}:{})},{script:PLANE_MARKS_OBSERVER_SCRIPT}):null;
    lineage.staticAuditSha256=digest(graph?{primitive:audit,graph:graphAudit}:planeAudit?{primitive:audit,planeMarks:planeAudit}:audit,'staticAudit','OUTPUT_NOT_CANONICAL');
    let softStop=null;const softViolations=[];
    const auditErrors=Array.isArray(audit.errors)?[...audit.errors]:[];
    // The observer reports the bytes it parsed; they must be the bytes the render below receives.
    if(audit.status==='PASS'&&audit.finalSvgSha256!==lineage.svgSha256)auditErrors.push('STATIC_AUDIT_SVG_BYTES_MISMATCH');
    state.staticAudit={status:audit.status==='PASS'&&!auditErrors.length?'PASS':'FAIL',errors:auditErrors};
    if(state.staticAudit.status!=='PASS')throw new Stop('STATIC_PRIMITIVE_AUDIT_FAIL',{errors:auditErrors});
    if(planeAudit){
      const planeErrors=Array.isArray(planeAudit.errors)?[...planeAudit.errors]:[];
      if(planeAudit.finalSvgSha256!==lineage.svgSha256)planeErrors.push('STATIC_AUDIT_SVG_BYTES_MISMATCH');
      state.staticAudit={...state.staticAudit,planeMarks:{status:planeAudit.status==='PASS'&&!planeErrors.length?'PASS':'FAIL',errors:planeErrors,observations:planeAudit.observations}};
      if(state.staticAudit.planeMarks.status!=='PASS'){
        const stop=new Stop('PLANE_MARKS_AUDIT_FAIL',{errors:planeErrors});
        if(!softAudit(planeErrors))throw stop;
        softStop??=stop;softViolations.push(...auditViolations(planeErrors,planeAudit.violationDegrees));
      }
    }
    if(graphAudit&&graphAudit.status!=='PASS'){
      state.staticAudit={status:'FAIL',errors:graphAudit.errors??[]};
      const stop=new Stop('STATIC_GRAPH_AUDIT_FAIL',{errors:graphAudit.errors??null});
      if(!softAudit(graphAudit.errors??[]))throw stop;
      softStop??=stop;softViolations.push(...auditViolations(graphAudit.errors,graphAudit.violationDegrees));
    }

    // Same SVG string, policy display size; see display-profile-audit.mjs 12-15 (not an Archive mode=sol capture).
    const display={width:spec.viewport.width*typographyPolicy.displayScale,height:spec.viewport.height*typographyPolicy.displayScale};
    const renderPage=await (await chrome()).newPage({viewport:{width:Math.max(1,Math.ceil(display.width)),height:Math.max(1,Math.ceil(display.height))}});
    let layout;
    try{layout=analyzeRenderedLayout(await captureAtDisplaySize(renderPage,svg,display,{publicationViewport:PUBLICATION_VIEWPORT}));}
    finally{await renderPage.close();}
    // The record binds the analysis to the bytes it analysed.
    lineage.renderedLayoutSha256=digest({svgSha256:lineage.svgSha256,layout},'renderedLayout','OUTPUT_NOT_CANONICAL');
    // displayTextBelow11px* exist only when a label displays under 11 CSS px (information since 2026-11-23, not a failure)
    state.renderedLayout={status:layout.status,display,errors:layout.errors,...(layout.displayTextBelow11px?{displayTextBelow11px:true,displayTextBelow11pxLabelCount:layout.displayTextBelow11pxLabelCount}:{})};
    // Score gate acceptance (off unless a scored re-render turned it on): noteCandidate() answers true when the violations score PASS, and the figure then goes on to the archive capture.
    const scoredAccepted=(layout.status!=='PASS'||!!softStop)&&noteCandidate({site:'figure',svg:svg,violations:[...softViolations,...(layout.violations??[])],errors:[...softViolations.map(v=>v.code+(v.id?':'+v.id:'')),...(layout.errors??[])]});
    if(softStop&&!scoredAccepted)throw softStop;
    if(layout.status!=='PASS'&&!scoredAccepted)throw new Stop('RENDERED_LAYOUT_FAIL',{errors:layout.errors});

    state.svg=svg;
    return outcome('COMPOSED');
  }catch(error){
    if(!(error instanceof Stop))throw error;
    if(diagnostic){
      try{
        const fs=await import('node:fs'),path=await import('node:path'),{randomUUID}=await import('node:crypto');
        const directory=path.resolve(process.env.APMS_LAYOUT_DIAGNOSTICS_DIR);
        fs.mkdirSync(directory,{recursive:true});
        const stem='layout-failure-'+randomUUID(),jsonPath=path.join(directory,stem+'.json');
        const svgPath=typeof diagnostic.built?.svg==='string'?path.join(directory,stem+'.svg'):null;
        if(svgPath)fs.writeFileSync(svgPath,diagnostic.built.svg,{encoding:'utf8',flag:'wx'});
        fs.writeFileSync(jsonPath,JSON.stringify({schemaVersion:'APMATH_LAYOUT_FAILURE_DIAGNOSTIC_v1',
          classification:'INCOMPLETE_CANDIDATE_DIAGNOSTIC_ONLY',productionAuthorized:false,
          failure:{status:error.status,detail:error.detail},lineage:{...lineage},...diagnostic},null,2)+'\n',{encoding:'utf8',flag:'wx'});
        error.detail={...error.detail,diagnostics:{jsonPath,svgPath}};
      }catch(diagnosticError){
        // Evidence I/O cannot turn the original domain refusal into a different layout verdict.
        error.detail={...error.detail,diagnosticsError:errorText(diagnosticError)};
      }
    }
    return outcome(error.status,error.detail);
  }finally{if(ownBrowser)await ownBrowser.close();}
}
