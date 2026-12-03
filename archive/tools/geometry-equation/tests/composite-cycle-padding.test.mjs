import test from 'node:test';
import assert from 'node:assert/strict';
import {compositeCycleTarget,compositeCanvasSvg} from '../production/composite-cycle-padding.mjs';
const pair=(m,a)=>({measured:{width:548,height:m},actual:{width:548,height:a}});
for(const id of ['q13','q18'])test(`${id}: recorded 686→760→772→760 cycle targets only the last measured canvas`,()=>{
  assert.deepEqual(compositeCycleTarget([pair(686,760),pair(760,772),pair(772,760)]),{width:548,naturalHeight:760,height:772});
});
test('stable, divergent, three-cycle, width-changing and inverted pairs do not pad',()=>{
  for(const history of [[pair(686,760),pair(760,760)],[pair(686,760),pair(760,772),pair(772,784)],[pair(686,760),pair(760,772),pair(772,686)],[pair(686,760),pair(760,748),pair(748,760)], [pair(686,760),pair(760,772),{measured:{width:549,height:772},actual:{width:548,height:760}}]])assert.equal(compositeCycleTarget(history),null);
});
test('ordinary output is byte-identical; cycle canvas has exact viewport and preserves original body at origin',()=>{
  const names='<title id="visual-title">caption</title><desc id="visual-desc">desc</desc>',body='<g id="panel">unchanged</g>';
  const normal=compositeCanvasSvg({width:548,naturalHeight:760,height:760,accessibleNames:names,body});
  assert.equal(normal.svg,`<svg xmlns="http://www.w3.org/2000/svg" width="548" height="760" viewBox="0 0 548 760" role="img" aria-labelledby="visual-title visual-desc" data-composite="composite-panels-v1">${names}${body}</svg>`);
  const padded=compositeCanvasSvg({width:548,naturalHeight:760,height:772,accessibleNames:names,body});
  assert.equal(padded.natural,normal.svg);
  assert.match(padded.svg,/width="548" height="772" viewBox="0 0 548 772"/);
  assert.match(padded.svg,/<rect x="0" y="760" width="548" height="12" fill="#fff" data-role="cycle-padding"\/>/);
  assert.ok(padded.svg.includes(`<svg x="0" y="0" width="548" height="760" viewBox="0 0 548 760" overflow="hidden" data-role="natural-viewport">${body}</svg>`));
});
test('invalid or smaller canvas, non-integer sizes, and non-JSON geometry refuse',()=>{
  for(const x of [{width:548,naturalHeight:760,height:759},{width:548,naturalHeight:760,height:772.5},{width:0,naturalHeight:1,height:2},{width:548,naturalHeight:760,height:Infinity}])assert.throws(()=>compositeCanvasSvg({...x,accessibleNames:'',body:''}),/COMPOSITE_CYCLE_CANVAS_INVALID/);
});

