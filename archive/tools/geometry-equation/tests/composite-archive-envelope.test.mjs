import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compositeCaptionRow,composeCompositeWithArchiveEnvelope} from '../production/composite-candidate-svg-v1.mjs';

const size=(height,width=512)=>({width,height});
const svg=({width,height})=>`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"></svg>`;
const measure=(intrinsic,pass)=>({status:'MEASURED',intrinsic,policySha256:'profile-'+pass});
const composed=(measurement,intrinsic,captionRow,policySha=measurement.policySha256)=>({
  status:'COMPOSED',svg:svg(intrinsic),layout:{captionRow},lineage:{typographyPolicySha256:policySha},
});

test('Palma 09 caption feedback retains the measured 51-unit row and returns matching 512×766 bytes',async()=>{
  const observedMeasurements=[],rowFloors=[];
  // The q09 archive logs measured 752 -> 764 -> 766, but the old third composition shrank to 752.
  // With two panels, natural rows of 50 -> 51 -> 44 explain those 12, 2 and -14 px height changes.
  const needed=new Map([[752,46],[764,47],[766,43]]);
  const final=await composeCompositeWithArchiveEnvelope({
    initialIntrinsicSvg:size(752),
    measure:(intrinsic,pass)=>{observedMeasurements.push(intrinsic);return measure(intrinsic,pass);},
    compose:(measurement,floor)=>{
      rowFloors.push(floor);
      const row=compositeCaptionRow(needed.get(measurement.intrinsic.height),floor);
      return composed(measurement,size(664+2*row),row);
    },
  });
  assert.deepEqual(observedMeasurements,[size(752),size(764),size(766)]);
  assert.deepEqual(rowFloors,[44,50,51]);
  assert.equal(final.measured.policySha256,'profile-2');
  assert.equal(final.composed.lineage.typographyPolicySha256,'profile-2');
  assert.equal(final.composed.svg,svg(size(766)));
});

test('an already matching composite uses a single policy and returns unchanged bytes',async()=>{
  const initial=size(752),observed=measure(initial,0),candidate=composed(observed,initial,44);
  let passes=0;
  const final=await composeCompositeWithArchiveEnvelope({
    initialIntrinsicSvg:initial,
    measure:()=>{passes++;return observed;},
    compose:(_policy,row)=>{assert.equal(row,44);return candidate;},
  });
  assert.equal(passes,1);
  assert.equal(final.measured,observed);
  assert.equal(final.composed,candidate);
});

test('measurement follows actual width as well as height',async()=>{
  const requests=[];
  const actual=size(752,528);
  const result=await composeCompositeWithArchiveEnvelope({
    initialIntrinsicSvg:size(752),
    measure:(intrinsic,pass)=>{requests.push(intrinsic);return measure(intrinsic,pass);},
    compose:measurement=>composed(measurement,actual,44),
  });
  assert.deepEqual(requests,[size(752),actual]);
  assert.equal(result.composed.svg,svg(actual));
  assert.deepEqual(result.measured.intrinsic,actual);
});

test('a policy mismatch or size oscillation has no candidate eligible for capture',async()=>{
  const wrong=await composeCompositeWithArchiveEnvelope({
    initialIntrinsicSvg:size(752),measure,compose:measurement=>composed(measurement,size(752),44,'stale'),
  });
  assert.equal(wrong.composed.status,'COMPOSITE_ENVELOPE_POLICY_MISMATCH');
  assert.equal(wrong.composed.svg,undefined);
  const unstable=await composeCompositeWithArchiveEnvelope({
    initialIntrinsicSvg:size(752),measure,
    compose:measurement=>composed(measurement,size(measurement.intrinsic.height===752?766:752),44),
  });
  assert.equal(unstable.composed.status,'COMPOSITE_INTRINSIC_ENVELOPE_UNSTABLE');
  assert.equal(unstable.measured,null);
  assert.equal(unstable.composed.svg,undefined);
  assert.equal(unstable.composed.detail.attempts.length,3);
});

test('real composer and measure errors are carried through for the caller’s existing handling',async()=>{
  const refused={status:'COMPOSITE_PANEL_NOT_COMPOSED',detail:{panel:0,status:'LAYOUT_INVENTORY_INCOMPLETE'}};
  const composedFailure=await composeCompositeWithArchiveEnvelope({initialIntrinsicSvg:size(752),measure,compose:()=>refused});
  assert.equal(composedFailure.composed,refused);
  const missing={status:'ARCHIVE_PREFLIGHT_FAIL',detail:{message:'MEASUREMENT_NOT_PASS'}};
  const measureFailure=await composeCompositeWithArchiveEnvelope({
    initialIntrinsicSvg:size(752),measure:()=>missing,compose:()=>assert.fail('cannot compose without measurement'),
  });
  assert.equal(measureFailure.measured,missing);
  assert.equal(measureFailure.composed,null);
});
