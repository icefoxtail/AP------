const fs=require('fs');const BS=String.fromCharCode(92);const D=BS+BS; // source-level double backslash
const P=process.argv[2];
let s=fs.readFileSync(P,'utf8');let cnt=0;
const out=[];
for(const line of s.split('\n')){
  if(!line.includes(D+'n')){out.push(line);continue;}
  let r='';let i=0;
  while(i<line.length){
    if(line.startsWith(D+'n',i)&&line[i-1]!==BS){
      const prev=line.slice(Math.max(0,i-3),i), next=line[i+3];
      const afterBr=prev.endsWith(D+'[')||prev.endsWith(D+']');
      const nextBr=line.startsWith(D+'[',i+3)||line.startsWith(D+']',i+3);
      const nextLetter=/[a-zA-Z]/.test(next||'');
      if(afterBr||nextBr||!nextLetter){r+=BS+'n';i+=3;cnt++;continue;}
    }
    r+=line[i++];
  }
  out.push(r);
}
fs.writeFileSync(P,out.join('\n'));console.log(P.split('/').pop(),cnt);
