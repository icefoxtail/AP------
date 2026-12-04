import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolveDimensionSides,resolveDimensionOffsets} from '../production/plane-marks.mjs';
import {prepareDimensionBoundary,exteriorDimensionSide} from '../production/dimension-boundary.mjs';
import {pythonWorker} from '../production/worker.mjs';
import {specFor} from '../production/phase2.mjs';

const square = {A:[0,0], B:[10,0], C:[10,6], D:[0,6], H:[4,0], P:[2,0], M:[5,3]};
const corners = ['A','B','C','D'];
const pointsOf = obj => Object.fromEntries(Object.entries(obj).map(([id,approximation]) => [id,{approximation}]));
const segmentsOf = pairs => pairs.map(refs => ({id:refs.join(''),refs}));
const walls = segmentsOf([['A','H'],['H','B'],['B','C'],['C','D'],['D','A']]);
function mark(from,to,changes={}) {
  return {id:'d'+from+to,from,to,label:'x',style:'CURVE',boundaryLoop:corners,...changes};
}
function plan(dimensions,segments=walls) {
  return {displaySegments:segments,planeMarks:{dimensions}};
}
function resolved(dims,coords=square,segments=walls) {
  return resolveDimensionSides(plan(dims,segments),pointsOf(coords)).planeMarks.dimensions.map(d => d.side);
}

