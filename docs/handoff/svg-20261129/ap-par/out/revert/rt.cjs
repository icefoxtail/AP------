const fs=require('fs'),vm=require('vm');const WT='D:/AP-par/data-wt';
const files=fs.readFileSync('campaign-js.tsv','utf8').trim().split('\n').map(l=>l.split('\t')[1]);
let ok=0,bad=[];
for(const f of [...new Set(files)]){const p=WT+'/'+f;if(!fs.existsSync(p))continue;const s=fs.readFileSync(p,'utf8');
 const m=s.match(/^([\s\S]*?(?:window\.questionBank\s*=\s*|questions:\s*))(\[[\s\S]*\])([\s\S]*)$/);
 if(!m){bad.push(f+' nomatch');continue}
 try{const arr=vm.runInNewContext('('+m[2]+')');const re=JSON.stringify(arr,null,2);
 // compare ignoring indentation base
 const norm=x=>x.replace(/^\s+/gm,'');
 if(norm(re)===norm(m[2]))ok++;else bad.push(f+' diff')}catch(e){bad.push(f+' err '+e.message.slice(0,40))}}
console.log(ok,bad.length,bad.slice(0,10));
