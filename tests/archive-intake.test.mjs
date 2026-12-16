import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {plan, diff, commitBatch} from '../tools/ci/archive-intake.mjs';

function unit(i, size=1) {
  return {status:'approved',branch:'unit-'+i,review:'R'+i,head:String(i),
    changes:Array.from({length:size},(_,j)=>({name:j?'archive/assets/images/'+i+'/'+j+'.svg':'archive/exams/test/'+i+'.js',
      before:null,after:'100644 '+String(i).padStart(40,'0')}))};
}
test('250 sources drain without loss at most 2 batches per submission',()=>{
  let items=Array.from({length:250},(_,i)=>unit(i));
  const sent=new Set();
  for(let i=0;i<5;i++){
    const {ready,pending}=plan(items,new Map());
    assert.equal(ready.length,2);
    for(const b of ready){
      assert.equal(b.sets,25);
      b.sources.forEach(s=>sent.add(s.branch));
    }
    items=items.filter(i=>pending.includes(i.branch));
  }
  assert.equal(sent.size,250);
  assert.equal(plan([unit(1)],new Map(),new Set(),2).ready.length,0);
  assert.equal(plan([unit(1)],new Map(),new Set(),0,true).pending.length,1);
});
test('one exam never splits, partial conflicts and missing review are held',()=>{
  const a=unit(1,501),b=unit(2),c=unit(3);
  const p=plan([a,b,b,c,{...unit(4),review:''}],new Map([[c.changes[0].name,'different']]));
  assert.deepEqual(p.ready.map(i=>i.files.length),[501,1]);
  assert.equal(p.held.length,3);
  assert.equal(plan([b],new Map(),new Set([b.changes[0].name])).held.length,1);
  assert.equal(plan([a],new Map(a.changes.map(c=>[c.name,c.after]))).identical.length,1);
  const executable=unit(9);executable.changes[0].after='100755 bad';
  assert.equal(plan([executable],new Map()).held.length,1);
});
test('real Git deletion, rename and new blobs, original index preserved',t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'intake-fixture-'));
  const cwd=process.cwd();
  t.after(()=>{process.chdir(cwd);fs.rmSync(dir,{recursive:true,force:true});});
  process.chdir(dir);
  const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
  git('init','-q');git('config','user.name','Test');git('config','user.email','test@example.org');
  fs.mkdirSync('archive/exams',{recursive:true});
  fs.writeFileSync('archive/exams/a.js','a');
  git('add','.');git('commit','-qm','base');
  const base=git('rev-parse','HEAD');
  git('mv','archive/exams/a.js','archive/exams/한 글.js');
  git('commit','-qm','rename');
  const tip=git('rev-parse','HEAD');
  git('checkout','-q',base);
  const out=commitBatch(base,diff(base,tip));
  assert.equal(git('rev-parse',out+'^{tree}'),git('rev-parse',tip+'^{tree}'));
  assert.equal(git('status','--porcelain'),'');
});
test('withheld entries and both sides of conflicting edits cannot be submitted',()=>{
  const a=unit(1), b=unit(2);
  b.changes[0].name=a.changes[0].name;
  const result=plan([a,b,{...unit(3),status:'hold'},unit(4)],new Map());
  assert.equal(result.held.length,3);
  assert.deepEqual(result.ready[0].sources.map(s=>s.branch),['unit-4']);
});
