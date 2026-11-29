const fs=require('fs'),vm=require('vm');
const [f,...q]=process.argv.slice(2);
const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});
for(const x of w.questionBank){if(q.includes(String(x.id))){const o={...x};for(const k of ['standardUnit','subUnit','curriculum','standardUnitKey','subUnitKey','subUnitClassificationDepth','standardUnitOrder','tags','wide','layoutTag'])delete o[k];console.log(JSON.stringify(o,null,1).slice(0,5000));}}
