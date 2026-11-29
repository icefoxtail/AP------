const {chromium}=require(process.env.GEOMETRY_NODE_MODULES+'/playwright');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:700,height:700}});
for(let i=2;i<process.argv.length;i+=2){await p.goto('file:///'+process.argv[i]);const el=await p.$('svg');await el.screenshot({path:process.argv[i+1]});}
await b.close();})();
