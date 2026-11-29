const fs=require("fs");const [,,f,id,json]=process.argv;
let s=fs.readFileSync(f,"utf8");const upd=JSON.parse(json);
const a=s.indexOf(`\n    "id": ${id},\n`);if(a<0)throw "noid";
let b=s.indexOf(`\n    "id": ${+id+1},\n`);if(b<0)b=s.length;
let seg=s.slice(a,b);
for(const [k,v] of Object.entries(upd)){
 const st=seg.indexOf(`\n    "${k}": `);if(st<0)throw "nofield "+k;
 const vs=st+`\n    "${k}": `.length;let ve;
 if(seg[vs]==="["){ve=seg.indexOf("\n    ]",vs)+6;}else{ve=seg.indexOf("\n",vs);if(seg[ve-1]===",")ve--;}
 const val=Array.isArray(v)?"[\n"+v.map(x=>"      "+JSON.stringify(x)).join(",\n")+"\n    ]":JSON.stringify(v);
 seg=seg.slice(0,vs)+val+seg.slice(ve);
}
fs.writeFileSync(f,s.slice(0,a)+seg+s.slice(b));
