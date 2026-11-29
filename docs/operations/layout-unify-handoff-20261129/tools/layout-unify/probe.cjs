const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-sandbox']});
const p=await b.newPage();
await p.setContent('<div id=a style="zoom:2"><div id=b style="transform:scale(0.5);transform-origin:0 0"><p id=c style="font-size:10px;width:100px">hi</p></div></div>');
console.log(await p.evaluate(()=>{const c=document.getElementById('c');const r=c.getBoundingClientRect();return {fs:getComputedStyle(c).fontSize,z:getComputedStyle(document.getElementById('a')).zoom,zc:getComputedStyle(c).zoom,w:r.width,ow:c.offsetWidth,ua:navigator.userAgent}}));
await b.close();})();
