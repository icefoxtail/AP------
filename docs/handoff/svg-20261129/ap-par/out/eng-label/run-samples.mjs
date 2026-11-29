// usage: node run-samples.mjs <samples.tsv> <runName> [--slots 2] [--only key1,key2]
import fs from 'node:fs';import {spawn} from 'node:child_process';
const W=process.env.WT||'D:/AP-par/eng-label-wt',OUT='D:/AP-par/out/eng-label/runs';
const [tsv,run]=process.argv.slice(2);const arg=(n,d)=>{const i=process.argv.indexOf(n);return i>0?process.argv[i+1]:d;};
const only=arg('--only')?new Set(arg('--only').split(',')):null;const SLOTS=Number(arg('--slots',2));
const rows=fs.readFileSync(tsv,'utf8').split(/\r?\n/).filter(Boolean).map(l=>{const [key,plan,js,ord]=l.split('\t');return {key,plan,js,ord:/^\d+$/.test(ord)?Number(ord):ord};}).filter(r=>!only||only.has(r.key));
const env={...process.env,PYTHONPATH:`${W}/.tmp/apmath-visual-engine/dependencies/python`,GEOMETRY_NODE_MODULES:`${W}/.tmp/apmath-visual-engine/dependencies/node_modules`,GEOMETRY_WORKER_TIMEOUT_MS:'60000',APMS_ACCEPT_SCORED:'1'};
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';if(fs.existsSync(chrome))env.GEOMETRY_BROWSER_EXECUTABLE=chrome;
let next=0;const res=[];
const one=r=>new Promise(done=>{const dir=`${OUT}/${run}/${r.key}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(`${dir}/pk/${r.key}`,{recursive:true});fs.mkdirSync(`${dir}/draft`,{recursive:true});
 fs.copyFileSync(r.plan,`${dir}/pk/${r.key}/plan.json`);fs.writeFileSync(`${dir}/pk.manifest.json`,JSON.stringify({items:[{dir:r.key,sourcePath:r.js,ordinal:r.ord}]}));
 const t0=Date.now();const ch=spawn(process.execPath,['archive/tools/geometry-equation/production/render-plan.mjs','--manifest',`${dir}/pk`,'--out',`${dir}/out`,'--accept-scored','1'],{cwd:W,env:{...env,APMS_DRAFT_DIR:`${dir}/draft`,APMS_DRAFT_TAG:'d'},windowsHide:true});let t='';
 ch.stdout.on('data',d=>t+=d);ch.stderr.on('data',d=>t+=d);const kill=setTimeout(()=>{try{ch.kill()}catch{}},15*60e3);
 ch.on('close',c=>{clearTimeout(kill);fs.writeFileSync(`${dir}/render.log`,t);let s=[];try{s=JSON.parse(fs.readFileSync(`${dir}/out/run-summary.json`,'utf8'))}catch{}
  const x=s[0]||{};const row=`${r.key}\t${x.status||'NO_SUMMARY'}\t${x.code||''}\t${String(x.detail||'').slice(0,160)}\t${Math.round((Date.now()-t0)/1000)}s`;console.log(row);res.push(row);done();});});
async function worker(){for(;;){const i=next++;if(i>=rows.length)return;await one(rows[i]);}}
await Promise.all(Array.from({length:SLOTS},worker));fs.writeFileSync(`${OUT}/${run}/result.tsv`,res.join('\n')+'\n');
