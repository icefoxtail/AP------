// Synthetic right triangle; no exam, asset, publication or snapshot is changed.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {planeMarkSpec,resolveDimensionSides} from '../production/plane-marks.mjs';
import {pythonWorker} from '../production/worker.mjs';
import {displayGeometryInventory,specFor} from '../production/phase2.mjs';
import {assetIdentity} from '../production/contracts.mjs';
import {requestedProfileTypographyPolicy} from '../production/display-envelope.mjs';
import {composeConstructionCandidate} from '../production/construction-candidate-svg-v1.mjs';
import {reconstruct} from '../production/cindy-observer.mjs';
import {typesetter} from '../production/typography.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';

const fixture=()=>JSON.parse(fs.readFileSync(new URL('./fixtures/length-curve/triangle-sides.plan.json',import.meta.url)));
const identity=assetIdentity('l1_unit_exam|1','SOLUTION_VISUAL','decisive-relation');
const sizes=[['small',126,105],['medium',174,145],['large',216,180],['full',384,320]];
const typographyPolicy=requestedProfileTypographyPolicy({
  requestedSizeClass:'full',intrinsicSvg:{width:384,height:320},
  observation:{status:'PASS',synthetic:false,runtime:'playwright-chromium',profiles:sizes.map(([sizeClass,width,height])=>({
    sizeClass,status:'PASS',imageRect:{x:20,y:30,width,height},naturalWidth:384,naturalHeight:320
  }))}
});

test('dimension contract preserves the default and admits centered gaps only for CURVE',()=>{
  const plan=fixture(),row=plan.planeMarks.dimensions[0];
  plan.planeMarks.dimensions=[row];
  const points={A:{approximation:[0,0]},B:{approximation:[8,0]},C:{approximation:[0,6]}};
  const compile=()=>planeMarkSpec(plan,{},points,new Set(['sAB','sBC','sCA'])).objects;
  row.side='ABOVE';
  const legacy=compile();
  row.labelPlacement='OUTSIDE';assert.deepEqual(compile(),legacy);
  row.labelPlacement='CENTER_GAP';assert.equal(compile()[0].labelPlacement,'CENTER_GAP');
  row.style='BAR';assert.throws(compile,/DIMENSION_LABEL_PLACEMENT_INVALID/);
  row.style='CURVE';row.labelPlacement='CENTER';assert.throws(compile,/DIMENSION_LABEL_PLACEMENT_INVALID/);
});

test('MathJax width, independent final XML observer and Chromium layout on a synthetic triangle', {skip:process.env.GEOMETRY_CENTER_GAP_SKIP_BROWSER==='1'?'Chromium unavailable':false},async t=>{
  const browser=await launchBrowser();
  t.after(()=>browser.close());
  const plan=fixture();
  const solved=await pythonWorker({action:'construction',graph:plan.mathPlan});
  assert.equal(solved.status,'OK',JSON.stringify(solved.result));
  const model=solved.result;
  const compose=async()=>{
    const result=await composeConstructionCandidate({plan,model,identity,typographyPolicy,browser});
    assert.equal(result.status,'COMPOSED',JSON.stringify(result.detail));
    assert.equal(result.staticAudit.planeMarks.status,'PASS',JSON.stringify(result.staticAudit.planeMarks));
    assert.equal(result.renderedLayout.status,'PASS',JSON.stringify(result.renderedLayout));
    return result;
  };
  const legacy=await compose();
  for(const row of plan.planeMarks.dimensions)row.labelPlacement='OUTSIDE';
  assert.equal((await compose()).svg,legacy.svg);
  for(const row of plan.planeMarks.dimensions)row.labelPlacement='CENTER_GAP';
  const result=await compose();
  const observations=result.staticAudit.planeMarks.observations.filter(o=>o.type==='DIMENSION');
  for(const row of observations){
    assert.equal(row.labelPlacement,'CENTER_GAP');
    assert.ok(result.svg.includes('id="'+row.id+'-curve-from"'));
    assert.ok(result.svg.includes('id="'+row.id+'-curve-to"'));
    assert.ok(!result.svg.includes('id="'+row.id+'-curve"'));
  }
  assert.equal(observations.length,3);

});

