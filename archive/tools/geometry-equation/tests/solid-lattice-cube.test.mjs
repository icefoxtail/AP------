import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {pythonWorker} from '../production/worker.mjs';
import {solveSolidFigure,solidFigureSpec,renderPrims,figureFrame} from '../production/solid-figure-v1.mjs';
const observer=fileURLToPath(new URL('../production/solid_figure_observer_worker.py',import.meta.url));
const figure=(n,t,part)=>{const side=part==='WHOLE'?n:n-2*t;return {capability:'solid-figure-v1',solids:[{kind:'PRISM',base:{kind:'RECT',width:side,depth:side},height:side,names:'........',lattice:{order:n,thickness:t,part}}],solidCaption:{text:'정육면체'}};};
function svgFor(plan){const m=solveSolidFigure(plan),s=solidFigureSpec(plan,m),{width,height}=s.size;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet" role="img" data-solid-figure="solid-figure-v1" data-mode="SOLIDS" data-scale="${s.frame.scale}" data-origin="${s.frame.origin.join(' ')}" data-yaw="28" data-pitch="20" data-publication-profile="fragment-publication-spike-v1" data-safe-margin="16" style="max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round"><rect width="${width}" height="${height}" fill="#fff"/>${renderPrims(s,m)}</svg>`;}
const audit=async(p,svg)=>{const x=await pythonWorker({solidFigure:p,svg},{script:observer,timeoutMs:30000});assert.equal(x.status,'OK',JSON.stringify(x));return x.result;};
test('lattice cube computes exact shell and core; only valid whole or core geometries are accepted',()=>{
 for(const [n,t] of [[3,1],[7,2],[12,1],[12,5]])for(const part of ['WHOLE','CORE']){
  const p=figure(n,t,part),m=solveSolidFigure(p),q=m.solids[0].lattice;
  let count=0;for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)if([x,y,z].every(c=>c>=t&&c<n-t))count++;
  assert.equal(q.core,count);assert.equal(q.shell,n**3-count);assert.equal(q.total,n**3);
  assert.equal(solidFigureSpec(p,m).prims.filter(q=>q.role==='lattice-grid').length,6*(q.side-1));
 }
 const whole=figure(12,1,'WHOLE'),core=figure(12,1,'CORE'); whole.panelWidth=core.panelWidth=384;
 assert.ok(Math.abs(figureFrame(solveSolidFigure(whole)).scale-figureFrame(solveSolidFigure(core)).scale)<0.00001);
 for(const [n,t,part] of [[2,1,'WHOLE'],[13,1,'WHOLE'],[12,0,'CORE'],[12,6,'CORE'],[12,1,'SHELL'],[12.5,1,'WHOLE']])assert.throws(()=>solveSolidFigure(figure(n,t,part)),/SOLID_LATTICE/);
 for(const mutate of [p=>p.solids[0].base.width++,p=>p.solids[0].names='ABCDEFGH',p=>p.solids[0].cuts=[],p=>p.solids[0].points=[],p=>p.dims=[],p=>p.view={yawDeg:28}]){const p=figure(12,1,'WHOLE');mutate(p);assert.throws(()=>solveSolidFigure(p),/SOLID_LATTICE/);}
});
test('independent observer detects missing, displaced and covered grid lines',async()=>{
 for(const part of ['WHOLE','CORE']){
  const p=figure(12,1,part),svg=svgFor(p);assert.equal((await audit(p,svg)).status,'PASS');
  const line=/<g data-layer="40"><line id="s1-grid-[^>]+\/><\/g>/;
  const removed=svg.replace(line,'');assert.notEqual(removed,svg);assert.equal((await audit(p,removed)).status,'FAIL');
  const moved=svg.replace(/(<line id="s1-grid-[^>]* x1=")([\d.]+)/,(_,a,n)=>a+(Number(n)+3));assert.notEqual(moved,svg);assert.equal((await audit(p,moved)).status,'FAIL');
  const cover=svg.replace('</svg>','<rect width="1000" height="1000" fill="#fff"/></svg>');assert.equal((await audit(p,cover)).status,'FAIL');
  const hidden=svg.replace('<g data-layer="40"><line id="s1-grid-', '<g opacity="0" data-layer="40"><line id="s1-grid-');assert.notEqual(hidden,svg);assert.equal((await audit(p,hidden)).status,'FAIL');
  const whiteEdge=svg.replace(/(<line id="s1-edge-[^>]* stroke=")#111/,'$1#fff');assert.notEqual(whiteEdge,svg);assert.equal((await audit(p,whiteEdge)).status,'FAIL');
  const shiftedView=svg.replace('viewBox="0 0 ', 'viewBox="50 0 ');assert.notEqual(shiftedView,svg);assert.equal((await audit(p,shiftedView)).status,'FAIL');
  const offscreen=svg.replace(/( x[12]=")([\d.]+)(")/g,(_,a,n,b)=>a+(Number(n)+1000)+b);assert.notEqual(offscreen,svg);const offAudit=await audit(p,offscreen);assert.equal(offAudit.status,'FAIL');assert.ok(offAudit.errors.includes('SOLID_LATTICE_OUTSIDE_VIEWBOX'));
 }
});
