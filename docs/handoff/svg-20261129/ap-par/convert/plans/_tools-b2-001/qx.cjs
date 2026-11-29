const fs=require('fs'),vm=require('vm');
const [f,id]=process.argv.slice(2);
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const q=ctx.window.questionBank.find(x=>String(x.id)===id);
const o={};for(const k of ['content','choices','answer','solution','image','solutionImage'])if(q[k]!==undefined)o[k]=q[k];
console.log(JSON.stringify(o,null,1));
