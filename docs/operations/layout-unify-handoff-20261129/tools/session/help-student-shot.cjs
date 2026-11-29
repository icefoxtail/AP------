const path=require('path'),fs=require('fs'),http=require('http');
const {chromium}=require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const ROOT='D:/AP-worktrees/help-student-20261129', OUT='D:/AI_WS/tmp/help-student2';
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);let f=path.join(ROOT,p);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
const student={id:'s-fake',name:'테스트학생',school_name:'가상중',grade:'중2'};
const exams=[{assignment_id:'a1',exam_id:'e1',title:'가상 단원평가',exam_date:'2026-11-20',is_submitted:0,question_count:10}];
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r)); const port=srv.address().port; const base=`http://127.0.0.1:${port}`;
 const browser=await chromium.launch({channel:'chrome'}); const leaks=[]; const res={};
 for(const [vw,vh,tag] of [[390,844,'m390'],[1366,900,'pc1366']]){
  for(const screen of ['login','home']){
   const ctx=await browser.newContext({viewport:{width:vw,height:vh},serviceWorkers:'block'});
   await ctx.route('**/*',async route=>{const u=new URL(route.request().url());
    if(u.hostname==='127.0.0.1'&&u.port===String(port))return route.continue();
    const ep=u.pathname.replace(/^\/api\//,'');
    const json=o=>route.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'},body:JSON.stringify(o)});
    if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS'}});
    if(ep==='student-portal/home')return json({success:true,student,assignments:[],class_exam_assignments:exams});
    if(ep==='student-portal/exams')return json({success:true,exams});
    if(ep.startsWith('student-portal/'))return json({success:true,packets:[],items:[]});
    return route.abort();});
   ctx.on('request',q=>{const u=new URL(q.url());if(u.hostname!=='127.0.0.1')leaks.push(q.url());});
   if(screen==='home')await ctx.addInitScript(s=>localStorage.setItem('APMATH_STUDENT_PORTAL_SESSION',JSON.stringify({student_id:'s-fake',name:'테스트학생',student_token:'fake-token',pin:'0000'})),null);
   const page=await ctx.newPage(); await page.goto(base+'/apmath/student/index.html',{waitUntil:'networkidle'});
   await page.waitForTimeout(1200);
   // 저절로 뜬 따라 하기가 있으면 닫는다
   const view=await page.evaluate(()=>document.body.dataset.studentView);
   await page.keyboard.press('Escape').catch(()=>{}); await page.waitForTimeout(300);
   const btn=await page.$('button[aria-label="이 화면 도움말 열기"]');
   let overlap=null, box=null;
   if(btn){box=await btn.boundingBox();
     overlap=await page.evaluate(b=>{const out=[];document.querySelectorAll('button,a,input').forEach(e=>{if(e.getAttribute("aria-label")==="이 화면 도움말 열기"||e.closest("[aria-labelledby=aph-panel-title]"))return;const r=e.getBoundingClientRect();if(!r.width)return;if(r.left<b.x+b.width&&r.right>b.x&&r.top<b.y+b.height&&r.bottom>b.y)out.push(e.id||e.className||e.tagName);});return out;},box);
     await btn.click(); await page.waitForTimeout(500);}
   const panel=await page.evaluate(()=>{const p=document.querySelector('[aria-labelledby="aph-panel-title"]');return p?p.innerText.slice(0,300):null;});
   await page.screenshot({path:`${OUT}/${screen}-${tag}.png`});
   res[`${screen}-${tag}`]={view,btn:!!btn,box,overlap,panel};
   await ctx.close();
  }
 }
 console.log(JSON.stringify({res,leaks:leaks.length,leakList:leaks.slice(0,5)},null,1));
 await browser.close(); srv.close();
})().catch(e=>{console.error(e);process.exit(1)});
