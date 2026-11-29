const fs=require('fs');const cls=Object.fromEntries(require('./class.json').map(x=>[x.key,x]));
const rows=fs.readFileSync('D:/AP-svg-factory/factory/pub-orig/HOLD.tsv','utf8').split('\n').slice(1).filter(Boolean).map(l=>l.split('\t'));
const c={};const out=[];
for(const [k,r] of rows){const x=cls[k];const s=x?x.state:'NOPASS';const kk=(r.slice(0,22))+'|'+s;c[kk]=(c[kk]||0)+1;out.push([k,r,s,x&&x.side,x&&x.svg]);}
console.log(c);fs.writeFileSync('joined.json',JSON.stringify(out));
