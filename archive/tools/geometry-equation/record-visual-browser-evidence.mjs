import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {repoRoot,assertOutput,launchBrowser,sameOriginExamImageUrl,captureTimeoutMs} from './visual-browser-runtime.mjs';
import {captureExamOutputKey} from './production/capture-exam-output-key.mjs';
import {sha256} from './verify-visual-engine-static.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from './verify-rendered-layout.mjs';
import {acceptArchiveViolations} from './production/score-candidate.mjs';// score gate: answers true only in a scored re-render (render-plan --accept-scored), else false
import {fileRef,readBoundFile} from '../pipeline-core/canonical.mjs';
import {SOURCE_QUESTION_ID_PATTERN} from '../pipeline-core/question-uid.mjs';
import {loadBank,bankAliasSuffix} from './build-visual-render-matrix.mjs';

// Slack for sub-pixel layout when judging a target box (the page-wide check allowed 2 px too).
export const BOX_OVERFLOW_TOLERANCE_PX=2;

// What the page state says about a row. A row that names targets (a figure under test, or an envelope probe) is judged on those targets (2026-11-23): what the
// student sees of THIS figure. What is wrong elsewhere in the same exam page (another question's missing picture, a wide formula, a question count) is the exam's,
// not this figure's: it is returned as a pageNote (scope EXAM) and does not fail the row. A row with no target keeps judging the whole page, as before.
// One target (a figure id, or an envelope probe id) on its own: its question box overflowing (figure rows only) is an error, a picture of its own question that did not load is a
// TARGET_BOX note carrying the target id. Pure: takes the page state, the matrix row item and the target id, so a run over several targets of one exam judges each one separately.
export function judgeArchiveTarget(state,item,targetId){
  const errors=[],pageNotes=[];
  const figure=(state.targets||[]).find(target=>target.id===targetId);
  if(figure?.boxOverflow&&(figure.boxOverflow.scrollOverflowPx>BOX_OVERFLOW_TOLERANCE_PX||figure.boxOverflow.imageOutsidePx>BOX_OVERFLOW_TOLERANCE_PX))errors.push('TARGET_HORIZONTAL_OVERFLOW:'+targetId);
  const own=(state.failedImages||[]).filter(v=>(v.targetIds||(v.inTargetBox?[targetId]:[])).includes(targetId));
  if(own.length)pageNotes.push({scope:'TARGET_BOX',targetId,code:'ARCHIVE_IMAGE_LOAD_FAIL',images:own.map(v=>v.src)});
  return {errors,pageNotes};
}

// What the page state says about a row: the exam-page level (see above) plus each target through judgeArchiveTarget.
export function judgeArchivePage(state,item){
  const errors=[],pageNotes=[];
  const targetIds=[...new Set([...(state.targets||[]).map(target=>target.id),...(item.assets||[]).map(asset=>asset.id),...(item.envelopeTargets||[]).map(target=>target.id)])];
  const scoped=(item.assets?.length||0)+(item.envelopeTargets?.length||0)>0;
  const pageLevel=(code,detail)=>{if(scoped)pageNotes.push({scope:'EXAM',code,...detail});else errors.push(code);};
  if(state.questionBlocks!==item.questionCount)pageLevel('ARCHIVE_QCOUNT_FAIL',{questionBlocks:state.questionBlocks,expected:item.questionCount});
  if(!state.pageCount||!state.mathJaxReady)errors.push('ARCHIVE_RENDER_NOT_READY');// nothing to measure on a page that did not render
  else if(state.errorText)pageLevel('ARCHIVE_RENDER_NOT_READY',{errorText:String(state.errorText).slice(0,200)});
  if(state.horizontalOverflow)pageLevel('ARCHIVE_HORIZONTAL_OVERFLOW',{});
  if(!state.allImagesLoaded)pageLevel('ARCHIVE_IMAGE_LOAD_FAIL',{images:(state.failedImages||[]).filter(v=>!v.inTargetBox).map(v=>v.src)});
  if(scoped)for(const id of targetIds){const verdict=judgeArchiveTarget(state,item,id);errors.push(...verdict.errors);pageNotes.push(...verdict.pageNotes);}
  return {errors,pageNotes};
}

export function normalizeArchiveImageUrlPath(url){
  try{return decodeURIComponent(new URL(url,'http://archive.invalid').pathname);}catch{return null;}
}

export function archiveAssetSha256(value){
  if(typeof value!=='string'||!/^[a-f0-9]{64}$/.test(value))throw Error('ARCHIVE_ASSET_SHA256_INVALID');
  return value;
}

function writeArchiveAbortEvidence(run,attempt,cleanup){
  const folder=assertOutput(path.join(run,'archive-render',attempt));fs.mkdirSync(folder,{recursive:true});
  const evidence={schemaVersion:'ARCHIVE_BROWSER_CAPTURE_ABORTED_v1',status:'ABORTED',attempt,reason:'ARCHIVE_CAPTURE_CANCELLED',cleanup};
  const abortPath=path.join(folder,'ABORTED.json');fs.writeFileSync(abortPath,JSON.stringify(evidence,null,2)+'\n',{flag:'wx'});
  const error=Error('ARCHIVE_CAPTURE_CANCELLED');error.code='ARCHIVE_CAPTURE_CANCELLED';error.cleanup=cleanup;error.abortEvidenceRef=path.relative(repoRoot,abortPath).replaceAll('\\','/');return error;
}

function persistArchiveAbortEvidence(run,attempt,error,cleanup){
  const folder=assertOutput(path.join(run,'archive-render',attempt));fs.mkdirSync(folder,{recursive:true});
  const evidence={schemaVersion:'ARCHIVE_BROWSER_CAPTURE_ABORTED_v1',status:'ABORTED',attempt,reason:'ARCHIVE_CAPTURE_CANCELLED',cleanup};
  const abortPath=path.join(folder,'ABORTED.json');
  if(fs.existsSync(abortPath)){
    const previous=JSON.parse(fs.readFileSync(abortPath,'utf8'));
    if(previous.schemaVersion!=='ARCHIVE_BROWSER_CAPTURE_ABORTED_v1'||previous.status!=='ABORTED'||previous.attempt!==attempt||previous.reason!=='ARCHIVE_CAPTURE_CANCELLED')throw Error('ARCHIVE_ABORT_EVIDENCE_CONFLICT');
  }else fs.writeFileSync(abortPath,JSON.stringify(evidence,null,2)+'\n',{flag:'wx'});
  error.code='ARCHIVE_CAPTURE_CANCELLED';error.cleanup=cleanup;error.abortEvidenceRef=path.relative(repoRoot,abortPath).replaceAll('\\','/');return error;
}

