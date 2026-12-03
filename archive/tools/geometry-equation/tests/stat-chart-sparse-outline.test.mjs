import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {solveStatChart,statChartSpec,checkStatChartPlan,composeStatChartFigure} from '../production/stat-chart-v1.mjs';
import {typesetter} from '../production/typography.mjs';
import {assetIdentity} from '../production/contracts.mjs';
import {pythonWorker} from '../production/worker.mjs';

const observer=fileURLToPath(new URL('../production/stat-chart-observer-worker.py',import.meta.url));
// These synthetic ratios exercise only topology and relative heights, not claimed frequencies from any source.
const chart={kind:'SPARSE_OUTLINE_BARS',panels:[[5,8,4],[8,4,8],[8,8,8],[4,8,5],[1,8,1]].map(heights=>({heights}))};
const plan={capability:'stat-chart-figure-v1',chart,caption:'다섯 분포',sourceConditions:[{id:'c',condition:'상대 높이',mappedTo:'chart'}],newVisualInformation:['막대 비교']};
const identity=assetIdentity('synthetic-sparse-bars|1','SOLUTION_VISUAL','decisive-relation');
const reject=code=>e=>e.message===code;

test('five sparse outline panels derive exact geometry and reject malformed heights',()=>{
  const model=solveStatChart(chart),spec=statChartSpec(plan,model,{fontPx:30});
  assert.deepEqual(spec.size,{width:720,height:500});
  assert.equal(spec.prims.filter(p=>p.role==='sparse-bar').length,15);
  assert.deepEqual(spec.prims.filter(p=>p.role==='sparse-bar').slice(0,3).map(p=>p.height),[68.75,110,55]);
  assert.equal(spec.labels.filter(p=>p.role==='sparse-option').length,5);
  assert.deepEqual(spec.labels.map(p=>p.plain).sort(),['0','0','0','0','0','1','2','3','4','5']);
  // Independent exact comparison of the synthetic ratios: values are positions -1, 0, +1.
  const variances=chart.panels.map(({heights:[a,b,c]})=>{const n=BigInt(a+b+c),d=BigInt(c-a);return {num:BigInt(a+c)*n-d*d,den:n*n};});
  assert.ok(variances.every((v,i)=>i===1||variances[1].num*v.den>v.num*variances[1].den));
  assert.deepEqual(checkStatChartPlan({...plan,sourceQuote:'발문에서 인용한 원문 문구입니다'}),model);
  assert.deepEqual(statChartSpec({...plan,sourceQuote:'발문에서 인용한 원문 문구입니다'},model,{fontPx:30}),spec);
  assert.throws(()=>checkStatChartPlan({...plan,sourceQuote:' '}),reject('STAT_SOURCE_QUOTE_INVALID'));
  assert.throws(()=>solveStatChart({...chart,panels:chart.panels.slice(0,4)}),reject('STAT_SPARSE_PANEL_COUNT'));
  assert.throws(()=>solveStatChart({...chart,panels:[{heights:[1,2,0]},...chart.panels.slice(1)]}),reject('STAT_SPARSE_HEIGHT_INVALID'));
  assert.throws(()=>solveStatChart({...chart,panels:[{heights:[1,2,100]},...chart.panels.slice(1)]}),reject('STAT_SPARSE_HEIGHT_TOO_SMALL'));
  assert.throws(()=>solveStatChart({...chart,style:'filled'}),reject('STAT_CHART_PLAN_INVALID'));
});

