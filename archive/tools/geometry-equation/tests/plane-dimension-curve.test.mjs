// Length curve (planeMarks.dimensions style CURVE): a thin dashed arc between two displayed points that bulges out to one side, stops a little short of both
// points and carries the length label beyond its top. The side is chosen by the engine (AUTO, the default for CURVE) or named by the plan. Real SymPy/Cindy
// workers and real Chrome, the same typography FIXTURE as plane-dimensions.test.mjs. The three example plans are in fixtures/length-curve. Run with --test-concurrency=1.
import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {pythonWorker} from '../production/worker.mjs';
import {specFor,displayGeometryInventory} from '../production/phase2.mjs';
import {reconstruct} from '../production/cindy-observer.mjs';
import {assetIdentity} from '../production/contracts.mjs';
import {requestedProfileTypographyPolicy} from '../production/display-envelope.mjs';
import {composeConstructionCandidate} from '../production/construction-candidate-svg-v1.mjs';
import {resolveDimensionSides,dimensionCurvePoints,dimensionCurveSagitta} from '../production/plane-marks.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';

const OBSERVER=fileURLToPath(new URL('../production/plane-marks-observer-worker.py',import.meta.url));
const fixture=name=>JSON.parse(fs.readFileSync(new URL('./fixtures/length-curve/'+name+'.plan.json',import.meta.url),'utf8'));
const rect=(width,height)=>({x:20,y:30,width,height});
const OBSERVATION={status:'PASS',synthetic:false,runtime:'playwright-chromium',profiles:[['small',126,105],['medium',174,145],['large',216,180],['full',384,320]].map(([sizeClass,width,height])=>({sizeClass,status:'PASS',imageRect:rect(width,height),naturalWidth:384,naturalHeight:320}))};
const policy=requestedProfileTypographyPolicy({requestedSizeClass:'full',intrinsicSvg:{width:384,height:320},observation:OBSERVATION});
const identity=assetIdentity('l1_unit_exam|1','SOLUTION_VISUAL','decisive-relation');
const composeOf=async(plan,model)=>composeConstructionCandidate({plan,model,identity,typographyPolicy:policy,browser});
const modelOf=async graph=>{const response=await pythonWorker({action:'construction',graph},{timeoutMs:90000});assert.equal(response.status,'OK',JSON.stringify(response.result));return response.result;};
const tagOf=(svg,id)=>new RegExp('<(?:polyline|line|polygon|circle)\\s(?:[^>]*\\s)?id="'+id+'"[^>]*/>').exec(svg)?.[0];
const attr=(tag,name)=>new RegExp('\\s'+name+'="([^"]*)"').exec(tag)?.[1];
const pointsOf=tag=>attr(tag,'points').trim().split(/\s+/).map(pair=>pair.split(',').map(Number));
const centreOf=(svg,id)=>{const tag=tagOf(svg,id);return [Number(attr(tag,'cx')),Number(attr(tag,'cy'))];};
const specError=(plan,model)=>{try{specFor(plan,model,identity.assetId);}catch(error){return String(error.message);}assert.fail('specFor accepted the plan');};
const observe=async(svg,graph,planeMarks,segments,transform)=>{
  const response=await pythonWorker({action:'planeMarksAudit',svg,points:reconstruct(graph).points,marks:planeMarks,segments,transform},{script:OBSERVER});
  assert.equal(response.status,'OK',JSON.stringify(response.result));return response.result;
};
const codes=report=>report.errors.map(error=>error.split(':')[0]);
// which side of the line p-q (svg px) a point stands on: the sign of the cross product
const sideOf=(p,q,x)=>Math.sign((q[0]-p[0])*(x[1]-p[1])-(q[1]-p[1])*(x[0]-p[0]));
const passes=composed=>{
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.planeMarks.status,'PASS',JSON.stringify(composed.staticAudit.planeMarks.errors));
  assert.equal(composed.renderedLayout.status,'PASS',JSON.stringify(composed.renderedLayout.errors));
};

let browser;
before(async()=>{browser=await launchBrowser();});
after(async()=>{await browser?.close();});

