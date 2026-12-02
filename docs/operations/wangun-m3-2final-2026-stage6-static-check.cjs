#!/usr/bin/env node
'use strict';

// Exam-specific static checks. This is NOT the official Geometry Equation
// plan-lint or the SVG renderer/independent pixel observer.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');

const archiveJsPath = 'archive/exams/original/middle/m3/2final/26_왕운중_2학기_기말_중3_기출.js';
const archivePlansPath = 'archive/tools/geometry-equation/production/plans/26_왕운중_2학기_기말_중3_기출';
const jsPath = process.argv[2] || (fs.existsSync(archiveJsPath) ? archiveJsPath : '26_왕운중_2학기_기말_중3_기출.js');
const planDir = process.argv[3] || (fs.existsSync(archivePlansPath) ? archivePlansPath : 'stage6_plans');
const expectedJsSha = 'eb06cccee180f173f7489fb2bb77e77e293436d52f505b5fd820ac7ddeea4753';
const text = fs.readFileSync(jsPath, 'utf8');
const actualJsSha = crypto.createHash('sha256').update(text).digest('hex');
if (actualJsSha !== expectedJsSha) throw new Error(`stage5 JS changed: ${actualJsSha}`);
const ctx = {window:{}};
vm.runInNewContext(text, ctx, {timeout: 1000});
const qs = ctx.window.questionBank;
if (!Array.isArray(qs) || qs.length !== 23) throw new Error('23 questions required');
const pngIds = qs.filter(q => q.image).map(q => q.id);
if (JSON.stringify(pngIds) !== JSON.stringify([1,2,3,4,5,6,7,8,9,10,11,18,19,20,22,23])) {
  throw new Error(`16 PNG positions changed: ${pngIds}`);
}
const expectedPlanIds = [2,3,7,8,10,11,18,22,23];
const planned = fs.readdirSync(planDir).filter(f => /q\d\d-solution\.plan\.json$/.test(f)).sort();
if (JSON.stringify(planned) !== JSON.stringify(expectedPlanIds.map(x=>`q${String(x).padStart(2,'0')}-solution.plan.json`).sort())) {
  throw new Error(`9 plans expected: ${planned}`);
}

