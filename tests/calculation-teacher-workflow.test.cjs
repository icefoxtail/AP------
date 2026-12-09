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

test('teacher can print a worksheet before selecting recipients and save that exact worksheet later', async () => {
  const nodes = new Map(), storage = new Map(), calls = [], outputs = [];
  function node(id) {
    if (!nodes.has(id)) nodes.set(id, {
      value:'', dataset:{}, classList:{toggle(){}}, events:{},
      addEventListener(type, handler) { this.events[type]=handler; },
      querySelectorAll() { return []; }, replaceChildren() {},
    });
    return nodes.get(id);
  }
  const location = { href:'http://localhost/archive/calculation/teacher.html', assign(url) { this.destination=url; } };
  let printed = false;
  const frame = node('preview-frame');
  Object.defineProperty(frame,'src',{set(url) {
    frame.contentWindow = {document:{querySelectorAll:()=>[{},{}]},location:{href:String(url)}, __AP_CALCULATION_PRINT_READY__:Promise.resolve(),
      __AP_OUTPUT_RENDER_READY__:{}, print() { printed=true; }};
    queueMicrotask(()=>frame.onload());
  }});
  const sessionStorage = { getItem:k=>storage.get(k) ?? null, setItem:(k,v)=>storage.set(k,v) };
  const context={
    URL, Date, Math, Number, AbortController, setTimeout, clearTimeout, crypto:webcrypto, location, sessionStorage,
    document:{getElementById:node, querySelectorAll:()=>[]},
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
  node('date').value=''; // The teacher may choose a distribution date after printing.
  node('skills').events.input({target:{matches:()=>true,dataset:{skill:skill.id},value:'10'}});
  assert.equal(node('prepare').disabled,false);
  await node('prepare').events.click();
  assert.equal(node('print-exam').disabled,false,node('status').textContent);
  await node('print-exam').events.click();
  assert.equal(printed,true);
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
