import test from 'node:test';
import assert from 'node:assert/strict';
import {pythonWorker} from '../production/worker.mjs';
import {specFor} from '../production/phase2.mjs';
import {int,node} from './construction-v1-fixture.mjs';

const source=(id,x,y)=>node(id,'SOURCE_POINT',[],'POINT',{coordinates:[int(x),int(y)]});
const graph={schemaVersion:'construction-spike-v1',realization:{recipeId:'PLANE_FIGURE_v1',unit:'source-length',reflectionEquivalent:false},nodes:[source('O',0,0),source('A',2,0),source('B',0,2),{...node('k','CIRCLE_CENTER_RADIUS',['O'],'CIRCLE',{radius:int(2)}),factRole:'DERIVED_INTERMEDIATE'}]};
const plan=()=>({capability:'construction-spike-v1',caption:'원호',mathPlan:structuredClone(graph),displayPoints:['O','A','B'],displayLines:[],displayCircles:[],displaySegments:[],planeMarks:{arcs:[{id:'a',circle:'k',center:'O',from:'A',to:'B',side:'CCW'}]}});
const build=async p=>{const result=await pythonWorker({action:'construction',graph:p.mathPlan},{timeoutMs:90000});assert.equal(result.status,'OK',JSON.stringify(result.result));return specFor(p,result.result,'open-arc-test');};
test('arc endpoint openness is opt-in and shared endpoints fail closed',async()=>{
  const base=plan();const old=await build(base);assert.equal(old.objects.find(x=>x.id==='A').markerState,undefined);
  const opened=plan();opened.planeMarks.arcs[0].openEnds=['from','to'];const spec=await build(opened);
  assert.equal(spec.objects.find(x=>x.id==='A').markerState,'OPEN');assert.equal(spec.objects.find(x=>x.id==='B').markerState,'OPEN');assert.equal(spec.objects.find(x=>x.id==='O').markerState,undefined);
  const invalid=plan();invalid.planeMarks.arcs[0].openEnds=['from','from'];await assert.rejects(build(invalid),/ARC_OPEN_ENDS_INVALID/);
  const shared=plan();shared.planeMarks.arcs[0].openEnds=['from'];shared.displaySegments=[{id:'sAO',refs:['A','O']}];await assert.rejects(build(shared),/ARC_OPEN_END_SHARED:A/);
  const undrawn=plan();undrawn.planeMarks.arcs[0].openEnds=['from'];undrawn.hiddenPointNames=['A'];undrawn.unmarkedPointNames=['A'];await assert.rejects(build(undrawn),/ARC_OPEN_END_POINT_UNDRAWN:A/);
  const coincident=plan();coincident.planeMarks.arcs[0].openEnds=['from'];coincident.mathPlan.nodes.push(source('C',2,0));coincident.displayPoints.push('C');coincident.hiddenPointNames=['C'];await assert.rejects(build(coincident),/ARC_OPEN_END_SHARED:A/);
  const arcs=plan();arcs.planeMarks.arcs[0].openEnds=['from'];arcs.planeMarks.arcs.push({id:'a2',circle:'k',center:'O',from:'A',to:'B',side:'CW'});await assert.rejects(build(arcs),/ARC_OPEN_END_SHARED:A/);
});

test('independent observer rejects filled, misplaced and duplicate endpoint markers',async()=>{
  const {spawnSync}=await import('node:child_process');
  const {fileURLToPath}=await import('node:url');
  const script=String.raw`
import importlib.util,sys,os,xml.etree.ElementTree as E
sys.path.insert(0,os.path.dirname(sys.argv[1]))
spec=importlib.util.spec_from_file_location('obs',sys.argv[1]); m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
def check(content):
 root=E.fromstring('<svg>'+content+'</svg>'); els={x.get('id'):x for x in root.iter() if x.get('id')}; errors=[]
 m.audit_arc_open_ends({'from':'A','openEnds':['from']},root,els,lambda _: (2,3),lambda p:p,errors);return errors
h='<circle id="A" data-role="point" data-state="OPEN" cx="2" cy="3" r="3.2" fill="#fff" stroke="#111" stroke-width="1.8"/>'
assert not check(h)
assert 'ARC_OPEN_END_MARKER_MISMATCH:A' in check(h.replace('#fff','#111'))
assert 'ARC_OPEN_END_MARKER_MISMATCH:A' in check(h.replace('r="3.2"','r="0.000001"'))
assert 'ARC_OPEN_END_MARKER_MISMATCH:A' in check(h.replace('r="3.2"','r="3.2" opacity="0"'))
assert 'ARC_OPEN_END_MARKER_MISMATCH:A' in check('<g style="opacity:0">'+h+'</g>')
assert 'ARC_OPEN_END_MARKER_MISMATCH:A' in check(h.replace('stroke="#111"','stroke="#111" stroke-opacity="0"'))
assert 'ARC_OPEN_END_MARKER_MISMATCH:A' in check(h.replace('cx="2"','cx="5"'))
assert 'ARC_OPEN_END_SHARED_MARKER:A' in check(h+'<circle id="B" data-role="point" cx="2" cy="3" r="3"/>')
`;
  const result=spawnSync('python',['-c',script,fileURLToPath(new URL('../production/plane-marks-observer-worker.py',import.meta.url))],{encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
});
