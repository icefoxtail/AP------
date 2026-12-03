'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),cp=require('node:child_process'),EventEmitter=require('node:events');
const {Host}=require('../archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs')._internal;
function fakeProc(number){
 const p=new EventEmitter();p.stdout=new EventEmitter();p.stdout.setEncoding=()=>{};p.stderr=new EventEmitter();p.kills=0;
 p.stdin={end(){},write(s){const m=JSON.parse(s);if(number>1||m.op==='reply')setTimeout(()=>p.stdout.emit('data','@@LINT@@'+JSON.stringify({id:m.id,status:'OK',result:{host:number}})+'\n'),40);}};
 p.kill=()=>{p.kills++;setTimeout(()=>p.emit('exit'),15);return true;};return p;
}
test('timed out host is retired synchronously and late exit cannot clear the next host',async()=>{
 const orig=cp.spawn,procs=[];cp.spawn=()=>{const p=fakeProc(procs.length+1);procs.push(p);return p;};
 try{const h=new Host({depPy:'.',prod:'.'});const first=await h.call({op:'timeout'},5);assert.equal(first.result.code,'WORKER_TIMEOUT');const second=await h.call({op:'reply'},200);assert.equal(second.status,'OK');assert.equal(second.result.host,2);assert.equal(procs.length,2);assert.equal(procs[0].kills,1);assert.equal(h.proc,procs[1]);assert.equal(h.pending.size,0);h.close();assert.equal(h.proc,null);}
 finally{cp.spawn=orig;}
});
test('normal host is reused and a real exit resolves its own pending work',async()=>{
 const orig=cp.spawn,procs=[];cp.spawn=()=>{const p=fakeProc(procs.length+1);procs.push(p);return p;};
 try{const h=new Host({depPy:'.',prod:'.'});assert.equal((await h.call({op:'reply'},200)).status,'OK');assert.equal((await h.call({op:'reply'},200)).status,'OK');assert.equal(procs.length,1);const wait=h.call({op:'timeout'},200);procs[0].emit('exit');assert.equal((await wait).result.code,'HOST_EXIT');assert.equal(h.pending.size,0);assert.equal(h.proc,null);}
 finally{cp.spawn=orig;}
});
test('old process exit resolves only its own other pending requests',async()=>{
 const orig=cp.spawn,procs=[];cp.spawn=()=>{const p=fakeProc(procs.length+1);procs.push(p);return p;};
 try{const h=new Host({depPy:'.',prod:'.'});const first=h.call({op:'timeout'},5),oldOther=h.call({op:'timeout'},200);assert.equal((await first).result.code,'WORKER_TIMEOUT');const next=h.call({op:'reply'},200);procs[0].stdout.emit('data','@@LINT@@'+JSON.stringify({id:3,status:'OK',result:{host:'stale'}})+'\n');assert.equal((await oldOther).result.code,'HOST_EXIT');assert.equal((await next).result.host,2);assert.equal(h.pending.size,0);h.close();}
 finally{cp.spawn=orig;}
});
