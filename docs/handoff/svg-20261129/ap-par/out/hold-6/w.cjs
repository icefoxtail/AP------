const fs=require("fs");const f="1final/19_왕운중_1학기_기말_중1_수학.js";let t=fs.readFileSync(f,"utf8");
const S=String.fromCharCode(92),B=S+S;
const sol=["마름모의 넓이는 (한 대각선의 길이)$"+B+"times$(다른 대각선의 길이)$"+B+"times"+B+"dfrac{1}{2}$이다.","두 대각선의 길이가 $a$, $b$이므로 넓이는 $"+B+"dfrac{1}{2}"+B+"times a"+B+"times b="+B+"dfrac{ab}{2}$이다.","따라서 정답은 ③이다."].join(S+"n");
const i=t.indexOf('"answer": "3"'); const j=t.indexOf('"solution": "',i); const k=t.indexOf('"',j+13);
// end of the (possibly broken multi-line) string: find the closing quote followed by newline+}
const e=t.indexOf('"\r\n',j+13);
t=t.slice(0,j)+'"solution": "'+sol+t.slice(e);fs.writeFileSync(f,t);
