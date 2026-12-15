const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

const CLI=path.resolve(__dirname,'../archive/tools/build-archive2-ready-catalog.mjs');
const CATALOG='archive/tools/build-archive2-catalog.mjs';
const READY='archive/tools/meta-foundation/refresh-runtime-source-readiness.mjs';
const PARENT_BUILDER='archive/tools/build-basic-scope-parent-links.mjs';
const PARENTS='archive/data/basic-scope-parent-links.json';
const RUNTIME='archive/data/meta-foundation/runtime/middle-geometry-v1.json';
const RECEIPT='archive/data/meta-foundation/runtime/runtime-bridge-receipt.json';
const MANIFEST='archive/data/archive2-canonical-input-manifest.json';
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');

// Exercise the actual production CLI and shared subprocess helper against a
// fresh registered runtime. These small file producers model the independent
// digest/receipt contract, not a precomputed command-order success response.
function fixture(t,flags={}) {
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'archive-ready-catalog-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const put=(rel,value)=>{const full=path.join(root,rel);fs.mkdirSync(path.dirname(full),{recursive:true});
    fs.writeFileSync(full,typeof value==='string'?value:JSON.stringify(value)+'\n');};
  const rows=[{questionUid:'existing-approved',fieldStatus:{problemType:'approved_final_qa'}},
    {questionUid:'newly-registered',fieldStatus:{problemType:'approved_final_qa'}}];
  put(RUNTIME,{packId:'MIDDLE_GEOMETRY',counts:{total:1},records:rows});
  const parents={records:[{L1:'Geometry',L2:'Circles'}],sourceParents:[{questionUid:'existing-approved',L1:'Geometry',L2:'Circles'}]};
  put(PARENTS,{...parents,generatedAgainst:{authorityInputsSha256:sha(fs.readFileSync(path.join(root,RUNTIME)))}});
  put('parent-authority.json',parents);
  put('archive/data/question_metadata.json',{records:rows});
  put('archive/exams/original/fixture.js','window.questionBank=[{id:1,content:"fixed source"}];\n');
  put('flags.json',flags);
  const prelude=`import fs from 'node:fs';import crypto from 'node:crypto';
const runtime=${JSON.stringify(RUNTIME)},manifest=${JSON.stringify(MANIFEST)},receipt=${JSON.stringify(RECEIPT)},parents=${JSON.stringify(PARENTS)};
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const read=p=>JSON.parse(fs.readFileSync(p));const write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v)+'\\n');
const flags=read('flags.json');`;
  put(CATALOG,prelude+`
write(manifest,{runtimeSha256:sha(fs.readFileSync(runtime)),parentSha256:sha(fs.readFileSync(parents)),
  projectionVersion:'canonical:'+sha(fs.readFileSync(runtime).toString()+fs.readFileSync(parents).toString())});
`);
  put(PARENT_BUILDER,prelude+`
const before=read(parents),expected={...read('parent-authority.json'),generatedAgainst:{authorityInputsSha256:sha(fs.readFileSync(runtime))}};
if(flags.failParentAuthority)throw Error('parent source evidence changed');
if(process.argv.includes('--check')){
  if(flags.failParentCheck||JSON.stringify(before)!==JSON.stringify(expected))throw Error('Basic scope parent links are stale');
}else{
  write(parents,expected);write('parent-regenerated.json',{done:true});
}
`);
  put(READY,prelude+`
const mode=process.argv[2],m=read(manifest),r=read(runtime);
if(m.runtimeSha256!==sha(fs.readFileSync(runtime)))throw Error('canonical input digest mismatch');
if(m.parentSha256!==sha(fs.readFileSync(parents)))throw Error('canonical parent digest mismatch');
if(mode==='--check'){
  if(flags.failCheck)throw Error('runtime identity join mismatch');
  if(r.counts.total!==r.records.length||read(receipt).projectionVersion!==m.projectionVersion)throw Error('runtime receipt stale');
  console.log(JSON.stringify({status:'PASS',mode}));
}else if(mode==='--write'){
  const changedFiles=[],desired=(flags.unstable||flags.unstableAfterParent&&fs.existsSync('parent-regenerated.json'))?r.counts.total+1:r.records.length;
  if(r.counts.total!==desired){r.counts.total=desired;write(runtime,r);changedFiles.push(runtime);}
  if(!fs.existsSync(receipt)||read(receipt).projectionVersion!==m.projectionVersion){write(receipt,{projectionVersion:m.projectionVersion});changedFiles.push(receipt);}
  if(flags.invalidScope)changedFiles.push('archive/data/question_metadata.json');
  console.log(JSON.stringify({status:'PASS',mode,changedFiles}));
}else throw Error('strict readiness mode required');
`);
  const protectedPaths=['archive/data/question_metadata.json','archive/exams/original/fixture.js'];
  const protectedBefore=protectedPaths.map(p=>[p,sha(fs.readFileSync(path.join(root,p)))]);
  const run=args=>spawnSync(process.execPath,args,{cwd:root,encoding:'utf8',timeout:15000});
  return {root,rows,parents,run,read:rel=>JSON.parse(fs.readFileSync(path.join(root,rel))),
    unchanged:()=>{for(const[p,h]of protectedBefore)assert.equal(sha(fs.readFileSync(path.join(root,p))),h);},
    cli:()=>run([CLI,'--repo-root',root])};
}