test('the exterior of a whole side, an unnamed part and a subspan is invariant under reversal',()=>{
  for (const loop of [corners,[...corners].reverse(),['C','D','A','H','B']]) {
    const dims = [['A','B'],['B','A'],['B','P'],['H','P']].map(([a,b])=>mark(a,b,{boundaryLoop:loop,offset:'AUTO'}));
    assert.deepEqual(resolved(dims),['BELOW','BELOW','BELOW','BELOW']);
  }
  const pair=plan([mark('A','B',{offset:'AUTO'}),mark('A','H',{offset:'AUTO'})]);
  assert.deepEqual(resolveDimensionOffsets(pair,pointsOf(square)),{dAH:1,dAB:2});
});
test('diagonal outer side, rotation, reflection and change of scale',()=>{
  const coordinates={A:[0,0],B:[4,0],C:[0,3]};
  const segments=segmentsOf([['A','B'],['B','C'],['C','A']]);
  const dim=(a,b)=>mark(a,b,{boundaryLoop:['A','B','C']});
  const check=(transform,expected)=>{
    const transformed=Object.fromEntries(Object.entries(coordinates).map(([id,[x,y]])=>[id,transform(x,y)]));
    assert.deepEqual(resolved([dim('A','B'),dim('B','C'),dim('C','A')],transformed,segments),expected);
  };
  check((x,y)=>[9+3*x,-18+3*y],['BELOW','ABOVE','LEFT']);
  check((x,y)=>[-x,y],['BELOW','ABOVE','RIGHT']);
  check((x,y)=>[-y,x],['RIGHT','LEFT','BELOW']);
});
test('concave notch chooses its local exterior even when the centroid is misleading',()=>{
  const coords={A:[0,0],B:[8,0],C:[8,6],D:[7,6],E:[7,1],F:[3,1],G:[3,6],H:[0,6]};
  const loop=Object.keys(coords),segments=segmentsOf(loop.map((a,i)=>[a,loop[(i+1)%loop.length]]));
  const rows=[mark('D','E',{boundaryLoop:loop}),mark('E','F',{boundaryLoop:loop}),mark('F','G',{boundaryLoop:loop})];
  assert.deepEqual(resolved(rows,coords,segments),['LEFT','ABOVE','RIGHT']);
});
test('diagonals, inside heights, exterior extensions and inconsistent manual sides cannot claim an exterior boundary',()=>{
  for(const [a,b] of [['A','C'],['H','M'],['H','X']]) {
    assert.throws(()=>resolved([mark(a,b)],{...square,X:[12,0]}),/DIMENSION_BOUNDARY_NOT_ON_EDGE/);
  }
  for(const style of ['BRACE','BAR','ARROW','CURVE']) assert.deepEqual(resolved([mark('A','B',{style,side:'BELOW'})]),['BELOW']);
  assert.throws(()=>resolved([mark('A','B',{side:'ABOVE'})]),/DIMENSION_BOUNDARY_SIDE_CONFLICT/);
  assert.throws(()=>resolved([mark('A','B',{style:'INLINE'})]),/DIMENSION_BOUNDARY_STYLE_INVALID/);
  const p=plan([{id:'base',from:'A',to:'C',label:'x',style:'INLINE',side:'ABOVE'}]);
  assert.equal(resolveDimensionSides(p,pointsOf(square)),p);
});
test('rejects invalid walks, duplicate positions, missing, partially drawn and dashed sides',()=>{
  const coords={...square,Z:[0,0],X:[6,0]};
  for(const loop of [[],['A','B','A'],['A','H','B'],['A','B','Z','D'],['A','C','B','D'],['A','B','H','C','D'],['A','B','NO']]) {
    assert.throws(()=>resolved([mark('A','B',{boundaryLoop:loop})],coords),/DIMENSION_BOUNDARY_LOOP_INVALID/);
  }
  for(const segs of [walls.slice(1),[...walls.slice(0,2),...walls.slice(3)],
    [...walls.slice(0,1),...segmentsOf([['X','B']]),...walls.slice(2)],
    walls.map(s=>s.id==='AH'?{...s,dashed:true}:s)]) {
    assert.throws(()=>resolved([mark('A','B')],coords,segs),/DIMENSION_BOUNDARY_EDGE_NOT_DRAWN/);
  }
  const boundary=prepareDimensionBoundary(corners,pointsOf(square),walls,'test');
  assert.equal(exteriorDimensionSide(boundary,square.A,square.M,undefined,'test'),null);
});
test('normal plan compiler binds the outer side in the emitted dimension spec',async()=>{
  const p=JSON.parse(fs.readFileSync(new URL('./fixtures/length-curve/triangle-sides.plan.json',import.meta.url)));
  for(const row of p.planeMarks.dimensions)row.boundaryLoop=['A','B','C'];
  const response=await pythonWorker({action:'construction',graph:p.mathPlan});
  assert.equal(response.status,'OK',JSON.stringify(response.result));
  const spec=specFor(p,response.result,'outer-test');
  const dims=spec.objects.filter(o=>o.kind==='DIMENSION_LINE');
  assert.deepEqual(dims.map(o=>[o.id,o.side]),[['dAB','BELOW'],['dBC','ABOVE'],['dCA','LEFT']]);
});
test('independent polygon observer finds an inward stroke, occluded far concave arm and inside label; tangency and blank gap remain clear',()=>{
  const production=fileURLToPath(new URL('../production/',import.meta.url));
  const script=[
    'import json',
    'from dimension_exterior_observer import exterior_violations as check',
    'p=[(0,0),(100,0),(100,80),(75,80),(75,10),(25,10),(25,80),(0,80)]',
    'print(json.dumps([',
    'check(p,[[(26,50),(74,50)]],(35,45,10,5)),',
    'check(p,[[(-2,50),(74,50)]],None),',
    'check(p,[[(-2,50),(-1,50)],[(26,50),(74,50)]],None),',
    'check(p,[],(10,40,8,6)),',
    'check(p,[[(25,20),(25,50)]],(24.8,30,10,6))]))'
  ].join('\n');
  const r=spawnSync('python3',['-c',script],{cwd:production,encoding:'utf8'});
  assert.equal(r.status,0,r.stderr);
  assert.deepEqual(JSON.parse(r.stdout),[[],['DIMENSION_BOUNDARY_STROKE_INSIDE'],[],['DIMENSION_BOUNDARY_LABEL_INSIDE'],[]]);
});
