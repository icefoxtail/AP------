const fs=require('fs'),crypto=require('crypto');
const A='revert';let taken=[],c=0,m=0;
for(const g of ['m2','m3']){for(const p of fs.readFileSync('paths-'+g+'.txt','utf8').split('\n').filter(Boolean)){
 const h=crypto.createHash('md5').update(p).digest('hex').slice(0,20);const d='D:/AP-par/claims/'+h;
 try{fs.mkdirSync(d);fs.writeFileSync(d+'/owner',A+'\t'+p+'\n');c++}catch(e){let o='';try{o=fs.readFileSync(d+'/owner','utf8').split('\t')[0]}catch(_){}if(o===A)m++;else taken.push(o+'\t'+p)}}}
console.log('claimed',c,'mine',m,'taken',taken.length);console.log(taken.join('\n'));
