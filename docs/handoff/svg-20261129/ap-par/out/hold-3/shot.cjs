const {chromium}=require('D:/AP-par/data-wt/.tmp/apmath-visual-engine/dependencies/node_modules/playwright');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:900,height:700}});
const R='D:/AP-par/data-wt/archive/assets/images/';
const L={q7:'24_효천고_1학기_중간_고1_기출/q7-solution.svg',q21:'25_효천고_1학기_중간_고1_기출/q21-solution-v2.svg',q20:'25_순천여고_1학기_중간_고1_기출/q20-solution-v2.svg',q23:'25_팔마고_1학기_중간_고1_기출/q23-solution.svg',q22:'26_매산여고_1학기_중간_고1_기출_c/q22-solution.svg'};
for(const k in L){await p.goto('file:///'+R+L[k]);await p.screenshot({path:k+'.png',fullPage:false});}
await b.close()})();
