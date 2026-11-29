const fs=require('fs');const f=fs.readdirSync('.').find(x=>x.startsWith('기하_176_'));let s=fs.readFileSync(f,'utf8');
const BS=String.fromCharCode(92);
const lines=s.split('\n');let i=lines.findIndex(l=>l.includes('"content"'));let l=lines[i];
l=l.split(BS+BS+'theta').join('@@T');
l=l.split(BS+'theta').join(BS+BS+'theta');
l=l.split('$cos@@T').join('$'+BS+BS+'cos'+BS+BS+'theta').split('@@T').join(BS+BS+'theta');
lines[i]=l;fs.writeFileSync(f,lines.join('\n'));
