'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../archive/problem-bank-search.html'), 'utf8');
const generated = html.slice(html.indexOf('function generatedIndex(){'), html.indexOf('// What the screen shows for one catalog'));
const loading = html.slice(html.indexOf('let retryAction=null;'), html.indexOf('function clearFilters()'));
function deferred(){let resolve;const promise=new Promise(r=>{resolve=r});return {promise,resolve};}
const settle = () => new Promise(resolve=>setImmediate(resolve));
function fixture(fetchImpl, loadShards = async keys=>keys){
 const els=Object.fromEntries(['status','scopeRetry','scopeLabel','generatedStatus','generatedRetry','results','more'].map(key=>[key,{hidden:false,textContent:'',replaceChildren(){}}]));
 const renders=[],picked=new Map([['first',{}],['second',{}]]);
 const catalogLoader={loadIndex:async()=>({shards:[{key:'a'},{key:'b'}]}),loadShards,loadCommon:async()=>({}),shardKeysOfCourse:key=>[key],courses:()=>[]};
 const sandbox={fetch:fetchImpl,document:{baseURI:'http://fixture/'},window:{},console,Promise,Map,Set,Error,
   el:key=>els[key],catalogLoader,scopeToken:0,generatedIndexRequest:null,awaitingScope:false,inventory:[],
   Archive2Canonical:{loadInputBundle:async()=>({}),resolveCatalog:()=>({id:'whole'})},
   Archive2CatalogShards:{assembleCatalog:(_index,_common,docs)=>({id:docs[0]}),courseOfGenerated:(_courses,row)=>row.course,isShardFailure:()=>false},
   applyInventory:(catalog,index,rows)=>renders.push({source:catalog.id,generated:Array.from(rows,r=>r.uid),holds:index.userDisabledUids||[]}),render(){}};
 vm.createContext(sandbox);vm.runInContext(generated+'\n'+loading,sandbox);
 return {sandbox,els,renders,picked};
}

for(const mode of ['whole','scope']) test(`${mode}: source is usable while generated fails and retry restores only generated`,async()=>{
 const first=deferred();let calls=0;
 const f=fixture(()=>++calls===1?first.promise:Promise.resolve({ok:true,json:async()=>({records:[{uid:'g',course:'a'}],userDisabledUids:['hold']})}));
 await (mode==='whole'?f.sandbox.loadWholeBundle():f.sandbox.loadScope('a'));
 assert.equal(f.renders.length,1);assert.deepEqual(f.renders[0].generated,[]);
 assert.equal(f.els.generatedRetry.hidden,true);
 first.resolve({ok:false,status:503});await settle();await settle();
 assert.equal(f.els.generatedRetry.hidden,false);assert.match(f.els.generatedStatus.textContent,/기출은 계속/);
 vm.runInContext('retryGenerated()',f.sandbox);await settle();await settle();
 assert.equal(f.renders.length,2);assert.deepEqual(f.renders[1].generated,['g']);assert.deepEqual(Array.from(f.renders[1].holds),['hold']);
 assert.deepEqual([...f.picked.keys()],['first','second']);assert.equal(f.els.generatedStatus.hidden,true);
});

test('late responses from a prior scope cannot replace the current source or generated rows',async()=>{
 const slow=deferred(),index=deferred();
 const f=fixture(()=>index.promise,keys=>keys[0]==='a'?slow.promise:Promise.resolve(keys));
 const first=f.sandbox.loadScope('a');await settle();
 await f.sandbox.loadScope('b');assert.equal(f.renders.at(-1).source,'b');
 slow.resolve(['a']);await first;
 index.resolve({ok:true,json:async()=>({records:[{uid:'ga',course:'a'},{uid:'gb',course:'b'}],userDisabledUids:[]})});await settle();await settle();
 assert.deepEqual(f.renders.map(r=>r.source),['b','b']);assert.deepEqual(f.renders.at(-1).generated,['gb']);
});

test('a generated index resolving after a painted scope switch updates only the new scope',async()=>{
 const index=deferred();const f=fixture(()=>index.promise);
 await f.sandbox.loadScope('a');await f.sandbox.loadScope('b');
 assert.deepEqual(f.renders.map(r=>r.source),['a','b']);
 index.resolve({ok:true,json:async()=>({records:[{uid:'ga',course:'a'},{uid:'gb',course:'b'}],userDisabledUids:[]})});
 await settle();await settle();
 assert.deepEqual(f.renders.map(r=>r.source),['a','b','b']);assert.deepEqual(f.renders.at(-1).generated,['gb']);
});

test('source scope B failure cannot resurrect A on filter render; picks persist and retry recovers B',async()=>{
 const html=fs.readFileSync(path.join(__dirname,'../archive/problem-bank-search.html'),'utf8');
 const body=html.slice(html.indexOf('function render(){'),html.indexOf(' for(const row of matching.slice(0,limit)){'))+'}\n';
 const els=Object.fromEntries(['status','scopeRetry','scopeLabel','generatedStatus','generatedRetry','results','more'].map(key=>[key,{hidden:false,textContent:'',replaceChildren(){}}]));
 let failed=true,rejectSource;const picked=new Map([['p1',{}],['p2',{}]]);
 const catalogLoader={loadIndex:async()=>({shards:[{key:'a'},{key:'b'}]}),loadCommon:async()=>({}),shardKeysOfCourse:key=>[key],courses:()=>[],loadShards:async keys=>{if(keys[0]==='b'&&failed){failed=false;return new Promise((_resolve,reject)=>{rejectSource=reject})}return keys}};
 const c={console,document:{baseURI:'http://fixture/'},window:{},fetch:async()=>({ok:true,json:async()=>({records:[],userDisabledUids:[]})}),
  el:key=>els[key],catalogLoader,scopeToken:0,generatedIndexRequest:null,awaitingScope:false,inventory:[],matching:[],limit:40,sourceLoadMessage:'',
  picked,filters:()=>({}),ProblemBankMeta:{query:rows=>rows},Archive2Canonical:{},
  Archive2CatalogShards:{assembleCatalog:(_i,_c,docs)=>({records:[{uid:docs[0],sourceKind:'original'}]}),courseOfGenerated:()=>'',isShardFailure:()=>false,isNetworkFailure:()=>true},
  applyInventory:catalog=>{c.inventory=catalog.records;c.sourceLoadMessage='';c.render()}};
 vm.createContext(c);vm.runInContext(body+'\n'+generated+'\n'+loading,c);
 await c.loadScope('a');await settle();assert.deepEqual(Array.from(c.matching,x=>x.uid),['a']);
 const loadingB=c.loadScope('b');await settle();c.render();assert.equal(c.matching.length,0);assert.match(els.status.textContent,/불러오는 중/);
 rejectSource(Error('source 503'));await loadingB;assert.match(els.status.textContent,/source 503/);assert.equal(els.scopeRetry.hidden,false);
 c.render();assert.equal(c.matching.length,0);assert.match(els.status.textContent,/source 503/);
 assert.deepEqual([...picked.keys()],['p1','p2']);vm.runInContext('retryAction()',c);await settle();await settle();
 assert.deepEqual(Array.from(c.matching,x=>x.uid),['b']);assert.equal(els.scopeRetry.hidden,true);assert.deepEqual([...picked.keys()],['p1','p2']);
});
