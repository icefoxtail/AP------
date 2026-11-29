const {chromium}=require(process.env.GEOMETRY_NODE_MODULES+'/playwright');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:900,height:700}});
for(const f of process.argv.slice(2)){const g=f.split(String.fromCharCode(92)).join('/');await p.goto('file:///'+g);await p.screenshot({path:g.replace(/\.svg$/,'.png'),fullPage:true});}
await b.close();})();
