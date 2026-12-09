'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const selection = require('../archive/calculation/selection.js');
const layout = require('../archive/calculation/calculation-layout.js');
const formula = require('../archive/calculation/calculation-formula-prompt.js');
const index = require('../archive/calculation/data/index.json');
const {skill} = require('../archive/calculation/data/m2-linear-functions-evaluate.json');

async function teacherFixture(draft) {
  const nodes = new Map(), storage = new Map(), calls = [], outputs = [];
  const draftKey = 'calculation-teacher-draft-v1:teacher';
  if (draft) storage.set(draftKey,JSON.stringify(draft));
  function node(id) {
    if (!nodes.has(id)) nodes.set(id, {
      value:'', dataset:{}, classList:{toggle(){}}, events:{},
      addEventListener(type, handler) { this.events[type]=handler; },
      querySelectorAll() { return []; }, replaceChildren() {}, append() {},
    });
    return nodes.get(id);
  }
  const location = { href:'http://localhost/archive/calculation/teacher.html', assign(url) { this.destination=url; } };
  let printed = false, storageBlocked = false;
  function prepareFrame(frame) {
    return Object.defineProperty(frame,'src',{set(url) {
      const {questionCount,meta:{qpp}} = outputs.at(-1);
      const pages = Array.from({length:Math.ceil(questionCount/qpp)},()=>({}));
      frame.contentWindow = {document:{querySelectorAll:()=>pages},location:{href:String(url)}, __AP_CALCULATION_PRINT_READY__:Promise.resolve(),
        __AP_OUTPUT_RENDER_READY__:{}, print() { printed=true; }};
      queueMicrotask(()=>frame.onload());
    }});
  }
  prepareFrame(node('preview-frame'));
  const sessionStorage = {
    getItem:key=>storage.get(key) ?? null,
    setItem(key,value) {
      if (storageBlocked) throw new DOMException('Quota exceeded', 'QuotaExceededError');
      storage.set(key,value);
    },
  };
  const context={
    URL, Date, Math, Number, AbortController, setTimeout, clearTimeout, crypto:webcrypto, location, sessionStorage,
    document:{getElementById:node, querySelectorAll:()=>[], body:{appendChild(){}},
      createElement:tag=>tag==='iframe'?prepareFrame({setAttribute(){},remove(){}}):{}},
    localStorage:{getItem:()=>JSON.stringify({id:'teacher',session_token:'fixture'})},
    CalculationCatalog:{create:()=>({index:async()=>({...index,indexVersion:'test-index'}),skill:async()=>skill})},
    CalculationSelection:selection, CalculationPrintLayout:layout, CalculationFormulaPrompt:formula,
    Archive2Output:{
      async publishOutputEnvelope(input) { outputs.push(input); return input; },
      outputEnvelopeUrl:(_path,base,envelope)=>new URL('calculation-print.html?mode='+envelope.mode,base),
    },
    fetch:async(url,opts)=>{
      calls.push({url,body:JSON.parse(opts.body)});
      return { ok:true,json:async()=>({saved:true,papers:[{id:'saved-1'}]}) };
    },
    open:()=>({location:{replace(){}},close(){}}),
  };
  context.window=context;
  node('grade').value='M2';
  node('title').value='함숫값';
  node('qpp').value='8';
  node('worked-examples').checked=true;
  vm.runInNewContext(fs.readFileSync(require.resolve('../archive/calculation/teacher.js'),'utf8'),context);
  await new Promise(resolve=>setImmediate(resolve));
  return {node,calls,outputs,location,printed:()=>printed,blockStorage:()=>{ storageBlocked=true; },readDraft:()=>JSON.parse(storage.get(draftKey))};
}

test('teacher can print a worksheet before selecting recipients and save that exact worksheet later', async () => {
  const {node,calls,outputs,location,printed}=await teacherFixture();
  node('date').value=''; // The teacher may choose a distribution date after printing.
  node('skills').events.input({target:{matches:()=>true,dataset:{skill:skill.id},value:'10'}});
  assert.equal(node('prepare').disabled,false);
  await node('prepare').events.click();
  assert.equal(node('print-exam').disabled,false,node('status').textContent);
  await node('print-exam').events.click();
  assert.equal(printed(),true);
  assert.match(node('summary-print').textContent,/전체 2쪽/);
  await node('print-ans').events.click();
  await node('print-sol').events.click();
  assert.deepEqual(outputs.map(p=>p.mode),['exam','ans','sol']);
  const original=outputs[0];
  assert.equal(original.questionCount,10);
  assert.equal(original.meta.workedExamples.length,1);
  assert.equal(original.meta.workedExamples[0].practiceLevel,5);
  for (const output of outputs) assert.deepEqual(output.questionUids,original.questionUids);
  assert.equal(calls.length,0,'creating and printing must not require a roster, history lookup, save or assignment');
  await node('save-paper').events.click();
  assert.equal(calls.length,1);
  assert.match(calls[0].url,/\/archive-saved-papers$/);
  const saved=calls[0].body.papers[0];
  assert.equal(JSON.stringify(saved.questions),JSON.stringify(original.questions));
  assert.equal(JSON.stringify(saved.meta.workedExamples),JSON.stringify(original.meta.workedExamples));
  assert.match(location.destination,/workspace\.html\?view=saved&paper_id=saved-1$/);
});

test('changing the print grid keeps a printable worksheet usable when draft storage fails', async () => {
  const {node,outputs,printed,blockStorage}=await teacherFixture();
  blockStorage();
  node('skills').events.input({target:{matches:()=>true,dataset:{skill:skill.id},value:'10'}});
  await node('prepare').events.click();
  const original = outputs[0];
  node('qpp').value='4';
  await node('qpp').events.change();
  const updated = outputs.at(-1);
  assert.equal(node('qpp').value,'4');
  assert.equal(updated.meta.qpp,4);
  assert.deepEqual(updated.questionUids,original.questionUids);
  assert.deepEqual(updated.meta.workedExamples,original.meta.workedExamples);
  assert.match(node('summary-print').textContent,/전체 3쪽/);
  assert.match(node('status').textContent,/현재 화면에서 인쇄할 수 있습니다/);
  assert.equal(node('print-exam').disabled,false);
  await node('print-exam').events.click();
  assert.equal(printed(),true);
});

test('changing the print grid rolls back a student-bound draft when storage fails', async () => {
  const original = await teacherFixture();
  original.node('skills').events.input({target:{matches:()=>true,dataset:{skill:skill.id},value:'10'}});
  await original.node('prepare').events.click();
  const draft = original.readDraft();
  draft.students=[{...draft.worksheet,id:'student',name:'Student',className:'Class'}];
  const {node,outputs,blockStorage,readDraft}=await teacherFixture(draft);
  assert.equal(node('print-exam').disabled,false);
  const previousOutputs = outputs.length;
  blockStorage();
  node('qpp').value='4';
  await node('qpp').events.change();
  assert.equal(node('qpp').value,'8');
  assert.equal(readDraft().qpp,8);
  assert.equal(outputs.length,previousOutputs);
  assert.equal(node('print-exam').disabled,false);
  assert.match(node('status').textContent,/작업을 보관할 수 없어/);
});
