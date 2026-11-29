const path=require('path');const http=require('http');const fs=require('fs');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const ROOT=process.argv[2]; const TAG=process.argv[3];
const OUT='D:/AI_WS/tmp/wrong-phone-fig';
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);const f=path.join(ROOT,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return;}r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});r.end(d);});});
srv.listen(0,async()=>{const port=srv.address().port;const origin=`http://127.0.0.1:${port}`;
const browser=await chromium.launch({channel:'chrome'});let leaked=[];
const results=[];
for (const [w,h,mode] of [[390,844,'exam'],[390,844,'sol'],[1366,900,'exam']]) {
 const ctx=await browser.newContext({viewport:{width:w,height:h},serviceWorkers:'block'});
 await ctx.route('**/*',route=>{const u=route.request().url();if(u.startsWith(origin)||u.startsWith('data:')||u.startsWith('blob:'))return route.continue();leaked.push(u);return route.abort();});
 const file=`${origin}/archive/exams/original/middle/m2/2mid/19_신흥중_2학기_중간_중2_수학.js`;
 const items=[1,2,3].map(n=>({sourceArchiveFile:file,archiveFile:file,questionNo:n,sourceQuestionNo:n,examTitle:'그림 검수',correctRate:40}));
 const payload={mode:'class',printTitle:'그림 검수',className:'QA 반',gradeName:'중2',createdDate:'2026-11-29',scope:'class',typeMode:'mostWrong',options:{},recipients:[],classWrongItems:items,gradeWrongItems:[],typeItems:[]};
 await ctx.addInitScript(p=>{try{sessionStorage.setItem('AP_CLINIC_PRINT_PAYLOAD',p);}catch(e){}},JSON.stringify(payload));
 const page=await ctx.newPage();
 await page.goto(`${origin}/apmath/wrong_print_engine.html?fit=screen&mode=${mode}&studentReview=1`,{waitUntil:'load'});
 await page.waitForTimeout(6000);
 const figs=await page.evaluate(()=>Array.from(document.querySelectorAll('#print-area .q-image-wrap img, #print-area .sol-image-wrap img, #print-area .q-content img')).map(i=>{const r=i.getBoundingClientRect();return {src:(i.getAttribute('src')||'').slice(-28),w:Math.round(i.offsetWidth),h:Math.round(i.offsetHeight),screenW:Math.round(r.width),screenH:Math.round(r.height),mh:getComputedStyle(i).maxHeight,mw:getComputedStyle(i).maxWidth};}));
 results.push({w,mode,figs});
 await page.screenshot({path:`${OUT}/${TAG}-${w}-${mode}.png`,fullPage:false});
 await ctx.close();
}
console.log(JSON.stringify(results,null,1));console.log('LEAKED',leaked.length,leaked.slice(0,5));
await browser.close();srv.close();});
