const {chromium}=require(process.env.GEOMETRY_NODE_MODULES+'/playwright');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:600,height:800}});
await p.goto('file:///'+process.argv[2]);await p.screenshot({path:process.argv[3]});await b.close()})();