test('the old production final-catalog/write/check order reproduces fresh runtime digest drift',t=>{
  const f=fixture(t);
  assert.equal(f.run([CATALOG]).status,0);
  assert.equal(f.run([READY,'--write']).status,0);
  const result=f.run([READY,'--check']);assert.equal(result.status,1);assert.match(result.stderr,/canonical input digest mismatch/);
  f.unchanged();
});

test('one production CLI run closes fresh runtime counts, manifest and receipt without changing approvals',t=>{
  const f=fixture(t),result=f.cli();assert.equal(result.status,0,result.stderr);
  assert.deepEqual(JSON.parse(result.stdout.trim().split('\n').at(-1)),{status:'PASS',catalogBuilds:3,readinessVerified:true,parentRebuilds:1,parentsVerified:true});
  assert.deepEqual(f.read(RUNTIME).records,f.rows);assert.equal(f.read(RUNTIME).counts.total,2);
  assert.equal(f.read(MANIFEST).runtimeSha256,sha(fs.readFileSync(path.join(f.root,RUNTIME))));
  assert.equal(f.read(RECEIPT).projectionVersion,f.read(MANIFEST).projectionVersion);
  assert.deepEqual(f.read(PARENTS).records,f.parents.records);
  assert.deepEqual(f.read(PARENTS).sourceParents,f.parents.sourceParents);
  assert.equal(f.read(PARENTS).generatedAgainst.authorityInputsSha256,sha(fs.readFileSync(path.join(f.root,RUNTIME))));
  assert.equal(f.read(MANIFEST).parentSha256,sha(fs.readFileSync(path.join(f.root,PARENTS))));
  assert.equal(f.run([PARENT_BUILDER,'--check']).status,0);
  assert.equal(f.run([READY,'--check']).status,0);f.unchanged();
  const replay=f.cli();assert.equal(replay.status,0,replay.stderr);
  assert.deepEqual(JSON.parse(replay.stdout.trim().split('\n').at(-1)),{status:'PASS',catalogBuilds:1,readinessVerified:true,parentRebuilds:0,parentsVerified:true});f.unchanged();
});

test('production catalog and parent builds share the longer command budget',async t=>{
  const f=fixture(t);
  const {buildReadyCatalog}=await import('../archive/tools/build-archive2-ready-catalog.mjs');
  const {prepareArchiveTestProjection}=require('../tools/lib/archive-test-projection.js');
  const calls=[];
  const run=(node,args,options)=>{
    calls.push([args[0],options.timeout]);
    return spawnSync(node,args,{...options,stdio:['ignore','pipe','pipe']});
  };
  const result=buildReadyCatalog({root:f.root,run,log(){}});
  assert.equal(result.catalogBuilds,3);
  assert.deepEqual(calls.filter(([script])=>script===CATALOG),Array.from({length:3},()=>[CATALOG,600_000]));
  assert.deepEqual(calls.filter(([script])=>script===PARENT_BUILDER),[[PARENT_BUILDER,600_000],[PARENT_BUILDER,600_000]]);
  assert.ok(calls.filter(([script])=>script===READY).every(([,timeout])=>timeout===120_000));
  calls.length=0;
  prepareArchiveTestProjection({root:f.root,run,log(){}});
  assert.ok(calls.length>=3);
  assert.ok(calls.every(([,timeout])=>timeout===120_000));
});

test('readiness-only closure leaves the prior parent authority digest stale',t=>{
  const f=fixture(t);
  const {prepareArchiveTestProjection}=require('../tools/lib/archive-test-projection.js');
  const result=prepareArchiveTestProjection({root:f.root,log(){},run:(node,args,opt)=>spawnSync(node,args,{...opt,stdio:['ignore','pipe','pipe']})});
  assert.equal(result.catalogBuilds,2);assert.equal(f.run([READY,'--check']).status,0);
  const check=f.run([PARENT_BUILDER,'--check']);assert.equal(check.status,1);assert.match(check.stderr,/parent links are stale/);
  assert.deepEqual(f.read(PARENTS).records,f.parents.records);assert.deepEqual(f.read(PARENTS).sourceParents,f.parents.sourceParents);f.unchanged();
});

