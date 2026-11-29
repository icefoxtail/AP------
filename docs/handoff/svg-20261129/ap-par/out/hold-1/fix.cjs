const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
const B=String.fromCharCode(92,92);
const re=/\$k..le0\$이면 일차식이 되거나.*?조건에 맞지 않는다\./g;
const m=s.match(re);console.log(m);
if(!m||m.length!==1)throw new Error('nomatch');
const b='$k=0$이면 $-2'+B+'le0$이 모든 $x$에 대하여 성립하므로 해가 존재하고, $k<0$이면 아래로 열린 이차식이므로 $0$ 이하가 되는 값이 생겨 해가 존재한다. 따라서 두 경우 모두 조건에 맞지 않는다.';
fs.writeFileSync(f,s.replace(re,()=>b));
