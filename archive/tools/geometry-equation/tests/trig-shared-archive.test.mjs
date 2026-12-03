import test from 'node:test';
import assert from 'node:assert/strict';
import {pythonWorker,closeWorkers} from '../production/worker.mjs';
import {specFor} from '../production/phase2.mjs';
import {typesetter} from '../production/typography.mjs';
import {assetIdentity} from '../production/contracts.mjs';
import {fileURLToPath} from 'node:url';
const observer=fileURLToPath(new URL('../production/graph-observer-worker.py',import.meta.url));
const makeCurve=fn=>({family:'trigonometric',function:fn,coefficients:fn==='TAN'?['1','1','0']:['2','1','0'],phasePi:'0',sourceDomain:fn==='TAN'?{kind:'ALL_REALS_WITH_TAN_POLES'}:{kind:'INTERVAL_PI',rangePi:['0','1'],states:['CLOSED','CLOSED']},axisTickPi:true,axisTickValues:{x:['1/3','1/2'],y:[]}});
async function invoke(request,options){const r=await pythonWorker(request,options);assert.equal(r.status,'OK',JSON.stringify(r));return r.result;}
async function build(fontPx=13.5){
 const original={family:'trigonometric',sharedTrig:[makeCurve('TAN'),makeCurve('SIN')]};
 const {graphPlan}=await invoke({action:'frame_graph',graphPlan:original});
 assert.deepEqual(graphPlan.sourceDomain,{kind:'ALL_REALS_WITH_TAN_POLES'});
 const model=await invoke({action:'graph',graphPlan});
 const modelAudit=await invoke({action:'modelBinding',graphPlan,svg:model.svg,transform:model.transform},{script:observer});assert.equal(modelAudit.status,'PASS',JSON.stringify(modelAudit));
 const spec=specFor({capability:'trigonometric-spike-v1',caption:'두 삼각함수의 그래프',graphPlan},model,'trig-shared-fixture');
 const {labels}=await invoke({action:'prepare',spec});
 assert.equal(labels.find(row=>row.id==='tan-label').tex,'y=\\tan(x)');assert.equal(labels.find(row=>row.id==='sin-label').tex,'y=2\\sin(x)');
 const identity=assetIdentity('18_테스트|1','SOLUTION_VISUAL','decisive-relation'),set=typesetter(),fragments={},measurements={};
 for(const label of labels){const math=label.math||label.kind==='POINT_NAME',fragment=set({id:label.id,owner:label.target||label.id,factRole:'DERIVED_INTERMEDIATE',fontPx,...(math?{kind:'MATH',tex:label.tex||label.text.replaceAll('−','-')}:{kind:'TEXT',text:label.text})},identity);fragments[label.id]=fragment;measurements[label.id]=[fragment.intrinsic.width,fragment.intrinsic.height];}
 // Intrinsic dimensions exercise SVG composition without Chrome; official browser
 // measurements, screen inspection and ARCHIVE_BOUND are separate requirements.
 const built=await invoke({action:'build',spec,measurements,fragments});
 assert.deepEqual(built.witness.layout.unresolved,[]);assert.deepEqual(built.witness.layout.suppressed,[]);
 const {aspectPolicy,...coordinateModel}=built.witness.coordinateModel,transform={...coordinateModel,displayScale:1};
 const audit=svg=>invoke({graphPlan,svg,transform},{script:observer});
 return {graphPlan,svg:built.svg,transform,audit};
}
let shared;
test('shared exact tangent and sine compose and independently audit without browser',async()=>{
 shared=await build();const result=await shared.audit(shared.svg);assert.equal(result.status,'PASS',JSON.stringify(result));
});
test('shared intersection label stays bound at 20px with a leader',async()=>{
 const measured=await build(20);const result=await measured.audit(measured.svg);
 assert.equal(result.status,'PASS',JSON.stringify(result));
 assert.match(measured.svg,/trig-shared-intersection-coordinates/);
});
test('removing a pole, branch or changing formula glyphs is independently refused',async()=>{
 shared??=await build();const svg=shared.svg;
 const noPole=svg.replace(/<line\b(?=[^>]*data-role="trig-pole")[^>]*\/>/,'');assert.notEqual(noPole,svg);assert.notEqual((await shared.audit(noPole)).status,'PASS');
 const noTan=svg.replace(/<polyline\b(?=[^>]*data-branch="REF_TAN")[^>]*\/>/,'');assert.notEqual(noTan,svg);assert.notEqual((await shared.audit(noTan)).status,'PASS');
 const noDash=svg.replace('stroke-dasharray="6 4"','');assert.notEqual(noDash,svg);assert.notEqual((await shared.audit(noDash)).status,'PASS');
 const branches=[...svg.matchAll(/<polyline\b(?=[^>]*data-branch="REF_TAN")[^>]*\/>/g)];assert.equal(branches.length,2);const noRight=svg.replace(branches[1][0],'');assert.notEqual((await shared.audit(noRight)).status,'PASS');
 const pole=svg.match(/<line\b(?=[^>]*data-role="trig-pole")[^>]*\/>/)[0];const moved=pole.replace(/x([12])="([^"]+)"/g,(_,i,x)=>`x${i}="${Number(x)+3}"`);assert.notEqual((await shared.audit(svg.replace(pole,moved))).status,'PASS');
 const wrongGlyph=svg.replace('data-c="73"','data-c="74"');assert.notEqual(wrongGlyph,svg);assert.ok((await shared.audit(wrongGlyph)).errors.includes('TRIG_SHARED_LABEL_GLYPHS:SIN'));
 const point=svg.match(/<circle\b(?=[^>]*id="trig-shared-intersection")[^>]*\/>/)[0];assert.ok((await shared.audit(svg.replace(point,''))).errors.includes('TRIG_SHARED_INTERSECTION_MISSING'));const invisible=point.replace(/r="[^"]+"/,'r="0"');assert.notEqual((await shared.audit(svg.replace(point,invisible))).status,'PASS');
 const match=svg.match(/<line\b(?=[^>]*data-role="trig-pole")[^>]*x1="([^"]+)"[^>]*\/>/);assert.ok(match);const poleDot=`<circle id="bad-pole" data-role="point" cx="${match[1]}" cy="100" r="3" fill="black"/>`;const end=svg.lastIndexOf('</svg>');assert.ok(end>0);const withPoleDot=svg.slice(0,end)+poleDot+svg.slice(end);assert.ok((await shared.audit(withPoleDot)).errors.includes('TRIG_SHARED_POLE_MARKER_FORBIDDEN'));
});
test('wrong original domain is independently refused',async()=>{
 shared??=await build();const changed=structuredClone(shared.graphPlan);changed.sharedTrig[0].sourceDomain={kind:'ALL_REALS'};
 const result=await invoke({graphPlan:changed,svg:shared.svg,transform:shared.transform},{script:observer});
 assert.equal(result.status,'FAIL');assert.ok(result.errors.includes('TRIG_SHARED_SOURCE_MISMATCH'));
});
test.after(async()=>{await closeWorkers();});
