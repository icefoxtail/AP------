// Draft SVG serializer for independent verification; caller supplies locked-font typesetter.
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function candidateSvg(model,layout,type,identity,fontPx,description){
 const fmt=n=>Number(n.toFixed(5));let body='<rect width="1000" height="600" fill="#fff"/>';
 for(const e of layout.edges){const {ux,uy}=e;body+=`<line id="edge-${e.from}" x1="${fmt(e.x1)}" y1="${fmt(e.y1)}" x2="${fmt(e.x2)}" y2="${fmt(e.y2)}" stroke="#222" stroke-width="2.5"/><polygon id="arrow-${e.from}" points="${fmt(e.x2)},${fmt(e.y2)} ${fmt(e.x2-12*ux+6*uy)},${fmt(e.y2-12*uy-6*ux)} ${fmt(e.x2-12*ux-6*uy)},${fmt(e.y2-12*uy+6*ux)}" fill="#222"/>`;}
 for(const n of layout.nodes)body+=`<circle id="node-${n.value}" cx="${n.x}" cy="${n.y}" r="30" fill="#fff" stroke="#222" stroke-width="2.5"/>`;
 const labels=[...layout.nodes.map(n=>({id:`state-${n.value}`,text:String(n.value),x:n.x,y:n.y})),...layout.edges.map(e=>({id:`op-${e.from}`,text:e.operation==='DIVIDE'?`÷${model.divisor}`:`+${model.increment}`,x:e.labelX,y:e.labelY}))];
 for(const l of labels){const f=type({id:l.id,owner:l.id,factRole:'DERIVED_INTERMEDIATE',fontPx,panelId:'recurrence',kind:'TEXT',text:l.text},identity);const w=f.intrinsic.width,h=f.intrinsic.height,x=l.x-w/2,y=l.y-h/2;body+=`<g id="${l.id}" data-label-kind="COORDINATE_LABEL" data-label-role="state-label" data-priority="0" data-owner="${l.id}" data-text="${esc(l.text)}" data-font-px="${fontPx}" data-box="${x},${y},${w},${h}" transform="translate(${x} ${y})">${f.svg}</g>`;}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600" width="1000" height="600" role="img" aria-labelledby="title desc"><title id="title">수열의 상태 전이</title><desc id="desc">${esc(description)}</desc>${body}</svg>`;
}