test('length curve: the pure geometry is one arc through the bulge, trimmed at both ends, its bulge kept between 0.12 and 0.3 of the length',()=>{
  const pts=dimensionCurvePoints([0,0],[100,0],[0,1],20,5,48);
  assert.equal(pts.length,49);
  assert.ok(Math.abs(pts[24][0]-50)<1e-9&&Math.abs(pts[24][1]-20)<1e-9,'the middle sample is the apex');
  assert.ok(Math.abs(Math.hypot(...pts[0])-5)<0.05&&Math.abs(Math.hypot(pts[48][0]-100,pts[48][1])-5)<0.05,'both ends stop about 5 px short');
  const R=(100*100/4+20*20)/(2*20);for(const [x,y] of pts)assert.ok(Math.abs(Math.hypot(x-50,y-(20-R))-R)<1e-9,'every sample on the one circle');
  assert.ok(pts.every(([_x,y])=>y>0),'on the named side');
  assert.equal(dimensionCurveSagitta(24,100),24);assert.equal(dimensionCurveSagitta(24,400),48);assert.equal(dimensionCurveSagitta(24,60),18);
});

test('length curve: three sides of a triangle, AUTO side: every curve bulges away from the triangle, dashed, labels beyond the tops, every audit passes',async()=>{
  const plan=fixture('triangle-sides'),model=await modelOf(plan.mathPlan),composed=await composeOf(plan,model);
  passes(composed);
  const P=Object.fromEntries(['A','B','C'].map(id=>[id,centreOf(composed.svg,id)]));
  for(const [id,from,to,other] of [['dAB','A','B','C'],['dBC','B','C','A'],['dCA','C','A','B']]){
    const tag=tagOf(composed.svg,id+'-curve');assert.ok(tag,id+'-curve');
    assert.ok(attr(tag,'stroke-dasharray'),'dashed');
    const pts=pointsOf(tag),apex=pts[Math.floor(pts.length/2)];
    assert.equal(sideOf(P[from],P[to],apex),-sideOf(P[from],P[to],P[other]),id+' bulges away from the third vertex');
    assert.ok(Math.hypot(pts[0][0]-P[from][0],pts[0][1]-P[from][1])>2&&Math.hypot(pts.at(-1)[0]-P[to][0],pts.at(-1)[1]-P[to][1])>2,id+' stops short of its points');
    assert.ok(composed.svg.includes('id="'+id+'-label"'));
    for(const part of ['line','ext-from','tick-from'])assert.equal(tagOf(composed.svg,id+'-'+part),undefined,'no straight dimension parts');
  }
});

test('length curve: a side the plan names wins over AUTO (BC bent inward with side BELOW)',async()=>{
  const plan=fixture('triangle-sides');plan.planeMarks.dimensions=plan.planeMarks.dimensions.map(row=>row.id==='dBC'?{...row,side:'BELOW'}:row);
  const model=await modelOf(plan.mathPlan),composed=await composeOf(plan,model);
  passes(composed);
  const P=Object.fromEntries(['A','B','C'].map(id=>[id,centreOf(composed.svg,id)])),pts=pointsOf(tagOf(composed.svg,'dBC-curve'));
  assert.equal(sideOf(P.B,P.C,pts[24]),sideOf(P.B,P.C,P.A),'the curve bulges toward A');
});

test('length curve: a chord of a circle bends toward the centre (more room than the thin cap to the arc) and a radius passes too',async()=>{
  const plan=fixture('circle-chord'),model=await modelOf(plan.mathPlan);
  const points=displayGeometryInventory(plan,model).points;
  assert.deepEqual(resolveDimensionSides(plan,points,model).planeMarks.dimensions.map(row=>row.side),['BELOW','BELOW']);
  const composed=await composeOf(plan,model);
  passes(composed);
  const pts=pointsOf(tagOf(composed.svg,'dAB-curve')),A=centreOf(composed.svg,'A');
  assert.ok(pts[24][1]>A[1]+10,'the chord curve hangs below AB (toward O)');
  assert.ok(tagOf(composed.svg,'dOB-curve'));
});

test('length curve: a segment on a coordinate plane (axes drawn) composes and passes',async()=>{
  const plan=fixture('coordinate-segment'),model=await modelOf(plan.mathPlan),composed=await composeOf(plan,model);
  passes(composed);
  assert.ok(tagOf(composed.svg,'dAB-curve'));
});

