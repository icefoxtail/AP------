import test from 'node:test';
import assert from 'node:assert/strict';
import {settleCappedTreeSize} from '../production/tree-capped-size-settle.mjs';
const svg=(w,h)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"></svg>`;
const panel=(w=806,h=854,scale=1.8)=>({status:'COMPOSED',rowScale:scale,svg:svg(w,h),staticAudit:{status:'PASS'},renderedLayout:{status:'PASS'}});
const policy=(font=32)=>({baseFontPx:font,maximumBaseFontPx:32});
const fixture=()=>{
 const calls=[];const measured={policy:policy()},composed=panel();
 return {model:{kind:'TREE'},size:{width:804,height:854},measured,composed,calls,
 sizeOf:(_m,ctx)=>ctx.fontPx===32&&ctx.rowScale===1.8?{width:806,height:854}:{width:804,height:854},
 measure:async(size,suffix)=>{calls.push({size,suffix});return {policy:policy()};},
 compose:async(_m,extra)=>{calls.push(extra);return panel();}};
};
test('capped TREE remeasures its exact 806x854 SVG once and binds same audited composition',async()=>{
 const c=fixture(),r=await settleCappedTreeSize(c);assert.notEqual(r.measured,c.measured);assert.equal(r.composed.svg,svg(806,854));assert.equal(c.calls.length,2);assert.deepEqual(c.calls[0],{size:{width:806,height:854},suffix:'-tree-cap'});assert.deepEqual(c.calls[1],{minSize:{width:806,height:854},rowScale:1.8});
});
test('ordinary, non-TREE, uncapped, stable or unverified geometry is untouched',async()=>{
 for(const change of [{model:{kind:'NORMAL_CURVE'}},{measured:{policy:policy(31.8)}},{size:{width:806,height:854}},{composed:panel(808,854)},{composed:{...panel(),staticAudit:{status:'FAIL'}}}]){const c=fixture();Object.assign(c,change);const r=await settleCappedTreeSize(c);assert.equal(r.measured,c.measured);assert.equal(r.composed,c.composed);assert.equal(c.calls.length,0);}
});
test('changed cap, drifted SVG, failed new audit or row pitch keeps original mismatch fail-closed',async()=>{
 for(const mutation of ['cap','size','audit','pitch','throw']){
  const c=fixture();if(mutation==='cap')c.measure=async()=>({policy:policy(31.9)});if(mutation==='size')c.compose=async()=>panel(808,854);if(mutation==='audit')c.compose=async()=>({...panel(),renderedLayout:{status:'FAIL'}});if(mutation==='pitch')c.compose=async()=>panel(806,854,1.2);if(mutation==='throw')c.measure=async()=>{throw Error('FAIL')};
  const r=await settleCappedTreeSize(c);assert.equal(r.measured,c.measured);assert.equal(r.composed,c.composed);
 }
});
