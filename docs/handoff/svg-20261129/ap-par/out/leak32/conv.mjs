import fs from 'node:fs';
const idx=process.argv.slice(2).map(Number);
for(const i of idx){
 const p=JSON.parse(fs.readFileSync(`plan-${i}.orig.json`,'utf8'));const g=p.graphPlan;
 const n={family:'piecewise-polynomial',pieces:[{coefficients:g.coefficients}],breakpoints:[],sourceDomain:{kind:'ALL_REALS'}};
 for(const k of ['requiredPoints','exactCoordinates','axisTickValues','viewport','overlays','axisTitles','coordinateBand'])if(g[k]!==undefined)n[k]=g[k];
 n.functionName='f';
 if(n.requiredPoints){n.requiredPoints=n.requiredPoints.map(r=>({...r,x:String(r.x),y:String(r.y)}));}
 const q={capability:'piecewise-polynomial-spike-v1',graphPlan:n};for(const k of ['caption','accessibilityDescription','newVisualInformation'])if(p[k]!==undefined)q[k]=p[k];
 fs.writeFileSync(`plan-${i}.json`,JSON.stringify(q,null,1));
}
