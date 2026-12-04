// Problem figures are black and grey; lines are told apart by dash and width, regions by grey and hatching (production/problem-mono.mjs, 2026-11-29).
import test from 'node:test';import assert from 'node:assert/strict';import crypto from 'node:crypto';
import {monoSvg,monoComposed,isProblemFigure,splitRoleFields,wantsMono,isChromatic,DASH_CYCLE,DASHED_MIN_WIDTH,INK} from '../production/problem-mono.mjs';

const curves=(...specs)=>`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="#fff"/>`
  +`<line id="x-axis" data-role="axis" stroke="#111" stroke-width="1.2" x1="0" y1="50" x2="200" y2="50"/>`
  +specs.map(([id,color,width,extra=''])=>`<polyline id="${id}" data-role="curve" stroke="${color}" stroke-width="${width}" fill="none" points="0,0 10,10"${extra}/>`).join('')+'</svg>';
const tagOf=(svg,id)=>svg.match(new RegExp(`<[a-z]+ id="${id}"[^>]*>`))[0];
const dashOf=(svg,id)=>/stroke-dasharray="([^"]*)"/.exec(tagOf(svg,id))?.[1]??null;

test('coloured curves become ink and take solid, long dash, dash-dot in turn (heaviest first)',()=>{
  const out=monoSvg(curves(['g','#b85c00',1.7],['f','#1f5fa8',2.1],['h','#2e7d32',1.7]));
  for(const id of ['f','g','h'])assert.match(tagOf(out,id),/stroke="#111"/);
  assert.equal(dashOf(out,'f'),null);
  assert.equal(dashOf(out,'g'),DASH_CYCLE[1]);
  assert.equal(dashOf(out,'h'),DASH_CYCLE[2]);
  assert.doesNotMatch(out,/#1f5fa8|#b85c00|#2e7d32/);
  assert.equal(monoSvg(out),out,'idempotent');
});

test('an ink curve already drawn solid pushes the first coloured curve to the long dash; an authored dash is kept',()=>{
  const out=monoSvg(curves(['f','#111',2.1],['g','#1f5fa8',2.1],['a','#b85c00',1.0,' stroke-dasharray="5 4"']));
  assert.equal(dashOf(out,'f'),null);
  assert.equal(dashOf(out,'g'),DASH_CYCLE[1]);
  assert.equal(dashOf(out,'a'),'5 4');
});

test('a standard black curve and five coloured curves keep six distinct line styles',()=>{
  const out=monoSvg(curves(
    ['original','black',2], ['blue','#1f5fa8',2], ['warm','#b85c00',2],
    ['green','#2e7d32',2], ['violet','#6b46b3',2], ['rose','#b8325f',2],
  ));
  const ids=['original','blue','warm','green','violet','rose'];
  const lineStyles=ids.map(id=>dashOf(out,id));
  assert.equal(lineStyles[0],null);
  assert.equal(new Set(lineStyles).size,ids.length);
});

test('a thin coloured line that gets a dash is widened for phone screens; the same colour is the same line style everywhere (legend swatch)',()=>{
  const out=monoSvg(curves(['f','#1f5fa8',2.1],['g','#b85c00',0.8],['legend-g','#b85c00',0.8]));
  assert.match(tagOf(out,'g'),new RegExp(`stroke-width="${DASHED_MIN_WIDTH}"`));
  assert.equal(dashOf(out,'g'),dashOf(out,'legend-g'));
});

test('light coloured regions become grey, the second one hatched; text and filled points become ink; greys stay',()=>{
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100">'
    +'<polygon id="r1" fill="#7fa6e8" fill-opacity="0.32" points="0,0 1,1 0,1"/><polygon id="r2" fill="#f2a65a" opacity="0.42" points="0,0 1,1 0,1"/>'
    +'<circle id="p" fill="#1f5fa8" stroke="#1f5fa8" r="3"/><text id="t" fill="#b8325f">A</text><g id="l" color="#6b46b3"><path fill="currentColor" d="M0 0"/></g>'
    +'<line id="grid" stroke="#ddd" x1="0" y1="0" x2="1" y2="1"/></svg>';
  const out=monoSvg(svg);
  assert.match(tagOf(out,'r1'),/fill="#cfcfcf"[^>]*fill-opacity="0.32"/);
  assert.match(tagOf(out,'r2'),/fill="url\(#apm-mono-hatch-1\)"/);
  assert.match(out,/<pattern id="apm-mono-hatch-1"/);
  assert.match(tagOf(out,'p'),/fill="#111"/);
  assert.match(tagOf(out,'t'),/fill="#111"/);
  assert.match(tagOf(out,'l'),/color="#111"/);
  assert.match(tagOf(out,'grid'),/stroke="#ddd"/);
  assert.ok(!isChromatic('#555')&&isChromatic('#205d9c')&&isChromatic('#586574'));
});

test('composite panels are made mono one by one and the lineage hashes are those of the new bytes',()=>{
  const sha=b=>'sha256:'+crypto.createHash('sha256').update(b).digest('hex');
  const panel=Buffer.from(curves(['f','#1f5fa8',2.1],['g','#266f73',1.7]),'utf8');
  const old=sha(panel),repair={candidateSvgSha256:old,repairOutput:{candidateSvgSha256:old},audit:{candidateSvgSha256:old}};
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><image id="p1-panel" data-panel="1" data-panel-svg-sha="${old}" width="10" height="10" href="data:image/svg+xml;base64,${panel.toString('base64')}"/></svg>`;
  const input={schemaVersion:'composite-candidate-svg-v1',status:'COMPOSED',svg,lineage:{svgSha256:sha(Buffer.from(svg)),panelSvgSha256s:[old]},panels:[{lineage:{svgSha256:old},layoutRepairs:[repair]}]};
  const out=monoComposed(input);
  const inner=Buffer.from(/base64,([A-Za-z0-9+/=]+)/.exec(out.svg)[1],'base64');
  assert.doesNotMatch(inner.toString(),/#1f5fa8|#266f73/);
  assert.equal(out.lineage.panelSvgSha256s[0],sha(inner));
  assert.equal(out.panels[0].lineage.svgSha256,sha(inner));
  assert.match(out.svg,new RegExp(`data-panel-svg-sha="${sha(inner)}"`));
  assert.equal(out.lineage.svgSha256,sha(Buffer.from(out.svg,'utf8')));
  assert.deepEqual(out.panels[0].layoutRepairs,[repair],'audited repair binding must not be rewritten');
  assert.equal(out.panels[0].layoutRepairs[0].candidateSvgSha256,old);
  assert.notEqual(old,sha(inner));
  assert.equal(input.panels[0].lineage.svgSha256,old,'input remains unchanged');
  const wrong='sha256:'+'0'.repeat(64);
  assert.throws(()=>monoComposed({...input,lineage:{...input.lineage,panelSvgSha256s:[wrong]}}),/MONO_COMPOSITE_PANEL_LINEAGE_INVALID/);
  assert.throws(()=>monoComposed({...input,panels:[{lineage:{svgSha256:wrong}}]}),/MONO_COMPOSITE_PANEL_LINEAGE_INVALID/);
  const badAttr=svg.replace(old,wrong);
  assert.throws(()=>monoComposed({...input,svg:badAttr,lineage:{...input.lineage,svgSha256:sha(badAttr)}}),/MONO_COMPOSITE_PANEL_LINEAGE_INVALID/);
  const badBytes=svg.replace(panel.toString('base64'),Buffer.from('<svg/>').toString('base64'));
  assert.throws(()=>monoComposed({...input,svg:badBytes,lineage:{...input.lineage,svgSha256:sha(badBytes)}}),/MONO_COMPOSITE_PANEL_LINEAGE_INVALID/);
  for(const broken of [svg.replace('data-panel="1"','data-panel="2"'),svg.replace(` data-panel-svg-sha="${old}"`,''),svg.replace('id="p1-panel"','id="other"')])
    assert.throws(()=>monoComposed({...input,svg:broken,lineage:{...input.lineage,svgSha256:sha(broken)}}),/MONO_COMPOSITE_PANEL_(?:LINEAGE|COUNT)_INVALID/);
  assert.throws(()=>monoComposed({...input,lineage:{...input.lineage,linkedDetailSha256:wrong}}),/MONO_COMPOSITE_LINKED_DETAIL_UNSUPPORTED/);
  assert.throws(()=>monoComposed({...input,layout:{linkedExpLogDetail:{}}}),/MONO_COMPOSITE_LINKED_DETAIL_UNSUPPORTED/);
  assert.throws(()=>monoComposed({...input,svg:svg+' ',lineage:input.lineage}),/MONO_COMPOSITE_LINEAGE_INVALID/);
  assert.throws(()=>monoComposed({...input,panels:[]}),/MONO_COMPOSITE_LINEAGE_INVALID/);
  const second=Buffer.from(curves(['z','#b85c00',2]),'utf8'),secondSha=sha(second);
  const twoSvg=svg.replace('</svg>',`<image id="p2-panel" data-panel="2" data-panel-svg-sha="${secondSha}" href="data:image/svg+xml;base64,${second.toString('base64')}"/></svg>`);
  const two=monoComposed({...input,svg:twoSvg,lineage:{svgSha256:sha(twoSvg),panelSvgSha256s:[old,secondSha]},panels:[input.panels[0],{lineage:{svgSha256:secondSha},layoutRepairs:[]}]});
  const embedded=[...two.svg.matchAll(/href="data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)"/g)].map(m=>sha(Buffer.from(m[1],'base64')));
  assert.deepEqual(two.lineage.panelSvgSha256s,embedded);
  assert.deepEqual(two.panels.map(p=>p.lineage.svgSha256),embedded);
  const failed={status:'LAYOUT_INVENTORY_INCOMPLETE',svg:'x'};
  assert.equal(monoComposed(failed),failed);
});

test('which figure is a problem figure, and the one exception',()=>{
  assert.equal(isProblemFigure({name:'15_신흥중_2학기_기말_중3_유사-q10-problem'}),true);
  assert.equal(isProblemFigure({name:'q14-problem-v2'}),true);
  assert.equal(isProblemFigure({name:'q10-solution'}),false);
  assert.equal(isProblemFigure({name:'problems-x'}),false);
  assert.equal(isProblemFigure({name:'figure',planPath:'plans/q10-problem.plan.json'}),true);
  assert.equal(isProblemFigure({name:'q10',planPath:String.raw`C:\plans\q10-problem.plan.json`}),true);
  assert.equal(isProblemFigure({name:'q10',planPath:'only-problem/q10-solution.plan.json'}),false);
  assert.equal(isProblemFigure({name:'q10-solution',planPath:'plans/q10-problem.plan.json'}),false);
  assert.equal(isProblemFigure({item:{figureRole:'solution'},planPath:'plans/q10-problem.plan.json'}),false);
  assert.equal(isProblemFigure({plan:{figureRole:'solution'},name:'q1-problem'}),false);
  assert.equal(isProblemFigure({item:{figureRole:'problem'},name:'figure'}),true);
  assert.throws(()=>isProblemFigure({plan:{figureRole:'PROBLEM'}}),/INVALID_FIGURE_ROLE/);
  const {plan,role}=splitRoleFields({capability:'x',figureRole:'problem',keepProblemColor:true});
  assert.deepEqual(plan,{capability:'x'});
  assert.equal(wantsMono({plan,role,name:'figure'}),false);
  assert.equal(wantsMono({plan:{},role:{},name:'q3-problem'}),true);
  assert.equal(wantsMono({plan:{},role:{},name:'figure',planPath:'plans/q3-problem.plan.json'}),true);
  assert.throws(()=>splitRoleFields({keepProblemColor:'yes'}),/INVALID_KEEP_PROBLEM_COLOR/);
  assert.equal(INK,'#111');
});
