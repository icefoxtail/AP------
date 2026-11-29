const rows=[[4,5],[3,4,5],[1,2,3,4,5]];const S=new Set();rows.forEach((r,i)=>r.forEach(c=>S.add(i+','+c)));
let tot=0,sq=0;
for(let r1=0;r1<3;r1++)for(let r2=r1;r2<3;r2++)for(let c1=1;c1<=5;c1++)for(let c2=c1;c2<=5;c2++){let ok=true;for(let r=r1;r<=r2&&ok;r++)for(let c=c1;c<=c2;c++)if(!S.has(r+','+c)){ok=false;break}
if(ok){tot++;if(r2-r1===c2-c1)sq++}}
console.log(tot,sq,tot-sq)
