const t=require("fs").readFileSync("1final/19_금당중_1학기_기말_중1_수학.js","utf8");
console.log(new RegExp('"number": 20,').test(t), new RegExp('"answer": ""').test(t), /"number": 20,[\s\S]*?"answer": ""/.test(t), t.includes('"number": 20,'));
const i=t.indexOf('"number": 20'); console.log(JSON.stringify(t.slice(i,i+14)));
const key="number",v=20;
console.log(new RegExp('("'+key+'": '+v+',[\s\S]*?"answer": )""(,\s*"solution": )""').test(t));
console.log(/"answer": "",\s*"solution": ""/.test(t), /"answer": ""(,\s*"solution": )""/.test(t),/("number": 20,[\s\S]*?"answer": )""(,\s*"solution": )""/.test(t));
const s='("'+key+'": '+v+',[\s\S]*?"answer": )""(,\s*"solution": )""'; console.log(s);
