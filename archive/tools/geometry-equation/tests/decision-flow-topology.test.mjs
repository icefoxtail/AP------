import assert from 'node:assert/strict';
import {solveDecisionFlow} from '../production/decision-flow-model.mjs';
const nodes=[['a','DECISION','(가)'],['b','DECISION','(나)'],['c','DECISION','(다)'],['d','RESULT','직사각형·정사각형'],['e','RESULT','평행사변형·마름모'],['f','RESULT','사다리꼴'],['g','RESULT','그 외 사각형']].map(([id,type,label])=>({id,type,label}));
const edges=[['a','b','예'],['a','c','아니오'],['b','d','예'],['b','e','아니오'],['c','f','예'],['c','g','아니오']].map(([from,to,answer])=>({from,to,answer}));
const f={root:'a',nodes,edges};
const m=solveDecisionFlow(f); assert.equal(m.nodes.length,7); assert.equal(m.edges.length,6); assert.deepEqual(m.nodes.map(n=>n.path),['','0','00','01','1','10','11']);
assert.throws(()=>solveDecisionFlow({...f,edges:edges.slice(1)}),/FLOW_BRANCH_INCOMPLETE/);
assert.throws(()=>solveDecisionFlow({...f,edges:[...edges,{from:'a',to:'d',answer:'예'}]}),/FLOW_BRANCH_DUPLICATE/);
assert.throws(()=>solveDecisionFlow({...f,edges:edges.map(e=>e.to==='g'?{...e,to:'d'}:e)}),/FLOW_NOT_TREE/);
assert.throws(()=>solveDecisionFlow({...f,nodes:[...nodes,{id:'z',type:'RESULT',label:'미연결'}]}),/FLOW_PLAN_INVALID/);
assert.throws(()=>solveDecisionFlow({...f,edges:edges.map(e=>e.to==='g'?{...e,to:'unknown'}:e)}),/FLOW_EDGE_INVALID/);
console.log('decision flow model checks passed');

