import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {pythonWorker} from '../production/worker.mjs';
import {checkCrossSectionPlan,buildCrossSectionPrimitives} from '../production/cross-section-figure-v1.mjs';
const base={capability:'cross-section-figure-v1',caption:'입체의 단면 한 예',section:{axis:'X',shape:'SQUARE',domain:['0','1'],side:'sqrt(x)',sample:'1/2'}};
const cases=[
 ['X','EQUILATERAL',['0','pi'],'sqrt(6*sin(x))','pi/2',Math.sqrt(6)],
 ['X','SQUARE',['0','4'],'1/sqrt(2*x+1)','2',1/Math.sqrt(5)],
 ['X','EQUILATERAL',['0','2'],'sqrt(x*(4-x^2))','1',Math.sqrt(3)],
 ['X','SQUARE',['0','1'],'sqrt(2*exp(x)+1)','1/2',Math.sqrt(2*Math.exp(.5)+1)],
 ['Z','RIGHT_ISOSCELES',['0','4'],'sqrt(16-x^2)','2',Math.sqrt(12)],
 ['X','SQUARE',['0','pi/6'],'tan(2*x)','pi/12',1/Math.sqrt(3)],
 ['X','SQUARE',['0','1'],'sqrt((2*x+1)*exp(x))','1/2',Math.sqrt(2*Math.exp(.5))],
 ['X','SQUARE',['0','2'],'sqrt(k*x/(x^2+1))','1',1/Math.sqrt(2)],
 ['X','EQUILATERAL',['0','pi^(1/3)'],'sqrt(3*x^2*sin(x^3))','1',Math.sqrt(3*Math.sin(1))],
 ['Z','SQUARE',['0','8'],'sqrt(32-3*x)','4',Math.sqrt(20)]
];
test('the ten source forms evaluate their true section and endpoints',async()=>{
 for(const [axis,shape,domain,side,sample,answer] of cases){
  const section={axis,shape,domain,side,sample,...(side.includes('k')?{parameter:{k:'1'}}:{})};
  const m=await checkCrossSectionPlan({...base,section});assert.ok(Math.abs(m.sideAtSample-answer)<1e-10);assert.equal(m.samples.length,101);
  assert.ok(Math.abs(m.samples[0][0]-m.domain[0])<1e-12);assert.ok(Math.abs(m.samples.at(-1)[0]-m.domain[1])<1e-12);
  const v=buildCrossSectionPrimitives(m).section,dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
  assert.ok(Math.abs(dist(v[0],v[1])-answer)<1e-10);
  assert.ok(Math.abs(dist(v[1],v[2])-(shape==='RIGHT_ISOSCELES'?answer*Math.SQRT2:answer))<1e-10);
 }
});
test('invalid sample, shape, parameter and unsafe or singular expression are rejected',async()=>{
 for(const patch of [{sample:'0'},{sample:'1'},{shape:'CIRCLE'},{side:'__import__(1)'},{side:'1/(x-1/2)'},{side:'1/(x-1/101)^2'},{side:'0/(x-1/101)'},{side:'sqrt((x-1/101)^2-1/100000000)'},{side:'((1000*x-5)^2-1)/1000000'},{parameter:{k:'-1'}},{names:{axis:'P',curve:'P'}},{domain:['1','0']}])
  await assert.rejects(checkCrossSectionPlan({...base,section:{...base.section,...patch}}));
});

test('the independent observer refuses a side negative between samples',async()=>{
 const section={axis:'X',shape:'SQUARE',domain:['0','1'],side:'((1000*x-5)^2-1)/1000000',sample:'1/2'};
 const script=fileURLToPath(new URL('../production/cross-section-observer-worker.py',import.meta.url));
 const reply=await pythonWorker({section,svg:'<svg/>'},{script});
 assert.equal(reply.status,'ERROR');assert.equal(reply.result.code,'SECTION_SIDE_NEGATIVE');
});
