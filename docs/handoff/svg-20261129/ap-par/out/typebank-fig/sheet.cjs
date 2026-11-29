// contact sheet PNG of SVGs for eye review. usage: node sheet.cjs <out.png> <svg...>
const fs=require('fs'),path=require('path');
const {chromium}=require('D:/AP-par/data-wt/.tmp/apmath-visual-engine/dependencies/node_modules/playwright');
(async()=>{const [out,...svgs]=process.argv.slice(2);
 const cells=svgs.map(s=>'<div class=c><div class=t>'+path.basename(s).slice(0,60)+'</div>'+fs.readFileSync(s,'utf8').replace(/<\?xml[^>]*>/,'')+'</div>').join('');
 const html='<html><body style="margin:0;background:#fff"><style>.c{display:inline-block;width:440px;vertical-align:top;margin:6px;border:1px solid #ccc}.c svg{width:430px;height:auto;max-height:420px}.t{font:11px sans-serif}</style>'+cells+'</body></html>';
 const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1380,height:600}});
 await p.setContent(html);await p.waitForTimeout(500);await p.screenshot({path:out,fullPage:true});await b.close();})();