export async function recordArchiveEvidence({run,attempt='attempt-01',signal,onProgress,blockExternalRequests=false,fullPageScreenshot=true}={}) {
  if(signal!==undefined&&(!signal||typeof signal.aborted!=='boolean'||typeof signal.addEventListener!=='function'||typeof signal.removeEventListener!=='function'))throw Error('ARCHIVE_CAPTURE_SIGNAL_INVALID');
  if(onProgress!==undefined&&typeof onProgress!=='function')throw Error('ARCHIVE_PROGRESS_HOOK_INVALID');
  if(typeof blockExternalRequests!=='boolean')throw Error('ARCHIVE_NETWORK_POLICY_INVALID');
  if(!/^[A-Za-z0-9_-]+$/.test(attempt))throw Error('INVALID_EVIDENCE_ATTEMPT');
  run=assertOutput(run);if(signal?.aborted)throw writeArchiveAbortEvidence(run,attempt,{serverWasListening:false,browserWasLaunched:false,browserClosed:true,serverClosed:true});
  const matrix=JSON.parse(fs.readFileSync(path.join(run,'archive-render-matrix.json'),'utf8'));
  if(matrix.synthetic!==false||sha256(fs.readFileSync(path.join(repoRoot,'archive/engine.html')))!==matrix.engineSha256)throw Error('STALE_ENGINE_MATRIX');
  const overrides=new Map(matrix.sources.map(v=>['/'+v.sourcePath,assertOutput(path.join(repoRoot,v.candidatePath))]));
  for(const source of matrix.sources)for(const asset of source.assets||[])if(asset.archivePath){
    if(!/^assets\/images\/[\p{L}\p{N}_.\/-]+$/u.test(asset.archivePath)||asset.archivePath.split('/').some(part=>!part||part==='.'||part==='..'))throw Error('INVALID_ARCHIVE_ASSET_REFERENCE');
    overrides.set('/archive/'+asset.archivePath,assertOutput(path.join(repoRoot,asset.path)));
  }
  for(const source of matrix.sources){if(sha256(fs.readFileSync(path.join(repoRoot,source.sourcePath)))!==source.sourceSha256||sha256(fs.readFileSync(assertOutput(path.join(repoRoot,source.candidatePath))))!==source.candidateSha256)throw Error('STALE_SOURCE_MATRIX');for(const asset of source.assets||[])if(sha256(fs.readFileSync(assertOutput(path.join(repoRoot,asset.path))))!==archiveAssetSha256(asset.sha256))throw Error('STALE_ASSET_MATRIX');}
  const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff':'font/woff','.woff2':'font/woff2','.ico':'image/x-icon'};
  const server=http.createServer((req,res)=>{
    try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=overrides.get(pathname)||path.resolve(repoRoot,'.'+pathname);const extension=path.extname(file).toLowerCase();if(!file.startsWith(path.resolve(repoRoot)+path.sep)||!types[extension]||!fs.existsSync(file)){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':types[extension],'Cache-Control':'no-store'});res.end(fs.readFileSync(file));}catch(error){res.writeHead(400);res.end();}
  });
  let browser=null,serverWasListening=false,browserClosePromise=null,serverClosePromise=null,browserCloseError=null,serverCloseError=null,cancellationError=null,base='';
  const closeBrowser=()=>{if(!browser)return Promise.resolve();browserClosePromise||=browser.close().catch(error=>{browserCloseError=String(error);});return browserClosePromise;};
  const closeServer=()=>{if(!server.listening)return serverClosePromise||Promise.resolve();serverClosePromise||=new Promise(resolve=>{server.close(error=>{if(error)serverCloseError=String(error);resolve();});server.closeAllConnections?.();});return serverClosePromise;};
  const makeCancellationError=()=>{if(!cancellationError){cancellationError=Error('ARCHIVE_CAPTURE_CANCELLED');cancellationError.code='ARCHIVE_CAPTURE_CANCELLED';}return cancellationError;};
  const checkCancelled=()=>{if(signal?.aborted)throw makeCancellationError();};
  const abortListener=()=>{makeCancellationError();if(server.listening){server.closeAllConnections?.();void closeServer();}if(browser)void closeBrowser();};
  signal?.addEventListener('abort',abortListener,{once:true});
  const rows=[],folder=assertOutput(path.join(run,'archive-render',attempt));fs.mkdirSync(folder,{recursive:true});
  try {
    checkCancelled();
    await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});serverWasListening=true;
    checkCancelled();base='http://127.0.0.1:'+server.address().port;onProgress?.({event:'SERVER_LISTENING',attempt,port:server.address().port});
    browser=await launchBrowser();
    checkCancelled();onProgress?.({event:'BROWSER_LAUNCHED',attempt,browserVersion:browser.version()});
    for(const item of matrix.rows) {
      checkCancelled();
      const page=await browser.newPage({viewport:{width:item.width,height:item.height}});const consoleErrors=[];const responses=[];const responsePromises=[];const externalRequests=[];
      if(blockExternalRequests){
        const localOrigin=new URL(base).origin;
        await page.route('**/*',async route=>{
          const requestUrl=route.request().url();let origin;
          try{origin=new URL(requestUrl).origin;}catch{origin='';}
          if(origin===localOrigin||requestUrl.startsWith('data:')||requestUrl.startsWith('blob:'))return route.continue();
          externalRequests.push({url:requestUrl,resourceType:route.request().resourceType()});
          return route.abort('blockedbyclient');
        });
      }
      page.on('pageerror',error=>consoleErrors.push(String(error)));
      page.on('response',r=>{responsePromises.push((async()=>{try{const bytes=await r.body();responses.push({url:r.url(),status:r.status(),sha256:sha256(bytes),bytes:bytes.length});}catch(error){responses.push({url:r.url(),status:r.status(),error:String(error)});}})());});
      const prefix=item.id+'-'+item.mode+'-'+item.viewport;const errors=[];const pageNotes=[];let state={};const layouts=[];
      try {
        await page.goto(sameOriginExamImageUrl(base+item.urlPath),{waitUntil:'domcontentloaded',timeout:captureTimeoutMs(60000)});checkCancelled();
        const readiness=page.waitForFunction(({mode,count})=>{
          // The Archive page reports its own render failure in dataset.apRenderError: fail at once with that code instead of waiting out the timeout.
          const renderError=document.documentElement.dataset.apRenderError,titleNode=document.getElementById('ctrl-title');if(renderError||(titleNode&&titleNode.innerText==='시험지 데이터를 불러올 수 없습니다'))throw new Error('ARCHIVE_PAGE_RENDER_ERROR:'+String(renderError||'NO_CODE').slice(0,200));
          const root=document.getElementById('print-area');
          if(!root||!root.querySelector('.page'))return false;
          const readiness=document.documentElement.dataset.apPrintReadiness;
          if(readiness){const state=JSON.parse(readiness);if(state.failed||!['RENDER_READY','PRINT_READY'].includes(state.state))return false;}
          const numbers=[...root.querySelectorAll(mode==='ans'?'.ans-n':'.q-num')].map(v=>v.textContent.match(/^\s*(\d+)/)?.[1]).filter(Boolean);
          return new Set(numbers).size===count;
        },{mode:item.mode,count:item.questionCount},{timeout:captureTimeoutMs(60000)});
        const readinessResult=readiness.then(()=>null,error=>error);
        onProgress?.({event:'PAGE_READINESS_WAIT',attempt,rowId:item.id,urlPath:item.urlPath});
        const readinessError=await readinessResult;
        if(readinessError){if(signal?.aborted)checkCancelled();throw readinessError;}
        checkCancelled();
        await page.evaluate(async()=>{if(window.MathJax?.startup?.promise)await window.MathJax.startup.promise;await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));if(window.APPrintRuntime?.waitUntilReady)await window.APPrintRuntime.waitUntilReady();});checkCancelled();
        state=await page.evaluate(async({mode,assets,envelopeTargets})=>{
          const root=document.getElementById('print-area');
          const numberNodes=[...root.querySelectorAll(mode==='ans'?'.ans-n':'.q-num')];
          const numbers=numberNodes.map(v=>v.textContent.match(/^\s*(\d+)/)?.[1]).filter(Boolean);const count=new Set(numbers).size;
          const rect=b=>b?{x:b.x,y:b.y,width:b.width,height:b.height}:null;
          const styleRecord=e=>{const s=getComputedStyle(e);return{width:s.width,height:s.height,maxWidth:s.maxWidth,maxHeight:s.maxHeight,objectFit:s.objectFit,transform:s.transform,paddingLeft:s.paddingLeft,paddingRight:s.paddingRight,borderLeftWidth:s.borderLeftWidth,borderRightWidth:s.borderRightWidth};};
          const contentWidth=e=>{if(!e)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e),px=v=>parseFloat(v)||0;return r.width-px(s.paddingLeft)-px(s.paddingRight)-px(s.borderLeftWidth)-px(s.borderRightWidth);};
          const boxOverflowOf=(box,imageRect)=>{if(!box)return null;const r=box.getBoundingClientRect();return{scrollOverflowPx:Math.max(0,box.scrollWidth-box.clientWidth),imageOutsidePx:imageRect?Math.max(0,r.x-imageRect.x,imageRect.x+imageRect.width-(r.x+r.width)):0};};
          const targetBoxes=new Map();// target id -> the question box it sits in
          const images=[...root.querySelectorAll('img')];const targets=assets.map(asset=>{
            const expected=asset.archivePath?'/archive/'+asset.archivePath:'/'+asset.path.replace(/^archive\//,'');
            const image=images.find(i=>{try{return decodeURIComponent(new URL(i.src).pathname)===expected;}catch{return false;}}),wrapper=image?.closest('.sol-image-wrap'),meta=image?.closest('.sol-meta'),box=image?.closest('.q-box');
            const b=image?.getBoundingClientRect();if(box)targetBoxes.set(asset.id,box);
            // Overflow of the target question's own box (2026-11-23): its content wider than the box, or the figure poking out of it. This, not the whole page, is what the student sees of this figure.
            return{id:asset.id,src:image?.src||'',loaded:!!image?.complete&&image.naturalWidth>0,rect:rect(b),sizeClass:asset.sizeClass||wrapper?.className?.match(/image-(small|medium|large|full)/)?.[1]||null,naturalWidth:image?.naturalWidth||null,naturalHeight:image?.naturalHeight||null,computedStyle:image?styleRecord(image):null,wrapperRect:rect(wrapper?.getBoundingClientRect()),solutionMetaRect:rect(meta?.getBoundingClientRect()),solutionMetaContentWidth:contentWidth(meta),qBoxRect:rect(box?.getBoundingClientRect()),sourceRef:box?.dataset.sourceRef||null,boxOverflow:boxOverflowOf(box,b)};
          });
          // Images that did not load, split by where they sit: inside a target question's box (a target box is one a target figure or envelope probe sits in) or elsewhere in the exam.
          for(const target of envelopeTargets||[]){const number=Number(target.displayOrdinal||target.questionId);const box=[...root.querySelectorAll('.q-box')].find(candidate=>Number(candidate.querySelector('.q-num')?.textContent.match(/^\s*(\d+)/)?.[1])===number);if(box)targetBoxes.set(target.id,box);}
          const excerpt=src=>{try{return decodeURIComponent(new URL(src).pathname).split('/').filter(Boolean).slice(-3).join('/');}catch{return String(src||'').slice(-80);}};
          const failedImages=images.filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>{const targetIds=[...targetBoxes].filter(([,b])=>b.contains(i)).map(([id])=>id);return{src:excerpt(i.src),inTargetBox:targetIds.length>0,targetIds};});
          const targetBoxOverflows=[...targetBoxes].map(([id,b])=>({id,...boxOverflowOf(b,null)}));
          const displayEnvelopes=[];
          for(const target of envelopeTargets||[]){
            const number=Number(target.displayOrdinal||target.questionId);
            const box=[...root.querySelectorAll('.q-box')].find(candidate=>Number(candidate.querySelector('.q-num')?.textContent.match(/^\s*(\d+)/)?.[1])===number);
            const meta=box?.querySelector('.sol-meta'),qBoxRect=rect(box?.getBoundingClientRect()),solutionMetaRect=rect(meta?.getBoundingClientRect()),solutionMetaContentWidth=contentWidth(meta);
            const errors=[];if(!box)errors.push('ENVELOPE_TARGET_QBOX_MISSING');if(!meta)errors.push('ENVELOPE_TARGET_SOLUTION_META_MISSING');if(!Number.isFinite(solutionMetaContentWidth)||solutionMetaContentWidth<=0)errors.push('ENVELOPE_TARGET_SOLUTION_META_CONTENT_WIDTH_MISSING');
            const profiles=[];
            if(target.inPageProbe){
              // A measurement-only placeholder was present during the Archive's own pagination.
              // Read its actual painted rectangle, including any ancestor zoom and transforms.
              const expected='/archive/'+target.inPageProbe.archivePath;
              const matching=[...(meta?.querySelectorAll('.sol-image-wrap img')||[])].filter(img=>{
                try{return decodeURIComponent(new URL(img.src).pathname)===expected;}catch{return false;}
              });
              const image=matching.length===1?matching[0]:null,wrapper=image?.closest('.sol-image-wrap');
              const imageRect=rect(image?.getBoundingClientRect());
              if(!image||!image.complete||image.naturalWidth!==target.intrinsicSvg.width||image.naturalHeight!==target.intrinsicSvg.height||!imageRect||imageRect.width<=0||imageRect.height<=0||!wrapper?.classList.contains('image-'+target.sizeClasses[0])){
                errors.push('ENVELOPE_IN_PAGE_PLACEHOLDER_INVALID');
              }else{
                profiles.push({status:'PASS',sizeClass:target.sizeClasses[0],imageRect,wrapperRect:rect(wrapper.getBoundingClientRect()),naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,computedStyle:styleRecord(image),dataScale:image.getAttribute('data-scale'),transformChain:[image,wrapper,meta,box].map(node=>getComputedStyle(node).transform),boxZoom:getComputedStyle(box).zoom});
              }
            }else if(meta&&solutionMetaRect&&Number.isFinite(solutionMetaContentWidth)&&solutionMetaContentWidth>0){
              const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+target.intrinsicSvg.width+'" height="'+target.intrinsicSvg.height+'" viewBox="0 0 '+target.intrinsicSvg.width+' '+target.intrinsicSvg.height+'"><rect width="100%" height="100%" fill="white"/></svg>';
              const dataUrl='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
              for(const sizeClass of target.sizeClasses||[]){
              const host=document.createElement('div');host.style.cssText='position:fixed;left:-100000px;top:0;width:'+solutionMetaContentWidth+'px;margin:0;padding:0;border:0;overflow:visible;visibility:hidden;pointer-events:none;';
                const wrapper=document.createElement('span');wrapper.className='sol-image-wrap image-'+sizeClass;
                const image=document.createElement('img');image.src=dataUrl;
                // 2026-11-19: a figure whose exam question carries solutionImageScale (30-100, % of the column) is probed with the same data-scale the page writes, so the measured profile is the real display.
                if(Number.isFinite(target.solutionImageScale))image.setAttribute('data-scale',String(target.solutionImageScale));
                wrapper.appendChild(image);host.appendChild(wrapper);document.body.appendChild(host);
                try{
                  await image.decode();
                  // 2026-11-11: the page sizes an SVG solution figure by its natural width (x k), whatever the size class; the probe applies the page's own helper so the measured profile equals the real display.
                  if(window.APSolutionRenderExecutor?.applySolutionSvgDisplayWidth)window.APSolutionRenderExecutor.applySolutionSvgDisplayWidth(wrapper);
                  const imageRect=rect(image.getBoundingClientRect()),wrapperRect=rect(wrapper.getBoundingClientRect()),computedStyle=styleRecord(image);
                  const chain=[image,wrapper,meta,box].map(node=>getComputedStyle(node).transform);
                  profiles.push({status:image.naturalWidth===target.intrinsicSvg.width&&image.naturalHeight===target.intrinsicSvg.height?'PASS':'FAIL',sizeClass,imageRect,wrapperRect,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,computedStyle,transformChain:chain});
                }catch(error){profiles.push({status:'FAIL',sizeClass,error:String(error)});}
                host.remove();
              }
            }
            displayEnvelopes.push({status:errors.length||profiles.some(p=>p.status!=='PASS')?'FAIL':'PASS',id:target.id,...(target.inPageProbe?{measurementMode:'IN_PAGE_PLACEHOLDER',placeholder:target.inPageProbe,solutionFit:box?.dataset.solFit||null,solutionShrink:box?.dataset.solShrink||null}:{}),...(Number.isFinite(target.solutionImageScale)?{solutionImageScale:target.solutionImageScale}:{}),questionId:target.questionId,displayOrdinal:number,sourceRef:box?.dataset.sourceRef||null,sourceAuthorityStatus:target.sourceAuthorityStatus||'MEASUREMENT_ONLY',qBoxRect,solutionMetaRect,solutionMetaContentWidth,existingSolutionImage:meta?.querySelector('.sol-image-wrap img')?(()=>{const img=meta.querySelector('.sol-image-wrap img');return{src:img.src,rect:rect(img.getBoundingClientRect()),computedStyle:styleRecord(img)};})():null,intrinsicSvg:target.intrinsicSvg,profiles,errors});
          }
          const overflow=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)>innerWidth+2;
          return{questionBlocks:count,rawQuestionBlocks:numberNodes.length,lastQuestionNo:Math.max(...numbers.map(Number)),pageCount:root.querySelectorAll('.page').length,readiness:document.documentElement.dataset.apPrintReadiness||null,nativeRenderMetrics:document.documentElement.dataset.apRenderMetrics?JSON.parse(document.documentElement.dataset.apRenderMetrics):null,targets,displayEnvelopes,horizontalOverflow:overflow,errorText:document.documentElement.dataset.apRenderError||'',mathJaxReady:!!window.MathJax?.startup?.document,mathJaxSource:window.__AP_MATHJAX_SOURCE__||null,mathJaxCdnFallback:window.__AP_MATHJAX_SOURCE__==='cdn-fallback',qrRendererAvailable:typeof window.QRious==='function',allImagesLoaded:images.every(i=>i.complete&&i.naturalWidth>0),imageCount:images.length,failedImages,targetBoxOverflows,viewportWidth:innerWidth};
        },{mode:item.mode,assets:item.assets,envelopeTargets:item.envelopeTargets||[]});
        {const verdict=judgeArchivePage(state,item);errors.push(...verdict.errors);pageNotes.push(...verdict.pageNotes);}
        if(item.requireQrRenderer&&!state.qrRendererAvailable)errors.push('ARCHIVE_QR_RENDERER_NOT_LOADED');
        if(item.requireLocalResources&&(externalRequests.length||state.mathJaxCdnFallback))errors.push('ARCHIVE_EXTERNAL_RUNTIME_REQUEST_DETECTED');
        for(const envelope of state.displayEnvelopes||[])if(envelope.status!=='PASS')errors.push(...(envelope.errors||['DISPLAY_ENVELOPE_PROBE_FAIL']));
        if(item.mode==='sol')for(const target of state.targets) {
          if(!target.loaded){errors.push('TARGET_SVG_LOAD_FAIL:'+target.id);continue;}
          const asset=item.assets.find(v=>v.id===target.id);
          const inspector=await browser.newPage({viewport:{width:Math.max(1,Math.ceil(target.rect.width)),height:Math.max(1,Math.ceil(target.rect.height))}});
          const capture=await captureAtDisplaySize(inspector,fs.readFileSync(path.join(repoRoot,asset.path),'utf8'),target.rect,{publicationViewport:{width:item.width,height:item.height}});capture.svgSha256=archiveAssetSha256(asset.sha256);const result=analyzeRenderedLayout(capture);const scoredAccepted=result.status!=='PASS'&&acceptArchiveViolations(result.violations);layouts.push({id:target.id,...result,...(scoredAccepted?{scoredAccepted:true}:{}),svgSha256:asset.sha256,renderedContainer:target.rect,measurementMode:'ISOLATED_SVG_REPLAY_AT_ACTUAL_ARCHIVE_IMAGE_SIZE'});
          await inspector.close();if(result.status!=='PASS'&&!scoredAccepted)errors.push(...result.errors.map(v=>target.id+':'+v));
          const expectedImagePath=asset.archivePath?'/archive/'+asset.archivePath:'/'+asset.path.replace(/^archive\//,'');
          const imageNodes=page.locator('#print-area .sol-image-wrap img');
          const matchingIndex=await imageNodes.evaluateAll((nodes,expected)=>nodes.findIndex(node=>{try{return decodeURIComponent(new URL(node.src).pathname)===expected;}catch{return false;}}),expectedImagePath);
          if(matchingIndex>=0){
            const matches=imageNodes.nth(matchingIndex);
            await matches.first().screenshot({path:path.join(folder,prefix+'-'+target.id+'.png')});
            const nativeBox=matches.first().locator('xpath=ancestor::div[contains(@class,"q-box")][1]');
            if(await nativeBox.count())await nativeBox.screenshot({path:path.join(folder,prefix+'-'+target.id+'-context.png')});
          }
        }
        // Element screenshots first, the full-page one last (2026-11-23): a fullPage screenshot resizes the viewport, the page answers the resize and the font loading it causes with a full rebuild of #print-area (FONT_INVALIDATION), and an element screenshot taken then loses its element (Element is not attached to the DOM).
        if(item.mode==='sol')for(const target of item.envelopeTargets||[]){const index=Number(target.displayOrdinal||target.questionId)-1;if(index>=0&&index<item.questionCount){const block=page.locator('#print-area .q-box').nth(index);if(await block.count())await block.screenshot({path:path.join(folder,prefix+'-'+target.id+'-envelope-context.png')});}}
        // fullPageScreenshot:false (the exam batch's shared measurement only) leaves out this one evidence picture of the whole exam page; the pictures of each figure's question box are still taken above.
        if(fullPageScreenshot)await page.screenshot({path:path.join(folder,prefix+'.png'),fullPage:true});checkCancelled();
      }catch(error){if(signal?.aborted)throw makeCancellationError();errors.push(String(error.stack||error));await page.screenshot({path:path.join(folder,prefix+'-error.png'),fullPage:true}).catch(()=>{});}
      await Promise.allSettled(responsePromises);
      checkCancelled();
        if(item.mode==='sol')for(const target of state.targets||[]){const asset=item.assets.find(v=>v.id===target.id);if(!asset||!responses.some(v=>v.url===target.src&&v.status===200&&v.sha256===archiveAssetSha256(asset.sha256)))errors.push('ACTUAL_LOADED_ASSET_SHA_MISMATCH:'+target.id);}
        if(consoleErrors.length)errors.push(...consoleErrors);
      const row={id:prefix,status:errors.length?'FAIL':'PASS',...(pageNotes.length?{pageNotes}:{}),mode:item.mode,viewport:item.viewport,runtime:'playwright-chromium',synthetic:false,url:base+item.urlPath,sourceSha256:item.sourceSha256,candidateSha256:item.candidateSha256,engineSha256:matrix.engineSha256,browserVersion:browser.version(),state,layouts,responses,errors,network:{policy:blockExternalRequests?'LOCAL_ONLY':'DEFAULT',localOrigin:base,externalRequests},
        capture:Object.keys(state).length?{status:'MEASURED',missingGlyphCount:layouts.reduce((s,v)=>s+v.missingGlyphCount,0),labelCollisionCount:layouts.reduce((s,v)=>s+v.labelCollisionCount,0),criticalCollisionCount:layouts.reduce((s,v)=>s+v.criticalCollisionCount,0),observedLabelCollisionCount:layouts.reduce((s,v)=>s+(v.observedLabelCollisionCount??v.labelCollisionCount),0),observedCriticalCollisionCount:layouts.reduce((s,v)=>s+(v.observedCriticalCollisionCount??v.criticalCollisionCount),0),clippedTextCount:layouts.reduce((s,v)=>s+v.clippedTextCount,0),overflowCount:Number(state.horizontalOverflow||false)+layouts.reduce((s,v)=>s+v.overflowCount,0),loadedSvgCount:item.mode==='sol'?state.targets?.filter(v=>v.loaded).length||0:0,failedSvgCount:item.mode==='sol'?state.targets?.filter(v=>!v.loaded).length||0:0}:{status:'NOT_MEASURED',missingGlyphCount:null,labelCollisionCount:null,criticalCollisionCount:null,observedLabelCollisionCount:null,observedCriticalCollisionCount:null,clippedTextCount:null,overflowCount:null,loadedSvgCount:null,failedSvgCount:null}};
      checkCancelled();fs.writeFileSync(path.join(folder,prefix+'.json'),JSON.stringify(row,null,2)+'\n');rows.push(row);await page.close();checkCancelled();
    }
    checkCancelled();
  }catch(error){if(signal?.aborted)throw makeCancellationError();throw error;}
  finally{
    await closeBrowser();await closeServer();
    if(cancellationError){
      cancellationError.cleanup={serverWasListening,browserWasLaunched:Boolean(browser),browserClosed:!browser||!browser.isConnected(),serverClosed:!server.listening,browserCloseError,serverCloseError};
      persistArchiveAbortEvidence(run,attempt,cancellationError,cancellationError.cleanup);
    }
    signal?.removeEventListener('abort',abortListener);
  }
  const cleanup={serverWasListening,browserWasLaunched:Boolean(browser),browserClosed:!browser||!browser.isConnected(),serverClosed:!server.listening,browserCloseError,serverCloseError};
  onProgress?.({event:'ARCHIVE_RESOURCES_CLEANED',attempt,cleanup});
  if(signal?.aborted&&!cancellationError)cancellationError=makeCancellationError();
  if(cancellationError)throw persistArchiveAbortEvidence(run,attempt,cancellationError,cancellationError.cleanup||cleanup);
  const result={status:rows.every(v=>v.status==='PASS')?'PASS':'FAIL',runtime:'playwright-chromium',synthetic:false,scope:'bound code regression candidates in unmodified archive runtime',rows:rows.map(v=>({id:v.id,status:v.status,capture:v.capture,errors:v.errors})),matrixSha256:sha256(fs.readFileSync(path.join(run,'archive-render-matrix.json')))};
  fs.writeFileSync(path.join(folder,'summary.json'),JSON.stringify(result,null,2)+'\n');return result;
}

