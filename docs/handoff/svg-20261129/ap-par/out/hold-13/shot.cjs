const {chromium}=require(process.env.GEOMETRY_NODE_MODULES+'/playwright');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:900,height:600}});
for(const [src,out] of JSON.parse(process.argv[2])){await p.goto('file:///'+src);await p.screenshot({path:out});}
await b.close()})();