test('the intermediate ready-catalog call repairs stale parents when runtime readiness is already current',t=>{
  const f=fixture(t);
  const {prepareArchiveTestProjection}=require('../tools/lib/archive-test-projection.js');
  const prepare=()=>prepareArchiveTestProjection({root:f.root,log(){},run:(node,args,opt)=>spawnSync(node,args,{...opt,stdio:['ignore','pipe','pipe']})});
  assert.equal(prepare().catalogBuilds,2);
  assert.equal(prepare().catalogBuilds,1);
  const stale=f.run([PARENT_BUILDER,'--check']);assert.equal(stale.status,1);assert.match(stale.stderr,/parent links are stale/);
  const runtimeBefore=fs.readFileSync(path.join(f.root,RUNTIME));
  const intermediate=f.cli();assert.equal(intermediate.status,0,intermediate.stderr);
  assert.deepEqual(JSON.parse(intermediate.stdout.trim().split('\n').at(-1)),{status:'PASS',catalogBuilds:2,readinessVerified:true,parentRebuilds:1,parentsVerified:true});
  assert.deepEqual(fs.readFileSync(path.join(f.root,RUNTIME)),runtimeBefore);
  assert.deepEqual(f.read(PARENTS).records,f.parents.records);assert.deepEqual(f.read(PARENTS).sourceParents,f.parents.sourceParents);
  // The current production order calls the explicit parent writer between
  // intermediate and final ready-catalog passes. That second pass is a no-op.
  assert.equal(f.run([PARENT_BUILDER]).status,0);
  const final=f.cli();assert.equal(final.status,0,final.stderr);
  assert.deepEqual(JSON.parse(final.stdout.trim().split('\n').at(-1)),{status:'PASS',catalogBuilds:1,readinessVerified:true,parentRebuilds:0,parentsVerified:true});
  assert.equal(f.run([PARENT_BUILDER,'--check']).status,0);
  assert.equal(f.run([READY,'--check']).status,0);f.unchanged();
});

test('current readiness does not hide an independently changed canonical parent projection',t=>{
  const f=fixture(t),initial=f.cli();assert.equal(initial.status,0,initial.stderr);
  const authority={records:[{L1:'Geometry',L2:'Triangles'}],sourceParents:[{questionUid:'existing-approved',L1:'Geometry',L2:'Triangles'}]};
  fs.writeFileSync(path.join(f.root,'parent-authority.json'),JSON.stringify(authority)+'\n');
  assert.equal(f.run([READY,'--check']).status,0);
  const stale=f.run([PARENT_BUILDER,'--check']);assert.equal(stale.status,1);assert.match(stale.stderr,/parent links are stale/);
  const runtimeBefore=fs.readFileSync(path.join(f.root,RUNTIME));
  const result=f.cli();assert.equal(result.status,0,result.stderr);
  assert.deepEqual(JSON.parse(result.stdout.trim().split('\n').at(-1)),{status:'PASS',catalogBuilds:2,readinessVerified:true,parentRebuilds:1,parentsVerified:true});
  assert.deepEqual(f.read(PARENTS).records,authority.records);assert.deepEqual(f.read(PARENTS).sourceParents,authority.sourceParents);
  assert.deepEqual(fs.readFileSync(path.join(f.root,RUNTIME)),runtimeBefore);
  assert.equal(f.read(MANIFEST).parentSha256,sha(fs.readFileSync(path.join(f.root,PARENTS))));
  assert.equal(f.run([PARENT_BUILDER,'--check']).status,0);
  assert.equal(f.run([READY,'--check']).status,0);f.unchanged();
});

for(const [name,flags,message]of [
  ['strict check failure',{failCheck:true},/runtime identity join mismatch/],
  ['non-stabilizing runtime',{unstable:true},/did not stabilize/],
  ['out-of-scope readiness report',{invalidScope:true},/invalid output scope/],
  ['parent source authority failure',{failParentAuthority:true},/parent source evidence changed/],
  ['parent strict check failure',{failParentCheck:true},/parent links are stale/],
  ['runtime changing again after parent regeneration',{unstableAfterParent:true},/did not stabilize/],
])test('production ready-catalog remains fatal on '+name,t=>{
  const f=fixture(t,flags),result=f.cli();assert.equal(result.status,1);assert.match(result.stderr,message);
  assert.ok(!result.stdout.includes('"readinessVerified":true'));f.unchanged();
});