// A source exam the Archive can open as engine.html?data=exams/<file>: a .js file anywhere under archive/exams/ (original, similar, textbooks or any other folder).
// Everything that makes a path unsafe is still refused: a path that is not plain posix relative (.., ., empty parts, backslash, absolute, drive letter), a file that is not
// .js, a path outside archive/exams/, and a symbolic link (or a parent link) whose real place is outside the real archive/exams folder.
export function isArchiveExamSourcePath(relative,root=repoRoot){
  if(typeof relative!=='string'||!relative.startsWith('archive/exams/')||!relative.endsWith('.js'))return false;
  if(relative.includes('\\')||relative.includes('\0')||/^[a-z]:/i.test(relative)||relative.split('/').some(part=>['','.','..'].includes(part)))return false;
  try{
    const examsRoot=fs.realpathSync(path.join(root,'archive/exams')),real=fs.realpathSync(path.join(root,relative));
    return real.startsWith(examsRoot+path.sep)&&fs.statSync(real).isFile();
  }catch{return false;}
}

export async function measureArchiveDisplayEnvelope({run,sourceRef,sourceOrdinal,targetId,questionUid=null,intrinsicSvg,sizeClasses=['full'],sourceAuthorityStatus='MEASUREMENT_ONLY',signal,onProgress,blockExternalRequests=false,solutionImageScale,inPageProbe=false}){
  if(typeof inPageProbe!=='boolean')throw Error('DISPLAY_ENVELOPE_IN_PAGE_OPTION_INVALID');
  if(solutionImageScale!==undefined&&!(Number.isFinite(solutionImageScale)&&solutionImageScale>=30&&solutionImageScale<=100))throw Error('DISPLAY_ENVELOPE_SOLUTION_IMAGE_SCALE_INVALID');
  run=assertOutput(run);
  if(typeof blockExternalRequests!=='boolean')throw Error('ARCHIVE_NETWORK_POLICY_INVALID');
  if(signal!==undefined&&(!signal||typeof signal.aborted!=='boolean'||typeof signal.addEventListener!=='function'||typeof signal.removeEventListener!=='function'))throw Error('ARCHIVE_CAPTURE_SIGNAL_INVALID');
  if(signal?.aborted)throw writeArchiveAbortEvidence(run,'envelope-preflight',{serverWasListening:false,browserWasLaunched:false,browserClosed:true,serverClosed:true});
  if(onProgress!==undefined&&typeof onProgress!=='function')throw Error('ARCHIVE_PROGRESS_HOOK_INVALID');
  if(!isArchiveExamSourcePath(sourceRef?.path)||!(Number.isSafeInteger(sourceOrdinal)&&sourceOrdinal>=1||typeof sourceOrdinal==='string'&&SOURCE_QUESTION_ID_PATTERN.test(sourceOrdinal))||!/^[-A-Za-z0-9_]{1,96}$/.test(targetId)||!Number.isInteger(intrinsicSvg?.width)||!Number.isInteger(intrinsicSvg?.height)||!Array.isArray(sizeClasses)||!sizeClasses.length)throw Error('DISPLAY_ENVELOPE_PREFLIGHT_INPUT_INVALID');
  if(sizeClasses.some(v=>!['small','medium','large','full'].includes(v))||new Set(sizeClasses).size!==sizeClasses.length||inPageProbe&&sizeClasses.length!==1)throw Error('DISPLAY_ENVELOPE_PROFILE_SET_INVALID');
  if(inPageProbe&&(intrinsicSvg.width<1||intrinsicSvg.height<1))throw Error('DISPLAY_ENVELOPE_PREFLIGHT_INPUT_INVALID');
  const sourceBytes=readBoundFile(repoRoot,sourceRef),bank=loadBank(sourceBytes.toString('utf8'));
  const index=bank.findIndex(q=>q.id===sourceOrdinal);if(index<0)throw Error('DISPLAY_ENVELOPE_SOURCE_ORDINAL_MISSING');
  const candidateName=path.basename(sourceRef.path),candidatePath=assertOutput(path.join(run,candidateName));
  if(fs.existsSync(candidatePath))throw Error('IMMUTABLE_PREFLIGHT_CANDIDATE_EXISTS');
  // The engine reads window.questionBank only: a source with just window.examData gets the alias appended, any other source is copied byte for byte.
  const aliasSuffix=bankAliasSuffix(sourceBytes.toString('utf8'));
  let placeholder=null,assets=[],suffix=aliasSuffix;
  if(inPageProbe){
    // This file is solely a sizing stand-in, never an accepted production SVG.
    const archivePath='assets/images/__visual-envelope__/'+targetId+'.svg';
    const placeholderPath=assertOutput(path.join(run,targetId+'-measurement-placeholder.svg'));
    const bytes=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${intrinsicSvg.width}" height="${intrinsicSvg.height}" viewBox="0 0 ${intrinsicSvg.width} ${intrinsicSvg.height}"><rect width="100%" height="100%" fill="white"/></svg>`,'utf8');
    fs.writeFileSync(placeholderPath,bytes,{flag:'wx'});
    const placeholderSha256=sha256(bytes);
    placeholder={archivePath,sha256:placeholderSha256,scaleSource:solutionImageScale===undefined?'INHERITED':'REQUESTED',candidateSolutionImageScale:solutionImageScale===undefined?(bank[index].solutionImageScale??null):solutionImageScale};
    assets=[{id:targetId+'-placeholder',path:path.relative(repoRoot,placeholderPath).replaceAll('\\','/'),archivePath,sha256:placeholderSha256}];
    const patch={solutionImage:archivePath,solutionImageSize:sizeClasses[0],...(solutionImageScale!==undefined?{solutionImageScale}:{})};
    suffix+='\n;Object.assign(window.questionBank.find(q=>q.id==='+JSON.stringify(sourceOrdinal)+'),'+JSON.stringify(patch)+');\n';
  }
  fs.writeFileSync(candidatePath,suffix?Buffer.concat([sourceBytes,Buffer.from(suffix,'utf8')]):sourceBytes,{flag:'wx'});
  const rawSha=ref=>ref.sha256.slice(7),candidateRef=fileRef(repoRoot,path.relative(repoRoot,candidatePath).replaceAll('\\','/'));
  const sourceInfo={id:targetId,sourcePath:sourceRef.path,sourceSha256:rawSha(sourceRef),candidatePath:path.relative(repoRoot,candidatePath).replaceAll('\\','/'),candidateSha256:rawSha(candidateRef),questionCount:bank.length,assets};
  // The source asset override is not a production figure target; no SVG acceptance checks are bypassed.
  const row={...sourceInfo,assets:[],mode:'sol',viewport:'desktop-envelope',width:1440,height:1000,urlPath:'/archive/engine.html?mode=sol&qpp=4&data='+encodeURIComponent(sourceRef.path.replace(/^archive\//,'')),requireLocalResources:blockExternalRequests,requireQrRenderer:blockExternalRequests,envelopeTargets:[{id:targetId,questionId:sourceOrdinal,displayOrdinal:index+1,intrinsicSvg,sizeClasses,sourceAuthorityStatus,...(solutionImageScale!==undefined?{solutionImageScale}:{}),...(placeholder?{inPageProbe:placeholder}:{})}]};
  const matrix={schemaVersion:'GEOMETRY_ARCHIVE_DISPLAY_ENVELOPE_MATRIX_v1',synthetic:false,measurementOnly:true,engineSha256:sha256(fs.readFileSync(path.join(repoRoot,'archive/engine.html'))),sources:[sourceInfo],rows:[row]};
  fs.writeFileSync(path.join(run,'archive-render-matrix.json'),JSON.stringify(matrix,null,2)+'\n');
  const archive=await recordArchiveEvidence({run,attempt:'envelope-preflight',signal,onProgress,blockExternalRequests});
  const captureFolder=path.join(run,'archive-render','envelope-preflight');
  const rowPath=path.join(captureFolder,targetId+'-sol-desktop-envelope.json');
  const rowEvidence=JSON.parse(fs.readFileSync(rowPath,'utf8'));
  if(placeholder){
    const served=(rowEvidence.responses||[]).filter(response=>normalizeArchiveImageUrlPath(response.url)==='/archive/'+placeholder.archivePath);
    if(!served.length||served.some(response=>response.status!==200||response.sha256!==placeholder.sha256))throw Error('DISPLAY_ENVELOPE_PLACEHOLDER_RESPONSE_MISMATCH');
  }
  const rawObservation=rowEvidence.state?.displayEnvelopes?.find(v=>v.id===targetId);
  const observation=rawObservation?{...rawObservation,...(questionUid?{questionUid}:{}),synthetic:false,runtime:rowEvidence.runtime,browserVersion:rowEvidence.browserVersion,sourceRef,sourceAuthorityStatus}:null;
  if(archive.status!=='PASS'||rowEvidence.status!=='PASS'||observation?.status!=='PASS'){
    // scope: EXAM_PAGE when the only thing wrong is that the exam page itself did not render (another question's content stopped it: nothing of this figure can be measured, retry or leave to the exam), TARGET otherwise.
    const failures=rowEvidence.errors||[],scope=failures.length&&failures.every(item=>String(item).includes('ARCHIVE_PAGE_RENDER_ERROR:'))?'EXAM_PAGE':'TARGET';
    throw Error('ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL:'+JSON.stringify({scope,archive:archive.status,row:rowEvidence.status,observation:observation?.status,errors:rowEvidence.errors,...(rowEvidence.pageNotes?.length?{pageNotes:rowEvidence.pageNotes}:{})}));
  }
  return {status:'PASS',measurementOnly:true,sourceAuthorityStatus,sourceRef,candidateRef,matrixSha256:sha256(fs.readFileSync(path.join(run,'archive-render-matrix.json'))),archive,rowEvidence,observation,captureFolder};
}
// The envelope matrix of one measurement: the unmodified source (aliased when it only has window.examData), one row, one or more envelope targets. `run` is where the matrix and the
// candidate copy are written (the candidate with flag wx: a second use of the same run directory fails).
function writeEnvelopeMatrix({run,sourceRef,bank,sourceBytes,rowId,envelopeTargets,blockExternalRequests}){
  const candidateName=path.basename(sourceRef.path),candidatePath=assertOutput(path.join(run,candidateName));
  if(fs.existsSync(candidatePath))throw Error('IMMUTABLE_PREFLIGHT_CANDIDATE_EXISTS');
  const aliasSuffix=bankAliasSuffix(sourceBytes.toString('utf8'));
  fs.writeFileSync(candidatePath,aliasSuffix?Buffer.concat([sourceBytes,Buffer.from(aliasSuffix,'utf8')]):sourceBytes,{flag:'wx'});
  const rawSha=ref=>ref.sha256.slice(7),candidateRef=fileRef(repoRoot,path.relative(repoRoot,candidatePath).replaceAll('\\','/'));
  const sourceInfo={id:rowId,sourcePath:sourceRef.path,sourceSha256:rawSha(sourceRef),candidatePath:path.relative(repoRoot,candidatePath).replaceAll('\\','/'),candidateSha256:rawSha(candidateRef),questionCount:bank.length,assets:[]};
  const row={...sourceInfo,mode:'sol',viewport:'desktop-envelope',width:1440,height:1000,urlPath:'/archive/engine.html?mode=sol&qpp=4&data='+encodeURIComponent(sourceRef.path.replace(/^archive\//,'')),requireLocalResources:blockExternalRequests,requireQrRenderer:blockExternalRequests,envelopeTargets};
  const matrix={schemaVersion:'GEOMETRY_ARCHIVE_DISPLAY_ENVELOPE_MATRIX_v1',synthetic:false,measurementOnly:true,engineSha256:sha256(fs.readFileSync(path.join(repoRoot,'archive/engine.html'))),sources:[sourceInfo],rows:[row]};
  fs.writeFileSync(path.join(run,'archive-render-matrix.json'),JSON.stringify(matrix,null,2)+'\n');
  return {candidateRef,candidateSha256:sourceInfo.candidateSha256,matrixSha256:sha256(fs.readFileSync(path.join(run,'archive-render-matrix.json')))};
}

/**
 * The display measurement of several figures of ONE exam from one open Archive page (2026-11-23).
 * requests: [{run,sourceRef,sourceOrdinal,targetId,questionUid,intrinsicSvg,sizeClasses,sourceAuthorityStatus,solutionImageScale}]; blockExternalRequests applies to all of them.
 * Returns one {ok:true,value} per request, where value is what measureArchiveDisplayEnvelope returns for that figure alone (its own run directory holds the matrix, the candidate copy,
 * the row record and the context screenshot the single call would have written), or {ok:false} when the batch cannot vouch for that figure: the caller then runs the single call.
 * A figure is answered only when its own envelope passed and nothing else on the page failed; a failure that belongs to no figure sends every figure to the single call.
 */
export async function measureArchiveDisplayEnvelopeBatch({requests,blockExternalRequests=false}){
  const refuse=()=>requests.map(()=>({ok:false}));
  const answers=refuse(),dirty=[];
  if(typeof blockExternalRequests!=='boolean'||!requests.length)return answers;
  let batchRoot=null;
  try{
    const first=requests[0].sourceRef;
    const valid=[];
    requests.forEach((request,index)=>{
      const {run,sourceRef,sourceOrdinal,targetId,intrinsicSvg,sizeClasses=['full'],solutionImageScale}=request;
      try{
        if(solutionImageScale!==undefined&&!(Number.isFinite(solutionImageScale)&&solutionImageScale>=30&&solutionImageScale<=100))return;
        assertOutput(run);
        if(sourceRef?.path!==first.path||sourceRef?.sha256!==first.sha256)return;
        if(!isArchiveExamSourcePath(sourceRef?.path)||!(Number.isSafeInteger(sourceOrdinal)&&sourceOrdinal>=1||typeof sourceOrdinal==='string'&&SOURCE_QUESTION_ID_PATTERN.test(sourceOrdinal))||!/^[-A-Za-z0-9_]{1,96}$/.test(targetId)||!Number.isInteger(intrinsicSvg?.width)||!Number.isInteger(intrinsicSvg?.height)||!Array.isArray(sizeClasses)||!sizeClasses.length)return;
        if(sizeClasses.some(v=>!['small','medium','large','full'].includes(v))||new Set(sizeClasses).size!==sizeClasses.length)return;
        valid.push(index);
      }catch{/* the single call raises the exact error */}
    });
    if(valid.length<2)return answers;
    const sourceBytes=readBoundFile(repoRoot,first),bank=loadBank(sourceBytes.toString('utf8'));
    const outputExamUid=captureExamOutputKey(first.path),batchId='bm-'+crypto.randomUUID().slice(0,8);
    batchRoot=path.join(repoRoot,'.tmp/archive',batchId);
    const batchRun=assertOutput(path.join(batchRoot,outputExamUid,'pre'));fs.mkdirSync(batchRun,{recursive:true});
    const targets=[],used=new Set();
    for(const index of valid){
      const {sourceOrdinal,targetId,intrinsicSvg,sizeClasses=['full'],sourceAuthorityStatus='MEASUREMENT_ONLY',solutionImageScale}=requests[index];
      const at=bank.findIndex(q=>q.id===sourceOrdinal);
      if(at<0||used.has(targetId))continue;// not in the bank, or the same figure twice: the single call decides
      used.add(targetId);
      targets.push({index,envelope:{id:targetId,questionId:sourceOrdinal,displayOrdinal:at+1,intrinsicSvg,sizeClasses,sourceAuthorityStatus,...(solutionImageScale!==undefined?{solutionImageScale}:{})}});
    }
    if(targets.length<2)return answers;
    writeEnvelopeMatrix({run:batchRun,sourceRef:first,bank,sourceBytes,rowId:batchId,envelopeTargets:targets.map(t=>t.envelope),blockExternalRequests});
    const archive=await recordArchiveEvidence({run:batchRun,attempt:'envelope-preflight',blockExternalRequests,fullPageScreenshot:false});
    const folder=path.join(batchRun,'archive-render','envelope-preflight'),prefix=batchId+'-sol-desktop-envelope';
    const rowEvidence=JSON.parse(fs.readFileSync(path.join(folder,prefix+'.json'),'utf8'));
    const envelopes=rowEvidence.state?.displayEnvelopes||[];
    // What is left of the row's errors once the envelope failures (each belongs to one figure) are taken out belongs to the page as a whole: it is every figure's failure.
    const rest=[...(rowEvidence.errors||[])];
    for(const envelope of envelopes)if(envelope.status!=='PASS')for(const error of envelope.errors?.length?envelope.errors:['DISPLAY_ENVELOPE_PROBE_FAIL']){const at=rest.indexOf(error);if(at>=0)rest.splice(at,1);}
    if(rest.length||!rowEvidence.state?.pageCount)return answers;
    for(const {index,envelope:asked} of targets){
      const {run,sourceRef,targetId,questionUid=null,sourceAuthorityStatus='MEASUREMENT_ONLY'}=requests[index];
      const raw=envelopes.find(v=>v.id===targetId);
      if(!raw||raw.status!=='PASS')continue;
      try{
        // The figure's own run directory, written as the single call writes it.
        dirty.push(run);
        const written=writeEnvelopeMatrix({run:assertOutput(run),sourceRef,bank,sourceBytes,rowId:targetId,envelopeTargets:[asked],blockExternalRequests});
        const own=assertOutput(path.join(run,'archive-render','envelope-preflight'));fs.mkdirSync(own,{recursive:true});
        const ownPrefix=targetId+'-sol-desktop-envelope';
        const notes=(rowEvidence.pageNotes||[]).filter(note=>note.scope!=='TARGET_BOX'||note.targetId===targetId);
        const {pageNotes:_all,...rowRest}=rowEvidence;
        const derived={...rowRest,id:ownPrefix,status:'PASS',...(notes.length?{pageNotes:notes}:{}),candidateSha256:written.candidateSha256,state:{...rowEvidence.state,displayEnvelopes:[raw]},errors:[]};
        fs.writeFileSync(path.join(own,ownPrefix+'.json'),JSON.stringify(derived,null,2)+'\n');
        const shot=path.join(folder,prefix+'-'+targetId+'-envelope-context.png');
        if(fs.existsSync(shot))fs.copyFileSync(shot,path.join(own,ownPrefix+'-'+targetId+'-envelope-context.png'));
        const observation={...raw,...(questionUid?{questionUid}:{}),synthetic:false,runtime:derived.runtime,browserVersion:derived.browserVersion,sourceRef,sourceAuthorityStatus};
        answers[index]={ok:true,value:{status:'PASS',measurementOnly:true,sourceAuthorityStatus,sourceRef,candidateRef:written.candidateRef,matrixSha256:written.matrixSha256,archive:{status:'PASS',runtime:archive.runtime,synthetic:false,scope:archive.scope,rows:[{id:ownPrefix,status:'PASS',capture:derived.capture,errors:[]}],matrixSha256:written.matrixSha256},rowEvidence:derived,observation,captureFolder:own}};
      }catch{
        // leave the figure's run directory as the single call finds it: empty
        try{fs.rmSync(run,{recursive:true,force:true});fs.mkdirSync(run,{recursive:true});}catch{/* the single call reports it */}
      }
    }
    return answers;
  }catch{
    for(const run of dirty)try{fs.rmSync(run,{recursive:true,force:true});fs.mkdirSync(run,{recursive:true});}catch{/* the single call reports it */}
    return refuse();
  }finally{
    if(batchRoot)try{fs.rmSync(batchRoot,{recursive:true,force:true});}catch{/* a later prune removes it */}
  }
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const arg=k=>process.argv[process.argv.indexOf(k)+1];const result=await recordArchiveEvidence({run:arg('--run'),attempt:process.argv.includes('--attempt')?arg('--attempt'):'attempt-01'});console.log(JSON.stringify(result));if(result.status!=='PASS')process.exitCode=1;
}
