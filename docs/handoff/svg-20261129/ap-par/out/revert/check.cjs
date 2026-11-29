const fs=require('fs'),vm=require('vm');const WT='D:/AP-par/data-wt/';
const files=fs.readFileSync('js-all.txt','utf8').split('\n').filter(Boolean);let bad=0,cnt=0;const del=new Set(fs.readFileSync('del.txt','utf8').split('\n').filter(Boolean));
for(const f of files){const s=fs.readFileSync(WT+f,'utf8');try{vm.runInNewContext(s,{window:{}})}catch(e){console.log('PARSE',f,e.message);bad++;continue}
 for(const m of s.matchAll(/assets\/images\/[^"'\ )<>]*\.(?:svg|png|jpe?g)/g)){const p='archive/'+m[0];cnt++;if(!fs.existsSync(WT+p)||del.has(p)){console.log('MISSING',f,p);bad++}}}
console.log('files',files.length,'refs',cnt,'bad',bad);
