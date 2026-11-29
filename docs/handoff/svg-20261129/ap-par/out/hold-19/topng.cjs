const {chromium}=require("D:/AP-par/data-wt/.tmp/apmath-visual-engine/dependencies/node_modules/playwright");
const fs=require("fs");
(async()=>{const [,,svg,png]=process.argv;const b=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe"});const p=await b.newPage({viewport:{width:900,height:700}});
await p.setContent('<body style="margin:0;background:#fff">'+fs.readFileSync(svg,"utf8")+'</body>');
const el=await p.$("svg");await el.screenshot({path:png});await b.close();})();
