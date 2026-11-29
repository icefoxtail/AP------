import {execFileSync, spawn} from 'node:child_process';
import fs from 'node:fs';
import vm from 'node:vm';
const REPO='C:/Users/USER/Desktop/AP------', REF='origin/main';
const all=fs.readFileSync('allrepo.txt','utf8').split('\n').filter(Boolean);
const S=new Set(all);
const jsFiles=all.filter(f=>f.startsWith('archive/exams/')&&f.endsWith('.js')&&!f.includes('_plans/'));
function catBatch(paths){return new Promise((res,rej)=>{const p=spawn('git',['-C',REPO,'cat-file','--batch'],{stdio:['pipe','pipe','inherit']});const ch=[];p.stdout.on('data',d=>ch.push(d));p.on('error',rej);p.on('close',()=>{const buf=Buffer.concat(ch);const out=[];let i=0;for(const _ of paths){const nl=buf.indexOf(10,i);const hdr=buf.slice(i,nl).toString();const m=hdr.match(/ (\d+)$/);if(!m){out.push(null);i=nl+1;continue}const n=+m[1];out.push(buf.slice(nl+1,nl+1+n).toString('utf8'));i=nl+1+n+1}res(out)});for(const f of paths)p.stdin.write(`${REF}:${f}\n`);p.stdin.end()})}
const texts=await catBatch(jsFiles);
const norm=p=>{const o=[];for(const s of p.split('/')){if(s==='..')o.pop();else if(s!=='.')o.push(s)}return o.join('/')};
const refs=new Map(); // repoPath -> [{file,id,field}]
const rows=[];
function walk(v,cb,path){if(typeof v==='string')cb(v,path);else if(Array.isArray(v))v.forEach((x,i)=>walk(x,cb,path+'['+i+']'));else if(v&&typeof v==='object')for(const k in v)walk(v[k],cb,path?path+'.'+k:k)}
function resolve(file,p){p=p.split('?')[0].split('#')[0];const dir=file.split('/').slice(0,-1).join('/');const base=file.split('/').pop().replace(/\.js$/,'');
 const c=[];if(p.startsWith('assets/'))c.push('archive/'+p);
 c.push(norm(dir+'/'+p));if(p.startsWith('../'))c.push(p.replace(/^\.\.\//,'archive/'));
 c.push('archive/assets/images/'+base+'/'+p.split('/').pop());
 if(/^[^/]+\/[^/]+\.(svg|png)$/.test(p))c.push('archive/assets/images/'+p);
 return c}
jsFiles.forEach((f,k)=>{const t=texts[k];if(!t)return;let bank;try{const c={window:{}};vm.createContext(c);vm.runInContext(t,c,{timeout:5000});bank=c.window.questionBank||c.window.QUESTION_BANK||c.questionBank}catch{bank=null}
 if(!Array.isArray(bank))return;
 for(const q of bank){walk(q,(s,path)=>{const found=[];if(/^[^\s<>"']+\.(svg|png)(\?[^\s]*)?$/i.test(s))found.push(s);for(const m of s.matchAll(/(?:src|href)=["']([^"']+\.(?:svg|png)[^"']*)["']/gi))found.push(m[1]);
  for(const p of found){if(p.startsWith('data:'))continue;const c=resolve(f,p);const hit=c.find(x=>S.has(x));rows.push({file:f,id:q.id,field:path,path:p,hit:hit||null});if(hit){if(!refs.has(hit))refs.set(hit,[]);refs.get(hit).push({file:f,id:q.id,field:path})}}},'')}});
fs.writeFileSync('scan2.json',JSON.stringify({rows,refs:[...refs.entries()]}));
console.log('rows',rows.length,'missing',rows.filter(r=>!r.hit&&!r.file.includes('test-fixtures')).length,'refd',refs.size);
