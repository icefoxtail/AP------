import fs from 'node:fs'; import path from 'node:path';
const DEST='D:/AP-par/data-wt/docs/handoff/svg-20261129';
const OK=/\.(md|tsv|txt|json|cjs|mjs|sh)$/i; let n=0,b=0; const list=[];
function cp(src,dst,max=400000){ if(!fs.existsSync(src))return; const st=fs.statSync(src); if(!st.isFile()||!OK.test(src)||st.size>max)return; fs.mkdirSync(path.dirname(dst),{recursive:true}); fs.copyFileSync(src,dst); n++; b+=st.size; list.push(path.relative(DEST,dst).split(path.sep).join('/')); }
function flat(srcDir,dstDir,max){ if(!fs.existsSync(srcDir))return; for(const e of fs.readdirSync(srcDir)) cp(path.join(srcDir,e), path.join(dstDir,e), max); }
function tree(srcDir,dstDir,max){ if(!fs.existsSync(srcDir))return; for(const e of fs.readdirSync(srcDir)){ const s=path.join(srcDir,e); if(fs.statSync(s).isDirectory()) tree(s,path.join(dstDir,e),max); else cp(s,path.join(dstDir,e),max);} }
cp('D:/AP-par/README.md', DEST+'/ap-par/README.md'); flat('D:/AP-par/tools', DEST+'/ap-par/tools');
flat('D:/AP-par/out', DEST+'/ap-par/out');
for(const d of fs.readdirSync('D:/AP-par/out')){ const s='D:/AP-par/out/'+d; if(fs.statSync(s).isDirectory()) flat(s, DEST+'/ap-par/out/'+d, 400000); }
tree('D:/AP-par/out/eng-gaps/plans', DEST+'/ap-par/out/eng-gaps/plans'); tree('D:/AP-par/out/hs-intake', DEST+'/ap-par/out/hs-intake', 200000);
tree('D:/AP-par/convert/plans', DEST+'/ap-par/convert/plans'); flat('D:/AP-par/convert/b2', DEST+'/ap-par/convert/b2'); cp('D:/AP-par/convert/tables.json', DEST+'/ap-par/convert/tables.json'); cp('D:/AP-par/convert/mismatch.json', DEST+'/ap-par/convert/mismatch.json');
flat('D:/AP-par/triage', DEST+'/ap-par/triage', 400000);
cp('D:/AP-par/hs/RECIPE.md', DEST+'/ap-par/hs/RECIPE.md'); flat('D:/AP-par/hs', DEST+'/ap-par/hs'); flat('D:/AP-par/hs/tools', DEST+'/ap-par/hs/tools');
flat('D:/AP-par/holds', DEST+'/ap-par/holds');
cp('D:/AP-svg-factory/README-PIPELINE.md', DEST+'/factory/README-PIPELINE.md');
for(const f of ['README.md','merge-now.sh','prlc.cjs','merge-queue.tsv','merge-queue.log','merge-done.txt']) cp('D:/AP-svg-factory/factory/merge/'+f, DEST+'/factory/merge/'+f);
cp('D:/AP-svg-factory/factory/pub-orig/HOLD-TRIAGE.tsv', DEST+'/factory/pub-orig-HOLD-TRIAGE.tsv'); cp('D:/AP-svg-factory/factory/pub-sim/HOLD.tsv', DEST+'/factory/pub-sim-HOLD.tsv');
cp('D:/AP-svg-factory/survey/plan-census.json', DEST+'/survey/plan-census.json', 3000000);
fs.writeFileSync('D:/AP-par/idx/handoff-paths.txt', ['docs/handoff/svg-20261129/HANDOFF.md', ...list.map(p=>'docs/handoff/svg-20261129/'+p)].join('\n')+'\n');
console.log('files',n,'MB',(b/1e6).toFixed(1));
