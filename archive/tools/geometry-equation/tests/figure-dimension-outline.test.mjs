import assert from 'node:assert/strict';
import test from 'node:test';
import {selectDimensionOutline} from '../production/dimension-figure-boundary.mjs';

const edge = (a, b) => ({id: a+b, refs:[a,b]});
const contour = [edge('B','C'), edge('A','B'), edge('D','C'), edge('A','D')];
const plan = {displaySegments:contour, planeMarks:{}};
test('one simple visible perimeter can be reused for every automatic exterior dimension', () => {
  const result = selectDimensionOutline(plan, {}, true);
  assert.equal(result.declared,false);
  assert.deepEqual(new Set(result.loop),new Set(['A','B','C','D']));
});
test('internal, dashed, extra curved, duplicated and disconnected contours require an explicit outline', () => {
  const triangle = [edge('F','G'),edge('G','H'),edge('H','F')];
  for (const invalid of [
    {...plan,displaySegments:[...contour,edge('B','D')]},
    {...plan,displaySegments:contour.slice(0,3)},
    {...plan,displaySegments:[{...contour[0],dashed:true},...contour.slice(1)]},
    {...plan,displaySegments:[...contour,...triangle]},
    {...plan,displaySegments:[...contour,contour[0]]},
    {...plan,planeMarks:{arcs:[{id:'arc'}]}}
  ]) assert.equal(selectDimensionOutline(invalid,{},true),null);
  assert.equal(selectDimensionOutline(plan,{circles:{k:{}}},true),null);
  assert.equal(selectDimensionOutline(plan,{lines:{l:{}}},true),null);
  assert.equal(selectDimensionOutline(plan,{},false),null);
});
test('an author can identify the perimeter once when interior scaffolding is visible', () => {
  const loop=['D','C','B','A'];
  const input={...plan,displaySegments:[...contour,edge('A','C')],planeMarks:{dimensionBoundary:loop}};
  assert.deepEqual(selectDimensionOutline(input,{},false),{loop,declared:true});
});

import {resolveDimensionSides} from '../production/plane-marks.mjs';
const points = {
  A:{approximation:[0,2]}, B:{approximation:[0,0]}, C:{approximation:[4,0]},
  D:{approximation:[4,2]}, H:{approximation:[1,0]}
};
const label = (id,from,to,side='AUTO',style='CURVE') => ({id,from,to,side,style,label:id});
test('shared perimeter keeps top, bottom, left, and right exterior, and leaves a diagonal on its own side', () => {
  const input = {
    displaySegments:[...contour,edge('A','C')],
    planeMarks:{dimensionBoundary:['D','C','B','A'],dimensions:[
      label('top','D','A'),label('entire','C','B'),label('partial','B','H'),
      label('west','A','B'),label('east','C','D'),label('interior','A','C','RIGHT','INLINE')
    ]}
  };
  const rows=resolveDimensionSides(input,points,{}).planeMarks.dimensions;
  assert.deepEqual(rows.map(r=>r.side),['ABOVE','BELOW','BELOW','LEFT','RIGHT','RIGHT']);
  assert.ok(rows.slice(0,5).every(row=>Array.isArray(row.boundaryLoop)));
  assert.deepEqual(rows.at(-1),input.planeMarks.dimensions.at(-1));
  assert.equal(input.planeMarks.dimensions[0].side,'AUTO');
});
test('default automatically acquires a provable perimeter for automatic dimensions only', () => {
  const rows=[label('top','D','A'),label('old','A','B','RIGHT','BAR')];
  const resolved=resolveDimensionSides({...plan,planeMarks:{dimensions:rows}},points,{}).planeMarks.dimensions;
  assert.equal(resolved[0].side,'ABOVE');
  assert.equal(resolved[0].boundaryLoop.length,4);
  assert.equal(resolved[1],rows[1]);
});
test('explicitly inconsistent outer choice fails; invalid inferred contours retain ordinary auto placement', () => {
  const wrong={...plan,planeMarks:{dimensionBoundary:['A','B','C','D'],dimensions:[label('d','A','B','RIGHT')]}};
  assert.throws(()=>resolveDimensionSides(wrong,points,{}),/DIMENSION_BOUNDARY_SIDE_CONFLICT:d/);
  const crossed=[edge('A','C'),edge('C','D'),edge('D','B'),edge('B','A')];
  const result=resolveDimensionSides({displaySegments:crossed,planeMarks:{dimensions:[label('dia','A','C')]}},points,{});
  assert.equal(result.planeMarks.dimensions[0].boundaryLoop,undefined);
});

test('a split triangular perimeter retains its exterior dimension when its internal chords cross', () => {
  const points = Object.fromEntries(Object.entries({A:[0,0], B:[0,5], C:[12,0], D:[0,2.4], E:[3.2,0]})
    .map(([name,approximation]) => [name,{approximation}]));
  const segments = ['AD','DB','AE','EC','BC','DE','BE','CD'].map(pair => edge(...pair));
  const input = {displaySegments:segments,planeMarks:{dimensions:[label('inner','D','E'),label('outer','B','C')]}};
  const [inside,outside] = resolveDimensionSides(input,points,{}).planeMarks.dimensions;
  assert.equal(inside.boundaryLoop,undefined);
  assert.equal(outside.side,'ABOVE');
  assert.deepEqual(new Set(outside.boundaryLoop),new Set(['A','B','C','D','E']));
  const open={...input,displaySegments:segments.filter(segment=>segment.id!=='BC')};
  assert.equal(resolveDimensionSides(open,points,{}).planeMarks.dimensions[1].boundaryLoop,undefined);
});

test('polygon fill on drawn vertices preserves the exterior; a curved fill still requires author input', () => {
  const triangle={displaySegments:[edge('A','B'),edge('B','C'),edge('C','A')],planeMarks:{
    dimensions:[label('left','A','B')],regions:[{shapes:[{polygon:['A','B','C']}]}]
  }};
  const [dimension]=resolveDimensionSides(triangle,points,{}).planeMarks.dimensions;
  assert.equal(dimension.side,'LEFT');
  assert.deepEqual(new Set(dimension.boundaryLoop),new Set(['A','B','C']));
  triangle.planeMarks.regions[0].shapes=[{sector:{center:'A',from:'B',to:'C'}}];
  assert.equal(resolveDimensionSides(triangle,points,{}).planeMarks.dimensions[0].boundaryLoop,undefined);
});
