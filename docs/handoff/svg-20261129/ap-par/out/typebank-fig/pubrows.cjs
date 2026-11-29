const fs=require('fs');const rows=[];
const runs=['conic1','conic2','c033'];const best=new Map();
for(const r of runs){const d='runs/'+r+'/out/';for(const f of fs.readdirSync(d).filter(f=>f.endsWith('-problem-result.json'))){const j=JSON.parse(fs.readFileSync(d+f,'utf8'));const key=f.replace('-result.json','');if(j.status==='ARCHIVE_BOUND')best.set(key,'D:/AP-par/out/typebank-fig/'+d+key+'-solution.svg');}}
for(const [k,svg] of best){const m=k.match(/^(.*)-q(\d+)-problem$/);rows.push({stem:m[1],qid:+m[2],svg});}
fs.writeFileSync('pub1.json',JSON.stringify(rows,null,1));console.log(rows.length);