test('length curve: plans without AUTO keep the very same plan object; the AUTO side works for the other styles too',async()=>{
  const plan=fixture('triangle-sides'),model=await modelOf(plan.mathPlan),points=displayGeometryInventory(plan,model).points;
  const named={...plan,planeMarks:{dimensions:plan.planeMarks.dimensions.map(row=>({...row,style:'BAR',side:'BELOW'}))}};
  assert.equal(resolveDimensionSides(named,points,model),named,'nothing to resolve: the same object, so every existing figure is unchanged');
  const bar={...plan,planeMarks:{dimensions:[{id:'dAB',from:'A',to:'B',label:'8',side:'AUTO'}]}};
  assert.deepEqual(resolveDimensionSides(bar,points,model).planeMarks.dimensions.map(row=>row.side),['BELOW']);
  const spec=specFor(bar,model,identity.assetId),object=spec.objects.find(o=>o.id==='dAB');
  assert.equal(object.side,'BELOW');assert.equal(object.style,'BAR');
});

test('length curve: plan errors: extension on a curve, no side on a bar, an AUTO side inside a callout',async()=>{
  const plan=fixture('triangle-sides'),model=await modelOf(plan.mathPlan),row=plan.planeMarks.dimensions[0];
  const err=change=>specError({...plan,planeMarks:{dimensions:[{...row,...change}]}},model);
  assert.equal(err({extension:'NONE'}),'DIMENSION_CURVE_FIELD_INVALID:dAB');
  assert.equal(err({style:'BAR'}),'DIMENSION_SIDE_INVALID:dAB');
  assert.equal(err({style:'ARC'}),'DIMENSION_SIDE_INVALID:dAB');
  assert.equal(err({style:'ARC',side:'BELOW'}),'DIMENSION_STYLE_INVALID:dAB');
  const callout={...plan,planeMarks:{callouts:[{id:'k1',kind:'SEGMENT',path:['A','B'],at:'RIGHT',dimensions:[{id:'d1',from:'A',to:'B',label:'8',style:'CURVE'}]}]}};
  assert.match(specError(callout,model),/^CALLOUT_DIMENSION_SIDE_AUTO_UNSUPPORTED:k1\.d1/);
});

test('length curve: the observer refuses a curve moved off its bulge, on the wrong side, not dashed, or missing',async()=>{
  const plan=fixture('triangle-sides'),model=await modelOf(plan.mathPlan),composed=await composeOf(plan,model);
  passes(composed);
  const points=displayGeometryInventory(plan,model).points,marks=resolveDimensionSides(plan,points,model).planeMarks;
  const prepared=await pythonWorker({action:'prepare',spec:specFor(plan,model,identity.assetId)});assert.equal(prepared.status,'OK');
  const tag=tagOf(composed.svg,'dAB-curve'),pts=pointsOf(tag);
  const rewrite=list=>composed.svg.replace(tag,tag.replace(attr(tag,'points'),list.map(p=>p.join(',')).join(' ')));
  const audit=async(svg,m=marks)=>observe(svg,plan.mathPlan,m,plan.displaySegments,prepared.result.coordinateModel);
  assert.deepEqual(codes(await audit(composed.svg)),[]);
  assert.ok(codes(await audit(rewrite(pts.map(([x,y])=>[x,y-6])))).some(code=>/DIMENSION_(OFFSET|CURVE|END|SIDE)_MISMATCH/.test(code)),'moved');
  assert.ok(codes(await audit(composed.svg.replace(tag,tag.replace(/\sstroke-dasharray="[^"]*"/,'')))).includes('DIMENSION_CURVE_NOT_DASHED'));
  assert.ok(codes(await audit(composed.svg.replace(tag,''))).includes('DIMENSION_PART_MISSING'));
  const flipped={dimensions:marks.dimensions.map(row=>row.id==='dAB'?{...row,side:'ABOVE'}:row)};
  assert.ok(codes(await audit(composed.svg,flipped)).includes('DIMENSION_SIDE_MISMATCH'),'the other side');
});
