const fs=require('fs');const [,,f,id]=process.argv;
const src=fs.readFileSync(f,'utf8');
const w={};new Function('window',src+';')(w);
const q=w.questionBank.find(x=>String(x.id)===id);
for(const k of Object.keys(q)){console.log('## '+k+': '+(typeof q[k]==='string'?q[k]:JSON.stringify(q[k])));}
