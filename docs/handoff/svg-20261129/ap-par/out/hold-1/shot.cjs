const {chromium}=require(process.env.GEOMETRY_NODE_MODULES+'/playwright');
(async()=>{const b=await chromium.launch({executablePath:'C:/Users/USER/AppData/Local/ms-playwright/chromium-1200/chrome-win64/chrome.exe'});const p=await b.newPage({viewport:{width:900,height:700}});
for(let i=2;i<process.argv.length;i+=2){await p.goto('file:///'+process.argv[i]);await p.screenshot({path:process.argv[i+1]});}
await b.close();})();
