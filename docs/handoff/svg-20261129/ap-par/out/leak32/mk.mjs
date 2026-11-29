import fs from 'node:fs';
// usage: node mk.mjs <round> idx,idx,...   plan-<i>.json -> r<round>/pk/<key>/plan.json
const round=process.argv[2]; const idxs=process.argv[3].split(',').map(Number);
const keys=JSON.parse(fs.readFileSync('keys.json','utf8'));
const dir=`D:/AP-par/out/leak32/r${round}`; fs.rmSync(dir,{recursive:true,force:true});
const items=[];
for(const i of idxs){const k=keys[i].key;const meta=JSON.parse(fs.readFileSync(`meta-${i}.json`,'utf8'));
 const src=fs.existsSync(`plan-${i}.json`)?`plan-${i}.json`:`plan-${i}.orig.json`;
 fs.mkdirSync(`${dir}/pk/${k}`,{recursive:true});fs.copyFileSync(src,`${dir}/pk/${k}/plan.json`);
 items.push({dir:k,sourcePath:meta.exam,ordinal:meta.ordinal});}
fs.writeFileSync(`${dir}/pk.manifest.json`,JSON.stringify({items},null,1));
console.log(dir,items.length);
