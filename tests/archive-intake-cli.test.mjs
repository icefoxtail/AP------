import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

// Actual Git objects, fetch, temporary index and pushes. No network or GitHub credentials.
test('serialized submission is repeatable and does not publish stale or withheld versions',
  {skip:process.platform==='win32'},t=>{
    const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'intake-cli-'));
    t.after(()=>fs.rmSync(cwd,{recursive:true,force:true}));
    const bin=path.join(cwd,'bin');
    fs.mkdirSync(bin);
    const realGit=execFileSync('which',['git'],{encoding:'utf8'}).trim();
    const env={...process.env,PATH:bin+':'+process.env.PATH,REAL_GIT:realGit,GIT_CONFIG_GLOBAL:'/dev/null',GIT_CONFIG_NOSYSTEM:'1'};
    const run=(exe,args)=>execFileSync(exe,args,{cwd,encoding:'utf8',env,stdio:'pipe'}).trim();
    const git=(...args)=>run(realGit,args);
    const put=(file,data)=>fs.writeFileSync(path.join(cwd,file),data,{mode:file.startsWith('bin/') ? 0o755 : 0o644});
    put('bin/git',`#!/bin/sh
if [ "$1 $2" = "remote get-url" ]; then
  echo "https://github.com/icefoxtail/AP------.git"
else
  exec "$REAL_GIT" "$@"
fi
`);
    put('bin/gh',`#!/usr/bin/env node
const fs=require('node:fs'),{execFileSync}=require('node:child_process');
const args=process.argv.slice(2);
const endpoint=args.find(x=>x.startsWith('repos/')).split('AP------/')[1];
const method=args[args.indexOf('-X')+1];
const post=()=>JSON.parse(fs.readFileSync(0,'utf8'));
const result=x=>console.log(JSON.stringify(x));
const git=(...args)=>execFileSync(process.env.REAL_GIT,['--git-dir=remote.git',...args],{encoding:'utf8'}).trim();
if (endpoint.startsWith('actions/workflows/')) result({workflow_runs:[]});
else if(endpoint==='git/ref/heads/main') result({object:{sha:git('rev-parse','main')}});
else if(endpoint==='git/refs') fs.writeFileSync('lock',post().sha,{flag:'wx'});
else if(endpoint.startsWith('git/ref/heads/automation/')) result({object:{sha:fs.readFileSync('lock','utf8')}});
else if(endpoint.startsWith('git/refs/heads/automation/') && method==='DELETE') fs.unlinkSync('lock');
else if(endpoint.startsWith('pulls?')) result([JSON.parse(fs.readFileSync('prs'))]);
else if(endpoint==='pulls' && method==='POST') {
  const prs=JSON.parse(fs.readFileSync('prs'));
  const {head,base}=post();
  if(base!=='main'||!head.startsWith('archive-batch/')) throw Error('wrong destination');
  const pr={number:prs.length+1,head:{sha:git('rev-parse',head),ref:head},html_url:'local'};
  git('update-ref','refs/pull/'+pr.number+'/head',pr.head.sha);
  fs.writeFileSync('prs',JSON.stringify([...prs,pr]));
  result(pr);
} else throw Error(endpoint);
`);
    git('init','-q','-b','main');
    git('config','user.name','Fixture');git('config','user.email','test@example.org');
    git('commit','--allow-empty','-qm','base');
    const base=git('rev-parse','HEAD');
    git('init','--bare','-q','remote.git');git('remote','add','origin',path.join(cwd,'remote.git'));
    git('push','origin','main');
    fs.mkdirSync(path.join(cwd,'archive/exams'),{recursive:true});
    const inputs=[];
    for(const branch of ['first','second','third']){
      git('switch','-qc',branch,'main');
      fs.mkdirSync(path.join(cwd,'archive/exams'),{recursive:true});
      for(let i=0;i<14;i++) put('archive/exams/'+branch+i+'.js',String(i));
      git('add','archive');git('commit','-qm','source');git('push','origin',branch);
      inputs.push({base,branch,head:git('rev-parse','HEAD'),status:'approved',review:'fixture'});
    }
    put('prs','[]');
    put('items.json',JSON.stringify([...inputs,{branch:'held',status:'hold'}]));
    const cli=mode=>JSON.parse(run(process.execPath,[fileURLToPath(new URL('../tools/ci/archive-intake.mjs',import.meta.url)),'items.json',mode]));
    assert.equal(cli('--plan').ready.length,2);
    assert.equal(fs.readFileSync(path.join(cwd,'prs'),'utf8'),'[]');
    put('lock',base);
    assert.throws(()=>cli('--submit'));
    assert.ok(fs.existsSync(path.join(cwd,'lock')));
    fs.unlinkSync(path.join(cwd,'lock'));
    assert.deepEqual(cli('--submit').pending,['third']);
    assert.equal(cli('--submit').ready.length,0);
    assert.equal(JSON.parse(fs.readFileSync(path.join(cwd,'prs'))).length,2);
    put('items.json',JSON.stringify([{...inputs[0],head:base}]));
    assert.throws(()=>cli('--submit'));
    assert.ok(!fs.existsSync(path.join(cwd,'lock')));
    assert.equal(git('--git-dir=remote.git','rev-parse','main'),base);
  });
