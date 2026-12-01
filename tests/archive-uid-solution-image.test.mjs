import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import scanner from '../archive/tools/collect-svg-accessibility-source-index.cjs';

test('image-only registrations retain UID, source hashes, ordering and the final revision', t => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'uid-image-'));
  t.after(() => fs.rmSync(tmp,{recursive:true,force:true}));
  const root = path.join(tmp,'repo'), cache = path.join(tmp,'cache');
  fs.mkdirSync(root);
  const git = (...args) => execFileSync('git',args,{cwd:root,stdio:'pipe'});
  function write(file,text) {
    const out=path.join(root,file);
    fs.mkdirSync(path.dirname(out),{recursive:true}); fs.writeFileSync(out,text);
  }
  function commit(label) { git('add','-A'); git('-c','user.name=Fixture','-c','user.email=test@local','commit','-qm',label); }
  const rows = [1,2].map(i=>({id:i,solution:'unchanged',solutionImage:'assets/a.svg'}));
  const save = () => write('archive/exams/exam.js','window.questionBank='+JSON.stringify(rows));
  const identity = rows.map(q=>({sourceArchiveFile:'exam.js',sourceOrdinal:q.id,questionUid:'fixture-'+q.id}));
  const saveIdentity = () => write('archive/data/question_identity_map.json', JSON.stringify({records:identity}));
  const collect = pilot => scanner.collectSvgAccessibilitySourceIndex({repoRoot:root,uidSolutionImages:pilot});
  let report;
  const pilot = {cache,mode:'shadow',report:value=>{report=value;}};
  git('init','-q');
  write('.gitignore','archive/data/ignored-output/\n*.scratch.js\n');
  for (const name of ['a','b','c']) write('archive/assets/'+name+'.svg','<svg/>');
  save(); saveIdentity(); commit('baseline'); collect(pilot);
  assert.equal(report.mode,'full');
  write('archive/data/ignored-output/cache.json','{}');
  for (const [i,img] of [[0,'b'],[1,'c'],[0,'c']]) {
    rows[i].solutionImage='assets/'+img+'.svg'; save(); commit('edit');
  }
  assert.deepEqual(collect(pilot),collect());
  assert.equal(report.mode,'shadow');
  assert.deepEqual(report.changes.map(c=>[c.questionUid,c.previous,c.current]),
    [['fixture-1','assets/a.svg','assets/c.svg'],['fixture-2','assets/a.svg','assets/c.svg']]);
  assert.deepEqual(report.revisions.map(r=>r.changes[0].questionUid),['fixture-1','fixture-2','fixture-1']);
  write('archive/assets/c.svg','<svg><title>Updated</title></svg>'); commit('replace SVG bytes');
  assert.deepEqual(collect(pilot),collect());
  assert.equal(report.sourceFilesRescanned,0);
  assert.deepEqual(report.changedSvgFiles,['archive/assets/c.svg']);
  rows[0].solutionImage='assets/b.svg'; save(); commit('next edit');
  assert.deepEqual(collect({...pilot,mode:'incremental'}),collect());
  assert.equal(report.mode,'incremental');
  rows[0].solutionImage='assets/missing.svg'; save(); commit('missing asset');
  assert.throws(()=>collect(pilot),/UID_SOLUTION_IMAGE_MISSING:fixture-1/);
  rows[0].solutionImage='assets/c.svg'; rows[0].solution='text change'; save(); commit('mixed');
  collect(pilot); assert.equal(report.mode,'full');
  identity.push({...identity[0]}); saveIdentity(); commit('ambiguous identity');
  collect(pilot); rows[0].solutionImage='assets/b.svg'; save(); commit('image with ambiguous uid');
  collect(pilot); assert.equal(report.mode,'full');
  rows.reverse(); save(); commit('reorder'); collect(pilot); assert.equal(report.mode,'full');
  write('archive/exams/extra.scratch.js','window.questionBank=[]');
  collect(pilot); assert.equal(report.reason,'working-tree-inputs');
  fs.unlinkSync(path.join(root,'archive/exams/extra.scratch.js'));
  fs.writeFileSync(cache,'broken'); assert.deepEqual(collect(pilot),collect()); assert.equal(report.mode,'full');
});
