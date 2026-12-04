// Both observers examine the actual returned SVG. Never converts a failure into PASS.
import {fileURLToPath} from 'node:url';
import {pythonWorker} from './worker.mjs';
const script=name=>fileURLToPath(new URL(name,import.meta.url));
async function observe(payload,worker){
  const result=await pythonWorker(payload,{script:script(worker)});
  if(result?.status!=='OK')throw Error('CLOCK_OBSERVER_ERROR:'+String(result?.result?.code??'UNKNOWN'));
  return result.result;
}
export async function auditClockStatic(clock,svg,fragments,fontPx){
  const numeric=await observe({clock,svg,fontPx},'clock-observer-worker.py');
  const glyph=await observe({svg,points:{},lines:[],circles:[],segments:[],rightAngles:[],transform:{originX:250,originY:220,sx:1,sy:1},fragments,coordinateMode:'CONSTRUCTED_REALIZATION',unmarkedPoints:[]},'primitive-observer-worker.py');
  return {status:numeric.status==='PASS'&&glyph.status==='PASS'?'PASS':'FAIL',numeric,glyph};
}
