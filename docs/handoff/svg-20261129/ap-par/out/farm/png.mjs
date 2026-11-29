// usage: node png.mjs out.png a.svg b.svg ...  (한 장에 모아 PNG)
import {createRequire} from 'node:module'; import fs from 'node:fs';
const req=createRequire('D:/AP-par/farm-wt/.tmp/apmath-visual-engine/dependencies/node_modules/x.js'); const {chromium}=req('playwright');
const [out,...svgs]=process.argv.slice(2);
const b=await chromium.launch({channel:'chrome'}); const p=await b.newPage({viewport:{width:900,height:400}});
await p.setContent('<body style="margin:0;background:#fff">'+svgs.map(s=>`<div style="border-bottom:2px solid #999;padding:6px;max-width:880px">${fs.readFileSync(s,'utf8').replace(/<\?xml[^>]*>/,'')}</div>`).join('')+'</body>');
await p.screenshot({path:out,fullPage:true}); await b.close();
