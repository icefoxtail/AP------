const fs=require('fs');const f=process.argv[2];const src=fs.readFileSync(f,'utf8');const w={};global.window=w;eval(src);
const out='window.examTitle = '+JSON.stringify(w.examTitle)+';\n\nwindow.questionBank = '+JSON.stringify(w.questionBank,null,2)+';\n';
console.log(out===src, out.length, src.length);
