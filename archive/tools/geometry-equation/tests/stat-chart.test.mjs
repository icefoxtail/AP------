// Chrome-using (composes the figures): run with --test-concurrency=1.
import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {renderPlan} from '../production/render-plan.mjs';
import {pythonWorker} from '../production/worker.mjs';
import {assetIdentity} from '../production/contracts.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {solveStatChart,statChartSize,statChartSpec,composeStatChartFigure,checkStatChartPlan,FIGURE_CAPABILITY} from '../production/stat-chart-v1.mjs';
import {assertAccessibleNames} from './accessible-names.mjs';

const observer=fileURLToPath(new URL('../production/stat-chart-observer-worker.py',import.meta.url));
const code=expected=>error=>error.message===expected;
const refuse=(chart,expected)=>assert.throws(()=>solveStatChart(chart),code(expected),expected);
const plan=chart=>({capability:FIGURE_CAPABILITY,chart,caption:'c',sourceConditions:[{id:'c1',condition:'c',mappedTo:'chart'}],newVisualInformation:['n']});
// 25 풍덕중 2학기 기말 중1 17: classes 20..50 by 5, frequencies 2,5,6,12,10,5, histogram with its polygon
const hist={kind:'HISTOGRAM',polygon:true,boundaries:['20','25','30','35','40','45','50'],series:[{frequencies:[2,5,6,12,10,5],total:40}],xTitle:'기록(회)',yTitle:'도수(명)',grid:true};
// 25 풍덕중 2학기 기말 중1 19: two relative-frequency polygons
const two={kind:'FREQUENCY_POLYGON',yKind:'RELATIVE',boundaries:['130','140','150','160','170','180'],series:[{name:'A',relativeFrequencies:['0.15','0.2','0.3','0.25','0.1']},{name:'B',relativeFrequencies:['0.05','0.2','0.25','0.35','0.15']}],xTitle:'키(cm)',yTitle:'상대도수'};
// The 0.02 guides in 24 연향중 2학기 기말 중1 Q18 are part of the data-reading scale.
const readingChart={kind:'FREQUENCY_POLYGON',grid:true,boundaries:['1','3','5','7','9','11','13','15'],
  series:[{name:'남학생',relativeFrequencies:['0.06','0.24','0.30','0.20','0.10','0.06','0.04']},
    {name:'여학생',relativeFrequencies:['0.02','0.08','0.20','0.24','0.18','0.16','0.12']}],xTitle:'시간'};
const readingGrid={minorStep:'0.02',majorStep:'0.1'};
const stem={kind:'STEM_LEAF',title:'이모티콘 사용 건수',unitText:'건',values:[10,11,12,13,21,24,26,26,28,29,31,33,38,38,38,40,43,45,53,57],marks:[{median:true}]};
const stemTwo={kind:'STEM_LEAF',groups:[{name:'A반',values:[52,67,71,74,75,88,91]},{name:'B반',values:[61,63,72,72,85,89,90,93]}],unitText:'점',marks:[{group:0,ranks:[4]},{group:1,median:true}]};
const box={kind:'BOX_PLOT',xTitle:'점수(점)',series:[{name:'A반',values:[52,58,60,63,67,70,74,75,81,88,91]},{name:'B반',summary:{min:'45',q1:'60',median:'72',q3:'85',max:'96'}}]};
const scatter={kind:'SCATTER',xTitle:'국어(점)',yTitle:'영어(점)',xRange:['30','100'],yRange:['30','100'],xStep:'10',yStep:'10',labelEvery:2,diagonal:true,
  points:[{x:60,y:100,name:'A'},{x:50,y:80,name:'B'},{x:70,y:90,name:'C'},{x:95,y:70,name:'D'},{x:80,y:40,name:'E'},{x:70,y:70},{x:40,y:40},{x:50,y:50},{x:60,y:60}]};
const dice={kind:'DICE_TABLE',highlight:{any:[{expr:'a+b',in:[2]},{expr:'a+b',in:[7]}]}};
const tree={kind:'TREE',showPathProbability:true,root:{children:[{label:'흰',p:'3/7',children:[{label:'흰',p:'2/5'},{label:'검',p:'3/5'}]},{label:'검',p:'4/7',children:[{label:'흰',p:'2/5'},{label:'검',p:'3/5'}]}]}};

test('the engine derives midpoints, polygon vertices with the zero end classes, relative frequencies and the axis exactly',()=>{
  const m=solveStatChart(hist);
  assert.deepEqual(m.classes.map(k=>k.mid),['22.5','27.5','32.5','37.5','42.5','47.5']);
  assert.deepEqual(m.series[0].vertices,[['17.5','0'],['22.5','2'],['27.5','5'],['32.5','6'],['37.5','12'],['42.5','10'],['47.5','5'],['52.5','0']]);
  assert.deepEqual([m.y.step,m.y.top],['2','14']);
  const r=solveStatChart({...hist,yKind:'RELATIVE'});
  assert.deepEqual(r.series[0].values,['0.05','0.125','0.15','0.3','0.25','0.125']);
  assert.equal(solveStatChart({...hist,yKind:'RELATIVE',yTitle:undefined}).yTitle,'상대도수');
  const t=solveStatChart(two);
  assert.deepEqual(t.series[1].vertices[0],['125','0']);assert.deepEqual(t.series[1].vertices.at(-1),['185','0']);
  assert.deepEqual(t.y.ticks.at(-1),'0.4');
  const absolute={kind:'FREQUENCY_POLYGON',distinctSeriesMarkers:true,boundaries:['0','10','20','30'],series:[{name:'A',frequencies:[5,4,3]},{name:'B',frequencies:[2,4,6]}]};
  const absoluteModel=solveStatChart(absolute);
  const absoluteSpec=statChartSpec(plan(absolute),absoluteModel,{});
  const [disc,ring]=[0,1].map(s=>absoluteSpec.prims.find(p=>p.id===`vertex-s${s}-2`));
  assert.deepEqual([disc.cx,disc.cy],[ring.cx,ring.cy]);
  assert.ok(disc.layer>ring.layer);
});
test('relative polygon reading guides subdivide the unchanged plot and label only the major ticks',()=>{
  const chart={...readingChart,yGrid:readingGrid};
  const ordinary=solveStatChart(readingChart),subdivided=solveStatChart(chart);
  assert.equal(subdivided.y.top,ordinary.y.top);
  assert.deepEqual(subdivided.y.ticks,['0.1','0.2','0.3']);
  assert.deepEqual([subdivided.y.guides.length,subdivided.y.guides[2],subdivided.y.guides[11],subdivided.y.guides.at(-1)],[17,'0.06','0.24','0.34']);
  const baseSpec=statChartSpec(plan(readingChart),ordinary,{});
  const gridSpec=statChartSpec(plan(chart),subdivided,{});
  assert.deepEqual(gridSpec.size,baseSpec.size);
  const geometry=spec=>spec.prims.filter(p=>p.role!=='grid'&&p.role!=='y-tick');
  assert.deepEqual(geometry(gridSpec),geometry(baseSpec));
  for(const yGrid of [{minorStep:'0.01',majorStep:'0.1'},{minorStep:'0.02',majorStep:'0.09'},{minorStep:'0',majorStep:'0.1'},{minorStep:'0.02',majorStep:'0.2'}]){
    refuse({...readingChart,yGrid},'STAT_Y_GRID_INVALID');
  }
  refuse({...chart,grid:false},'STAT_Y_GRID_INVALID');
  refuse({...hist,yKind:'RELATIVE',yGrid:readingGrid},'STAT_Y_GRID_INVALID');
});

