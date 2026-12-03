// Pure geometry for a depth-2 binary flowchart; no rendering or audit is implied.
export function buildDecisionFlowLayout(model) {
  const width=960, height=490;
  const nodes=model.nodes.map(n=>{
    const slot=n.path ? parseInt(n.path,2) : 0;
    return {...n,x:width*(slot+0.5)/(2**n.depth),y:70+170*n.depth,
      width:n.type==='DECISION'?120:210,height:n.type==='DECISION'?70:68};
  });
  const byId=new Map(nodes.map(n=>[n.id,n]));
  const edges=model.edges.map(e=>{
    const from=byId.get(e.from),to=byId.get(e.to), x1=from.x,y1=from.y+from.height/2,x2=to.x,y2=to.y-to.height/2;
    const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
    return {...e,x1,y1,x2,y2,head:[x2-14*ux+7*uy,y2-14*uy-7*ux,x2-14*ux-7*uy,y2-14*uy+7*ux],labelX:(x1+x2)/2+(e.answer==='예'?-1:1)*uy*30,labelY:(y1+y2)/2+(e.answer==='예'?1:-1)*ux*30};
  });
  return {width,height,nodes,edges};
}
