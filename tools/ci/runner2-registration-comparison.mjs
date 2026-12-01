import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const cwd=process.cwd(), lab=process.argv[2];
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:128*1024*1024}).trimEnd();
const tip='2d51f2aed27709651d01552899070ce9f87ccb7b', prior='7ee1e998f1bf3708a836f0afcd9217fb03a62055';
const img='57897bb2794685fcf9bf41d4e7ea748a44baa03f', base='16dfd5be166b6edd1e102d08b589c77a90cfc615';
const report={runner:process.env.RUNNER_NAME,registrationCommit:process.env.GITHUB_SHA};
const save=()=>fs.writeFileSync(path.join(lab,'result.json'),JSON.stringify(report,null,2));
const checkout=ref=>git('switch','--detach',ref);
const writer=()=>pathToFileURL(path.join(cwd,'tools/ci/archive-registration-writer.mjs')).href;
const require=createRequire(import.meta.url);
const paths=git('diff','--name-only','-z',prior,tip).split('\0').filter(Boolean);
function selected(api) {
  return Object.fromEntries(api.nativeLanes(cwd).map(l=>[l.id,paths.filter(p=>api.matches(p,l.inputs)&&!api.matches(p,l.excludeInputs||[]))]));
}
const candidate=await import(writer()+'?candidate');
const helperFiles=['build-svg-accessibility-index.cjs','collect-svg-accessibility-source-index.cjs','uid-solution-image-roster.cjs','svg-language-contract.cjs'];
for(const file of helperFiles)fs.copyFileSync(path.join(cwd,'archive/tools',file),path.join(lab,file));
const refDir=path.join(lab,'reference');fs.mkdirSync(refDir);
for(const file of helperFiles.filter(f=>f!=='uid-solution-image-roster.cjs')){
  fs.writeFileSync(path.join(refDir,file),execFileSync('git',['show','8f0591846da04d5e4bf3190c62852a031762ca52:archive/tools/'+file]));
}
checkout(tip);
report.testOnly={before:selected(await import(writer()+'?baseline')),after:selected(candidate)};
save();
assert.equal(report.testOnly.before.shared.length,1);
assert.equal(Object.values(report.testOnly.after).flat().length,0);
checkout(img+'^');
const scan=require(path.join(lab,'collect-svg-accessibility-source-index.cjs')).collectSvgAccessibilitySourceIndex;
const cache=path.join(lab,'roster.json');
const events=[];
const pilot={cache,mode:'incremental',report:row=>events.push(row)};
let start=performance.now();
scan({repoRoot:cwd,uidSolutionImages:pilot});report.seedMs=Math.round(performance.now()-start);
assert.equal(events.at(-1)?.mode,'full');save();
checkout(img);
const old=require(path.join(refDir,'build-svg-accessibility-index.cjs')).compileManifest;
const modern=require(path.join(lab,'build-svg-accessibility-index.cjs')).compileManifest;
const results={};
for(const [name,compiler] of [['existing',old],['uid',modern]]) {
  console.log('Starting '+name+' student index '+new Date().toISOString());
  const outputPath=path.join(lab,name+'.js');start=performance.now();
  const result=compiler({repoRoot:cwd,baseRef:base,outputPath,...(name==='uid'?{uidSolutionImages:pilot}:{})});
  const ms=Math.round(performance.now()-start);
  results[name]={ms,count:result.recordCount,sha256:createHash('sha256').update(fs.readFileSync(outputPath)).digest('hex')};
  report.studentIndex=results;save();console.log(name,JSON.stringify(results[name]));
}
report.event=events.at(-1);
assert.equal(report.event.mode,'incremental');assert.equal(report.event.sourceFilesRescanned,1);
assert.equal(report.event.changes.length,1);assert.equal(report.event.changes[0].ordinal,12);
assert.ok(fs.readFileSync(path.join(lab,'existing.js')).equals(fs.readFileSync(path.join(lab,'uid.js'))));
report.byteIdentical=true;save();
fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'\n```json\n'+JSON.stringify(report,null,2)+'\n```\n');