test('quartiles follow the curriculum: the median of each half, the middle value left out when n is odd',()=>{
  const five=values=>solveStatChart({kind:'BOX_PLOT',series:[{values}]}).series[0].five;
  assert.deepEqual(five([2,4,5,7,8,10,12]),{min:'2',q1:'4',median:'7',q3:'10',max:'12'});
  assert.deepEqual(five([1,3,5,7,9,11]),{min:'1',q1:'3',median:'6',q3:'9',max:'11'});
  assert.deepEqual(five([10,20,30,40]),{min:'10',q1:'15',median:'25',q3:'35',max:'40'});
  assert.deepEqual(five([4,'1.5',9,6,12,3,8,'2.5']),{min:'1.5',q1:'2.75',median:'5',q3:'8.5',max:'12'});
});
test('stem and leaf, dice table, tree and scatter derive their numbers',()=>{
  const s=solveStatChart(stem);
  assert.deepEqual(s.stems,[1,2,3,4,5]);assert.deepEqual(s.groups[0].rows.map(r=>r.leaves.length),[4,6,5,3,2]);
  assert.equal(s.groups[0].median,'30');assert.deepEqual(s.marks.map(x=>[x.rank,x.value]),[[10,29],[11,31]]);
  assert.equal(s.key.text,'1 | 0은 10건');
  assert.equal(solveStatChart(dice).highlightedCount,7);
  assert.equal(solveStatChart({kind:'DICE_TABLE',highlight:{all:[{expr:'a',cmp:'<=',value:2},{expr:'b',cmp:'<=',value:2}]}}).highlightedCount,4);
  assert.equal(solveStatChart({kind:'DICE_TABLE',highlight:{any:[{expr:'b-a',in:[0]},{expr:'b-2*a',in:[0]}]}}).highlightedCount,9);
  assert.equal(solveStatChart({kind:'DICE_TABLE',cell:'SUM',highlight:{not:{expr:'a*b',cmp:'<',value:'12'}}}).highlightedCount,solveStatChart({kind:'DICE_TABLE',cell:'SUM',highlight:{expr:'a*b',cmp:'>=',value:12}}).highlightedCount);
  const t=solveStatChart(tree);
  assert.deepEqual(t.nodes.filter(n=>n.path).map(n=>[n.id,n.path]),[['n0.1.1','6/35'],['n0.1.2','9/35'],['n0.2.1','8/35'],['n0.2.2','12/35']]);
  assert.equal(solveStatChart(scatter).onDiagonal,4);
});
test('charts that cannot be drawn faithfully are refused with their codes',()=>{
  refuse({...hist,boundaries:['20','25','31','35']},'STAT_CLASS_WIDTH_UNEQUAL');
  refuse({...hist,boundaries:['20','20','25']},'STAT_BOUNDARIES_INVALID');
  refuse({...hist,series:[{frequencies:[2,5,6,12,10]}]},'STAT_FREQUENCY_COUNT_MISMATCH');
  refuse({...hist,series:[{frequencies:[2,5,6,12,10,5],total:41}]},'STAT_FREQUENCY_TOTAL_MISMATCH');
  refuse({...two,series:[{name:'A',relativeFrequencies:['0.15','0.2','0.3','0.25','0.2']},two.series[1]]},'STAT_RELATIVE_SUM_NOT_ONE');
  refuse({...two,series:[two.series[0],{...two.series[1],name:'A'}]},'STAT_SERIES_INVALID');
  refuse({...two,distinctSeriesMarkers:'true'},'STAT_DISTINCT_SERIES_MARKERS_INVALID');
  refuse({...hist,distinctSeriesMarkers:true},'STAT_DISTINCT_SERIES_MARKERS_INVALID');
  refuse({...two,distinctSeriesMarkers:true,highlightPoints:[{series:1,class:1}]},'STAT_SERIES_MARKER_AMBIGUOUS_HIGHLIGHT');
  refuse({...two,distinctSeriesMarkers:true,series:[two.series[0],{name:'B',relativeFrequencies:['0.16','0.19','0.3','0.25','0.1']}]},'STAT_SERIES_MARKERS_TOO_CLOSE');
  refuse({...hist,series:[hist.series[0],hist.series[0]]},'STAT_HISTOGRAM_ONE_SERIES');
  refuse({...hist,highlightClasses:[9]},'STAT_HIGHLIGHT_INVALID');
  refuse({kind:'STEM_LEAF',values:[]},'STAT_STEM_PLAN_INVALID');
  refuse({kind:'STEM_LEAF',values:[12,'x']},'STAT_STEM_VALUE_INVALID');
  refuse({kind:'STEM_LEAF',values:[12,15],marks:[{ranks:[3]}]},'STAT_STEM_MARK_INVALID');
  refuse({kind:'BOX_PLOT',series:[{values:[1,2,3]}]},'STAT_BOX_NEEDS_FOUR_VALUES');
  refuse({kind:'BOX_PLOT',series:[{summary:{min:'5',q1:'3',median:'6',q3:'8',max:'9'}}]},'STAT_BOX_SUMMARY_NOT_ORDERED');
  refuse({...scatter,points:[{x:20,y:50}]},'STAT_POINT_OUTSIDE_RANGE');
  refuse({...scatter,xStep:'15'},'STAT_RANGE_NOT_ON_STEP');
  refuse({kind:'DICE_TABLE',highlight:{expr:'a+c',in:[2]}},'STAT_DICE_EXPR_INVALID');
  refuse({kind:'DICE_TABLE',highlight:{expr:'a+b',cmp:'!=',value:2}},'STAT_DICE_PREDICATE_INVALID');
  refuse({kind:'TREE',root:{children:[{label:'a',p:'1/2'},{label:'b',p:'1/3'}]}},'STAT_TREE_BRANCH_PROBABILITY_SUM');
  refuse({kind:'TREE',root:{children:[{label:'a',p:'1/2'},{label:'b'}]}},'STAT_TREE_PROBABILITY_MIXED');
  refuse({kind:'TREE',showPathProbability:true,root:{children:[{label:'a'},{label:'b'}]}},'STAT_TREE_PATH_NEEDS_PROBABILITIES');
  refuse({kind:'PIE'},'STAT_KIND_UNSUPPORTED');
  assert.throws(()=>checkStatChartPlan({...plan(hist),extra:1}),code('STAT_CHART_PLAN_INVALID'));
  assert.deepEqual(statChartSize(solveStatChart(hist)),{width:548,height:statChartSize(solveStatChart(hist)).height});
  assert.throws(()=>statChartSpec(plan(hist),{...solveStatChart(hist),polygon:false}),code('STAT_MODEL_MISMATCH'));
});