// Construct a self-contained SVG from the public spec, then independently re-derive every bar from the plan.
function staticSvg(){
  const spec=statChartSpec(plan,solveStatChart(chart),{fontPx:30}),t=typesetter();
  const styles={axis:'stroke="#111" stroke-width="1.2" fill="none"',arrow:'fill="#111" stroke="none"',markRing:'fill="none" stroke="#111" stroke-width="1.8"',sparseBar:'fill="none" stroke="#111" stroke-width="2"'};
  let body='<rect width="720" height="500" fill="#fff"/>';
  for(const p of [...spec.prims].sort((a,b)=>a.layer-b.layer)){
    const data=Object.entries(p.data??{}).map(([k,v])=>` data-${k}="${v}"`).join(''), head=`id="${p.id}" data-role="${p.role}"${data}`,style=styles[p.cls];
    body+='<g data-layer="'+p.layer+'">';
    if(p.t==='rect')body+=`<rect ${head} x="${p.x}" y="${p.y}" width="${p.width}" height="${p.height}" ${style}/>`;
    else if(p.t==='line')body+=`<line ${head} x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" ${style}/>`;
    else if(p.t==='circle')body+=`<circle ${head} cx="${p.cx}" cy="${p.cy}" r="${p.r}" ${style}/>`;
    else if(p.t==='polygon')body+=`<polygon ${head} points="${p.points.map(([x,y])=>`${x},${y}`).join(' ')}" ${style}/>`;
    else throw Error('unexpected primitive');
    body+='</g>';
  }
  for(const l of spec.labels){
    const f=t({id:l.id,owner:l.owner,factRole:'DERIVED_INTERMEDIATE',fontPx:30,panelId:'stat-chart',kind:'MATH',tex:l.tex},identity),{width,height}=f.intrinsic;
    const x=l.anchor.ax==='end'?l.anchor.x-width:l.anchor.ax==='center'?l.anchor.x-width/2:l.anchor.x;
    const y=l.anchor.ay==='middle'?l.anchor.y-height/2:l.anchor.y;
    body+=`<g data-layer="90"><g id="${l.id}" data-font-px="30" data-label-role="${l.role}" data-owner="${l.owner}" data-tex="${l.tex}" data-box="${x},${y},${width},${height}" transform="translate(${x} ${y})">${f.svg}</g></g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="500" viewBox="0 0 720 500" role="img" aria-labelledby="visual-title visual-desc" data-stat-chart="stat-chart-figure-v1" data-kind="SPARSE_OUTLINE_BARS"><title id="visual-title">막대 분포 비교</title><desc id="visual-desc">다섯 분포의 상대적 막대 높이를 빈 막대로 비교하는 그림이다.</desc>${body}</svg>`;
}

test('independent sparse-bar observer rejects fill, relative height, missing and added graphics',async()=>{
  const svg=staticSvg(),audit=async text=>(await pythonWorker({chart,svg:text},{script:observer})).result;
  const ok=await audit(svg);assert.equal(ok.status,'PASS',JSON.stringify(ok.errors));
  const filled=svg.replace('fill="none" stroke="#111" stroke-width="2"','fill="#ececec" stroke="#111" stroke-width="2"');
  assert.ok((await audit(filled)).errors.some(x=>x.startsWith('SC_SPARSE_BAR_STYLE:')));
  const changed=svg.replace('height="68.75"','height="65"');
  assert.ok((await audit(changed)).errors.some(x=>x.startsWith('SC_SPARSE_BAR_GEOMETRY:')));
  const removed=svg.replace(/<rect id="sparse-bar-0-0"[^>]*\/>/,'');
  assert.ok((await audit(removed)).errors.some(x=>x.startsWith('SC_SPARSE_')));
  const extra=svg.replace(/<\/svg>$/, '<path d="M0 0L2 2" stroke="#111"/></svg>');
  assert.ok((await audit(extra)).errors.includes('SC_SPARSE_UNDECLARED_PRIMITIVE'));
  const transformed=svg.replace('id="sparse-bar-0-0"','transform="translate(15 0)" id="sparse-bar-0-0"');
  assert.ok((await audit(transformed)).errors.includes('SC_SPARSE_UNDECLARED_STYLE'));
  const hiddenRoot=svg.replace('<svg xmlns=', '<svg opacity="0" xmlns=');
  assert.ok((await audit(hiddenRoot)).errors.includes('SC_SPARSE_ROOT_STYLE'));
  const shiftedView=svg.replace('viewBox="0 0 720 500"','viewBox="1000 1000 720 500"');
  assert.ok((await audit(shiftedView)).errors.includes('SC_SPARSE_ROOT_VIEWBOX'));
  const hiddenLabel=svg.replace('id="sparse-option-0"','visibility="hidden" id="sparse-option-0"');
  assert.ok((await audit(hiddenLabel)).errors.includes('SC_SPARSE_LABEL_PAINT'));
  const hiddenBar=svg.replace('id="sparse-bar-0-0"','visibility="hidden" id="sparse-bar-0-0"');
  assert.ok((await audit(hiddenBar)).errors.includes('SC_SPARSE_UNDECLARED_STYLE'));
  const d1=svg.match(/<path data-c="31" d="([^"]+)"/)[1],d2=svg.match(/<path data-c="32" d="([^"]+)"/)[1];
  for(const wrong of [svg.replace(d1,'M0 0'),svg.replace(d1,d2)]){
    const result=await audit(wrong);assert.ok(result.errors.some(e=>e.startsWith('SC_SPARSE_DIGIT_OUTLINE:')),JSON.stringify(result.errors));
  }
  const hiddenInk=svg.replace('<path data-c="31"','<path opacity="0" data-c="31"');
  assert.ok((await audit(hiddenInk)).errors.includes('SC_SPARSE_LABEL_PAINT'));
  const bg='<rect width="720" height="500" fill="#fff"/>';
  const movedBg=svg.replace(bg,'').replace(/<\/svg>$/,bg+'</svg>');
  assert.ok((await audit(movedBg)).errors.includes('SC_SPARSE_GROUP_STRUCTURE'));


});

test('five sparse panels compose and pass the real observer and layout',{timeout:300000},async()=>{
  const result=await composeStatChartFigure({plan,model:solveStatChart(chart),identity,typographyPolicy:{baseFontPx:30,displayScale:0.4,fontFloorCssPx:11}});
  assert.equal(result.status,'COMPOSED',JSON.stringify(result.detail));
  assert.equal(result.staticAudit.status,'PASS');assert.equal(result.renderedLayout.status,'PASS');
});
