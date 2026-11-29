const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const { pageMeasure } = require('./measure.cjs');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-sandbox']});
const p=await b.newPage();
await p.setContent(`<div id=print-area><div class=page style="width:800px"><div class=grid-col style="width:300px;float:left">
<div class=q-box><div class=q-num>1.</div><div class=ap-slot-content style="zoom:.5"><div class=q-content style="font-size:20px">a<div style="overflow:hidden;height:20px"><div style="height:80px">x</div></div><img width=120 height=30><mjx-container style="overflow:hidden;height:5px"><span style="display:block;height:50px"></span></mjx-container></div></div></div>
<div class=q-box><div class=q-num>2.</div><div class=q-content style="transform:scale(.5);font-size:20px">b</div></div></div>
<div class=grid-col style="width:300px;float:left"><div class=q-box><div class=q-num>3.</div><div class=q-content>c</div></div></div></div></div>`);
const m=await p.evaluate(pageMeasure);
console.log(JSON.stringify(m.questions,null,0).replace(/\},\{/g,'},\n{'));
await b.close();})();
