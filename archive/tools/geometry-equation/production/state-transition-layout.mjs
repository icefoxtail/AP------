// Coordinates are authored schematic positions, not mathematical lengths.
// Edges are generated from the independently checked recurrence model.
export function layoutRecurrence(model,positions,sides={}){
 const ids=new Set(model.states);if(!positions||Object.keys(positions).length!==ids.size)throw Error('STATE_POSITIONS_INVALID');
 if(!sides||typeof sides!=='object'||Array.isArray(sides)||Object.keys(sides).some(k=>!ids.has(Number(k))||String(Number(k))!==k||![1,-1].includes(sides[k])))throw Error('STATE_SIDES_INVALID');
 const pts=new Map();for(const n of model.states){const p=positions[n];if(!Array.isArray(p)||p.length!==2||p.some((v,i)=>!Number.isFinite(v)||v<40||v>(i?560:960)))throw Error('STATE_POSITION_INVALID');pts.set(n,p)}
 for(const [i,a] of model.states.entries())for(const b of model.states.slice(i+1))if(Math.hypot(pts.get(a)[0]-pts.get(b)[0],pts.get(a)[1]-pts.get(b)[1])<70)throw Error('STATE_NODES_TOO_CLOSE');
 const edges=model.edges.map(e=>{let [x1,y1]=pts.get(e.from),[x2,y2]=pts.get(e.to);let dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy);if(d<70)throw Error('STATE_NODES_TOO_CLOSE');const ux=dx/d,uy=dy/d,r=30;x1+=r*ux;y1+=r*uy;x2-=r*ux;y2-=r*uy;return {...e,x1,y1,x2,y2,ux,uy,labelX:(x1+x2)/2-uy*42*(sides[e.from]??1),labelY:(y1+y2)/2+ux*42*(sides[e.from]??1)}});
 return {nodes:model.states.map(value=>({value,x:pts.get(value)[0],y:pts.get(value)[1]})),edges};
}