function scalar(s) {
  if (typeof s === 'number') return s;
  if (typeof s === 'string') return Number(s);
  if (!s || typeof s !== 'object') throw new Error(`invalid scalar ${s}`);
  if (s.kind === 'integer') return Number(s.value);
  if (s.kind === 'rational') return Number(s.numerator)/Number(s.denominator);
  if (s.kind === 'expression') {
    const a = (s.args||[]).map(scalar);
    if (s.op === 'sqrt') return Math.sqrt(a[0]);
    if (s.op === 'add') return a[0]+a[1];
    if (s.op === 'sub') return a[0]-a[1];
    if (s.op === 'mul') return a[0]*a[1];
    if (s.op === 'div') return a[0]/a[1];
    if (s.op === 'neg') return -a[0];
    if (s.op === 'pow') return a[0]**a[1];
  }
  throw new Error(`unknown scalar ${JSON.stringify(s)}`);
}
const sub = (a,b)=>[a[0]-b[0],a[1]-b[1]];
const dot = (a,b)=>a[0]*b[0]+a[1]*b[1];
const cross = (a,b)=>a[0]*b[1]-a[1]*b[0];
const len = v=>Math.hypot(...v);
const dist = (a,b)=>len(sub(a,b));
const approx=(a,b,tol=1e-6)=>Math.abs(a-b)<=tol;
const angle=(a,b,c)=>Math.acos(Math.max(-1,Math.min(1,dot(sub(a,b),sub(c,b))/(dist(a,b)*dist(c,b)))))*180/Math.PI;
const line=(a,b)=>({kind:'line', p:a, d:sub(b,a)});
const intersect=(l,m)=>{
  const denominator=cross(l.d,m.d);
  if(Math.abs(denominator)<1e-12) throw new Error('parallel lines');
  const t=cross(sub(m.p,l.p),m.d)/denominator;
  return [l.p[0]+l.d[0]*t,l.p[1]+l.d[1]*t];
};
function circumcircle(a,b,c) {
  const midAB=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const midAC=[(a[0]+c[0])/2,(a[1]+c[1])/2];
  const ab=sub(b,a), ac=sub(c,a);
  const pa=line(midAB,[midAB[0]-ab[1],midAB[1]+ab[0]]);
  const pb=line(midAC,[midAC[0]-ac[1],midAC[1]+ac[0]]);
  const center=intersect(pa,pb);
  return {kind:'circle', center, radius:dist(center,a)};
}
function checkPlane(plan,label) {
  const nodes=plan.mathPlan?.nodes;
  if(plan.mathPlan?.realization?.recipeId!=='PLANE_FIGURE_v1' || !Array.isArray(nodes)) throw new Error(`${label}: plane schema`);
  const coords = new Map();
  for(const n of nodes) {
    if(coords.has(n.id)) throw new Error(`${label}: duplicate ${n.id}`);
    const dep=(id)=>{if(!coords.has(id))throw new Error(`${label}: missing ${id} for ${n.id}`);return coords.get(id)};
    let v;
    switch(n.op) {
      case 'SOURCE_POINT':v=n.args.coordinates.map(scalar);break;
      case 'TRANSLATE_POINT':{
        const p=dep(n.inputs[0]);v=[p[0]+scalar(n.args.dx),p[1]+scalar(n.args.dy)];break;
      }
      case 'POLAR_POINT':{
        const o=dep(n.inputs[0]),base=dep(n.inputs[1]);
        const d=sub(base,o),theta=scalar(n.args.angleDeg)*Math.PI/180*(n.args.turn==='CW'?-1:1),radius=scalar(n.args.length);
        const direction=Math.atan2(d[1],d[0])+theta;
        v=[o[0]+radius*Math.cos(direction),o[1]+radius*Math.sin(direction)];break;
      }
      case 'MIDPOINT':{const a=dep(n.inputs[0]),b=dep(n.inputs[1]);v=[(a[0]+b[0])/2,(a[1]+b[1])/2];break;}
      case 'LINE_THROUGH':v=line(dep(n.inputs[0]),dep(n.inputs[1]));break;
      case 'LINE_INTERSECTION':v=intersect(dep(n.inputs[0]),dep(n.inputs[1]));break;
      case 'CIRCLE_CENTER_RADIUS':v={kind:'circle',center:dep(n.inputs[0]),radius:scalar(n.args.radius)};break;
      case 'CIRCLE_THROUGH_3':v=circumcircle(...n.inputs.map(dep));break;
      default:throw new Error(`${label}: unsupported numeric check op ${n.op}`);
    }
    if(Array.isArray(v)&&v.some(x=>!Number.isFinite(x)))throw new Error(`${label}: bad point ${n.id}`);
    coords.set(n.id,v);
  }
  const point=(id)=>{
    const v=coords.get(id);
    if(!Array.isArray(v))throw new Error(`${label}: missing point ${id}`);
    return v;
  };
  const segs=new Map();
  for(const s of plan.displaySegments||[]){point(s.refs[0]);point(s.refs[1]);segs.set(s.id,s.refs)}
  for(const id of plan.displayPoints||[])point(id);
  for(const id of plan.displayCircles||[]){if(coords.get(id)?.kind!=='circle')throw new Error(`${label}: circle ${id}`)}
  for(const a of plan.planeMarks?.angles||[]){
    const v=angle(...a.refs.map(point));
    if(!approx(v,a.value,0.02))throw new Error(`${label}: angle ${a.id} ${v} != ${a.value}`);
  }
  const equalGroups=new Map();
  for(const a of plan.planeMarks?.angles||[]){
    if(!a.equalGroup)continue;
    if(equalGroups.has(a.equalGroup)&&!approx(a.value,equalGroups.get(a.equalGroup),0.02))throw new Error(`${label}: arc group ${a.equalGroup}`);
    equalGroups.set(a.equalGroup,a.value);
  }
  for(const a of plan.rightAngles||[]){const v=angle(...a.refs.map(point));if(!approx(v,90,0.02))throw new Error(`${label}: right ${a.id} ${v}`)}
  for(const a of plan.planeMarks?.facts||[]){
    const cir=coords.get(a.circle);
    if(a.kind==='ON_CIRCLE'){
      for(const id of a.points){const delta=Math.abs(dist(point(id),cir.center)-cir.radius);if(delta>1e-7)throw new Error(`${label}: ${id} not on ${a.circle}: ${delta}`)}
    }
    if(a.kind==='TANGENT_PERPENDICULAR'){
      const contact=point(a.contact),origin=point(a.center);
      const s=segs.get(a.tangent);
      if(!s)throw new Error(`${label}: tangent segment ${a.tangent}`);
      const left=point(s[0]),right=point(s[1]),tangentVector=sub(right,left);
      const collinearErr=Math.abs(cross(sub(contact,left),tangentVector));
      if(collinearErr>1e-7)throw new Error(`${label}: contact not on tangent ${a.tangent}`);
      const err=Math.abs(dot(sub(contact,origin),tangentVector));
      if(err>1e-7)throw new Error(`${label}: tangent not perpendicular ${a.tangent}: ${err}`);
    }
  }
  for(const item of plan.planeMarks?.equalLengths||[]){
    const lengths=item.segments.map(id=>{const s=segs.get(id);if(!s)throw new Error(`${label}: no segment ${id}`);return dist(...s.map(point))});
    for(const l of lengths)if(!approx(l,lengths[0],1e-7))throw new Error(`${label}: unequal ${item.id}`);
  }
  for(const item of plan.planeMarks?.dimensions||[]){
    const d=dist(point(item.from),point(item.to));
    if(item.value && !approx(d,scalar(item.value),1e-7))throw new Error(`${label}: dimension ${item.id}`);
    if(/^\d+(?:\.\d+)?$/.test(item.label)&&!approx(d,Number(item.label),1e-7))throw new Error(`${label}: numeric length ${item.id} ${d} != ${item.label}`);
  }
  return {nodes:coords.size,marks:(plan.planeMarks?.angles||[]).length+(plan.rightAngles||[]).length,points:coords};
}
let passed=0;
for(const id of expectedPlanIds){
  const file=`q${String(id).padStart(2,'0')}-solution.plan.json`;
  const p=JSON.parse(fs.readFileSync(path.join(planDir,file),'utf8'));
  const q=qs[id-1];
  if(q.id!==id)throw new Error(`${file}: item id mismatch`);
  // Official stat-chart-figure-v1 rejects `sourceQuote`; its provenance is in sourceConditions.
  if(p.capability==='stat-chart-figure-v1'){
    if(Object.hasOwn(p,'sourceQuote'))throw new Error(`${file}: unsupported sourceQuote`);
  }else{
    if(typeof p.sourceQuote!=='string'||!q.content.includes(p.sourceQuote))throw new Error(`${file}: quote not from item`);
    if(p.sourceQuote.length<12||p.sourceQuote.length>40)throw new Error(`${file}: quote length ${p.sourceQuote.length}`);
  }
  if(!p.caption||!p.accessibilityDescription||!p.newVisualInformation?.length||!p.sourceConditions?.length)throw new Error(`${file}: provenance/description`);
  if(p.accessibilityDescription.includes('\n'))throw new Error(`${file}: description multiline`);
  const targets=new Set();
  for(let j=0;j<(p.panels?.length||0);j++)targets.add(`p${j+1}`);
  const panelPlans=p.panels?.map(x=>x.plan)||[p];
  if(id===11 && panelPlans.some(pp => (pp.planeMarks?.angles||[]).some(a => a.noLabel !== true))) {
    throw new Error('q11: source gives no numeric arc angle; schematic values must remain hidden');
  }
  for(const pp of panelPlans){
    for(const n of pp.mathPlan?.nodes||[])targets.add(n.id);
    for(const n of pp.displaySegments||[])targets.add(n.id);
    for(const n of pp.planeMarks?.angles||[])targets.add(n.id);
    for(const n of pp.planeMarks?.dimensions||[])targets.add(n.id);
    for(const n of pp.planeMarks?.equalLengths||[])targets.add(n.id);
    for(const n of pp.rightAngles||[])targets.add(n.id);
  }
  for(const sc of p.sourceConditions){
    const mapped=Array.isArray(sc.mappedTo)?sc.mappedTo:[sc.mappedTo];
    for(const m of mapped){
      if(p.capability==='stat-chart-figure-v1' && m.startsWith('chart.'))continue;
      if(!targets.has(m))throw new Error(`${file}: mapping ${m} not found`);
    }
  }
  for(const [index, pp] of panelPlans.entries()){
    if(pp.capability==='construction-spike-v1')checkPlane(pp,`${file}:${index+1}`);
    else if(pp.capability==='stat-chart-figure-v1'){
      const all=pp.chart.series;
      if(id!==18||all.length!==2)throw new Error('unexpected stat chart');
      const bins=[60,70,80,90,100];
      const frequencies=[[1,2,4,2,1],[2,2,2,2,2]];
      for(let j=0;j<2;j++){
        if(JSON.stringify(all[j].frequencies)!==JSON.stringify(frequencies[j]))throw new Error('q18 frequencies mismatch');
        const total=all[j].frequencies.reduce((a,b)=>a+b,0);
        const mean=all[j].frequencies.reduce((a,b,k)=>a+b*bins[k],0)/total;
        const variance=all[j].frequencies.reduce((a,b,k)=>a+b*(bins[k]-mean)**2,0)/total;
        if(!approx(mean,80)||!approx(variance,j===0?120:200))throw new Error(`q18 ${j} variance ${variance}`);
      }
    } else throw new Error(`${file}: capability unsupported in local check`);
  }
  console.log(`STATIC_GEOMETRY_OK ${file} (${panelPlans.length} panel(s))`);passed++;
}
console.log(`STATIC_OK ${passed} plans, 23 preserved questions, 16 PNG refs, stage5 JS sha256=${actualJsSha}`);
console.log('STATIC_ONLY: official lint, SVG rendering, and student UI status are tracked in the stage6 visual audit.');
