import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

test('problem image dispatcher validates the clock before starting a browser',()=>{
  const root=fileURLToPath(new URL('../',import.meta.url));
  const script=path.join(root,'archive/tools/geometry-equation/production/render-problem-figures.mjs');
  const sourcePath='archive/exams/similar/middle/m3/2final/26_왕운중_2학기_기말_중3_유사1.js';
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'clock-problem-route-'));
  try{
    const out=path.join(dir,'out'),configPath=path.join(dir,'config.json');
    const clock={hour:8,minute:60,pClockDegrees:22,names:{center:'O',hour:'A',minute:'B',p:'P'}};
    const config={sourcePath,questionId:6,figures:[{slot:'image',plan:{capability:'analog-clock-figure-v1',clock},typography:{baseFontPx:20,displayScale:.5}}]};
    const run=()=>{fs.writeFileSync(configPath,JSON.stringify(config));return spawnSync(process.execPath,[script,configPath,out],{cwd:root,encoding:'utf8',timeout:60000});};
    const invalid=run();assert.equal(invalid.error,undefined);assert.equal(invalid.status,1);assert.match(invalid.stderr,/CLOCK_TIME_INVALID/);assert.equal(fs.existsSync(out),false);
    // A valid model without typography stops after the role and clock checks, before browser launch.
    config.figures[0].plan.clock.minute=20;
    delete config.figures[0].typography;
    for (const role of [undefined,'problem']) {
      if (role === undefined) delete config.figures[0].plan.figureRole;
      else config.figures[0].plan.figureRole=role;
      const valid=run();assert.equal(valid.status,1);assert.match(valid.stderr,/Typography is required/);assert.equal(fs.existsSync(out),false);
    }
    for (const role of ['solution','nonsense']) {
      config.figures[0].plan.figureRole=role;
      const badRole=run();assert.equal(badRole.status,1);assert.match(badRole.stderr,/CLOCK_PROBLEM_ROLE_INVALID/);assert.equal(fs.existsSync(out),false);
    }
    config.figures[0].plan={capability:'unknown-clock-kind'};
    const unsupported=run();assert.equal(unsupported.error,undefined);assert.equal(unsupported.status,1);assert.match(unsupported.stderr,/Unsupported problem figure plan/);assert.equal(fs.existsSync(out),false);
  }finally{
    const actual=fs.realpathSync(dir),parent=fs.realpathSync(os.tmpdir());
    if(path.dirname(actual)!==parent||!path.basename(actual).startsWith('clock-problem-route-'))throw Error('CLOCK_TEST_TEMP_PATH_INVALID');
    fs.rmSync(actual,{recursive:true});
  }
});