const policy={baseFontPx:20,displayScale:1,fontFloorCssPx:11};
const has=(result,prefix)=>result.errors.some(error=>error.startsWith(prefix));
test('every chart composes, the independent observer passes it, and it catches a wrong bar, vertex, tick, quartile, leaf, cell, probability or point',async()=>{
  const browser=await launchBrowser();
  try{
    const compose=async(chart,n,accessibilityDescription)=>{
      const p=plan(chart),model=solveStatChart(chart);
      if(accessibilityDescription!==undefined)p.accessibilityDescription=accessibilityDescription;
      let composed=await composeStatChartFigure({plan:p,model,identity:assetIdentity('25_테스트|'+n,'SOLUTION_VISUAL','decisive-relation'),typographyPolicy:policy,browser});
      assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
      assertAccessibleNames(composed.svg);
      assert.equal(composed.staticAudit.status,'PASS');assert.equal(composed.renderedLayout.status,'PASS');
      assert.equal(composed.schemaVersion,'construction-candidate-svg-v1');
      return composed.svg;
    };
    const audit=async(chart,svg)=>(await pythonWorker({chart,svg},{script:observer})).result;
    const bump=(svg,id,attr,delta)=>{const re=new RegExp(`(id="${id}"[^>]*? ${attr}=")(-?[\\d.]+)`);assert.ok(re.test(svg),id);return svg.replace(re,(m,head,x)=>head+(Number(x)+delta));};
    // histogram + polygon
    let svg=await compose(hist,1);
    assert.match(svg,/<title id="visual-title">히스토그램<\/title>/);
    assert.match(svg,/<desc id="visual-desc">계급별 도수를 막대로/);
    assert.equal((await audit(hist,svg)).status,'PASS');
    assert.ok(has(await audit(hist,bump(svg,'bar-s0-3','height',-12)),'SC_BAR_HEIGHT:3'));
    assert.ok(has(await audit(hist,bump(svg,'bar-s0-2','x',6)),'SC_BAR_X_RANGE:2'));
    assert.ok(has(await audit(hist,bump(svg,'vertex-s0-4','cy',9)),'SC_POLYGON_DOT:0:4'));
    assert.ok(has(await audit(hist,svg.replace(/(id="polygon-s0"[^>]*points="[^"]*?)(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)( [^"]*")/,(m,a,x,y,z)=>a+x+','+(Number(y)+10)+z)),'SC_POLYGON_VERTEX'));
    assert.ok(has(await audit(hist,svg.replace(/(id="y-tick-6-label"[^>]*data-tex="\\displaystyle )6/,'$17')),'SC_TICK_VALUE_MISMATCH:y-tick-6'));
    assert.ok(has(await audit(hist,svg.replace('data-role="bar" data-series="0" data-class="1" data-highlight="0"','data-role="bar" data-series="0" data-class="1" data-highlight="1"')),'SC_BAR_HIGHLIGHT:1'));
    assert.ok(has(await audit({...hist,series:[{frequencies:[2,5,6,12,10,6]}]},svg),'SC_BAR_HEIGHT:5'));
    const relativeHist={...hist,yKind:'RELATIVE',yTitle:'상대도수'};
    const relativeHistSvg=await compose(relativeHist,11);
    assert.match(relativeHistSvg,/<title id="visual-title">상대도수 히스토그램<\/title>/);
    assert.match(relativeHistSvg,/<desc id="visual-desc">계급별 상대도수를 막대로/);
    // two relative-frequency polygons
    svg=await compose(two,2);
    assert.match(svg,/<title id="visual-title">상대도수 분포 다각형<\/title>/);
    assert.match(svg,/<desc id="visual-desc">각 계급의 상대도수를 점으로/);
    assert.ok(has(await audit(two,svg.replace('>상대도수 분포 다각형</title>','>도수분포다각형</title>')),'A11Y_TITLE_MISMATCH'));
    assert.ok(has(await audit(two,svg.replace('>각 계급의 상대도수를 점으로','>각 계급의 도수를 점으로')),'A11Y_DESCRIPTION_MISMATCH'));
    const {yKind:_explicitAxisKind,...inferred}=two;
    const accessibilityDescription='두 집단의 계급별 상대도수를 견준 그래프이다.';
    const customSvg=await compose(inferred,22,accessibilityDescription);
    assert.match(customSvg,/<title id="visual-title">상대도수 분포 다각형<\/title>/);
    assert.ok(customSvg.includes(`<desc id="visual-desc">${accessibilityDescription}</desc>`));
    const pass=await audit(two,svg);assert.equal(pass.status,'PASS',JSON.stringify(pass.errors));
    assert.ok(has(await audit(two,bump(svg,'vertex-s1-3','cy',8)),'SC_POLYGON_DOT:1:3'));
    assert.ok(has(await audit({...two,series:[two.series[0],{name:'C',relativeFrequencies:two.series[1].relativeFrequencies}]},svg),'SC_LEGEND_NAMES'));
    const distinct={...two,distinctSeriesMarkers:true};
    const withMarkers=await compose(distinct,21);
    const markerAudit=await audit(distinct,withMarkers);
    assert.equal(markerAudit.status,'PASS',JSON.stringify(markerAudit.errors));
    assert.ok(withMarkers.indexOf('id="vertex-s1-2"')<withMarkers.indexOf('id="vertex-s0-2"'),'hollow marker leaves the solid centre visible');
    assert.ok(has(await audit(distinct,withMarkers.replace(/(id="vertex-s1-2"[^>]*fill=")#fff/,'$1#111')),'SC_SERIES_MARKER_STYLE:1:2'));
    assert.ok(has(await audit(distinct,withMarkers.replace('id="vertex-s0-2"','id="vertex-s0-2" opacity="0"')),'SC_SERIES_MARKER_PRESENTATION:0:2'));
    assert.ok(has(await audit(distinct,bump(withMarkers,'legend-marker-1','cy',9)),'SC_SERIES_MARKER_LEGEND_Y:1'));
    const reading={...readingChart,yGrid:readingGrid};
    const readingSvg=await compose(reading,23);
    const guide=/<line id="grid-y-0\.06(?:~\d+)?"[^>]*\/>/g;
    const missingGuide=readingSvg.replace(guide,'');
    assert.notEqual(missingGuide,readingSvg);
    assert.ok(has(await audit(reading,missingGuide),'SC_GRID_HORIZONTAL'));
    const movedGuide=readingSvg.replace(guide,line=>line.replace(/ y[12]="([^"]+)"/g,(attr,y)=>attr.replace(y,String(Number(y)+3))));
    assert.ok(has(await audit(reading,movedGuide),'SC_GRID_HORIZONTAL'));
    assert.ok(has(await audit(reading,bump(readingSvg,'y-axis','y2',3)),'SC_Y_GRID_PLOT_HEIGHT'));
    // stem and leaf, back to back
    svg=await compose(stem,3);
    assert.equal((await audit(stem,svg)).status,'PASS');
    assert.ok(has(await audit(stem,svg.replace(/(id="leaf-g0-2-5"[^>]*data-tex=")9/,'$18')),'SC_LEAVES_MISMATCH:g0:2'));
    assert.ok(has(await audit({...stem,marks:[{ranks:[9,11]}]},svg),'SC_MARK_SET_MISMATCH'));
    svg=await compose(stemTwo,4);
    const st=await audit(stemTwo,svg);assert.equal(st.status,'PASS',JSON.stringify(st.errors));
    // box plot
    svg=await compose(box,5);
    const bp=await audit(box,svg);assert.equal(bp.status,'PASS',JSON.stringify(bp.errors));
    assert.ok(has(await audit(box,bump(svg,'box-s0','x',9)),'SC_BOX_RANGE:0'));
    assert.ok(has(await audit(box,bump(bump(svg,'median-s1','x1',6),'median-s1','x2',6)),'SC_MEDIAN:1'));
    assert.ok(has(await audit({...box,series:[{name:'A반',values:[52,58,60,63,67,70,74,75,81,88,92]},box.series[1]]},svg),'SC_CAP:cap-s0-max'));
    // scatter
    svg=await compose(scatter,6);
    const sc=await audit(scatter,svg);assert.equal(sc.status,'PASS',JSON.stringify(sc.errors));assert.equal(sc.observed.onDiagonal,4);
    assert.ok(has(await audit(scatter,bump(svg,'pt-3','cx',10)),'SC_POINT_POSITION:3'));
    assert.ok(has(await audit(scatter,bump(svg,'pt-6','cy',10)),'SC_POINT_POSITION:6'));
    // dice table
    svg=await compose(dice,7);
    const dt=await audit(dice,svg);assert.equal(dt.status,'PASS',JSON.stringify(dt.errors));assert.equal(dt.observed.highlighted,7);
    assert.ok(has(await audit(dice,svg.replace('data-col="4" data-row="3" data-highlight="1"','data-col="4" data-row="3" data-highlight="0"')),'SC_CELL_HIGHLIGHT:4,3'));
    assert.ok(has(await audit({kind:'DICE_TABLE',highlight:{any:[{expr:'a+b',in:[2]},{expr:'a+b',in:[8]}]}},svg),'SC_CELL_HIGHLIGHT'));
    // tree
    svg=await compose(tree,8);
    const tr=await audit(tree,svg);assert.equal(tr.status,'PASS',JSON.stringify(tr.errors));
    assert.ok(has(await audit(tree,svg.replace(/(id="branch-n0.1.2-p"[^>]*data-tex="\\displaystyle \\frac\{)3(\}\{5\})/,'$14$2')),'SC_BRANCH_PROBABILITY:n0.1.2'));
    assert.ok(has(await audit(tree,svg.replace(/(id="path-n0.2.1"[^>]*data-tex="[^"]*=\\frac\{)8/,'$19')),'SC_PATH_PROBABILITY:n0.2.1'));
  }finally{await browser.close();}
});

// 26 왕운중 2학기 중간 중1 19: the leaves a and b are letters (10+a, 10+b); only a+b is known, so the engine must place them by position and never give them a value
const letters={kind:'STEM_LEAF',title:'스마트폰 사용 시간',unitText:'시간',key:{stem:1,leaf:0},
  values:[1,1,3,3,7,8,9,10,14,18,{symbol:'a',stem:1,order:3},{symbol:'b',stem:1,order:4},23,27,27,30,30,31,31,31],
  marks:[{rank:10},{rank:11}],classGroups:[{from:'5',to:'10',label:'3'},{from:'20',to:'25',label:'1'}]};
test('a stem-and-leaf plot takes letter leaves by position, ranks them, and counts class groups itself',()=>{
  const m=solveStatChart(letters);
  assert.deepEqual(m.stems,[0,1,2,3]);
  assert.deepEqual(m.groups[0].rows[1].leaves,[0,4,{symbol:'a'},{symbol:'b'},8]);
  assert.equal(m.groups[0].n,20);assert.equal(m.groups[0].median,null);// the middle two leaves are 10+a and 10+b: no number
  assert.deepEqual(m.marks,[{group:0,rank:10,value:null,symbol:'a'},{group:0,rank:11,value:null,symbol:'b'}]);
  assert.deepEqual(m.classGroups.map(k=>[k.stem,k.first,k.last,k.count,k.label]),[[0,4,6,3,'3'],[2,0,0,1,'1']]);
  // a letter leaf does not move the median when the middle leaves are whole numbers; a single rank is the same as a one-entry ranks
  const mid=solveStatChart({kind:'STEM_LEAF',values:[11,13,{symbol:'a',stem:1,order:3},17,19],marks:[{median:true}]});
  assert.equal(mid.groups[0].median,null);
  assert.equal(solveStatChart({kind:'STEM_LEAF',values:[11,13,{symbol:'a',stem:1,order:2},17,19,21],marks:[{median:true}]}).groups[0].median,'15');
  assert.deepEqual(solveStatChart({...stem,marks:[{rank:10},{rank:11}]}).marks,solveStatChart({...stem,marks:[{ranks:[10,11]}]}).marks);
  // a plan without the new fields keeps its model exactly: same keys, no class groups, marks of whole numbers
  const old=solveStatChart(stem);
  assert.deepEqual(Object.keys(old),['schemaVersion','kind','title','unitText','key','stems','marks','groups']);
  assert.deepEqual(Object.keys(old.marks[0]),['group','rank','value']);
  assert.deepEqual(Object.keys(old.groups[0]),['name','n','sorted','median','rows']);
});
test('letter leaves and class groups that cannot be drawn faithfully are refused with their codes',()=>{
  const values=(...extra)=>[1,3,5,12,17,...extra],letter=(symbol,order,stemNo=1)=>({symbol,stem:stemNo,order});
  const chart=(vals,rest={})=>({kind:'STEM_LEAF',values:vals,...rest});
  refuse(chart(values(letter('A',2))),'STAT_STEM_SYMBOL_INVALID');
  refuse(chart(values(letter('ab',2))),'STAT_STEM_SYMBOL_INVALID');
  refuse(chart(values({symbol:'a',stem:1})),'STAT_STEM_SYMBOL_INVALID');
  refuse(chart(values({symbol:'a',stem:1,order:2,value:4})),'STAT_STEM_SYMBOL_INVALID');
  refuse(chart(values(letter('a',2),letter('a',3))),'STAT_STEM_SYMBOL_DUPLICATE');
  refuse(chart(values(letter('a',4))),'STAT_STEM_SYMBOL_ORDER_CONFLICT');// the row 12 17 has room for a leaf in places 1..3
  refuse(chart(values(letter('a',2),letter('b',2))),'STAT_STEM_SYMBOL_ORDER_CONFLICT');
  refuse(chart([{symbol:'a',stem:1,order:1}]),'STAT_STEM_KEY_INVALID');
  refuse(chart(values(),{marks:[{rank:0}]}),'STAT_STEM_MARK_INVALID');
  refuse(chart(values(),{marks:[{rank:6}]}),'STAT_STEM_MARK_INVALID');
  refuse(chart(values(),{marks:[{rank:2,ranks:[3]}]}),'STAT_STEM_MARK_INVALID');
  const withClass=classGroups=>chart(values(letter('a',2)),{classGroups});
  refuse(withClass([{from:0,to:5,label:'3'}]),'STAT_STEM_CLASS_COUNT_MISMATCH');
  refuse(withClass([{from:10,to:15}]),'STAT_STEM_CLASS_UNDETERMINED');// 2 <= a <= 7 may lie on either side of 5
  refuse(withClass([{from:0,to:15}]),'STAT_STEM_CLASS_UNSUPPORTED');
  refuse(withClass([{from:20,to:25}]),'STAT_STEM_CLASS_EMPTY');
  refuse(withClass([{from:0,to:5},{from:3,to:8}]),'STAT_STEM_CLASS_OVERLAP');
  refuse(withClass([{from:0,to:5,extra:1}]),'STAT_STEM_CLASS_INVALID');
  refuse(withClass([]),'STAT_STEM_CLASS_INVALID');
  refuse(withClass([{from:'x',to:5}]),'STAT_STEM_CLASS_INVALID');
  assert.equal(solveStatChart(withClass([{from:10,to:20,label:'3'}])).classGroups[0].count,3);// the whole row settles the letter leaf
});
test('the observer passes letter leaves, rank circles and class brackets, and catches a circle on the wrong leaf, a wrong letter, a moved bracket and a wrong count',async()=>{
  const browser=await launchBrowser();
  try{
    const p=plan(letters),model=solveStatChart(letters);
    const composed=await composeStatChartFigure({plan:p,model,identity:assetIdentity('26_테스트|19','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:policy,browser});
    assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
    assertAccessibleNames(composed.svg);
    assert.equal(composed.staticAudit.status,'PASS');assert.equal(composed.renderedLayout.status,'PASS');
    const svg=composed.svg,audit=async(chart,text)=>(await pythonWorker({chart,svg:text},{script:observer})).result;
    const pass=await audit(letters,svg);assert.equal(pass.status,'PASS',JSON.stringify(pass.errors));
    assert.deepEqual(pass.observed.classes.map(k=>k.count),[3,1]);assert.deepEqual(pass.observed.median,[null]);
    const bump=(id,attr,delta)=>{const re=new RegExp(`(id="${id}"[^>]*? ${attr}=")(-?[\\d.]+)`);assert.ok(re.test(svg),id);return svg.replace(re,(m,head,x)=>head+(Number(x)+delta));};
    assert.ok(has(await audit(letters,bump('mark-g0-r10','cx',24)),'SC_MARK_NOT_ON_LEAF:10'));// the circle of leaf a slid onto b
    assert.ok(has(await audit(letters,bump('mark-g0-r11','cy',-30)),'SC_MARK_NOT_ON_LEAF:11'));// onto the row above
    assert.ok(has(await audit({...letters,marks:[{rank:9},{rank:11}]},svg),'SC_MARK_SET_MISMATCH'));
    assert.ok(has(await audit(letters,svg.replace(/(id="mark-g0-r10"[^>]*data-symbol=")a/,'$1b')),'SC_MARK_SYMBOL:10'));
    assert.ok(has(await audit(letters,svg.replace(/(id="leaf-g0-1-2"[^>]*data-symbol=")a("[^>]*data-tex=")a/,'$1b$2b')),'SC_LEAVES_MISMATCH:g0:1'));
    assert.ok(has(await audit(letters,svg.replace(/(id="leaf-g0-1-2"[^>]*data-tex=")a/,'$14')),'SC_LEAVES_MISMATCH:g0:1'));
    assert.ok(has(await audit(letters,svg.replace(/(id="class-g0-5-10"[^>]*points=")(-?[\d.]+),/,(m,head,x)=>head+(Number(x)+24)+',')),'SC_CLASS_'));
    assert.ok(has(await audit(letters,svg.replace(/(id="class-g0-5-10-count"[^>]*data-tex=")3/,'$12')),'SC_CLASS_COUNT_VALUE:0-5-10'));
    assert.ok(has(await audit({...letters,classGroups:[{from:'5',to:'10'},{from:'20',to:'25',label:'1'}]},svg),'SC_CLASS_COUNT_UNEXPECTED:0-5-10'));
    assert.ok(has(await audit({...letters,classGroups:[letters.classGroups[0]]},svg),'SC_CLASS_SET_MISMATCH'));
    // two groups, back to back: a letter leaf and a class on the left side keep their order away from the stem
    const back={kind:'STEM_LEAF',groups:[{name:'A반',values:[52,57,{symbol:'a',stem:6,order:1},68,71]},{name:'B반',values:[61,63,{symbol:'b',stem:7,order:2},75,89]}],unitText:'점',marks:[{group:0,rank:3},{group:1,rank:3}],classGroups:[{group:0,from:50,to:55,label:'1'},{group:1,from:60,to:65,label:'2'}]};
    const two=await composeStatChartFigure({plan:plan(back),model:solveStatChart(back),identity:assetIdentity('26_테스트|20','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:policy,browser});
    assert.equal(two.status,'COMPOSED',JSON.stringify(two.detail));
    const backPass=await audit(back,two.svg);assert.equal(backPass.status,'PASS',JSON.stringify(backPass.errors));
  }finally{await browser.close();}
});

// The key text "1 | 4는 14분": the particle follows how the leaf digit is read (영 일 삼 육 칠 팔 end in a final consonant: 은; 이 사 오 구 do not: 는)
test('the key text takes 은 or 는 from the reading of the leaf digit, and the observer derives the particle on its own',async()=>{
  const particle={0:'은',1:'은',2:'는',3:'은',4:'는',5:'는',6:'은',7:'은',8:'은',9:'는'};
  for(const [digit,p] of Object.entries(particle)){
    const leaf=Number(digit),m=solveStatChart({kind:'STEM_LEAF',unitText:'분',values:[10+leaf,22],key:{stem:1,leaf}});
    assert.equal(m.key.text,`1 | ${leaf}${p} ${10+leaf}분`);
  }
  const browser=await launchBrowser();
  try{
    const chart={kind:'STEM_LEAF',unitText:'개',values:[5,7,12,15,23],key:{stem:0,leaf:5}};
    const composed=await composeStatChartFigure({plan:plan(chart),model:solveStatChart(chart),identity:assetIdentity('26_테스트|21','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:policy,browser});
    assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
    assertAccessibleNames(composed.svg);
    assert.ok(composed.svg.includes('data-text="0 | 5는 5개"'));
    const audit=async text=>(await pythonWorker({chart,svg:text},{script:observer})).result;
    const pass=await audit(composed.svg);assert.equal(pass.status,'PASS',JSON.stringify(pass.errors));
    assert.ok(has(await audit(composed.svg.replace('0 | 5는 5개','0 | 5은 5개')),'SC_KEY_TEXT'));
  }finally{await browser.close();}
});

// ---- E26: marks a solution figure puts on a frequency chart (erased classes, restored bars, emphasis tones, marked polygon points, class sums, hidden values) ----------------
// 25 팔마중 2학기 기말 중1 19: the 13~14 and 14~15 classes are erased (null); a bracket over the three known classes and a bracket over the erased ones
const erased={kind:'HISTOGRAM',polygon:true,boundaries:['10','11','12','13','14','15','16','17'],series:[{frequencies:[1,5,8,null,null,5,2]}],xTitle:'시간',grid:true,highlightClasses:[0,1,2],
  classSums:[{from:0,to:2,label:'14',unit:'명'},{from:3,to:4,label:'?'}]};
// 25 신흥중 2학기 기말 중1 15: two restored bars (dashed), the asked bar's value hidden, the 10+ classes in one tone with their sum
const restoredHist={kind:'HISTOGRAM',boundaries:['0','5','10','15','20','25'],series:[{frequencies:[3,6,5,14,2]}],total:30,showValues:true,restoredClasses:[1,2],showRestoredValues:true,hideValues:[1],
  highlightClasses:[2,3,4],classSums:[{from:2,to:4,label:'21',unit:'명'}]};
// 25 팔마중 2학기 기말 중1 24: two polygons, the 80+ points of both marked, B's bracket (dashed like B's polygon)
const marked={kind:'FREQUENCY_POLYGON',boundaries:['50','60','70','80','90','100'],series:[{name:'A반',frequencies:[3,6,7,3,1]},{name:'B반',frequencies:[1,5,8,4,2]}],xTitle:'점수(점)',grid:true,
  highlightClasses:[3,4],classSums:[{series:1,from:3,to:4,label:'6',unit:'명'}]};
// 25 풍덕중 2학기 기말 중1 17: all values written on a histogram with its polygon (the labels leave the polygon lines), two emphasis tones with a bracket each
const valued={kind:'HISTOGRAM',polygon:true,boundaries:['20','25','30','35','40','45','50'],series:[{frequencies:[2,5,6,12,10,5]}],xTitle:'기록(회)',grid:true,showValues:true,
  highlightClasses:[{classes:[0,1,2],tone:1},{class:5,tone:2}],classSums:[{from:0,to:2,label:'13',unit:'명'},{from:5,to:5,label:'5',unit:'명'}]};
// 25 풍덕중 2학기 기말 중1 18: one point of a polygon ringed and its value written
const ringed={kind:'FREQUENCY_POLYGON',yKind:'RELATIVE',total:100,boundaries:['10','20','30','40','50','60'],series:[{frequencies:[10,15,25,30,20]}],highlightPoints:[{series:0,class:4,showValue:true}]};

test('hidden classes, restored bars, tones, marked points, class sums and hidden values are derived exactly',()=>{
  const m=solveStatChart(erased);
  assert.deepEqual(m.series[0].values,['1','5','8',null,null,'5','2']);
  assert.equal(m.series[0].vertices[4],null);assert.equal(m.series[0].vertices[5],null);assert.deepEqual(m.series[0].vertices[3],['12.5','8']);
  assert.deepEqual(m.classSums.map(s=>[s.from,s.to,s.label,s.unit]),[[0,2,'14','명'],[3,4,'?','']]);
  assert.equal(m.y.top,'9');// the axis follows the known classes (largest 8)
  // a stated total fixes what the hidden classes add up to: the label of a bracket over exactly the hidden classes is then checked
  const withTotal=solveStatChart({...erased,total:35,classSums:[{from:3,to:4,label:'14'}]});
  assert.equal(withTotal.series[0].hiddenSum,'14');assert.equal(withTotal.classSums[0].label,'14');
  assert.equal(solveStatChart({...erased,series:[{relativeFrequencies:['0.1','0.2','0.3',null,null,'0.1','0.1']}],classSums:[{from:3,to:4,label:'0.2'}]}).series[0].hiddenSum,'0.2');// relative frequencies add up to 1
  assert.equal(solveStatChart({...erased,yKind:'RELATIVE',total:40,classSums:[{from:0,to:2,label:'0.35'}]}).series[0].values[0],'0.025');
  // restored bars and tones
  const r=solveStatChart(restoredHist);
  assert.deepEqual([r.restored,r.hideValues,r.showRestoredValues,r.highlight],[[1,2],[1],true,[2,3,4]]);
  assert.equal(r.classSums[0].label,'21');
  const v=solveStatChart(valued);
  assert.deepEqual([v.highlight,v.highlightTone2],[[0,1,2,5],[5]]);
  // a polygon-only chart marks the points of every series at a highlighted class, the plan's own points add to them
  const mk=solveStatChart(marked);
  assert.deepEqual(mk.marks.map(x=>[x.series,x.class,x.tone]),[[0,3,1],[0,4,1],[1,3,1],[1,4,1]]);
  assert.deepEqual(solveStatChart(ringed).marks,[{series:0,class:4,tone:1,showValue:true}]);
  assert.deepEqual(solveStatChart({...marked,highlightClasses:undefined,classSums:undefined,highlightPoints:[{series:1,class:2,tone:2},{series:0,class:0}]}).marks.map(x=>[x.series,x.class,x.tone]),[[0,0,1],[1,2,2]]);
  // a plan without any of the new fields keeps the keys of its model
  const old=solveStatChart(hist);
  assert.deepEqual(Object.keys(old),['schemaVersion','kind','yKind','polygon','grid','showValues','highlight','xTitle','yTitle','boundaries','width','classes','series','y']);
  assert.deepEqual(Object.keys(old.series[0]),['name','frequencies','total','values','vertices']);
});
test('erased, restored, highlighted, marked and summed charts that cannot be drawn faithfully are refused with their codes',()=>{
  const some=(extra)=>({...erased,classSums:undefined,highlightClasses:undefined,...extra});
  refuse(some({series:[{frequencies:[null,null,null,null,null,null,null]}]}),'STAT_FREQUENCY_INVALID');
  refuse(some({series:[{frequencies:[1,5,8,null,null,5,2]}],yKind:'RELATIVE'}),'STAT_UNKNOWN_NEEDS_TOTAL');
  refuse(some({total:20}),'STAT_FREQUENCY_TOTAL_MISMATCH');// the known classes already add up to 21
  refuse(some({series:[{relativeFrequencies:['0.5','0.4',null,'0.2']}],boundaries:['0','1','2','3','4']}),'STAT_RELATIVE_SUM_NOT_ONE');
  refuse(some({highlightClasses:[3]}),'STAT_HIGHLIGHT_UNKNOWN_CLASS');
  refuse({...valued,highlightClasses:[{class:1,tone:3}]},'STAT_HIGHLIGHT_INVALID');
  refuse({...valued,highlightClasses:[{class:1,classes:[2]}]},'STAT_HIGHLIGHT_INVALID');
  refuse({...valued,highlightClasses:[{classes:[0,1]},2,{class:1}]},'STAT_HIGHLIGHT_INVALID');
  refuse({...valued,highlightClasses:[{classes:[]}]},'STAT_HIGHLIGHT_INVALID');
  // marked points
  refuse({...restoredHist,restoredClasses:undefined,hideValues:undefined,highlightPoints:[{series:0,class:1}]},'STAT_HIGHLIGHT_POINT_INVALID');// a histogram without polygon has no points
  refuse({...ringed,highlightPoints:[{class:1},{class:1}]},'STAT_HIGHLIGHT_POINT_INVALID');
  refuse({...ringed,highlightPoints:[{series:1,class:1}]},'STAT_HIGHLIGHT_POINT_INVALID');
  refuse({...ringed,highlightPoints:[{class:9}]},'STAT_HIGHLIGHT_POINT_INVALID');
  refuse({...ringed,highlightPoints:[{class:1,tone:0}]},'STAT_HIGHLIGHT_POINT_INVALID');
  refuse({...ringed,highlightPoints:[{class:1,extra:1}]},'STAT_HIGHLIGHT_POINT_INVALID');
  refuse({...ringed,showValues:true},'STAT_HIGHLIGHT_POINT_INVALID');// showValues already writes every value
  refuse({...erased,highlightClasses:undefined,classSums:undefined,highlightPoints:[{class:3}]},'STAT_HIGHLIGHT_UNKNOWN_CLASS');
  refuse({...marked,highlightClasses:[3],highlightPoints:[{series:0,class:3}]},'STAT_HIGHLIGHT_POINT_INVALID');// the class mark already rings that point
  // restored bars and hidden values
  refuse({...restoredHist,polygon:true},'STAT_RESTORED_UNSUPPORTED');
  refuse({...restoredHist,kind:'FREQUENCY_POLYGON'},'STAT_RESTORED_UNSUPPORTED');
  refuse({...restoredHist,total:undefined},'STAT_RESTORED_NEEDS_TOTAL');
  refuse({...restoredHist,restoredClasses:[1,1]},'STAT_RESTORED_INVALID');
  refuse({...restoredHist,restoredClasses:[7]},'STAT_RESTORED_INVALID');
  refuse({...restoredHist,hideValues:[1,1]},'STAT_HIDE_VALUES_INVALID');
  refuse({...restoredHist,showValues:false},'STAT_HIDE_VALUES_INVALID');
  refuse({...restoredHist,hideValues:[]},'STAT_HIDE_VALUES_INVALID');
  // class sums
  refuse({...restoredHist,classSums:[{from:2,to:4,label:'22'}]},'STAT_CLASS_SUM_LABEL_MISMATCH');
  refuse({...restoredHist,classSums:[{from:2,to:4,label:'?'}]},'STAT_CLASS_SUM_LABEL_INVALID');// nothing hidden to ask for
  refuse({...restoredHist,classSums:[{from:2,to:4,label:'2,1'}]},'STAT_CLASS_SUM_LABEL_INVALID');
  refuse({...restoredHist,classSums:[{from:4,to:2}]},'STAT_CLASS_SUM_INVALID');
  refuse({...restoredHist,classSums:[{from:2,to:9}]},'STAT_CLASS_SUM_INVALID');
  refuse({...restoredHist,classSums:[]},'STAT_CLASS_SUM_INVALID');
  refuse({...restoredHist,classSums:[{from:0,to:1},{from:1,to:2}]},'STAT_CLASS_SUM_OVERLAP');
  refuse({...restoredHist,classSums:[{from:2,to:4,unit:'명명명명'}]},'STAT_CLASS_SUM_UNIT_INVALID');
  refuse({...restoredHist,classSums:[{from:2,to:4,series:1}]},'STAT_CLASS_SUM_INVALID');
  refuse(some({classSums:[{from:3,to:4,label:'14'}]}),'STAT_CLASS_SUM_UNKNOWN');// no total: the hidden classes add up to nobody knows what
  refuse(some({total:35,classSums:[{from:3,to:3,label:'7'}]}),'STAT_CLASS_SUM_UNKNOWN');// one hidden class of two: still not known
  refuse(some({total:35,classSums:[{from:3,to:4,label:'13'}]}),'STAT_CLASS_SUM_LABEL_MISMATCH');
  assert.equal(solveStatChart({...marked,classSums:[{series:0,from:3,to:4},{series:1,from:3,to:4}]}).classSums.length,2);// two series may bracket the same classes
});
test('stem-and-leaf marks may be many and may carry their order numbers; a bad plan is refused with its code',()=>{
  const values=[2,2,3,3,3,4,10,10,11,11,12,12,12,13,22,23,23,24,31,42];
  const ten={kind:'STEM_LEAF',values,marks:[{ranks:[11,12,13,14,15,16,17,18,19,20]}],rankLabels:'FROM_LARGEST'};
  const m=solveStatChart(ten);
  assert.equal(m.marks.length,10);assert.equal(m.rankLabels,'FROM_LARGEST');
  assert.equal(solveStatChart({kind:'STEM_LEAF',values,marks:[{ranks:[11,12,13,14,15,16,17,18,19,20]}]}).rankLabels,undefined);// without rankLabels the model has no such key
  refuse({kind:'STEM_LEAF',values:[...values,...values.map(v=>v+1)],marks:[{ranks:[...Array(17).keys()].map(k=>k+1)}]},'STAT_STEM_MARK_INVALID');// more than 16 circles
  refuse({kind:'STEM_LEAF',values,marks:[{rank:1},{rank:2},{ranks:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]}]},'STAT_STEM_MARK_INVALID');
  refuse({kind:'STEM_LEAF',values,rankLabels:'FROM_LARGEST'},'STAT_STEM_RANK_LABELS_INVALID');// no circle, nothing to number
  refuse({...ten,rankLabels:'UP'},'STAT_STEM_RANK_LABELS_INVALID');
});
test('the observer passes erased classes, restored bars, tones, marked points, class sums and hidden values, and catches each one on the wrong class or place',async()=>{
  const browser=await launchBrowser();
  try{
    const wire=chart=>JSON.parse(JSON.stringify(chart));// a plan sent to the engine or the observer has no undefined fields
    const compose=async(chart,n)=>{
      const composed=await composeStatChartFigure({plan:plan(wire(chart)),model:solveStatChart(chart),identity:assetIdentity('26_테스트|'+n,'SOLUTION_VISUAL','decisive-relation'),typographyPolicy:policy,browser});
      assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
      assertAccessibleNames(composed.svg);
      assert.equal(composed.staticAudit.status,'PASS');assert.equal(composed.renderedLayout.status,'PASS');
      return composed.svg;
    };
    const audit=async(chart,svg)=>(await pythonWorker({chart:wire(chart),svg},{script:observer})).result;
    const pass=async(chart,svg)=>{const r=await audit(chart,svg);assert.equal(r.status,'PASS',JSON.stringify(r.errors));return r;};
    const bump=(svg,id,attr,delta)=>{const re=new RegExp(`(id="${id}"[^>]*? ${attr}=")(-?[\\d.]+)`);assert.ok(re.test(svg),id);return svg.replace(re,(m,head,x)=>head+(Number(x)+delta));};
    const known={...erased,series:[{frequencies:[1,5,8,4,3,5,2]}],classSums:undefined};
    // erased classes: no bar, no vertex, the polygon in two pieces
    let svg=await compose(erased,30);
    let r=await pass(erased,svg);assert.deepEqual(r.observed.hidden,[[3,4]]);
    assert.ok(!/id="bar-s0-3"|id="bar-s0-4"|id="vertex-s0-4"|id="vertex-s0-5"/.test(svg));
    assert.equal((svg.match(/id="polygon-s0/g)||[]).length,2);
    const wrongPlan=(await audit(known,svg)).errors;// the SVG has two polygon pieces and five bars where the plan says one piece and seven bars
    assert.ok(wrongPlan.includes('SC_POLYGON_COUNT:0')&&wrongPlan.includes('SC_BAR_COUNT'));
    const knownSvg=await compose(known,31);
    assert.ok(has(await audit(erased,knownSvg),'SC_BAR_HIDDEN_CLASS:3'));
    assert.ok(has(await audit(erased,knownSvg),'SC_POLYGON_VERTEX_COUNT:0'));
    // class-sum brackets: the classes they span, their text and their place
    const shifted=svg.replace(/(id="class-sum-0"[^>]*points=")([^"]*)"/,(m,head,pts)=>head+pts.split(' ').map(p=>{const [x,y]=p.split(',');return (Number(x)+60)+','+y;}).join(' ')+'"');
    assert.ok(has(await audit(erased,shifted),'SC_CLASS_SUM_SPAN:0-0-2'));
    const text=(from,to)=>svg.replace(new RegExp(`(id="class-sum-0-label"[^>]*data-text=")${from}`),(m,head)=>head+to);
    assert.ok(has(await audit(erased,text('14명','15명')),'SC_CLASS_SUM_LABEL_VALUE:0-0-2'));
    assert.ok(has(await audit(erased,text('14명','14개')),'SC_CLASS_SUM_LABEL_VALUE:0-0-2'));
    assert.ok(has(await audit({...erased,classSums:[{from:0,to:2,unit:'명'},erased.classSums[1]]},svg),'SC_CLASS_SUM_LABEL_UNEXPECTED:0-0-2'));
    assert.ok(has(await audit({...erased,classSums:[{from:0,to:1,label:'6',unit:'명'},erased.classSums[1]]},svg),'SC_CLASS_SUM_SET_MISMATCH'));
    const raised=svg.replace(/(id="class-sum-1"[^>]*points=")([^"]*)"/,(m,head,pts)=>head+pts.split(' ').map(p=>{const [x,y]=p.split(',');return x+','+(Number(y)-30);}).join(' ')+'"');
    assert.ok(has(await audit(erased,raised),'SC_CLASS_SUM_NOT_BELOW:0-3-4'));
    // restored bars (dashed), tones, the asked value left out, the sum of the three tinted classes
    svg=await compose(restoredHist,32);
    await pass(restoredHist,svg);
    assert.equal((svg.match(/stroke-dasharray="5 3"/g)||[]).length,2);
    assert.ok(!/id="value-1"/.test(svg));assert.ok(/id="value-2"/.test(svg));
    assert.ok(has(await audit({...restoredHist,restoredClasses:[1]},svg),'SC_BAR_RESTORED:2'));
    assert.ok(has(await audit({...restoredHist,restoredClasses:[1,3]},svg),'SC_BAR_RESTORED:3'));
    assert.ok(has(await audit({...restoredHist,highlightClasses:[{class:2,tone:2},3,4]},svg),'SC_BAR_HIGHLIGHT:2'));
    assert.ok(has(await audit({...restoredHist,highlightClasses:[1,3,4]},svg),'SC_BAR_HIGHLIGHT:1'));
    assert.ok(has(await audit({...restoredHist,hideValues:undefined},svg),'SC_VALUE_LABEL_MISSING:1'));
    assert.ok(has(await audit({...restoredHist,hideValues:[1,3]},svg),'SC_VALUE_LABEL_UNEXPECTED:3'));
    assert.ok(has(await audit({...restoredHist,showRestoredValues:false},svg),'SC_VALUE_LABEL_UNEXPECTED:2'));
    assert.ok(has(await audit(restoredHist,svg.replace('data-restored="1"','data-restored="0"')),'SC_BAR_RESTORED'));
    // two polygons: the points of both series ringed at the highlighted classes, B's bracket dashed
    svg=await compose(marked,33);
    r=await pass(marked,svg);assert.deepEqual(r.observed.marks,[[0,3,1],[0,4,1],[1,3,1],[1,4,1]]);
    assert.ok(has(await audit(marked,bump(svg,'mark-s1-c4','cx',61)),'SC_MARK_NOT_ON_POINT:1:4'));
    assert.ok(has(await audit(marked,bump(svg,'mark-s0-c3','cy',-30)),'SC_MARK_NOT_ON_POINT:0:3'));
    assert.ok(has(await audit({...marked,highlightClasses:[2,3]},svg),'SC_MARK_SET_MISMATCH'));
    assert.ok(has(await audit({...marked,highlightClasses:[3,{class:4,tone:2}]},svg),'SC_MARK_STYLE:0:4'));
    assert.ok(has(await audit({...marked,highlightClasses:[3]},svg),'SC_MARK_SET_MISMATCH'));
    assert.ok(has(await audit({...marked,classSums:[{series:0,from:3,to:4,label:'4',unit:'명'}]},svg),'SC_CLASS_SUM_SET_MISMATCH'));
    assert.ok(has(await audit(marked,svg.replace(/(id="class-sum-0"[^>]*) stroke-dasharray="4 3"/,'$1')),'SC_CLASS_SUM_STYLE:1-3-4'));
    // all values on a histogram with its polygon: no label touches a polygon line, two tones with a bracket each
    svg=await compose(valued,34);
    await pass(valued,svg);
    assert.equal((svg.match(/fill="#8e8e8e"/g)||[]).length,1);assert.equal((svg.match(/fill="#b5b5b5"/g)||[]).length,3);
    assert.ok(has(await audit({...valued,highlightClasses:[{classes:[0,1,2],tone:1},5]},svg),'SC_BAR_HIGHLIGHT:5'));
    // a label slid onto its polygon vertex, or far from it, is caught
    const box=id=>{const m=new RegExp(`id="${id}"[^>]*data-box="([^"]*)"`).exec(svg);assert.ok(m,id);return m[1].split(',').map(Number);};
    const vx=Number(/id="vertex-s0-4"[^>]*cx="([\d.]+)" cy="([\d.]+)"/.exec(svg)[1]),vy=Number(/id="vertex-s0-4"[^>]*cx="([\d.]+)" cy="([\d.]+)"/.exec(svg)[2]);
    const [,,w3,h3]=box('value-3');
    // the labels the polygon would cross are moved off their default place; the one over the peak stays centred above its vertex
    const centreX=id=>{const [x,,w]=box(id);return x+w/2;},vertexX=k=>Number(new RegExp(`id="vertex-s0-${k}"[^>]*cx="([\\d.]+)"`).exec(svg)[1]);
    for(const i of [1,3])assert.ok(Math.abs(centreX(`value-${i}`)-vertexX(i+1))<.01,`value-${i} stays above its vertex`);
    for(const i of [0,2,4,5])assert.ok(Math.abs(centreX(`value-${i}`)-vertexX(i+1))>5,`value-${i} is moved off the polygon`);
    const moved=(x,y)=>svg.replace(/(id="value-3"[^>]*data-box=")[^"]*"/,`$1${x},${y},${w3},${h3}"`);
    assert.ok(has(await audit(valued,moved(vx-w3/2,vy-h3/2)),'SC_VALUE_LABEL_TOUCHES_LINE:3'));
    assert.ok(has(await audit(valued,moved(vx+90,vy-90)),'SC_VALUE_LABEL_FAR_FROM_POINT:3'));
    assert.ok(has(await audit(valued,svg.replace(/(id="value-3"[^>]*data-tex="\\displaystyle )12/,(m,head)=>head+'13')),'SC_VALUE_LABEL_VALUE:3'));
    // one point ringed, its value written beside it (the label is moved off the polygon line when the place above is taken)
    svg=await compose(ringed,35);
    r=await pass(ringed,svg);assert.deepEqual(r.observed.marks,[[0,4,1]]);
    assert.ok(has(await audit({...ringed,highlightPoints:[{class:4}]},svg),'SC_VALUE_LABELS_UNEXPECTED'));
    assert.ok(has(await audit({...ringed,highlightPoints:[{class:3,showValue:true}]},svg),'SC_MARK_SET_MISMATCH'));
    // a bars-only histogram without any new field keeps its labels centred above the bars (the old default place)
    const plain={kind:'HISTOGRAM',boundaries:['30','35','40','45','50','55'],series:[{frequencies:[3,6,9,5,2]}],showValues:true,highlightClasses:[2]};
    svg=await compose(plain,36);
    await pass(plain,svg);// the observer insists on the centred-above place for a bars-only chart
  }finally{await browser.close();}
});
test('the observer passes order numbers above the circled leaves and catches a wrong number, a missing one and a number over the wrong circle',async()=>{
  const browser=await launchBrowser();
  try{
    const values=[2,2,3,3,3,4,10,10,11,11,12,12,12,13,22,23,23,24,31,42];
    const chart={kind:'STEM_LEAF',title:'대출한 책의 수',unitText:'권',values,marks:[{ranks:[11,12,13,14,15,16,17,18,19,20]}],rankLabels:'FROM_LARGEST',classGroups:[{from:'12',to:'14',label:'4'},{from:'20',to:'30',label:'4'}]};
    const composed=await composeStatChartFigure({plan:plan(chart),model:solveStatChart(chart),identity:assetIdentity('26_테스트|37','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:policy,browser});
    assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
    assertAccessibleNames(composed.svg);
    assert.equal(composed.staticAudit.status,'PASS');assert.equal(composed.renderedLayout.status,'PASS');
    const svg=composed.svg,audit=async(c,text)=>(await pythonWorker({chart:JSON.parse(JSON.stringify(c)),svg:text},{script:observer})).result;
    const ok=await audit(chart,svg);assert.equal(ok.status,'PASS',JSON.stringify(ok.errors));
    assert.deepEqual([...svg.matchAll(/id="mark-g0-r(\d+)-order"[^>]*data-order="(\d+)"/g)].map(m=>[Number(m[1]),Number(m[2])]),[11,12,13,14,15,16,17,18,19,20].map(r=>[r,21-r]));
    assert.ok(has(await audit({...chart,rankLabels:'FROM_SMALLEST'},svg),'SC_RANK_LABEL_VALUE'));
    assert.ok(has(await audit({...chart,rankLabels:undefined},svg),'SC_RANK_LABELS_UNEXPECTED'));
    assert.ok(has(await audit({...chart,marks:[{ranks:[12,13,14,15,16,17,18,19,20]}]},svg),'SC_MARK_SET_MISMATCH'));
    assert.ok(has(await audit(chart,svg.replace(/(id="mark-g0-r15-order"[^>]*data-tex=")6"/,(m,head)=>head+'7"')),'SC_RANK_LABEL_VALUE:15'));
    assert.ok(has(await audit(chart,svg.replace(/(id="mark-g0-r15-order"[^>]*data-order=")6"/,(m,head)=>head+'7"')),'SC_RANK_LABEL_VALUE:15'));
    assert.ok(has(await audit(chart,svg.replace(/(id="mark-g0-r15-order"[^>]*data-box=")([\d.]+)/,(m,head,x)=>head+(Number(x)+24))),'SC_RANK_LABEL_NOT_CENTRED:15'));
    assert.ok(has(await audit(chart,svg.replace(/(id="mark-g0-r15-order"[^>]*data-box="[\d.]+,)([\d.]+)/,(m,head,y)=>head+(Number(y)+25))),'SC_RANK_LABEL_NOT_ABOVE:15'));
    assert.ok(has(await audit(chart,svg.replace(/(id="mark-g0-r15-order"[^>]*data-rank=")15"/,(m,head)=>head+'99"')),'SC_RANK_LABEL_SET_MISMATCH'));
  }finally{await browser.close();}
});

test('render-plan routes a stat-chart plan and reports an unfaithful chart at its stage with the engine code',async()=>{
  const out=fs.mkdtempSync(path.join(os.tmpdir(),'stat-chart-'));
  const r=await renderPlan({item:{sourcePath:'archive/exams/test-exam.js',ordinal:3,dir:'t'},plan:plan({...hist,boundaries:['20','25','31','35']}),outDir:out});
  assert.equal(r.status,'FAILED');assert.equal(r.stage,'stat-chart');assert.equal(r.capability,FIGURE_CAPABILITY);assert.match(r.detail,/STAT_CLASS_WIDTH_UNEQUAL/);
});
