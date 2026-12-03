// Standalone experimental model only: exact positive integer conditional recurrence.
// No rendering, archive binding, or visual approval is implied.
const fail=code=>{throw Error(code)};
const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const exact=(o,keys,code)=>{if(!plain(o)||Object.keys(o).some(k=>!keys.includes(k)))fail(code)};
const integer=n=>Number.isSafeInteger(n)&&n>0&&n<=1000000;
export function solveRecurrenceGraph(g){
 exact(g,['divisor','increment','states'],'STATE_PLAN_INVALID');
 if(!integer(g.divisor)||g.divisor<2||!integer(g.increment)||!Array.isArray(g.states)||g.states.length<3||g.states.length>12||g.states.some(n=>!integer(n)))fail('STATE_PLAN_INVALID');
 const states=new Set(g.states);if(states.size!==g.states.length)fail('STATE_DUPLICATE');
 const next=n=>n%g.divisor===0?n/g.divisor:n+g.increment;
 const edges=g.states.map(from=>({from,to:next(from),operation:from%g.divisor===0?'DIVIDE':'ADD'}));
 if(edges.some(e=>!states.has(e.to)))fail('STATE_TRANSITION_OUTSIDE');
 const cycles=new Map();
 for(const initial of g.states){const walk=[],seen=new Map();let current=initial;
  while(!seen.has(current)){seen.set(current,walk.length);walk.push(current);current=next(current)}
  const sequence=walk.slice(seen.get(current));const index=sequence.indexOf(Math.min(...sequence));const canonical=[...sequence.slice(index),...sequence.slice(0,index)];cycles.set(canonical.join(','),canonical);
 }
 if(cycles.size!==1)fail('STATE_MULTIPLE_CYCLES');
 const cycle=[...cycles.values()][0];if(cycle.length!==3)fail('STATE_CYCLE_LENGTH_UNSUPPORTED');
 const cycleSet=new Set(cycle);const depth=n=>{let d=0;while(!cycleSet.has(n)){n=next(n);d++;}return d};
 const levels=g.states.map(value=>({value,depth:depth(value)}));if(levels.some(n=>n.depth>3))fail('STATE_DEPTH_UNSUPPORTED');
 return {divisor:g.divisor,increment:g.increment,states:[...g.states].sort((a,b)=>a-b),edges:edges.sort((a,b)=>a.from-b.from),cycle,levels};
}