test('intrinsic typeset fragment sizes drive split and fallback; mutated owners, gap widths and missing arms fail',async()=>{
  const plan=fixture(),solved=await pythonWorker({action:'construction',graph:plan.mathPlan});
  assert.equal(solved.status,'OK',JSON.stringify(solved.result));
  const model=solved.result,typeset=typesetter(),worker=fileURLToPath(new URL('../production/plane-marks-observer-worker.py',import.meta.url));
  async function render(){
    const spec=specFor(plan,model,identity.assetId);
    const prepared=await pythonWorker({action:'prepare',spec});
    assert.equal(prepared.status,'OK',JSON.stringify(prepared.result));
    const sizes={},fragments={};
    for(const label of prepared.result.labels){
      const math=label.math||label.kind==='POINT_NAME';
      const factRole=spec.displayFacts.factRolesByLabel?.[label.id]||'GIVEN';
      const fragment=typeset({
        id:label.id,owner:label.target||label.id,factRole,fontPx:20,
        ...(math?{kind:'MATH',tex:label.tex||label.text}:{kind:'TEXT',text:label.text})
      },identity);
      fragments[label.id]=fragment;
      sizes[label.id]=[fragment.intrinsic.width,fragment.intrinsic.height];
    }
    const built=await pythonWorker({action:'build',spec,measurements:sizes,fragments});
    assert.equal(built.status,'OK',JSON.stringify(built.result));
    const marks=resolveDimensionSides(plan,displayGeometryInventory(plan,model).points,model).planeMarks;
    const audit=async svg=>{
      const audited=await pythonWorker({
        action:'planeMarksAudit',svg,points:reconstruct(plan.mathPlan).points,
        marks,segments:plan.displaySegments,transform:prepared.result.coordinateModel
      },{script:worker});
      assert.equal(audited.status,'OK',JSON.stringify(audited.result));
      return audited.result;
    };
    return {svg:built.result.svg,audit};
  }
  const baseline=await render();
  for(const row of plan.planeMarks.dimensions)row.labelPlacement='OUTSIDE';
  assert.equal((await render()).svg,baseline.svg);
  for(const row of plan.planeMarks.dimensions)row.labelPlacement='CENTER_GAP';
  const centered=await render(),review=await centered.audit(centered.svg);
  assert.deepEqual(review.errors,[]);
  const dimensions=review.observations.filter(row=>row.type==='DIMENSION');
  assert.equal(dimensions.length,3);
  assert.ok(dimensions.every(row=>row.labelPlacement==='CENTER_GAP'));
  async function rejects(svg,code){
    const result=await centered.audit(svg);
    assert.ok(result.errors.some(error=>error.startsWith(code+':')),JSON.stringify(result.errors));
  }
  await rejects(baseline.svg,'DIMENSION_PART_MISSING');
  await rejects(centered.svg.replace('data-owner="dAB"','data-owner="dCA"'),'DIMENSION_LABEL_OWNER_MISMATCH');
  const arm=/<polyline [^>]*\bid="dAB-curve-from"[^>]*\/>/.exec(centered.svg)[0];
  await rejects(centered.svg.replace(arm,arm.replace('fill="none"','fill="white"')),'DIMENSION_GAP_ARM_STYLE');
  await rejects(centered.svg.replace(arm,arm.replace('stroke-dasharray="5 4"','stroke-dasharray="none"')),'DIMENSION_GAP_ARM_STYLE');
  const shorten=arm.replace(/points="([^"]+)"/,(_all,pts)=>'points="'+pts.trim().split(/\s+/).slice(0,-3).join(' ')+'"');
  await rejects(centered.svg.replace(arm,shorten),'DIMENSION_GAP_WIDTH_MISMATCH');
  const moved=centered.svg.replace(/(<g id="dAB-label"[^>]*translate\()([-.\d]+)( )/,(_all,prefix,x,space)=>prefix+(Number(x)+5)+space);
  await rejects(moved,'DIMENSION_LABEL_NOT_IN_GAP');
  plan.planeMarks.dimensions=[{...plan.planeMarks.dimensions[0],label:'1+1+1+1+1+1+1+1'}];
  const short=await render(),shortReport=await short.audit(short.svg);
  assert.deepEqual(shortReport.errors,[]);
  assert.equal(shortReport.observations.find(row=>row.type==='DIMENSION').labelPlacement,'OUTSIDE_SHORT');
  assert.ok(short.svg.includes('id="dAB-curve"'));
  assert.ok(!short.svg.includes('id="dAB-curve-from"'));
});
