import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

test('clock lint distinguishes static checks from Archive render and rejects malformed input',()=>{
  const root=fileURLToPath(new URL('../',import.meta.url));
  const lint=path.join(root,'archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs');
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'clock-lint-'));
  try{
    const file=path.join(dir,'plan.json');
    const plan={capability:'analog-clock-figure-v1',clock:{hour:8,minute:20,pClockDegrees:22,names:{center:'O',hour:'A',minute:'B',p:'P'}}};
    const run=(shallow,p)=>{
      fs.writeFileSync(file,JSON.stringify(p));
      const proc=spawnSync(process.execPath,[lint,...(shallow?['--shallow']:[]),'--json',file],{cwd:root,encoding:'utf8',timeout:30000});
      assert.equal(proc.error,undefined);
      return {status:proc.status,row:JSON.parse(proc.stdout.trim())};
    };
    const shallow=run(true,plan);assert.equal(shallow.status,0);assert.equal(shallow.row.note,'CLOCK_MODEL_ONLY; ARCHIVE_RENDER_NOT_RUN');
    const deep=run(false,plan);assert.equal(deep.status,0);assert.equal(deep.row.note,'STATIC_VERIFIED; ARCHIVE_RENDER_NOT_RUN');
    const problem=run(false,{...plan,figureRole:'problem'});assert.equal(problem.status,0);assert.equal(problem.row.note,'STATIC_VERIFIED; ARCHIVE_RENDER_NOT_RUN');
    const badRole=run(true,{...plan,figureRole:'unknown'});assert.equal(badRole.status,1);assert.equal(badRole.row.code,'INVALID_FIGURE_ROLE');
    const badPaint=run(true,{...plan,keepProblemColor:'yes'});assert.equal(badPaint.status,1);assert.equal(badPaint.row.code,'INVALID_KEEP_PROBLEM_COLOR');
    const bad=run(true,{...plan,clock:{...plan.clock,minute:60}});assert.equal(bad.status,1);assert.equal(bad.row.code,'CLOCK_TIME_INVALID');
  }finally{
    const actual=fs.realpathSync(dir),parent=fs.realpathSync(os.tmpdir());
    if(path.dirname(actual)!==parent||!path.basename(actual).startsWith('clock-lint-'))throw Error('CLOCK_TEST_TEMP_PATH_INVALID');
    fs.rmSync(actual,{recursive:true});
  }
});
