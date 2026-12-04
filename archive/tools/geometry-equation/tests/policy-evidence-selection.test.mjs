import test from 'node:test';
import assert from 'node:assert/strict';
import {selectSolutionImageScale,phoneMinimumBaseFontPx} from '../production/construction-archive-capture-v1.mjs';
import {requestedProfileTypographyPolicy} from '../production/display-envelope.mjs';

// 2026-12-02 batch-023, q24: the measured 1208x543 source and the two recorded image rectangles.
const intrinsicSvg={width:1208,height:543};
const measurements=new Map([
  [undefined,{width:298.140625,height:134.015625}],
  [94,{width:297.15625,height:133.578125}],
]);
function derive(row,scaled){
  const observation={status:'PASS',synthetic:false,runtime:'playwright-chromium',profiles:[{status:'PASS',sizeClass:'full',imageRect:{x:0,y:0,...row},naturalWidth:1208,naturalHeight:543}]};
  return requestedProfileTypographyPolicy({requestedSizeClass:'full',intrinsicSvg,observation,fontFloorCssPx:11,...(scaled?{minimumBaseFontPx:phoneMinimumBaseFontPx(1208)}:{})});
}
test('policy selection restores the evidence for the default when the tried scale is smaller',async()=>{
  let evidence;
  const measure=async scale=>{evidence=scale;return measurements.get(scale);};
  const defaultPolicy=derive(await measure(undefined),false);
  const result=await selectSolutionImageScale({defaultPolicy,scales:[94],derivePolicy:async scale=>derive(await measure(scale),true),restoreEvidence:measure});
  assert.equal(result.scale,undefined);
  assert.equal(evidence,undefined);
  assert.deepEqual(result.policy,derive(measurements.get(evidence),false));
  assert.equal(result.policy.displayTextBelow11px,true);
  assert.ok(result.policy.displayedFontPx<8);
});
test('policy selection restores the selected evidence after a later rejected candidate',async()=>{
  let evidence;
  const measure=async scale=>{evidence=scale;return scale;};
  const defaultPolicy={displayTextBelow11px:true,displayScale:.1};
  const result=await selectSolutionImageScale({defaultPolicy,scales:[90,95],derivePolicy:async scale=>{await measure(scale);if(scale===95)throw Error('domain');return {displayTextBelow11px:true,displayScale:.2};},restoreEvidence:measure});
  assert.equal(result.scale,90);
  assert.equal(evidence,90);
});
