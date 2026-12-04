import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {renderPrims,solveSolidFigure,solidFigureSpec} from '../production/solid-figure-v1.mjs';

const cube={kind:'PRISM',base:{kind:'RECT',width:4,depth:3},height:4,names:'........'};
const plan=(dim, solid=cube)=>({capability:'solid-figure-v1',solids:[solid],dims:[dim]});
const outside={edge:['#b0','#t0'],side:'LEFT',line:1,outside:true};
const specOf=p=>solidFigureSpec(p,solveSolidFigure(p));
const code=expected=>e=>e.message.startsWith(expected);

test('a supported silhouette edge moves its dimension outward and keeps both physical endpoints',()=>{
  const p=plan(outside), spec=specOf(p);
  const dimension=spec.prims.find(x=>x.role==='dim-line');
  const physical=spec.prims.find(x=>x.role==='edge'&&x.edge==='v0v4');
  assert.ok(dimension.x1<physical.x1 && dimension.x2<physical.x2);
  assert.deepEqual([dimension.y1,dimension.y2],[physical.y1,physical.y2]);
  assert.equal(spec.prims.filter(x=>x.role==='dim-ext').length,2);
  assert.equal(spec.labels.find(x=>x.dim).value,'4');
  assert.doesNotThrow(()=>specOf(plan({...outside,edge:['#t0','#b0']})));
  assert.doesNotThrow(()=>specOf(plan({...outside,edge:['#b2','#t2'],side:'RIGHT'})));
  const legacy=specOf(plan({edge:outside.edge,side:'LEFT',line:1}));
  assert.deepEqual(legacy.prims,spec.prims);
  assert.deepEqual(legacy.labels,spec.labels);
});

test('wrong side, visible interior edge, hidden edge, and a measure without a physical model edge are held',()=>{
  assert.throws(()=>specOf(plan({...outside,side:'RIGHT'})),code('SOLID_EXTERIOR_EDGE_NOT_OUTSIDE'));
  assert.throws(()=>specOf(plan({...outside,edge:['#b1','#t1']})),code('SOLID_EXTERIOR_EDGE_NOT_OUTSIDE'));
  assert.throws(()=>specOf(plan({...outside,edge:['#b3','#t3']})),code('SOLID_EXTERIOR_EDGE_UNRESOLVED'));
  const diagonal=plan({...outside,edge:['#b0','#t2']});
  diagonal.segments=[{from:'#b0',to:'#t2'}];
  assert.throws(()=>specOf(diagonal),code('SOLID_EXTERIOR_EDGE_UNRESOLVED'));
  assert.throws(()=>specOf(plan({...outside,line:undefined})),code('SOLID_EXTERIOR_EDGE_UNRESOLVED'));
  assert.throws(()=>specOf(plan({height:true,side:'LEFT',outside:true},{kind:'CONE',radius:3,height:4})),code('SOLID_EXTERIOR_EDGE_UNRESOLVED'));
  assert.doesNotThrow(()=>specOf(plan({edge:outside.edge,side:'RIGHT',line:1})));
});

test('the cone keeps its dashed axial height, the right-angle foot, and the hidden back rim',()=>{
  const cone=plan({height:true,foot:true},{kind:'CONE',radius:3,height:4});
  const spec=specOf(cone), height=spec.prims.find(x=>x.role==='dim-line');
  assert.equal(height.vis,'hidden');
  assert.equal(height.x1,height.x2);
  assert.equal(spec.prims.filter(x=>x.role==='dim-ext').length,0);
  assert.ok(spec.prims.some(x=>x.role==='foot-ray'&&x.vis==='hidden'));
  assert.ok(spec.prims.some(x=>x.role==='foot-right-angle'));
  assert.ok(spec.prims.some(x=>x.t==='arc'&&x.vis==='hidden'));
});

const observerDir=fileURLToPath(new URL('../production/',import.meta.url));
function audit(p,svg) {
  const runner="import json,sys; from solid_figure_observer import audit; p,svg=json.load(sys.stdin); print(json.dumps(audit(p,svg)))";
  const out=spawnSync(process.env.GEOMETRY_PYTHON||'python3',['-c',runner],{input:JSON.stringify([p,svg]),encoding:'utf8',env:{...process.env,PYTHONPATH:observerDir+(process.env.PYTHONPATH?':'+process.env.PYTHONPATH:'')}});
  assert.equal(out.status,0,out.stderr);
  return JSON.parse(out.stdout);
}

test('independent observer accepts the intact synthetic solid and catches an interior label, a misplaced endpoint, a hidden edge and an absent dimension',()=>{
  const p=plan(outside),spec=specOf(p);
  const g=spec.prims.find(x=>x.role==='dim-line'), model=solveSolidFigure(p);
  const x=g.x1-12, y=(g.y1+g.y2)/2-4;
  const label=(lx,ly)=>`<g id="dim-1-label" data-label-role="dim" data-dim="dim-1" data-value="4" data-numeric="1" data-tex="4" data-segment="v0v4" transform="translate(${lx} ${ly})"><svg width="8" height="8"><text>4</text></svg></g>`;
  const body=renderPrims(spec,model);
  const svg=(prims=body,l=label(x,y))=>`<svg xmlns="http://www.w3.org/2000/svg" width="${spec.size.width}" height="${spec.size.height}" data-solid-figure="solid-figure-v1" data-mode="SOLIDS" data-scale="${spec.frame.scale}" data-yaw="28" data-pitch="20">${prims}${l}</svg>`;
  const good=audit(p,svg());
  assert.equal(good.status,'PASS',JSON.stringify(good.errors));
  const expect=(picture,prefix)=>{const r=audit(p,picture);assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith(prefix)),JSON.stringify(r.errors));};
  expect(svg(body,label(g.x1+28,y)),'SOLID_EXTERIOR_EDGE_LABEL_INSIDE');
  expect(svg(body.replace(/<line id="dim-1-line"[^>]*\/>/,'')),'SOLID_EXTERIOR_EDGE_UNRESOLVED');
  expect(svg(body.replace(/(<line id="dim-1-line"[^>]*? x1=")[^"]+/,(_,prefix)=>prefix+(g.x1+4))),'SOLID_DIM_LINE_MISMATCH');
  expect(svg(body.replace(/(<line [^>]*data-edge="v0v4"[^>]*?)data-vis="solid"/,(_,prefix)=>prefix+'data-vis="hidden" stroke-dasharray="5 4"')),'SOLID_EXTERIOR_EDGE_UNRESOLVED');
});
