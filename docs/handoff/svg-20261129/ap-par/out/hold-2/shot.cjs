const {chromium}=require(process.env.GEOMETRY_NODE_MODULES+'/playwright');
(async()=>{const b=await chromium.launch({executablePath:'C:/Users/USER/AppData/Local/ms-playwright/chromium_headless_shell-1200/chrome-headless-shell-win64/chrome-headless-shell.exe'});const p=await b.newPage({viewport:{width:800,height:900}});
for(let i=2;i<process.argv.length;i+=2){await p.goto('file:///'+process.argv[i]);await p.waitForTimeout(300);await p.screenshot({path:process.argv[i+1],fullPage:false});}
await b.close()})();
