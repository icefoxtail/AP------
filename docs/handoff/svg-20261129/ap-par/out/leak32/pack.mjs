import fs from 'node:fs';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const lang=require('D:/AP-par/leak32-wt/archive/tools/svg-language-contract.cjs');
const keys=JSON.parse(fs.readFileSync('keys.json','utf8')).map(k=>k.key);
const SRC={0:9,1:5,3:5,4:2,6:7,7:11,8:5,9:10,10:10,11:8,12:5,13:8,14:1,15:6,16:1,17:7,18:1,19:6,21:1,22:7,23:1,24:7,26:5,27:1,28:1,29:12};
const planFor=(i,r)=>fs.existsSync(`r${r}/pk/${keys[i]}/plan.json`)?`r${r}/pk/${keys[i]}/plan.json`:null;
const lines=[],done=[];
for(const [i,r] of Object.entries(SRC)){
 const k=keys[i];const svg=`D:/AP-par/out/leak32/r${r}/out/${k}-solution.svg`;const plan=`D:/AP-par/out/leak32/${planFor(i,r)}`;
 if(!fs.existsSync(svg)){console.log('MISSING',i);continue}
 const s=fs.readFileSync(svg,'utf8');
 try{lang.assertSvgStudentLanguage(s,{assetRef:k,advisory:[]})}catch(e){console.log('LANG FAIL',i,String(e.message).slice(0,120));continue}
 const d=`D:/AP-svg-factory/factory/repair-gem/api-fix/${k}`;fs.mkdirSync(d,{recursive:true});
 fs.copyFileSync(plan,d+'/plan.json');fs.copyFileSync(svg,d+'/'+k+'-solution.svg');
 lines.push([k,d+'/'+k+'-solution.svg',d+'/plan.json','API Sonnet 정답 노출 수리'].join('\t'));done.push(k);
}
fs.writeFileSync('fixed-lines.tsv',lines.join('\n')+'\n');fs.writeFileSync('done-keys.txt',done.join('\n')+'\n');console.log(done.length,'ok');
