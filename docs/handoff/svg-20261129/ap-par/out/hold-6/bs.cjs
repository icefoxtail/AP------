const fs=require("fs");const B=String.fromCharCode(92)+String.fromCharCode(92);
for(const f of process.argv.slice(2)){let t=fs.readFileSync(f,"utf8");
 t=t.replace(/"solution": "([^"\r\n]*)(?:\n[^"\r\n]*)*"/g,m=>m.replace(/(?<![\a-z])(dfrac|times|square)(?![a-z])/g,B+"$1"));
 fs.writeFileSync(f,t);}
