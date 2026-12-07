// Chrome-using (composes solid figure panels): run with --test-concurrency=1.
import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {pythonWorker} from '../production/worker.mjs';
import {assetIdentity} from '../production/contracts.mjs';
import {compositePanels,compositePanelLayout,compositeStackSize,composeCompositeCandidate,isGridPanel,COMPOSITE_MAX_SOLID_GRID_PANELS} from '../production/composite-candidate-svg-v1.mjs';
import {solveSolidFigure,expandSolidFigure,solidFigureSpec,figurePanelSize,figureFrame,project,composeSolidFigurePanel,edgeRuns,lengthTex,labelNumber,countedEdges,circled,GRID_PANEL_WIDTH,FACE_SYMBOL,isFormulaLabel,formulaTex} from '../production/solid-figure-v1.mjs';
import {typesetter} from '../production/typography.mjs';

const observer=fileURLToPath(new URL('../production/solid_figure_observer_worker.py',import.meta.url));
const code=expected=>error=>String(error.message).startsWith(expected);
const policy={baseFontPx:20,displayScale:1,fontFloorCssPx:11};
const meta={caption:'c',sourceConditions:[{id:'c1',condition:'c',mappedTo:'solids'}],newVisualInformation:['n']};
const figure=over=>({capability:'solid-figure-v1',...over,...meta});
const cuboid=(over={})=>({kind:'PRISM',base:{kind:'RECT',width:4,depth:3},height:2,names:{base:'FGHE',top:'BCDA'},...over});
const identity=assetIdentity('solid-fixture|1','SOLUTION_VISUAL','decisive-relation');
const audit=async(plan,svg)=>{const r=await pythonWorker({solidFigure:plan,svg},{script:observer,timeoutMs:30000});assert.equal(r.status,'OK');return r.result;};
const panel=async plan=>{const model=solveSolidFigure(plan);return composeSolidFigurePanel({plan,model,identity,typographyPolicy:policy});};
const hiddenEdges=solid=>solid.runs.flatMap(e=>e.runs.filter(r=>r.hidden).map(()=>solid.vertices[e.a].name+solid.vertices[e.b].name)).sort();

test('a cuboid shows 9 edges and hides the 3 at its back-bottom-left corner; a pyramid hides what its base hides',()=>{
  const m=solveSolidFigure(figure({solids:[cuboid()]}));
  const solid=m.solids[0];
  assert.equal(solid.edges.length,12);
  assert.deepEqual(hiddenEdges(solid),['EA','FE','HE']);// an edge is named by its two vertices in index order
  assert.equal(hiddenEdges(solid).length,3);
  assert.ok(hiddenEdges(solid).every(name=>name.includes('E')));
  // every edge is one whole solid or hidden run for a convex solid
  assert.ok(solid.runs.every(e=>e.runs.length===1));
  const pyramid=solveSolidFigure(figure({solids:[{kind:'PYRAMID',base:{kind:'RECT',width:5,depth:5},height:9,names:'ABCDE'}]}));
  assert.deepEqual(hiddenEdges(pyramid.solids[0]),['AD','CD','DE']);
});
test('a prism over a trapezoid in the front plane hides the three edges at its far corner',()=>{
  const m=solveSolidFigure(figure({solids:[{kind:'PRISM',base:{kind:'POLYGON',plane:'XZ',points:[[0,0],[6,0],[4,4],[0,4]]},height:3,names:{base:'FGCB',top:'EHDA'}}]}));
  assert.equal(m.solids[0].edges.length,12);
  assert.deepEqual(hiddenEdges(m.solids[0]),['EA','EH','FE']);
});
test('a non-convex prism (L-shaped base) gets partial hiding from the depth test, never from face normals alone',()=>{
  const l=solveSolidFigure(figure({solids:[{kind:'PRISM',base:{kind:'POLYGON',points:[[0,0],[4,0],[4,2],[2,2],[2,4],[0,4]]},height:2,names:'ABCDEFGHIJKL'}]}));
  const solid=l.solids[0];
  assert.equal(solid.edges.length,18);
  assert.ok(hiddenEdges(solid).length>=3);
  assert.equal(edgeRuns(solid).length,18);
});
test('the frustum of a cone and the cone have tangent silhouettes: model builds and the panel is sized',()=>{
  for(const [solids,dims] of [[[{kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4}],[{height:true}]],[[{kind:'CYLINDER',radius:4,height:10}],[{height:true}]],[[{kind:'CONE',radius:4,height:6},{kind:'SPHERE',radius:2}],[{solid:'s1',height:true}]],[[{kind:'HEMISPHERE',radius:3}],[{radius:'center'}]]]){
    const model=solveSolidFigure(figure({solids,dims}));
    const size=figurePanelSize(model);
    assert.equal(size.width,480);assert.ok(size.height>150&&size.height<420);
  }
});
test('round rim arcs split where a tapered side or attached solid changes visibility',async()=>{
  const plans=[
    figure({unit:'cm',solids:[{id:'s1',kind:'CONE_FRUSTUM',radius:14,topRadius:10,height:7}],section:{kind:'AXIAL'},dims:[{radius:'top',label:'r'},{radius:'bottom',label:'r+4'},{height:true}]}),
    figure({unit:'cm',solids:[{kind:'CONE_FRUSTUM',radius:8,topRadius:4,height:3}],dims:[{radius:'bottom'},{radius:'top',label:'r'},{height:true,side:'RIGHT'},{slant:true}]}),
    figure({unit:'cm',solids:[{id:'s1',kind:'CONE',radius:3,height:3,orientation:'APEX_DOWN'},{id:'s2',kind:'CYLINDER',radius:3,height:6,on:'s1'},{id:'s3',kind:'CONE',radius:3,height:4,on:'s2'}],dims:[{solid:'s1',height:true},{solid:'s2',height:true},{solid:'s3',height:true},{solid:'s2',radius:'bottom'}]}),
    figure({unit:'cm',solids:[{id:'s1',kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4},{id:'s2',kind:'CYLINDER',radius:3,height:6,on:'s1'},{id:'s3',kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4,orientation:'APEX_DOWN',on:'s2'}],solidCaption:{text:'원뿔대 두 개와 원기둥'},dims:[{solid:'s1',radius:'bottom'},{solid:'s1',radius:'top'},{solid:'s2',height:true}]})
  ];
  for(const [i,plan] of plans.entries()){
    const composed=await panel(plan);
    assert.equal(composed.status,'COMPOSED',`case ${i+1}: ${JSON.stringify(composed.detail)}`);
    assert.equal(composed.staticAudit.status,'PASS',`case ${i+1}: ${JSON.stringify(composed.staticAudit.errors)}`);
  }
  const frustum=await panel(plans[0]);
  const visibility=[...frustum.svg.matchAll(/<path id="s1-base-back-vis-\d+"[^>]*data-vis="(hidden|solid)"/g)].map(match=>match[1]);
  assert.deepEqual(visibility,['hidden','solid','hidden']);
});
test('lengths are written exactly and numeric labels are read back',()=>{
  assert.equal(lengthTex(5),'5');assert.equal(lengthTex(7.5),'7.5');assert.equal(lengthTex(5*Math.SQRT2),'5\\sqrt{2}');assert.equal(lengthTex(Math.sqrt(3)),'\\sqrt{3}');
  assert.equal(lengthTex(10/3),'\\frac{10}{3}');assert.equal(lengthTex(8*Math.PI),'8\\pi');assert.equal(lengthTex(Math.PI),'\\pi');
  assert.equal(lengthTex(Math.E),null);
  assert.ok(Math.abs(labelNumber('5\\sqrt{3}\\,\\mathrm{cm}')-5*Math.sqrt(3))<1e-12);
  assert.equal(labelNumber('2\\pi r'),null);assert.equal(labelNumber('144^\\circ'),144);
});
test('the engine refuses what it cannot draw with explicit codes',()=>{
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'TORUS',radius:1}]})),code('SOLID_KIND_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:-1,height:2}]})),code('SOLID_PARAM_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CONE_FRUSTUM',radius:3,topRadius:3,height:2}]})),code('SOLID_FRUSTUM_TOP_NOT_SMALLER'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid({names:{base:'ABCD',top:'ABCD'}})]})),code('SOLID_NAME_DUPLICATE'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'PRISM',base:{kind:'POLYGON',points:[[0,0],[2,2],[2,0],[0,2]]},height:1}]})),code('SOLID_BASE_NOT_SIMPLE'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'PYRAMID',base:{kind:'POLYGON',points:[[0,0],[4,0],[4,2],[2,2],[2,4],[0,4]]},height:2}]})),code('SOLID_BASE_NOT_CONVEX'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid(),cuboid({names:'ABCDEFGH'}),cuboid({names:'IJKLMNOP'}),cuboid({names:'QRSTUVWX'})]})),code('SOLID_COUNT_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],dims:[{edge:'AG'}]})),code('SOLID_DIM_SEGMENT_NOT_DRAWN'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],dims:[{edge:'FG',label:'5'}]})),code('SOLID_DIM_VALUE_MISMATCH'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],dims:[{edge:'ZZ'}]})),code('SOLID_NAME_UNKNOWN'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],highlights:[{polygon:['A','B','G']}]})),code('SOLID_HIGHLIGHT_EDGE_NOT_DRAWN'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:1,height:2}],dims:[{slant:true}]})),code('SOLID_DIMS_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'SPHERE',radius:1}],section:{kind:'AXIAL'}})),code('SOLID_SECTION_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure({capability:'solid-figure-v1',...meta}),code('SOLID_PLAN_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:1,height:2}]})),code('SOLID_FIGURE_NEEDS_A_LABEL'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],unit:'furlong'})),code('SOLID_UNIT_INVALID'));
});
const cubeNet=(joins,over={})=>figure({net:{solid:{kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:2,names:'........'},root:'side0',joins,dims:[{face:'side0',edge:0}],...over}});
test('a net is the solid unfolded along a tree of faces; bad trees and overlapping layouts are refused',()=>{
  const ok=cubeNet([['side0','side1'],['side1','side2'],['side2','side3'],['side1','top'],['side3','bottom']]);
  const m=solveSolidFigure(ok);
  assert.equal(m.faces.length,6);
  // all six faces are unit squares of side 2 in the net
  for(const face of m.faces){const [a,b]=[face.poly[0],face.poly[1]];assert.ok(Math.abs(Math.hypot(a[0]-b[0],a[1]-b[1])-2)<1e-5);}
  assert.throws(()=>solveSolidFigure(cubeNet([['side0','side1'],['side1','side2'],['side2','side3'],['side1','top']])),code('SOLID_NET_NOT_A_TREE'));
  assert.throws(()=>solveSolidFigure(cubeNet([['side0','side1'],['side1','side2'],['side2','side3'],['side0','top'],['top','bottom']])),code('SOLID_NET_FACES_NOT_ADJACENT'));
  // a convex solid unfolds without overlap along every tree; a non-convex prism can fold a face back onto another
  const lPrism={kind:'PRISM',base:{kind:'POLYGON',points:[[0,0],[6,0],[6,1],[1,1],[1,6],[0,6]]},height:1,names:'ABCDEFGHIJKL'};
  assert.throws(()=>solveSolidFigure(figure({net:{solid:lPrism,root:'side0',dims:[{face:'side0',edge:0}],
    joins:[['side0','side1'],['side1','side2'],['side2','side3'],['side2','bottom'],['side3','side4'],['side0','top'],['side4','side5']]}})),code('SOLID_NET_FACES_OVERLAP'));
  assert.throws(()=>solveSolidFigure(cubeNet([['nope','side1'],['side1','side2'],['side2','side3'],['side1','top'],['side3','bottom']])),code('SOLID_NET_FACE_UNKNOWN'));
  assert.throws(()=>solveSolidFigure(figure({net:{kind:'PRISM'}})),code('SOLID_NET_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure(figure({net:{kind:'CONE',radius:5,slant:4}})),code('SOLID_CONE_SLANT_TOO_SHORT'));
});
test('the plan stands for a one-panel composite; the panel placement is checked',()=>{
  const expanded=expandSolidFigure(figure({solids:[cuboid()]}));
  assert.equal(expanded.capability,'composite-panels-v1');assert.equal(expanded.chain,'solid-figure-v1');
  assert.equal(compositePanels(expanded).length,1);
  assert.throws(()=>compositePanels({...expanded,panels:[...expanded.panels,...expanded.panels]}),error=>error.status==='COMPOSITE_PLAN_INVALID');
});

test('a composed cuboid passes its independent observer; hidden edges are dashed',async()=>{
  const plan=figure({solids:[cuboid()],dims:[{edge:'FG'},{edge:'GH'},{edge:'GC'}],unit:'cm'});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  assert.equal((composed.svg.match(/data-vis="hidden"/g)||[]).length>=3,true);
  assert.match(composed.svg,/data-solid-figure="solid-figure-v1"/);
});
test('a pyramid height keeps its dashed axis inside and moves the dimension line (and length) outside the silhouette',async()=>{
  const plan=figure({unit:'cm',solids:[{kind:'PYRAMID',base:{kind:'RECT',width:5,depth:5},height:9,names:'ABCDE'}],dims:[{edge:'AB'},{height:true}]});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  const axis=svg.match(/<line id="dim-2-axis"[^>]*\/>/)[0];
  assert.match(axis,/data-role="height-axis"/);assert.match(axis,/data-vis="hidden"/);
  const line=svg.match(/<line id="dim-2-line"[^>]*\/>/)[0];
  assert.match(line,/data-role="dim-line"/);assert.match(line,/data-vis="solid"/);
  const x=Number(/x1="([\d.]+)"/.exec(line)[1]);
  const edgeXs=[...svg.matchAll(/<line [^>]*data-edge="[A-Z]{2}"[^>]*x1="([\d.]+)"[^>]*x2="([\d.]+)"/g)].flatMap(m=>[Number(m[1]),Number(m[2])]);
  assert.ok(x<Math.min(...edgeXs)-6,`dimension line ${x} is left of the silhouette ${Math.min(...edgeXs)}`);
  assert.equal((await audit(plan,svg)).status,'PASS');
});

test('primed vertex names (A′) are solved, drawn and read back by the observer',async()=>{
  const plan=figure({unit:'cm',solids:[{kind:'PYRAMID',base:{kind:'POLYGON',points:[[0,0],[6,0],[4,3]]},height:5,names:'A′B′C′V′'}],dims:[{from:'A′',to:'B′'}]});
  const model=solveSolidFigure(plan);
  assert.deepEqual(model.solids[0].vertices.map(v=>v.name),['A′','B′','C′','V′']);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  assert.match(composed.svg,/data-value="V′"/u);
  assert.equal((await audit(plan,composed.svg)).status,'PASS');
});

test('tamper: a hidden edge drawn solid, a visible edge drawn dashed, a moved vertex and a wrong label each fail the observer',async()=>{
  const plan=figure({solids:[cuboid()],dims:[{edge:'FG'}]});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED');
  const svg=composed.svg;
  assert.equal((await audit(plan,svg)).status,'PASS');
  // 1. the dashed back-bottom edge E-F drawn solid
  const hidden=svg.match(/<line [^>]*data-edge="FE"[^>]*\/>/)[0];
  const solidEdge=hidden.replace(/ stroke-dasharray="[^"]*"/,'').replace('data-vis="hidden"','data-vis="solid"');
  const r1=await audit(plan,svg.replace(hidden,solidEdge));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_EDGE_VISIBILITY_MISMATCH:FE')),JSON.stringify(r1.errors));
  // 2. only the dash attribute changed (the data attribute still says solid)
  const front=svg.match(/<line [^>]*data-edge="FG"[^>]*\/>/)[0];
  const r2=await audit(plan,svg.replace(front,front.replace('stroke="#111"','stroke="#111" stroke-dasharray="5 4"')));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_EDGE_VISIBILITY_MISMATCH:FG')||e.startsWith('SOLID_VIS_ATTRIBUTE_INCONSISTENT:FG')));
  // 3. a vertex moved: the top front edge B-C shifted down by 6 px
  const top=svg.match(/<line [^>]*data-edge="BC"[^>]*\/>/)[0];
  const moved=top.replace(/y1="([\d.]+)"/,(m,v)=>`y1="${Number(v)+6}"`);
  const r3=await audit(plan,svg.replace(top,moved));
  assert.equal(r3.status,'FAIL');assert.ok(r3.errors.length>0);
  // 4. a dimension label that no longer matches the edge length
  const r4=await audit(plan,svg.replace('data-tex="4"','data-tex="5"'));
  assert.equal(r4.status,'FAIL');assert.ok(r4.errors.some(e=>e.startsWith('SOLID_DIM_VALUE_MISMATCH')),JSON.stringify(r4.errors));
});
test('a cylinder with its axial section and a cone frustum pass; tamper: a flattened ellipse and a non-tangent silhouette fail',async()=>{
  const plan=figure({unit:'cm',solids:[{kind:'CYLINDER',radius:4,height:10}],section:{kind:'AXIAL'},dims:[{radius:'bottom'},{height:true}]});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  const arc=svg.match(/<path id="s1-top-back"[^>]*\/>/)[0];
  const flat=arc.replace(/ d="M ([\d.]+) ([\d.]+) A ([\d.]+) ([\d.]+)/,(m,x,y,rx,ry)=>` d="M ${x} ${y} A ${rx} ${Number(ry)*1.6}`);
  const r1=await audit(plan,svg.replace(arc,flat));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_ELLIPSE_AXES_MISMATCH')),JSON.stringify(r1.errors));
  // the back half of the base ellipse drawn solid
  const back=svg.match(/<path id="s1-base-back"[^>]*\/>/)[0];
  const r2=await audit(plan,svg.replace(back,back.replace(/ stroke-dasharray="[^"]*"/,'').replace('data-vis="hidden"','data-vis="solid"')));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_EDGE_VISIBILITY_MISMATCH')),JSON.stringify(r2.errors));
  const fr=await panel(figure({solids:[{kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4}],dims:[{slant:true}]}));
  assert.equal(fr.status,'COMPOSED',JSON.stringify(fr.detail));
  const side=fr.svg.match(/<line id="s1-side-right"[^>]*\/>/)[0];
  const skew=side.replace(/x2="([\d.]+)"/,(m,v)=>`x2="${Number(v)+7}"`);
  const r3=await audit(figure({solids:[{kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4}],dims:[{slant:true}]}),fr.svg.replace(side,skew));
  assert.equal(r3.status,'FAIL');assert.ok(r3.errors.some(e=>e.startsWith('SOLID_SILHOUETTE')),JSON.stringify(r3.errors));
});
test('a cuboid net passes; tamper: one net side stretched breaks congruence and the shared edge',async()=>{
  const plan=figure({net:{solid:{kind:'PRISM',base:{kind:'RECT',width:2,depth:3},height:4,names:'........'},root:'side0',joins:[['side0','side1'],['side1','side2'],['side2','side3'],['side1','top'],['side3','bottom']],
    corners:{side0:['B','C','N','A'],side1:['C','D','K','N'],side2:['D','E','J','K'],side3:['E','H','I','J'],top:['M','N','K','L'],bottom:['E','F','G','H']},dims:[{face:'side1',edge:0}]}});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  const face=svg.match(/<polygon id="net-face-side2"[^>]*\/>/)[0];
  const stretched=face.replace(/points="([^"]+)"/,(m,pts)=>{const p=pts.split(' ');const [x,y]=p[1].split(',');p[1]=`${Number(x)+9},${y}`;return `points="${p.join(' ')}"`;});
  const r1=await audit(plan,svg.replace(face,stretched));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_NET_FACE_NOT_CONGRUENT')||e.startsWith('SOLID_NET_JOIN_EDGE_MISMATCH')),JSON.stringify(r1.errors));
  // a fold edge drawn solid
  const fold=svg.match(/<line id="net-edge-side1-1"[^>]*\/>/)?.[0];
  assert.ok(fold,'a fold edge exists');
  const r2=await audit(plan,svg.replace(fold,fold.replace(/ stroke-dasharray="[^"]*"/,'')));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_NET_EDGE_STYLE_MISMATCH')),JSON.stringify(r2.errors));
});
test('cylinder and cone nets pass and a wrong sector angle fails',async()=>{
  const cyl=figure({net:{kind:'CYLINDER',radius:3,height:5,dims:[{part:'rect-width',label:'2\\pi r'},{part:'rect-height',label:'h'}]}});
  const c1=await panel(cyl);
  assert.equal(c1.status,'COMPOSED',JSON.stringify(c1.detail));assert.equal(c1.staticAudit.status,'PASS',JSON.stringify(c1.staticAudit.errors));
  const cone=figure({unit:'cm',net:{kind:'CONE',radius:8,slant:20,dims:[{part:'slant'},{part:'arc'},{part:'angle'}]}});
  const c2=await panel(cone);
  assert.equal(c2.status,'COMPOSED',JSON.stringify(c2.detail));assert.equal(c2.staticAudit.status,'PASS',JSON.stringify(c2.staticAudit.errors));
  const sector=c2.svg.match(/<path id="net-sector"[^>]*\/>/)[0];
  const wrong=sector.replace(/ d="M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+)/,(m,a,b,x,y)=>` d="M ${a} ${b} L ${Number(x)-20} ${y}`);
  const r=await audit(cone,c2.svg.replace(sector,wrong));
  assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith('SOLID_NET_SECTOR')||e.startsWith('SOLID_NET_ARC')),JSON.stringify(r.errors));
});
test('spec is deterministic and bound to its model',()=>{
  const plan=figure({solids:[cuboid()],dims:[{edge:'FG'}]});
  const model=solveSolidFigure(plan);
  assert.deepEqual(solidFigureSpec(plan,model),solidFigureSpec(plan,solveSolidFigure(plan)));
  const other=solveSolidFigure(figure({solids:[cuboid({height:3})]}));
  assert.throws(()=>solidFigureSpec(plan,other),code('SOLID_MODEL_MISMATCH'));
});

test('an apex-down cone holds a liquid level: the smaller vessel is filled and its two heights and radii are labelled',async()=>{
  const plan=figure({solids:[{kind:'CONE',radius:3,height:9,orientation:'APEX_DOWN'}],section:{kind:'LEVEL',at:'1/3'},
    dims:[{radius:'top',label:'r'},{radius:'level',label:'\\frac{1}{3}r'},{height:true,label:'h'},{level:true,label:'\\frac{1}{3}h'}]});
  const m=solveSolidFigure(plan);
  assert.equal(m.solids[0].r0,0);assert.equal(m.solids[0].r1,3);
  assert.deepEqual(m.section,{solid:'s1',kind:'LEVEL',at:'1/3',z:3,r:1});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/data-role="liquid-region"/);assert.match(svg,/data-role="liquid-edge"/);
  assert.match(svg,/data-dim="dim-2" data-kind="RADIUS"/);assert.match(svg,/data-dim="dim-3" data-kind="HEIGHT"/);
  assert.equal((await audit(plan,svg)).status,'PASS');
  // tamper: one boundary point of the filled liquid moves
  const liquid=svg.match(/<polygon id="s1-liquid"[^>]*\/>/)[0];
  const moved=liquid.replace(/points="([^"]+)"/,(all,pts)=>{const p=pts.split(' ');const [x,y]=p[3].split(',');p[3]=`${Number(x)+7},${Number(y)+5}`;return `points="${p.join(' ')}"`;});
  const r1=await audit(plan,svg.replace(liquid,moved));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_LIQUID_REGION_MISMATCH')),JSON.stringify(r1.errors));
  // tamper: the level ellipse flattened
  const ellipse=svg.match(/<ellipse id="level-s1"[^>]*\/>/)[0];
  const flat=ellipse.replace(/ ry="([\d.]+)"/,(a,v)=>` ry="${Number(v)*1.8}"`);
  const r2=await audit(plan,svg.replace(ellipse,flat));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_LEVEL_ELLIPSE_MISMATCH')));
});
test('a cone cut by a level plane labels the height below and above the section and the section radius exactly',async()=>{
  const plan=figure({unit:'cm',solids:[{kind:'CONE',radius:10,height:18}],section:{kind:'LEVEL',at:'1/3'},
    dims:[{radius:'bottom'},{level:true},{level:'top'},{radius:'level'}]});
  const m=solveSolidFigure(plan);
  assert.equal(m.section.z,6);assert.ok(Math.abs(m.section.r-20/3)<1e-5);
  assert.deepEqual(m.dims.map(d=>d.type),['RADIUS','LEVEL','LEVEL','RADIUS']);
  assert.equal(m.dims[1].side,'BOTTOM');assert.equal(m.dims[1].value,6);
  assert.equal(m.dims[2].side,'TOP');assert.equal(m.dims[2].value,12);
  assert.equal(m.dims[3].tex,'\\frac{20}{3}\\,\\mathrm{cm}');
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/data-dim="dim-2" data-kind="LEVEL"/);assert.match(svg,/data-dim="dim-3" data-kind="LEVEL"/);
  assert.equal((await audit(plan,svg)).status,'PASS');
  // tamper: the dimension line above the section is shortened so it no longer reaches the apex
  const top=svg.match(/<line [^>]*data-dim="dim-3" data-kind="LEVEL"[^>]*\/>/)[0];
  const cut=top.replace(/y1="([\d.]+)"/,(all,v)=>`y1="${Number(v)+9}"`);
  const r=await audit(plan,svg.replace(top,cut));
  assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith('SOLID_DIM_LINE_MISMATCH')),JSON.stringify(r.errors));
});
test('a sphere sits inscribed in a cylinder on the same axis; moving the inner curves off the axis fails',async()=>{
  const plan=figure({solids:[{id:'s1',kind:'CYLINDER',radius:3,height:6},{id:'s2',kind:'SPHERE',radius:3,inside:'s1'}],
    dims:[{solid:'s2',radius:'center',label:'r'},{solid:'s1',radius:'bottom',label:'r'},{solid:'s1',height:true,label:'2r'}]});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  const shift=(text,dx)=>text.replace(/<path ([^>]*data-solid="s2"[^>]*)>/g,(all,attrs)=>{
    const d=/ d="([^"]*)"/.exec(attrs)[1];
    const m=/^M (\S+) (\S+) A (\S+) (\S+) 0 (\d) (\d) (\S+) (\S+)$/.exec(d);
    if(!m)return all;
    return all.replace(d,`M ${Number(m[1])+dx} ${m[2]} A ${m[3]} ${m[4]} 0 ${m[5]} ${m[6]} ${Number(m[7])+dx} ${m[8]}`);
  });
  const moved=shift(svg,6);
  const r=await audit(plan,moved);
  assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith('SOLID_NEST_AXIS_MISMATCH')),JSON.stringify(r.errors));
});
test('marks on solids: a right angle, equal-length ticks and angle arcs are drawn and independently checked',async()=>{
  const plan=figure({solids:[cuboid()],segments:[{from:'E',to:'G'},{from:'E',to:'C'}],
    marks:{rightAngles:[{at:'G',refs:['E','C']}],equalLengths:[{count:1,segments:['AB','CD']}],angles:[{refs:['B','A','D'],arcs:2,value:90}]}});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/data-role="right-angle-mark"/);assert.match(svg,/data-role="equal-mark"/);assert.match(svg,/data-role="angle-mark"/);
  const ra=svg.match(/<polyline id="ra1"[^>]*\/>/)[0];
  const bent=ra.replace(/points="([^"]+)"/,(all,pts)=>{const p=pts.split(' ');const [x,y]=p[1].split(',');p[1]=`${Number(x)+4},${Number(y)+4}`;return `points="${p.join(' ')}"`;});
  const r1=await audit(plan,svg.replace(ra,bent));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_RIGHT_ANGLE')),JSON.stringify(r1.errors));
  const tick=svg.match(/<line id="eq1-AB-1"[^>]*\/>/)[0];
  const off=tick.replace(/ y1="([\d.]+)"/,(all,v)=>` y1="${Number(v)+5}"`);
  const r2=await audit(plan,svg.replace(tick,off));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_EQUAL_MARK')),JSON.stringify(r2.errors));
  const arc=svg.match(/<polyline id="an1-arc-2"[^>]*\/>/)[0];
  const bad=arc.replace(/points="([^"]+)"/,(all,pts)=>{const p=pts.split(' ');p.splice(6,1);return `points="${p.join(' ')}"`;});
  const r3=await audit(plan,svg.replace(arc,bad));
  assert.equal(r3.status,'FAIL');assert.ok(r3.errors.some(e=>e.startsWith('SOLID_ANGLE_MARK')),JSON.stringify(r3.errors));
  // the plan's facts are checked before drawing
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],marks:{rightAngles:[{at:'G',refs:['E','F']}]}})),code('SOLID_MARK_NOT_RIGHT_ANGLE'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],marks:{equalLengths:[{count:1,segments:['AB','CG']}]}})),code('SOLID_MARK_LENGTH_MISMATCH'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],marks:{equalLengths:[{count:1,segments:['AB','CD']},{count:1,segments:['EF','GH']}]}})),code('SOLID_MARK_GROUP_AMBIGUOUS'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],marks:{rightAngles:[{at:'G',refs:['E','C']}]}})),code('SOLID_MARK_RAY_NOT_DRAWN'));
});
test('the new capabilities refuse what they cannot draw with explicit codes',()=>{
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:1,height:2,orientation:'APEX_DOWN'}],dims:[{height:true}]})),code('SOLID_ORIENTATION_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CONE_FRUSTUM',radius:3,topRadius:2,height:2,orientation:'SIDEWAYS'}],dims:[{height:true}]})),code('SOLID_ORIENTATION_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'SPHERE',radius:2},{kind:'SPHERE',radius:1,inside:'s1'}],dims:[{radius:'center'}]})),code('SOLID_NEST_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{id:'s1',kind:'CYLINDER',radius:2,height:3},{id:'s2',kind:'SPHERE',radius:3,inside:'s1'}],dims:[{solid:'s2',radius:'center',label:'r'}]})),code('SOLID_NEST_DOES_NOT_FIT'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{id:'s1',kind:'CYLINDER',radius:4,height:4},{id:'s2',kind:'SPHERE',radius:1,inside:'s9'}],dims:[{solid:'s2',radius:'center',label:'r'}]})),code('SOLID_NEST_UNKNOWN'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CONE',radius:10,height:1,orientation:'APEX_DOWN'}],section:{kind:'LEVEL',at:'1/2'},dims:[{level:true}]})),code('SOLID_LEVEL_APEX_HIDDEN'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CONE',radius:3,height:9,orientation:'APEX_DOWN'}],dims:[{radius:'bottom'}]})),code('SOLID_DIMS_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],marks:{angles:[{refs:['B','A','D'],value:80}]}})),code('SOLID_MARK_ANGLE_MISMATCH'));
});

// --- E2: a net may tint faces and stress edges ------------------------------------------------------------------------------------------------
const cubeCorners={side0:['B','C','N','A'],side1:['C','D','K','N'],side2:['D','E','J','K'],side3:['E','H','I','J'],top:['M','N','K','L'],bottom:['E','F','G','H']};
const cubeJoins=[['side0','side1'],['side1','side2'],['side2','side3'],['side1','top'],['side3','bottom']];
const emphasisNet=(extra={},over={})=>figure({net:{solid:{kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:2,names:'........'},root:'side0',joins:cubeJoins,corners:cubeCorners,...extra},...over});
test('a net without highlights or segments has neither in its model nor in its SVG',async()=>{
  const plan=emphasisNet();
  const model=solveSolidFigure(plan);
  assert.equal('highlights' in model,false);assert.equal('segments' in model,false);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.doesNotMatch(composed.svg,/net-highlight|data-accent/);
});
test('net highlights tint named faces and net segments stress named edges; every tamper of the final SVG is read back',async()=>{
  const plan=emphasisNet({highlights:[{face:'side2'},{face:'top',fill:'MEDIUM'}],segments:[{from:'B',to:'C'},{face:'side1',edge:2,role:'REF'}]});
  const model=solveSolidFigure(plan);
  assert.deepEqual(model.highlights,[{face:'side2',fill:'LIGHT'},{face:'top',fill:'MEDIUM'}]);
  assert.deepEqual(model.segments,[{face:'side0',edge:0,role:'ACCENT',from:'B',to:'C'},{face:'side1',edge:2,role:'REF'}]);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.equal((svg.match(/data-role="net-highlight"/g)??[]).length,2);
  assert.equal((svg.match(/data-accent="ACCENT"/g)??[]).length,1);
  const fold=svg.match(/<line [^>]*data-accent="REF"[^>]*\/>/)?.[0];
  assert.ok(fold&&/stroke-dasharray/.test(fold),'a stressed fold edge stays dashed');
  assert.ok(svg.indexOf('data-role="net-highlight"')<svg.indexOf('data-role="net-edge"'),'the tint lies under every line');
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  // a tinted polygon that is another face
  const tint=svg.match(/<polygon id="net-highlight-side2"[^>]*\/>/)[0];
  const side0=svg.match(/<polygon id="net-face-side0"[^>]*points="([^"]+)"/)[1];
  await failing(svg.replace(tint,tint.replace(/points="[^"]+"/,`points="${side0}"`)),'SOLID_NET_HIGHLIGHT_FACE_MISMATCH');
  // a tint missing, an extra tint, a wrong strength
  const top=svg.match(/<g data-layer="20"><polygon id="net-highlight-top"[^>]*\/><\/g>/)[0];
  await failing(svg.replace(top,''),'SOLID_NET_HIGHLIGHT_SET_MISMATCH');
  const extra=`<g data-layer="20"><polygon id="net-highlight-bottom" data-role="net-highlight" data-face="bottom" data-fill="LIGHT" fill="#7fa6e8" fill-opacity="0.32" stroke="none" points="${svg.match(/<polygon id="net-face-bottom"[^>]*points="([^"]+)"/)[1]}"/></g>`;
  await failing(svg.replace(top,top+extra),'SOLID_NET_HIGHLIGHT_SET_MISMATCH');
  await failing(svg.replace(top,top.replace('fill-opacity="0.55"','fill-opacity="0.32"')),'SOLID_NET_HIGHLIGHT_FILL_MISMATCH');
  // the tint painted over the lines
  await failing(svg.replace(top,'').replace('</svg>',top+'</svg>'),'SOLID_NET_HIGHLIGHT_OVER_LINES');
  // another edge stressed, the planned edge not stressed, the wrong role
  const bc=svg.match(/<line [^>]*data-accent="ACCENT"[^>]*\/>/)[0];
  const plain=bc.replace(' data-accent="ACCENT"','').replace('stroke="#c0392b"','stroke="#111"').replace('stroke-width="2.4"','stroke-width="1.6"');
  await failing(svg.replace(bc,plain),'SOLID_NET_EMPHASIS_ROLE_MISMATCH');
  const other=svg.match(/<line id="net-edge-side0-2"[^>]*\/>/)[0];
  await failing(svg.replace(other,other.replace('stroke="#111"','stroke="#c0392b"').replace('stroke-width="1.6"','stroke-width="2.4"').replace(' fill="none"',' data-accent="ACCENT" fill="none"')),'SOLID_NET_EMPHASIS_UNEXPECTED');
  await failing(svg.replace(bc,bc.replace('stroke="#c0392b"','stroke="#111"').replace(' data-accent="ACCENT"',' data-accent="REF"')),'SOLID_NET_EMPHASIS_ROLE_MISMATCH');
  // a stressed look without its attribute
  await failing(svg.replace(bc,bc.replace(' data-accent="ACCENT"','')),'SOLID_NET_ACCENT_ATTRIBUTE_INCONSISTENT');
});
test('a corner-name edge on a fold is the same edge as its face and index; a segment is not repeated',()=>{
  const byName=solveSolidFigure(emphasisNet({segments:[{from:'N',to:'C'}]})).segments[0];
  assert.equal(byName.face,'side0');assert.equal(byName.edge,1);// the first face, in face order, that lists the fold
  assert.throws(()=>solveSolidFigure(emphasisNet({segments:[{face:'side0',edge:1},{face:'side1',edge:3}]})),code('SOLID_NET_SEGMENT_DUPLICATE'));
  assert.throws(()=>solveSolidFigure(emphasisNet({segments:[{from:'B',to:'C'},{from:'C',to:'B'}]})),code('SOLID_NET_SEGMENT_DUPLICATE'));
});
test('net highlights and segments are refused with explicit codes',()=>{
  const bad=(extra,expected)=>assert.throws(()=>solveSolidFigure(emphasisNet(extra)),code(expected),expected);
  bad({highlights:[{face:'nope'}]},'SOLID_NET_FACE_UNKNOWN');
  bad({highlights:[{face:'top',fill:'DARK'}]},'SOLID_NET_HIGHLIGHT_INVALID');
  bad({highlights:[{face:'top'},{face:'top'}]},'SOLID_NET_HIGHLIGHT_INVALID');
  bad({highlights:[]},'SOLID_NET_HIGHLIGHT_INVALID');
  bad({highlights:[{face:'top',colour:'red'}]},'SOLID_NET_HIGHLIGHT_INVALID');
  bad({segments:[{face:'side0',edge:4}]},'SOLID_NET_SEGMENT_INVALID');
  bad({segments:[{face:'side0',edge:0,role:'BOLD'}]},'SOLID_NET_SEGMENT_INVALID');
  bad({segments:[{face:'side0',edge:0,from:'B',to:'C'}]},'SOLID_NET_SEGMENT_INVALID');
  bad({segments:[{from:'B'}]},'SOLID_NET_SEGMENT_INVALID');
  bad({segments:[{face:'nope',edge:0}]},'SOLID_NET_FACE_UNKNOWN');
  bad({segments:[{from:'B',to:'F'}]},'SOLID_NET_EDGE_UNKNOWN');
  bad({segments:[]},'SOLID_NET_SEGMENT_INVALID');
  // the same two names at two different drawn edges are ambiguous
  bad({corners:{...cubeCorners,top:['B','C','K','L']},segments:[{from:'B',to:'C'}]},'SOLID_NET_EDGE_AMBIGUOUS');
  assert.throws(()=>solveSolidFigure(figure({net:{kind:'CYLINDER',radius:3,height:5,dims:[{part:'rect-height'}],highlights:[{face:'rect'}]}})),code('SOLID_NET_EMPHASIS_UNSUPPORTED:CYLINDER'));
  assert.throws(()=>solveSolidFigure(figure({net:{kind:'CONE',radius:3,slant:5,dims:[{part:'slant'}],segments:[{face:'sector',edge:0}]}})),code('SOLID_NET_EMPHASIS_UNSUPPORTED:CONE'));
});
test('the re-derived net layout holds for a pyramid, a triangular prism and a frustum net with tinted faces',async()=>{
  const nets=[
    {solid:{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:5,names:'ABCDE'},root:'bottom',joins:[['bottom','side0'],['bottom','side1'],['bottom','side2'],['bottom','side3']],highlights:[{face:'side1'}],segments:[{face:'side0',edge:1,role:'REF'}]},
    {solid:{kind:'PRISM',base:{kind:'REGULAR',n:3,side:3},height:4,names:'ABCDEF'},root:'side0',joins:[['side0','side1'],['side1','side2'],['side0','bottom'],['side0','top']],highlights:[{face:'bottom',fill:'MEDIUM'}],segments:[{from:'A',to:'B'}]},
    {solid:{kind:'FRUSTUM',base:{kind:'RECT',width:4,depth:4},height:3,topScale:0.5,names:'ABCDEFGH'},root:'bottom',joins:[['bottom','side0'],['bottom','side1'],['bottom','side2'],['bottom','side3'],['side0','top']],highlights:[{face:'top'},{face:'side2'}],segments:[{face:'top',edge:0}]}
  ];
  for(const net of nets){
    const plan=figure({net});
    const composed=await panel(plan);
    assert.equal(composed.status,'COMPOSED',net.solid.kind+JSON.stringify(composed.detail));
    assert.equal(composed.staticAudit.status,'PASS',net.solid.kind+JSON.stringify(composed.staticAudit.errors));
  }
});

// --- E3: counting numbers on a polyhedron -----------------------------------------------------------------------------------------------------
const countedFrustum=(count={vertices:true,edges:true},over={})=>figure({solids:[{kind:'FRUSTUM',base:{kind:'RECT',width:6,depth:6},height:5,topScale:0.6,names:'........',count,...over}],solidCaption:{text:'사각뿔대'}});
test('counting numbers: edges are numbered around the base, up the sides, around the top; a plan without count has none',async()=>{
  const m=solveSolidFigure(countedFrustum());
  assert.deepEqual(m.solids[0].count,{vertices:true,edges:true});
  assert.deepEqual(countedEdges(m.solids[0]),[[0,1],[1,2],[2,3],[0,3],[0,4],[1,5],[2,6],[3,7],[4,5],[5,6],[6,7],[4,7]]);
  const pyramid=solveSolidFigure(figure({solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:5,names:'.....',count:{edges:true}}]}));
  assert.deepEqual(countedEdges(pyramid.solids[0]),[[0,1],[1,2],[2,3],[0,3],[0,4],[1,4],[2,4],[3,4]]);
  assert.equal(circled(1),'①');assert.equal(circled(12),'⑫');assert.equal(circled(20),'⑳');
  const plain=solveSolidFigure(figure({solids:[cuboid()]}));
  assert.equal('count' in plain.solids[0],false);
  const composed=await panel(figure({solids:[cuboid()]}));
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.doesNotMatch(composed.svg,/count-|data-count|data-text/);
});
test('a counted frustum numbers all 8 vertices and all 12 edges, hidden ones too, and the observer reads every number back',async()=>{
  const plan=countedFrustum();
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.equal((svg.match(/data-label-role="count-vertex"/g)??[]).length,8);
  assert.equal((svg.match(/data-label-role="count-edge"/g)??[]).length,12);
  for(let n=1;n<=12;n++)assert.ok(svg.includes(`id="count-e-s1-${n}"`)&&svg.includes(`data-text="${circled(n)}"`),'edge '+n);
  // the hidden edges (the back and left base edges, the back vertical) are numbered like the rest
  const hidden=[...svg.matchAll(/data-role="edge" data-solid="s1" data-edge="(v\d+v\d+)" data-vis="hidden"/g)].map(m=>m[1]);
  assert.deepEqual([...new Set(hidden)].sort(),['v0v3','v2v3','v3v7']);
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const group=id=>svg.match(new RegExp(`<g id="${id}"[^>]*>`))[0];
  const place=id=>group(id).match(/transform="translate\(([^)]+)\)"/)[1];
  const swap=(a,b)=>svg.replace(group(a),group(a).replace(/transform="translate\([^)]+\)"/,`transform="translate(${place(b)})"`)).replace(group(b),group(b).replace(/transform="translate\([^)]+\)"/,`transform="translate(${place(a)})"`));
  // two edge numbers exchanged: each is nearest to another edge now
  await failing(swap('count-e-s1-1','count-e-s1-11'),'SOLID_COUNT_LABEL_CONFUSED');
  await failing(swap('count-v-s1-1','count-v-s1-8'),'SOLID_COUNT_LABEL_CONFUSED');
  // a number written twice, one missing; a wrong glyph or text
  await failing(svg.replace(group('count-v-s1-3'),group('count-v-s1-3').replace('data-count-n="3"','data-count-n="4"')),'SOLID_COUNT_NUMBERS_NOT_COMPLETE');
  await failing(svg.replace(group('count-e-s1-2'),group('count-e-s1-2').replace(`data-text="${circled(2)}"`,`data-text="${circled(3)}"`)),'SOLID_COUNT_TEXT_MISMATCH');
  await failing(svg.replace(group('count-v-s1-5'),group('count-v-s1-5').replace('data-tex="5"','data-tex="6"')),'SOLID_COUNT_TEXT_MISMATCH');
  // counting numbers in a figure that asked for none, or for the other kind only
  const r=await audit(countedFrustum({edges:true},{names:'ABCDEFGH'}),svg);
  assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith('SOLID_COUNT_LABEL_UNEXPECTED')),JSON.stringify(r.errors));
  const r2=await audit(figure({solids:[{kind:'FRUSTUM',base:{kind:'RECT',width:6,depth:6},height:5,topScale:0.6,names:'........'}],dims:[{height:true}]}),svg);
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_COUNT_LABEL_UNEXPECTED')),JSON.stringify(r2.errors));
});
test('only edges or only vertices can be counted, beside letters or other lengths',async()=>{
  const edgesOnly=figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:3},height:2,names:'ABCDEFGH',count:{edges:true}}],dims:[{edge:'AB'}]});
  const c1=await panel(edgesOnly);
  assert.equal(c1.status,'COMPOSED',JSON.stringify(c1.detail));assert.equal(c1.staticAudit.status,'PASS',JSON.stringify(c1.staticAudit.errors));
  assert.equal((c1.svg.match(/data-label-role="count-edge"/g)??[]).length,12);assert.doesNotMatch(c1.svg,/count-vertex/);
  const verticesOnly=figure({solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:5,names:'.....',count:{vertices:true,edges:false}}]});
  const c2=await panel(verticesOnly);
  assert.equal(c2.status,'COMPOSED',JSON.stringify(c2.detail));assert.equal(c2.staticAudit.status,'PASS',JSON.stringify(c2.staticAudit.errors));
  assert.equal((c2.svg.match(/data-label-role="count-vertex"/g)??[]).length,5);assert.doesNotMatch(c2.svg,/count-edge/);
});
// --- E33: count.near "EDGE" — an edge number stands nearer to its own whole edge than to any other numbered edge ---------------------------------
const PENTAGON=[[3.095,2.234],[-0.903,2.96],[-3.563,-0.099],[-0.761,-2.994],[2.776,-1.4]];
const countedPentagonPyramid=count=>figure({solids:[{kind:'PYRAMID',base:{kind:'POLYGON',points:PENTAGON},height:5.5,names:'......',count}],solidCaption:{text:'오각뿔'}});
test('count.near "EDGE": parsed only with edges, refused otherwise, and a plan without it keeps the count request as it was',()=>{
  const near=solveSolidFigure(countedPentagonPyramid({vertices:true,edges:true,near:'EDGE'}));
  assert.deepEqual(near.solids[0].count,{vertices:true,edges:true,near:'EDGE'});
  assert.deepEqual(solveSolidFigure(countedPentagonPyramid({vertices:true,edges:true})).solids[0].count,{vertices:true,edges:true});
  const bad=count=>assert.throws(()=>solveSolidFigure(countedPentagonPyramid(count)),code('SOLID_COUNT_REQUEST_INVALID'),JSON.stringify(count));
  bad({vertices:true,near:'EDGE'});          // near is about the edge numbers
  bad({vertices:true,edges:false,near:'EDGE'});
  bad({edges:true,near:'MIDPOINT'});         // the one value is "EDGE"
  bad({edges:true,near:true});
  bad({edges:true,near:null});
});
test('count.near "EDGE": the edge numbers of a rotated pentagonal pyramid stand beside their own edges, and the observer reads that back',async()=>{
  const plan=countedPentagonPyramid({vertices:true,edges:true,near:'EDGE'});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  assert.equal((composed.svg.match(/data-label-role="count-edge"/g)??[]).length,10);
  const r=await audit(plan,composed.svg);
  assert.equal(r.status,'PASS',JSON.stringify(r.errors));
  // the same figure placed without near (the number nearest to its own midpoint, wherever it falls) is not what near asked for:
  // the pentagon's edges are many and slanted, so at least one number there is not clearly nearer to its own edge
  const plain=await panel(countedPentagonPyramid({vertices:true,edges:true}));
  assert.equal(plain.status,'COMPOSED',JSON.stringify(plain.detail));
  const r2=await audit(plan,plain.svg);
  const own=await audit(countedPentagonPyramid({vertices:true,edges:true}),plain.svg);
  assert.equal(own.status,'PASS',JSON.stringify(own.errors));
  assert.equal(r2.status,'FAIL');
  assert.ok(r2.errors.every(e=>e.startsWith('SOLID_COUNT_LABEL_NEARER_TO_OTHER_EDGE')),JSON.stringify(r2.errors));
});
test('a counted figure with no room for its numbers is refused, and counting is refused with explicit codes',async()=>{
  const bad=(solid,expected)=>assert.throws(()=>solveSolidFigure(figure({solids:[solid]})),code(expected),expected);
  const base={kind:'PRISM',base:{kind:'RECT',width:4,depth:3},height:2};
  bad({...base,count:{vertices:true}},'SOLID_COUNT_NAMES_CONFLICT');// the default letters are names
  bad({...base,names:'ABCDEFGH',count:{vertices:true}},'SOLID_COUNT_NAMES_CONFLICT');
  bad({...base,names:'........',count:{faces:true}},'SOLID_COUNT_FACES_UNSUPPORTED');
  bad({...base,names:'........',count:{}},'SOLID_COUNT_REQUEST_INVALID');
  bad({...base,names:'........',count:{vertices:false}},'SOLID_COUNT_REQUEST_INVALID');
  bad({...base,names:'........',count:{vertices:1}},'SOLID_COUNT_REQUEST_INVALID');
  bad({...base,names:'........',count:{edges:true,colour:true}},'SOLID_COUNT_REQUEST_INVALID');
  bad({...base,names:'........',count:[true]},'SOLID_COUNT_REQUEST_INVALID');
  bad({kind:'CYLINDER',radius:2,height:3,count:{edges:true}},'SOLID_COUNT_UNSUPPORTED:CYLINDER');
  bad({kind:'SPHERE',radius:2,count:{vertices:true}},'SOLID_COUNT_UNSUPPORTED:SPHERE');
  bad({kind:'PRISM',base:{kind:'REGULAR',n:8,side:2},height:3,names:'.'.repeat(16),count:{edges:true}},'SOLID_COUNT_TOO_MANY:edges');
  // 6-gon prism: 18 edges are still countable
  assert.equal(solveSolidFigure(figure({solids:[{kind:'PRISM',base:{kind:'REGULAR',n:6,side:2},height:3,names:'.'.repeat(12),count:{edges:true}}]})).solids[0].count.edges,true);
  // a slender pillar: its 8 vertices and 12 edge midpoints lie only a few px apart, so no number can stay nearest to its own target
  const crowded=await panel(figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:1,depth:1},height:30,names:'.'.repeat(8),count:{vertices:true,edges:true}}]}));
  assert.equal(crowded.status,'SOLID_LABELS_NO_ROOM',JSON.stringify([crowded.status,crowded.detail]).slice(0,300));
});

// --- E5: solid panels in a composite grid -------------------------------------------------------------------------------------------------------
const hexPrism=segments=>({capability:'solid-figure-v1',unit:'cm',solids:[{kind:'PRISM',base:{kind:'REGULAR',n:6,side:2},height:4,names:'IJKLGHCDEFAB'}],segments});
const seg=(from,to,role='ACCENT')=>({from,to,style:'AUTO',role});
const gridOf=(panels,extra={})=>({capability:'composite-panels-v1',panels,caption:'같은 육각기둥에서 모서리를 그룹별로 나눈 그림',...extra});
const solidPanel=(plan,text)=>({caption:{text},plan});
const triPlane=()=>({capability:'construction-spike-v1',
  mathPlan:{schemaVersion:'construction-spike-v1',realization:{recipeId:'PLANE_FIGURE_v1',unit:'source-length',reflectionEquivalent:false},
    nodes:['A','B','C'].map((id,k)=>({id,op:'SOURCE_POINT',inputs:[],args:{coordinates:[{kind:'integer',value:String([0,4,0][k])},{kind:'integer',value:String([0,0,4][k])}]},outputType:'POINT',factRole:'GIVEN'}))},
  axisTickValues:{x:[],y:[]},displayLines:[],displayCircles:[],displaySegments:[{id:'sAB',refs:['A','B']},{id:'sBC',refs:['B','C']},{id:'sCA',refs:['C','A']}],rightAngles:[],displayPoints:['A','B','C']});
const reason=error=>error?.detail?.reason;
test('E5: two to six solid panels (and solids mixed with plane figures) are a two-column grid; the grid sets the panel width, idempotently',()=>{
  const three=gridOf([solidPanel(hexPrism([seg('B','H','REF'),seg('B','A')]),'만나는 모서리'),solidPanel(hexPrism([seg('B','H','REF'),seg('I','C')]),'평행한 모서리'),solidPanel(hexPrism([seg('B','H','REF'),seg('C','D')]),'꼬인 모서리')]);
  const checked=compositePanels(three);
  assert.equal(checked.length,3);
  assert.ok(checked.every(item=>isGridPanel(item.plan)&&item.plan.panelWidth===GRID_PANEL_WIDTH));
  assert.deepEqual(compositePanelLayout(checked),{kind:'GRID',columns:2,rows:2});
  // the width only narrows the figure; the author's own keys are kept
  assert.deepEqual(checked.map(item=>({...item.plan,panelWidth:undefined})),three.panels.map(item=>({...item.plan,panelWidth:undefined})));
  // checking the checked plans again changes nothing (the render path hands the checked panels back to the composer)
  const again=compositePanels({...three,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))});
  assert.deepEqual(again,checked);
  const model=solveSolidFigure(checked[0].plan);
  assert.equal(figurePanelSize(model).width,GRID_PANEL_WIDTH);
  assert.equal(figurePanelSize(solveSolidFigure(hexPrism([seg('B','H')]))).width,480);// a standalone solid keeps the 480 wide panel
  const stack=compositeStackSize(checked.map(item=>figurePanelSize(solveSolidFigure(item.plan))),0,compositePanelLayout(checked));
  assert.equal(stack.width,2*GRID_PANEL_WIDTH+8);assert.ok(stack.width<=776);
  // a solid next to a plane figure, and four panels (a grid with a solid takes up to six since E28c)
  const mixed=compositePanels(gridOf([{caption:{text:'오각형'},plan:triPlane()},solidPanel(hexPrism([seg('B','H')]),'육각기둥')]));
  assert.deepEqual(compositePanelLayout(mixed),{kind:'GRID',columns:2,rows:1});
  assert.equal(mixed[0].plan.panelWidth,undefined);assert.equal(mixed[1].plan.panelWidth,GRID_PANEL_WIDTH);
  assert.equal(COMPOSITE_MAX_SOLID_GRID_PANELS,6);
  assert.equal(compositePanels(gridOf(Array.from({length:4},()=>solidPanel(hexPrism([seg('B','H')]),'육각기둥')))).length,4);
  // a net is a solid panel too
  const netPanel={capability:'solid-figure-v1',net:{solid:{kind:'PRISM',base:{kind:'RECT',width:2,depth:3},height:4,names:'........'},root:'side0',joins:[['side0','side1'],['side1','side2'],['side2','side3'],['side1','top'],['side3','bottom']],corners:{side0:['B','C','N','A']}}};
  assert.equal(compositePanels(gridOf([solidPanel(netPanel,'전개도'),solidPanel(hexPrism([seg('B','H')]),'육각기둥')])).length,2);
});
test('E5: solid panels are refused with explicit codes where the grid cannot hold them',()=>{
  const one=()=>solidPanel(hexPrism([seg('B','H')]),'육각기둥');
  assert.throws(()=>compositePanels(gridOf([one()])),error=>reason(error)==='PANELS');
  assert.throws(()=>compositePanels(gridOf(Array.from({length:7},one))),error=>reason(error)==='PANELS');
  assert.throws(()=>compositePanels(gridOf([one(),one()],{chain:'solid-figure-v1'})),error=>reason(error)==='SOLID_PANEL_PLACEMENT_0');
  const graph={caption:{text:'그래프'},plan:{capability:'polynomial-spike-v1',graphPlan:{family:'polynomial',coefficients:['0','0','1']}}};
  assert.throws(()=>compositePanels(gridOf([one(),graph])),error=>reason(error)==='PANEL_SOLID_MIXED_0');
  assert.throws(()=>compositePanels(gridOf([graph,one()])),error=>reason(error)==='PANEL_SOLID_MIXED_1');
  const withKey=(key,value)=>gridOf([one(),solidPanel({...hexPrism([seg('B','H')]),[key]:value},'육각기둥')]);
  for(const [key,value] of [['caption','가'],['solidCaption',{text:'가'}],['sourceConditions',[]],['newVisualInformation',[]],['sourceQuote','가']])assert.throws(()=>compositePanels(withKey(key,value)),error=>reason(error)==='PANEL_SOLID_PLAN_1',key);
  assert.throws(()=>compositePanels(withKey('panelWidth',300)),error=>reason(error)==='PANEL_SOLID_PLAN_1');
  assert.throws(()=>compositePanels(gridOf([one(),{caption:{text:''},plan:hexPrism([seg('B','H')])}])),error=>reason(error)==='PANEL_CAPTION_1');
  // the width belongs to the grid: a standalone solid plan may not write it, and a bad value is refused by the solver
  assert.throws(()=>expandSolidFigure(figure({solids:[cuboid()],panelWidth:GRID_PANEL_WIDTH})),code('SOLID_PLAN_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],panelWidth:300})),code('SOLID_PLAN_INVALID'));
});
test('E5: ten segments are allowed, eleven are not',()=>{
  const names='FGHEBCDA',edges=['FG','GH','HE','EF','BC','CD','DA','AB','FB','GC','HD','EA'];
  const withSegments=count=>figure({solids:[cuboid({names})],segments:edges.slice(0,count).map(pair=>seg(pair[0],pair[1]))});
  assert.equal(solveSolidFigure(withSegments(10)).segments.length,10);
  assert.throws(()=>solveSolidFigure(withSegments(11)),code('SOLID_SEGMENTS_INVALID'));
});
test('E5: three solid panels of one hexagonal prism compose in one grid, each panel passes its own observer',async()=>{
  const identityC=assetIdentity('solid-grid-fixture|1','SOLUTION_VISUAL','decisive-relation');
  const plan=gridOf([solidPanel(hexPrism([seg('B','H','REF'),seg('B','A'),seg('B','C'),seg('H','G'),seg('H','I')]),'만나는 모서리 4개'),
    solidPanel(hexPrism([seg('B','H','REF'),seg('I','C'),seg('J','D'),seg('K','E'),seg('L','F'),seg('G','A')]),'평행한 모서리 5개'),
    solidPanel(hexPrism([seg('B','H','REF'),seg('C','D'),seg('D','E'),seg('E','F'),seg('F','A'),seg('I','J'),seg('J','K'),seg('K','L'),seg('L','G')]),'꼬인 모서리 8개')]);
  const checked=compositePanels(plan),framed={...plan,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))};
  const composed=await composeCompositeCandidate({plan:framed,panels:checked.map(item=>({plan:item.plan,model:solveSolidFigure(item.plan)})),identity:identityC,typographyPolicy:{baseFontPx:30,displayScale:0.375,fontFloorCssPx:11}});
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]).slice(0,400));
  assert.deepEqual(composed.layout,{kind:'GRID',columns:2,rows:2});
  assert.equal(composed.panels.length,3);
  assert.ok(composed.panels.every(item=>item.status==='COMPOSED'&&item.staticAudit.status==='PASS'),JSON.stringify(composed.panels.map(item=>item.staticAudit)));
  assert.match(composed.svg,/<svg [^>]*width="776"/);
});

// --- E6: several names on one vertex, face diagonals of a net, sourceQuote ---------------------------------------------------------------------------
const foldedNames={base:['H,B','C,G','F,D','E'],top:['M,A,I','N','K','L,J']};
const foldedPlan=(over={})=>figure({unit:'cm',solids:[{kind:'PRISM',base:{kind:'RECT',width:3,depth:4},height:7,names:foldedNames}],
  segments:[seg('N','J','REF'),seg('A','H'),seg('G','F')],dims:[{from:'A',to:'B'}],...over});
test('E6: one vertex may carry several names ("M,A,I"): the first is its name, every name is usable, one label writes them all',async()=>{
  const plan=foldedPlan();
  const model=solveSolidFigure(plan),vertices=model.solids[0].vertices;
  assert.deepEqual(vertices.map(v=>v.name),['H','C','F','E','M','N','K','L']);
  assert.deepEqual(vertices.filter(v=>v.aliases).map(v=>v.aliases),[['H','B'],['C','G'],['F','D'],['M','A','I'],['L','J']]);
  assert.equal(vertices[3].aliases,undefined);// a single name has no aliases, so a plan without several names is unchanged
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/<g id="name-M"[^>]*data-value="M,A,I"[^>]*data-tex="M,A,I"/);
  assert.equal((svg.match(/data-label-role="vertex-name"/g)??[]).length,8);
  // the edges are keyed by the first name; a segment by any of the names it was written with
  assert.match(svg,/data-edge="HM"/);assert.match(svg,/id="segment-NJ"[^>]*data-edge="NJ"/);
  // the label must write exactly the names of the vertex
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const group=svg.match(/<g id="name-M"[^>]*>/)[0];
  await failing(svg.replace(group,group.replace('data-value="M,A,I"','data-value="M,A"')),'SOLID_NAME_MISMATCH:name-M');
  // a segment end that is not one of the vertex's names is an unknown segment
  const noseg=svg.match(/<line id="segment-NJ"[^>]*data-edge="NJ"/)[0];
  await failing(svg.replace(noseg,noseg.replace('data-edge="NJ"','data-edge="NQ"')),'SOLID_SEGMENT_NAME_UNKNOWN');
  // the commas of a letters string are still ignored, so "A,B,C,D,E,F,G,H" is eight single names as before
  const letters=solveSolidFigure(figure({solids:[cuboid({names:'A,B,C,D,E,F,G,H'})]}));
  assert.deepEqual(letters.solids[0].vertices.map(v=>v.name),[...'ABCDEFGH']);assert.ok(letters.solids[0].vertices.every(v=>v.aliases===undefined));
});
test('E6: several names are refused with explicit codes',()=>{
  const names=(base,top)=>figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:3,depth:4},height:7,names:{base,top}}]});
  const ok=['A','B','C','D'],tops=['E','F','G','H'];
  assert.throws(()=>solveSolidFigure(names(['A,B','C,A','D','X'],tops)),code('SOLID_NAME_DUPLICATE:A'));
  assert.throws(()=>solveSolidFigure(names(['A,A','B','C','D'],tops)),code('SOLID_NAME_DUPLICATE:A'));
  assert.throws(()=>solveSolidFigure(names(['A,,B','B','C','D'],tops)),code('SOLID_NAMES_INVALID'));
  assert.throws(()=>solveSolidFigure(names(['A,b','B','C','D'],tops)),code('SOLID_NAMES_INVALID'));
  assert.throws(()=>solveSolidFigure(names(['A,B,C,D,E','X','Y','Z'],tops)),code('SOLID_NAMES_INVALID'));
  assert.throws(()=>solveSolidFigure(names(['A,','B','C','D'],tops)),code('SOLID_NAMES_INVALID'));
  assert.equal(solveSolidFigure(names(['A,B,C,D','X','Y','Z'],tops)).solids[0].vertices[0].aliases.length,4);
  assert.throws(()=>solveSolidFigure(foldedPlan({segments:[seg('N','Q')]})),code('SOLID_NAME_UNKNOWN'));
  // several names are for polyhedron vertices: a round solid keeps single names
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:2,height:3,names:{center:'O,P'}}]})),code('SOLID_NAMES_INVALID'));
  void ok;
});
const diagonalNet=(extra,over)=>emphasisNet({segments:extra},over);
test('E6: a face diagonal of a net is stressed by corner index or by its two names, and every tamper of the final SVG is read back',async()=>{
  const plan=diagonalNet([{from:'N',to:'L',role:'REF'},{face:'bottom',diagonal:[3,1]}]);
  const model=solveSolidFigure(plan);
  assert.deepEqual(model.segments,[{face:'top',diagonal:[1,3],role:'REF',from:'N',to:'L'},{face:'bottom',diagonal:[1,3],role:'ACCENT'}]);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.equal((svg.match(/data-role="net-diagonal"/g)??[]).length,2);
  const lineOf=id=>svg.match(new RegExp(`<line id="${id}"[^>]*\\/>`))[0];
  const ref=lineOf('net-diagonal-top-1-3'),accent=lineOf('net-diagonal-bottom-1-3');
  for(const part of [/data-face="top"/,/data-diagonal="1-3"/,/data-vis="solid"/,/stroke="#111" stroke-width="2.4"/,/data-accent="REF"/])assert.match(ref,part);
  assert.match(accent,/stroke="#c0392b"/);assert.match(accent,/data-accent="ACCENT"/);
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  // a planned diagonal not drawn, drawn between other corners, in the wrong role or dashed, a diagonal nobody planned
  await failing(svg.replace(`<g data-layer="40">${ref}</g>`,''),'SOLID_NET_DIAGONAL_MISSING');
  const moved=ref.replace(/x2="[\d.]+"/,m=>`x2="${Number(m.slice(4,-1))+20}"`);
  await failing(svg.replace(ref,moved),'SOLID_NET_DIAGONAL_MISSING');
  await failing(svg.replace(ref,ref.replace('data-diagonal="1-3"','data-diagonal="0-2"')),'SOLID_NET_DIAGONAL_FACE_MISMATCH');
  await failing(svg.replace(accent,accent.replace('stroke="#c0392b"','stroke="#111"').replace('data-accent="ACCENT"','data-accent="REF"')),'SOLID_NET_DIAGONAL_ROLE_MISMATCH');
  await failing(svg.replace(accent,accent.replace(' fill="none"',' stroke-dasharray="5 4" fill="none"')),'SOLID_NET_DIAGONAL_STYLE_MISMATCH');
  await failing(svg.replace(accent,accent.replace(' data-accent="ACCENT"','')),'SOLID_NET_ACCENT_ATTRIBUTE_INCONSISTENT');
  const side=svg.match(/<polygon id="net-face-side0"[^>]*points="([^"]+)"/)[1].split(' ').map(q=>q.split(',').map(Number));
  const extra=`<g data-layer="40"><line id="net-diagonal-side0-0-2" data-role="net-diagonal" data-face="side0" data-diagonal="0-2" data-vis="solid" stroke="#c0392b" stroke-width="2.4" data-accent="ACCENT" fill="none" x1="${side[0][0]}" y1="${side[0][1]}" x2="${side[2][0]}" y2="${side[2][1]}"/></g>`;
  await failing(svg.replace('</svg>',extra+'</svg>'),'SOLID_NET_DIAGONAL_UNEXPECTED');
  // a plan without diagonals has none in its SVG, and the stressed edges are unchanged by the new element
  const plain=await panel(emphasisNet({segments:[{from:'B',to:'C'}]}));
  assert.equal(plain.status,'COMPOSED',JSON.stringify(plain.detail));assert.doesNotMatch(plain.svg,/net-diagonal/);
});
test('E6: net diagonals are refused with explicit codes',()=>{
  const bad=(segments,expected)=>assert.throws(()=>solveSolidFigure(diagonalNet(segments)),code(expected),expected);
  bad([{face:'top',diagonal:[0,1]}],'SOLID_NET_SEGMENT_INVALID');// neighbours are an edge, not a diagonal
  bad([{face:'top',diagonal:[3,0]}],'SOLID_NET_SEGMENT_INVALID');
  bad([{face:'top',diagonal:[1,1]}],'SOLID_NET_SEGMENT_INVALID');
  bad([{face:'top',diagonal:[0,4]}],'SOLID_NET_SEGMENT_INVALID');
  bad([{face:'top',diagonal:[0]}],'SOLID_NET_SEGMENT_INVALID');
  bad([{face:'top',diagonal:'02'}],'SOLID_NET_SEGMENT_INVALID');
  bad([{face:'top',diagonal:[0,2],edge:1}],'SOLID_NET_SEGMENT_INVALID');
  bad([{diagonal:[0,2]}],'SOLID_NET_SEGMENT_INVALID');
  bad([{from:'N',to:'L',diagonal:[1,3],face:'top'}],'SOLID_NET_SEGMENT_INVALID');
  bad([{face:'nope',diagonal:[0,2]}],'SOLID_NET_FACE_UNKNOWN');
  bad([{face:'top',diagonal:[1,3]},{face:'top',diagonal:[3,1]}],'SOLID_NET_SEGMENT_DUPLICATE');
  bad([{from:'N',to:'L'},{from:'L',to:'N'}],'SOLID_NET_SEGMENT_DUPLICATE');
  bad([{from:'N',to:'L'},{face:'top',diagonal:[1,3]}],'SOLID_NET_SEGMENT_DUPLICATE');
  bad([{from:'B',to:'K'}],'SOLID_NET_EDGE_UNKNOWN');// two names that share no face
  // the two names at two different places of the net are ambiguous, as for an edge
  assert.throws(()=>solveSolidFigure(emphasisNet({segments:[{from:'N',to:'L'}],corners:{...cubeCorners,bottom:['N','F','L','H']}})),code('SOLID_NET_EDGE_AMBIGUOUS'));
  // a triangle has no diagonal
  assert.throws(()=>solveSolidFigure(figure({net:{solid:{kind:'PYRAMID',base:{kind:'RECT',width:2,depth:2},height:3,names:'.....'},root:'bottom',joins:[['bottom','side0'],['bottom','side1'],['bottom','side2'],['bottom','side3']],segments:[{face:'side0',diagonal:[0,2]}]}})),code('SOLID_NET_SEGMENT_INVALID'));
  // a cylinder or cone net takes neither
  assert.throws(()=>solveSolidFigure(figure({net:{kind:'CYLINDER',radius:3,height:5,dims:[{part:'rect-height'}],segments:[{face:'rect',diagonal:[0,2]}]}})),code('SOLID_NET_EMPHASIS_UNSUPPORTED:CYLINDER'));
});
test('E6: sourceQuote is provenance only: accepted by a solid and a net plan, carried to the composite, never drawn',()=>{
  const base=figure({solids:[cuboid()],dims:[{edge:'FG'}]}),quote='한 모서리와 평행한 모서리';
  assert.deepEqual(solveSolidFigure({...base,sourceQuote:quote}),solveSolidFigure(base));
  const expanded=expandSolidFigure({...base,sourceQuote:quote});
  assert.equal(expanded.sourceQuote,quote);assert.equal(Object.hasOwn(expanded.panels[0].plan,'sourceQuote'),false);
  assert.equal(Object.hasOwn(expandSolidFigure(base),'sourceQuote'),false);
  assert.equal(compositePanels(expanded).length,1);
  assert.deepEqual(solveSolidFigure(emphasisNet({},{sourceQuote:quote})),solveSolidFigure(emphasisNet()));
  for(const wrong of ['',' ',5,null,['가'],'가'.repeat(201)])assert.throws(()=>solveSolidFigure({...base,sourceQuote:wrong}),code('SOLID_SOURCE_QUOTE_INVALID'));
});

// --- E4: a convex polyhedron cut by planes through edge points ------------------------------------------------------------------------------------
const cutCube=(cuts,over={},solidOver={})=>figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:4},height:4,names:'FGHEBCDA',cuts,...solidOver}],...over});
const midCut=[['AD','1/2','M'],['BC','1/2','N'],['CG','1/2','P'],['DH','1/2','Q']];
const hexCut=[['GH','1/2','P'],['GC','1/2','Q'],['BC','1/2','R'],['BA','1/2','S'],['EA','1/2','T'],['EH','1/2','U']];
test('E4: a cube cut through four edge midpoints M, N, P, Q loses an edge-side prism and gains the rectangle MNPQ; hidden edges follow the depth test',()=>{
  const model=solveSolidFigure(cutCube([{through:midCut}]));
  const solid=model.solids[0];
  assert.deepEqual(solid.vertices.map(v=>v.name),['F','G','H','E','B','A','P','Q','N','M']);// the 6 kept corners, then the new ones by their edge
  assert.deepEqual(solid.faces.map(f=>f.id),['bottom','top','side0','side1','side2','side3','cut1']);
  assert.equal(solid.edges.length,15);assert.equal(solid.vertices.length-solid.edges.length+solid.faces.length,2);// Euler: a closed polyhedron
  const at=name=>solid.vertices.find(v=>v.name===name).p,dist=(a,b)=>Math.hypot(...at(a).map((x,i)=>x-at(b)[i]));
  assert.ok(Math.abs(dist('M','N')-4)<1e-5&&Math.abs(dist('P','Q')-4)<1e-5&&Math.abs(dist('N','P')-2*Math.SQRT2)<1e-5&&Math.abs(dist('M','Q')-dist('N','P'))<1e-5);
  assert.deepEqual(hiddenEdges(solid),['EA','FE','HE']);
  assert.equal(solid.cuts.length,1);assert.equal(solid.cuts[0].removed,2);assert.equal(solid.cuts[0].added,4);
  // the unnamed model is untouched by the new field: a plan without cuts has no cuts in its model
  assert.equal('cuts' in solveSolidFigure(figure({solids:[cuboid()]})).solids[0],false);
});
test('E4: six edge midpoints give the regular hexagon of a cube; equal halves need keep, which may name either side',()=>{
  assert.throws(()=>solveSolidFigure(cutCube([{through:hexCut}])),code('SOLID_CUT_KEEP_AMBIGUOUS'));
  for(const [keep,names] of [['F',['F','G','E','B']],['H',['H','C','D','A']]]){
    const solid=solveSolidFigure(cutCube([{through:hexCut,keep}])).solids[0];
    assert.deepEqual(solid.vertices.slice(0,4).map(v=>v.name),names);
    assert.equal(solid.vertices.length,10);assert.equal(solid.edges.length,15);
    const section=solid.faces.at(-1).idx.map(i=>solid.vertices[i].p),sides=section.map((p,i)=>Math.hypot(...p.map((x,c)=>x-section[(i+1)%6][c])));
    assert.equal(section.length,6);assert.ok(sides.every(l=>Math.abs(l-sides[0])<1e-5),'a regular hexagon');
  }
  assert.throws(()=>solveSolidFigure(cutCube([{through:hexCut,keep:'Z'}])),code('SOLID_NAME_UNKNOWN'));
  // three of the six points fix the same plane (the new vertices are then unnamed)
  const three=solveSolidFigure(cutCube([{through:hexCut.slice(0,3),keep:'F'}])).solids[0];
  assert.equal(three.vertices.length,10);assert.equal(three.vertices.filter(v=>v.name===null).length,3);
});
test('E4: a vertex on the plane stays and is a corner of the section; an edge that lies in the plane cannot carry a through point',()=>{
  const through=[['FG','1/4'],['GH','1/4'],['CD','1/3']];// the plane also passes through the vertex B
  const solid=solveSolidFigure(cutCube([{through}])).solids[0];
  assert.equal(solid.vertices.length,9);assert.equal(solid.edges.length,14);
  const b=solid.vertices.findIndex(v=>v.name==='B');
  assert.ok(b>=0&&solid.faces.at(-1).idx.includes(b));
  assert.throws(()=>solveSolidFigure(cutCube([{through,keep:'B'}])),code('SOLID_CUT_KEEP_INVALID'));
  assert.throws(()=>solveSolidFigure(cutCube([{through:[['FG','1/4'],['HE','3/4'],['CD','1/4']]}])),code('SOLID_CUT_INVALID'));// C and D lie in this plane
});
test('E4: a corner cut by three midpoints, a pyramid cut parallel to its base and a prism cut twice are solved',()=>{
  const corner=solveSolidFigure(cutCube([{through:[['AD','1/2','M'],['DC','1/2','N'],['DH','1/2','P']]}])).solids[0];
  assert.equal(corner.vertices.length,10);assert.equal(corner.faces.length,7);assert.equal(corner.faces.at(-1).idx.length,3);
  // the apex side has one vertex against four: the base side stays unless keep names the apex
  const pyramid=(keep)=>solveSolidFigure(figure({solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:4,names:'ABCDV',cuts:[{through:[['VA','1/2'],['VB','1/2'],['VC','1/2']],...(keep?{keep}:{})}]}]})).solids[0];
  assert.deepEqual(pyramid().vertices.slice(0,4).map(v=>v.name),['A','B','C','D']);assert.equal(pyramid().vertices.length,8);assert.equal(pyramid().faces.length,6);
  assert.deepEqual(pyramid('V').vertices.map(v=>v.name).slice(0,1),['V']);assert.equal(pyramid('V').vertices.length,5);assert.equal(pyramid('V').faces.length,5);
  // a frustum, cut in a plane through three of its slanted edges
  const frustum=solveSolidFigure(figure({solids:[{kind:'FRUSTUM',base:{kind:'RECT',width:6,depth:6},height:4,topScale:0.5,names:'ABCDEFGH',cuts:[{through:[['AE','1/2'],['BF','1/2'],['CG','1/2']],keep:'A'}]}]})).solids[0];
  assert.equal(frustum.vertices.length,8);// the mid-level plane halves the frustum: the 4 bottom corners and 4 new ones
  // a second plane is made on the solid the first one left, and may name the vertices the first one made
  const twice=solveSolidFigure(cutCube([{through:midCut},{through:[['FG','1/2','R'],['FE','1/2','S'],['FB','1/2','T']]}])).solids[0];
  assert.equal(twice.cuts.length,2);assert.ok(['R','S','T','M','N','P','Q'].every(name=>twice.vertices.some(v=>v.name===name))&&!twice.vertices.some(v=>v.name==='F'));
  assert.equal(twice.vertices.length-twice.edges.length+twice.faces.length,2);
  assert.ok(twice.faces.some(f=>f.id==='cut1')&&twice.faces.some(f=>f.id==='cut2'));
});
test('E4: cuts are refused with explicit codes',()=>{
  const bad=(cuts,expected,solidOver)=>assert.throws(()=>solveSolidFigure(cutCube(cuts,{},solidOver)),code(expected),expected+' '+JSON.stringify(cuts));
  bad([],'SOLID_CUT_COUNT_INVALID');
  bad([{through:midCut},{through:midCut},{through:midCut}],'SOLID_CUT_COUNT_INVALID');
  bad('x','SOLID_CUT_COUNT_INVALID');
  bad(['x'],'SOLID_CUT_INVALID');
  bad([{through:midCut,colour:'red'}],'SOLID_CUT_INVALID');
  bad([{through:midCut.slice(0,2)}],'SOLID_CUT_INVALID');
  bad([{through:[...midCut,...hexCut]}],'SOLID_CUT_INVALID');// more than six points
  bad([{through:[['AD','1/2'],['AD','1/3'],['BC','1/2']]}],'SOLID_CUT_INVALID');// two points on one edge
  bad([{through:[['AD','1/2'],['DA','1/3'],['BC','1/2']]}],'SOLID_CUT_INVALID');
  for(const at of ['0/2','2/2','3/2','1/0','half','1/2 ','0.5'])bad([{through:[['AD',at],['BC','1/2'],['CG','1/2']]}],'SOLID_CUT_INVALID');
  bad([{through:[['AD',0.5],['BC','1/2'],['CG','1/2']]}],'SOLID_CUT_INVALID');
  bad([{through:[['A','1/2'],['BC','1/2'],['CG','1/2']]}],'SOLID_CUT_INVALID');
  bad([{through:[['ADB','1/2'],['BC','1/2'],['CG','1/2']]}],'SOLID_CUT_INVALID');
  bad([{through:[['AD','1/2','MM'],['BC','1/2'],['CG','1/2']]}],'SOLID_NAMES_INVALID');
  bad([{through:[['AD','1/2','m'],['BC','1/2'],['CG','1/2']]}],'SOLID_NAMES_INVALID');
  bad([{through:[['AC','1/2'],['BC','1/2'],['CG','1/2']]}],'SOLID_CUT_EDGE_UNKNOWN:AC');// a face diagonal is no edge
  bad([{through:[['AZ','1/2'],['BC','1/2'],['CG','1/2']]}],'SOLID_CUT_EDGE_UNKNOWN:AZ');
  bad([{through:[['AD','1/2'],['BC','1/2'],['CG','1/2'],['FE','1/4']]}],'SOLID_CUT_NOT_PLANAR');
  bad([{through:[['FG','1/2'],['GC','1/2'],['CB','1/2']]}],'SOLID_CUT_NO_EFFECT');// the plane of the front face
  bad([{through:[['AD','1/2'],['BC','1/2'],['FG','1/2']]}],'SOLID_CUT_KEEP_AMBIGUOUS');// a plane through the middle: four corners on each side
  bad([{through:midCut,keep:5}],'SOLID_CUT_INVALID');
  // a second plane may not name a vertex the first one removed
  bad([{through:midCut},{through:[['CD','1/2'],['MA','1/2'],['NB','1/2']]}],'SOLID_CUT_EDGE_UNKNOWN:CD');
  // not every solid is cut
  bad([{through:midCut}],'SOLID_CUT_NOT_CONVEX',{base:{kind:'POLYGON',points:[[0,0],[4,0],[4,2],[2,2],[2,4],[0,4]]},names:'ABCDEFGHIJKL'});
  bad([{through:midCut}],'SOLID_COUNT_UNSUPPORTED:CUT',{names:'.'.repeat(8),count:{vertices:true}});
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:2,height:3,cuts:[{through:midCut}]}]})),code('SOLID_CUT_UNSUPPORTED:CYLINDER'));
  assert.throws(()=>solveSolidFigure(figure({net:{solid:{kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:2,names:'........',cuts:[{through:midCut}]},root:'side0',joins:cubeJoins}})),code('SOLID_NET_UNSUPPORTED:CUT'));
  // a height line has no apex to hang on once a plane has cut the solid
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:4,names:'ABCDV',cuts:[{through:[['VA','1/2'],['VB','1/2'],['VC','1/2']]}]}],dims:[{height:true}]})),code('SOLID_DIMS_INVALID'));
});
test('E4: a cut cube is drawn with names, a shaded section and emphasized edges, and the independent observer re-derives the cut',async()=>{
  const plan=cutCube([{through:midCut}],{unit:'cm',highlights:[{polygon:['M','N','P','Q']}],segments:[seg('M','Q','REF'),seg('A','B'),seg('B','N'),seg('B','F'),seg('E','F'),seg('F','G'),seg('G','P'),seg('G','H')],dims:[{from:'M',to:'N'},{from:'M',to:'Q'}]});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.equal((svg.match(/data-role="edge"/g)??[]).length>=15,true);
  assert.equal((svg.match(/data-label-role="vertex-name"/g)??[]).length,10);
  assert.match(svg,/data-role="highlight-face" data-polygon="MNPQ"/);
  // the lengths are exact: MN is the cube's side, MQ the diagonal of a half face
  const tex=[...svg.matchAll(/data-dim="dim-(\d)"[^>]*data-tex="([^"]+)"/g)].map(m=>m[2]);void tex;
  assert.match(svg,/data-tex="4\\,\\mathrm\{cm\}"/);assert.match(svg,/data-tex="2\\sqrt\{2\}\\,\\mathrm\{cm\}"/);
  const failing=async(wrongPlan,prefix,drawn=svg)=>{const r=await audit(wrongPlan,drawn);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  // a figure drawn for another cut: the uncut cube, another fraction, another plane
  const uncut=await panel(figure({solids:[cuboid({base:{kind:'RECT',width:4,depth:4},height:4,names:{base:'FGHE',top:'BCDA'}})]}));
  assert.equal(uncut.status,'COMPOSED',JSON.stringify(uncut.detail));
  await failing(plan,'SOLID_EDGE_MISSING',uncut.svg);
  await failing(figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:4},height:4,names:{base:'FGHE',top:'BCDA'}}]}),'SOLID_EDGE_UNKNOWN');
  const quarter=cutCube([{through:[['AD','1/4','M'],['BC','1/4','N'],['CG','1/4','P'],['DH','1/4','Q']]}],{unit:'cm',highlights:[{polygon:['M','N','P','Q']}],segments:plan.segments,dims:plan.dims.slice(0,1)});
  const wrong=await audit(quarter,svg);
  assert.equal(wrong.status,'FAIL',JSON.stringify(wrong.errors));
  // a section edge drawn solid where the depth test makes it hidden is read back as before
  const hidden=svg.match(/<line id="s1-edge-[A-Z]+-\d+"[^>]*data-vis="hidden"[^>]*\/>/)[0];
  await failing(plan,'SOLID_EDGE_VISIBILITY_MISMATCH',svg.replace(hidden,hidden.replace(' stroke-dasharray="5 4"','').replace('data-vis="hidden"','data-vis="solid"')));
});
test('E4: a cut solid sits beside another in a grid and in an unnamed-vertex figure',async()=>{
  // two cut cubes in one grid; the new vertices of the second are unnamed and read back by their index names
  const named=cutCube([{through:midCut}],{unit:'cm'}).solids[0];
  const plan=gridOf([solidPanel({capability:'solid-figure-v1',solids:[named],segments:[seg('M','Q','REF')]},'MQ의 위치'),
    solidPanel({capability:'solid-figure-v1',solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:4},height:4,names:'FGHEBCDA',cuts:[{through:[['AD','1/2'],['BC','1/2'],['CG','1/2'],['DH','1/2']]}]}],segments:[seg('A','B','REF')]},'이름 없는 점')]);
  const checked=compositePanels(plan),framed={...plan,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))};
  const small={baseFontPx:16,displayScale:0.7,fontFloorCssPx:11};
  const composed=await composeCompositeCandidate({plan:framed,panels:checked.map(item=>({plan:item.plan,model:solveSolidFigure(item.plan)})),identity:assetIdentity('solid-cut-grid|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:small});
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]).slice(0,500));
  assert.ok(composed.panels.every(item=>item.staticAudit.status==='PASS'),JSON.stringify(composed.panels.map(item=>item.staticAudit)));
});

// --- E27: a sphere cut by planes through its centre (cut:{kind,facing?}) ---------------------------------------------------------------------------
// (an `over` value of undefined drops that key: the plan is JSON)
const sphereCut=(cut,over={},solidOver={})=>Object.fromEntries(Object.entries(figure({unit:'cm',solids:[{id:'s1',kind:'SPHERE',radius:5,names:{center:'O'},cut,...solidOver}],dims:[{solid:'s1',radius:'center'}],...over})).filter(([,value])=>value!==undefined));
// The pieces worked out by hand (viewer at +x, -y, +z; CUT facing turns the cut faces toward the viewer): the boundary quarter-disks as plane+signs of the two
// in-plane axes, the radii where two cut faces meet at an angle, the half axis a radius label lies on, and how many stretches of the limb circle are drawn.
const CUT_PIECES={
  HALF:{faces:['Y++','Y+-','Y-+','Y--'],creases:[],radius:{axis:0,sign:1},limb:3,fills:1},
  QUARTER:{faces:['X++','X+-','Y-+','Y--'],creases:['+Z','-Z'],radius:{axis:0,sign:-1},limb:1,fills:2},
  OCTANT:{faces:['X+-','Y--','Z-+'],creases:['-X','+Y','-Z'],radius:{axis:0,sign:-1},limb:0,fills:3},
  THREE_QUARTERS:{faces:['X-+','X--','Y++','Y+-'],creases:['+Z','-Z'],radius:{axis:0,sign:1},limb:5,fills:2},
  SEVEN_EIGHTHS:{faces:['X-+','Y++','Z+-'],creases:['+X','-Y','+Z'],radius:{axis:0,sign:1},limb:6,fills:3}
};
const sphereSvg=async(plan,expectStatus='COMPOSED')=>{
  const composed=await panel(plan);
  assert.equal(composed.status,expectStatus,JSON.stringify([composed.status,composed.detail,composed.staticAudit?.errors]).slice(0,600));
  if(expectStatus==='COMPOSED')assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  return composed.svg;
};
test('E27: a sphere cut by planes through its centre keeps the piece that is left: seen faces, rim arcs, radii and limb as worked out by hand',()=>{
  for(const [kind,want] of Object.entries(CUT_PIECES)){
    const model=solveSolidFigure(sphereCut({kind}));
    const cut=model.solids[0].cut;
    assert.equal(cut.kind,kind);assert.equal(cut.facing,'CUT');
    assert.deepEqual(cut.faces.map(f=>f.id).sort(),[...want.faces].sort(),kind+' faces');
    assert.ok(cut.faces.every(f=>f.visible),kind+': every cut face faces the viewer');
    assert.deepEqual(cut.arcs.map(a=>a.id).sort(),[...want.faces].sort(),kind+' rim arcs are the rims of the faces');
    assert.deepEqual(cut.creases.map(c=>c.id).sort(),[...want.creases].sort(),kind+' radii');
    assert.deepEqual(cut.radiusAxis,want.radius,kind+' radius axis');
    assert.equal(cut.limb.length,want.limb,kind+' limb stretches');
    // turned to the viewer, nothing of the piece hides its own cut faces: every rim arc and radius is one solid run
    assert.ok([...cut.arcs,...cut.creases].every(item=>item.runs.length===1&&!item.runs[0].hidden),kind+' no hidden edges');
    // the same piece turned about its centre: the curved surface faces the viewer, the cut faces and radii are behind, no radius is seen
    const back=solveSolidFigure(sphereCut({kind,facing:'CURVED'},{dims:undefined})).solids[0].cut;
    assert.ok(back.faces.every(f=>!f.visible),kind+' CURVED: no cut face is seen');
    assert.equal(back.radiusAxis,null);
    assert.ok([...back.arcs,...back.creases].some(item=>item.runs.some(run=>run.hidden)),kind+' CURVED: some edge is behind the surface');
  }
  // the eighths: a seven-eighths sphere shows its whole limb circle, a single octant none of it (its outline is made by its three rims)
  assert.deepEqual(Object.fromEntries(Object.entries(CUT_PIECES).map(([k,v])=>[k,v.limb])),{HALF:3,QUARTER:1,OCTANT:0,THREE_QUARTERS:5,SEVEN_EIGHTHS:6});
  // the drawn extent is the piece, not the whole sphere: a quarter wedge is narrower and an octant lower than the sphere they were cut from
  const scaleOf=plan=>solidFigureSpec(plan,solveSolidFigure(plan)).frame.scale;
  const whole=figure({unit:'cm',solids:[{kind:'SPHERE',radius:5,names:{center:'O'}}],dims:[{radius:'center'}]});
  assert.ok(scaleOf(sphereCut({kind:'OCTANT'}))>scaleOf(whole),'an octant is drawn larger than the sphere it came from');
  assert.equal(scaleOf(sphereCut({kind:'SEVEN_EIGHTHS'})),scaleOf(whole),'seven eighths keep the whole limb circle');
  // a plan without cut has no cut model: the plain sphere and hemisphere are what they were
  for(const kind of ['SPHERE','HEMISPHERE'])assert.equal('cut' in solveSolidFigure(figure({solids:[{kind,radius:3,names:{center:'O'}}]})).solids[0],false);
});
test('E27: a cut sphere is refused with explicit codes where the engine cannot draw it',()=>{
  const bad=(cut,expected,over,solidOver)=>assert.throws(()=>solveSolidFigure(sphereCut(cut,over,solidOver)),code(expected),expected);
  bad({kind:'CAP'},'SOLID_SPHERE_CUT_KIND_UNSUPPORTED:CAP');
  bad({kind:'HALF',offset:1},'SOLID_SPHERE_CUT_OFF_CENTRE');
  bad({kind:'HALF',offset:0.5,facing:'CUT'},'SOLID_SPHERE_CUT_OFF_CENTRE');
  bad({kind:'HALF',explode:true},'SOLID_SPHERE_CUT_EXPLODE_UNSUPPORTED');
  bad({kind:'HALF',facing:'BACK'},'SOLID_SPHERE_CUT_FACING_INVALID');
  bad({kind:'HALF',colour:'red'},'SOLID_SPHERE_CUT_INVALID');
  bad({},'SOLID_SPHERE_CUT_INVALID');bad('HALF','SOLID_SPHERE_CUT_INVALID');bad(['HALF'],'SOLID_SPHERE_CUT_INVALID');bad({kind:3},'SOLID_SPHERE_CUT_INVALID');
  // a radius needs a seen radius
  bad({kind:'HALF',facing:'CURVED'},'SOLID_SPHERE_CUT_RADIUS_HIDDEN');
  // only a SPHERE is cut, and a cut sphere does not nest or count
  for(const solid of [{kind:'HEMISPHERE',radius:3},{kind:'CYLINDER',radius:3,height:4},{kind:'CONE',radius:3,height:4}])
    assert.throws(()=>solveSolidFigure(figure({solids:[{...solid,cut:{kind:'HALF'}}],dims:[{height:true}]})),code('SOLID_SPHERE_CUT_UNSUPPORTED:'+solid.kind));
  assert.throws(()=>solveSolidFigure(figure({solids:[{id:'s1',kind:'CYLINDER',radius:4,height:8},{id:'s2',kind:'SPHERE',radius:3,inside:'s1',cut:{kind:'HALF'}}],dims:[{solid:'s1',height:true}]})),code('SOLID_SPHERE_CUT_NEST_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'SPHERE',radius:3,cut:{kind:'HALF'},count:{vertices:true}}]})),code('SOLID_COUNT_UNSUPPORTED:SPHERE'));
  // planes cutting a polyhedron stay `cuts`; a sphere does not take them
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'SPHERE',radius:3,cuts:[{through:[['AB','1/2'],['BC','1/2'],['CD','1/2']]}]}],dims:[{radius:'center'}]})),code('SOLID_CUT_UNSUPPORTED:SPHERE'));
  // no other section on a sphere
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'SPHERE',radius:3,cut:{kind:'HALF'}}],section:{kind:'AXIAL'},dims:[{radius:'center'}]})),code('SOLID_SECTION_UNSUPPORTED'));
});
test('E27: every piece and both facings are composed, read back by the independent observer, with the cut faces filled and hidden edges dashed',async()=>{
  for(const [kind,want] of Object.entries(CUT_PIECES)){
    const svg=await sphereSvg(sphereCut({kind}));
    assert.equal((svg.match(/data-role="cut-face"/g)??[]).length,want.fills,kind+' fills');
    assert.equal((svg.match(/data-role="sphere-limb"/g)??[]).length,want.limb,kind+' limb stretches');
    assert.equal((svg.match(/data-role="cut-crease"/g)??[]).length,want.creases.length,kind+' radii');
    assert.equal((svg.match(/data-role="cut-arc"/g)??[]).length,want.faces.length,kind+' rim arcs (one piece each when nothing is hidden)');
    assert.doesNotMatch(svg,/stroke-dasharray/,kind+': nothing is behind the piece');
    assert.match(svg,/data-role="center-dot"/);assert.match(svg,/data-kind="RADIUS"/);
    // the fill lies beneath every stroke
    assert.ok(svg.indexOf('data-role="cut-face"')<svg.indexOf('data-role="cut-arc"'));
    const back=await sphereSvg(sphereCut({kind,facing:'CURVED'},{dims:undefined}));
    assert.doesNotMatch(back,/data-role="cut-face"/,kind+' CURVED has no seen cut face');
    assert.match(back,/stroke-dasharray/,kind+' CURVED shows its far edges dashed');
  }
});
test('E27: the observer reads a quarter wedge back and catches a figure that disagrees with its plan',async()=>{
  const plan=sphereCut({kind:'QUARTER'});
  const svg=await sphereSvg(plan);
  const failing=async(tampered,prefix,againstPlan=plan)=>{const r=await audit(againstPlan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const element=pattern=>svg.match(pattern)[0];
  // a radius drawn solid where it is behind, a fill missing, a fill with a moved corner, a fill painted over the strokes
  const crease=element(/<line id="s1-crease-\+Z-1"[^>]*\/>/);
  await failing(svg.replace(crease,crease.replace(' stroke-width',' stroke-dasharray="5 4" stroke-width')),'SOLID_EDGE_VISIBILITY_MISMATCH');
  const fills=[...svg.matchAll(/<g data-layer="20"><path id="cut-face-[^>]*\/><\/g>/g)].map(m=>m[0]);
  assert.equal(fills.length,2);
  await failing(svg.replace(fills[0],''),'SOLID_SPHERE_CUT_FACE_SET_MISMATCH');
  await failing(svg.replace(fills[0],fills[0].replace(/data-faces="([^"]+)"/,'data-faces="$1 Z++"')),'SOLID_SPHERE_CUT_FACE');
  const moved=fills[0].replace(/ d="M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+)/,(all,a,b,c,d)=>` d="M ${a} ${b} L ${Number(c)+9} ${d}`);
  await failing(svg.replace(fills[0],moved),'SOLID_SPHERE_CUT_FACE_SHAPE_MISMATCH');
  await failing(svg.replace(fills[0],'').replace('</svg>',fills[0]+'</svg>'),'SOLID_SPHERE_CUT_FACE_NOT_BENEATH');
  // a rim arc that stops short of its end, one drawn as another quadrant, one missing
  const rim=element(/<path id="s1-rim-X\+\+-1"[^>]*\/>/);
  await failing(svg.replace(rim,rim.replace(/ ([\d.]+) ([\d.]+)"\/>$/,(all,x,y)=>` ${Number(x)+7} ${y}"/>`)),'SOLID_SPHERE_CUT_ARC_ENDPOINT_OFF');
  await failing(svg.replace(rim,rim.replace('data-arc="X++"','data-arc="X-+"')),'SOLID_SPHERE_CUT_ARC');
  await failing(svg.replace(`<g data-layer="40">${rim}</g>`,''),'SOLID_SPHERE_CUT_ARC_SET_MISMATCH');
  // the limb circle: a stretch removed, or the dot of the centre
  const limb=element(/<path id="s1-limb-1"[^>]*\/>/);
  await failing(svg.replace(`<g data-layer="40">${limb}</g>`,''),'SOLID_SPHERE_CUT_LIMB_MISMATCH');
  const dot=element(/<circle id="centre-s1"[^>]*\/>/);
  await failing(svg.replace(`<g data-layer="45">${dot}</g>`,''),'SOLID_SPHERE_CUT_CENTRE_DOT_MISMATCH');
  await failing(svg.replace(dot,dot.replace(/ cx="([\d.]+)"/,(all,x)=>` cx="${Number(x)+6}"`)),'SOLID_SPHERE_CUT_CENTRE_DOT_OFF');
  // the radius dimension line: moved off its radius
  const dim=element(/<line id="dim-1-line"[^>]*\/>/);
  await failing(svg.replace(dim,dim.replace(/ y2="([\d.]+)"/,(all,y)=>` y2="${Number(y)+9}"`)),'SOLID_SPHERE_CUT_RADIUS_LINE_MISMATCH');
  // the figure against the plan of another piece, and of the other facing
  await failing(svg,'SOLID_SPHERE_CUT',sphereCut({kind:'OCTANT'}));
  await failing(svg,'SOLID_SPHERE_CUT',sphereCut({kind:'QUARTER',facing:'CURVED'},{dims:undefined}));
  // an element of the solid the plan knows nothing about
  await failing(svg.replace('</svg>','<circle id="x" data-role="mystery" data-solid="s1" cx="5" cy="5" r="2"/></svg>'),'SOLID_SPHERE_CUT_ELEMENT_UNKNOWN');
});
test('E27: the observer checks the stretches of dashed edges behind a curved-side piece',async()=>{
  const plan=sphereCut({kind:'QUARTER',facing:'CURVED'},{dims:undefined});
  const svg=await sphereSvg(plan);
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const dashed=svg.match(/<path id="s1-rim-[^"]*"[^>]*data-vis="hidden"[^>]*\/>/)[0];
  await failing(svg.replace(dashed,dashed.replace(' stroke-dasharray="5 4"','').replace('data-vis="hidden"','data-vis="solid"')),'SOLID_SPHERE_CUT_BREAK_MISMATCH');
  const solid=svg.match(/<path id="s1-rim-[^"]*"[^>]*data-vis="solid"[^>]*\/>/)[0];
  await failing(svg.replace(solid,solid.replace(' stroke-width',' stroke-dasharray="5 4" stroke-width')),'SOLID_EDGE_VISIBILITY_MISMATCH');
  // a stretch whose break is moved: split a solid rim piece at the wrong place
  const pieces=[...svg.matchAll(/<path id="(s1-rim-[^"]*-\d)"[^>]*data-t0="([\d.]+)" data-t1="([\d.]+)"[^>]*\/>/g)].filter(m=>m[2]!=='0'||m[3]!=='1');
  assert.ok(pieces.length>0,'a rim arc is cut where the depth test changes');
  const piece=svg.match(new RegExp(`<path id="${pieces[0][1]}"[^>]*\\/>`))[0];
  await failing(svg.replace(piece,piece.replace(/data-t1="[\d.]+"/,`data-t1="${(Number(pieces[0][3])+0.2).toFixed(3)}"`)),'SOLID_SPHERE_CUT_');
});
test('E27: cut spheres beside other solids share one scale, and a cut-sphere panel joins a grid',async()=>{
  // two halves side by side (each shows its own disk) and an octant beside a cylinder
  const halves=figure({unit:'cm',solids:[{id:'s1',kind:'SPHERE',radius:3,cut:{kind:'HALF'}},{id:'s2',kind:'SPHERE',radius:3,cut:{kind:'HALF'}}],dims:[{solid:'s1',radius:'center'},{solid:'s2',radius:'center'}]});
  const svg=await sphereSvg(halves);
  assert.equal((svg.match(/data-role="cut-face"/g)??[]).length,2);assert.equal((svg.match(/data-kind="RADIUS"/g)??[]).length,2);
  const mixed=figure({unit:'cm',solids:[{id:'s1',kind:'SPHERE',radius:3,cut:{kind:'OCTANT'}},{id:'s2',kind:'CYLINDER',radius:3,height:5}],dims:[{solid:'s1',radius:'center'},{solid:'s2',height:true}]});
  await sphereSvg(mixed);
  // the octant's radius dimension is the radius that is seen; the other solid's dimensions are untouched
  const plan=gridOf([solidPanel({capability:'solid-figure-v1',unit:'cm',solids:halves.solids,dims:halves.dims},'한 번 자른 두 조각'),
    solidPanel({capability:'solid-figure-v1',unit:'cm',solids:[{id:'s1',kind:'SPHERE',radius:3,cut:{kind:'OCTANT'}}],dims:[{solid:'s1',radius:'center'}]},'8조각 중 한 조각')]);
  const checked=compositePanels(plan),framed={...plan,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))};
  const small={baseFontPx:16,displayScale:0.7,fontFloorCssPx:11};
  const composed=await composeCompositeCandidate({plan:framed,panels:checked.map(item=>({plan:item.plan,model:solveSolidFigure(item.plan)})),identity:assetIdentity('solid-cut-sphere-grid|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:small});
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]).slice(0,500));
  assert.ok(composed.panels.every(item=>item.staticAudit.status==='PASS'),JSON.stringify(composed.panels.map(item=>item.staticAudit)));
});

// --- E28: faces shaded by name (no vertex names), edge numbers in a narrow panel at the large grid font, the body of a level section -------------------
const frustum5=(over={})=>figure({unit:'cm',solids:[{kind:'FRUSTUM',base:{kind:'REGULAR',n:5,side:4},height:6,topScale:0.6,names:'..........'}],dims:[{height:true}],...over});
const failingAudit=async(plan,svg,prefix)=>{const r=await audit(plan,svg);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
test('E28: faces are shaded by their face name with no vertex names, each in its own tint, and the observer reads every face back',async()=>{
  const faces=[{face:'top',fill:'MEDIUM'},{face:'bottom',fill:'MEDIUM'},{face:'side0',fill:'WARM'},{face:'side1',fill:'GREEN'},{face:'side2',fill:'ROSE'},{face:'side3',fill:'VIOLET'},{face:'side4'}];
  const plan=frustum5({highlights:faces});
  const model=solveSolidFigure(plan);
  assert.deepEqual(model.highlights.map(h=>h.face),faces.map(f=>f.face));
  assert.equal('fill' in model.highlights[6],false,'the default tint is not recorded');
  const svg=await sphereSvg(plan);
  assert.equal((svg.match(/data-role="highlight-face"/g)??[]).length,7);
  for(const f of faces)assert.match(svg,new RegExp(`<polygon id="highlight-s1-${f.face}" data-role="highlight-face" data-solid="s1" data-face="${f.face}"${f.fill?` data-fill="${f.fill}"`:''} fill=`));
  assert.match(svg,/data-face="side0" data-fill="WARM" fill="#f2a65a" fill-opacity="0.42"/);
  assert.match(svg,/data-face="side4" fill="#7fa6e8" fill-opacity="0.32"/);
  assert.match(svg,/data-face="top" data-fill="MEDIUM" fill="#7fa6e8" fill-opacity="0.55"/);
  assert.ok(svg.lastIndexOf('data-role="highlight-face"')<svg.indexOf('data-role="edge"'),'the fills lie beneath the strokes');
  // a pyramid has bottom and side faces only; the faces of a named solid can be shaded too, and the polygon form takes a tint as well
  const pyramid=figure({solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:5,names:'ABCDE'}],highlights:[{face:'bottom'},{face:'side1',fill:'WARM'}]});
  await sphereSvg(pyramid);
  const poly=figure({solids:[cuboid()],segments:[{from:'E',to:'G'},{from:'G',to:'C'},{from:'E',to:'C'}],highlights:[{polygon:['E','G','C'],fill:'GREEN'}]});
  const polySvg=await sphereSvg(poly);
  assert.match(polySvg,/data-role="highlight-face" data-polygon="EGC" data-fill="GREEN" fill="#6fcf97"/);
  // tampering: a tint changed, a corner moved, a shaded face missing, a face shaded twice or another face drawn
  const element=name=>svg.match(new RegExp(`<polygon id="highlight-s1-${name}"[^>]*\\/>`))[0];
  await failingAudit(plan,svg.replace(element('side0'),element('side0').replace('data-fill="WARM"','data-fill="GREEN"')),'SOLID_HIGHLIGHT_FILL_MISMATCH');
  await failingAudit(plan,svg.replace(element('side4'),element('side4').replace('data-face="side4"','data-face="side4" data-fill="ROSE"')),'SOLID_HIGHLIGHT_FILL_MISMATCH');
  await failingAudit(plan,svg.replace(element('side1'),element('side1').replace(/points="([\d.]+),([\d.]+)/,(all,x,y)=>`points="${Number(x)+8},${y}`)),'SOLID_HIGHLIGHT_FACE_VERTEX_OFF');
  await failingAudit(plan,svg.replace(`<g data-layer="20">${element('side3')}</g>`,''),'SOLID_HIGHLIGHT_FACE_SET_MISMATCH');
  await failingAudit(plan,svg.replace(element('side3'),element('side3').replace('data-face="side3"','data-face="side2"')),'SOLID_HIGHLIGHT_FACE_SET_MISMATCH');
  await failingAudit(plan,svg.replace(element('top'),element('top').replace('data-face="top"','data-face="bottom"')),'SOLID_HIGHLIGHT_FACE');
  // the figure against a plan that shades other faces
  await failingAudit(frustum5({highlights:faces.slice(0,6)}),svg,'SOLID_HIGHLIGHT_FACE_SET_MISMATCH');
});
test('E28: a face highlight that names no face of the solid, or two things at once, or a tint that does not exist, is refused',()=>{
  const bad=(highlights,expected,over)=>assert.throws(()=>solveSolidFigure(frustum5({highlights,...over})),code(expected),expected);
  bad([{face:'side9'}],'SOLID_HIGHLIGHT_FACE_UNKNOWN:side9');
  bad([{face:'bottom'},{face:'bottom'}],'SOLID_HIGHLIGHT_INVALID');
  bad([{face:'top',polygon:['A','B','C']}],'SOLID_HIGHLIGHT_INVALID');
  bad([{}],'SOLID_HIGHLIGHT_INVALID');
  bad([{face:'top',fill:'PINK'}],'SOLID_HIGHLIGHT_FILL_INVALID');
  bad([{face:3}],'SOLID_HIGHLIGHT_INVALID');
  bad([{face:'top',colour:'red'}],'SOLID_HIGHLIGHT_INVALID');
  bad([{face:'top',solid:'s9'}],'SOLID_HIGHLIGHT_INVALID');
  bad(Array.from({length:9},(_,k)=>({face:'side'+(k%5)})),'SOLID_HIGHLIGHT_INVALID');
  // several polyhedra need the solid id; a round solid has no named faces; a cut polyhedron's faces are not named
  const two=highlights=>figure({solids:[{id:'s1',kind:'PYRAMID',base:{kind:'RECT',width:3,depth:3},height:4,names:'ABCDE'},{id:'s2',kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:3,names:'FGHIJKLM'}],highlights});
  assert.throws(()=>solveSolidFigure(two([{face:'bottom'}])),code('SOLID_HIGHLIGHT_INVALID'));
  assert.equal(solveSolidFigure(two([{solid:'s2',face:'top'},{solid:'s1',face:'side0'}])).highlights.length,2);
  assert.throws(()=>solveSolidFigure(figure({solids:[{id:'s1',kind:'CYLINDER',radius:2,height:4}],dims:[{height:true}],highlights:[{solid:'s1',face:'top'}]})),code('SOLID_HIGHLIGHT_INVALID'));
  assert.throws(()=>solveSolidFigure(cutCube([{through:midCut}],{unit:'cm',highlights:[{face:'cut1'}]})),code('SOLID_HIGHLIGHT_FACE_UNSUPPORTED:CUT'));
  // eight highlights are allowed
  assert.equal(solveSolidFigure(frustum5({highlights:[{face:'top'},{face:'bottom'},...[0,1,2,3,4].map(k=>({face:'side'+k}))]})).highlights.length,7);
});
test('E28: edge numbers of a pyramid in a narrow grid panel at the large font each find a place: a squeezed-out number goes first on the next try',async()=>{
  const plan={capability:'solid-figure-v1',panelWidth:GRID_PANEL_WIDTH,solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:5,names:'ABCDE',count:{edges:true}}],...meta};
  const composed=await composeSolidFigurePanel({plan,model:solveSolidFigure(plan),identity,typographyPolicy:{baseFontPx:29.3,displayScale:1,fontFloorCssPx:11}});
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]).slice(0,400));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  assert.equal((composed.svg.match(/data-label-role="count-edge"/g)??[]).length,8);
  // with room for nothing there is still an explicit refusal, not a figure with a number far away
  const crowded={...plan,solids:[{kind:'PRISM',base:{kind:'RECT',width:1,depth:1},height:30,names:'.'.repeat(8),count:{vertices:true,edges:true}}]};
  const refused=await composeSolidFigurePanel({plan:crowded,model:solveSolidFigure(crowded),identity,typographyPolicy:{baseFontPx:29.3,displayScale:1,fontFloorCssPx:11}});
  assert.equal(refused.status,'SOLID_LABELS_NO_ROOM');
});
const levelPlan=(solid,section,dims)=>figure({unit:'cm',solids:[solid],section:{kind:'LEVEL',...section},dims});
test('E28: a level section can shade the body below or above its plane (a frustum below a cone, the small cone above), read back as the hull of its circles',async()=>{
  const cases=[
    [{kind:'CONE',radius:6,height:8},{at:'1/2',fill:'BOTTOM'},[{radius:'bottom'},{level:'bottom'},{level:'top'},{radius:'level'}]],
    [{kind:'CONE',radius:6,height:8},{at:'1/3',fill:'TOP'},[{level:'top'}]],
    [{kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:6},{at:'1/2',fill:'BOTTOM'},[{level:true}]],
    [{kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:6},{at:'1/2',fill:'TOP'},[{level:'top'}]],
    [{kind:'CYLINDER',radius:4,height:7},{at:'2/3',fill:'BOTTOM'},[{level:true}]]
  ];
  for(const [solid,section,dims] of cases){
    const plan=levelPlan(solid,section,dims);
    const model=solveSolidFigure(plan);
    assert.equal(model.section.fill,section.fill);
    const svg=await sphereSvg(plan);
    assert.equal((svg.match(/data-role="body-fill"/g)??[]).length,1,solid.kind+section.fill);
    assert.match(svg,new RegExp(`data-role="body-fill" data-solid="s1" data-side="${section.fill}"`));
    assert.ok(svg.indexOf('data-role="body-fill"')<svg.indexOf('data-role="level-fill"'),'the body is shaded beneath the section');
  }
  // without fill the figure is what it was: no body polygon
  assert.doesNotMatch(await sphereSvg(levelPlan({kind:'CONE',radius:6,height:8},{at:'1/2'},[{radius:'bottom'},{level:'bottom'}])),/body-fill/);
  // tampering: the polygon's corner moved in, a circle of the body left outside it, the wrong side, no polygon at all
  const plan=levelPlan({kind:'CONE',radius:6,height:8},{at:'1/2',fill:'BOTTOM'},[{radius:'bottom'},{level:'bottom'},{level:'top'},{radius:'level'}]);
  const svg=await sphereSvg(plan);
  const body=svg.match(/<polygon id="body-s1"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(body,body.replace(/points="([\d.]+),([\d.]+)/,(all,x,y)=>`points="${Number(x)+30},${y}`)),'SOLID_BODY_FILL_MISMATCH');
  await failingAudit(plan,svg.replace(body,body.replace('data-side="BOTTOM"','data-side="TOP"')),'SOLID_BODY_FILL_MISMATCH:attributes');
  await failingAudit(plan,svg.replace(`<g data-layer="20">${body}</g>`,''),'SOLID_BODY_FILL_SET_MISMATCH');
  await failingAudit(levelPlan({kind:'CONE',radius:6,height:8},{at:'1/2'},[{radius:'bottom'},{level:'bottom'}]),svg,'SOLID_BODY_FILL_SET_MISMATCH');
  const flat=body.replace(/points="[^"]*"/,(all)=>{const pts=all.slice(8,-1).split(' ').map(p=>p.split(',').map(Number));const top=Math.min(...pts.map(p=>p[1]));return `points="${pts.map(([x,y])=>`${x},${Math.max(y,top+40)}`).join(' ')}"`;});
  await failingAudit(plan,svg.replace(body,flat),'SOLID_BODY_FILL_MISMATCH');
});
test('E28: a level fill is refused where it has no body to shade',()=>{
  const bad=(solid,section,expected)=>assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[solid],section,dims:[{level:true}]})),code(expected),expected);
  bad({kind:'CONE',radius:4,height:6,orientation:'APEX_DOWN'},{kind:'LEVEL',at:'1/2',fill:'BOTTOM'},'SOLID_SECTION_FILL_UNSUPPORTED:APEX_DOWN');
  bad({kind:'CONE',radius:4,height:6},{kind:'LEVEL',at:'1/2',fill:'MIDDLE'},'SOLID_SECTION_FILL_INVALID');
  bad({kind:'CONE',radius:4,height:6},{kind:'AXIAL',fill:'BOTTOM'},'SOLID_SECTION_INVALID');
  bad({kind:'CONE',radius:4,height:6},{kind:'LEVEL',at:'1/2',colour:'blue'},'SOLID_SECTION_INVALID');
});

// --- E28b: the vertices of a solid with no names are written by reference (#b0, #t2, #apex, #v5) -------------------------------------------------
const bare=(over={})=>figure({unit:'cm',solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:4},height:4,names:'........'}],...over});
const segmentLines=(plan)=>solidFigureSpec(plan,solveSolidFigure(plan)).prims.filter(p=>p.role==='segment').map(p=>[p.x1,p.y1,p.x2,p.y2]);
test('E28b: a reference is the same vertex as its name; the model keys an unnamed vertex "<solid>.<slot>" and a named one by its name',()=>{
  const byName=figure({unit:'cm',solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:4},height:4,names:'ABCDEFGH'}],segments:[{from:'B',to:'E',style:'SOLID'},{from:'C',to:'H',style:'SOLID'}],dims:[{edge:'AB'}]});
  const byRef=bare({segments:[{from:'#b1',to:'#t0',style:'SOLID'},{from:'#b2',to:'#v7',style:'SOLID'}],dims:[{edge:['#b0','#b1']}]});
  assert.deepEqual(segmentLines(byRef),segmentLines(byName));
  const model=solveSolidFigure(byRef);
  assert.deepEqual(model.segments.map(s=>[s.from,s.to]),[['s1.b1','s1.t0'],['s1.b2','s1.t3']]);// #v7 is the 8th vertex: the top ring's last
  assert.deepEqual([model.dims[0].from,model.dims[0].to,model.dims[0].tex],['s1.b0','s1.b1','4\\,\\mathrm{cm}']);
  // a name and a reference may be mixed, and a named vertex written by reference keeps its name as its key
  const mixed=figure({unit:'cm',solids:[cuboid()],segments:[{from:'#b0',to:'#t2'}],dims:[{edge:['F','#b1']},{from:'#t0',to:'C'}]});// base FGHE, top BCDA
  const m=solveSolidFigure(mixed);
  assert.deepEqual(m.segments.map(s=>[s.from,s.to]),[['F','D']]);
  assert.deepEqual(m.dims.map(d=>[d.from,d.to]),[['F','G'],['B','C']]);
  // a pyramid has #b<i> and #apex (and #v<i> in model order); a frustum, like a prism, has two rings
  const pyramid=figure({unit:'cm',solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:5,names:'.....'}],dims:[{edge:['#b0','#apex']},{edge:['#v4','#v1']}]});
  assert.deepEqual(solveSolidFigure(pyramid).dims.map(d=>[d.from,d.to]),[['s1.b0','s1.apex'],['s1.apex','s1.b1']]);
  const frustum=frustum5({segments:[{from:'#b0',to:'#t0',style:'AUTO'}]});
  assert.deepEqual(solveSolidFigure(frustum).segments.map(s=>[s.from,s.to]),[['s1.b0','s1.t0']]);
});
test('E28b: references name the solid when there are several, and each refusal has its own code',()=>{
  const bad=(over,expected,solids)=>assert.throws(()=>solveSolidFigure(solids?figure({unit:'cm',solids,...over}):bare(over)),code(expected),expected);
  bad({segments:[{from:'#x0',to:'#b1'}]},'SOLID_VREF_INVALID');
  bad({segments:[{from:'b0',to:'#b1x'}]},'SOLID_NAME_UNKNOWN');// a plain word is a name, and no such name exists
  bad({segments:[{from:'#b0#',to:'#b1'}]},'SOLID_VREF_INVALID');
  bad({segments:[{from:'#b4',to:'#b1'}]},'SOLID_VREF_UNKNOWN:#b4');
  bad({segments:[{from:'#t4',to:'#b1'}]},'SOLID_VREF_UNKNOWN:#t4');
  bad({segments:[{from:'#v8',to:'#b1'}]},'SOLID_VREF_UNKNOWN:#v8');
  bad({segments:[{from:'#apex',to:'#b1'}]},'SOLID_VREF_UNKNOWN:#apex');// a prism has no apex
  bad({segments:[{from:'#b1',to:'#b1'}]},'SOLID_NAME_UNKNOWN');
  bad({dims:[{edge:['#b0','#t2']}]},'SOLID_DIM_SEGMENT_NOT_DRAWN:s1.b0-s1.t2');// a face diagonal is no drawn edge
  bad({dims:[{edge:['#b0']}]},'SOLID_DIMS_INVALID');
  bad({dims:[{edge:5}]},'SOLID_DIMS_INVALID');
  bad({marks:{rightAngles:[{at:'#b0',refs:['#b1','#b1']}]}},'SOLID_MARKS_INVALID');
  bad({marks:{equalLengths:[{segments:[['#b0','#b1'],['#b0','#t0','#t1']]}]}},'SOLID_MARKS_INVALID');
  bad({marks:{rightAngles:[{at:'#b0',refs:['#b1','#b9']}]}},'SOLID_VREF_UNKNOWN:#b9');
  bad({highlights:[{polygon:['#b0','#b1','#b2','#t0']}]},'SOLID_HIGHLIGHT_NOT_PLANAR');
  bad({highlights:[{polygon:['#b0','#b1','#b2']}]},'SOLID_HIGHLIGHT_EDGE_NOT_DRAWN:s1.b2-s1.b0');
  // two polyhedra: an unprefixed reference that fits both is ambiguous; the solid id settles it, and a missing solid or a round one is refused
  const two=[{id:'s1',kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:3,names:'........'},{id:'s2',kind:'PYRAMID',base:{kind:'RECT',width:2,depth:2},height:3,names:'.....'},{id:'s3',kind:'CYLINDER',radius:1,height:2}];
  bad({segments:[{from:'#b0',to:'#b1'}]},'SOLID_VREF_AMBIGUOUS:#b0',two);
  bad({segments:[{from:'#apex',to:'#b1'}]},'SOLID_VREF_AMBIGUOUS:#b1',two);
  bad({segments:[{from:'s9#b0',to:'s1#b1'}]},'SOLID_VREF_SOLID_UNKNOWN:s9',two);
  bad({segments:[{from:'s3#b0',to:'s1#b1'}]},'SOLID_VREF_UNSUPPORTED:CYLINDER',two);
  const model=solveSolidFigure(figure({unit:'cm',solids:two,segments:[{from:'#t0',to:'s1#b1'},{from:'#apex',to:'s2#b1'}],dims:[{edge:['s1#b0','s1#b1']}]}));
  assert.deepEqual(model.segments.map(s=>[s.from,s.to]),[['s1.t0','s1.b1'],['s2.apex','s2.b1']]);// #t0 and #apex fit one solid each
  // a solid with cuts has no base ring any more: its vertices are named or nothing
  const cut=cutCube([{through:midCut}],{unit:'cm',segments:[{from:'#b0',to:'#b1'}]});
  assert.throws(()=>solveSolidFigure(cut),code('SOLID_VREF_UNKNOWN'));
  assert.throws(()=>solveSolidFigure(cutCube([{through:midCut}],{unit:'cm',segments:[{from:'s1#b0',to:'F'}]})),code('SOLID_VREF_UNSUPPORTED:CUT'));
});
test('E28b: an unnamed cube with a corner pyramid composes with every reference kind and the observer reads each back',async()=>{
  const plan=bare({
    segments:[{from:'#b1',to:'#b3',style:'AUTO',role:'REF'},{from:'#b1',to:'#t0',style:'AUTO',role:'REF'},{from:'#b3',to:'#t0',style:'AUTO',role:'REF'}],
    highlights:[{polygon:['#b0','#b1','#b3'],fill:'WARM'}],
    marks:{rightAngles:[{at:'#b0',refs:['#b1','#b3']}],equalLengths:[{count:1,segments:[['#b0','#b1'],['#b0','#b3'],['#b0','#t0']]}],angles:[{refs:['#b1','#b3','#t0'],arcs:1}]},
    dims:[{edge:['#b0','#t0'],label:'a'},{edge:['#b0','#b1'],label:'a'}]
  });
  const svg=await sphereSvg(plan);
  assert.match(svg,/<line id="segment-s1\.b1-s1\.b3" data-role="segment" data-edge="s1\.b1-s1\.b3"/);
  assert.match(svg,/id="highlight-s1\.b0-s1\.b1-s1\.b3" data-role="highlight-face" data-polygon="s1\.b0-s1\.b1-s1\.b3"/);
  assert.match(svg,/data-role="right-angle-mark" data-mark="ra1" data-at="s1\.b0" data-refs="s1\.b1-s1\.b3"/);
  assert.match(svg,/data-mark="eq1" data-edge="s1\.b0-s1\.b1" data-mark-index="1"/);
  assert.match(svg,/data-segment="s1\.b0-s1\.t0"/);
  // tampering: an end of a segment moved, a segment named after other vertices, a shaded corner moved, a right angle at another vertex
  const seg=svg.match(/<line id="segment-s1\.b1-s1\.b3"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(seg,seg.replace(/x2="([\d.]+)"/,(all,v)=>`x2="${Number(v)+8}"`)),'SOLID_SEGMENT_ENDPOINT_OFF');
  await failingAudit(plan,svg.replace(seg,seg.replace('data-edge="s1.b1-s1.b3"','data-edge="s1.b1-s1.t3"')),'SOLID_SEGMENT_');
  const poly=svg.match(/<polygon id="highlight-s1\.b0-s1\.b1-s1\.b3"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(poly,poly.replace(/points="([\d.]+),([\d.]+)/,(all,x,y)=>`points="${Number(x)+9},${y}`)),'SOLID_HIGHLIGHT_VERTEX_OFF');
  const ra=svg.match(/<polyline id="ra1"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(ra,ra.replace('data-at="s1.b0"','data-at="s1.b1"')),'SOLID_RIGHT_ANGLE_MARK_OWNER');
  // the same figure against a plan that points at other vertices
  await failingAudit({...plan,segments:[{from:'#b1',to:'#b3',style:'AUTO',role:'REF'},{from:'#b2',to:'#t0',style:'AUTO',role:'REF'},{from:'#b3',to:'#t0',style:'AUTO',role:'REF'}]},svg,'SOLID_SEGMENT_');
  // the lengths are read back too: a plan that swaps two dimensioned edges of different length fails against the figure it did not make
  const box=dims=>figure({unit:'cm',solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:3},height:2,names:'........'}],dims});
  const boxSvg=await sphereSvg(box([{edge:['#b0','#b1']},{edge:['#b1','#b2']},{edge:['#b1','#t1']}]));
  assert.match(boxSvg,/data-tex="4\\,\\mathrm\{cm\}"/);assert.match(boxSvg,/data-segment="s1\.b1-s1\.t1"/);
  await failingAudit(box([{edge:['#b0','#b1']},{edge:['#b1','#t1']},{edge:['#b1','#b2']}]),boxSvg,'SOLID_DIM_VALUE_MISMATCH');
});

// --- E28b: net face labels, right angles at net corners, circles left out of a cylinder / cone net -----------------------------------------------------
const triPrismNet=(net={},over={})=>figure({unit:'cm',net:{solid:{kind:'PRISM',base:{kind:'POLYGON',points:[[0,0],[4,0],[0,3]]},height:6,names:'......'},root:'side2',
  joins:[['side2','side1'],['side1','side0'],['side1','top'],['side1','bottom']],dims:[{face:'side2',edge:0}],...net},...over});
test('E28b: net face labels write a face area exactly, a number is checked against it, a symbol is not; right angles need a true right corner',()=>{
  const m=solveSolidFigure(triPrismNet({faceLabels:[{face:'top'},{face:'bottom',text:'6'},{face:'side1',text:'S'},{face:'side0',text:'2\\pi r h'}],rightAngles:[{face:'top',corner:0},{face:'bottom',corner:2}]}));
  assert.deepEqual(m.faceLabels.map(f=>[f.face,f.tex,f.numeric]),[['top','6\\,\\mathrm{cm}^2',true],['bottom','6\\,\\mathrm{cm}^2',true],['side1','S',false],['side0','2\\pi r h',false]]);
  assert.deepEqual(m.rightAngles,[{face:'top',corner:0},{face:'bottom',corner:2}]);
  assert.equal(labelNumber('6\\,\\mathrm{cm}^2'),6);assert.ok(Math.abs(labelNumber('48\\pi\\,\\mathrm{cm}^2')-48*Math.PI)<1e-9);
  // a net with no dims and no names is readable text when it carries face labels; without them it is refused
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',net:{kind:'CYLINDER',radius:4,height:6}})),code('SOLID_FIGURE_NEEDS_A_LABEL'));
  assert.equal(solveSolidFigure(figure({unit:'cm',net:{kind:'CYLINDER',radius:4,height:6,faceLabels:[{face:'rect'}]}})).faceLabels[0].tex,'48\\pi\\,\\mathrm{cm}^2');
  assert.equal(solveSolidFigure(figure({unit:'cm',net:{kind:'CONE',radius:3,slant:5,faceLabels:[{face:'sector'},{face:'base',text:'9\\pi'}]}})).faceLabels.map(f=>f.tex).join('|'),'15\\pi\\,\\mathrm{cm}^2|9\\pi\\,\\mathrm{cm}^2');
  // the plan without the new fields has none of them in its model
  assert.deepEqual(['faceLabels','rightAngles','excluded'].map(k=>k in solveSolidFigure(triPrismNet())),[false,false,false]);
});
test('E28b: net face labels, right angles and excluded circles are refused with explicit codes',()=>{
  const bad=(net,expected,over)=>assert.throws(()=>solveSolidFigure(triPrismNet(net,over)),code(expected),expected);
  bad({faceLabels:'top'},'SOLID_FACE_LABEL_INVALID');
  bad({faceLabels:[]},'SOLID_FACE_LABEL_INVALID');
  bad({faceLabels:[{face:'top',tone:'x'}]},'SOLID_FACE_LABEL_INVALID');
  bad({faceLabels:[{face:3}]},'SOLID_FACE_LABEL_INVALID');
  bad({faceLabels:[{face:'top'},{face:'top'}]},'SOLID_FACE_LABEL_INVALID');
  bad({faceLabels:[{face:'nope'}]},'SOLID_NET_FACE_UNKNOWN');
  bad({faceLabels:[{face:'top',text:'7'}]},'SOLID_FACE_LABEL_VALUE_MISMATCH:f1');
  bad({faceLabels:[{face:'top',text:'6 cm²'}]},'SOLID_FACE_LABEL_INVALID:f1');
  bad({faceLabels:[{face:'top',text:5}]},'SOLID_FACE_LABEL_INVALID:f1');
  bad({solid:{kind:'PRISM',base:{kind:'POLYGON',points:[[0,0],[2,0],[0,Math.E]]},height:6,names:'......'},dims:[{face:'side2',edge:0,label:'a'}],faceLabels:[{face:'top'}]},'SOLID_FACE_LABEL_NOT_EXPRESSIBLE:f1');// an area with no short exact form
  bad({rightAngles:[]},'SOLID_NET_RIGHT_ANGLE_INVALID');
  bad({rightAngles:[{face:'top',corner:3}]},'SOLID_NET_RIGHT_ANGLE_INVALID');
  bad({rightAngles:[{face:'top',corner:0.5}]},'SOLID_NET_RIGHT_ANGLE_INVALID');
  bad({rightAngles:[{face:'top',corner:0},{face:'top',corner:0}]},'SOLID_NET_RIGHT_ANGLE_INVALID');
  bad({rightAngles:[{face:'top',corner:0,size:2}]},'SOLID_NET_RIGHT_ANGLE_INVALID');
  bad({rightAngles:[{face:'nope',corner:0}]},'SOLID_NET_FACE_UNKNOWN');
  bad({rightAngles:[{face:'top',corner:1}]},'SOLID_NET_RIGHT_ANGLE_NOT_RIGHT:top:1:right_at=0');// the message names the corner that is right
  bad({rightAngles:[{face:'bottom',corner:0}]},'SOLID_NET_RIGHT_ANGLE_NOT_RIGHT:bottom:0:right_at=2');
  bad({excluded:['bottom']},'SOLID_NET_EXCLUDED_UNSUPPORTED:POLYHEDRON');
  const round=(net,expected)=>assert.throws(()=>solveSolidFigure(figure({unit:'cm',net:{...net}})),code(expected),expected);
  round({kind:'CYLINDER',radius:4,height:6,excluded:['rect'],faceLabels:[{face:'rect'}]},'SOLID_NET_EXCLUDED_INVALID');
  round({kind:'CYLINDER',radius:4,height:6,excluded:['top','top'],faceLabels:[{face:'rect'}]},'SOLID_NET_EXCLUDED_INVALID');
  round({kind:'CYLINDER',radius:4,height:6,excluded:[],faceLabels:[{face:'rect'}]},'SOLID_NET_EXCLUDED_INVALID');
  round({kind:'CONE',radius:3,slant:5,excluded:['bottom'],faceLabels:[{face:'sector'}]},'SOLID_NET_EXCLUDED_INVALID');
  round({kind:'CYLINDER',radius:4,height:6,rightAngles:[{face:'rect',corner:0}],faceLabels:[{face:'rect'}]},'SOLID_NET_RIGHT_ANGLE_UNSUPPORTED:CYLINDER');
  round({kind:'CYLINDER',radius:4,height:6,faceLabels:[{face:'side0'}]},'SOLID_NET_FACE_UNKNOWN');
  round({kind:'CONE',radius:3,slant:5,faceLabels:[{face:'rect'}]},'SOLID_NET_FACE_UNKNOWN');
});
const textOf=(svg,id)=>svg.match(new RegExp(`<g data-layer="90"><g id="${id}"[^>]*>`))[0];
test('E28b: a prism net with face areas and right-angle squares composes, and the observer reads each label and square back',async()=>{
  const plan=triPrismNet({highlights:[{face:'top'},{face:'bottom'}],faceLabels:[{face:'top'},{face:'bottom',text:'6'},{face:'side1',text:'S'}],rightAngles:[{face:'top',corner:0},{face:'bottom',corner:2}]});
  const svg=await sphereSvg(plan);
  assert.equal((svg.match(/data-label-role="face-label"/g)??[]).length,3);
  assert.match(svg,/<g id="face-label-top" data-label-kind="AREA_LABEL" data-label-role="face-label"/);
  assert.match(svg,/data-face-of="bottom" data-tex="6\\,\\mathrm\{cm\}\^2"/);
  assert.match(svg,/<polyline id="net-ra-top-0" data-role="net-right-angle" data-face="top" data-corner="0" stroke="#111"/);
  // tampering: a number that is not the area, a label moved out of its face, a missing label, a square moved, wrongly placed, missing or extra
  const top=textOf(svg,'face-label-top');
  await failingAudit(plan,svg.replace(top,top.replace('data-tex="6\\,\\mathrm{cm}^2"','data-tex="7\\,\\mathrm{cm}^2"')),'SOLID_FACE_LABEL_VALUE_MISMATCH');
  await failingAudit(plan,svg.replace(top,top.replace('data-tex="6\\,\\mathrm{cm}^2"','data-tex="6"')),'SOLID_FACE_LABEL_UNIT_MISSING');
  await failingAudit(plan,svg.replace(top,top.replace(/translate\(([\d.]+) ([\d.]+)\)/,(all,x,y)=>`translate(${Number(x)+110} ${y})`)),'SOLID_FACE_LABEL_OUTSIDE_FACE');
  const side=textOf(svg,'face-label-side1');
  await failingAudit(plan,svg.replace(side,'<g data-layer="90"><g id="face-label-side1x" data-label-role="face-label" data-face-of="side1x">'),'SOLID_FACE_LABEL_');
  await failingAudit(triPrismNet({highlights:[{face:'top'},{face:'bottom'}],faceLabels:[{face:'top'},{face:'bottom',text:'6'}],rightAngles:[{face:'top',corner:0},{face:'bottom',corner:2}]}),svg,'SOLID_FACE_LABEL_SET_MISMATCH');
  const ra=svg.match(/<polyline id="net-ra-top-0"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(ra,ra.replace(/points="([\d.]+),([\d.]+) ([\d.]+),([\d.]+)/,(all,a,b,c,d)=>`points="${a},${b} ${Number(c)+5},${Number(d)+3}`)),'SOLID_NET_RIGHT_ANGLE_GEOMETRY');
  await failingAudit(plan,svg.replace(ra,ra.replace('data-corner="0"','data-corner="1"')),'SOLID_NET_RIGHT_ANGLE_');
  await failingAudit(plan,svg.replace(`<g data-layer="55">${ra}</g>`,''),'SOLID_NET_RIGHT_ANGLE_SET_MISMATCH');
  await failingAudit(triPrismNet({highlights:[{face:'top'},{face:'bottom'}],faceLabels:[{face:'top'},{face:'bottom',text:'6'},{face:'side1',text:'S'}],rightAngles:[{face:'top',corner:0}]}),svg,'SOLID_NET_RIGHT_ANGLE_SET_MISMATCH');
  // the observer re-derives the right corner from the 3D solid: a plan that names a corner that is no right angle fails against this figure
  await failingAudit(triPrismNet({highlights:[{face:'top'},{face:'bottom'}],faceLabels:[{face:'top'},{face:'bottom',text:'6'},{face:'side1',text:'S'}],rightAngles:[{face:'top',corner:1},{face:'bottom',corner:2}]}),svg,'SOLID_NET_RIGHT_ANGLE_NOT_RIGHT:top:1');
});
test('E28b: a cylinder net and a cone net leave out the circles that are not part of the surface; face labels sit inside their faces',async()=>{
  const cyl=figure({unit:'cm',net:{kind:'CYLINDER',radius:4,height:6,dims:[{part:'rect-width',label:'8\\pi'},{part:'rect-height'}],excluded:['bottom','top'],faceLabels:[{face:'rect',text:'S'}]}});
  const svg=await sphereSvg(cyl);
  assert.equal((svg.match(/data-excluded="1"/g)??[]).length,2);
  assert.match(svg,/<circle id="net-circle-top" data-role="net-circle" data-part="top" data-excluded="1" fill="#fff" stroke="#888" stroke-width="1.6" stroke-dasharray="5 4"/);
  const one=figure({unit:'cm',net:{kind:'CYLINDER',radius:4,height:6,dims:[{part:'rect-width',label:'8\\pi'},{part:'rect-height'}],excluded:['top'],faceLabels:[{face:'rect',text:'S'},{face:'bottom'}]}});
  const oneSvg=await sphereSvg(one);
  assert.equal((oneSvg.match(/data-excluded="1"/g)??[]).length,1);
  assert.match(oneSvg,/<circle id="net-circle-bottom" data-role="net-circle" data-part="bottom" fill="#f4f6fa" stroke="#111"/);
  assert.match(oneSvg,/data-face-of="bottom" data-tex="16\\pi\\,\\mathrm\{cm\}\^2"/);
  // a net without the field keeps its bytes: plain circles, no data-excluded
  const plainSvg=await sphereSvg(figure({unit:'cm',net:{kind:'CYLINDER',radius:4,height:6,dims:[{part:'rect-height'}]}}));
  assert.doesNotMatch(plainSvg,/data-excluded|#888|data-face-of/);
  // tampering: a circle drawn solid again, a circle dashed that the plan keeps, a face label moved into the neighbouring circle
  const circle=svg.match(/<circle id="net-circle-top"[^>]*\/>/)[0];
  await failingAudit(cyl,svg.replace(circle,circle.replace(' stroke-dasharray="5 4"','')),'SOLID_NET_EXCLUDED_STYLE_MISMATCH:top');
  await failingAudit(cyl,svg.replace(circle,circle.replace(' data-excluded="1"','')),'SOLID_NET_EXCLUDED_SET_MISMATCH:top');
  await failingAudit(figure({unit:'cm',net:{kind:'CYLINDER',radius:4,height:6,dims:[{part:'rect-width',label:'8\\pi'},{part:'rect-height'}],excluded:['bottom'],faceLabels:[{face:'rect',text:'S'}]}}),svg,'SOLID_NET_EXCLUDED_SET_MISMATCH');
  const label=textOf(svg,'face-label-rect');
  await failingAudit(cyl,svg.replace(label,label.replace(/translate\(([\d.]+) ([\d.]+)\)/,(all,x,y)=>`translate(${x} ${Number(y)-95})`)),'SOLID_FACE_LABEL_OUTSIDE_FACE');
  // a cone: the base is left out, both faces are labelled (the sector area is exact: pi r l)
  const cone=figure({unit:'cm',net:{kind:'CONE',radius:3,slant:5,dims:[{part:'slant'},{part:'radius'}],excluded:['base'],faceLabels:[{face:'sector'},{face:'base',text:'\\pi r^2'}]}});
  const coneSvg=await sphereSvg(cone);
  assert.match(coneSvg,/data-part="base" data-excluded="1"/);assert.match(coneSvg,/data-face-of="sector" data-tex="15\\pi\\,\\mathrm\{cm\}\^2"/);
  const baseCircle=coneSvg.match(/<circle id="net-circle-base"[^>]*\/>/)[0];
  await failingAudit(cone,coneSvg.replace(baseCircle,baseCircle.replace('stroke="#888"','stroke="#111"')),'SOLID_NET_EXCLUDED_STYLE_MISMATCH:base');
  const sector=textOf(coneSvg,'face-label-sector');
  await failingAudit(cone,coneSvg.replace(sector,sector.replace('data-tex="15\\pi\\,\\mathrm{cm}^2"','data-tex="16\\pi\\,\\mathrm{cm}^2"')),'SOLID_FACE_LABEL_VALUE_MISMATCH');
});

// --- E29: regular polyhedra (4, 8, 12, 20 faces) and bipyramids ---------------------------------------------------------------------------------------
const regular=(faces,over={},solidOver={})=>figure({unit:'cm',solids:[{kind:'REGULAR_POLYHEDRON',faces,side:2,...solidOver}],...over});
const bipyramid=(over={},solidOver={})=>figure({unit:'cm',solids:[{kind:'BIPYRAMID',base:{kind:'REGULAR',n:5,side:3},height:2.4,...solidOver}],...over});
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
test('E29: each regular polyhedron has its vertices, edges and faces, every edge as long as `side`, three to five edges at a vertex, standing on the floor',()=>{
  for(const [faces,V,E,sides,valence] of [[4,4,6,3,3],[8,6,12,3,4],[12,20,30,5,3],[20,12,30,3,5]]){
    const solid=solveSolidFigure(regular(faces)).solids[0];
    assert.equal(solid.kind,'REGULAR_POLYHEDRON');
    assert.deepEqual([solid.vertices.length,solid.edges.length,solid.faces.length],[V,E,faces]);
    assert.equal(V-E+faces,2);// Euler's formula
    for(const [a,b] of solid.edges)assert.ok(Math.abs(distance(solid.vertices[a].p,solid.vertices[b].p)-2)<1e-9,`${faces} edge ${a}-${b}`);
    assert.ok(solid.faces.every(f=>f.idx.length===sides));
    for(let i=0;i<V;i++)assert.equal(solid.edges.filter(e=>e.includes(i)).length,valence);
    assert.ok(Math.abs(Math.min(...solid.vertices.map(v=>v.p[2])))<1e-12);
    // all vertices on one sphere about the centre of the figure
    const c=solid.vertices.reduce((s,v)=>s.map((x,k)=>x+v.p[k]/V),[0,0,0]),radii=solid.vertices.map(v=>distance(v.p,c));
    assert.ok(Math.max(...radii)-Math.min(...radii)<1e-9);
    assert.deepEqual(solid.faces.map(f=>f.id),[...Array(faces).keys()].map(k=>'f'+k));
    // the vertices are letters A, B, ... unless named; exact (unrounded) coordinates, so a length is written exactly
    assert.deepEqual(solid.vertices.slice(0,3).map(v=>v.name),['A','B','C']);
  }
  const model=solveSolidFigure(regular(12,{dims:[{edge:['#v0','#v1']}]}));
  assert.equal(model.dims[0].tex,'2\\,\\mathrm{cm}');
  // the tetrahedron stands on a face, the icosahedron on a vertex, the octahedron on a vertex, the dodecahedron on a face
  const flat=n=>solveSolidFigure(regular(n)).solids[0].vertices.filter(v=>v.p[2]<1e-9).length;
  assert.deepEqual([4,8,12,20].map(flat),[3,1,5,1]);
});
test('E29: a bipyramid is two pyramids on one base: ring, upper apex, lower apex, faces top<i> and bottom<i>',()=>{
  const solid=solveSolidFigure(bipyramid()).solids[0];
  assert.deepEqual([solid.vertices.length,solid.edges.length,solid.faces.length],[7,15,10]);
  assert.deepEqual(solid.faces.map(f=>f.id),['top0','top1','top2','top3','top4','bottom0','bottom1','bottom2','bottom3','bottom4']);
  assert.ok(Math.abs(solid.vertices[5].p[2]-4.8)<1e-9&&Math.abs(solid.vertices[6].p[2])<1e-9&&solid.vertices.slice(0,5).every(v=>Math.abs(v.p[2]-2.4)<1e-9));
  assert.deepEqual(countedEdges(solid).slice(0,6),[[0,1],[1,2],[2,3],[3,4],[0,4],[0,5]]);// the ring (closing edge last), then up to the upper apex
  assert.deepEqual(countedEdges(solid).slice(-5),[[0,6],[1,6],[2,6],[3,6],[4,6]]);
  // any convex base works; a rectangle gives the square-like octahedron shape
  assert.equal(solveSolidFigure(bipyramid({},{base:{kind:'RECT',width:4,depth:3}})).solids[0].vertices.length,6);
});
test('E29: references and face highlights of the new solids',()=>{
  const pent=bipyramid({segments:[{from:'#apex',to:'#apex2',style:'DASHED'}],dims:[{edge:['#b0','#b1'],label:'a'}]},{names:'.......'});
  assert.deepEqual(solveSolidFigure(pent).segments.map(s=>[s.from,s.to]),[['s1.apex','s1.apex2']]);
  assert.deepEqual(solveSolidFigure(bipyramid({dims:[{edge:['#b4','#v5'],label:'l'}]},{names:'.......'})).dims.map(d=>[d.from,d.to]),[['s1.b4','s1.apex']]);
  assert.deepEqual(solveSolidFigure(regular(20,{segments:[{from:'#v0',to:'#v11'}],dims:[{edge:['#v0','#v1'],label:'a'}]},{names:'.'.repeat(12)})).segments.map(s=>[s.from,s.to]),[['s1.v0','s1.v11']]);
  const bad=(over,expected,solidOver,build=regular)=>assert.throws(()=>solveSolidFigure(build===regular?regular(20,over,solidOver):bipyramid(over,solidOver)),code(expected),expected);
  bad({segments:[{from:'#b0',to:'#v1'}]},'SOLID_VREF_UNKNOWN:#b0',{names:'.'.repeat(12)});// a regular polyhedron has no ring
  bad({segments:[{from:'#apex',to:'#v1'}]},'SOLID_VREF_UNKNOWN:#apex',{names:'.'.repeat(12)});
  bad({segments:[{from:'#v12',to:'#v1'}]},'SOLID_VREF_UNKNOWN:#v12',{names:'.'.repeat(12)});
  bad({segments:[{from:'#t0',to:'#v1'}]},'SOLID_VREF_UNKNOWN:#t0',{names:'.......'},bipyramid);
  bad({segments:[{from:'#b5',to:'#v1'}]},'SOLID_VREF_UNKNOWN:#b5',{names:'.......'},bipyramid);
  // faces are f0.. for a regular polyhedron (20 here), top<i> and bottom<i> for a bipyramid
  assert.equal(solveSolidFigure(regular(20,{highlights:[{face:'f0'},{face:'f19',fill:'WARM'}]})).highlights.length,2);
  bad({highlights:[{face:'f20'}]},'SOLID_HIGHLIGHT_FACE_UNKNOWN:f20');
  bad({highlights:[{face:'bottom'}]},'SOLID_HIGHLIGHT_FACE_UNKNOWN:bottom');
  assert.equal(solveSolidFigure(bipyramid({highlights:[{face:'top4'},{face:'bottom0'}]})).highlights.length,2);
  bad({highlights:[{face:'side0'}]},'SOLID_HIGHLIGHT_FACE_UNKNOWN:side0',undefined,bipyramid);
  bad({highlights:[{face:'top5'}]},'SOLID_HIGHLIGHT_FACE_UNKNOWN:top5',undefined,bipyramid);
});
test('E29: regular polyhedra and bipyramids are refused with explicit codes where the engine cannot draw them',()=>{
  const bad=(solid,expected,over={})=>assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[solid],...over})),code(expected),expected);
  bad({kind:'REGULAR_POLYHEDRON',faces:6,side:2},'SOLID_REGULAR_FACES_UNSUPPORTED:6');// a cube is a PRISM over a RECT base
  bad({kind:'REGULAR_POLYHEDRON',faces:5,side:2},'SOLID_REGULAR_FACES_UNSUPPORTED:5');
  bad({kind:'REGULAR_POLYHEDRON',faces:'8',side:2},'SOLID_REGULAR_FACES_UNSUPPORTED');
  bad({kind:'REGULAR_POLYHEDRON',side:2},'SOLID_REGULAR_FACES_UNSUPPORTED');
  bad({kind:'REGULAR_POLYHEDRON',faces:8},'SOLID_PARAM_INVALID');
  bad({kind:'REGULAR_POLYHEDRON',faces:8,side:-1},'SOLID_PARAM_INVALID');
  bad({kind:'REGULAR_POLYHEDRON',faces:8,side:2,height:3},'SOLID_PARAM_INVALID');
  bad({kind:'REGULAR_POLYHEDRON',faces:8,side:2,cuts:[{through:[['AB','1/2'],['BC','1/2'],['CD','1/2']]}]},'SOLID_PARAM_INVALID');
  bad({kind:'REGULAR_POLYHEDRON',faces:8,side:2,names:'ABC'},'SOLID_NAMES_INVALID');
  bad({kind:'REGULAR_POLYHEDRON',faces:20,side:2,names:'.'.repeat(12),count:{edges:true}},'SOLID_COUNT_TOO_MANY:edges');// 30 edges, circled numbers go to 20
  bad({kind:'REGULAR_POLYHEDRON',faces:20,side:2,names:'.'.repeat(12),count:{faces:true}},'SOLID_COUNT_FACES_UNSUPPORTED');
  bad({kind:'REGULAR_POLYHEDRON',faces:20,side:2,count:{vertices:true}},'SOLID_COUNT_NAMES_CONFLICT');
  bad({kind:'REGULAR_POLYHEDRON',faces:8,side:2,names:'......'},'SOLID_DIMS_INVALID',{dims:[{height:true,solid:'s1'}]});
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',net:{solid:{kind:'REGULAR_POLYHEDRON',faces:4,side:2},root:'f0',joins:[]}})),code('SOLID_NET_UNSUPPORTED:REGULAR_POLYHEDRON'));
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',net:{solid:{kind:'BIPYRAMID',base:{kind:'RECT',width:2,depth:2},height:2},root:'top0',joins:[]}})),code('SOLID_NET_UNSUPPORTED:BIPYRAMID'));
  bad({kind:'BIPYRAMID',base:{kind:'POLYGON',points:[[0,0],[4,0],[4,2],[2,2],[2,4],[0,4]]},height:2},'SOLID_BASE_NOT_CONVEX');
  bad({kind:'BIPYRAMID',base:{kind:'POLYGON',plane:'XZ',points:[[0,0],[4,0],[2,3]]},height:2},'SOLID_BASE_PLANE_UNSUPPORTED');
  bad({kind:'BIPYRAMID',base:{kind:'RECT',width:2,depth:2}},'SOLID_PARAM_INVALID');
  bad({kind:'BIPYRAMID',base:{kind:'RECT',width:2,depth:2},height:2,apex:[1,1]},'SOLID_PARAM_INVALID');
  bad({kind:'BIPYRAMID',height:2},'SOLID_BASE_INVALID');
  bad({kind:'BIPYRAMID',base:{kind:'RECT',width:2,depth:2},height:2,names:'ABCDE'},'SOLID_NAMES_INVALID');
  bad({kind:'BIPYRAMID',base:{kind:'REGULAR',n:7,side:2},height:2,names:'.........',count:{edges:true}},'SOLID_COUNT_TOO_MANY:edges');// 21 edges
});
test('E29: every regular polyhedron and a bipyramid compose, hidden edges dashed by the depth test, and the independent observer rebuilds each from the plan',async()=>{
  const plans=[
    regular(4,{highlights:[{face:'f0',fill:'WARM'}]},{names:'....',count:{vertices:true}}),
    regular(8,{},{names:'......',count:{vertices:true}}),
    regular(12,{highlights:[{face:'f0',fill:'WARM'},{face:'f1'}]},{names:'.'.repeat(20),count:{vertices:true}}),
    regular(20,{highlights:[{face:'f0',fill:'WARM'},{face:'f1'},{face:'f2'},{face:'f3'},{face:'f4'}]},{names:'.'.repeat(12),count:{vertices:true}}),
    regular(20,{dims:[{edge:['#v0','#v1'],label:'a'}]},{names:'.'.repeat(12)}),
    bipyramid({highlights:[{face:'top0'},{face:'top1'},{face:'top2'},{face:'top3'},{face:'top4',fill:'WARM'}]},{names:'.......',count:{vertices:true,edges:true}}),
    bipyramid({dims:[{edge:['#apex','#b0'],label:'l'}]},{base:{kind:'RECT',width:4,depth:3},height:2,names:'......'})
  ];
  const svgs=[];
  for(const plan of plans){
    const svg=await sphereSvg(plan);
    svgs.push(svg);
    assert.ok((svg.match(/data-role="edge"/g)??[]).length>=6);
  }
  // the icosahedron: the figure shows hidden edges dashed; tamper: one hidden edge drawn solid, a shaded face moved, a face shaded that the plan did not ask for
  const ico=plans[3],svg=svgs[3];
  assert.ok((svg.match(/data-vis="hidden"/g)??[]).length>=6);
  const hidden=svg.match(/<line id="s1-edge-[^"]*" data-role="edge"[^>]*data-vis="hidden"[^>]*\/>/)[0];
  await failingAudit(ico,svg.replace(hidden,hidden.replace(/ stroke-dasharray="[^"]*"/,'').replace('data-vis="hidden"','data-vis="solid"')),'SOLID_EDGE_VISIBILITY_MISMATCH');
  const face=svg.match(/<polygon id="highlight-s1-f2"[^>]*\/>/)[0];
  await failingAudit(ico,svg.replace(face,face.replace(/points="([\d.]+),([\d.]+)/,(all,x,y)=>`points="${Number(x)+9},${y}`)),'SOLID_HIGHLIGHT_FACE_VERTEX_OFF');
  await failingAudit(ico,svg.replace(face,face.replace('data-face="f2"','data-face="f9"')),'SOLID_HIGHLIGHT_FACE');
  // the figure against a plan for another solid
  await failingAudit(regular(12,{},{names:'.'.repeat(20),count:{vertices:true}}),svg,'SOLID_');
  // the observer counts the bipyramid's fifteen edges in the order of the plan (the ring, then up to the upper apex, then down to the lower one): a number moved away from its edge fails
  const bip=plans[5],bipSvg=svgs[5];
  assert.equal((bipSvg.match(/data-label-role="count-edge"/g)??[]).length,15);
  const n1=textOf(bipSvg,'count-e-s1-1');
  await failingAudit(bip,bipSvg.replace(n1,n1.replace(/translate\(([\d.]+) ([\d.]+)\)/,'translate(0 0)')),'SOLID_COUNT_');
});

// --- E28c: a figure with nothing written on it, words on a figure (labels, axis) ---------------------------------------------------------------------
const unnamedCuboid=(over={})=>cuboid({names:'........',...over});
const dropGroup=(svg,id)=>svg.replace(new RegExp(`<g data-layer="90"><g id="${id}"[\\s\\S]*?</svg></g></g>`),'');
test('E28c: a figure with no name, length or word is accepted when something in it is stressed or it is captioned; a bare one is still refused',()=>{
  const bare=[{kind:'CYLINDER',radius:1,height:2}];
  assert.throws(()=>solveSolidFigure(figure({solids:bare})),code('SOLID_FIGURE_NEEDS_A_LABEL'));
  assert.equal(solveSolidFigure(figure({solids:bare,solidCaption:{text:'원기둥'}})).solids.length,1);
  assert.equal(solveSolidFigure(figure({solids:bare,panelWidth:GRID_PANEL_WIDTH})).panelWidth,GRID_PANEL_WIDTH);
  // stressed: a shaded face, a drawn segment, a mark, a section, an axis
  for(const over of [{highlights:[{face:'top'}]},{segments:[{from:'#b0',to:'#t2',style:'AUTO',role:'ACCENT'}]},{marks:{rightAngles:[{at:'#b0',refs:['#b1','#b3']}]}}])
    assert.equal(solveSolidFigure(figure({solids:[unnamedCuboid()],...over})).mode,'SOLIDS');
  assert.equal(solveSolidFigure(figure({solids:bare,section:{kind:'AXIAL'}})).section.kind,'AXIAL');
  assert.equal(solveSolidFigure(figure({solids:[{...bare[0],axis:true}]})).solids[0].axis.label,null);
  // a net: a shaded face or a right angle stresses it, the bare cylinder net is refused as before
  const netOf=over=>figure({unit:'cm',net:{solid:{kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:2,names:'........'},root:'side0',joins:[['side0','side1'],['side1','side2'],['side2','side3'],['side1','top'],['side3','bottom']],...over}});
  assert.throws(()=>solveSolidFigure(netOf({})),code('SOLID_FIGURE_NEEDS_A_LABEL'));
  assert.equal(solveSolidFigure(netOf({highlights:[{face:'top'}]})).highlights.length,1);
  assert.equal(solveSolidFigure(netOf({rightAngles:[{face:'top',corner:0}]})).rightAngles.length,1);
});
test('E28c: words on a figure: a vertex, the axis, a face that faces the viewer, a drawn edge, the slant of a cone; refusals have their own codes',()=>{
  const cone={kind:'CONE',radius:3,height:6,names:{apex:'A'}};
  const m=solveSolidFigure(figure({solids:[cone,{kind:'CYLINDER',radius:2,height:4,axis:{label:'회전축'}}],labels:[{text:'모선',at:{slant:true,solid:'s1'}},{text:'꼭짓점',at:'A'}]}));
  // the axis word of a solid comes first, then the labels in the order written
  assert.deepEqual(m.labels.map(l=>[l.id,l.text,l.at.kind]),[['tl1','회전축','AXIS'],['tl2','모선','SLANT'],['tl3','꼭짓점','VERTEX']]);
  assert.equal(m.solids[1].axis.label,'회전축');assert.equal(m.solids[0].axis,undefined);
  const w=solveSolidFigure(figure({solids:[unnamedCuboid()],labels:[{text:'앞면',at:{face:'side0'}},{text:'윗면',at:{face:'top'}},{text:'모서리',at:{edge:['#b1','#b2']}},{text:'꼭짓점',at:'#t2'}]}));
  assert.deepEqual(w.labels.map(l=>l.at.kind),['FACE','FACE','EDGE','VERTEX']);
  // a labelled axis is drawn even where the solid does not ask for one
  const ax=solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:2,height:4}],labels:[{text:'회전축',at:{axis:true}}]}));
  assert.deepEqual(ax.solids[0].axis,{label:null});
  // a plan without the fields has none of them in its model
  assert.equal('labels' in solveSolidFigure(figure({solids:[cuboid()]})),false);assert.equal('axis' in solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:1,height:2}],dims:[{height:true}]})).solids[0],false);
  const bad=(over,expected,solids=[unnamedCuboid()])=>assert.throws(()=>solveSolidFigure(figure({solids,...over})),code(expected),expected);
  bad({labels:[]},'SOLID_LABELS_INVALID');
  bad({labels:'앞면'},'SOLID_LABELS_INVALID');
  bad({labels:Array.from({length:9},(_,k)=>({text:'가'+k,at:'#b0'}))},'SOLID_LABELS_INVALID');
  bad({labels:[{text:'앞면',at:'#b0',size:2}]},'SOLID_LABELS_INVALID');
  for(const text of ['','앞면 ','$x$','가나다라마바사아자차카타파하거너더러머버서','a\\b',5])bad({labels:[{text,at:'#b0'}]},'SOLID_LABEL_TEXT_INVALID');
  bad({labels:[{text:'앞',at:'Z'}]},'SOLID_LABEL_AT_UNKNOWN:Z');
  bad({labels:[{text:'앞',at:'#b9'}]},'SOLID_VREF_UNKNOWN');
  bad({labels:[{text:'앞',at:7}]},'SOLID_LABEL_AT_INVALID');
  bad({labels:[{text:'앞',at:{}}]},'SOLID_LABEL_AT_INVALID');
  bad({labels:[{text:'앞',at:{face:'top',axis:true}}]},'SOLID_LABEL_AT_INVALID');
  bad({labels:[{text:'앞',at:{face:'top',edge:['#b0','#b1']}}]},'SOLID_LABEL_AT_INVALID');
  bad({labels:[{text:'앞',at:{edge:['#b0','#b1'],solid:'s1'}}]},'SOLID_LABEL_AT_INVALID');
  bad({labels:[{text:'앞',at:{edge:['#b0','#b0']}}]},'SOLID_LABEL_AT_INVALID');
  bad({labels:[{text:'앞',at:{edge:['#b0','#t2']}}]},'SOLID_LABEL_EDGE_NOT_DRAWN:s1.b0-s1.t2');// a space diagonal is no drawn edge
  bad({labels:[{text:'앞',at:{face:'bottom'}}]},'SOLID_LABEL_FACE_HIDDEN:bottom');
  bad({labels:[{text:'앞',at:{face:'side2'}}]},'SOLID_LABEL_FACE_HIDDEN:side2');
  bad({labels:[{text:'앞',at:{face:'nope'}}]},'SOLID_LABEL_FACE_UNKNOWN:nope');
  bad({labels:[{text:'앞',at:{axis:true}}]},'SOLID_LABEL_AXIS_UNSUPPORTED');
  bad({labels:[{text:'앞',at:{slant:true}}]},'SOLID_LABEL_SLANT_UNSUPPORTED');
  bad({labels:[{text:'앞',at:{face:'top'}},{text:'뒤',at:{face:'top'}}]},'SOLID_LABEL_DUPLICATE_TARGET:face:s1|top');
  bad({labels:[{text:'앞',at:'#b0'},{text:'뒤',at:'#b0'}]},'SOLID_LABEL_DUPLICATE_TARGET');
  bad({labels:[{text:'앞',at:{face:'top'}}]},'SOLID_LABEL_FACE_UNSUPPORTED:CUT',[unnamedCuboid({names:'ABCDEFGH',cuts:[{through:[['AD','1/2','M'],['BC','1/2','N'],['CG','1/2','P'],['DH','1/2','Q']]}]})]);
  bad({labels:[{text:'앞',at:{face:'top'}}]},'SOLID_LABEL_FACE_UNSUPPORTED',[{kind:'CYLINDER',radius:1,height:2}]);
  bad({labels:[{text:'앞',at:{axis:true}}]},'SOLID_LABEL_AXIS_UNSUPPORTED',[{kind:'SPHERE',radius:2},{kind:'CYLINDER',radius:1,height:2},{kind:'CONE',radius:1,height:2}]);// two rotation solids and no id
  bad({axis:true},'SOLID_PLAN_INVALID');
  const badAxis=(solid,expected)=>assert.throws(()=>solveSolidFigure(figure({solids:[solid]})),code(expected),expected);
  badAxis({kind:'SPHERE',radius:2,axis:true,names:{center:'O'}},'SOLID_AXIS_UNSUPPORTED:SPHERE');
  badAxis({kind:'HEMISPHERE',radius:2,axis:true,names:{center:'O'}},'SOLID_AXIS_UNSUPPORTED:HEMISPHERE');
  badAxis({kind:'CYLINDER',radius:2,height:3,axis:false},'SOLID_AXIS_INVALID');
  badAxis({kind:'CYLINDER',radius:2,height:3,axis:{label:'회전축',color:'red'}},'SOLID_AXIS_INVALID');
  badAxis({kind:'CYLINDER',radius:2,height:3,axis:{label:'$l$'}},'SOLID_LABEL_TEXT_INVALID');
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',id:'s1',radius:3,height:4},{kind:'SPHERE',radius:2,inside:'s1',axis:true}]})),code('SOLID_AXIS_UNSUPPORTED:SPHERE'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',id:'s1',radius:3,height:4},{kind:'CONE',radius:2,height:2,inside:'s1',axis:true}]})),code('SOLID_AXIS_UNSUPPORTED:NESTED'));
  assert.throws(()=>solveSolidFigure(figure({net:{kind:'CYLINDER',radius:2,height:3,dims:[{part:'rect-height'}]},labels:[{text:'앞',at:'A'}]})),code('SOLID_LABELS_UNSUPPORTED:NET'));
});
test('E28c: the axis of a rotation solid is a dash-dot line beyond both ends and its word stands beside it; the observer reads both back',async()=>{
  // a frustum and a cylinder cut along the axis (the section is shaded): the word 회전축 stands inside the section
  const plan=figure({solids:[{kind:'CONE_FRUSTUM',radius:4,topRadius:2,height:5,axis:{label:'회전축'}}],section:{kind:'AXIAL'},panelWidth:GRID_PANEL_WIDTH});
  const svg=await sphereSvg(plan);
  assert.equal((svg.match(/data-role="axis-line"/g)??[]).length,1);
  assert.match(svg,/<line id="s1-axis" data-role="axis-line" data-solid="s1" stroke="#111" stroke-width="1.1" stroke-dasharray="10 3 2 3" fill="none"/);
  assert.match(svg,/<g id="text-tl1" data-label-kind="COORDINATE_LABEL" data-label-role="text-label"[^>]* data-text-id="tl1" data-at-kind="AXIS" data-target="s1" data-text="회전축"/);
  // the line runs 14 % of the height beyond the bottom centre and the top centre of the solid
  const axis=svg.match(/<line id="s1-axis"[^>]*\/>/)[0],num=name=>Number(axis.match(new RegExp(`${name}="([-\\d.]+)"`))[1]);
  const scale=Number(svg.match(/data-scale="([\d.]+)"/)[1]);
  assert.ok(Math.abs((num('y1')-num('y2'))-scale*Math.cos(20*Math.PI/180)*5*1.28)<0.02*scale*5);
  assert.equal(num('x1'),num('x2'));
  // tampering: the word changed, moved onto the axis, far away, missing; the line moved, made solid, missing
  const label=textOf(svg,'text-tl1');
  await failingAudit(plan,svg.replace(label,label.replace('data-text="회전축"','data-text="대칭축"')),'SOLID_TEXT_LABEL_TEXT_MISMATCH');
  await failingAudit(plan,svg.replace(label,label.replace('data-target="s1"','data-target="s2"')),'SOLID_TEXT_LABEL_TARGET_MISMATCH');
  const at=label.match(/translate\(([-\d.]+) ([-\d.]+)\)/);
  const moved=(dx,dy)=>label.replace(at[0],`translate(${Number(at[1])+dx} ${Number(at[2])+dy})`);
  await failingAudit(plan,svg.replace(label,moved(-400,0)),'SOLID_TEXT_LABEL_FAR_FROM_TARGET');
  await failingAudit(plan,svg.replace(label,moved(num('x1')-Number(at[1])-1,0)),'SOLID_TEXT_LABEL_ON_TARGET');
  await failingAudit(plan,dropGroup(svg,'text-tl1'),'SOLID_TEXT_LABEL_SET_MISMATCH');
  await failingAudit(plan,svg.replace(axis,axis.replace(/y2="[-\d.]+"/,`y2="${num('y2')+9}"`)),'SOLID_AXIS_LINE_MISMATCH');
  await failingAudit(plan,svg.replace(axis,axis.replace(' stroke-dasharray="10 3 2 3"','')),'SOLID_AXIS_NOT_DASH_DOT');
  await failingAudit(plan,svg.replace(`<g data-layer="40">${axis}</g>`,''),'SOLID_AXIS_SET_MISMATCH');
  // the plan against another figure: an axis the plan does not ask for, and a word the plan does not have
  await failingAudit(figure({solids:[{kind:'CONE_FRUSTUM',radius:4,topRadius:2,height:5}],section:{kind:'AXIAL'},dims:[{height:true}],panelWidth:GRID_PANEL_WIDTH}),svg,'SOLID_AXIS_SET_MISMATCH');
  await failingAudit(figure({solids:[{kind:'CONE_FRUSTUM',radius:4,topRadius:2,height:5,axis:true}],section:{kind:'AXIAL'},panelWidth:GRID_PANEL_WIDTH}),svg,'SOLID_TEXT_LABEL_SET_MISMATCH');
});
test('E28c: words on a vertex, a face, an edge and a slant stand where their target is; a vertex word with no room beside it gets a leader; the observer re-derives each target',async()=>{
  const plan=figure({solids:[unnamedCuboid({base:{kind:'RECT',width:5,depth:3},height:3})],labels:[{text:'앞면',at:{face:'side0'}},{text:'윗면',at:{face:'top'}},{text:'모서리',at:{edge:['#b1','#b2']}},{text:'꼭짓점',at:'#t2'}],panelWidth:GRID_PANEL_WIDTH});
  const svg=await sphereSvg(plan);
  assert.equal((svg.match(/data-label-role="text-label"/g)??[]).length,4);
  assert.match(svg,/data-at-kind="FACE" data-target="s1\|side0" data-text="앞면"/);
  assert.match(svg,/data-at-kind="EDGE" data-target="s1.b1-s1.b2" data-text="모서리"/);
  assert.match(svg,/data-at-kind="VERTEX" data-target="s1.t2" data-text="꼭짓점"/);
  const shift=(id,dx,dy)=>{const g=textOf(svg,id),at=g.match(/translate\(([-\d.]+) ([-\d.]+)\)/);return svg.replace(g,g.replace(at[0],`translate(${Number(at[1])+dx} ${Number(at[2])+dy})`));};
  await failingAudit(plan,shift('text-tl1',-300,0),'SOLID_TEXT_LABEL_OUTSIDE_FACE');
  await failingAudit(plan,shift('text-tl2',0,-120),'SOLID_TEXT_LABEL_OUTSIDE_FACE');
  await failingAudit(plan,shift('text-tl3',-400,0),'SOLID_TEXT_LABEL_FAR_FROM_TARGET');
  // a long word on the back corner finds no room beside the vertex in the narrow panel: a leader joins it to the vertex, and the observer checks both ends of the leader
  const long=figure({solids:[unnamedCuboid({base:{kind:'RECT',width:5,depth:3},height:3})],labels:[{text:'가나다라마바사아자',at:'#t2'}],panelWidth:GRID_PANEL_WIDTH});
  const longSvg=await sphereSvg(long);
  const leader=longSvg.match(/<line id="leader-text-tl1"[^>]*\/>/)[0];
  assert.match(longSvg,/data-label-role="text-label"[^>]* data-leader="1"/);
  await failingAudit(long,longSvg.replace(leader,leader.replace(/x2="[-\d.]+"/,all=>`x2="${Number(all.match(/[-\d.]+/)[0])+20}"`)),'SOLID_LEADER_NOT_ATTACHED');
  await failingAudit(long,longSvg.replace(`<g data-layer="40">${leader}</g>`,''),'SOLID_LEADER_MISMATCH');
  // the observer re-derives each target from the plan: a plan that puts the word on another face, edge or vertex fails against this figure
  const other=labels=>figure({solids:[unnamedCuboid({base:{kind:'RECT',width:5,depth:3},height:3})],labels,panelWidth:GRID_PANEL_WIDTH});
  await failingAudit(other([{text:'앞면',at:{face:'side1'}},{text:'윗면',at:{face:'top'}},{text:'모서리',at:{edge:['#b1','#b2']}},{text:'꼭짓점',at:'#t2'}]),svg,'SOLID_TEXT_LABEL_TARGET_MISMATCH');
  await failingAudit(other([{text:'앞면',at:{face:'side0'}},{text:'윗면',at:{face:'top'}},{text:'모서리',at:{edge:['#b0','#b1']}},{text:'꼭짓점',at:'#t2'}]),svg,'SOLID_TEXT_LABEL_TARGET_MISMATCH');
  await failingAudit(other([{text:'앞면',at:{face:'side0'}},{text:'윗면',at:{face:'top'}},{text:'모서리',at:{edge:['#b1','#b2']}}]),svg,'SOLID_TEXT_LABEL_SET_MISMATCH');
  // a cone: the slant word beside the right silhouette, the apex word on its name
  const cone=figure({solids:[{kind:'CONE',radius:3,height:6,names:{apex:'A'},axis:true}],labels:[{text:'모선',at:{slant:true}},{text:'꼭짓점',at:'A'}],panelWidth:GRID_PANEL_WIDTH});
  const coneSvg=await sphereSvg(cone);
  assert.match(coneSvg,/data-at-kind="SLANT" data-target="s1" data-text="모선"/);
  await failingAudit(cone,coneSvg.replace(textOf(coneSvg,'text-tl1'),textOf(coneSvg,'text-tl1').replace(/translate\(([-\d.]+) ([-\d.]+)\)/,'translate(5 5)')),'SOLID_TEXT_LABEL_FAR_FROM_TARGET');
});
test('E28c: a figure with nothing written on it composes (its caption carries the text) and a plan with no new field keeps its bytes',async()=>{
  const plan=figure({solids:[unnamedCuboid()],highlights:[{face:'top'},{face:'side0',fill:'WARM'}],panelWidth:GRID_PANEL_WIDTH});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]));
  assert.equal(composed.renderedLayout.status,'PASS');
  assert.equal((composed.svg.match(/data-label-role=/g)??[]).length,0);
  // a text-free figure is accepted by the layout check only when it says so: the plain check still wants a label
  const bytes=await sphereSvg(figure({solids:[cuboid()],dims:[{edge:'FG'}],panelWidth:GRID_PANEL_WIDTH}));
  assert.doesNotMatch(bytes,/axis-line|text-label|data-text-id/);
});

// --- E28c-2: face symbols (①, 가, (1)) on net faces, a cone net under 180 degrees, edge labels on net faces ----------------------------------------------
test('E28c: a net face carries a symbol that numbers or names it (circled number, Hangul letter or jamo, number in parentheses); the area rule for numbers is unchanged',()=>{
  const m=solveSolidFigure(triPrismNet({faceLabels:[{face:'top',text:'①'},{face:'bottom',text:'⑩'},{face:'side0',text:'가'},{face:'side1',text:'ㄴ'},{face:'side2',text:'(3)'}]}));
  assert.deepEqual(m.faceLabels.map(f=>[f.face,f.text,f.numeric,f.symbol]),[['top','①',false,true],['bottom','⑩',false,true],['side0','가',false,true],['side1','ㄴ',false,true],['side2','(3)',false,undefined]]);
  assert.ok(FACE_SYMBOL.test('(가)')&&FACE_SYMBOL.test('㉮')&&FACE_SYMBOL.test('(12)')&&FACE_SYMBOL.test('⑳'));
  // (3) is plain ASCII, so it keeps being a TeX symbol as before; anything longer than one symbol outside ASCII is refused
  for(const text of ['①②','가나','①.','a①','㉮㉯','※']){
    assert.equal(FACE_SYMBOL.test(text),false,text);
    assert.throws(()=>solveSolidFigure(triPrismNet({faceLabels:[{face:'top',text}]})),code('SOLID_FACE_LABEL_INVALID:f1'),text);
  }
  // a number is still checked against the area, a circled number is no area
  assert.throws(()=>solveSolidFigure(triPrismNet({faceLabels:[{face:'top',text:'7'}]})),code('SOLID_FACE_LABEL_VALUE_MISMATCH:f1'));
  assert.equal(solveSolidFigure(triPrismNet({faceLabels:[{face:'top',text:'6'}]})).faceLabels[0].symbol,undefined);
});
test('E28c: face symbols are written as ink-sized text inside their faces and the observer reads the characters back',async()=>{
  const plan=triPrismNet({highlights:[{face:'top'},{face:'bottom'}],faceLabels:[{face:'top',text:'①'},{face:'bottom',text:'②'},{face:'side0',text:'가'},{face:'side1',text:'(4)'},{face:'side2',text:'ㄷ'}]},{panelWidth:GRID_PANEL_WIDTH});
  const svg=await sphereSvg(plan);
  assert.match(svg,/<g id="face-label-top" data-label-kind="AREA_LABEL" data-label-role="face-label"[^>]* data-numeric="0" data-face-of="top" data-text="①"/);
  assert.match(svg,/data-face-of="side1" data-tex="\(4\)"/);
  const top=textOf(svg,'face-label-top');
  await failingAudit(plan,svg.replace(top,top.replace('data-text="①"','data-text="②"')),'SOLID_FACE_LABEL_VALUE_MISMATCH');
  await failingAudit(plan,svg.replace(top,top.replace('data-numeric="0"','data-numeric="1"')),'SOLID_FACE_LABEL_VALUE_MISMATCH');
  await failingAudit(plan,svg.replace(top,top.replace(/translate\(([\d.]+) ([\d.]+)\)/,(all,x,y)=>`translate(${Number(x)+150} ${y})`)),'SOLID_FACE_LABEL_OUTSIDE_FACE');
  const swapped=triPrismNet({highlights:[{face:'top'},{face:'bottom'}],faceLabels:[{face:'top',text:'②'},{face:'bottom',text:'②'},{face:'side0',text:'가'},{face:'side1',text:'(4)'},{face:'side2',text:'ㄷ'}]},{panelWidth:GRID_PANEL_WIDTH});
  await failingAudit(swapped,svg,'SOLID_FACE_LABEL_VALUE_MISMATCH:top');
  // the ink-sized box is shorter than the font's line box; a text without the flag keeps the line box
  const typeset=typesetter(),line={id:'a',owner:'o',factRole:'GIVEN',fontPx:30,panelId:'p',kind:'TEXT',text:'①'};
  const full=typeset(line,identity),ink=typeset({...line,tight:true},identity);
  assert.ok(ink.intrinsic.height<0.8*full.intrinsic.height&&ink.intrinsic.width<=full.intrinsic.width+1e-9,JSON.stringify([ink.intrinsic,full.intrinsic]));
  assert.equal(typeset({...line,tight:false},identity).fragmentSha256,full.fragmentSha256);
});
test('E28c: a cone net whose sector is under 180 degrees takes face labels inside the sector (the observer follows the arc by its sweep, not the long way round)',async()=>{
  const cone=figure({unit:'cm',net:{kind:'CONE',radius:2,slant:6,dims:[{part:'slant'}],faceLabels:[{face:'sector'},{face:'base'}]},solidCaption:{text:'원뿔의 전개도'}});
  const svg=await sphereSvg(cone);
  assert.match(svg,/data-face-of="sector" data-tex="12\\pi\\,\\mathrm\{cm\}\^2"/);
  const sector=textOf(svg,'face-label-sector');
  // a label put above the apex (outside the sector, inside the circle the arc closes) or far to the side is outside the sector
  await failingAudit(cone,svg.replace(sector,sector.replace(/translate\(([\d.]+) ([\d.]+)\)/,(all,x,y)=>`translate(${x} ${Number(y)-110})`)),'SOLID_FACE_LABEL_OUTSIDE_FACE');
  await failingAudit(cone,svg.replace(sector,sector.replace(/translate\(([\d.]+) ([\d.]+)\)/,(all,x,y)=>`translate(${Number(x)+260} ${y})`)),'SOLID_FACE_LABEL_OUTSIDE_FACE');
  // a face symbol in the same sector
  const sym=figure({unit:'cm',net:{kind:'CONE',radius:2,slant:6,faceLabels:[{face:'sector',text:'가'},{face:'base',text:'나'}]},solidCaption:{text:'원뿔의 전개도'}});
  await sphereSvg(sym);
});
test('E28c: net edge labels write a length, a symbol or a word at an edge of a face, numbered after the dims; refusals have their own codes',()=>{
  const m=solveSolidFigure(triPrismNet({dims:[{face:'side2',edge:0}],edgeLabels:[{face:'top',edge:0},{face:'top',edge:1,text:'5'},{face:'side0',edge:0,text:'a'},{face:'side0',edge:1,text:'높이'}]}));
  assert.deepEqual(m.dims.map(d=>[d.id,d.face,d.edge,d.numeric,d.word]),[['dim-1','side2',0,true,undefined],['dim-2','top',0,true,undefined],['dim-3','top',1,true,undefined],['dim-4','side0',0,false,undefined],['dim-5','side0',1,false,true]]);
  assert.equal(m.dims[4].tex,'높이');
  assert.equal('word' in m.dims[0],false);
  const bad=(net,expected)=>assert.throws(()=>solveSolidFigure(triPrismNet(net)),code(expected),expected);
  bad({edgeLabels:[]},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:'top'},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:[{face:'top',edge:0,size:2}]},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:[{face:'top',edge:3}]},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:[{face:'top',edge:'0'}]},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:[{face:7,edge:0}]},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:[{face:'top',edge:0,text:5}]},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:[{face:'top',edge:0,text:'가나다라마바사아자차카타파하거너더러머버서'}]},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:[{face:'top',edge:0,text:'밑 변 $'}]},'SOLID_EDGE_LABEL_INVALID');
  bad({edgeLabels:[{face:'nope',edge:0}]},'SOLID_NET_FACE_UNKNOWN');
  bad({edgeLabels:[{face:'top',edge:0,text:'7'}]},'SOLID_DIM_VALUE_MISMATCH:e1');
  bad({edgeLabels:Array.from({length:11},(_,k)=>({face:'side0',edge:k%4,text:'a'}))},'SOLID_EDGE_LABEL_INVALID');
  for(const net of [{kind:'CYLINDER',radius:4,height:6,edgeLabels:[{face:'rect',edge:0}],faceLabels:[{face:'rect'}]},{kind:'CONE',radius:3,slant:5,edgeLabels:[{face:'sector',edge:0}],faceLabels:[{face:'sector'}]}])
    assert.throws(()=>solveSolidFigure(figure({unit:'cm',net})),code('SOLID_EDGE_LABEL_UNSUPPORTED:'+net.kind));
});
test('E28c: a prism net with a length, a symbol and a word at its edges composes and the observer reads each back, the word by its characters',async()=>{
  const plan=triPrismNet({highlights:[{face:'top'}],rightAngles:[{face:'top',corner:0}],edgeLabels:[{face:'side0',edge:0},{face:'side2',edge:1,text:'밑변'},{face:'side1',edge:1,text:'h'}]},{panelWidth:GRID_PANEL_WIDTH,unit:'cm'});
  const svg=await sphereSvg(plan);
  assert.match(svg,/data-dim="dim-3" data-segment="net-edge:side2:1" data-text="밑변"/);
  const word=textOf(svg,'dim-3-label'),len=textOf(svg,'dim-2-label');
  assert.match(word,/data-numeric="0"/);
  await failingAudit(plan,svg.replace(word,word.replace('data-text="밑변"','data-text="높이"')),'SOLID_DIM_WORD_MISMATCH');
  const other=triPrismNet({highlights:[{face:'top'}],rightAngles:[{face:'top',corner:0}],edgeLabels:[{face:'side0',edge:0},{face:'side2',edge:1,text:'높이'},{face:'side1',edge:1,text:'h'}]},{panelWidth:GRID_PANEL_WIDTH,unit:'cm'});
  await failingAudit(other,svg,'SOLID_DIM_WORD_MISMATCH');
  await failingAudit(plan,svg.replace(len,len.replace(/translate\(([\d.]+) ([\d.]+)\)/,'translate(5 5)')),'SOLID_DIM_FAR_FROM_SEGMENT');
});

// --- E28c-3: the two slants of a cone carry the same ticks (marks.equalSlant) --------------------------------------------------------------------------
test('E28c: equalSlant puts the same ticks on both slants of a cone or cone frustum; refusals have their own codes',()=>{
  const cone={kind:'CONE',radius:3,height:6},frustum={kind:'CONE_FRUSTUM',radius:4,topRadius:2,height:5};
  const marks=(solids,equalSlant,more={})=>solveSolidFigure(figure({solids,marks:{equalSlant,...more}})).marks;
  assert.deepEqual(marks([cone],true).equalSlant,[{id:'es1',solid:'s1',count:1}]);
  assert.deepEqual(marks([frustum],{count:2}).equalSlant,[{id:'es1',solid:'s1',count:2}]);
  assert.deepEqual(marks([cone,frustum],[{solid:'s1'},{solid:'s2',count:3,id:'f'}]).equalSlant,[{id:'es1',solid:'s1',count:1},{id:'f',solid:'s2',count:3}]);
  assert.equal('equalSlant' in solveSolidFigure(figure({solids:[cone],dims:[{height:true}]})).marks,false);
  const bad=(solids,equalSlant,expected,more={})=>assert.throws(()=>solveSolidFigure(figure({solids,marks:{equalSlant,...more}})),code(expected),expected);
  bad([{kind:'CYLINDER',radius:2,height:3}],true,'SOLID_MARK_SLANT_UNSUPPORTED');
  bad([cone,frustum],true,'SOLID_MARK_SLANT_UNSUPPORTED');// two cones and no solid id
  bad([cone],{solid:'s9'},'SOLID_MARK_SLANT_UNSUPPORTED:s9');
  bad([cone],{solid:3},'SOLID_MARKS_INVALID');
  bad([cone],false,'SOLID_MARKS_INVALID');
  bad([cone],[],'SOLID_MARKS_INVALID');
  bad([cone],{count:4},'SOLID_MARKS_INVALID');
  bad([cone],{count:0},'SOLID_MARKS_INVALID');
  bad([cone],{count:1.5},'SOLID_MARKS_INVALID');
  bad([cone],{size:2},'SOLID_MARKS_INVALID');
  bad([cone],[{},{}],'SOLID_MARK_GROUP_AMBIGUOUS');// one cone twice (the same count)
  bad([cone,frustum],[{solid:'s1'},{solid:'s2'}],'SOLID_MARK_GROUP_AMBIGUOUS:es2');// two cones with the same ticks read as four equal slants
  bad([cone],[{solid:'s1',count:1},{solid:'s1',count:2}],'SOLID_MARKS_INVALID');
});
test('E28c: equal slant ticks and equal-length ticks never share a count, so no two groups read as one',()=>{
  const solids=[cuboid(),{kind:'CONE',radius:3,height:6}];
  assert.throws(()=>solveSolidFigure(figure({solids,marks:{equalLengths:[{count:1,segments:['FG','HE']}],equalSlant:true}})),code('SOLID_MARK_GROUP_AMBIGUOUS:es1'));
  const m=solveSolidFigure(figure({solids,marks:{equalLengths:[{count:1,segments:['FG','HE']}],equalSlant:{count:2}}})).marks;
  assert.equal(m.equalLengths[0].count,1);assert.equal(m.equalSlant[0].count,2);
});
test('E28c: slant ticks are drawn on the silhouettes at their middle and the observer reads them back from the final SVG',async()=>{
  const plan=figure({solids:[{kind:'CONE',radius:3,height:6},{kind:'CONE_FRUSTUM',radius:4,topRadius:2,height:5}],marks:{equalSlant:[{solid:'s1',count:1},{solid:'s2',count:2}]},solidCaption:{text:'원뿔과 원뿔대'}});
  const svg=await sphereSvg(plan);
  assert.equal((svg.match(/data-role="slant-mark"/g)??[]).length,6);// 1 + 1 for the cone, 2 + 2 for the frustum
  assert.match(svg,/<line id="es1-s1-left-1" data-role="slant-mark" data-solid="s1" data-side="LEFT" data-mark="es1" data-mark-index="1" data-mark-count="1" stroke="#111"/);
  assert.match(svg,/<line id="es2-s2-right-2" data-role="slant-mark" data-solid="s2" data-side="RIGHT" data-mark="es2" data-mark-index="2" data-mark-count="2" stroke="#111"/);
  // the ticks stand on the drawn silhouette lines: each tick's centre is on its slant (within a pixel) and the slant stays unmarked elsewhere
  const num=(el,name)=>Number(el.match(new RegExp(`${name}="([-\\d.]+)"`))[1]);
  const sil=svg.match(/<line id="s1-side-left"[^>]*\/>/)[0],tick=svg.match(/<line id="es1-s1-left-1"[^>]*\/>/)[0];
  const cx=(num(tick,'x1')+num(tick,'x2'))/2,cy=(num(tick,'y1')+num(tick,'y2'))/2;
  assert.ok(Math.abs(cx-(num(sil,'x1')+num(sil,'x2'))/2)<0.01&&Math.abs(cy-(num(sil,'y1')+num(sil,'y2'))/2)<0.01);
  // tampering: a tick moved along its slant, one made too long, a missing tick, a tick on the wrong solid or side, a silhouette bent so the slants differ
  await failingAudit(plan,svg.replace(tick,tick.replace(/y1="([-\d.]+)"/,(all,y)=>`y1="${Number(y)+9}"`)),'SOLID_SLANT_MARK_');
  const moved=svg.match(/<line id="es2-s2-left-1"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(moved,moved.replace(/(x1|x2)="([-\d.]+)"/g,(all,k,x)=>`${k}="${Number(x)+6}"`)),'SOLID_SLANT_MARK_NOT_AT_MIDDLE');
  const longer=svg.match(/<line id="es2-s2-right-1"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(longer,longer.replace(/x2="([-\d.]+)"/,(all,x)=>`x2="${Number(x)+8}"`)),'SOLID_SLANT_MARK_');
  await failingAudit(plan,svg.replace(`<g data-layer="40">${tick}</g>`,''),'SOLID_SLANT_MARK_SET_MISMATCH');
  await failingAudit(plan,svg.replace(tick,tick.replace('data-side="LEFT"','data-side="RIGHT"')),'SOLID_SLANT_MARK_');
  await failingAudit(plan,svg.replace(tick,tick.replace('data-solid="s1"','data-solid="s2"')),'SOLID_SLANT_MARK_');
  const right=svg.match(/<line id="s1-side-right"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(right,right.replace(/y2="([-\d.]+)"/,(all,y)=>`y2="${Number(y)-14}"`)),'SOLID_');
  // the plan against another figure: more ticks than drawn, and a figure without the marks
  await failingAudit(figure({solids:[{kind:'CONE',radius:3,height:6},{kind:'CONE_FRUSTUM',radius:4,topRadius:2,height:5}],marks:{equalSlant:[{solid:'s1',count:2},{solid:'s2',count:3}]},solidCaption:{text:'원뿔과 원뿔대'}}),svg,'SOLID_SLANT_MARK_COUNT');
  await failingAudit(figure({solids:[{kind:'CONE',radius:3,height:6},{kind:'CONE_FRUSTUM',radius:4,topRadius:2,height:5}],marks:{equalSlant:[{solid:'s1',count:1}]},solidCaption:{text:'원뿔과 원뿔대'}}),svg,'SOLID_SLANT_MARK_SET_MISMATCH');
});

// --- E28c-4: a plane through corners of the solid (cuts:[{vertices:["A","C","F"]}]) ---------------------------------------------------------------------
// A cuboid with the top ring A B C D over the bottom ring E F G H (A over E, ...); the plane A C F cuts the corner B off.
const cornerBox=(cuts,over={},solidOver={})=>figure({unit:'cm',solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:3},height:2,names:'EFGHABCD',cuts,...solidOver}],...over});
const namesOf=solid=>solid.vertices.map(v=>v.name);
const faceNamesOf=(solid,id)=>solid.faces.find(f=>f.id===id).idx.map(i=>solid.vertices[i].name).sort();
test('E28c: a plane through three corners cuts the corner off: 7 vertices, 12 edges, 7 faces, the section is a face with those corners',()=>{
  const m=solveSolidFigure(cornerBox([{vertices:['A','C','F']}])),solid=m.solids[0];
  assert.deepEqual(namesOf(solid).sort(),['A','C','D','E','F','G','H']);// B is gone, and no vertex was added
  assert.equal(solid.edges.length,12);assert.equal(solid.faces.length,7);
  assert.deepEqual(faceNamesOf(solid,'cut1'),['A','C','F']);
  assert.equal(solid.cuts[0].removed,1);assert.equal(solid.cuts[0].added,0);assert.deepEqual(solid.cuts[0].vertices,['A','C','F']);assert.deepEqual(solid.cuts[0].through,[]);
  // the faces next to B shrink to triangles, the others stay (Euler: 7 - 12 + 7 = 2)
  assert.deepEqual(solid.faces.map(f=>f.idx.length).sort(),[3,3,3,3,4,4,4]);
  // the edges A-C, C-F and F-A are new; the edges of B are gone
  const edge=(a,b)=>solid.edges.some(([i,j])=>[namesOf(solid)[i],namesOf(solid)[j]].sort().join('')===[a,b].sort().join(''));
  assert.ok(edge('A','C')&&edge('C','F')&&edge('A','F')&&!edge('A','B'));
  // hidden edges follow the depth test: seen from the front right, the cut face ACF faces the viewer
  assert.ok(solid.runs.every(e=>e.runs.length===1));
  // a plane through four corners (a diagonal plane) cuts the cuboid in two equal halves: keep says which one
  assert.throws(()=>solveSolidFigure(cornerBox([{vertices:['A','C','G','E']}])),code('SOLID_CUT_KEEP_AMBIGUOUS'));
  const half=solveSolidFigure(cornerBox([{vertices:['A','C','G','E'],keep:'B'}])).solids[0];
  assert.deepEqual(namesOf(half).sort(),['A','B','C','E','F','G']);assert.equal(half.faces.length,5);assert.equal(half.edges.length,9);
  // corners and edge points together: the plane through F and the middles of AD' ... (three points, one a corner)
  const mixed=solveSolidFigure(cornerBox([{vertices:['F'],through:[['AD','1/2','P'],['BC','1/2','Q']],keep:'G'}])).solids[0];
  assert.ok(namesOf(mixed).includes('P')&&namesOf(mixed).includes('Q')&&namesOf(mixed).includes('F'));
  // the same cut written with references of an unnamed solid is the same solid
  const refs=solveSolidFigure(cornerBox([{vertices:['#t0','#t2','#b1']}],{},{names:'........'})).solids[0];
  assert.deepEqual(refs.vertices.map(v=>v.p),solid.vertices.map(v=>v.p));
  // a pyramid cut through its apex and a base diagonal
  const pyramid=solveSolidFigure(figure({solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:6,names:'ABCDE',cuts:[{vertices:['A','C','E'],keep:'B'}]}]})).solids[0];
  assert.deepEqual(namesOf(pyramid).sort(),['A','B','C','E']);assert.equal(pyramid.faces.length,4);
  // a plan without the field keeps its model
  assert.equal('vertices' in solveSolidFigure(cutCube([{through:midCut}])).solids[0].cuts[0],false);
});
test('E28c: cuts through corners are refused with explicit codes',()=>{
  const bad=(cuts,expected,solidOver={})=>assert.throws(()=>solveSolidFigure(cornerBox(cuts,{},solidOver)),code(expected),expected);
  bad([{vertices:['A','C']}],'SOLID_CUT_INVALID');
  bad([{vertices:[]}],'SOLID_CUT_INVALID');
  bad([{}],'SOLID_CUT_INVALID');
  bad([{vertices:'ACF'}],'SOLID_CUT_INVALID');
  bad([{vertices:['A','C',7]}],'SOLID_CUT_INVALID');
  bad([{vertices:['A','A','C']}],'SOLID_CUT_INVALID');
  bad([{vertices:['A','C','F'],size:1}],'SOLID_CUT_INVALID');
  bad([{vertices:['A','C','F','D','E','H','B']}],'SOLID_CUT_INVALID');// seven points
  bad([{vertices:['A','C','Z']}],'SOLID_CUT_VERTEX_UNKNOWN:Z');
  bad([{vertices:['A','C','F','D']}],'SOLID_CUT_NOT_PLANAR');
  bad([{vertices:['E','F','G']}],'SOLID_CUT_NO_EFFECT');// the plane of a face leaves nothing on one side
  bad([{vertices:['A','C','F'],keep:'A'}],'SOLID_CUT_KEEP_INVALID');// a corner on the plane stays and cannot name a side
  bad([{vertices:['A','C','F'],keep:'Z'}],'SOLID_NAME_UNKNOWN');
  bad([{vertices:['#t0','#t2','#b1']},{vertices:['#t0','#t3','#b0']}],'SOLID_CUT_VERTEX_REF_UNSUPPORTED',{names:'........'});
  bad([{vertices:['s2#b0','#t2','#b1']}],'SOLID_VREF_INVALID',{names:'........'});
  bad([{vertices:['#b9','#t2','#b1']}],'SOLID_VREF_UNKNOWN',{names:'........'});
  bad([{vertices:['#apex','#t2','#b1']}],'SOLID_VREF_UNKNOWN',{names:'........'});
  bad([{vertices:['#q1','#t2','#b1']}],'SOLID_VREF_INVALID',{names:'........'});
  // a corner that was cut away is no corner of the next cut
  assert.throws(()=>solveSolidFigure(cornerBox([{vertices:['A','C','F']},{vertices:['B','D','G']}])),code('SOLID_CUT_VERTEX_UNKNOWN:B'));
  // a cut solid still takes no references afterwards
  assert.throws(()=>solveSolidFigure(cornerBox([{vertices:['#t0','#t2','#b1']}],{segments:[{from:'s1#b0',to:'s1#t0',style:'AUTO'}]},{names:'........'})),code('SOLID_VREF_UNSUPPORTED:CUT'));
});
test('E28c: a cut corner is drawn with its hidden edges dashed, the section shaded, and the observer re-derives the cut from the plan',async()=>{
  const plan=cornerBox([{vertices:['A','C','F']}],{highlights:[{polygon:['A','C','F']}],segments:[{from:'A',to:'C',style:'SOLID',role:'REF'}]});
  const svg=await sphereSvg(plan);
  assert.match(svg,/<polygon id="highlight-ACF" data-role="highlight-face" data-polygon="ACF"/);
  assert.equal((svg.match(/data-role="edge"/g)??[]).length>=12,true);
  // no corner B anywhere in the drawing, and the new edges are drawn
  assert.doesNotMatch(svg,/data-edge="[A-Z]*B[A-Z]*"/);
  assert.match(svg,/data-edge="AC"/);
  // the observer cuts the solid itself: a figure drawn for another cut fails against this plan
  await failingAudit(cornerBox([{vertices:['B','D','G']}],{highlights:[{polygon:['B','D','G']}]}),svg,'SOLID_');
  await failingAudit(cornerBox([{vertices:['A','C','F'],keep:'B'}],{highlights:[{polygon:['A','C','F']}]}),svg,'SOLID_');
  // a hidden edge drawn solid is caught
  const hidden=svg.match(/<line id="s1-edge-[^"]*" data-role="edge"[^>]*data-vis="hidden"[^>]*\/>/);
  if(hidden)await failingAudit(plan,svg.replace(hidden[0],hidden[0].replace(/ stroke-dasharray="[^"]*"/,'').replace('data-vis="hidden"','data-vis="solid"')),'SOLID_EDGE_VISIBILITY_MISMATCH');
  // the unnamed form composes as well: only the new vertices of a cut are unnamed
  const refs=cornerBox([{vertices:['#t0','#t2','#b1']}],{},{names:'........'});
  await sphereSvg({...refs,solidCaption:{text:'한 꼭짓점을 자른 직육면체'}});
});
test('E28c: the two pieces of a cut cuboid are drawn side by side: the piece that is left and the corner pyramid that was cut off',async()=>{
  // the cut-off piece is a pyramid on the triangle B A C with its apex F straight above the right-angle corner B: BF is perpendicular to BA and BC (lengths 4, 3 and 2 as in the cuboid)
  const left={capability:'solid-figure-v1',unit:'cm',solids:[{kind:'PRISM',base:{kind:'RECT',width:4,depth:3},height:2,names:'EFGHABCD',cuts:[{vertices:['A','C','F']}]}],highlights:[{polygon:['A','C','F']}]};
  const off={capability:'solid-figure-v1',unit:'cm',solids:[{kind:'PYRAMID',base:{kind:'POLYGON',points:[[0,0],[4,0],[0,3]]},height:2,apex:[0,0],names:'BACF'}]};
  const plan=gridOf([solidPanel(left,'남은 입체'),solidPanel(off,'잘라 낸 삼각뿔')],{caption:'세 꼭짓점 A, C, F를 지나는 평면으로 직육면체의 한 꼭짓점 B를 자른다'});
  const checked=compositePanels(plan),framed={...plan,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))};
  const composed=await composeCompositeCandidate({plan:framed,panels:checked.map(item=>({plan:item.plan,model:solveSolidFigure(item.plan)})),identity:assetIdentity('solid-cut-corner|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:{baseFontPx:16,displayScale:0.7,fontFloorCssPx:11}});
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]).slice(0,500));
  assert.ok(composed.panels.every(item=>item.staticAudit.status==='PASS'),JSON.stringify(composed.panels.map(item=>item.staticAudit)));
});

// --- E28c-5: five or six solid panels in one grid; a plane perpendicular to the axis through a whole sphere or a hemisphere -----------------------------
const r6=value=>Math.round(value*1e6)/1e6;
const levelOf=(solid,at='1/2',over={})=>figure({solids:[solid],section:{kind:'LEVEL',at},...over,panelWidth:GRID_PANEL_WIDTH});
test('E28c: a plane perpendicular to the axis cuts a sphere or a hemisphere in a circle of radius sqrt(R^2 - (z - zc)^2)',()=>{
  const half=solveSolidFigure(levelOf({kind:'HEMISPHERE',radius:3},'1/2')).section;
  assert.deepEqual([half.kind,half.at,half.z,half.r],['LEVEL','1/2',1.5,r6(Math.sqrt(9-2.25))]);
  const ball=solveSolidFigure(levelOf({kind:'SPHERE',radius:3},'1/3')).section;
  assert.deepEqual([ball.z,ball.r],[2,r6(Math.sqrt(9-1))]);// the plane is 1 below the centre (height 2 of 6)
  assert.equal(solveSolidFigure(levelOf({kind:'SPHERE',radius:3},'1/2')).section.r,3);// through the centre: a great circle
  // a rotation solid keeps winning when it is in the plan, and a named solid is cut
  const both=solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:2,height:4},{kind:'SPHERE',radius:2}],section:{kind:'LEVEL',at:'1/2'}}));
  assert.equal(both.section.solid,'s1');
  assert.equal(solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:2,height:4},{kind:'HEMISPHERE',radius:2}],section:{kind:'LEVEL',at:'1/4',solid:'s2'}})).section.solid,'s2');
  const bad=(solid,section,expected,over={})=>assert.throws(()=>solveSolidFigure(figure({solids:[solid],section,...over,panelWidth:GRID_PANEL_WIDTH})),code(expected),expected);
  bad({kind:'SPHERE',radius:3},{kind:'AXIAL'},'SOLID_SECTION_UNSUPPORTED');
  bad({kind:'HEMISPHERE',radius:3},{kind:'AXIAL'},'SOLID_SECTION_UNSUPPORTED');
  bad({kind:'SPHERE',radius:3,cut:{kind:'HALF'}},{kind:'LEVEL',at:'1/2'},'SOLID_SECTION_UNSUPPORTED');
  bad({kind:'SPHERE',radius:3},{kind:'LEVEL',at:'1/2',fill:'BOTTOM'},'SOLID_SECTION_FILL_UNSUPPORTED:SPHERE');
  bad({kind:'HEMISPHERE',radius:3},{kind:'LEVEL',at:'1/2',fill:'TOP'},'SOLID_SECTION_FILL_UNSUPPORTED:HEMISPHERE');
  bad({kind:'HEMISPHERE',radius:3},{kind:'LEVEL',at:'3/2'},'SOLID_SECTION_INVALID');
  bad({kind:'HEMISPHERE',radius:3},{kind:'LEVEL'},'SOLID_SECTION_INVALID');
  bad({kind:'HEMISPHERE',radius:3},{kind:'LEVEL',at:'1/2',dims:1},'SOLID_SECTION_INVALID');
  bad({kind:'HEMISPHERE',radius:3},{kind:'LEVEL',at:'1/2'},'SOLID_DIMS_INVALID',{dims:[{level:true}]});
  bad({kind:'HEMISPHERE',radius:3},{kind:'LEVEL',at:'1/2'},'SOLID_DIMS_INVALID',{dims:[{radius:'level'}]});
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:3,height:9,id:'s1'},{kind:'SPHERE',radius:3,inside:'s1'}],section:{kind:'LEVEL',at:'1/2',solid:'s2'}})),code('SOLID_SECTION_UNSUPPORTED'));
  // a plan without the section keeps its model
  assert.equal(solveSolidFigure(figure({solids:[{kind:'HEMISPHERE',radius:3,names:{center:'O'}}]})).section,null);
});
test('E28c: a hemisphere and a sphere with a level section compose, the observer reads the circle back, and a moved or resized circle is caught',async()=>{
  for(const [solid,at,r] of [[{kind:'HEMISPHERE',radius:3},'1/2',Math.sqrt(9-2.25)],[{kind:'SPHERE',radius:3},'1/3',Math.sqrt(8)]]){
    const plan=levelOf(solid,at);
    const svg=await sphereSvg(plan);
    assert.match(svg,/<ellipse id="level-s1" data-role="level-fill" data-solid="s1"/);
    assert.equal((svg.match(/data-circle="level"/g)??[]).length,2);
    const scale=Number(svg.match(/data-scale="([\d.]+)"/)[1]),ell=svg.match(/<ellipse id="level-s1"[^>]*\/>/)[0];
    assert.ok(Math.abs(Number(ell.match(/ rx="([-\d.]+)"/)[1])-scale*r)<0.01,'the circle has radius '+r);
    await failingAudit(plan,svg.replace(ell,ell.replace(/ cy="([-\d.]+)"/,(all,y)=>` cy="${Number(y)+8}"`)),'SOLID_LEVEL_ELLIPSE_MISMATCH');
    await failingAudit(plan,svg.replace(ell,ell.replace(/ rx="([-\d.]+)"/,(all,x)=>` rx="${Number(x)+6}"`)),'SOLID_LEVEL_ELLIPSE_MISMATCH');
    const front=svg.match(/<path id="s1-level-front"[^>]*\/>/)[0];
    await failingAudit(plan,svg.replace(`<g data-layer="40">${front}</g>`,''),'SOLID_LEVEL_ARC_MISSING');
    await failingAudit(plan,svg.replace(front,front.replace(/ A ([-\d.]+) ([-\d.]+) /,(all,a,b)=>` A ${Number(a)+7} ${b} `)),'SOLID_');
    // the plan against a figure of another level
    await failingAudit(levelOf(solid,at==='1/2'?'1/4':'1/2'),svg,'SOLID_LEVEL_ELLIPSE_MISMATCH');
  }
});
test('E28c: five and six solid panels make a two-column grid of three rows that still fits the page',()=>{
  assert.equal(COMPOSITE_MAX_SOLID_GRID_PANELS,6);
  const one=()=>solidPanel(hexPrism([seg('B','H')]),'육각기둥');
  for(const count of [5,6]){
    const checked=compositePanels(gridOf(Array.from({length:count},one)));
    assert.equal(checked.length,count);
    assert.deepEqual(compositePanelLayout(checked),{kind:'GRID',columns:2,rows:Math.ceil(count/2)});
    const stack=compositeStackSize(checked.map(item=>figurePanelSize(solveSolidFigure(item.plan))),0,compositePanelLayout(checked));
    assert.equal(stack.width,2*GRID_PANEL_WIDTH+8);assert.equal(stack.rows,3);
    // three rows of the tallest solid panel (400 units, caption row 44) stay under the page limit at the display scale of the 776-unit grid
    assert.ok(stack.height*(298/stack.width)<=640,JSON.stringify(stack));
  }
  assert.throws(()=>compositePanels(gridOf(Array.from({length:7},one))),error=>reason(error)==='PANELS');
  // a solid among plane panels keeps counting as a solid grid
  assert.equal(compositePanels(gridOf([...Array.from({length:5},()=>({caption:{text:'오각형'},plan:triPlane()})),one()])).length,6);
});
test('E28c: five section panels (cylinder, cone, frustum, sphere, hemisphere) compose in one grid, each passes its own observer',async()=>{
  const level=(solid,at='1/2')=>({capability:'solid-figure-v1',solids:[solid],section:{kind:'LEVEL',at}});
  const plan=gridOf([
    solidPanel(level({kind:'CYLINDER',radius:3,height:6}),'원기둥'),solidPanel(level({kind:'CONE',radius:3,height:6}),'원뿔'),solidPanel(level({kind:'CONE_FRUSTUM',radius:3,topRadius:1.5,height:4}),'원뿔대'),
    solidPanel(level({kind:'SPHERE',radius:3},'1/3'),'구'),solidPanel(level({kind:'HEMISPHERE',radius:3}),'반구')
  ],{caption:'회전체를 회전축에 수직인 평면으로 자른 단면은 모두 원이다'});
  const checked=compositePanels(plan),framed={...plan,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))};
  const composed=await composeCompositeCandidate({plan:framed,panels:checked.map(item=>({plan:item.plan,model:solveSolidFigure(item.plan)})),identity:assetIdentity('solid-five-sections|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:{baseFontPx:29.3,displayScale:0.384,fontFloorCssPx:11}});
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]).slice(0,500));
  assert.equal(composed.panels.length,5);
  assert.ok(composed.panels.every(item=>item.staticAudit.status==='PASS'),JSON.stringify(composed.panels.map(item=>item.staticAudit)));
  assert.deepEqual(compositePanelLayout(checked),{kind:'GRID',columns:2,rows:3});
});

// --- E28c-6: several balls in one cylinder -----------------------------------------------------------------------------------------------------------
const ballsIn=(solid,over={})=>figure({unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:18,...solid}],solidCaption:{text:'반지름 3cm인 공 3개'},...over});
// (the radius of a ball in a tight cylinder has no room for its label: the engine's rules keep a label off every stroke and a leader from crossing one, so the balls carry their radius in the caption)
test('E28c: a cylinder holds a stack of balls, or balls at given heights: nested spheres s1b1, s1b2, ... that fit, touch or stand apart, and never overlap',()=>{
  const m=solveSolidFigure(ballsIn({stack:{count:3,radius:3}},{dims:[{solid:'s1b1',radius:'center'}]}));
  assert.deepEqual(m.solids.map(s=>[s.id,s.kind,s.inside,s.centerZ]),[['s1','CYLINDER',null,undefined],['s1b1','SPHERE','s1',3],['s1b2','SPHERE','s1',9],['s1b3','SPHERE','s1',15]]);
  assert.equal(m.dims[0].z,3);assert.equal(m.dims[0].r,3);// the radius of the lowest ball lies at the height of its centre
  const list=solveSolidFigure(ballsIn({inside:[{kind:'SPHERE',radius:3},{kind:'SPHERE',radius:3},{kind:'SPHERE',radius:3,centerZ:15}]}));
  assert.deepEqual(list.solids.slice(1).map(s=>s.centerZ),[3,9,15]);// a ball without centerZ rests on the ball before it
  // different radii and a loose ball; the plan's own solids keep their ids by their place in the plan
  const loose=solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:3,height:18,inside:[{kind:'SPHERE',radius:2},{kind:'SPHERE',radius:3,centerZ:10}]},{kind:'CONE',radius:2,height:3}],solidCaption:{text:'공과 원뿔'}}));
  assert.deepEqual(loose.solids.map(s=>[s.id,s.centerZ]),[['s1',undefined],['s1b1',2],['s1b2',10],['s2',undefined]]);
  // the written-out form is the same model
  const written=solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:3,height:12,id:'s1'},{kind:'SPHERE',radius:3,inside:'s1',centerZ:3},{kind:'SPHERE',radius:3,inside:'s1',centerZ:9}],solidCaption:{text:'공 2개'}}));
  assert.deepEqual(written.solids.map(s=>[s.id,s.centerZ]),[['s1',undefined],['s2',3],['s3',9]]);
  // a plan without the fields keeps its model: a sphere in a cylinder rests on the bottom
  const rest=solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:3,height:6,id:'s1'},{kind:'SPHERE',radius:3,inside:'s1'}],solidCaption:{text:'공 1개'}}));
  assert.equal('centerZ' in rest.solids[1],false);assert.equal(rest.solids[1].points[0].p[2],3);
  const bad=(solid,expected,over={})=>assert.throws(()=>solveSolidFigure(ballsIn(solid,over)),code(expected),expected);
  bad({stack:{count:3,radius:3},height:17},'SOLID_NEST_DOES_NOT_FIT:s1b3');// the third ball reaches above the top
  bad({stack:{count:3,radius:4}},'SOLID_NEST_DOES_NOT_FIT:s1b1');// wider than the cylinder
  bad({inside:[{kind:'SPHERE',radius:3,centerZ:2}]},'SOLID_NEST_DOES_NOT_FIT:s1b1');// below the bottom
  bad({inside:[{kind:'SPHERE',radius:3,centerZ:3},{kind:'SPHERE',radius:3,centerZ:5}]},'SOLID_NEST_OVERLAP:s1b1,s1b2');
  bad({inside:[{kind:'SPHERE',radius:3,centerZ:3},{kind:'SPHERE',radius:2,centerZ:7}]},'SOLID_NEST_OVERLAP:s1b1,s1b2');// 3 + 2 > 4
  bad({stack:{count:3,radius:3},inside:[{kind:'SPHERE',radius:3}]},'SOLID_BALLS_INVALID');
  bad({stack:{count:1,radius:3}},'SOLID_BALLS_INVALID');
  bad({stack:{count:7,radius:1}},'SOLID_BALLS_INVALID');
  bad({stack:{count:2.5,radius:1}},'SOLID_BALLS_INVALID');
  bad({stack:'x'},'SOLID_BALLS_INVALID');
  bad({stack:{count:2,radius:1,gap:1}},'SOLID_BALLS_INVALID');
  bad({stack:{count:2,radius:-1}},'SOLID_PARAM_INVALID');
  bad({stack:{count:2}},'SOLID_PARAM_INVALID');
  bad({inside:[]},'SOLID_BALLS_INVALID');
  bad({inside:[{kind:'CONE',radius:1}]},'SOLID_BALLS_INVALID');
  bad({inside:[{kind:'SPHERE',radius:1,color:'red'}]},'SOLID_BALLS_INVALID');
  bad({inside:['s2']},'SOLID_BALLS_INVALID');
  bad({inside:[{kind:'SPHERE',radius:1,centerZ:'3'}]},'SOLID_PARAM_INVALID');
  bad({inside:Array.from({length:7},()=>({kind:'SPHERE',radius:0.5}))},'SOLID_BALLS_INVALID');
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CONE',radius:3,height:6,stack:{count:2,radius:1}}]})),code('SOLID_BALLS_UNSUPPORTED:CONE'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'SPHERE',radius:2,centerZ:3}]})),code('SOLID_NEST_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:3,height:6,id:'s1'},{kind:'SPHERE',radius:2,inside:'s1',centerZ:-1}]})),code('SOLID_PARAM_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:3,height:18,stack:{count:2,radius:3}},{kind:'CONE',radius:2,height:3,inside:'s1'}]})),code('SOLID_NEST_UNSUPPORTED:MIXED'));
  // the cap of three solids counts the plan's own solids, not the balls they hold
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:1,height:2},{kind:'CYLINDER',radius:1,height:2},{kind:'CYLINDER',radius:1,height:2},{kind:'CYLINDER',radius:1,height:2}]})),code('SOLID_COUNT_INVALID'));
  assert.equal(solveSolidFigure(ballsIn({stack:{count:6,radius:1.5}})).solids.length,7);
});
test('E28c: three balls in a cylinder are drawn at their own heights and the observer re-derives each from the plan: heights, fit, no overlap',async()=>{
  const plan=ballsIn({stack:{count:3,radius:3}},{panelWidth:GRID_PANEL_WIDTH});
  const svg=await sphereSvg(plan);
  assert.equal((svg.match(/data-role="sphere-outline"/g)??[]).length,6);// an upper and a lower half circle for each ball
  assert.equal((svg.match(/data-circle="equator"/g)??[]).length,6);
  assert.match(svg,/id="s1b3-outline-upper"/);
  // each ball is a circle of the cylinder's radius, one above the other on the axis (centres 2 r cos(pitch) apart on the screen)
  const scale=Number(svg.match(/data-scale="([\d.]+)"/)[1]),centre=id=>{const d=svg.match(new RegExp(`<path id="${id}-outline-upper"[^>]*d="M ([-\\d.]+) ([-\\d.]+) A`));return [Number(d[1])+scale*3,Number(d[2])];};
  const [c1,c2,c3]=['s1b1','s1b2','s1b3'].map(centre);
  assert.ok(Math.abs(c1[0]-c2[0])<0.01&&Math.abs(c2[0]-c3[0])<0.01);
  assert.ok(Math.abs((c1[1]-c2[1])-scale*6*Math.cos(20*Math.PI/180))<0.05&&Math.abs((c2[1]-c3[1])-scale*6*Math.cos(20*Math.PI/180))<0.05);
  // tampering: a ball drawn higher or lower, a ball missing, a ball that is not in the plan
  const upper=svg.match(/<path id="s1b2-outline-upper"[^>]*\/>/)[0];
  await failingAudit(plan,svg.replace(upper,upper.replace(/ d="M ([-\d.]+) ([-\d.]+) A ([-\d.]+) ([-\d.]+) 0 (\d) 0 ([-\d.]+) ([-\d.]+)"/,(all,x0,y0,rx,ry,l,x1,y1)=>` d="M ${x0} ${Number(y0)-12} A ${rx} ${ry} 0 ${l} 0 ${x1} ${Number(y1)-12}"`)),'SOLID_');
  await failingAudit(ballsIn({stack:{count:2,radius:3}},{panelWidth:GRID_PANEL_WIDTH}),svg,'SOLID_SOLID_NOT_IN_PLAN:s1b3');// a ball drawn that the plan does not have
  await failingAudit(ballsIn({inside:[{kind:'SPHERE',radius:3,centerZ:3},{kind:'SPHERE',radius:3,centerZ:9},{kind:'SPHERE',radius:3,centerZ:14.5}]},{panelWidth:GRID_PANEL_WIDTH}),svg,'SOLID_');
  // the plan that overlaps its balls fails in the observer as well (the engine refuses it first, so ask the observer directly)
  const overlapping=ballsIn({inside:[{kind:'SPHERE',radius:3,centerZ:3},{kind:'SPHERE',radius:3,centerZ:5}]},{panelWidth:GRID_PANEL_WIDTH});
  const r=await audit(overlapping,svg);
  assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith('SOLID_NEST_OVERLAP')),JSON.stringify(r.errors));
});
test('E28c: balls with a section beside them: a cylinder of balls and a cylinder with a water level compose in one grid',async()=>{
  const plan=gridOf([
    solidPanel({capability:'solid-figure-v1',unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:18,stack:{count:3,radius:3}}]},'공 3개'),
    solidPanel({capability:'solid-figure-v1',unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:18}],section:{kind:'LEVEL',at:'1/3',fill:'BOTTOM'},dims:[{level:true,label:'h'}]},'물의 높이')
  ],{caption:'원기둥에 공 3개가 꼭 맞게 들어 있다'});
  const checked=compositePanels(plan),framed={...plan,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))};
  const composed=await composeCompositeCandidate({plan:framed,panels:checked.map(item=>({plan:item.plan,model:solveSolidFigure(item.plan)})),identity:assetIdentity('solid-balls-grid|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:{baseFontPx:29.3,displayScale:0.384,fontFloorCssPx:11}});
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]).slice(0,500));
  assert.ok(composed.panels.every(item=>item.staticAudit.status==='PASS'),JSON.stringify(composed.panels.map(item=>item.staticAudit)));
});

// --- E33: stacked round solids (on:"<id>") -----------------------------------------------------------------------------------------------------------
const stacked=(over={})=>figure({unit:'cm',solids:[{id:'s1',kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4,orientation:'APEX_DOWN',axis:{label:'l'}},{id:'s2',kind:'HEMISPHERE',radius:6,on:'s1'}],
  dims:[{solid:'s2',radius:'center'},{solid:'s1',radius:'bottom'},{solid:'s1',slant:true},{solid:'s1',height:true}],solidCaption:{text:'반구와 원뿔대'},...over});
test('E33: a hemisphere on a cone frustum is one stack: its guest is lifted by the host height, the joint circle is shared and the axis runs through both',async()=>{
  const plan=stacked(),m=solveSolidFigure(plan);
  assert.deepEqual(m.solids.map(s=>s.lift??0),[0,4]);
  assert.equal(m.solids[0].covered,true);assert.equal(m.solids[1].covered,undefined);
  assert.equal(m.solids[0].axis.span,10);
  assert.equal(m.solids[1].points[0].p[2],4);// the centre of the hemisphere is raised with it
  assert.equal(m.dims.find(d=>d.type==='HEIGHT').onAxis,true);// the axis carries the height: no line of its own
  assert.equal(m.dims.find(d=>d.id==='dim-1').z,4);// the radius of the hemisphere is level with the joint circle
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg.match(/<path id="s1-top-back"[^>]*\/>/)[0],/data-vis="hidden"/);// the far half of the joint circle is behind the dome
  assert.match(svg.match(/<path id="s1-top-front"[^>]*\/>/)[0],/data-vis="solid"/);
  assert.match(svg.match(/<path id="s2-base-back"[^>]*\/>/)[0],/data-vis="hidden"/);
  assert.equal((svg.match(/id="dim-4-line"/g)??[]).length,0);
  assert.match(svg,/data-text-id="tl1" data-at-kind="AXIS" data-target="s1"/);
  assert.match(svg.match(/<g id="text-tl1"[^>]*>/)[0],/data-tex="l"/);// a single letter on the axis is a math symbol
  // tamper: the far half of the joint drawn as if it were seen; the dome moved off the axis; a short axis; a second line over the axis
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const back=svg.match(/<path id="s1-top-back"[^>]*\/>/)[0];
  await failing(svg.replace(back,back.replace(/ stroke-dasharray="[^"]*"/,'').replace('data-vis="hidden"','data-vis="solid"')),'SOLID_EDGE_VISIBILITY_MISMATCH:s1-top-back');
  const moved=svg.replace(/<path ([^>]*data-solid="s2"[^>]*)>/g,all=>{const d=/ d="M ([-\d.]+) ([-\d.]+) A ([-\d.]+) ([-\d.]+) 0 (\d) (\d) ([-\d.]+) ([-\d.]+)"/.exec(all);return all.replace(d[0],` d="M ${Number(d[1])+9} ${d[2]} A ${d[3]} ${d[4]} 0 ${d[5]} ${d[6]} ${Number(d[7])+9} ${d[8]}"`);});
  await failing(moved,'SOLID_STACK_JOINT_OFF');
  const axis=svg.match(/<line id="s1-axis"[^>]*\/>/)[0];
  await failing(svg.replace(axis,axis.replace(/ y1="([\d.]+)"/,(all,v)=>` y1="${Number(v)-30}"`)),'SOLID_AXIS_LINE_MISMATCH:s1');
  const first=svg.match(/<line id="dim-2-line"[^>]*\/>/)[0];
  await failing(svg.replace(first,first+first.replaceAll('dim-2','dim-4').replace('data-kind="RADIUS"','data-kind="HEIGHT"')),'SOLID_DIM_LINE_UNEXPECTED:dim-4');
  // a radius line that does not run level with its circle
  const radius=svg.match(/<line id="dim-1-line"[^>]*\/>/)[0];
  await failing(svg.replace(radius,radius.replace(/ y1="([\d.]+)"/,(all,v)=>` y1="${Number(v)+8}"`).replace(/ y2="([\d.]+)"/,(all,v)=>` y2="${Number(v)+8}"`)),'SOLID_DIM_LINE_MISMATCH:dim-1');
});
test('E33: a stack that cannot stand is refused with an explicit code',()=>{
  const cyl={id:'s1',kind:'CYLINDER',radius:2,height:3};
  const refused=(solids,expected,over)=>assert.throws(()=>solveSolidFigure(figure({solids,...over})),code(expected),expected);
  refused([{id:'s1',kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4,orientation:'APEX_DOWN'},{id:'s2',kind:'HEMISPHERE',radius:5,on:'s1'}],'SOLID_STACK_JOINT_MISMATCH:s1,s2');
  refused([{id:'s1',kind:'CONE',radius:2,height:3},{id:'s2',kind:'CYLINDER',radius:2,height:3,on:'s1'}],'SOLID_STACK_JOINT_MISMATCH:s1,s2');// a cone's point is no joint circle
  refused([{id:'s1',kind:'HEMISPHERE',radius:2},{id:'s2',kind:'CYLINDER',radius:2,height:3,on:'s1'}],'SOLID_STACK_JOINT_MISMATCH:s1,s2');// a dome has no flat top
  refused([cyl,{id:'s2',kind:'CYLINDER',radius:2,height:3,on:'s7'}],'SOLID_STACK_UNKNOWN:s7');
  refused([{...cyl,on:'s1'}],'SOLID_STACK_UNKNOWN:s1');
  refused([cyl,{id:'s2',kind:'CYLINDER',radius:2,height:1,on:'s1'},{id:'s3',kind:'CYLINDER',radius:2,height:1,on:'s1'}],'SOLID_STACK_BRANCH:s1');
  refused([{...cyl,on:'s2'},{id:'s2',kind:'CYLINDER',radius:2,height:3,on:'s1'}],'SOLID_STACK_CYCLE');
  refused([cyl,{id:'s2',kind:'SPHERE',radius:2,on:'s1'}],'SOLID_STACK_UNSUPPORTED:SPHERE');
  refused([{id:'s1',kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:2},{...cyl,id:'s2',on:'s1'}],'SOLID_STACK_UNSUPPORTED:PRISM');
  refused([cyl,{id:'s2',kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:2,on:'s1'}],'SOLID_PARAM_INVALID');// a polyhedron does not stand on anything
  refused([{...cyl,axis:true},{id:'s2',kind:'CONE',radius:2,height:3,on:'s1',axis:true}],'SOLID_AXIS_STACK_DUPLICATE');
  refused([cyl,{id:'s2',kind:'CONE',radius:2,height:3,on:'s1'}],'SOLID_STACK_UNSUPPORTED:SECTION',{section:{solid:'s2',kind:'AXIAL'}});
  refused([cyl,{id:'s2',kind:'CONE',radius:2,height:3,on:7}],'SOLID_STACK_INVALID');
  refused([cyl,{id:'s2',kind:'HEMISPHERE',radius:2,axis:true}],'SOLID_AXIS_UNSUPPORTED:HEMISPHERE');// a lone hemisphere has no axis
  refused([{id:'s1',kind:'CYLINDER',radius:3,height:9},{id:'s2',kind:'CONE_FRUSTUM',radius:2,topRadius:1,height:2,inside:'s1'},{id:'s3',kind:'CYLINDER',radius:1,height:1,on:'s2'}],'SOLID_STACK_UNSUPPORTED:NESTED');// a solid inside a cylinder carries nothing
  refused([{id:'s1',kind:'SPHERE',radius:2,orientation:'APEX_DOWN'}],'SOLID_ORIENTATION_UNSUPPORTED:SPHERE');// only a hemisphere stands on its dome
});
test('E33: the stacks of the textbook (cone on cylinder, cone on a bowl, dome on cylinder, dome on a bowl) are composed and read back',async()=>{
  const cases=[
    [{id:'s1',kind:'CYLINDER',radius:3,height:4},{id:'s2',kind:'CONE',radius:3,height:5,on:'s1',axis:true}],
    [{id:'s1',kind:'HEMISPHERE',radius:3,orientation:'APEX_DOWN',names:{center:'O'}},{id:'s2',kind:'CONE',radius:3,height:5,on:'s1',axis:{label:'회전축'}}],
    [{id:'s1',kind:'CYLINDER',radius:3,height:6},{id:'s2',kind:'HEMISPHERE',radius:3,on:'s1'}],
    [{id:'s1',kind:'HEMISPHERE',radius:4,orientation:'APEX_DOWN'},{id:'s2',kind:'HEMISPHERE',radius:4,on:'s1',axis:{label:'l'}}],
    [{id:'s1',kind:'CYLINDER',radius:3,height:3},{id:'s2',kind:'CONE_FRUSTUM',radius:3,topRadius:2,height:3,on:'s1'},{id:'s3',kind:'CYLINDER',radius:2,height:2,on:'s2'}]
  ];
  for(const solids of cases){
    const plan=figure({unit:'cm',solids,dims:[{solid:'s1',height:true},{solid:'s2',height:true}],solidCaption:{text:'쌓은 입체'}});
    const composed=await panel(plan);
    assert.equal(composed.status,'COMPOSED',JSON.stringify([solids.map(s=>s.kind),composed.detail]));
    assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  }
});
test('E33: a bowl (a hemisphere standing on its dome) alone shows its flat disc whole and the lower half of its outline',async()=>{
  const plan=figure({unit:'cm',solids:[{kind:'HEMISPHERE',radius:3,orientation:'APEX_DOWN',names:{center:'O'}}],dims:[{radius:'center'}],solidCaption:{text:'반구'}});
  const m=solveSolidFigure(plan);
  assert.equal(m.solids[0].points[0].p[2],3);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/id="s1-outline-lower"/);assert.doesNotMatch(svg,/id="s1-outline-upper"/);
  assert.match(svg.match(/<path id="s1-top-back"[^>]*\/>/)[0],/data-vis="solid"/);// nothing stands on the disc: both halves of its rim are seen
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const back=svg.match(/<path id="s1-top-back"[^>]*\/>/)[0];
  await failing(svg.replace(back,back.replace('stroke="#111"','stroke="#111" stroke-dasharray="5 4"').replace('data-vis="solid"','data-vis="hidden"')),'SOLID_EDGE_VISIBILITY_MISMATCH:s1-top-back');
  const lower=svg.match(/<path id="s1-outline-lower"[^>]*\/>/)[0];
  await failing(svg.replace(lower,lower.replace('id="s1-outline-lower"','id="s1-outline-upper"').replace('data-part="LOWER"','data-part="UPPER"')),'SOLID_HEMISPHERE_OUTLINE_PART:s1');
});

// --- E33: balls off the axis of a cylinder (at:{x,y,z?}, stack.layers) and an outside height dimension (dims[].side) ------------------------------------
const EX_X=Math.cos(28*Math.PI/180);
const ballsOff=(host,over={})=>figure({unit:'cm',solids:[{id:'s1',kind:'CYLINDER',radius:12,height:40,...host}],dims:[{solid:'s1',radius:'top'},{solid:'s1',height:true,side:'LEFT'}],solidCaption:{text:'물통과 쇠구슬'},...over});
test('E33: five balls of radius 6 in a cylinder of radius 12 are laid out 2 + 2 + 1 by layers: each row rests on the row below and the discs stay apart',()=>{
  const m=solveSolidFigure(ballsOff({stack:{radius:6,layers:[2,2,1]}}));
  const balls=m.solids.filter(s=>s.inside==='s1');
  assert.deepEqual(balls.map(s=>s.id),['s1b1','s1b2','s1b3','s1b4','s1b5']);
  assert.deepEqual(balls.map(s=>s.at.x),[-6,6,-6,6,0]);assert.ok(balls.every(s=>s.at.y===0));
  assert.deepEqual(balls.slice(0,4).map(s=>s.centerZ),[6,6,18,18]);
  assert.ok(Math.abs(balls[4].centerZ-(18+Math.sqrt(108)))<1e-5);// the top ball rests between the two below it: 6 across, 12 apart
  assert.ok(balls[4].centerZ+6<40);// and the cylinder holds all of them
  // the centre point of a ball carries its place off the axis (the host's shift along the screen is added to it)
  const dx=balls[0].points[0].p[0]-m.solids[0].points[0].p[0];assert.ok(Math.abs(dx+6*EX_X)<1e-5,String(dx));
  // an old stack and an old list are laid out as before (on the axis, one on the other)
  const plain=solveSolidFigure(ballsIn({stack:{count:3,radius:3}}));
  assert.deepEqual(plain.solids.filter(s=>s.inside).map(s=>[s.centerZ,s.at]),[[3,undefined],[9,undefined],[15,undefined]]);
});
test('E33: a ball with at:{x,y,z?} stands where it is told; one without a height falls onto the floor or the balls below it; refusals have codes',()=>{
  const balls=inside=>solveSolidFigure(ballsOff({inside})).solids.filter(s=>s.inside);
  const placed=balls([{kind:'SPHERE',radius:3,at:{x:-6,y:-4}},{kind:'SPHERE',radius:3,at:{x:6,y:4}},{kind:'SPHERE',radius:3,at:{x:-6,y:-4,z:20}}]);
  assert.deepEqual(placed.map(s=>s.centerZ),[3,3,20]);// two fall to the floor, the third is told its height
  assert.deepEqual(placed.map(s=>[s.at.x,s.at.y]),[[-6,-4],[6,4],[-6,-4]]);
  const onTop=balls([{kind:'SPHERE',radius:3,at:{x:0,y:0}},{kind:'SPHERE',radius:3,at:{x:3,y:0}}]);
  assert.ok(Math.abs(onTop[1].centerZ-(3+Math.sqrt(36-9)))<1e-5);// it falls onto the first ball, touching it
  const refused=(inside,expected)=>assert.throws(()=>solveSolidFigure(ballsOff({inside})),code(expected),expected);
  refused([{kind:'SPHERE',radius:3,at:{x:0,y:0}},{kind:'SPHERE',radius:3,at:{x:0,y:0,z:4}}],'SOLID_NEST_OVERLAP:s1b1,s1b2');// the second is inside the first
  refused([{kind:'SPHERE',radius:3,at:{x:10,y:0}}],'SOLID_NEST_DOES_NOT_FIT:s1b1');// it sticks out of the cylinder
  refused([{kind:'SPHERE',radius:3,at:{x:0,y:0,z:39}}],'SOLID_NEST_DOES_NOT_FIT:s1b1');// and through the lid
  refused([{kind:'SPHERE',radius:3,at:{x:-3,y:0}},{kind:'SPHERE',radius:3,at:{x:3,y:0}},{kind:'SPHERE',radius:3,at:{x:0,y:5.2}}],'SOLID_BALLS_OVERLAP_ON_SCREEN');// one behind the others: its disc would be hidden
  refused([{kind:'SPHERE',radius:3,centerZ:3,at:{x:0,y:0,z:3}}],'SOLID_BALLS_INVALID');// a height said twice
  refused([{kind:'SPHERE',radius:3,at:{x:0,w:1}}],'SOLID_BALLS_INVALID');
  refused([{kind:'SPHERE',radius:3,at:{x:'0'}}],'SOLID_BALLS_INVALID');
  refused([{kind:'SPHERE',radius:3,at:5}],'SOLID_BALLS_INVALID');
  const refusedStack=(stack,expected)=>assert.throws(()=>solveSolidFigure(ballsOff({stack})),code(expected),expected);
  refusedStack({radius:6,layers:[2,2,1],count:5},'SOLID_BALLS_INVALID');
  refusedStack({radius:6,layers:[]},'SOLID_BALLS_INVALID');
  refusedStack({radius:6,layers:[1]},'SOLID_BALLS_INVALID');// one ball is no stack
  refusedStack({radius:2,layers:[3,3,1]},'SOLID_BALLS_INVALID');// seven balls
  refusedStack({radius:2,layers:[2,1.5]},'SOLID_BALLS_INVALID');
  refusedStack({radius:6,layers:[3]},'SOLID_NEST_DOES_NOT_FIT:s1b1');// three side by side are 36 across
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:3,height:9},{kind:'CONE',radius:1,height:2,inside:'s1',at:{x:1,y:0}}],dims:[{height:true}]})),code('SOLID_NEST_INVALID'));// only a ball stands off the axis
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'SPHERE',radius:1,at:{x:1,y:0}}],dims:[{radius:'center'}]})),code('SOLID_NEST_INVALID'));
});
test('E33: dims[].side writes the height of a round solid on a dimension line outside it; refusals have codes',()=>{
  const m=solveSolidFigure(ballsOff({stack:{radius:6,layers:[2,2,1]}}));
  assert.equal(m.dims[1].side,'LEFT');
  // the figure leaves room beside the solid for the line and its label, so a wide solid is drawn smaller
  const wide=side=>figureFrame(solveSolidFigure(figure({unit:'cm',solids:[{kind:'CYLINDER',radius:10,height:4}],dims:[{height:true,...(side?{side}:{})}]}))).scale;
  assert.ok(wide('LEFT')<wide(undefined)&&wide('RIGHT')<wide(undefined));
  assert.equal(wide('LEFT'),wide('RIGHT'));
  const refused=(dims,expected,solids)=>assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:solids??[{id:'s1',kind:'CYLINDER',radius:3,height:9}],dims})),code(expected),expected);
  refused([{height:true,side:'TOP'}],'SOLID_DIM_SIDE_INVALID');
  refused([{radius:'top',side:'LEFT'}],'SOLID_DIM_SIDE_INVALID');// only a height says which side it stands on (for now)
  refused([{height:true,side:'LEFT'}],'SOLID_DIM_SIDE_INVALID',[{kind:'PYRAMID',base:{kind:'RECT',width:3,depth:3},height:4}]);// a pyramid's height is outside already
  refused([{solid:'s2',height:true,side:'LEFT'}],'SOLID_DIM_SIDE_INVALID',[{id:'s1',kind:'CYLINDER',radius:3,height:3},{id:'s2',kind:'CYLINDER',radius:3,height:3,on:'s1'}]);// a member of a stack
  refused([{height:true,side:7}],'SOLID_DIM_SIDE_INVALID');
});
test('E33: five balls in a cylinder (2 + 2 + 1) with the height written outside are composed, read back, and each tamper is caught',async()=>{
  const plan=ballsOff({stack:{radius:6,layers:[2,2,1]}});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.equal((svg.match(/data-role="sphere-outline"/g)??[]).length,10);// an upper and a lower half circle for each of the 5 balls
  assert.match(svg,/id="dim-2-line"/);assert.match(svg,/id="dim-2-ext-top"/);assert.match(svg,/id="dim-2-ext-bottom"/);
  assert.equal((svg.match(/id="dim-2-axis"/g)??[]).length,0);// no dashed line on the axis: the length is outside
  const scale=Number(svg.match(/data-scale="([\d.]+)"/)[1]),upper=id=>{const d=svg.match(new RegExp(`<path id="${id}-outline-upper"[^>]*d="M ([-\\d.]+) ([-\\d.]+) A ([-\\d.]+)`));return [Number(d[1])+scale*6,Number(d[2])];};
  const [a,b,c,d,e]=['s1b1','s1b2','s1b3','s1b4','s1b5'].map(upper);
  assert.ok(Math.abs(a[1]-b[1])<0.01&&Math.abs(c[1]-d[1])<0.01);// the balls of a row are level
  assert.ok(Math.abs((b[0]-a[0])-scale*12)<0.05&&Math.abs(e[0]-(a[0]+b[0])/2)<0.05);// 12 apart (touching), the top one between them
  assert.ok(Math.abs((a[1]-c[1])-scale*12*Math.cos(20*Math.PI/180))<0.05);// the rows are 12 apart in height
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(x=>x.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  // a ball drawn at the other side of its row: every arc of s1b2 moved 40 px to the left
  const shift=(text,id,dx,dy=0)=>text.replace(new RegExp(`<path id="${id}-[^"]*"[^>]*/>`,'g'),all=>{const m=/ d="M ([-\d.]+) ([-\d.]+) A ([-\d.]+) ([-\d.]+) 0 (\d) (\d) ([-\d.]+) ([-\d.]+)"/.exec(all);return all.replace(m[0],` d="M ${Number(m[1])+dx} ${Number(m[2])+dy} A ${m[3]} ${m[4]} 0 ${m[5]} ${m[6]} ${Number(m[7])+dx} ${Number(m[8])+dy}"`);});
  await failing(shift(svg,'s1b2',-40),'SOLID_NEST_AXIS_MISMATCH:s1b2');
  await failing(shift(svg,'s1b5',0,-14),'SOLID_NEST_HEIGHT_MISMATCH:s1b5');// the top ball drawn higher than where it rests
  // the outside dimension: the line moved, an extension line missing, a dashed line over the axis
  const line=svg.match(/<line id="dim-2-line"[^>]*\/>/)[0];
  await failing(svg.replace(line,line.replace(/ x1="([\d.]+)"/,(all,v)=>` x1="${Number(v)+9}"`).replace(/ x2="([\d.]+)"/,(all,v)=>` x2="${Number(v)+9}"`)),'SOLID_DIM_LINE_MISMATCH:dim-2');
  const ext=svg.match(/<line id="dim-2-ext-top"[^>]*\/>/)[0];
  await failing(svg.replace(ext,''),'SOLID_DIM_EXTENSION_MISMATCH:dim-2');
  await failing(svg.replace(ext,ext.replace(/ y1="([\d.]+)"/,(all,v)=>` y1="${Number(v)+7}"`)),'SOLID_DIM_EXTENSION_MISMATCH:dim-2');
  // a sixth ball that the plan does not have
  const fifth=svg.match(/<path id="s1b5-outline-upper"[^>]*\/>/)[0];
  await failing(svg.replace(fifth,fifth+fifth.replace('s1b5-outline-upper','s1b6-outline-upper').replace('data-solid="s1b5"','data-solid="s1b6"')),'SOLID_SOLID_NOT_IN_PLAN:s1b6');
});
test('E33: a ball off the axis and toward the viewer (at.y) is composed and its radius line starts at the ball\'s own centre',async()=>{
  const plan=ballsOff({height:30,inside:[{kind:'SPHERE',radius:8,at:{x:3,y:-2}}]},{dims:[{solid:'s1b1',radius:'center'},{solid:'s1',height:true,side:'RIGHT'}]});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg,scale=Number(svg.match(/data-scale="([\d.]+)"/)[1]);
  const upper=svg.match(/<path id="s1b1-outline-upper"[^>]*d="M ([-\d.]+) ([-\d.]+) A/),radius=svg.match(/<line id="dim-1-line"[^>]*x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/);
  // the upper outline arc starts at the ball's right extreme: the radius line runs from the centre (one radius to the left of it) to that point
  assert.ok(Math.abs(Number(radius[1])-(Number(upper[1])-scale*8))<0.05&&Math.abs(Number(radius[2])-Number(upper[2]))<0.05);
  assert.ok(Math.abs(Number(radius[3])-Number(upper[1]))<0.05);
  // the ball is toward the viewer (y = -2): its centre sits 2 sin(pitch) lower on the screen than a ball of the same height on the axis, and 3 to the right
  const onAxis=await panel(ballsOff({height:30,inside:[{kind:'SPHERE',radius:8}]},{dims:[{solid:'s1b1',radius:'center'},{solid:'s1',height:true,side:'RIGHT'}]}));
  const base=onAxis.svg.match(/<path id="s1b1-outline-upper"[^>]*d="M ([-\d.]+) ([-\d.]+) A/);
  assert.ok(Math.abs((Number(upper[1])-Number(base[1]))-scale*3)<0.05,'3 to the right');
  assert.ok(Math.abs((Number(upper[2])-Number(base[2]))-scale*2*Math.sin(20*Math.PI/180))<0.05,'2 toward the viewer is lower by 2 sin(pitch)');
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(x=>x.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const rl=svg.match(/<line id="dim-1-line"[^>]*\/>/)[0];
  await failing(svg.replace(rl,rl.replace(/ y1="([\d.]+)"/,(all,v)=>` y1="${Number(v)+6}"`).replace(/ y2="([\d.]+)"/,(all,v)=>` y2="${Number(v)+6}"`)),'SOLID_DIM_LINE_MISMATCH:dim-1');
  // the whole ball drawn where an on-axis ball would stand: the guest no longer sits where the plan puts it
  const shift=(text,id,dx,dy)=>text.replace(new RegExp(`<path id="${id}-[^"]*"[^>]*/>`,'g'),all=>{const m=/ d="M ([-\d.]+) ([-\d.]+) A ([-\d.]+) ([-\d.]+) 0 (\d) (\d) ([-\d.]+) ([-\d.]+)"/.exec(all);return all.replace(m[0],` d="M ${Number(m[1])+dx} ${Number(m[2])+dy} A ${m[3]} ${m[4]} 0 ${m[5]} ${m[6]} ${Number(m[7])+dx} ${Number(m[8])+dy}"`);});
  await failing(shift(svg,'s1b1',-scale*3,-scale*2*Math.sin(20*Math.PI/180)),'SOLID_NEST_');
});

// --- E33: the cut sphere's wedge: its edge axis (cut.axis), the right angle between its two cut faces (cut.rightAngle) and the half axis a radius lies on (dims[].half) -------------------------
test('E33: a wedge cut names the axis of its edge: Z stands upright (as before), Y runs into the picture, X along its width; the removed quarter keeps facing the viewer',()=>{
  const faces=(kind,axis)=>solveSolidFigure(sphereCut({kind,...(axis?{axis}:{})},{dims:undefined})).solids[0].cut;
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  // Z is the default: the same piece as before
  assert.ok(same(faces('THREE_QUARTERS').mask,faces('THREE_QUARTERS','Z').mask)&&same(faces('QUARTER').mask,faces('QUARTER','Z').mask));
  // octant index = 4 (x<0) + 2 (y<0) + 1 (z<0): the removed quarter of THREE_QUARTERS is x>0 & y<0 (Z), x>0 & z>0 (Y), y<0 & z>0 (X): two octants each
  const removed=cut=>cut.mask.map((m,i)=>m?-1:i).filter(i=>i>=0);
  assert.deepEqual(removed(faces('THREE_QUARTERS','Z')),[2,3]);
  assert.deepEqual(removed(faces('THREE_QUARTERS','Y')),[0,2]);
  assert.deepEqual(removed(faces('THREE_QUARTERS','X')),[2,6]);
  // the kept wedge of QUARTER is the opposite quarter in each frame
  const kept=cut=>cut.mask.map((m,i)=>m?i:-1).filter(i=>i>=0);
  assert.deepEqual(kept(faces('QUARTER','Z')),[4,5]);
  assert.deepEqual(kept(faces('QUARTER','Y')),[5,7]);
  assert.deepEqual(kept(faces('QUARTER','X')),[1,5]);
  // the edge of the wedge (the radius where its two cut faces meet) is on that axis, and the two cut faces are a vertical and a horizontal half-disk for Y
  for(const [axis,creases] of [['Z',['+Z','-Z']],['Y',['+Y','-Y']],['X',['+X','-X']]])assert.deepEqual(faces('THREE_QUARTERS',axis).creases.map(c=>c.id).sort(),creases,axis);
  assert.deepEqual(faces('THREE_QUARTERS','Y').faces.map(f=>f.id).sort(),['X++','X-+','Z++','Z+-']);
  assert.ok(faces('THREE_QUARTERS','Y').faces.every(f=>f.visible));// both cut faces face the viewer
  // the checked field
  const bad=(cut,expected)=>assert.throws(()=>solveSolidFigure(sphereCut(cut)),code(expected),expected);
  bad({kind:'QUARTER',axis:'W'},'SOLID_SPHERE_CUT_AXIS_INVALID');
  bad({kind:'QUARTER',axis:'y'},'SOLID_SPHERE_CUT_AXIS_INVALID');
  bad({kind:'QUARTER',axis:7},'SOLID_SPHERE_CUT_AXIS_INVALID');
  bad({kind:'HALF',axis:'Y'},'SOLID_SPHERE_CUT_AXIS_UNSUPPORTED:HALF');
  bad({kind:'OCTANT',axis:'X'},'SOLID_SPHERE_CUT_AXIS_UNSUPPORTED:OCTANT');
  bad({kind:'SEVEN_EIGHTHS',axis:'Z'},'SOLID_SPHERE_CUT_AXIS_UNSUPPORTED:SEVEN_EIGHTHS');
});
test('E33: rightAngle draws the two radii in the cut faces perpendicular to the edge and the square between them; refused where there is no wedge or it is behind',()=>{
  const cutOf=(cut,over)=>solveSolidFigure(sphereCut(cut,{dims:undefined,...over})).solids[0].cut;
  const radii=cut=>cut.rightAngle.radii.map(x=>(x.sign>0?'+':'-')+'XYZ'[x.axis]).sort();
  assert.deepEqual(radii(cutOf({kind:'THREE_QUARTERS',axis:'Y',rightAngle:true})),['+X','+Z']);// the half axes along the removed quarter's two faces
  assert.deepEqual(radii(cutOf({kind:'THREE_QUARTERS',rightAngle:true})),['+X','-Y']);// upright edge: the radii are horizontal
  assert.deepEqual(radii(cutOf({kind:'QUARTER',axis:'Y',rightAngle:true})),['-X','-Z']);// the kept wedge's faces
  assert.deepEqual(radii(cutOf({kind:'QUARTER',rightAngle:true})),['+Y','-X']);
  assert.equal(cutOf({kind:'QUARTER'}).rightAngle,undefined);
  assert.equal(cutOf({kind:'QUARTER',rightAngle:false}).rightAngle,undefined);
  const bad=(cut,expected)=>assert.throws(()=>solveSolidFigure(sphereCut(cut,{dims:undefined})),code(expected),expected);
  bad({kind:'HALF',rightAngle:true},'SOLID_SPHERE_CUT_RIGHT_ANGLE_UNSUPPORTED:HALF');
  bad({kind:'OCTANT',rightAngle:true},'SOLID_SPHERE_CUT_RIGHT_ANGLE_UNSUPPORTED:OCTANT');
  bad({kind:'SEVEN_EIGHTHS',rightAngle:true},'SOLID_SPHERE_CUT_RIGHT_ANGLE_UNSUPPORTED:SEVEN_EIGHTHS');
  bad({kind:'QUARTER',rightAngle:'yes'},'SOLID_SPHERE_CUT_RIGHT_ANGLE_INVALID');
  bad({kind:'THREE_QUARTERS',facing:'CURVED',rightAngle:true},'SOLID_SPHERE_CUT_RIGHT_ANGLE_HIDDEN');// the cut faces are behind
  // a radius dimension names its half axis (it must belong to the piece and be seen)
  const dimAxis=half=>solveSolidFigure(sphereCut({kind:'THREE_QUARTERS',axis:'Y',rightAngle:true},{dims:[{solid:'s1',radius:'center',half}]})).dims[0].axis;
  assert.deepEqual(dimAxis('+X'),{axis:0,sign:1});
  assert.deepEqual(dimAxis('+Z'),{axis:2,sign:1});
  const badDim=(half,expected)=>assert.throws(()=>solveSolidFigure(sphereCut({kind:'THREE_QUARTERS',axis:'Y'},{dims:[{solid:'s1',radius:'center',half}]})),code(expected),expected);
  badDim('+Q','SOLID_DIMS_INVALID');
  badDim('X','SOLID_DIMS_INVALID');
  badDim('+x','SOLID_DIMS_INVALID');
  badDim(5,'SOLID_DIMS_INVALID');
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'SPHERE',radius:3}],dims:[{radius:'center',half:'+X'}]})),code('SOLID_DIMS_INVALID'));// only a cut sphere has half axes
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:4}],dims:[{radius:'bottom',half:'+X'}]})),code('SOLID_DIMS_INVALID'));
});
test('E33: the three-quarter sphere with the quarter taken out of its upper front: faces, radii, right angle and the equator radius label are composed and read back',async()=>{
  const plan2=sphereCut({kind:'THREE_QUARTERS',axis:'Y',rightAngle:true},{unit:'cm',dims:[{solid:'s1',radius:'center',half:'+X'}]},{radius:3});
  const svg=await sphereSvg(plan2);
  assert.equal((svg.match(/data-role="cut-radius"/g)??[]).length,2);
  assert.match(svg,/id="s1-cut-radius-\+X"/);assert.match(svg,/id="s1-cut-radius-\+Z"/);
  assert.equal((svg.match(/data-role="cut-right-angle"/g)??[]).length,1);
  const failing=async(tampered,prefix)=>{const r=await audit(plan2,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const radius=svg.match(/<line id="s1-cut-radius-\+X"[^>]*\/>/)[0];
  await failing(svg.replace(radius,radius.replace(/ x2="([\d.]+)"/,(all,v)=>` x2="${Number(v)-12}"`)),'SOLID_SPHERE_CUT_RADIUS_LINE_MISMATCH:+X');// a radius that stops short
  await failing(svg.replace(radius,''),'SOLID_SPHERE_CUT_RADII_SET_MISMATCH');
  await failing(svg.replace(radius,radius.replace('stroke="#111"','stroke="#111" stroke-dasharray="5 4"')),'SOLID_EDGE_VISIBILITY_MISMATCH');// the faces face the viewer: no dashes
  const mark=svg.match(/<polyline id="s1-right-angle"[^>]*\/>/)[0];
  await failing(svg.replace(mark,''),'SOLID_SPHERE_CUT_RIGHT_ANGLE_SET_MISMATCH');
  await failing(svg.replace(mark,mark.replace(/points="([^"]+)"/,(all,pts)=>{const p=pts.split(' ');const [x,y]=p[1].split(',');p[1]=`${Number(x)+5},${Number(y)}`;return `points="${p.join(' ')}"`;})),'SOLID_SPHERE_CUT_RIGHT_ANGLE_CORNER');
  await failing(svg.replace(mark,mark.replace(/points="([^"]+)"/,(all,pts)=>{const p=pts.split(' ');const [x,y]=p[0].split(',');p[0]=`${Number(x)+4},${Number(y)+4}`;return `points="${p.join(' ')}"`;})),'SOLID_SPHERE_CUT_RIGHT_ANGLE_');
  // the radius dimension's line follows the half axis it names: +Z (the vertical radius) instead of +X is a different line
  const dim=svg.match(/<line id="dim-1-line"[^>]*\/>/)[0];
  const z=svg.match(/<line id="s1-cut-radius-\+Z"[^>]*x2="([\d.]+)" y2="([\d.]+)"/);
  await failing(svg.replace(dim,dim.replace(/ x2="[\d.]+" y2="[\d.]+"/,` x2="${z[1]}" y2="${z[2]}"`)),'SOLID_SPHERE_CUT_RADIUS_LINE_MISMATCH:dim-1');
  // the other pieces still compose with a wedge turned about the picture's width, and with the quarter that is kept
  await sphereSvg(sphereCut({kind:'THREE_QUARTERS',axis:'X',rightAngle:true},{unit:'cm'},{radius:3}));
  await sphereSvg(sphereCut({kind:'QUARTER',axis:'Y',rightAngle:true},{unit:'cm'},{radius:3}));
});

// --- E33: the height of a pyramid or a cone written directly on its dashed line, and the right angle at the foot of that line (dims[].direct, dims[].foot) ----------------------------------------
const pyramidWith=(dim,solid={})=>figure({unit:'cm',solids:[{id:'s1',kind:'PYRAMID',base:{kind:'RECT',width:3,depth:4},height:5,names:'ABCDV',...solid}],dims:[{edge:'AB'},dim],solidCaption:{text:'사각뿔'}});
test('E33: a direct height has no dimension frame; foot marks the foot of the height (the base vertex farthest right unless one is named)',()=>{
  const m=solveSolidFigure(pyramidWith({height:true,label:'h',direct:true,foot:true}));
  const h=m.dims[1];
  assert.equal(h.direct,true);
  assert.deepEqual(h.footMark,{to:'C',index:2});// of A(0,0) B(3,0) C(3,4) D(0,4) the screen x = x cos28 + y sin28 is largest at C
  assert.deepEqual(h.top.slice(0,2),h.foot.slice(0,2));assert.equal(h.foot[2],0);assert.equal(h.top[2],5);// the foot is straight below the apex
  assert.deepEqual(solveSolidFigure(pyramidWith({height:true,label:'h',direct:true,foot:'B'})).dims[1].footMark,{to:'B',index:1});
  assert.deepEqual(solveSolidFigure(figure({unit:'cm',solids:[{id:'s1',kind:'PYRAMID',base:{kind:'RECT',width:3,depth:4},height:5,names:'.....'}],dims:[{height:true,label:'h',direct:true,foot:'#b3'}]})).dims[0].footMark,{to:'s1.b3',index:3});// an unnamed pyramid: a reference
  // a frustum's height runs from the centre of its top face
  const f=solveSolidFigure(figure({unit:'cm',solids:[{kind:'FRUSTUM',base:{kind:'RECT',width:4,depth:4},height:3,topScale:0.5,names:'ABCDEFGH'}],dims:[{height:true,direct:true,foot:true}]})).dims[0];
  assert.equal(f.top[2],3);assert.equal(f.foot[2],0);
  // a cone or a cylinder: the dashed line goes to the rim on the screen's right
  const cone=solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE',radius:3,height:5}],dims:[{height:true,foot:true}]})).dims[0];
  assert.deepEqual(cone.footMark,{to:'RIM'});
  assert.equal(solveSolidFigure(figure({unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:5}],dims:[{height:true,direct:true,foot:true}]})).dims[0].footMark.to,'RIM');
  // nothing new for a plan that says neither
  const plain=solveSolidFigure(pyramidWith({height:true,label:'h'})).dims[1];
  assert.equal(plain.direct,undefined);assert.equal(plain.footMark,undefined);
  const refused=(dim,expected,solid)=>assert.throws(()=>solveSolidFigure(pyramidWith(dim,solid)),code(expected),expected);
  refused({height:true,foot:true},'SOLID_DIM_FOOT_INVALID');// the right angle needs the direct line: the framed height has an axis too, but say so
  refused({height:true,direct:true,foot:'V'},'SOLID_DIM_FOOT_INVALID');// the apex is no base vertex
  refused({height:true,direct:true,foot:'Z'},'SOLID_DIM_FOOT_INVALID');// no such name
  refused({height:true,direct:true,foot:5},'SOLID_DIM_DIRECT_INVALID');
  refused({height:true,direct:'yes'},'SOLID_DIM_DIRECT_INVALID');
  refused({edge:'BC',direct:true},'SOLID_DIM_DIRECT_INVALID');// only a height is direct
  refused({edge:'BC',foot:true},'SOLID_DIM_DIRECT_INVALID');
  refused({height:true,direct:true,side:'LEFT'},'SOLID_DIM_SIDE_INVALID');// the side is for the height of a rotation solid
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:3,names:'........'}],dims:[{height:true,direct:true}]})),code('SOLID_DIM'));// a prism's height is an edge
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE',radius:3,height:5,orientation:'APEX_DOWN'}],dims:[{height:true,foot:true}]})),code('SOLID_DIM_FOOT_INVALID'));// no base circle
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE',radius:3,height:5}],dims:[{height:true,foot:'A'}]})),code('SOLID_DIM_FOOT_INVALID'));// a cone has no base vertex to name
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'HEMISPHERE',radius:3}],dims:[{solid:'s1',height:true,foot:true}]})),code('SOLID_DIM_FOOT_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:5,axis:true},{kind:'CONE',radius:3,height:2,on:'s1'}],dims:[{solid:'s2',height:true,foot:true}]})),code('SOLID_DIM_FOOT_INVALID'));// a member of a stack
});
test('E33: a pyramid with its height written directly and the right angle at its foot is composed, read back and each tamper is caught',async()=>{
  const plan=pyramidWith({height:true,label:'h',direct:true,foot:true});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/id="dim-2-axis"/);assert.match(svg,/id="dim-2-foot-ray"/);assert.match(svg,/id="dim-2-foot-right-angle"/);
  assert.equal((svg.match(/id="dim-2-(line|ext-top|ext-bottom)"/g)??[]).length,0);// no frame
  // the label stands beside the dashed line
  const axis=svg.match(/<line id="dim-2-axis"[^>]*x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/);
  const box=svg.match(/<g id="dim-2-label"[^>]*transform="translate\(([\d.]+) ([\d.]+)\)"/);
  assert.ok(Math.abs(Number(box[1])-Number(axis[1]))<60,'the label is beside the axis');
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const el=id=>svg.match(new RegExp(`<(line|polyline) id="${id}"[^>]*/>`))[0];
  const ray=el('dim-2-foot-ray'),mark=el('dim-2-foot-right-angle'),ax=el('dim-2-axis');
  await failing(svg.replace(ray,ray.replace(/ x2="([\d.]+)"/,(all,v)=>` x2="${Number(v)-14}"`)),'SOLID_FOOT_RAY_MISMATCH:dim-2');// the line stops short of the vertex
  await failing(svg.replace(ray,ray.replace(/ stroke-dasharray="[^"]*"/,'').replace('data-vis="hidden"','data-vis="solid"')),'SOLID_EDGE_VISIBILITY_MISMATCH:dim-2-foot-ray');// inside the solid: dashed
  await failing(svg.replace(mark,''),'SOLID_FOOT_MARK_SET_MISMATCH:dim-2');
  const move=(index,dx,dy)=>mark.replace(/points="([^"]+)"/,(all,pts)=>{const p=pts.split(' ');const [x,y]=p[index].split(',');p[index]=`${Number(x)+dx},${Number(y)+dy}`;return `points="${p.join(' ')}"`;});
  await failing(svg.replace(mark,move(1,6,0)),'SOLID_FOOT_MARK_CORNER:dim-2');// the corner is not the fourth corner of the square
  await failing(svg.replace(mark,move(0,5,5)),'SOLID_FOOT_MARK_OFF_LINE:dim-2');
  await failing(svg.replace(ax,ax.replace(/ y2="([\d.]+)"/,(all,v)=>` y2="${Number(v)-9}"`)),'SOLID_HEIGHT_AXIS_MISMATCH:dim-2');
  await failing(svg.replace(ax,ax+ax.replace('dim-2-axis','dim-2-line').replace('data-role="height-axis"','data-role="dim-line"')),'SOLID_DIM_LINE_UNEXPECTED:dim-2');// a dimension line the plan did not ask for
  // the same figure without foot has no ray and no mark: one that is drawn anyway is refused
  const noFoot=pyramidWith({height:true,label:'h',direct:true});
  const r=await audit(noFoot,svg);assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith('SOLID_FOOT_MARK_UNEXPECTED:dim-2')),JSON.stringify(r.errors));
});
test('E33: the framed height of a pyramid (without direct) is read back as well: dimension line 26 px left of the solid and an extension line at each end',async()=>{
  const plan=pyramidWith({height:true,label:'h'});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const line=svg.match(/<line id="dim-2-line"[^>]*\/>/)[0],ext=svg.match(/<line id="dim-2-ext-top"[^>]*\/>/)[0];
  await failing(svg.replace(line,line.replace(/ x1="([\d.]+)"/,(all,v)=>` x1="${Number(v)+8}"`).replace(/ x2="([\d.]+)"/,(all,v)=>` x2="${Number(v)+8}"`)),'SOLID_DIM_LINE_MISMATCH:dim-2:HEIGHT');
  await failing(svg.replace(ext,''),'SOLID_DIM_EXTENSION_MISMATCH:dim-2');
  await failing(svg.replace(ext,ext.replace(/ y1="([\d.]+)"/,(all,v)=>` y1="${Number(v)+6}"`)),'SOLID_DIM_EXTENSION_MISMATCH:dim-2');
});
test('E33: a cone and a frustum with the right angle at the foot of the height are composed and read back',async()=>{
  for(const [solids,dims] of [
    [[{kind:'CONE',radius:5,height:6}],[{height:true,label:'h',foot:true}]],
    [[{kind:'CYLINDER',radius:3,height:6}],[{height:true,label:'h',foot:true}]],
    [[{kind:'FRUSTUM',base:{kind:'RECT',width:6,depth:4},height:4,topScale:0.5,names:'ABCDEFGH'}],[{height:true,label:'h',direct:true,foot:'C'}]],
    [[{kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:5}],[{height:true,label:'h',foot:true}]]
  ]){
    const plan=figure({unit:'cm',solids,dims,solidCaption:{text:'높이의 발'}});
    const composed=await panel(plan);
    assert.equal(composed.status,'COMPOSED',JSON.stringify([solids.map(s=>s.kind),composed.detail]));
    assert.equal(composed.staticAudit.status,'PASS',JSON.stringify([solids.map(s=>s.kind),composed.staticAudit.errors]));
    assert.match(composed.svg,/id="dim-1-foot-right-angle"/);
  }
});

// --- E33: dims[].side on an edge: the label stands on the named side of its segment on the screen ------------------------------------------------------------------------------------------
test('E33: an edge length may say which side of its segment its label stands on; a side the segment does not face is refused with a code',()=>{
  const m=solveSolidFigure(figure({solids:[cuboid()],dims:[{edge:'FG',side:'BOTTOM'},{edge:'GC',side:'RIGHT'},{edge:'FG',label:'4',side:'TOP'}]}));
  assert.deepEqual(m.dims.map(d=>d.side),['BOTTOM','RIGHT','TOP']);
  assert.equal(solveSolidFigure(figure({solids:[cuboid()],dims:[{edge:'FG'}]})).dims[0].side,undefined);
  const bad=(dims,expected)=>assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],dims})),code(expected),expected);
  bad([{edge:'FG',side:'LEFT'}],'SOLID_DIM_SIDE_INVALID:d1');// the front-bottom edge is nearly horizontal: it has a top and a bottom
  bad([{edge:'FG',side:'RIGHT'}],'SOLID_DIM_SIDE_INVALID:d1');
  bad([{edge:'GC',side:'TOP'}],'SOLID_DIM_SIDE_INVALID:d1');// a vertical edge has a left and a right
  bad([{edge:'GC',side:'BOTTOM'}],'SOLID_DIM_SIDE_INVALID:d1');
  bad([{edge:'FG',side:'UP'}],'SOLID_DIM_SIDE_INVALID');
  bad([{edge:'FG',side:'top'}],'SOLID_DIM_SIDE_INVALID');
  bad([{edge:'FG',side:5}],'SOLID_DIM_SIDE_INVALID');
  bad([{edge:'FG',side:null}],'SOLID_DIM_SIDE_INVALID');
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE',radius:3,height:5}],dims:[{slant:true,side:'LEFT'}]})),code('SOLID_DIM_SIDE_INVALID'));// only an edge or a round solid's height
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE',radius:3,height:5}],dims:[{radius:'bottom',side:'TOP'}]})),code('SOLID_DIM_SIDE_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:5}],dims:[{height:true,side:'TOP'}]})),code('SOLID_DIM_SIDE_INVALID'));// a round solid's height: LEFT or RIGHT
});
test('E33: a label on a named side of its edge is composed on that side and read back; a label moved to the other side is caught',async()=>{
  const place=async side=>{
    const plan=figure({unit:'cm',solids:[cuboid()],dims:[{edge:'FG',side},{edge:'FE',side:side==='TOP'?'RIGHT':'LEFT'}]});
    const composed=await panel(plan);
    assert.equal(composed.status,'COMPOSED',JSON.stringify([side,composed.detail]));
    assert.equal(composed.staticAudit.status,'PASS',JSON.stringify([side,composed.staticAudit.errors]));
    return {plan,svg:composed.svg};
  };
  const box=(svg,id)=>{const g=svg.match(new RegExp(`<g id="${id}"[^>]*transform="translate\\(([-\\d.]+) ([-\\d.]+)\\)"[^>]*><svg[^>]*?width="([\\d.]+)"[^>]*?height="([\\d.]+)"`));return {x:Number(g[1]),y:Number(g[2]),w:Number(g[3]),h:Number(g[4])};};
  const edge=(svg,name)=>{const l=svg.match(new RegExp(`<line [^>]*data-edge="${name}"[^>]*x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"`));return [[Number(l[1]),Number(l[2])],[Number(l[3]),Number(l[4])]];};
  // how far the label's centre is from the edge's line towards the named direction (page coordinates, y down): positive = on that side
  const towards=(svg,id,name,dir)=>{const b=box(svg,id),[a,c]=edge(svg,name),l=Math.hypot(c[0]-a[0],c[1]-a[1]),n=[-(c[1]-a[1])/l,(c[0]-a[0])/l],t=(b.x+b.w/2-a[0])*n[0]+(b.y+b.h/2-a[1])*n[1],facing=n[0]*dir[0]+n[1]*dir[1];return t*Math.sign(facing);};
  const top=await place('TOP'),bottom=await place('BOTTOM');
  assert.ok(towards(top.svg,'dim-1-label','FG',[0,-1])>0,'TOP: the label is above its edge');
  assert.ok(towards(bottom.svg,'dim-1-label','FG',[0,1])>0,'BOTTOM: the label is below its edge');
  assert.ok(towards(top.svg,'dim-2-label','FE',[1,0])>0,'RIGHT: the label is right of its edge');
  assert.ok(towards(bottom.svg,'dim-2-label','FE',[-1,0])>0,'LEFT: the label is left of its edge');
  // the two sides differ: the same edge's label is on opposite sides of its line
  assert.ok(towards(top.svg,'dim-1-label','FG',[0,1])<0&&towards(bottom.svg,'dim-1-label','FG',[0,-1])<0);
  // tamper: the label moved to the other side of the edge's line
  const failing=async(plan,tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const b=box(top.svg,'dim-1-label'),[a0,a1]=edge(top.svg,'FG'),midY=(a0[1]+a1[1])/2;
  const group=top.svg.match(new RegExp(`<g id="dim-1-label"[^>]*transform="translate\\([-\\d.]+ [-\\d.]+\\)"`))[0];
  await failing(top.plan,top.svg.replace(group,group.replace(/translate\([^)]+\)/,`translate(${b.x} ${2*midY-b.y-b.h})`)),'SOLID_DIM_SIDE_MISMATCH:dim-1');
  // and the same figure checked against a plan that asks for the other side
  await failing({...top.plan,dims:[{edge:'FG',side:'BOTTOM'},top.plan.dims[1]]},top.svg,'SOLID_DIM_SIDE_MISMATCH:dim-1');
  // a plan whose side the segment does not face is refused by the observer on its own
  await failing({...top.plan,dims:[{edge:'FG',side:'LEFT'},top.plan.dims[1]]},top.svg,'SOLID_DIM_SIDE_PLAN_INVALID:dim-1');
});
test('E33: a short top edge of a long prism in a grid panel: the label on side TOP may stand past the end of its edge (above-left) where it finds no room otherwise',async()=>{
  const triangle={capability:'solid-figure-v1',unit:'cm',solids:[{kind:'PRISM',base:{kind:'POLYGON',points:[[0,0],[8,0],[0,6]],plane:'XZ'},height:10,names:'......'}],
    dims:[{edge:['#b0','#b1']},{edge:['#b2','#b1']},{edge:['#b2','#b0']},{edge:['#b1','#t1']}]};
  const quad=side=>({capability:'solid-figure-v1',unit:'cm',solids:[{kind:'PRISM',base:{kind:'POLYGON',points:[[0,0],[10,0],[2,6],[0,6]],plane:'XZ'},height:18,names:'........'}],
    dims:[{edge:['#b0','#b1']},{edge:['#b1','#b2']},{edge:['#b2','#b3'],...(side?{side}:{})},{edge:['#b3','#b0']},{edge:['#b1','#t1'],label:'h'}]});
  const grid=side=>gridOf([solidPanel(triangle,'삼각기둥'),solidPanel(quad(side),'사각기둥')]);
  const compose=async plan=>{
    const checked=compositePanels(plan),framed={...plan,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))};
    return composeCompositeCandidate({plan:framed,panels:checked.map(item=>({plan:item.plan,model:solveSolidFigure(item.plan)})),identity:assetIdentity('solid-side-grid|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:{baseFontPx:30,displayScale:0.375,fontFloorCssPx:11}});
  };
  // a prism 18 deep: the 2 cm top edge is short, the top face above it is a long narrow strip, and the label has no room on either side without being told
  const without=await compose(grid(undefined));
  assert.equal(without.status,'COMPOSITE_PANEL_NOT_COMPOSED',JSON.stringify(without.detail).slice(0,300));
  assert.equal(without.detail.status,'SOLID_LABELS_NO_ROOM');assert.deepEqual(without.detail.detail.labels,['dim-3-label']);
  const withSide=await compose(grid('TOP'));
  assert.equal(withSide.status,'COMPOSED',JSON.stringify([withSide.status,withSide.detail]).slice(0,400));
  assert.ok(withSide.panels.every(item=>item.staticAudit.status==='PASS'),JSON.stringify(withSide.panels.map(item=>item.staticAudit)));
});

// --- E33: the base of a round solid tinted (baseFill) and named inside the tint ---------------------------------------------------------------------------------------------------
test('E33: baseFill tints the base circle of a cylinder, cone or frustum and may name it; what has no base circle is refused with a code',()=>{
  const fillOf=(solid,dims)=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE',radius:4,height:6,...solid}],dims:dims??[{height:true}]})).solids[0].baseFill;
  assert.deepEqual(fillOf({baseFill:true}),{face:'BOTTOM',fill:'LIGHT'});
  assert.deepEqual(fillOf({baseFill:'MEDIUM'}),{face:'BOTTOM',fill:'MEDIUM'});
  assert.deepEqual(fillOf({baseFill:{fill:'WARM',label:'S'}}),{face:'BOTTOM',fill:'WARM',label:'S'});
  assert.deepEqual(fillOf({baseFill:{label:'밑면'}}),{face:'BOTTOM',fill:'LIGHT',label:'밑면'});
  assert.equal(fillOf({}),undefined);
  // the wide opening of an apex-down vessel (its top circle) and the top of a cylinder
  assert.deepEqual(fillOf({orientation:'APEX_DOWN',baseFill:{face:'TOP'}}),{face:'TOP',fill:'LIGHT'});
  const cylinder=solveSolidFigure(figure({unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:5,baseFill:{face:'TOP',label:'S'}}],dims:[{height:true}]})).solids[0];
  assert.equal(cylinder.baseFill.face,'TOP');
  assert.equal(solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE_FRUSTUM',radius:5,topRadius:2,height:4,baseFill:true}],dims:[{height:true}]})).solids[0].baseFill.fill,'LIGHT');
  // a tint is something to look at: a plan with nothing else written is a figure
  assert.ok(solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE',radius:4,height:6,baseFill:true}]})).solids[0].baseFill);
  const bad=(solid,expected,over)=>assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CONE',radius:4,height:6,...solid}],dims:[{height:true}],...over})),code(expected),expected);
  bad({baseFill:{fill:'RED'}},'SOLID_HIGHLIGHT_FILL_INVALID');
  bad({baseFill:{face:'SIDE'}},'SOLID_BASE_FILL_INVALID');
  bad({baseFill:{colour:'LIGHT'}},'SOLID_BASE_FILL_INVALID');
  bad({baseFill:5},'SOLID_BASE_FILL_INVALID');
  bad({baseFill:{label:'S^2'}},'SOLID_LABEL_TEXT_INVALID');// plain letters and Korean words only
  bad({baseFill:{label:''}},'SOLID_LABEL_TEXT_INVALID');
  bad({baseFill:{label:' S'}},'SOLID_LABEL_TEXT_INVALID');
  bad({baseFill:{face:'TOP'}},'SOLID_BASE_FILL_INVALID');// the top of an apex-up cone is its point
  bad({orientation:'APEX_DOWN',baseFill:true},'SOLID_BASE_FILL_INVALID');// the bottom of an apex-down cone is its point
  for(const kind of ['SPHERE','HEMISPHERE'])assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind,radius:3,baseFill:true}],dims:[{radius:'center'}]})),code('SOLID_BASE_FILL_UNSUPPORTED:'+kind));
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:3,names:'........',baseFill:true}],dims:[{edge:['#b0','#b1']}]})),code('SOLID_PARAM_INVALID'));// a face of a polyhedron is tinted by highlights
  // on a stack a joint circle is no base
  const stack=(a,b)=>solveSolidFigure(figure({unit:'cm',solids:[{id:'s1',kind:'CYLINDER',radius:3,height:4,...a},{id:'s2',kind:'CONE',radius:3,height:4,on:'s1',...b}],dims:[{solid:'s1',height:true}]}));
  assert.throws(()=>stack({baseFill:{face:'TOP'}},{}),code('SOLID_BASE_FILL_INVALID'));
  assert.throws(()=>stack({},{baseFill:true}),code('SOLID_BASE_FILL_INVALID'));
  assert.equal(stack({baseFill:true},{}).solids[0].baseFill.face,'BOTTOM');// the bottom of the lower solid is a base
});
test('E33: a tinted base is composed, named inside its ellipse and read back; each tamper is caught',async()=>{
  const plan=figure({unit:'cm',solids:[{kind:'CONE',radius:6,height:8,baseFill:{fill:'LIGHT',label:'S'}}],dims:[{height:true,label:'5x'}],solidCaption:{text:'원뿔의 밑면'}});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  const fill=svg.match(/<ellipse id="s1-base-fill"[^>]*\/>/)[0];
  assert.match(fill,/data-role="base-fill"/);assert.match(fill,/data-face="BOTTOM"/);assert.match(fill,/fill="#7fa6e8" fill-opacity="0.32" stroke="none"/);
  assert.ok(svg.indexOf(fill)<svg.indexOf('id="s1-base-front"'),'the tint is painted beneath the strokes');
  const label=svg.match(/<g id="text-tl1"[^>]*>/)[0];
  assert.match(label,/data-at-kind="BASE"/);assert.match(label,/data-target="s1\|base"/);assert.match(label,/data-tex="S"/);// one letter: an italic symbol
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  await failing(svg.replace(fill,fill.replace(/ cx="([\d.]+)"/,(all,v)=>` cx="${Number(v)+9}"`)),'SOLID_BASE_FILL_ELLIPSE_MISMATCH:s1');
  await failing(svg.replace(fill,fill.replace(/ ry="([\d.]+)"/,(all,v)=>` ry="${Number(v)*1.5}"`)),'SOLID_BASE_FILL_ELLIPSE_MISMATCH:s1');
  await failing(svg.replace(fill,fill.replace('data-fill="LIGHT"','data-fill="WARM"')),'SOLID_BASE_FILL_ATTRIBUTE_MISMATCH:s1');
  await failing(svg.replace(fill,fill.replace('fill-opacity="0.32"','fill-opacity="0.9"')),'SOLID_BASE_FILL_STYLE_MISMATCH:s1');
  await failing(svg.replace(fill,fill.replace('data-face="BOTTOM"','data-face="TOP"')),'SOLID_BASE_FILL_ATTRIBUTE_MISMATCH:s1');
  await failing(svg.replace(fill,''),'SOLID_BASE_FILL_SET_MISMATCH');
  await failing(svg.replace(fill,'').replace('</svg>',`<g data-layer="20">${fill}</g></svg>`),'SOLID_BASE_FILL_NOT_BENEATH:s1');
  await failing(svg.replace(fill,fill+fill.replace('id="s1-base-fill"','id="s1-base-fill-2"')),'SOLID_BASE_FILL_SET_MISMATCH');
  // the plan without baseFill does not draw one
  const r=await audit(figure({unit:'cm',solids:[{kind:'CONE',radius:6,height:8}],dims:[{height:true,label:'5x'}],solidCaption:{text:'원뿔의 밑면'}}),svg);
  assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith('SOLID_BASE_FILL_SET_MISMATCH')),JSON.stringify(r.errors));
  // the name moved out of its base
  const group=svg.match(/<g id="text-tl1"[^>]*transform="translate\([-\d.]+ [-\d.]+\)"/)[0];
  await failing(svg.replace(group,group.replace(/translate\([^)]+\)/,'translate(40 40)')),'SOLID_TEXT_LABEL_OUTSIDE_BASE:text-tl1');
  // the name written as another letter than the plan's
  await failing(svg.replace('data-tex="S"','data-tex="T"'),'SOLID_TEXT_LABEL_TEXT_MISMATCH:text-tl1');
});
test('E33: a cylinder top, an apex-down vessel opening and a frustum base are tinted and named; a Korean word is written as text',async()=>{
  for(const [solid,dims] of [
    [{kind:'CYLINDER',radius:3,height:6,baseFill:{face:'TOP',fill:'WARM',label:'밑면'}},[{height:true,label:'h'}]],
    [{kind:'CONE',radius:5,height:6,orientation:'APEX_DOWN',baseFill:{face:'TOP',fill:'MEDIUM',label:'S'}},[{height:true,label:'h'}]],
    [{kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4,baseFill:{fill:'GREEN',label:'S'}},[{height:true,label:'h'}]],
    [{kind:'CYLINDER',radius:3,height:6,baseFill:true},[{height:true,label:'h'},{radius:'top',label:'r'}]]
  ]){
    const plan=figure({unit:'cm',solids:[solid],dims,solidCaption:{text:'색칠한 밑면'}});
    const composed=await panel(plan);
    assert.equal(composed.status,'COMPOSED',JSON.stringify([solid.kind,composed.detail]));
    assert.equal(composed.staticAudit.status,'PASS',JSON.stringify([solid.kind,composed.staticAudit.errors]));
    assert.match(composed.svg,/data-role="base-fill"/);
    if(solid.baseFill.label==='밑면')assert.match(composed.svg.match(/<g id="text-tl1"[^>]*>/)[0],/data-text="밑면"/);
  }
});

// --- E33: small things (a) the solid caption with an exponent -------------------------------------------------------------------------------------------------------------------
test('E33: solidCaption may be an expression with exponents ({math}) or an expression and a phrase ({math,text}); other shapes are refused',()=>{
  const expand=cap=>expandSolidFigure(figure({solids:[cuboid()],dims:[{edge:'FG'}],solidCaption:cap}));
  assert.deepEqual(expand({text:'직육면체'}).panels[0].caption,{text:'직육면체'});
  assert.deepEqual(expand({math:'V=8a^5b^3'}).panels[0].caption,{math:'V=8a^5b^3'});
  assert.deepEqual(expand({math:'V=8a^5b^3',text:'직육면체'}).panels[0].caption,{math:'V=8a^5b^3',text:'직육면체'});
  assert.deepEqual(expand({math:'(2a^{2}b)^2'}).panels[0].caption,{math:'(2a^{2}b)^2'});
  // the composite accepts the same caption (it is what typesets it)
  assert.doesNotThrow(()=>compositePanels(expand({math:'V=8a^5b^3',text:'직육면체'})));
  for(const bad of [{},{math:''},{math:'V=\\sqrt{2}'},{math:'x'.repeat(25)},{math:5},{math:'a b'},{text:'가'.repeat(25)},{text:'직육면체',color:'red'},{math:'a^2',text:''},'text',[]])
    assert.throws(()=>expand(bad),code('SOLID_CAPTION_INVALID'),JSON.stringify(bad));
  assert.equal(expand(undefined).panels[0].caption.text,'입체도형');// no caption: the default word
});
test('E33: the caption expression is set with its superscripts by MathJax and the figure stands on its caption alone',async()=>{
  const plan=figure({solids:[cuboid()],highlights:[{face:'bottom'}],solidCaption:{math:'V=8a^5b^3',text:'직육면체'}});
  const expanded=expandSolidFigure(plan),checked=compositePanels(expanded);
  const composed=await composeCompositeCandidate({plan:{...expanded,panels:checked.map(item=>({caption:item.caption,plan:item.plan}))},panels:checked.map(item=>({plan:item.plan,model:solveSolidFigure(item.plan)})),identity:assetIdentity('solid-caption-math|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:policy});
  assert.equal(composed.status,'COMPOSED',JSON.stringify([composed.status,composed.detail]).slice(0,400));
  // the expression is a MathJax fragment with two superscripts (a^5, b^3), the phrase a text fragment beside it
  const math=composed.svg.match(/<g id="p1-p1-caption-math"[\s\S]*?<\/svg><\/g>/)[0];
  assert.equal((math.match(/data-mml-node="msup"/g)??[]).length,2);
  assert.match(composed.svg,/<g id="p1-p1-caption-text"/);
});

// --- E33: small things (b) Korean words as length labels, (c) the six tints on a net --------------------------------------------------------------------------------------------
test('E33: a length of a solid may be labelled with a Korean word (모선, 높이, 밑변); it is plain text, no value is checked, and an observer reads it back',async()=>{
  const plan=figure({unit:'cm',solids:[{id:'s1',kind:'CONE',radius:3,height:4}],dims:[{solid:'s1',slant:true,label:'모선'},{solid:'s1',height:true,label:'높이'},{solid:'s1',radius:'bottom',label:'반지름'}]});
  const model=solveSolidFigure(plan);
  assert.deepEqual(model.dims.map(d=>[d.word,d.numeric,d.text]),[[true,false,'모선'],[true,false,'높이'],[true,false,'반지름']]);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  for(const [id,word] of [['dim-1','모선'],['dim-2','높이'],['dim-3','반지름']]){
    const g=svg.match(new RegExp(`<g id="${id}-label"[^>]*>`))[0];
    assert.match(g,new RegExp(`data-text="${word}"`));assert.match(g,/data-numeric="0"/);assert.doesNotMatch(g,/data-tex=/);
  }
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  await failing(svg.replace('data-text="모선"','data-text="높이"'),'SOLID_DIM_WORD_MISMATCH:dim-1');
  await failing(svg.replace(/(<g id="dim-2-label"[^>]*?) data-numeric="0"/,'$1 data-numeric="1"'),'SOLID_DIM_WORD_MISMATCH:dim-2');
  // an edge of a polyhedron too; a word is not a number, so it does not have to equal the edge's length
  const cube=figure({unit:'cm',solids:[cuboid()],dims:[{edge:'FG',label:'밑변'},{edge:'FE',label:'가로 길이'}]});
  const cubeComposed=await panel(cube);
  assert.equal(cubeComposed.status,'COMPOSED',JSON.stringify(cubeComposed.detail));
  assert.equal(cubeComposed.staticAudit.status,'PASS',JSON.stringify(cubeComposed.staticAudit.errors));
  const bad=(label,expected)=>assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],dims:[{edge:'FG',label}]})),code(expected),expected);
  bad('밑변!','SOLID_DIM_LABEL_INVALID:d1');
  bad('아주 긴 낱말을 스무 자가 훨씬 넘도록 길게 길게 쓴다','SOLID_DIM_LABEL_INVALID:d1');
  bad('모선^2','SOLID_DIM_LABEL_INVALID:d1');
  assert.doesNotThrow(()=>solveSolidFigure(figure({solids:[cuboid()],dims:[{edge:'FG',label:'4'}]})).dims);// a number still has to be right
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],dims:[{edge:'FG',label:'7'}]})),code('SOLID_DIM_VALUE_MISMATCH'));
});
test('E33: a net tints a face with any of the six fills of a solid; the observer reads the colour and the opacity back',async()=>{
  const plan=emphasisNet({highlights:[{face:'top',fill:'WARM'},{face:'bottom',fill:'GREEN'},{face:'side0',fill:'ROSE'},{face:'side1',fill:'VIOLET'},{face:'side2'},{face:'side3',fill:'MEDIUM'}]});
  const model=solveSolidFigure(plan);
  assert.deepEqual(model.highlights.map(h=>h.fill),['WARM','GREEN','ROSE','VIOLET','LIGHT','MEDIUM']);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/data-face="top" data-fill="WARM" fill="#f2a65a" fill-opacity="0.42"/);
  assert.match(svg,/data-face="bottom" data-fill="GREEN" fill="#6fcf97" fill-opacity="0.42"/);
  assert.match(svg,/data-face="side0" data-fill="ROSE" fill="#e98aa8" fill-opacity="0.42"/);
  assert.match(svg,/data-face="side1" data-fill="VIOLET" fill="#a78bdb" fill-opacity="0.42"/);
  assert.match(svg,/data-face="side2" data-fill="LIGHT" fill="#7fa6e8" fill-opacity="0.32"/);// the two old tints are written as before
  assert.match(svg,/data-face="side3" data-fill="MEDIUM" fill="#7fa6e8" fill-opacity="0.55"/);
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  await failing(svg.replace('data-fill="WARM" fill="#f2a65a"','data-fill="WARM" fill="#6fcf97"'),'SOLID_NET_HIGHLIGHT_FILL_MISMATCH');
  await failing(svg.replace('data-fill="VIOLET" fill="#a78bdb" fill-opacity="0.42"','data-fill="VIOLET" fill="#a78bdb" fill-opacity="0.55"'),'SOLID_NET_HIGHLIGHT_FILL_MISMATCH');
  assert.throws(()=>solveSolidFigure(emphasisNet({highlights:[{face:'top',fill:'BLUE'}]})),code('SOLID_NET_HIGHLIGHT_INVALID'));
});

// --- E33: small things (d) the value or a symbol written beside an angle arc (marks.angles[].label) --------------------------------------------------------------------------------
test('E33: an angle mark may carry its value or a symbol as a label; a number in it has to be the angle; bad labels have codes',()=>{
  const labelled=label=>solveSolidFigure(figure({solids:[cuboid()],marks:{angles:[{refs:['B','A','D'],arcs:1,label}]}})).marks.angles[0];
  assert.equal(labelled('90^\\circ').label,'90^\\circ');
  assert.equal(labelled('y^\\circ').label,'y^\\circ');
  assert.equal(labelled('\\angle A=90^\\circ').label,'\\angle A=90^\\circ');
  assert.equal(labelled('x').label,'x');
  assert.equal(labelled(undefined).label,undefined);
  const bad=(label,expected)=>assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],marks:{angles:[{refs:['B','A','D'],arcs:1,label}]}})),code(expected),expected);
  bad('80^\\circ','SOLID_MARK_ANGLE_LABEL_MISMATCH:an1');// the angle is a right angle
  bad('\\angle A=55^\\circ','SOLID_MARK_ANGLE_LABEL_MISMATCH:an1');
  bad('a'.repeat(25),'SOLID_MARK_ANGLE_LABEL_INVALID:an1');
  bad('x?','SOLID_MARK_ANGLE_LABEL_INVALID:an1');
  bad(5,'SOLID_MARK_ANGLE_LABEL_INVALID:an1');
  bad('','SOLID_MARK_ANGLE_LABEL_INVALID:an1');
  assert.doesNotThrow(()=>solveSolidFigure(figure({solids:[cuboid()],marks:{angles:[{refs:['B','A','D'],arcs:1,label:'90.3^\\circ'}]}})));// within the half degree an angle value has
});
test('E33: the labels of two angle marks are composed beside their arcs and read back; each tamper is caught',async()=>{
  const plan=figure({unit:'cm',solids:[{kind:'PYRAMID',base:{kind:'POLYGON',points:[[0,0],[5.25,-2.904738],[8,0]]},height:9.931926,apex:[6.964429,-0.533333],names:'ABCV'}],
    dims:[{edge:'AB',label:'6'}],marks:{angles:[{refs:['V','A','C'],arcs:1,label:'55^\\circ'},{refs:['A','C','V'],arcs:2,label:'z^\\circ'}]}});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  const groups=[...svg.matchAll(/<g id="angle-label-(an\d)"[^>]*data-mark="(an\d)"[^>]*data-tex="([^"]+)"/g)].map(m=>[m[1],m[2],m[3]]);
  assert.deepEqual(groups,[['an1','an1','55^\\circ'],['an2','an2','z^\\circ']]);
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const group=id=>svg.match(new RegExp(`<g id="${id}"[^>]*>`))[0];
  await failing(svg.replace(group('angle-label-an1'),group('angle-label-an1').replace('data-tex="55^\\circ"','data-tex="35^\\circ"')),'SOLID_ANGLE_LABEL_TEXT_MISMATCH:an1');
  // the label of an angle moved far away from it, and to the other side of its vertex
  await failing(svg.replace(group('angle-label-an1'),group('angle-label-an1').replace(/translate\([^)]+\)/,'translate(430 20)')),'SOLID_ANGLE_LABEL_FAR_FROM_ANGLE:an1');
  await failing(svg.replace(/<g data-layer="90"><g id="angle-label-an2"[\s\S]*?<\/svg><\/g><\/g>/,''),'SOLID_ANGLE_LABEL_SET_MISMATCH');
  // a plan that says another number than the angle is caught by the observer too (the engine refuses it first)
  const lying={...plan,marks:{angles:[{refs:['V','A','C'],arcs:1,label:'45^\\circ'},plan.marks.angles[1]]}};
  const r=await audit(lying,svg.replace('data-tex="55^\\circ"','data-tex="45^\\circ"').replace('data-value="55^\\circ"','data-value="45^\\circ"'));
  assert.equal(r.status,'FAIL');assert.ok(r.errors.some(e=>e.startsWith('SOLID_ANGLE_LABEL_VALUE_MISMATCH:an1')),JSON.stringify(r.errors));
});

// --- E33: small things (e) the parts of a cone's slant above and below the water level (dims.slant "top"|"bottom") and the names of the level's points (names.level/levelRim/rim) ---------------
const waterCone=(over={},solidOver={})=>figure({unit:'cm',solids:[{id:'s1',kind:'CONE',radius:6,height:8,names:{apex:'T',center:'A',level:'C',levelRim:'D',rim:'B'},...solidOver}],section:{solid:'s1',kind:'LEVEL',at:'2/5',fill:'BOTTOM'},
  segments:[{from:'T',to:'A',style:'SOLID',role:'REF'},{from:'C',to:'D',style:'SOLID',role:'REF'},{from:'A',to:'B',style:'SOLID',role:'REF'}],dims:[{solid:'s1',slant:'top'},{solid:'s1',slant:'bottom'}],...over});
test('E33: the slant of a cone may be measured in two parts at the water level; the level points D and B stand exactly on the right contour generator',()=>{
  const m=solveSolidFigure(waterCone());
  assert.deepEqual(m.dims.map(d=>[d.type,d.part,d.value,d.numeric]),[['SLANT','TOP',6,true],['SLANT','BOTTOM',4,true]]);// a slant of 10 cut at 2/5 of the height: 6 above and 4 below
  assert.deepEqual(solveSolidFigure(waterCone({dims:[{solid:'s1',slant:true}]})).dims.map(d=>[d.part,d.value]),[[undefined,10]]);
  const pts=Object.fromEntries(m.solids[0].points.map(q=>[q.name,q.p]));
  assert.deepEqual(Object.keys(pts).sort(),['A','B','C','D','T']);
  const scr=p=>project(p),cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  // T, D and B are collinear on the page (the generator is the straight line the outline draws), D between T and B in the ratio of the radii: 3/5 of the way down
  const [T,D,B]=[pts.T,pts.D,pts.B].map(scr);
  assert.ok(Math.abs(cross(T,D,B))<1e-5,'D is on the line TB');
  const along=(D[0]-T[0])/(B[0]-T[0]);assert.ok(Math.abs(along-0.6)<1e-5,String(along));
  assert.ok(Math.abs((pts.C[2]-pts.A[2])-3.2)<1e-9);// C is the centre of the level circle at 2/5 of 8
  // the level circle's contour point is as far from the axis as the circle's radius, in the plane of the circle
  assert.ok(Math.abs(Math.hypot(pts.D[0]-pts.C[0],pts.D[1]-pts.C[1])-3.6)<1e-5);// r = 6 * (1 - 2/5)... the water is the lower part: the level circle has radius 6 (1-2/5)=3.6
  assert.ok(Math.abs(Math.hypot(pts.B[0]-pts.A[0],pts.B[1]-pts.A[1])-6)<1e-5);
  // a frustum has parts too
  const f=solveSolidFigure(figure({unit:'cm',solids:[{id:'s1',kind:'CONE_FRUSTUM',radius:6,topRadius:3,height:4}],section:{solid:'s1',kind:'LEVEL',at:'1/2'},dims:[{slant:'top'},{slant:'bottom',label:'2.5'}]}));
  assert.deepEqual(f.dims.map(d=>[d.part,d.value]),[['TOP',2.5],['BOTTOM',2.5]]);
});
test('E33: a slant part needs the solid\'s level section, and the level names need one too; what cannot be named or measured is refused with a code',()=>{
  const bad=(over,expected,solidOver)=>assert.throws(()=>solveSolidFigure(waterCone(over,solidOver)),code(expected),expected);
  bad({section:undefined},'SOLID_NAMES_INVALID');// level names without a level section
  bad({section:undefined,solids:[{id:'s1',kind:'CONE',radius:6,height:8}],segments:undefined},'SOLID_DIM_SLANT_PART_NEEDS_LEVEL');
  bad({dims:[{solid:'s1',slant:'middle'}]},'SOLID_DIMS_INVALID');
  bad({dims:[{solid:'s1',slant:7}]},'SOLID_DIMS_INVALID');
  bad({solids:[{id:'s1',kind:'CYLINDER',radius:3,height:8,names:{level:'C'}}]},'SOLID_NAMES_INVALID');// only a cone or a frustum
  bad({solids:[{id:'s1',kind:'CYLINDER',radius:3,height:8}],segments:undefined,dims:[{solid:'s1',slant:'top'}]},'SOLID_DIMS_INVALID');
  bad({},'SOLID_NAMES_INVALID',{orientation:'APEX_DOWN'});// an apex-down cone has no base circle for B (rim)
  bad({},'SOLID_NAME_DUPLICATE:A',{names:{apex:'T',center:'A',level:'A',levelRim:'D',rim:'B'}});
  bad({},'SOLID_NAMES_INVALID',{names:{apex:'T',level:'c'}});
  bad({},'SOLID_NAMES_INVALID',{names:{apex:'T',base:'X'}});
  // a level section of another solid does not serve this one
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{id:'s1',kind:'CONE',radius:6,height:8,names:{level:'C'}},{id:'s2',kind:'CONE',radius:4,height:6}],section:{solid:'s2',kind:'LEVEL',at:'1/2'},dims:[{solid:'s2',slant:'top'}]})),code('SOLID_NAMES_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{id:'s1',kind:'CONE',radius:6,height:8},{id:'s2',kind:'CONE',radius:4,height:6}],section:{solid:'s2',kind:'LEVEL',at:'1/2'},dims:[{solid:'s1',slant:'top'}]})),code('SOLID_DIM_SLANT_PART_NEEDS_LEVEL'));
});
test('E33: the water cone with its slant parts and level points is composed and read back; each tamper is caught',async()=>{
  const plan=waterCone();
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  for(const name of ['T','A','B','C','D'])assert.match(svg,new RegExp(`<g id="name-${name}"`));
  const failing=async(p,tampered,prefix)=>{const r=await audit(p,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const label=id=>svg.match(new RegExp(`<g id="${id}"[^>]*>`))[0];
  await failing(plan,svg.replace(label('dim-1-label'),label('dim-1-label').replace(/translate\([^)]+\)/,'translate(30 30)')),'SOLID_DIM_FAR_FROM_SEGMENT:dim-1');
  // the plan asks for the lower part where the label is written beside the upper one: a label far from its own part
  await failing({...plan,dims:[{solid:'s1',slant:'bottom'},{solid:'s1',slant:'top'}]},svg,'SOLID_DIM_');
  // another number than 6 on the upper part
  await failing(plan,svg.replace(/(<g id="dim-1-label"[^>]*?) data-tex="6\\,\\mathrm\{cm\}"/,'$1 data-tex="7\\,\\mathrm{cm}"'),'SOLID_DIM_VALUE_MISMATCH:dim-1');
  // a segment ending where D should be but is not: the plan names D, the line must reach it
  const seg=svg.match(/<line id="segment-CD"[^>]*\/>/)[0];
  await failing(plan,svg.replace(seg,seg.replace(/ x2="([\d.]+)"/,(all,v)=>` x2="${Number(v)-12}"`)),'SOLID_SEGMENT_ENDPOINT_OFF:CD');
});

// --- G1: named helper points of a polyhedron (solids[].points) -------------------------------------------------------------------------------
const auxPyramid=(over={})=>figure({unit:'cm',
  solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:2.8284271247,names:'ABCDV',
    points:[{id:'M',at:{edge:['A','B'],t:'1/2'}},{id:'N',at:{edge:['C','D'],t:'1/2'}},{id:'H',at:{foot:{from:'V',to:['M','N']}}}]}],
  segments:[{from:'V',to:'M',style:'SOLID'},{from:'V',to:'N',style:'SOLID'},{from:'V',to:'H',style:'DASHED'},{from:'M',to:'H',style:'DASHED'},{from:'H',to:'N',style:'DASHED'}],
  marks:{rightAngles:[{at:'H',refs:['V','M']}],equalLengths:[{count:1,segments:['VM','VN']}],angles:[{refs:['V','M','H'],arcs:1,label:'x'}]},...over});
test('G1: helper points are computed in 3D: an edge midpoint, the foot of a perpendicular and a face centre',()=>{
  const m=solveSolidFigure(auxPyramid());
  const at=name=>m.solids[0].aux.find(q=>q.name===name).p;
  const V=m.solids[0].vertices[4].p,A=m.solids[0].vertices[0].p,B=m.solids[0].vertices[1].p;
  const mid=[0,1,2].map(k=>(A[k]+B[k])/2);
  for(let k=0;k<3;k++)assert.ok(Math.abs(at('M')[k]-mid[k])<1e-9);
  // H lies on MN and VH is perpendicular to MN; the lengths of the right triangle VMH are the a/2 and a/sqrt(2) of a pyramid with all edges equal
  const sub3=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],dot3=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],len3=p=>Math.hypot(...p);
  assert.ok(Math.abs(dot3(sub3(V,at('H')),sub3(at('N'),at('M'))))<1e-9);
  assert.ok(Math.abs(len3(sub3(at('H'),at('M')))-2)<1e-9);
  assert.ok(Math.abs(len3(sub3(V,at('H')))-2.8284271247)<1e-5);
  assert.ok(Math.abs(len3(sub3(V,at('M')))-2*Math.sqrt(3))<1e-5);
  // the centre of the base of a regular tetrahedron is the foot of the perpendicular from the apex onto the floor face (found twice, by two routes)
  const t=solveSolidFigure(figure({unit:'cm',solids:[{kind:'REGULAR_POLYHEDRON',faces:4,side:4,names:'BCDA',points:[{id:'H',at:{base:'centroid'}}]}]}));
  const solid=t.solids[0],H=solid.aux[0].p,apex=solid.vertices[3].p;
  assert.ok(Math.hypot(H[0]-apex[0],H[1]-apex[1])<1e-9&&H[2]<1e-9,JSON.stringify([H,apex]));
  assert.ok(Math.abs(Math.hypot(...solid.vertices[0].p.map((c,k)=>c-H[k]))-4/Math.sqrt(3))<1e-9);// the distance from the centre to a base vertex: a/sqrt(3)
});
test('G1: a bad helper point is refused with its own code',()=>{
  const withPoints=(points,solid={})=>figure({unit:'cm',solids:[{kind:'PYRAMID',base:{kind:'RECT',width:4,depth:4},height:3,names:'ABCDV',points,...solid}]});
  const bad=(points,expected,solid)=>assert.throws(()=>solveSolidFigure(withPoints(points,solid)),code(expected),expected);
  bad([],'SOLID_POINTS_INVALID');
  bad([{id:'m',at:{edge:['A','B'],t:'1/2'}}],'SOLID_POINTS_INVALID');
  bad([{id:'A',at:{edge:['A','B'],t:'1/2'}}],'SOLID_NAME_DUPLICATE:A');
  bad([{id:'M',at:{edge:['A','C'],t:'1/2'}}],'SOLID_POINT_EDGE_UNKNOWN');// AC is a diagonal of the base, no edge
  bad([{id:'M',at:{edge:['A','B'],t:'1/1'}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'M',at:{edge:['A','B'],t:'0.5'}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'M',at:{edge:['A','B'],t:'1/2'},extra:1}],'SOLID_POINTS_INVALID');
  bad([{id:'M',at:{edge:['A','B'],t:'1/2'}},{id:'M',at:{edge:['B','C'],t:'1/2'}}],'SOLID_NAME_DUPLICATE:M');
  bad([{id:'K',at:{foot:{from:'A',to:['A','B']}}}],'SOLID_POINT_FOOT_DEGENERATE');// A is on the line AB
  bad([{id:'H',at:{foot:{from:'V',to:['A','A']}}}],'SOLID_POINT_FOOT_DEGENERATE');
  bad([{id:'H',at:{foot:{from:'V',to:'nowhere'}}}],'SOLID_POINT_FACE_UNKNOWN');
  bad([{id:'H',at:{base:'middle'}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'H',at:{base:'center',face:'nowhere'}}],'SOLID_POINT_FACE_UNKNOWN');
  bad([{id:'H',at:{base:'center'}},{id:'J',at:{}}],'SOLID_POINT_AT_INVALID');
  bad(Array.from({length:11},(x,k)=>({id:'MNPQRSTUWXY'[k],at:{edge:['A','B'],t:'1/2'}})),'SOLID_AUX_POINT_LIMIT');// G4a raised the limit from 6 to 10
  // an octahedron stands on a vertex: it has no face on the floor to call its base
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'REGULAR_POLYHEDRON',faces:8,side:4,points:[{id:'H',at:{base:'center'}}]}]})),code('SOLID_POINT_FACE_UNKNOWN'));
  // a round solid has no helper points
  assert.throws(()=>solveSolidFigure(figure({unit:'cm',solids:[{kind:'CYLINDER',radius:3,height:5,points:[{id:'H',at:{base:'center'}}]}]})));
  // an unknown name used by a segment is still unknown
  assert.throws(()=>solveSolidFigure({...withPoints([{id:'M',at:{edge:['A','B'],t:'1/2'}}]),segments:[{from:'V',to:'K'}]}),code('SOLID_NAME_UNKNOWN'));
});
test('G1: the panel with helper points is composed, audited, and each tamper is caught',async()=>{
  const plan=auxPyramid();
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  for(const name of ['M','N','H'])assert.match(svg,new RegExp(`<circle id="aux-${name}" data-role="aux-point" data-solid="s1" data-point="${name}"`));
  assert.equal((svg.match(/data-role="aux-point"/g)??[]).length,3);
  const failing=async(p,tampered,prefix)=>{const r=await audit(p,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const dot=name=>svg.match(new RegExp(`<circle id="aux-${name}"[^>]*/>`))[0];
  // the dot of H moved: the plan puts H at the foot of the perpendicular, the figure shows it elsewhere
  await failing(plan,svg.replace(dot('H'),dot('H').replace(/ cx="([\d.]+)"/,(all,v)=>` cx="${Number(v)+9}"`)),'SOLID_AUX_POINT_OFF:H');
  await failing(plan,svg.replace(dot('M'),dot('M').replace(/ cy="([\d.]+)"/,(all,v)=>` cy="${Number(v)-9}"`)),'SOLID_AUX_POINT_OFF:M');
  // a dot taken away, and a dot that the plan did not ask for
  await failing(plan,svg.replace(dot('N'),''),'SOLID_AUX_POINT_SET_MISMATCH');
  await failing(plan,svg.replace(dot('N'),dot('N')+dot('N')),'SOLID_AUX_POINT_SET_MISMATCH');
  // the segment VH no longer ends at H
  const seg=svg.match(/<line id="segment-VH"[^>]*\/>/)[0];
  await failing(plan,svg.replace(seg,seg.replace(/ y2="([\d.]+)"/,(all,v)=>` y2="${Number(v)-14}"`)),'SOLID_SEGMENT_ENDPOINT_OFF');
  // a plan whose M sits at 1/3 of AB is not this figure
  const moved={...plan,solids:[{...plan.solids[0],points:[{id:'M',at:{edge:['A','B'],t:'1/3'}},...plan.solids[0].points.slice(1)]}]};
  await failing(moved,svg,'SOLID_AUX_POINT_OFF:M');
});

// --- G4a: general helper points inside a solid (division point, midpoint, centroid, foot on a line) and the projection onto a plane -----------------------------------
const g4aCube=(points,over={})=>figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:3,depth:3},height:3,names:{base:'EFGH',top:'ABCD'},points}],...over});
const g4aTetra=(points,over={})=>figure({solids:[{kind:'REGULAR_POLYHEDRON',faces:4,side:4,names:'ABCD',points}],...over});
const g4aAt=(m,name)=>m.solids[0].aux.find(q=>q.name===name).p;
const g4aVertex=(m,name)=>m.solids[0].vertices.find(v=>v.name===name).p;
const g4aSub=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],g4aDot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],g4aLen=p=>Math.hypot(...p);
const g4aCross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const g4aNear=(p,q,tol=1e-9)=>g4aLen(g4aSub(p,q))<tol;
const g4aPlan=()=>g4aCube([{id:'P',at:{divide:['D','F'],ratio:'1:2'}},{id:'Q',at:{footOnLine:{from:'P',line:['E','F']}}}],{
  segments:[{from:'D',to:'P',style:'DASHED',role:'REF'},{from:'P',to:'F',style:'DASHED',role:'REF'},{from:'P',to:'E',style:'DASHED',role:'ACCENT'},{from:'P',to:'Q',style:'DASHED',role:'ACCENT'},{from:'Q',to:'F',style:'SOLID',role:'ACCENT'}],
  highlights:[{polygon:['P','E','F']}],marks:{rightAngles:[{at:'Q',refs:['P','F']}]},dims:[{edge:'EF',side:'BOTTOM'},{from:'P',to:'Q',side:'RIGHT'}]});
test('G4a: a division point, a midpoint, a centroid and the foot on a line are placed exactly in 3D (a cube of edge 3: DP:PF=1:2 gives P=(1,2,2), PEF has height 2 sqrt 2)',()=>{
  const m=solveSolidFigure(g4aPlan());
  const E=g4aVertex(m,'E'),F=g4aVertex(m,'F'),D=g4aVertex(m,'D'),P=g4aAt(m,'P'),Q=g4aAt(m,'Q');
  assert.ok(g4aNear(g4aSub(P,E),[1,2,2],1e-6),JSON.stringify(g4aSub(P,E)));
  assert.ok(g4aNear(g4aSub(Q,E),[1,0,0],1e-6));
  assert.ok(g4aNear(g4aSub(D,E),[0,3,3],1e-6)&&g4aNear(g4aSub(F,E),[3,0,0],1e-6));
  assert.ok(Math.abs(g4aLen(g4aSub(P,Q))-2*Math.SQRT2)<1e-6);
  assert.ok(Math.abs(g4aDot(g4aSub(P,Q),g4aSub(F,E)))<1e-9);// PQ is perpendicular to EF
  // a midpoint, a centroid and the outside division point
  const w=solveSolidFigure(g4aCube([{id:'M',at:{midpoint:['A','G']}},{id:'N',at:{centroid:['E','F','H']}},{id:'R',at:{divide:['E','F'],ratio:'2:1',external:true}},{id:'S',at:{divide:['E','F'],ratio:'1:2',external:true}},{id:'T',at:{divide:['E','F'],ratio:'10:1'}}]));
  const A=g4aVertex(w,'A'),G=g4aVertex(w,'G'),Hh=g4aVertex(w,'H'),E2=g4aVertex(w,'E'),F2=g4aVertex(w,'F');
  assert.ok(g4aNear(g4aAt(w,'M'),[0,1,2].map(k=>(A[k]+G[k])/2)));
  assert.ok(g4aNear(g4aAt(w,'N'),[0,1,2].map(k=>(E2[k]+F2[k]+Hh[k])/3)));
  assert.ok(g4aNear(g4aSub(g4aAt(w,'R'),E2),[6,0,0],1e-6));// AX:XB = 2:1 beyond B
  assert.ok(g4aNear(g4aSub(g4aAt(w,'S'),E2),[-3,0,0],1e-6));// AX:XB = 1:2 beyond A
  assert.ok(g4aNear(g4aSub(g4aAt(w,'T'),E2),[30/11,0,0],1e-6));
  // a general point may use an earlier helper point (the foot on a line through two helper points)
  const chain=solveSolidFigure(g4aCube([{id:'M',at:{midpoint:['A','B']}},{id:'N',at:{midpoint:['G','H']}},{id:'K',at:{footOnLine:{from:'E',line:['M','N']}}}]));
  const K=g4aAt(chain,'K'),Mm=g4aAt(chain,'M'),Nn=g4aAt(chain,'N'),E3=g4aVertex(chain,'E');
  assert.ok(Math.abs(g4aDot(g4aSub(E3,K),g4aSub(Nn,Mm)))<1e-9);
  // a vertex reference works like a name
  const ref=solveSolidFigure(figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:3,depth:3},height:3,names:'........',points:[{id:'M',at:{midpoint:['#b0','#t2']}}]}]}));
  assert.ok(g4aNear(g4aAt(ref,'M'),[0,1,2].map(k=>(ref.solids[0].vertices[0].p[k]+ref.solids[0].vertices[6].p[k])/2)));
});
test('G4a: the projection of a point on the plane of three points is the foot of the perpendicular (in the regular tetrahedron of edge 4, C goes to the midpoint M of CD on the plane ABM)',()=>{
  const m=solveSolidFigure(g4aTetra([{id:'N',at:{midpoint:['A','B']}},{id:'M',at:{midpoint:['C','D']}},{id:'X',at:{projection:{from:'C',plane:['A','B','M']}}}]));
  const C=g4aVertex(m,'C'),A=g4aVertex(m,'A'),B=g4aVertex(m,'B'),M=g4aAt(m,'M'),X=g4aAt(m,'X');
  assert.ok(g4aNear(X,M,1e-6),JSON.stringify([X,M]));// CD is perpendicular to the plane ABM, so the foot of C is M
  assert.ok(Math.abs(g4aLen(g4aSub(C,X))-2)<1e-6);
  // in general: X is on the plane (normal . (X-A) = 0) and CX is parallel to the normal
  const cube=solveSolidFigure(g4aCube([{id:'P',at:{divide:['D','F'],ratio:'1:2'}},{id:'R',at:{projection:{from:'P',plane:['A','F','H']}}}]));
  const a=g4aVertex(cube,'A'),f=g4aVertex(cube,'F'),h=g4aVertex(cube,'H'),p=g4aAt(cube,'P'),r=g4aAt(cube,'R'),n=g4aCross(g4aSub(f,a),g4aSub(h,a));
  assert.ok(Math.abs(g4aDot(n,g4aSub(r,a)))<1e-6);
  assert.ok(g4aLen(g4aCross(g4aSub(p,r),n))<1e-6);
  void B;
});
test('G4a: a bad general helper point is refused with its own code',()=>{
  const bad=(points,expected,make=g4aCube)=>assert.throws(()=>solveSolidFigure(make(points)),code(expected),expected);
  bad([{id:'P',at:{divide:['D','F'],ratio:'1/2'}}],'SOLID_AUX_POINT_RATIO_INVALID');
  bad([{id:'P',at:{divide:['D','F'],ratio:'0:1'}}],'SOLID_AUX_POINT_RATIO_INVALID');
  bad([{id:'P',at:{divide:['D','F'],ratio:'1:0'}}],'SOLID_AUX_POINT_RATIO_INVALID');
  bad([{id:'P',at:{divide:['D','F'],ratio:12}}],'SOLID_AUX_POINT_RATIO_INVALID');
  bad([{id:'P',at:{divide:['D','F']}}],'SOLID_AUX_POINT_RATIO_INVALID');
  bad([{id:'P',at:{divide:['D','F'],ratio:'2:2',external:true}}],'SOLID_AUX_POINT_RATIO_INVALID');// an outside point cannot cut in the ratio 1:1
  bad([{id:'P',at:{divide:['D','F'],ratio:'1:2',external:'yes'}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'P',at:{divide:['D','Z'],ratio:'1:2'}}],'SOLID_AUX_POINT_UNKNOWN');
  bad([{id:'P',at:{midpoint:['D','#v99']}}],'SOLID_VREF_UNKNOWN');
  bad([{id:'P',at:{midpoint:['D','K']}},{id:'K',at:{midpoint:['E','F']}}],'SOLID_AUX_POINT_CYCLE:K');// K is placed after P
  bad([{id:'P',at:{midpoint:['P','F']}}],'SOLID_AUX_POINT_CYCLE:P');
  bad([{id:'P',at:{midpoint:['D','D']}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'P',at:{midpoint:['D']}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'P',at:{centroid:['D','E']}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'P',at:{midpoint:['D','F'],ratio:'1:2'}}],'SOLID_POINT_AT_INVALID');// extra key
  bad([{id:'P',at:{midpoint:['D','F'],centroid:['D','E','F']}}],'SOLID_POINT_AT_INVALID');// two kinds
  bad([{id:'P',at:{footOnLine:{from:'E',line:['E','F']}}}],'SOLID_AUX_FOOT_DEGENERATE');// E is on the line EF
  bad([{id:'P',at:{footOnLine:{from:'D',line:['E','E']}}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'P',at:{footOnLine:{from:'D',line:['E','F'],extra:1}}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'P',at:{footOnLine:{from:'K',line:['E','F']}}}],'SOLID_AUX_POINT_UNKNOWN');
  bad([{id:'M',at:{midpoint:['A','B']}},{id:'P',at:{projection:{from:'C',plane:['A','B','M']}}}],'SOLID_PROJECTION_PLANE_DEGENERATE');// A, B and the midpoint of AB are on one line
  bad([{id:'P',at:{projection:{from:'E',plane:['E','F','G']}}}],'SOLID_AUX_FOOT_DEGENERATE');// E is already on its own plane
  bad([{id:'P',at:{projection:{from:'D',plane:['E','F']}}}],'SOLID_POINT_AT_INVALID');
  bad([{id:'P',at:{projection:{from:'D',plane:['E','F','Z']}}}],'SOLID_AUX_POINT_UNKNOWN');
  bad([{id:'A',at:{midpoint:['E','F']}}],'SOLID_NAME_DUPLICATE:A');
  // ten points are fine, eleven are not
  const ten=Array.from({length:10},(x,k)=>({id:'MNPQRSTUWX'[k],at:{midpoint:['A','B']}}));
  assert.equal(solveSolidFigure(g4aCube(ten)).solids[0].aux.length,10);
  bad([...ten,{id:'Y',at:{midpoint:['A','B']}}],'SOLID_AUX_POINT_LIMIT');
  // the new points belong to their own solid: a name of another solid is not read
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'PRISM',base:{kind:'RECT',width:3,depth:3},height:3,names:'ABCDEFGH',points:[{id:'M',at:{midpoint:['A','K']}}]},{kind:'PYRAMID',base:{kind:'RECT',width:3,depth:3},height:3,names:'IJKLV'}]})),code('SOLID_AUX_POINT_UNKNOWN'));
});
test('G4a: the cube figure of 22 매산고 q11 (P on DF with DP:PF=1:2, the foot Q on EF, the triangle PEF) is composed, audited, and each tamper is caught',async()=>{
  const plan=g4aPlan();
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  for(const name of ['P','Q'])assert.match(svg,new RegExp(`<circle id="aux-${name}" data-role="aux-point" data-solid="s1" data-point="${name}"`));
  const failing=async(p,tampered,prefix)=>{const r=await audit(p,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  const dot=name=>svg.match(new RegExp(`<circle id="aux-${name}"[^>]*/>`))[0];
  await failing(plan,svg.replace(dot('P'),dot('P').replace(/ cx="([\d.]+)"/,(all,v)=>` cx="${Number(v)+9}"`)),'SOLID_AUX_POINT_OFF:P');
  await failing(plan,svg.replace(dot('Q'),dot('Q').replace(/ cx="([\d.]+)"/,(all,v)=>` cx="${Number(v)+9}"`)),'SOLID_AUX_POINT_OFF:Q');
  // a plan that puts P at the middle of DF (1:1), or Q on another line, is not this figure
  const half={...plan,solids:[{...plan.solids[0],points:[{id:'P',at:{divide:['D','F'],ratio:'1:1'}},plan.solids[0].points[1]]}]};
  await failing(half,svg,'SOLID_AUX_POINT_OFF:P');
  const other={...plan,solids:[{...plan.solids[0],points:[plan.solids[0].points[0],{id:'Q',at:{footOnLine:{from:'P',line:['E','H']}}}]}]};
  await failing(other,svg,'SOLID_AUX_POINT_OFF:Q');
  // the plan's own errors are read back by the observer
  const loop={...plan,solids:[{...plan.solids[0],points:[{id:'P',at:{divide:['D','F'],ratio:'1/2'}},plan.solids[0].points[1]]}]};
  await failing(loop,svg,'SOLID_AUX_POINT_RATIO_INVALID');
  // the segment PQ no longer ends at Q
  const seg=svg.match(/<line id="segment-PQ"[^>]*\/>/)[0];
  await failing(plan,svg.replace(seg,seg.replace(/ y2="([\d.]+)"/,(all,v)=>` y2="${Number(v)-14}"`)),'SOLID_SEGMENT_ENDPOINT_OFF');
});
test('G4a: the tetrahedron figure of 22 매산고 q13 (midpoints N, M, the dihedral angle at N, the triangle ABM that C projects to) and a projection point are composed and audited',async()=>{
  const plan=figure({solids:[{kind:'REGULAR_POLYHEDRON',faces:4,side:4,names:'ABCD',points:[{id:'N',at:{midpoint:['A','B']}},{id:'M',at:{midpoint:['C','D']}}]}],
    segments:[{from:'N',to:'C',style:'AUTO',role:'ACCENT'},{from:'N',to:'M',style:'DASHED',role:'ACCENT'},{from:'A',to:'M',style:'AUTO',role:'REF'},{from:'B',to:'M',style:'AUTO',role:'REF'},{from:'C',to:'M',style:'SOLID',role:'ACCENT'}],
    highlights:[{polygon:['A','B','M']}],marks:{rightAngles:[{at:'M',refs:['C','N']}],angles:[{refs:['C','N','M'],arcs:1,label:'\\varphi'}]},dims:[{from:'N',to:'C'},{from:'N',to:'M'}]});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  // a projection point (the foot of P on the plane EFG) is drawn where the observer computes it; a plan with another plane is caught
  const proj=g4aCube([{id:'P',at:{divide:['D','F'],ratio:'1:2'}},{id:'R',at:{projection:{from:'P',plane:['E','F','G']}}}],{segments:[{from:'P',to:'R',style:'DASHED',role:'ACCENT'}],marks:{rightAngles:[{at:'R',refs:['P','F']}]}});
  const projSegments={...proj,segments:[...proj.segments,{from:'R',to:'F',style:'SOLID',role:'ACCENT'}]};
  const made=await panel(projSegments);
  assert.equal(made.status,'COMPOSED',JSON.stringify(made.detail));
  assert.equal(made.staticAudit.status,'PASS',JSON.stringify(made.staticAudit.errors));
  const moved={...projSegments,solids:[{...projSegments.solids[0],points:[projSegments.solids[0].points[0],{id:'R',at:{projection:{from:'P',plane:['E','B','H']}}}]}]};
  const r=await audit(moved,made.svg);
  assert.equal(r.status,'FAIL');
  assert.ok(r.errors.some(e=>e.startsWith('SOLID_AUX_POINT_OFF:R')),JSON.stringify(r.errors));
});

// --- G4b-1: free points and segments of a space (no solid needed) -----------------------------------------------------------------------------------------------------
const g4bSpace=(space,over={})=>figure({space,...over});
const g4bPoint=(m,id)=>m.space.points.find(q=>q.id===id).p;
const g4bFailing=async(plan,svg,prefix)=>{const r=await audit(plan,svg);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
test('G4b-1: free points take numbers, exact texts (fractions, sqrt) and the general forms; a plan may have a space and no solid',()=>{
  const m=solveSolidFigure(g4bSpace({points:[
    {id:'P',at:[0,0,3]},{id:'O',at:[0,0,0]},{id:'H',at:['2','1/2',0]},{id:'A',at:['1/2',0,'sqrt(3)/2']},{id:'B',at:['-sqrt(2)/2','sqrt(2)/2',0]},
    {id:'M',at:{midpoint:['P','H']}},{id:'N',at:{divide:['O','H'],ratio:'1:3'}},{id:'G',at:{centroid:['P','O','H']}},{id:'F',at:{footOnLine:{from:'P',line:['O','H']}}},
    {id:'R',at:{projection:{from:'P',plane:['O','H','B']}}}]}));
  assert.equal(m.solids.length,0);
  const near=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<1e-5;
  assert.ok(near(g4bPoint(m,'A'),[0.5,0,Math.sqrt(3)/2]));assert.ok(near(g4bPoint(m,'B'),[-Math.SQRT1_2,Math.SQRT1_2,0]));
  assert.ok(near(g4bPoint(m,'M'),[1,0.25,1.5]));assert.ok(near(g4bPoint(m,'N'),[0.5,0.125,0]));assert.ok(near(g4bPoint(m,'G'),[2/3,1/6,1]));
  // the foot F of P on the line OH: PF is perpendicular to OH; the projection R of P on the plane OHB (the floor z=0) is the origin
  const F=g4bPoint(m,'F'),P=g4bPoint(m,'P'),d=[2,0.5,0];
  assert.ok(Math.abs((P[0]-F[0])*d[0]+(P[1]-F[1])*d[1]+(P[2]-F[2])*d[2])<1e-5);
  assert.ok(near(g4bPoint(m,'R'),[0,0,0]));
  // a space with solids: it may name the solid's vertices (a midpoint of two corners)
  const both=solveSolidFigure(figure({solids:[cuboid()],space:{points:[{id:'X',at:{midpoint:['F','A']}}]}}));
  assert.equal(both.solids.length,1);assert.equal(both.space.points.length,1);
});
test('G4b-1: a bad space is refused with its own code; a plan with no solid and no space keeps the old codes',()=>{
  const bad=(space,expected,over={})=>assert.throws(()=>solveSolidFigure(g4bSpace(space,over)),code(expected),expected);
  bad({points:[{id:'P',at:[0,0]}]},'SPACE_POINT_INVALID');
  bad({points:[{id:'P',at:['1/0',0,0]}]},'SPACE_POINT_INVALID');
  bad({points:[{id:'P',at:['sqrt(-1)',0,0]}]},'SPACE_POINT_INVALID');
  bad({points:[{id:'P',at:['2**2',0,0]}]},'SPACE_POINT_INVALID');
  bad({points:[{id:'P',at:[0,0,2000]}]},'SPACE_POINT_INVALID');
  bad({points:[{id:'P',at:{midpoint:['Q','P']}}]},'SPACE_POINT_INVALID');// Q does not exist
  bad({points:[{id:'P',at:{midpoint:['Q','O']}},{id:'Q',at:[0,0,1]},{id:'O',at:[0,0,0]}]},'SPACE_POINT_INVALID:forward');// Q is placed later
  bad({points:[{id:'p',at:[0,0,0]}]},'SPACE_POINT_INVALID');
  bad({points:[{id:'P',at:[0,0,0],hideName:'yes'}]},'SPACE_POINT_INVALID');
  bad({points:[{id:'P',at:[0,0,0]},{id:'P',at:[1,0,0]}]},'SPACE_POINT_DUPLICATE');
  bad({points:Array.from({length:17},(x,k)=>({id:'ABCDEFGHIJKLMNOPQ'[k],at:[k,0,0]}))},'SPACE_POINT_LIMIT');
  bad({points:[]},'SPACE_POINT_INVALID');
  bad({points:[{id:'P',at:[0,0,0]},{id:'Q',at:[1,0,0]}],segments:[{from:'P',to:'Z'}]},'SPACE_SEGMENT_INVALID');
  bad({points:[{id:'P',at:[0,0,0]},{id:'Q',at:[1,0,0]}],segments:[{from:'P',to:'P'}]},'SPACE_SEGMENT_INVALID');
  bad({points:[{id:'P',at:[0,0,0]},{id:'Q',at:[1,0,0]}],segments:[{from:'P',to:'Q'},{from:'Q',to:'P'}]},'SPACE_SEGMENT_INVALID');
  bad({points:[{id:'P',at:[0,0,0]},{id:'Q',at:[1,0,0]}],segments:[{from:'P',to:'Q',style:'WAVY'}]},'SPACE_SEGMENT_INVALID');
  bad({points:[{id:'P',at:[0,0,0]},{id:'Q',at:[1,0,0]}],segments:Array.from({length:17},()=>({from:'P',to:'Q'}))},'SPACE_SEGMENT_INVALID');
  bad({points:[{id:'P',at:[0,0,0]}],cubes:[]},'SPACE_POINT_INVALID');// an unknown key
  assert.throws(()=>solveSolidFigure(figure({})),code('SOLID_PLAN_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[]})),code('SOLID_COUNT_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({net:{kind:'CYLINDER',radius:2,height:3},space:{points:[{id:'P',at:[0,0,0]}]}})),code('SOLID_PLAN_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],space:{points:[{id:'F',at:[0,0,0]}]}})),code('SPACE_POINT_DUPLICATE'));// F is a vertex of the cuboid
});
test('G4b-1: a figure of free points, segments and a right angle is composed and audited; every tamper is caught',async()=>{
  const plan=g4bSpace({points:[{id:'P',at:[0,0,3]},{id:'O',at:[0,0,0]},{id:'H',at:['2',0,0]},{id:'M',at:{midpoint:['P','H']}},{id:'K',at:[1,0,0],hideName:true}],
    segments:[{from:'P',to:'O',style:'DASHED'},{from:'P',to:'H'},{from:'O',to:'H',role:'ACCENT'}]},{marks:{rightAngles:[{at:'O',refs:['P','H']}]}});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.equal(svg.includes('data-solid="undefined"'),false);
  for(const name of ['P','O','H','M','K'])assert.match(svg,new RegExp(`<circle id="space-${name}" data-role="space-point" data-space="1" data-point="${name}"`));
  assert.equal([...svg.matchAll(/data-label-role="vertex-name"/g)].length,4);// K hides its name
  const dot=name=>svg.match(new RegExp(`<circle id="space-${name}"[^>]*/>`))[0];
  const seg=id=>svg.match(new RegExp(`<line id="${id}"[^>]*/>`))[0];
  await g4bFailing(plan,svg.replace(dot('H'),dot('H').replace(/ cx="([\d.]+)"/,(all,v)=>` cx="${Number(v)+9}"`)),'SPACE_POINT_OFF:H');
  await g4bFailing(plan,svg.replace(dot('M'),dot('M').replace(/ cy="([\d.]+)"/,(all,v)=>` cy="${Number(v)-9}"`)),'SPACE_POINT_OFF:M');
  await g4bFailing(plan,svg.replace(dot('K'),''),'SPACE_POINT_SET_MISMATCH');
  await g4bFailing(plan,svg.replace(seg('space-segment-PH-1'),seg('space-segment-PH-1').replace(/ y2="([\d.]+)"/,(all,v)=>` y2="${Number(v)+12}"`)),'SPACE_SEGMENT_ENDPOINT_OFF:PH');
  await g4bFailing(plan,svg.replace(seg('space-segment-PO-1'),seg('space-segment-PO-1').replace(' stroke-dasharray="5 4"','')),'SOLID_EDGE_VISIBILITY_MISMATCH');
  await g4bFailing(plan,svg.replace(seg('space-segment-OH-1'),seg('space-segment-OH-1').replace('#c0392b','#111')),'SPACE_SEGMENT_STYLE_MISMATCH:OH');
  await g4bFailing(plan,svg.replace(seg('space-segment-PH-1'),''),'SPACE_SEGMENT_SET_MISMATCH');
  // a plan that puts H elsewhere, or draws a segment that is not in the svg, is not this figure
  await g4bFailing({...plan,space:{...plan.space,points:plan.space.points.map(q=>q.id==='H'?{id:'H',at:['2','1/2',0]}:q)}},svg,'SPACE_POINT_OFF:H');
  await g4bFailing({...plan,space:{...plan.space,segments:[...plan.space.segments,{from:'M',to:'K'}]}},svg,'SPACE_SEGMENT_SET_MISMATCH');
  // the observer reads the plan's own errors
  await g4bFailing({...plan,space:{...plan.space,points:[...plan.space.points,{id:'P',at:[1,1,1]}]}},svg,'SPACE_POINT_DUPLICATE');
  // a drawn space the plan does not have
  const {space:dropped,...withoutSpace}=plan;void dropped;
  const noSpace=await audit({...withoutSpace,solids:[cuboid()]},svg);
  assert.equal(noSpace.status,'FAIL');
});
test('G4b-1: an AUTO segment is dashed where a solid\'s face hides it and solid where it is seen; the observer finds the same boundary',async()=>{
  // a point X at the centre of a cuboid (the middle of the diagonal F-A) is inside it: every segment from X to a corner is hidden; a segment from a point beyond a corner is seen outside the solid
  const plan=figure({solids:[cuboid()],space:{points:[{id:'X',at:{midpoint:['F','A']}},{id:'Q',at:{divide:['F','A'],ratio:'3:1',external:true}},{id:'W',at:{divide:['A','F'],ratio:'3:1',external:true}}],
    segments:[{from:'X',to:'C'},{from:'Q',to:'X',style:'AUTO'},{from:'W',to:'X',style:'AUTO'},{from:'X',to:'H',style:'AUTO',role:'ACCENT'}]}});
  const m=solveSolidFigure(plan);
  const runs=m.space.segments.map(s=>s.runs);
  assert.ok(runs.some(r=>r.length>=2&&r.some(x=>x.hidden)&&r.some(x=>!x.hidden)),'a segment through a face has a seen and a hidden part: '+JSON.stringify(runs));
  assert.ok(runs[3].every(r=>r.hidden),'a segment from the centre to a corner is hidden all the way');
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  // the first piece of QX is seen, the dash flips: tampering the hidden piece to solid is caught
  const pieces=[...svg.matchAll(/<line id="space-segment-(?:QX|WX)-\d+"[^>]*\/>/g)].map(x=>x[0]);
  const dashed=pieces.find(p=>p.includes('stroke-dasharray'));
  assert.ok(dashed);
  await g4bFailing(plan,svg.replace(dashed,dashed.replace(' stroke-dasharray="5 4"','').replace('data-vis="hidden"','data-vis="solid"')),'SOLID_EDGE_VISIBILITY_MISMATCH');
  // the boundary moved along the segment
  const seen=pieces.find(p=>!p.includes('stroke-dasharray'));
  await g4bFailing(plan,svg.replace(seen,seen.replace(/ x2="([\d.]+)"/,(all,v)=>` x2="${Number(v)+10}"`)),'SPACE_SEGMENT_ENDPOINT_OFF');
});

// --- G4b-2: planes (translucent parallelograms) and the depth test against them -----------------------------------------------------------------------------------------
const g4bFloor={id:'alpha',name:'\\alpha',through:['O','H','Q'],extent:{center:[0,0,0],u:[3,0,0],v:[0,2,0]}};
const g4bFloorPoints=[{id:'O',at:[0,0,0]},{id:'H',at:[1,0,0]},{id:'Q',at:[0,1,0]}];
test('G4b-2: a plane is a parallelogram of its extent; through three points or by a normal; a point on it and the projection onto it are checked in 3D',()=>{
  const m=solveSolidFigure(g4bSpace({points:[...g4bFloorPoints,{id:'P',at:[0.5,0.25,3],hideName:true},{id:'F',at:{projection:{from:'P',plane:'alpha'}},on:'alpha'},{id:'G',at:[1,1,0],on:'alpha'}],planes:[g4bFloor]}));
  const pl=m.space.planes[0];
  assert.deepEqual(pl.verts,[[-3,-2,0],[3,-2,0],[3,2,0],[-3,2,0]]);
  assert.ok(Math.abs(Math.abs(pl.n[2])-1)<1e-9);
  assert.ok(m.space.points.find(q=>q.id==='F').p.every((x,k)=>Math.abs(x-[0.5,0.25,0][k])<1e-6));// the foot of P on the floor
  // by a normal and a point: the wall x = 1; the default extent covers the points on it with a margin, as a rectangle whose sides run along the screen's horizontal and the plane's other direction
  const wall=solveSolidFigure(g4bSpace({points:[{id:'A',at:[1,0,0]},{id:'B',at:[1,2,0]},{id:'C',at:[1,0,3]}],planes:[{id:'beta',name:'\\beta',normal:[1,0,0],point:'A'}]}));
  const w=wall.space.planes[0];
  for(const v of w.verts)assert.ok(Math.abs(v[0]-1)<1e-6,'every corner is on the wall');
  const inside=(pt,verts)=>{const ys=verts.map(v=>project(v));let c=false;for(let i=0,j=3;i<4;j=i++){if((ys[i][1]>pt[1])!==(ys[j][1]>pt[1])&&pt[0]<(ys[j][0]-ys[i][0])*(pt[1]-ys[i][1])/(ys[j][1]-ys[i][1])+ys[i][0])c=!c;}return c;};
  for(const q of wall.space.points)assert.ok(inside(project(q.p),w.verts),'the plane covers its point '+q.id);
  // a plane with no name and a different tint
  const plain=solveSolidFigure(g4bSpace({points:g4bFloorPoints,planes:[{id:'f',through:['O','H','Q'],fill:'WARM'}]}));
  assert.equal(plain.space.planes[0].name,undefined);assert.equal(plain.space.planes[0].fill,'WARM');
  // three planes at most; a name and a point each
  const three=solveSolidFigure(g4bSpace({points:[...g4bFloorPoints,{id:'R',at:[0,0,1]}],planes:[{id:'a',name:'\\alpha',through:['O','H','Q']},{id:'b',name:'\\beta',through:['O','H','R']},{id:'c',name:'\\pi',normal:[1,0,0],point:'O'}]}));
  assert.equal(three.space.planes.length,3);
});
test('G4b-2: a bad plane is refused with its own code',()=>{
  const bad=(planes,expected,points=g4bFloorPoints,extra={})=>assert.throws(()=>solveSolidFigure(g4bSpace({points,planes,...extra})),code(expected),expected);
  bad([{id:'a',through:['O','H','Z']}],'SPACE_PLANE_INVALID');
  bad([{id:'a',through:['O','H']}],'SPACE_PLANE_INVALID');
  bad([{id:'a',through:['O','H','Q'],normal:[0,0,1],point:'O'}],'SPACE_PLANE_INVALID');
  bad([{id:'a'}],'SPACE_PLANE_INVALID');
  bad([{id:'a',through:['O','H','Q']},{id:'a',through:['O','H','Q']}],'SPACE_PLANE_INVALID');
  bad([{id:'A',through:['O','H','Q']}],'SPACE_PLANE_INVALID');
  bad([{id:'a',through:['O','H','Q'],fill:'RED'}],'SPACE_PLANE_INVALID');
  bad([{id:'a',through:['O','H','Q'],nameAt:'CENTER'}],'SPACE_PLANE_INVALID');// nameAt needs a name
  bad([{id:'a',name:'\\alpha',through:['O','H','Q'],nameAt:4}],'SPACE_PLANE_INVALID');
  bad([{id:'a',through:['O','H','Q'],colour:'red'}],'SPACE_PLANE_INVALID');
  bad([{id:'a',through:['O','H','O']}],'SPACE_PLANE_INVALID');
  bad([{id:'a',through:['O','H','D']}],'SPACE_PLANE_DEGENERATE',[...g4bFloorPoints,{id:'D',at:[2,0,0]}]);// O, H and D are on one line
  bad([{id:'a',normal:[0,0,0],point:'O'}],'SPACE_PLANE_DEGENERATE');
  bad([{id:'a',name:'alpha',through:['O','H','Q']}],'SPACE_PLANE_NAME_INVALID');
  bad([{id:'a',name:'\\alpha\\beta',through:['O','H','Q']}],'SPACE_PLANE_NAME_INVALID');
  bad([{id:'a',name:'\\textbf{x}',through:['O','H','Q']}],'SPACE_PLANE_NAME_INVALID');
  bad(['a','b','c','d'].map(id=>({id,through:['O','H','Q']})),'SPACE_PLANE_LIMIT');
  const ext=e=>[{id:'a',through:['O','H','Q'],extent:e}];
  bad(ext({center:'O',u:[1,0,0],v:[0,0,1]}),'SPACE_PLANE_EXTENT_INVALID');// v leaves the plane
  bad(ext({center:[0,0,1],u:[1,0,0],v:[0,1,0]}),'SPACE_PLANE_EXTENT_INVALID');// the centre is off the plane
  bad(ext({center:'O',u:[1,0,0],v:[2,0,0]}),'SPACE_PLANE_EXTENT_INVALID');// u and v are parallel
  bad(ext({center:'O',u:[0,0,0],v:[0,1,0]}),'SPACE_PLANE_EXTENT_INVALID');
  bad(ext({center:'Z',u:[1,0,0],v:[0,1,0]}),'SPACE_PLANE_EXTENT_INVALID');
  bad(ext({center:'O',u:[1,0],v:[0,1,0]}),'SPACE_PLANE_EXTENT_INVALID');
  bad(ext({center:'O',u:[1,0,0],v:[0,1,0],w:1}),'SPACE_PLANE_EXTENT_INVALID');
  // a point that says it is on a plane is on it
  bad([g4bFloor],'SPACE_POINT_NOT_ON_PLANE:G',[...g4bFloorPoints,{id:'G',at:[1,1,0.5],on:'alpha'}]);
  bad([g4bFloor],'SPACE_PLANE_INVALID',[...g4bFloorPoints,{id:'G',at:[1,1,0],on:'nowhere'}]);
  bad([g4bFloor],'SPACE_PLANE_INVALID',[...g4bFloorPoints,{id:'G',at:{projection:{from:'O',plane:'nowhere'}}}]);
});
test('G4b-2: a figure with a plane, a point above it, a perpendicular and a segment behind it is composed and audited; the depth boundary is where the segment crosses the plane; every tamper is caught',async()=>{
  const plan=g4bSpace({points:[{id:'O',at:[0,0,0]},{id:'P',at:[0,0,2.5]},{id:'H',at:[-1.5,-1.5,0]},{id:'Q',at:[1,-1,0],on:'alpha'},{id:'B',at:[0.5,0.5,-1.5]}],
    planes:[{id:'alpha',name:'\\alpha',through:['O','H','Q'],extent:{center:[-0.3,-0.2,0],u:[3.2,0,0],v:[0,2.6,0]}}],
    segments:[{from:'P',to:'O'},{from:'O',to:'H'},{from:'P',to:'H'},{from:'P',to:'B',style:'AUTO'},{from:'O',to:'B',style:'AUTO',role:'ACCENT'}]},{marks:{rightAngles:[{at:'O',refs:['P','H']}]}});
  const m=solveSolidFigure(plan);
  // the segment PB runs from above the plane (z = 2.5) to below it (z = -1.5) and crosses z = 0 at t = 2.5/4; below the plane it is behind the plane (seen through it)
  const pb=m.space.segments.find(s=>s.from==='P'&&s.to==='B');
  assert.deepEqual(pb.runs.map(r=>r.hidden),[false,true,false]);// seen above the plane, behind it while the line of sight meets the parallelogram, seen again once it leaves it
  assert.ok(Math.abs(pb.runs[0].t1-0.625)<1e-4,'the crossing is at t=0.625: '+JSON.stringify(pb.runs));
  const ob=m.space.segments.find(s=>s.from==='O'&&s.to==='B');
  assert.equal(ob.runs[0].hidden,true,'a segment from a point on the plane to a point behind it is hidden where it leaves the plane');
  const po=m.space.segments.find(s=>s.from==='P'&&s.to==='O');
  void po;
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/<polygon id="space-plane-alpha" data-role="space-plane" data-plane="alpha" data-space="1" data-fill="LIGHT" fill="#7fa6e8" fill-opacity="0.32"/);
  assert.match(svg,/data-label-role="plane-name"[^>]*data-owner="plane-alpha"[^>]*data-space-of="alpha"/);
  const poly=svg.match(/<polygon id="space-plane-alpha"[^>]*\/>/)[0];
  const pts=poly.match(/points="([^"]+)"/)[1].split(' ').map(s=>s.split(',').map(Number));
  const moveCorner=(k,dx,dy)=>poly.replace(/points="[^"]+"/,'points="'+pts.map((p,i)=>i===k?[p[0]+dx,p[1]+dy]:p).map(p=>p.join(',')).join(' ')+'"');
  await g4bFailing(plan,svg.replace(poly,moveCorner(2,0,14)),'SPACE_PLANE_CORNER_OFF:alpha');
  await g4bFailing(plan,svg.replace(poly,moveCorner(0,-8,0)),'SPACE_PLANE_CORNER_OFF:alpha');
  await g4bFailing(plan,svg.replace(poly,poly.replace('data-fill="LIGHT"','data-fill="WARM"')),'SPACE_PLANE_FILL_MISMATCH:alpha');
  await g4bFailing(plan,svg.replace(poly,''),'SPACE_PLANE_SET_MISMATCH');
  // the name of the plane is moved out of its parallelogram
  const label=svg.match(/<g id="plane-name-alpha"[^>]*transform="translate\(([\d.]+) ([\d.]+)\)"/);
  const out=svg.replace(label[0],label[0].replace(/translate\([\d.]+ [\d.]+\)/,'translate(2 2)'));
  await g4bFailing(plan,out,'SPACE_PLANE_NAME_OUTSIDE:alpha');
  // a plan whose plane is another one (a different extent) or whose name differs is not this figure
  await g4bFailing({...plan,space:{...plan.space,planes:[{...plan.space.planes[0],extent:{center:[-0.3,-0.2,0],u:[3.2,0,0],v:[0,2.0,0]}}]}},svg,'SPACE_PLANE_CORNER_OFF:alpha');
  await g4bFailing({...plan,space:{...plan.space,planes:[{...plan.space.planes[0],name:'\\beta'}]}},svg,'SPACE_PLANE_NAME_MISMATCH:alpha');
  // the depth boundary is moved along PB: the first piece's end and the next piece's start slide up the segment
  const pieces=[...svg.matchAll(/<line id="space-segment-BP-?\d*"[^>]*\/>|<line id="space-segment-PB-\d+"[^>]*\/>/g)].map(x=>x[0]);
  assert.equal(pieces.length,3);
  const first=pieces[0],second=pieces[1];
  const slide=(el,which,d)=>el.replace(new RegExp(` ${which}="([\\d.]+)"`),(all,v)=>` ${which}="${Number(v)+d}"`);
  await g4bFailing(plan,svg.replace(first,slide(slide(first,'x2',6),'y2',9)).replace(second,slide(slide(second,'x1',6),'y1',9)),'SPACE_SEGMENT_ENDPOINT_OFF:PB');
  const retimed=el=>el.replace(/data-t1="[\d.]+"/,'data-t1="0.8"');
  await g4bFailing(plan,svg.replace(first,retimed(first)),'SPACE_SEGMENT_RUN_BOUNDARY:PB');
  // a segment drawn solid where the plane hides it
  const hiddenPiece=pieces.find(p=>p.includes('stroke-dasharray'));
  await g4bFailing(plan,svg.replace(hiddenPiece,hiddenPiece.replace(' stroke-dasharray="5 4"','').replace('data-vis="hidden"','data-vis="solid"')),'SOLID_EDGE_VISIBILITY_MISMATCH');
  // a point that is not on the plane the plan says it is on is the observer's to catch from the plan alone
  await g4bFailing({...plan,space:{...plan.space,points:plan.space.points.map(q=>q.id==='B'?{...q,on:'alpha'}:q)}},svg,'SPACE_POINT_NOT_ON_PLANE:B');
  // a drawn plane the plan does not have
  const {planes:droppedPlanes,...noPlanes}=plan.space;void droppedPlanes;
  await g4bFailing({...plan,space:{...noPlanes,points:noPlanes.points.map(({on,...q})=>{void on;return q;})}},svg,'SPACE_PLANE_SET_MISMATCH');
});

// --- G4b-3: lines (through two points, or the intersection of two planes) and the perpendicular marks on them ---------------------------------------------------------------------
// two perpendicular planes alpha (the xz-plane, standing) and beta (the xy-plane, lying) meeting in the x-axis l; P on l, A in alpha, B in beta, A' the foot of A on beta
const g4bBook=(over={},extra={})=>g4bSpace({
  points:[{id:'P',at:[0,0,0]},{id:'A',at:['1/2',0,'sqrt(3)/2'],on:'alpha'},{id:'B',at:['sqrt(2)/2','-sqrt(2)/2',0],on:'beta'},{id:'C',at:[1,0,0],hideName:true,hideDot:true},{id:"A′",at:{projection:{from:'A',plane:'beta'}},on:'beta'}],
  planes:[{id:'alpha',name:'\\alpha',through:['P','A','C'],extent:{center:[0.25,0,1.1],u:[1.75,0,0],v:[0,0,1.1]}},{id:'beta',name:'\\beta',through:['P','B','C'],fill:'WARM',extent:{center:[0.25,-0.9,0],u:[1.75,0,0],v:[0,0.9,0]}}],
  lines:[{id:'l',name:'l',intersection:['alpha','beta']}],
  segments:[{from:'P',to:'A',role:'ACCENT'},{from:'P',to:'B',role:'ACCENT'},{from:'A',to:"A′",style:'DASHED'},{from:'P',to:"A′",style:'DASHED'},{from:"A′",to:'B',style:'DASHED'}],
  ...over},{marks:{angles:[{refs:["A′",'P','A'],arcs:1,label:'60^\\circ'},{refs:["A′",'P','B'],arcs:2,label:'45^\\circ'}],rightAngles:[{at:"A′",refs:['A','P']}]},...extra});
test('G4b-3: the intersection of two planes is worked out in 3D; a line through two points runs beyond them; points on a line are its points',()=>{
  const m=solveSolidFigure(g4bBook());
  const l=m.space.lines[0];
  // l is the x-axis: both ends on it, running the length of the parallelograms (x from -1.5 to 2) and a little beyond
  assert.ok(Math.abs(l.a[1])<1e-6&&Math.abs(l.a[2])<1e-6&&Math.abs(l.b[1])<1e-6&&Math.abs(l.b[2])<1e-6);
  assert.ok(Math.min(l.a[0],l.b[0])<-1.5&&Math.max(l.a[0],l.b[0])>2&&Math.min(l.a[0],l.b[0])>-1.8&&Math.max(l.a[0],l.b[0])<2.3,JSON.stringify(l));
  assert.deepEqual([...l.points].sort(),['A′','C','P']);// A' = (1/2,0,0) is on the x-axis too
  const aPrime=m.space.points.find(q=>q.id==='A′').p;
  assert.ok(aPrime.every((x,k)=>Math.abs(x-[0.5,0,0][k])<1e-6));
  // a line through two points: it runs 35 percent of its length beyond them, and a point of the space on it is one of its points
  const through=solveSolidFigure(g4bSpace({points:[{id:'A',at:[0,0,0]},{id:'B',at:[3,0,0]},{id:'M',at:{midpoint:['A','B']}},{id:'N',at:[1,1,0]}],lines:[{id:'g',name:'g',through:['A','B']}]})).space.lines[0];
  assert.deepEqual([...through.points].sort(),['A','B','M']);
  assert.ok(Math.abs(through.a[0]+1.05)<1e-6&&Math.abs(through.b[0]-4.05)<1e-6,JSON.stringify(through));
  // the foot of a perpendicular on a line of the space by its id
  const foot=solveSolidFigure(g4bSpace({points:[{id:'A',at:[0,0,0]},{id:'B',at:[3,0,0]},{id:'P',at:[1,2,0]},{id:'F',at:{footOnLine:{from:'P',line:'g'}}}],lines:[{id:'g',through:['A','B']}]}));
  assert.ok(foot.space.points.find(q=>q.id==='F').p.every((x,k)=>Math.abs(x-[1,0,0][k])<1e-6));
  // two planes that meet in a line the parallelograms do not share: the line is still the exact intersection
  const skew=solveSolidFigure(g4bSpace({points:[{id:'O',at:[0,0,0]},{id:'X',at:[1,0,0]},{id:'Y',at:[0,1,0]},{id:'Z',at:[0,0,1]}],planes:[{id:'a',through:['O','X','Y']},{id:'b',through:['O','Y','Z']}],lines:[{id:'m',intersection:['a','b']}]})).space.lines[0];
  assert.ok(Math.abs(skew.a[0])<1e-6&&Math.abs(skew.a[2])<1e-6&&Math.abs(skew.b[0])<1e-6&&Math.abs(skew.b[2])<1e-6,'the y-axis: '+JSON.stringify(skew));
});
test('G4b-3: a bad line is refused with its own code',()=>{
  const pts=[{id:'A',at:[0,0,0]},{id:'B',at:[1,0,0]},{id:'C',at:[0,1,0]},{id:'D',at:[0,0,1]},{id:'E',at:[0,0,2]}];
  const planes=[{id:'a',through:['A','B','C']},{id:'b',through:['A','B','D']},{id:'c',normal:[0,0,1],point:'E'}];
  const bad=(lines,expected,extra={})=>assert.throws(()=>solveSolidFigure(g4bSpace({points:pts,planes,lines,...extra})),code(expected),expected);
  bad([{id:'l',through:['A','B'],intersection:['a','b']}],'SPACE_LINE_INVALID');
  bad([{id:'l'}],'SPACE_LINE_INVALID');
  bad([{id:'l',through:['A','A']}],'SPACE_LINE_INVALID');
  bad([{id:'l',through:['A','Z']}],'SPACE_LINE_INVALID');
  bad([{id:'l',through:['A','B']},{id:'l',through:['A','C']}],'SPACE_LINE_INVALID');
  bad([{id:'a',through:['A','B']}],'SPACE_LINE_INVALID');// the id of a plane
  bad([{id:'l',intersection:['a','x']}],'SPACE_LINE_INVALID');
  bad([{id:'l',intersection:['a','a']}],'SPACE_LINE_INVALID');
  bad([{id:'l',through:['A','B'],style:'WAVY'}],'SPACE_LINE_INVALID');
  bad([{id:'l',through:['A','B'],colour:'red'}],'SPACE_LINE_INVALID');
  bad(['l','m','n','o','p'].map(id=>({id,through:['A','B']})),'SPACE_LINE_INVALID');
  bad([{id:'l',intersection:['a','c']},{id:'m',intersection:['b','c']}].slice(0,1).concat([{id:'m',intersection:['a','c']}]),'SPACE_PLANES_PARALLEL');// a is z = 0 and c is z = 2
  for(const name of ['ll','L','1','\\alpha',''])bad([{id:'l',name,through:['A','B']}],'SPACE_LINE_NAME_INVALID');
  assert.throws(()=>solveSolidFigure(g4bSpace({points:pts,planes,lines:'l'})),code('SPACE_LINE_INVALID'));
  // a line with no point on it and two planes with no common parallelogram has nothing to draw
  assert.throws(()=>solveSolidFigure(g4bSpace({points:[{id:'A',at:[0,0,0]},{id:'B',at:[1,0,0]},{id:'C',at:[0,1,0]},{id:'D',at:[9,9,5]},{id:'E',at:[9,10,5]},{id:'F',at:[10,9,5]}],
    planes:[{id:'a',through:['A','B','C'],extent:{center:[0,0,0],u:[1,0,0],v:[0,1,0]}},{id:'b',normal:[1,0,0],point:'D',extent:{center:'D',u:[0,1,0],v:[0,0,1]}}],lines:[{id:'m',intersection:['a','b']}]})),code('SPACE_LINE_INVALID'));
});
test('G4b-3: two perpendicular planes with their line of intersection, a foot and two angles are composed and audited; every tamper is caught',async()=>{
  const plan=g4bBook();
  const m=solveSolidFigure(plan);
  assert.equal(m.marks.angles.length,2);assert.equal(m.marks.rightAngles.length,1);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/<line id="space-line-l-1" data-role="space-line" data-vis="solid" data-t0="0" data-t1="1" data-style="SOLID" data-line="l" data-space="1" stroke="#111"/);
  assert.match(svg,/data-label-role="line-name"[^>]*data-owner="line-l"[^>]*data-space-of="l"/);
  const lineEl=svg.match(/<line id="space-line-l-1"[^>]*\/>/)[0];
  const shift=(el,attr,d)=>el.replace(new RegExp(` ${attr}="([\\d.]+)"`),(all,v)=>` ${attr}="${Number(v)+d}"`);
  await g4bFailing(plan,svg.replace(lineEl,shift(lineEl,'y2',9)),'SPACE_LINE_ENDPOINT_OFF:l');// the line no longer runs along the intersection
  await g4bFailing(plan,svg.replace(lineEl,shift(lineEl,'x1',-14)),'SPACE_LINE_ENDPOINT_OFF:l');
  await g4bFailing(plan,svg.replace(lineEl,''),'SPACE_LINE_SET_MISMATCH');
  await g4bFailing(plan,svg.replace(lineEl,lineEl.replace(' data-vis="solid"',' data-vis="hidden"').replace('fill="none"','stroke-dasharray="5 4" fill="none"')),'SOLID_EDGE_VISIBILITY_MISMATCH');
  // the name of the line is far from its line
  const label=svg.match(/<g id="line-name-l"[^>]*transform="translate\(([\d.]+) ([\d.]+)\)"/);
  await g4bFailing(plan,svg.replace(label[0],label[0].replace(/translate\([\d.]+ [\d.]+\)/,'translate(10 10)')),'SPACE_LINE_NAME_FAR:l');
  // a plan whose planes meet in another line (beta tipped) or whose line has another name is not this figure
  const tipped={...plan,space:{...plan.space,planes:[plan.space.planes[0],{id:'beta',name:'\\beta',fill:'WARM',normal:[0,1,1],point:'P'}]}};
  const r=await audit(tipped,svg);
  assert.equal(r.status,'FAIL');
  assert.ok(r.errors.some(e=>/^SPACE_(LINE|PLANE)_/.test(e)||e.startsWith('SPACE_POINT')||e.startsWith('SPACE_ORIGIN')),JSON.stringify(r.errors));
  await g4bFailing({...plan,space:{...plan.space,lines:[{id:'l',name:'m',intersection:['alpha','beta']}]}},svg,'SPACE_LINE_NAME_MISMATCH:l');
  // a line the plan does not have
  const {lines:droppedLines,...noLines}=plan.space;void droppedLines;
  await g4bFailing({...plan,space:noLines},svg,'SPACE_LINE_SET_MISMATCH');
  // the right angle at the foot A' is a right angle in 3D: a plan that puts it at another point is caught by the marks audit
  const mark=svg.match(/<polyline id="ra1"[^>]*\/>/)[0];
  await g4bFailing(plan,svg.replace(mark,mark.replace(/points="([\d.]+),([\d.]+)/,(all,x,y)=>`points="${Number(x)+9},${y}`)),'SOLID_RIGHT_ANGLE');
});
test('G4b-3: the three-perpendiculars figure (a plane, its point P above it, the foot O, the line l, the right angles) is composed and audited',async()=>{
  const plan=g4bSpace({points:[{id:'O',at:[0,0,0]},{id:'P',at:[0,0,2.5]},{id:'H',at:[-1.5,-1.5,0]},{id:'K',at:[-2.5,-0.5,0],hideName:true,hideDot:true},{id:'L',at:[-0.5,-2.5,0],hideName:true,hideDot:true}],
    planes:[{id:'alpha',name:'\\alpha',through:['O','H','K'],extent:{center:[-0.3,-0.2,0],u:[3.2,0,0],v:[0,2.6,0]}}],lines:[{id:'l',name:'l',through:['K','L']}],
    segments:[{from:'P',to:'O'},{from:'O',to:'H'},{from:'P',to:'H'}]},{marks:{rightAngles:[{at:'O',refs:['P','H']},{at:'H',refs:['O','K']},{at:'H',refs:['P','L']}]}});
  const m=solveSolidFigure(plan);
  // PO is perpendicular to the plane; OH is perpendicular to l; PH is perpendicular to l (the engine checks each right angle in 3D)
  assert.equal(m.marks.rightAngles.length,3);
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  // a right angle that is not one is refused: PH is not perpendicular to OH
  assert.throws(()=>solveSolidFigure({...plan,marks:{rightAngles:[{at:'H',refs:['P','O']}]}}),code('SOLID_MARK_NOT_RIGHT_ANGLE'));
  // a ray along no drawn line is refused
  assert.throws(()=>solveSolidFigure({...plan,space:{...plan.space,lines:[]}}),code('SOLID_MARK_RAY_NOT_DRAWN'));
});

// --- G4b: the name of a point with a prime is typeset as TeX A', and a name that has no room inside a narrow angle goes to the end of the arc by a leader -----------------------------------------
test('G4b: the golden figure of 22 매산고 q14 has a primed name typeset as TeX and a 45 degree name joined to its arc by a leader; the observer catches a leader that leaves the arc',async()=>{
  const {readFileSync}=await import('node:fs');
  const plan=JSON.parse(readFileSync(new URL('../ops/golden/item100g4b/plan.json',import.meta.url),'utf8'));
  const spec=solidFigureSpec(plan,solveSolidFigure(plan));
  const name=spec.labels.find(l=>l.id==='name-A′');
  assert.equal(name.tex,"A'");assert.equal(name.value,'A′');
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.match(svg,/<g id="angle-label-an2"[^>]*data-leader="1"/);
  const leader=svg.match(/<line id="leader-angle-label-an2"[^>]*\/>/)[0];
  assert.match(svg,/data-value="A′"/);
  await g4bFailing(plan,svg.replace(leader,leader.replace(/ x2="([\d.]+)"/,(all,v)=>` x2="${Number(v)+8}"`)),'SOLID_ANGLE_LABEL_LEADER_NOT_ATTACHED:an2');
});

// --- G15: the net of a cone frustum --------------------------------------------------------------------------------------------------------------
const frustumNet=(over={},extra={})=>figure({unit:'cm',net:{kind:'CONE_FRUSTUM',radius:5,topRadius:2,slant:5,dims:[{part:'slant'},{part:'arc-outer'},{part:'arc-inner'},{part:'radius-large'},{part:'radius-small'}],...over},...extra});
test('G15: a cone frustum net is one ring-shaped sector and two circles, worked out from the radii and the slant',()=>{
  const m=solveSolidFigure(frustumNet());
  // R=5, r=2, l=5: the ring has outer radius 5*5/3, inner radius 5*2/3 and central angle 360*3/5
  assert.equal(m.netKind,'CONE_FRUSTUM');assert.equal(m.shapes.ring.angleDeg,216);
  assert.ok(Math.abs(m.shapes.ring.outer-25/3)<1e-5&&Math.abs(m.shapes.ring.inner-10/3)<1e-5);
  assert.deepEqual(m.dims.map(d=>d.text),['5','10\\pi','4\\pi','5','2']);
  // the height gives the same slant (4 and 3 make 5)
  const byHeight=solveSolidFigure(frustumNet({slant:undefined,height:4}));
  assert.equal(byHeight.slant,5);assert.deepEqual(byHeight.shapes,m.shapes);
  // the wide circle lies below the outer arc, the narrow one inside the inner arc, both on the axis of the ring
  assert.ok(Math.abs(m.shapes.large.cy+(m.shapes.ring.outer+5))<1e-5&&Math.abs(m.shapes.small.cy+(m.shapes.ring.inner-2))<1e-5);
});
test('G15: a cone frustum net is refused when it cannot be a frustum, and takes no emphasis',()=>{
  assert.throws(()=>solveSolidFigure(frustumNet({topRadius:5})),code('SOLID_NET_FRUSTUM_INVALID'));
  assert.throws(()=>solveSolidFigure(frustumNet({topRadius:6})),code('SOLID_NET_FRUSTUM_INVALID'));
  assert.throws(()=>solveSolidFigure(frustumNet({slant:3})),code('SOLID_NET_FRUSTUM_INVALID'));
  assert.throws(()=>solveSolidFigure(frustumNet({height:5})),code('SOLID_NET_FRUSTUM_INVALID'));
  assert.throws(()=>solveSolidFigure(frustumNet({slant:undefined})),code('SOLID_PARAM_INVALID'));
  assert.throws(()=>solveSolidFigure(frustumNet({dims:[{part:'angle'}]})),code('SOLID_DIMS_INVALID'));
  assert.throws(()=>solveSolidFigure(frustumNet({dims:[{part:'slant',label:'6'}]})),code('SOLID_DIM_VALUE_MISMATCH'));
  assert.throws(()=>solveSolidFigure(frustumNet({segments:[{face:'side',edge:0}]})),code('SOLID_NET_EMPHASIS_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure(figure({net:{kind:'CONE',radius:3,topRadius:1,slant:5}})),code('SOLID_NET_INVALID'));
  assert.throws(()=>solveSolidFigure(frustumNet({faceLabels:[{face:'rect'}]})),code('SOLID_NET_FACE_UNKNOWN'));
});
test('G15: a cone frustum net passes the observer (a wide and a narrow ring); a ring of the wrong angle, a circle of the wrong size or off its arc fails',async()=>{
  for(const over of [{},{radius:4,topRadius:2,slant:6,dims:[{part:'slant'},{part:'arc-outer'},{part:'arc-inner'}]}]){
    const plan=frustumNet(over,{solidCaption:{text:'원뿔대 전개도'}});
    const c=await panel(plan);
    assert.equal(c.status,'COMPOSED',JSON.stringify(c.detail));assert.equal(c.staticAudit.status,'PASS',JSON.stringify(c.staticAudit.errors));
    assert.equal((await audit(plan,c.svg)).status,'PASS');
  }
  const plan=frustumNet({},{solidCaption:{text:'원뿔대 전개도'}});
  const c=await panel(plan);
  const ring=c.svg.match(/<path id="net-ring"[^>]*\/>/)[0];
  const moved=ring.replace(/ d="M ([\d.]+) ([\d.]+) L ([\d.]+) ([\d.]+)/,(m,a,b,x,y)=>` d="M ${a} ${b} L ${Number(x)-20} ${y}`);
  const r1=await audit(plan,c.svg.replace(ring,moved));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_NET_SECTOR')||e.startsWith('SOLID_NET_RING')||e.startsWith('SOLID_NET_ARC')),JSON.stringify(r1.errors));
  const small=c.svg.match(/<circle id="net-circle-small"[^>]*\/>/)[0];
  const r2=await audit(plan,c.svg.replace(small,small.replace(/ r="([\d.]+)"/,(a,v)=>` r="${Number(v)*1.3}"`)));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_NET_CIRCLE_RADIUS:small')),JSON.stringify(r2.errors));
  const large=c.svg.match(/<circle id="net-circle-large"[^>]*\/>/)[0];
  const r3=await audit(plan,c.svg.replace(large,large.replace(/ cy="([\d.]+)"/,(a,v)=>` cy="${Number(v)+12}"`)));
  assert.equal(r3.status,'FAIL');assert.ok(r3.errors.some(e=>e.startsWith('SOLID_NET_CIRCLE_NOT_TANGENT:large')),JSON.stringify(r3.errors));
  // the narrow circle moved out of the ring's hole to the other side of the arc is not tangent from the apex side
  const smallFlip=c.svg.replace(small,small.replace(/ cy="([\d.]+)"/,(a,v)=>` cy="${Number(v)+60}"`));
  const r4=await audit(plan,smallFlip);
  assert.equal(r4.status,'FAIL');assert.ok(r4.errors.some(e=>e.startsWith('SOLID_NET_CIRCLE_NOT_TANGENT:small')),JSON.stringify(r4.errors));
});

// --- G15: the height of the water on a dimension line outside the vessel ----------------------------------------------------------------------------
const levelSide=(dims,over={})=>figure({unit:'cm',solids:[{id:'s1',kind:'CYLINDER',radius:3,height:9}],section:{kind:'LEVEL',at:'1/3',fill:'BOTTOM'},dims,...over});
const lineOf=(svg,id,role)=>{const m=svg.match(new RegExp(`<line id="${id}-${role}"[^>]*>`));return m?Object.fromEntries([...m[0].matchAll(/ (x1|y1|x2|y2)="([-\d.]+)"/g)].map(g=>[g[1],Number(g[2])])):null;};
test('G15: a level dimension (dims[].level with side) stands on a line outside the vessel with an extension line level with each end',async()=>{
  const plan=levelSide([{level:true,side:'LEFT'}]);
  const m=solveSolidFigure(plan);
  assert.equal(m.dims[0].outside,'LEFT');assert.equal(m.dims[0].side,'BOTTOM');
  const c=await panel(plan);
  assert.equal(c.status,'COMPOSED',JSON.stringify(c.detail));assert.equal(c.staticAudit.status,'PASS',JSON.stringify(c.staticAudit.errors));
  const line=lineOf(c.svg,'dim-1','line'),bottom=lineOf(c.svg,'dim-1','ext-bottom'),top=lineOf(c.svg,'dim-1','ext-top');
  assert.ok(line&&bottom&&top);
  // vertical, to the left of the vessel, the extension lines horizontal and ending on the vessel's side
  assert.equal(line.x1,line.x2);assert.equal(bottom.y1,bottom.y2);assert.equal(top.y1,top.y2);
  assert.ok(bottom.x2>line.x1&&top.x2>line.x1);
  assert.ok(line.y1>line.y2,'the line runs from the base up to the water surface');
  assert.equal((await audit(plan,c.svg)).status,'PASS');
  // tamper: the dimension line slides up so that it no longer starts level with the base; an extension line goes missing
  const raw=c.svg.match(new RegExp(`<line id="dim-1-line"[^>]*>`))[0];
  const r1=await audit(plan,c.svg.replace(raw,raw.replace(/ y1="([-\d.]+)"/,(a,v)=>` y1="${Number(v)-9}"`)));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_DIM_LINE_MISMATCH:dim-1')),JSON.stringify(r1.errors));
  const ext=c.svg.match(new RegExp(`<g data-layer="40"><line id="dim-1-ext-top"[^>]*/></g>`))[0];
  const r2=await audit(plan,c.svg.replace(ext,''));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_DIM_EXTENSION_MISMATCH:dim-1')),JSON.stringify(r2.errors));
});
test('G15: a level dimension of a cone vessel reaches the water surface at the side of its ellipse, and level:"top" the part above it',async()=>{
  const plan=figure({unit:'cm',solids:[{id:'s1',kind:'CONE',radius:4,height:9,orientation:'APEX_DOWN'}],section:{kind:'LEVEL',at:'2/3'},dims:[{height:true,side:'LEFT'},{level:true,side:'LEFT'},{level:'top',side:'RIGHT'}]});
  const c=await panel(plan);
  assert.equal(c.status,'COMPOSED',JSON.stringify(c.detail));assert.equal(c.staticAudit.status,'PASS',JSON.stringify(c.staticAudit.errors));
  assert.equal((await audit(plan,c.svg)).status,'PASS');
});
test('G15: dimensions of one vessel on one side stand in tiers, the shorter nearer the vessel',async()=>{
  const both=levelSide([{height:true,side:'RIGHT'},{level:true,side:'RIGHT'}]);
  const c=await panel(both);
  assert.equal(c.status,'COMPOSED',JSON.stringify(c.detail));assert.equal(c.staticAudit.status,'PASS',JSON.stringify(c.staticAudit.errors));
  const h=lineOf(c.svg,'dim-1','line'),w=lineOf(c.svg,'dim-2','line');
  assert.ok(w.x1<h.x1,'the 3 cm water height is nearer the vessel than the 9 cm vessel height');
  assert.ok(h.x1-w.x1>=60);
  assert.equal((await audit(both,c.svg)).status,'PASS');
  // the order of the dims does not decide: the shorter is always the inner one
  const swapped=levelSide([{level:true,side:'RIGHT'},{height:true,side:'RIGHT'}]);
  const c2=await panel(swapped);
  assert.equal(c2.status,'COMPOSED',JSON.stringify(c2.detail));
  assert.ok(lineOf(c2.svg,'dim-1','line').x1<lineOf(c2.svg,'dim-2','line').x1);
  // a lone dimension keeps its place (no tier): one level line on the right is as near as a height line on the right
  const lone=await panel(levelSide([{level:true,side:'RIGHT'}])),loneHeight=await panel(levelSide([{height:true,side:'RIGHT'}]));
  assert.equal(lineOf(lone.svg,'dim-1','line').x1,lineOf(loneHeight.svg,'dim-1','line').x1);
});
test('G15: a level dimension takes only LEFT or RIGHT and only on a rotation solid',()=>{
  assert.throws(()=>solveSolidFigure(levelSide([{level:true,side:'TOP'}])),code('SOLID_DIM_SIDE_INVALID'));
  assert.throws(()=>solveSolidFigure(levelSide([{radius:'top',side:'LEFT'}])),code('SOLID_DIM_SIDE_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],section:{kind:'LEVEL',at:'1/3'},dims:[{level:true,side:'LEFT'}]})),code('SOLID_'));
});

test('G15: an edge length with line:1|2 stands on a dimension line outside the solid, the long bowl height and the short water height apart',async()=>{
  const plan=figure({unit:'cm',solids:[{id:'s1',kind:'PRISM',base:{kind:'RECT',width:18,depth:12},height:9,names:'........'}],
    space:{points:[{id:'P',at:{divide:['#b0','#t0'],ratio:'1:2'},hideName:true,hideDot:true}],segments:[{from:'#b0',to:'P',style:'AUTO'}]},
    dims:[{edge:['#b2','#t2'],side:'RIGHT',line:1},{from:'#b0',to:'P',side:'LEFT',line:1}]});
  const m=solveSolidFigure(plan);
  assert.deepEqual(m.dims.map(d=>d.line),[1,1]);assert.deepEqual(m.dims.map(d=>d.text),['9','3']);
  const c=await panel(plan);
  assert.equal(c.status,'COMPOSED',JSON.stringify(c.detail));assert.equal(c.staticAudit.status,'PASS',JSON.stringify(c.staticAudit.errors));
  const right=lineOf(c.svg,'dim-1','line'),left=lineOf(c.svg,'dim-2','line');
  assert.equal(right.x1,right.x2);assert.equal(left.x1,left.x2);assert.ok(left.x1<right.x1);
  assert.ok(lineOf(c.svg,'dim-1','ext-a')&&lineOf(c.svg,'dim-1','ext-b')&&lineOf(c.svg,'dim-2','ext-a')&&lineOf(c.svg,'dim-2','ext-b'));
  assert.equal((await audit(plan,c.svg)).status,'PASS');
  // tamper: the dimension line moves off its edge; an extension line goes missing
  const raw=c.svg.match(/<line id="dim-1-line"[^>]*>/)[0];
  const r1=await audit(plan,c.svg.replace(raw,raw.replace(/ x1="([-\d.]+)"/,(a,v)=>` x1="${Number(v)+6}"`)));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_DIM_LINE_MISMATCH:dim-1')),JSON.stringify(r1.errors));
  const ext=c.svg.match(/<g data-layer="40"><line id="dim-2-ext-a"[^>]*\/><\/g>/)[0];
  const r2=await audit(plan,c.svg.replace(ext,''));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_DIM_EXTENSION_MISMATCH:dim-2')),JSON.stringify(r2.errors));
});
test('G15: dim line tiers stand further out and line is refused without LEFT or RIGHT, on a radius, or beyond tier 3',async()=>{
  const prism=dims=>figure({unit:'cm',solids:[cuboid({names:'........'})],dims});
  const one=solveSolidFigure(prism([{edge:['#b0','#t0'],side:'LEFT',line:1}]));
  assert.equal(one.dims[0].line,1);
  assert.throws(()=>solveSolidFigure(prism([{edge:['#b0','#t0'],line:1}])),code('SOLID_DIM_LINE_INVALID'));
  assert.throws(()=>solveSolidFigure(prism([{edge:['#b0','#t0'],side:'TOP',line:1}])),code('SOLID_DIM_LINE_INVALID'));
  assert.throws(()=>solveSolidFigure(prism([{edge:['#b0','#t0'],side:'LEFT',line:4}])),code('SOLID_DIM_LINE_INVALID'));
  assert.throws(()=>solveSolidFigure(prism([{edge:['#b0','#t0'],side:'LEFT',line:true}])),code('SOLID_DIM_LINE_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[{kind:'CYLINDER',radius:1,height:2}],dims:[{radius:'top',side:'LEFT',line:1}]})),code('SOLID_DIM'));
});

// --- G15: the diameter of a base circle (the width of an axial section) --------------------------------------------------------------------------
const trapezoid=(dims,over={})=>figure({unit:'cm',solids:[{id:'s1',kind:'CONE_FRUSTUM',radius:5,topRadius:2,height:4,orientation:'APEX_DOWN',axis:true}],section:{kind:'AXIAL'},dims,...over});
test('G15: a diameter dimension writes twice the radius across the circle, or outside it above or below with an extension line from each extreme',async()=>{
  const m=solveSolidFigure(trapezoid([{diameter:'top'},{diameter:'bottom'}]));
  assert.deepEqual(m.dims.map(d=>[d.which,d.diameter,d.text]),[['top',true,'10'],['bottom',true,'4']]);
  const inside=trapezoid([{diameter:'top'},{height:true}]);
  const c1=await panel(inside);
  assert.equal(c1.status,'COMPOSED',JSON.stringify(c1.detail));assert.equal(c1.staticAudit.status,'PASS',JSON.stringify(c1.staticAudit.errors));
  const line=lineOf(c1.svg,'dim-1','line');
  assert.equal(line.y1,line.y2);assert.ok(line.x2-line.x1>0);
  assert.equal((await audit(inside,c1.svg)).status,'PASS');
  const outside=trapezoid([{diameter:'top',side:'TOP'},{diameter:'bottom',side:'BOTTOM'}]);
  const c2=await panel(outside);
  assert.equal(c2.status,'COMPOSED',JSON.stringify(c2.detail));assert.equal(c2.staticAudit.status,'PASS',JSON.stringify(c2.staticAudit.errors));
  const top=lineOf(c2.svg,'dim-1','line'),bottom=lineOf(c2.svg,'dim-2','line');
  assert.ok(top.y1<bottom.y1&&top.x2-top.x1>bottom.x2-bottom.x1,'the 10 cm line is above and wider than the 4 cm line below');
  assert.ok(lineOf(c2.svg,'dim-1','ext-left')&&lineOf(c2.svg,'dim-1','ext-right')&&lineOf(c2.svg,'dim-2','ext-left')&&lineOf(c2.svg,'dim-2','ext-right'));
  assert.equal((await audit(outside,c2.svg)).status,'PASS');
  // tamper: the outside line is shortened; an extension line goes missing
  const raw=c2.svg.match(/<line id="dim-2-line"[^>]*>/)[0];
  const r1=await audit(outside,c2.svg.replace(raw,raw.replace(/ x2="([-\d.]+)"/,(a,v)=>` x2="${Number(v)-7}"`)));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_DIM_LINE_MISMATCH:dim-2')),JSON.stringify(r1.errors));
  const ext=c2.svg.match(/<g data-layer="40"><line id="dim-1-ext-right"[^>]*\/><\/g>/)[0];
  const r2=await audit(outside,c2.svg.replace(ext,''));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_DIM_EXTENSION_MISMATCH:dim-1')),JSON.stringify(r2.errors));
  // the label is checked against twice the radius
  assert.throws(()=>solveSolidFigure(trapezoid([{diameter:'top',label:'5'}])),code('SOLID_DIM_VALUE_MISMATCH'));
  assert.equal(solveSolidFigure(trapezoid([{diameter:'top',label:'10'}])).dims[0].numeric,true);
});
test('G15: a diameter is refused when it is not a circle of a rotation solid or its side is not TOP or BOTTOM',()=>{
  assert.throws(()=>solveSolidFigure(trapezoid([{diameter:'center'}])),code('SOLID_DIMS_INVALID'));
  assert.throws(()=>solveSolidFigure(trapezoid([{diameter:'top',radius:'top'}])),code('SOLID_DIMS_INVALID'));
  assert.throws(()=>solveSolidFigure(trapezoid([{diameter:'top',side:'LEFT'}])),code('SOLID_DIM_SIDE_INVALID'));
  assert.throws(()=>solveSolidFigure(figure({solids:[cuboid()],dims:[{diameter:'top'}]})),code('SOLID_DIMS_INVALID'));
});

test('G15: a cone frustum net tints its ring and circles with highlights, and the observer reads each tint back',async()=>{
  const plan=frustumNet({highlights:[{face:'side',fill:'LIGHT'},{face:'small',fill:'WARM'},{face:'large',fill:'GREEN'}],dims:[{part:'slant'}]},{solidCaption:{text:'원뿔대 전개도'}});
  assert.deepEqual(solveSolidFigure(plan).highlights.map(h=>h.fill),['LIGHT','WARM','GREEN']);
  const c=await panel(plan);
  assert.equal(c.status,'COMPOSED',JSON.stringify(c.detail));assert.equal(c.staticAudit.status,'PASS',JSON.stringify(c.staticAudit.errors));
  assert.match(c.svg,/id="net-circle-small"[^>]*data-fill="WARM"/);assert.match(c.svg,/id="net-circle-large"[^>]*data-fill="GREEN"/);assert.match(c.svg,/id="net-ring"[^>]*data-fill="LIGHT"/);
  assert.equal((await audit(plan,c.svg)).status,'PASS');
  // tamper: the small circle's tint is turned into the large circle's colour; a tint is removed
  const small=c.svg.match(/<circle id="net-circle-small"[^>]*\/>/)[0];
  const r1=await audit(plan,c.svg.replace(small,small.replace('data-fill="WARM"','data-fill="GREEN"')));
  assert.equal(r1.status,'FAIL');assert.ok(r1.errors.some(e=>e.startsWith('SOLID_NET_HIGHLIGHT_')),JSON.stringify(r1.errors));
  const r2=await audit(plan,c.svg.replace(small,small.replace(/ data-fill="WARM"/,'').replace(/ fill-opacity="[\d.]+"/,'')));
  assert.equal(r2.status,'FAIL');assert.ok(r2.errors.some(e=>e.startsWith('SOLID_NET_HIGHLIGHT_MISMATCH:small')),JSON.stringify(r2.errors));
  assert.throws(()=>solveSolidFigure(frustumNet({highlights:[{face:'rect'}]})),code('SOLID_NET_FACE_UNKNOWN'));
  assert.throws(()=>solveSolidFigure(frustumNet({highlights:[{face:'side'},{face:'side'}]})),code('SOLID_NET_HIGHLIGHT_INVALID'));
  assert.throws(()=>solveSolidFigure(frustumNet({highlights:[{face:'side',fill:'RED'}]})),code('SOLID_NET_HIGHLIGHT_INVALID'));
});

const union=(side=2,length=7)=>({kind:'ORTHOGONAL_SQUARE_PRISM_UNION',side,length});
const unionPlan=(side,length)=>figure({solids:[union(side,length)],solidCaption:{text:'입체'}});
const crossProduct=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dotProduct=(a,b)=>a.reduce((sum,n,i)=>sum+n*b[i],0);
const delta=(a,b)=>a.map((n,i)=>n-b[i]);

test('the orthogonal square prism union is one closed, concave boundary without internal or flat joins',()=>{
  for(const [side,length] of [[2,7],[2.5,4.75]]){
    const plan=unionPlan(side,length);
    const {vertices,edges,faces,runs}=solveSolidFigure(plan).solids[0];
    assert.equal(vertices.length,32);
    assert.equal(edges.length,60);
    assert.equal(faces.length,30);
    assert.ok(vertices.every(v=>v.name===null));
    const center=[(Math.min(...vertices.map(v=>v.p[0]))+Math.max(...vertices.map(v=>v.p[0])))/2,
      (Math.min(...vertices.map(v=>v.p[1]))+Math.max(...vertices.map(v=>v.p[1])))/2,0];
    const points=vertices.map(v=>delta(v.p,center));
    const adjacent=new Map();
    let volume=0,endCaps=0;
    const bodyContains=p=>p.every(n=>Math.abs(n)<length/2)&&p.filter(n=>Math.abs(n)>side/2).length<=1;
    for(const face of faces){
      assert.equal(face.idx.length,4);
      const [a,b,c,d]=face.idx.map(i=>points[i]);
      const normal=crossProduct(delta(b,a),delta(c,a)).map(n=>Math.abs(n)<1e-9?0:Math.sign(n));
      const middle=a.map((n,i)=>(n+b[i]+c[i]+d[i])/4);
      const normalAxis=normal.findIndex(Boolean);
      assert.ok(normalAxis>=0);
      const epsilon=Math.min(side,length-side)/20;
      assert.ok(bodyContains(middle.map((n,i)=>n-epsilon*normal[i])));
      assert.ok(!bodyContains(middle.map((n,i)=>n+epsilon*normal[i])));
      endCaps+=Math.abs(middle[normalAxis])>side/2?1:0;
      volume+=(dotProduct(a,crossProduct(b,c))+dotProduct(a,crossProduct(c,d)))/6;
      for(const [i,u] of face.idx.entries()){
        const v=face.idx[(i+1)%4],key=[Math.min(u,v),Math.max(u,v)].join(',');
        const sharing=adjacent.get(key)??[];
        sharing.push({normal,forward:u<v});
        adjacent.set(key,sharing);
      }
    }
    assert.equal(endCaps,6);
    assert.ok(Math.abs(volume-(side**3+6*side**2*(length-side)/2))<1e-8);
    assert.ok([...adjacent.values()].every(pair=>pair.length===2&&pair[0].forward!==pair[1].forward&&dotProduct(pair[0].normal,pair[1].normal)===0));
    const reentrant=edges.filter(([a,b])=>[points[a],points[b]].every(p=>p.every(n=>Math.abs(n)<=side/2+1e-9)));
    assert.equal(reentrant.length,12);
    assert.ok(runs.some(e=>e.runs.length>1));
    assert.ok(runs.some(e=>e.runs.some(run=>run.hidden)));
  }
});

test('the orthogonal square prism union refuses invalid dimensions, extra shape data and unsupported contexts',()=>{
  const plan=unionPlan();
  for(const values of [[0,7],[-1,7],[2,2],[4,2],[2,1001],['2',7],[2,Infinity],[NaN,7]]){
    assert.throws(()=>solveSolidFigure(unionPlan(...values)),code('SOLID_UNION_DIMENSION_INVALID'));
  }
  for(const extra of [{points:[]},{at:[0,0,0]},{cuts:[]},{names:'ABCDEFGH'}]){
    assert.throws(()=>solveSolidFigure({...plan,solids:[{...union(),...extra}]}),code('SOLID_UNION_PARAM_INVALID'));
  }
  for(const extra of [{solids:[union(),cuboid()]},{dims:[]},{space:{}},{highlights:[]}]){
    assert.throws(()=>solveSolidFigure({...plan,...extra}),code('SOLID_UNION_CONTEXT_UNSUPPORTED'));
  }
  assert.throws(()=>solveSolidFigure(figure({net:{solid:union()}})),code('SOLID_NET_UNSUPPORTED'));
  assert.throws(()=>solveSolidFigure({...plan,view:{yawDeg:0}}),code('SOLID_VIEW_DEGENERATE'));
});

test('orthogonal prism union observer verifies the concave boundary and rejects missing or fabricated geometry',async()=>{
  const plan=unionPlan();
  const spec=solidFigureSpec(plan,solveSolidFigure(plan));
  const lines=spec.prims.map(p=>`<line data-role="edge" data-solid="${p.solid}" data-edge="${p.edge}" data-vis="${p.vis}"${p.vis==='hidden'?' stroke-dasharray="5 4"':''} x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}"/>`);
  const observe=body=>audit(plan,`<svg xmlns="http://www.w3.org/2000/svg" data-solid-figure="solid-figure-v1" data-yaw="28" data-pitch="20"><rect fill="#fff"/>${body.join('')}</svg>`);
  const pass=await observe(lines);
  assert.equal(pass.status,'PASS',JSON.stringify(pass.errors));
  const hidden=lines.find(line=>line.includes('data-vis="hidden"'));
  const visible=lines.find(line=>line.includes('data-vis="solid"'));
  const mutations=[
    [lines.filter(line=>line!==visible),'SOLID_EDGE_'],
    [[...lines,visible.replace(/data-edge="[^"]+"/,'data-edge="seam"')],'SOLID_EDGE_UNKNOWN'],
    [[...lines,'<path d="M 10 10 L 20 20" stroke="#000"/>'],'SOLID_UNION_UNDECLARED_PRIMITIVE'],
    [lines.map(line=>line===hidden?hidden.replace(' data-vis="hidden" stroke-dasharray="5 4"',' data-vis="solid"'):line),'SOLID_EDGE_VISIBILITY_MISMATCH'],
    [lines.map(line=>line===visible?visible.replace(/x1="([^"]+)"/,(_,x)=>`x1="${Number(x)+6}"`):line),'SOLID_EDGE_OFF_LINE'],
  ];
  for(const [drawing,expected] of mutations){
    const result=await observe(drawing);
    assert.equal(result.status,'FAIL');
    assert.ok(result.errors.some(e=>e.startsWith(expected)),JSON.stringify(result.errors));
  }
});

test('an orthogonal prism union composes with the source square prism and its x, x, y labels',async()=>{
  const prism={
    capability:'solid-figure-v1',
    solids:[{kind:'PRISM',base:{kind:'RECT',width:2,depth:2},height:7,names:'........'}],
    dims:[
      {edge:['#b0','#b1'],label:'x',side:'BOTTOM'},
      {edge:['#b1','#b2'],label:'x',side:'RIGHT'},
      {edge:['#b0','#t0'],label:'y',side:'LEFT'},
    ],
  };
  const plan=gridOf([solidPanel(prism,'[그림 1]'),solidPanel({capability:'solid-figure-v1',solids:[union()]},'[그림 2]')],
    {caption:'정사각기둥과 같은 중심에서 직교하는 세 정사각기둥'});
  const checked=compositePanels(plan);
  const framed={...plan,panels:checked.map(({caption,plan})=>({caption,plan}))};
  const composed=await composeCompositeCandidate({
    plan:framed,
    panels:checked.map(({plan})=>({plan,model:solveSolidFigure(plan)})),
    identity:assetIdentity('solid-union-grid|1','PROBLEM_VISUAL','problem-figure'),
    typographyPolicy:{baseFontPx:23,displayScale:0.55,fontFloorCssPx:11},
  });
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.deepEqual(composed.panels.map(p=>p.staticAudit.status),['PASS','PASS']);
  assert.equal(composed.renderedLayout.status,'PASS',JSON.stringify(composed.renderedLayout.errors));
  const panelSvg=[...composed.svg.matchAll(/href="data:image\/svg\+xml;base64,([^"]+)"/g)].map(m=>Buffer.from(m[1],'base64').toString('utf8'));
  assert.equal(panelSvg.length,2);
  assert.deepEqual([...panelSvg[0].matchAll(/data-label-role="dim"[^>]* data-tex="([xy])"/g)].map(m=>m[1]).sort(),['x','x','y']);
  assert.doesNotMatch(panelSvg[1],/data-label-role|data-role="highlight-face"/);
  const hidden=panelSvg[1].lastIndexOf('data-vis="hidden"');
  const visible=panelSvg[1].indexOf('data-vis="solid"');
  assert.ok(hidden>=0&&hidden<visible);
  assert.match(panelSvg[1],/data-vis="hidden"[^>]*stroke="#a0a0a0"[^>]*stroke-dasharray="5 4"/);
  assert.doesNotMatch(composed.svg,/⑤|겹침|부피/);
});

test('A11: a text label is up to 20 characters and 8 labels; a formula label (no Hangul, with = + × √) is set in the math face and read back; Hangul with a root or a sign is refused',async()=>{
  const labelled=labels=>solveSolidFigure(figure({solids:[unnamedCuboid()],labels}));
  // words: 20 characters, a point and a comma
  assert.equal(labelled([{text:'높이 4.5 cm, 밑면',at:{face:'top'}}]).labels.length,1);
  assert.equal(labelled([{text:'가'.repeat(20),at:'#b0'}]).labels.length,1);
  const refused=text=>assert.throws(()=>labelled([{text,at:'#b0'}]),code('SOLID_LABEL_TEXT_INVALID'),text);
  // too long, a sign the text face cannot set, a root that is not followed by the digits or the letter under it, Hangul next to the signs of an expression
  for(const text of ['가'.repeat(21),'a^2','a_1','a<b','a$b','a"b','높이 2√3 cm','밑면 = 4.5','가+나','2√','√ 3','√√3','2√3√2','P+Q'.repeat(7)])refused(text);
  assert.throws(()=>solveSolidFigure(figure({solids:[unnamedCuboid()],labels:Array.from({length:9},(_,k)=>({text:'가'+k,at:'#b0'}))})),code('SOLID_LABELS_INVALID'));
  assert.deepEqual(['P+Q','x=2√3','a×b','2√3'].map(isFormulaLabel),[true,true,true,true]);
  assert.deepEqual(['4.5','O','S1','높이','a','√','x='.repeat(11)].map(isFormulaLabel),[false,false,false,false,false,false,false],'no sign, or not a formula: stays a word or is refused');
  assert.deepEqual(['x=2√3','a×b','P+Q'].map(formulaTex),['x=2\\sqrt{3}','a\\times b','P+Q']);
  // composed: the formulas are set in the math face (data-tex), the word in the text face (data-text); the independent observer reads each back
  const plan=figure({solids:[unnamedCuboid()],labels:[{text:'P+Q',at:{face:'top'}},{text:'x=2√3',at:{face:'side0'}},{text:'높이 4.5',at:{edge:['#b1','#b2']}}]});
  const composed=await panel(plan);
  assert.equal(composed.status,'COMPOSED',JSON.stringify(composed.detail));
  assert.equal(composed.staticAudit.status,'PASS',JSON.stringify(composed.staticAudit.errors));
  const svg=composed.svg;
  assert.ok(svg.includes('data-tex="P+Q"')&&svg.includes('data-tex="x=2\\sqrt{3}"')&&svg.includes('data-text="높이 4.5"'));
  const pass=await audit(plan,svg);assert.equal(pass.status,'PASS',JSON.stringify(pass.errors));
  const failing=async(tampered,prefix)=>{const r=await audit(plan,tampered);assert.equal(r.status,'FAIL',prefix);assert.ok(r.errors.some(e=>e.startsWith(prefix)),prefix+' in '+JSON.stringify(r.errors));};
  await failing(svg.replace('data-tex="P+Q"','data-tex="P+R"'),'SOLID_TEXT_LABEL_TEXT_MISMATCH');
  await failing(svg.replace('data-tex="x=2\\sqrt{3}"','data-tex="x=2\\sqrt{5}"'),'SOLID_TEXT_LABEL_TEXT_MISMATCH');
  await failing(svg.replace('data-tex="P+Q"','data-text="P+Q"'),'SOLID_TEXT_LABEL_TEXT_MISMATCH');
});
// Space curves and spheres are independently checked against final SVG.
test('space round primitives reject corrupted SVG', async()=>{
  const {renderPrims}=await import('../production/solid-figure-v1.mjs');
  const {spawnSync}=await import('node:child_process');
  const path=await import('node:path');
  const {fileURLToPath}=await import('node:url');
  const plan=figure({space:{points:[{id:'O',at:[0,0,0]},{id:'A',at:[2,0,0]}],curves:[
    {id:'rim',center:'O',u:['sqrt(3)',0,0],v:[0,'sqrt(3)',0],style:'DASHED',from:0,to:2},
    {id:'disk',center:'O',u:[1,0,0],v:[0,0,'1/2'],fill:'LIGHT'}],spheres:[{id:'ball',center:'O',radius:'7/2'}]}});
  const model=solveSolidFigure(plan),spec=solidFigureSpec(plan,model);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg">${renderPrims(spec,model)}</svg>`;
  const py=`import sys,json,xml.etree.ElementTree as ET\nsys.path.insert(0,sys.argv[1])\nimport solid_figure_observer as o\nd=json.load(sys.stdin)\nroot=ET.fromstring(d['svg']); e=[]; origin=d['origin']; scale=d['scale']\ndef px(p):\n q=o.project(p); return (origin[0]+scale*q[0],origin[1]-scale*q[1])\nctx={'root':root,'errors':e}; pts={'O':(0,0,0),'A':(2,0,0)}\no.audit_space_curves(d['space'],pts,{},lambda k,c:k,ctx,px)\no.audit_space_spheres(d['space'],pts,{},lambda k,c:k,ctx,px,scale)\nprint(json.dumps(e))`;
  const dir=path.dirname(fileURLToPath(new URL('../production/solid_figure_observer.py',import.meta.url)));
  function auditRound(text){const r=spawnSync('python',['-c',py,dir],{input:JSON.stringify({svg:text,space:plan.space,origin:spec.frame.origin,scale:spec.frame.scale}),encoding:'utf8'});assert.equal(r.status,0,r.stderr);return JSON.parse(r.stdout);}
  assert.deepEqual(auditRound(svg),[]);
  assert.ok(auditRound(svg.replace('data-vis="hidden"','data-vis="solid"')).length);
  assert.ok(auditRound(svg.replace('data-curve="rim"','data-curve="other"')).length);
  assert.ok(auditRound(svg.replace('fill-opacity="0.32"','fill-opacity="0.55"')).length);
  assert.ok(auditRound(svg.replace('data-sphere="ball"','data-sphere="wrong"')).length);
  assert.ok(auditRound(svg.replace(/(data-sphere="ball"[^>]* r=")[^"]+/, '$1'+'1')).some(x=>x.startsWith('SPACE_SPHERE_MISMATCH')));
  assert.ok(auditRound(svg.replace(/(data-curve="rim"[^>]* points=")[^"]+/, '$1'+'0,0 1,1')).some(x=>x.startsWith('SPACE_CURVE_GEOMETRY_MISMATCH')));
  assert.throws(()=>solveSolidFigure(figure({space:{points:[{id:'O',at:[0,0,0]}],curves:[{id:'x',center:'O',u:[1,0,0],v:[2,0,0]}]}})),code('SPACE_CURVE_DEGENERATE'));
  assert.throws(()=>solveSolidFigure(figure({space:{points:[{id:'O',at:[0,0,0]}],spheres:[{id:'ball',center:'O',radius:'-1'}]}})),code('SPACE_SPHERE_INVALID'));
});

test('space-only alternate yaw changes projected geometry and independently audits it',async()=>{
  const {renderPrims}=await import('../production/solid-figure-v1.mjs');
  const base=figure({space:{points:[{id:'O',at:[0,0,0],hideName:true},{id:'A',at:[2,1,1],hideName:true}],segments:[{from:'O',to:'A'}]}});
  const show=plan=>{const m=solveSolidFigure(plan),s=solidFigureSpec(plan,m);return {m,s,body:renderPrims(s,m)};};
  const initial=show(base),turned=show({...base,view:{yawDeg:-35}}),reset=show(base);
  assert.equal(initial.m.yawDeg,28);assert.equal(turned.m.yawDeg,-35);
  assert.notEqual(initial.body,turned.body);assert.equal(initial.body,reset.body);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" data-solid-figure="solid-figure-v1" data-mode="SOLIDS" data-yaw="-35" data-pitch="20" data-scale="${turned.s.frame.scale}" data-origin="${turned.s.frame.origin.join(' ')}"><rect fill="#fff"/>${turned.body}</svg>`;
  const result=await audit({...base,view:{yawDeg:-35}},svg);
  assert.equal(result.status,'PASS',JSON.stringify(result.errors));
  const wrong=await audit({...base,view:{yawDeg:28}},svg);
  assert.equal(wrong.status,'FAIL');
  assert.throws(()=>solveSolidFigure({...base,view:{yawDeg:61}}),code('SOLID_VIEW_INVALID'));
  assert.throws(()=>solveSolidFigure({...base,view:{yawDeg:-35},solids:[cuboid()]}),code('SOLID_VIEW_UNSUPPORTED'));
});
