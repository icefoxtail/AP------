import fs from 'node:fs';
import vm from 'node:vm';
const keys=JSON.parse(fs.readFileSync('keys.json','utf8'));
const i=Number(process.argv[2]); const o=keys[i]; const k=o.key;
const m=k.match(/^(.*)-q(\d+)-problem$/);
const R='D:/AP-par/leak32-wt/archive/exams/similar';
let exam; for(const f of fs.readdirSync(R,{recursive:true})) if(String(f).split(String.fromCharCode(92)).join("/").endsWith('/'+m[1]+'.js')) exam=R+'/'+f;
const src=fs.readFileSync(exam,'utf8');
const ctx={window:{},globalThis:{}};ctx.self=ctx.window;
vm.createContext(ctx);try{vm.runInContext(src,ctx)}catch(e){console.log('evalerr',e.message)}
const find=o=>{for(const v of [ctx.window,ctx,ctx.globalThis]) for(const x of Object.values(v)) if(x&&x.questions)return x};
const qs=ctx.window.questionBank;const idx=qs.findIndex(q=>q.id==Number(m[2]));
const q=qs[idx];
console.log('EXAM',exam.replace(R,''),'ordinal',idx+1,'(ordinal for manifest, check)');
console.log('CONTENT',q.content);console.log('CHOICES',JSON.stringify(q.choices));console.log('ANSWER',q.answer);
const cands=o.plans.map(f=>[f,fs.statSync(f).mtimeMs]).sort((a,b)=>b[1]-a[1]);
console.log('PLANS',cands.map(c=>c[0].slice(-60)).join('\n'));
if(cands[0]){fs.copyFileSync(cands[0][0],`plan-${i}.orig.json`);console.log(JSON.stringify(JSON.parse(fs.readFileSync(cands[0][0],'utf8'))))}
console.log('OLDSVG',o.oldSvg);
fs.writeFileSync(`meta-${i}.json`,JSON.stringify({key:k,exam:exam.replace('D:/AP-par/leak32-wt/',''),ordinal:idx+1,qid:q.id}));
