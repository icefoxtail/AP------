import test from 'node:test';
import assert from 'node:assert/strict';
import {checkClockPlan,FIGURE_CAPABILITY,buildClockStaticCandidate,clockLabelSpec,composeClockFigure} from '../archive/tools/geometry-equation/production/clock-figure-v1.mjs';
import {clockStaticSvg} from '../archive/tools/geometry-equation/production/clock-static-v1.mjs';
import {auditClockStatic} from '../archive/tools/geometry-equation/production/clock-static-audit-v1.mjs';
import {assetIdentity} from '../archive/tools/geometry-equation/production/contracts.mjs';
import {closeWorkers} from '../archive/tools/geometry-equation/production/worker.mjs';
import {monoSvg} from '../archive/tools/geometry-equation/production/problem-mono.mjs';

// Requires the normal geometry-engine runtime and its locked font; no browser.
test('clock static candidate ties final glyphs and geometry to the supplied time',async()=>{
  const clock={hour:8,minute:20,pClockDegrees:22,names:{center:'O',hour:'A',minute:'B',p:'P'}};
  const plan={capability:FIGURE_CAPABILITY,clock},identity=assetIdentity('clock-test|6','PROBLEM_VISUAL','decisive-relation');
  try{
    const built=await buildClockStaticCandidate(plan,identity,20);
    assert.equal(built.status,'STATIC_VERIFIED');assert.equal(built.productionAuthorized,false);
    const policy={baseFontPx:20,displayScale:.5};
    const invalid=await composeClockFigure({plan,model:{},identity,typographyPolicy:policy});
    assert.equal(invalid.status,'CLOCK_MODEL_MISMATCH');assert.equal(invalid.svg,null);
    // An explicitly failing browser stub proves no static PASS bypasses rendered-layout checking.
    const noPage={newPage:async()=>{throw Error('TEST_BROWSER_UNAVAILABLE');}};
    const noLayout=await composeClockFigure({plan,model:checkClockPlan(plan),identity,typographyPolicy:policy,browser:noPage});
    assert.equal(noLayout.status,'CLOCK_COMPOSE_ERROR');assert.equal(noLayout.svg,null);assert.equal(noLayout.productionAuthorized,false);
    const {svg,fragments}=clockStaticSvg(checkClockPlan(plan),identity,20);
    assert.equal(monoSvg(svg),svg,'problem paint pass must preserve already audited bytes');
    const f=fragments['clock-numeral-12'].svg;
    const damaged=f.replace(/(<path data-c="[^"]+" d=")[^"]+("[^>]*>)/u,'$1M0 0$2');
    const end=svg.lastIndexOf('</svg>');
    const nominal=id=>{
      const item=clockLabelSpec(checkClockPlan(plan)).find(x=>x.id===id),frag=fragments[id];
      const pos=`${item.point[0]-frag.intrinsic.width/2} ${item.point[1]-frag.intrinsic.height/2}`;
      return svg.replace(new RegExp(`(<g id="${id}"[^>]* transform=")translate\\([^"]+\\)(")`,'u'),(_,a,b)=>`${a}translate(${pos})${b}`);
    };
    const cases=[
      ['numeric',svg.replace(/(<line id="clock-hour-hand"[^>]* x2=")[^"]+/u,(_,prefix)=>prefix+'250'),'CLOCK_LINE:hour-hand'],
      ['glyph',svg.replace(f,damaged),'ACTUAL_GLYPH_TREE_MISMATCH:clock-numeral-12'],
      ['numeric',svg.replace(/<line id="clock-tick-4"[^>]*\/>/u,''),'CLOCK_ROLE_INVENTORY'],
      ['numeric',svg.replace('viewBox="0 0 500 440"','viewBox="0 0 1 1"'),'CLOCK_ROOT'],
      ['numeric',svg.slice(0,end)+'<text>65</text>'+svg.slice(end),'CLOCK_RAW_TEXT'],
      ['numeric',nominal('clock-numeral-4'),'CLOCK_LABEL_LINE_COLLISION:clock-numeral-4:minute-hand'],
      ['numeric',nominal('clock-label-center'),'CLOCK_LABEL_LINE_COLLISION:clock-label-center:minute-hand']
    ];
    for(const [observer,bad,code] of cases){
      assert.notEqual(bad,svg,'mutation must apply');
      const observed=await auditClockStatic(clock,bad,fragments,20);
      assert.equal(observed.status,'FAIL');assert.ok(observed[observer].errors.includes(code),JSON.stringify(observed));
    }
  }finally{await closeWorkers();}
});
