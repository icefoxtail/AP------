import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {assetIdentity} from '../production/contracts.mjs';
import {solveSolidFigure,composeSolidFigurePanel} from '../production/solid-figure-v1.mjs';
const p=JSON.parse(fs.readFileSync(new URL('../ops/golden/item160spacelabelh/plan.json',import.meta.url),'utf8'));
const fake={async newPage(){throw new Error('BROWSER_NOT_STARTED')}};
const identity=assetIdentity('space-label-q8-fixture|8','SOLUTION_VISUAL','decisive-relation');
// The producer only reaches newPage after the independent final-SVG observer has passed.
for(const font of [20,21.4,22,26])test(`space foot H remains owned and clear at ${font}px without starting Chromium`,async()=>{
 const m=solveSolidFigure(p);
 await assert.rejects(composeSolidFigurePanel({plan:p,model:m,identity,typographyPolicy:{baseFontPx:font,displayScale:1,fontFloorCssPx:11},browser:fake}),/BROWSER_NOT_STARTED/);
});