test('only strictly audited two-normal-panel solution cycles are eligible',async()=>{
  const {recoverableNormalCompositeCycle}=await import('../production/composite-cycle-padding.mjs');
  const p=()=>({status:'COMPOSED',staticAudit:{status:'PASS'},renderedLayout:{status:'PASS'}}),good={status:'COMPOSED',renderedLayout:{status:'PASS'},panels:[p(),p()]},history=[pair(686,760),pair(760,772),pair(772,760)];
  assert.ok(recoverableNormalCompositeCycle({history,problem:false,normalPanels:true,composed:good}));
  assert.equal(recoverableNormalCompositeCycle({history,problem:true,normalPanels:true,composed:good}),null);
  assert.equal(recoverableNormalCompositeCycle({history,problem:false,normalPanels:false,composed:good}),null);
  assert.equal(recoverableNormalCompositeCycle({history,problem:false,normalPanels:true,composed:{...good,renderedLayout:{status:'FAIL'}}}),null);
  const bad=p();bad.staticAudit.status='FAIL';assert.equal(recoverableNormalCompositeCycle({history,problem:false,normalPanels:true,composed:{...good,panels:[bad,p()]}}),null);
  const scored=p();scored.renderedLayout.status='FAIL';assert.equal(recoverableNormalCompositeCycle({history,problem:false,normalPanels:true,composed:{...good,panels:[scored,p()]}}),null);
});
test('padded output requires same natural hash, exact measured root and passing fresh audits',async()=>{
  const {acceptsCompositeCyclePadding}=await import('../production/composite-cycle-padding.mjs');
  const p=()=>({status:'COMPOSED',staticAudit:{status:'PASS'},renderedLayout:{status:'PASS'}}),cycle={width:548,naturalHeight:760,height:772};
  const natural={status:'COMPOSED',renderedLayout:{status:'PASS'},panels:[p(),p()],lineage:{svgSha256:'sha256:original'}};
  const padded={status:'COMPOSED',renderedLayout:{status:'PASS'},panels:[p(),p()],lineage:{naturalSvgSha256:'sha256:original'},layout:{cyclePadding:{naturalHeight:760,height:772}},svg:'<svg width="548" height="772" viewBox="0 0 548 772"></svg>'};
  assert.equal(acceptsCompositeCyclePadding({cycle,natural,padded}),true);
  for(const broken of [{...padded,lineage:{naturalSvgSha256:'sha256:other'}},{...padded,svg:padded.svg.replace('0 0 548 772','0 0 548 760')},{...padded,renderedLayout:{status:'FAIL'}},{...padded,layout:{cyclePadding:{naturalHeight:750,height:772}}}])assert.equal(acceptsCompositeCyclePadding({cycle,natural,padded:broken}),false);
});

test('padded outer canvas remains subject to the same 640px display height limit',async()=>{
  const {compositeCanvasExceedsLimit}=await import('../production/composite-cycle-padding.mjs');
  assert.equal(compositeCanvasExceedsLimit(760,.84,640),false);
  assert.equal(compositeCanvasExceedsLimit(772,.84,640),true);
});

test('capture panel byte reader sees identical panels through the clipped viewport',async()=>{
  const {compositePanelBytes}=await import('../production/composite-candidate-svg-v1.mjs');
  const panels=['<svg width="2" height="2"/>','<svg width="3" height="3"/>'];
  const body=panels.map((p,i)=>`<image id="p${i+1}-panel" href="data:image/svg+xml;base64,${Buffer.from(p).toString('base64')}"/>`).join('');
  const {svg,natural}=compositeCanvasSvg({width:548,naturalHeight:760,height:772,accessibleNames:'',body});
  const extract=x=>compositePanelBytes(x).map(p=>({panel:p.panel,bytes:p.bytes.toString('utf8')}));
  assert.deepEqual(extract(svg),extract(natural));assert.deepEqual(extract(svg).map(p=>p.bytes),panels);
});

test('colored problem figures are ineligible even when mono paint is disabled',async()=>{
  const {splitRoleFields,wantsMono,isProblemFigure}=await import('../production/problem-mono.mjs');
  const {recoverableNormalCompositeCycle}=await import('../production/composite-cycle-padding.mjs');
  const {plan,role}=splitRoleFields({figureRole:'problem',keepProblemColor:true});
  const context={plan,role,item:{figureRole:'problem'},name:'sample-problem'};
  assert.equal(wantsMono(context),false);
  const problem=isProblemFigure({...context,plan:{...plan,...role}});
  const panel=()=>({status:'COMPOSED',staticAudit:{status:'PASS'},renderedLayout:{status:'PASS'}});
  assert.equal(recoverableNormalCompositeCycle({history:[pair(686,760),pair(760,772),pair(772,760)],problem,normalPanels:true,composed:{status:'COMPOSED',renderedLayout:{status:'PASS'},panels:[panel(),panel()]}}),null);
});

test('unknown roles fail closed; only established solution roles or names qualify',async()=>{
  const {isKnownSolutionFigure}=await import('../production/composite-cycle-padding.mjs');
  assert.equal(isKnownSolutionFigure({}),false);
  assert.equal(isKnownSolutionFigure({plan:{figureRole:'solution'}}),true);
  assert.equal(isKnownSolutionFigure({name:'exam-q13-solution'}),true);
  assert.equal(isKnownSolutionFigure({planPath:'q13-solution.plan.json'}),true);
  assert.equal(isKnownSolutionFigure({plan:{figureRole:'problem',keepProblemColor:true},name:'exam-q13-solution'}),false);
});
