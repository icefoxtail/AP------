const fs=require('fs');
const todo=fs.readFileSync('D:/AP-svg-factory/survey/hs-sunday-todo.txt','utf8').split(/\r?\n/).filter(Boolean);
const main=fs.readFileSync('main-sim.txt','utf8').split(/\n/).filter(Boolean).map(p=>p.split('/').pop().replace(/\.js$/,''));
const prs=fs.readFileSync('open-prs.txt','utf8');
const ai=fs.readdirSync('C:/AI_WS/tmp/similar-judgment');
const loose=s=>{const m=s.match(/^(\d\d)_([^_]+)_(\d학기)_(중간|기말)_(고\d)/);return m?m.slice(1).join('_'):null};
const subj=s=>{const r=s.replace(/_유사\d*$/,'').split('_');return r.length>5?r.slice(5).join('_'):''};
const idx={};for(const n of [...main.map(x=>['main',x]),...ai.map(x=>['ai',x])]){const k=loose(n[1]);if(k)(idx[k]=idx[k]||[]).push(n[0]+':'+n[1]);}
const keep=[],drop=[];
for(const t of todo){const k=loose(t);const hits=(idx[k]||[]);
 const s=subj(t); const same=hits.filter(h=>{const hs=subj(h.split(':')[1]);return hs===s||!s||!hs});
 if(same.length)drop.push(t+'\t'+same.join(','));else keep.push(t+(hits.length?'\t#other-subject:'+hits.join(','):''));}
fs.writeFileSync('keep.txt',keep.join('\n')+'\n');fs.writeFileSync('drop.txt',drop.join('\n')+'\n');
console.log('keep',keep.length,'drop',drop.length);
