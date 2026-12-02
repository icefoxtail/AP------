'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../archive/generated-bank.html'),'utf8');
const mixedHtml=fs.readFileSync(path.join(__dirname,'../archive/mixed_engine.html'),'utf8');
const solutionExecutor=fs.readFileSync(path.join(__dirname,'../archive/solution-render-executor.js'),'utf8');
const commonFastRuntime=fs.readFileSync(path.join(__dirname,'../archive/common-fast-runtime.js'),'utf8');
const mockSelection=require('../archive/generated-mock-selection.js');
const problemBankMeta=require('../archive/problem-bank-meta.js');
const inline=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].at(-1)?.[1];
const base='data/generated-lite-consumer/v1/',bs='8266fa476906e9134b94f23e803bd3b2fb26ece4',hy='69ad80ffa9ec80b2592bee26ffce247f8d7013d1';
const table='<div class="question-table-wrap"><table class="question-table"><thead><tr><th>코스</th><th>가</th></tr></thead><tbody><tr><th>출발</th><td>1</td></tr></tbody></table></div>';
const fixture=()=>{
 const records=[],shards={};
 for(const [school,sourceSha,count,shardName] of [['복성고',bs,23,'bsg'],['효천고',hy,26,'hyc']]){
  const shard=base+'shards/'+shardName+'.json',items=[];
  for(let i=1;i<=count;i++){
   const uid='ALITE-TEST-'+shardName.toUpperCase()+'-'+String(i).padStart(3,'0');
   const subjective=school==='복성고'&&i===23;
   records.push({uid,school,year:2026,grade:'고1',subject:'공통수학1',sourceQid:i,sourceExamBlobSha:sourceSha,sourceExamPath:'archive/exams/original/high/h1/'+(school==='복성고'?'1final':'1mid')+'/26_'+school+'_1학기_'+(school==='복성고'?'기말':'중간')+'_고1_기출.js',localOrdinal:i,shard,sourceKind:'generated',mainSourceAvailable:true,technicalStatus:'READY',consumerSelectable:true,approval:'REVIEW_APPROVED',reviewStatus:'REVIEW_PASS'});
   items.push({generatedUid:uid,localOrdinal:i,sourceKind:'generated',question:{uid,questionType:subjective?'서술형':'객관식',content:subjective?'표를 확인하세요. '+table+'경우의 수를 구하시오.':'값을 구하시오.',choices:subjective?[]:['1','2','3','4','5'],answer:subjective?'$8$':'③',solution:'해설',image:'assets/generated-lite/'+uid+'.svg',solutionImage:'assets/generated-lite/'+uid+'-solution.svg',solutionImageAlt:'해설 그림 '+uid,solutionImageCaption:'해설 캡션'}});
  }
  shards[shard]={schemaVersion:'ALIVE_GENERATED_CONSUMER_SHARD_V1',records:items};
 }
 return {index:{schemaVersion:'ALIVE_GENERATED_CONSUMER_INDEX_V1',sourceKind:'generated',approvedCount:49,excludedHoldUids:['ALITE-TEST-HOLD'],records},shards};
};
class Node{
 constructor(tag='div',fragment=false){this.tag=tag;this.fragment=fragment;this.children=[];this.listeners={};this.textContent='';this.disabled=false;this.attributes={};this.dataset={};this.value='';this.checked=false;this.hidden=false;this.style={};}
 appendChild(node){if(node.fragment)this.children.push(...node.children);else this.children.push(node);return node;}
 replaceChildren(...nodes){this.children=[];this.textContent='';for(const n of nodes)this.appendChild(n);}
 addEventListener(type,fn){this.listeners[type]=fn;}
 setAttribute(key,value){this.attributes[key]=value;}
 getAttribute(key){return this.attributes[key]??null;}
 removeAttribute(key){delete this.attributes[key];}
}
function runFixture({session=null,holdShard=false,popupStartsClosed=false,search='',disabledUids=[],sourceErrorCount=0}={}){
 const {index,shards}=fixture(),nodes={};index.userDisabledUids=disabledUids;index.sourceSync={errorCount:sourceErrorCount};
 const document={getElementById:id=>nodes[id]??(nodes[id]=new Node()),createElement:tag=>new Node(tag),createDocumentFragment:()=>new Node('fragment',true)};
 let printed=0,popup=null,published=null,publishCalls=0,cleanups=[];let releaseShard;
 const fetch=async url=>{
  if(url===base+'index.json')return {ok:true,status:200,json:async()=>index};
  if(shards[url])return {ok:true,status:200,json:holdShard?()=>new Promise(resolve=>{releaseShard=()=>resolve(shards[url])}):async()=>shards[url]};
  return {ok:false,status:404,json:async()=>({})};
 };
 const output={
  publishOutputEnvelope:async value=>{publishCalls++;published={...value,outputRequestId:'test-request',ownerId:'test-owner'};return published;},
  outputEnvelopeUrl:(path,href,envelope,options={})=>{const url=new URL(path,href);url.searchParams.set('archive2Context','archive2');url.searchParams.set('archive2OutputContract','archive2-output-envelope-v1');url.searchParams.set('mode',envelope.mode);url.searchParams.set('q',String(envelope.questionCount));url.searchParams.set('outputRequestId',envelope.outputRequestId);url.searchParams.set('outputOwnerId',envelope.ownerId);if(options.preview){url.searchParams.set('preview','1');url.searchParams.set('archive2Review','1');}return url;},
  createOutputStore:()=>({cleanup:async(...args)=>{cleanups.push(args);return true;}})
 };
 const localStorage={getItem:key=>key==='APMATH_SESSION'&&session?JSON.stringify(session):null};
 const window={print:()=>printed++,Archive2Output:output,GeneratedMockSelection:mockSelection,ProblemBankMeta:problemBankMeta,MathJax:{typesetPromise:async()=>{}},open:()=>{popup={closed:popupStartsClosed,location:{href:''},close(){this.closed=true;}};return popup;}};
 const context=vm.createContext({document,fetch,window,MathJax:window.MathJax,localStorage,location:{href:'https://example.test/archive/generated-bank.html'+search,search},URL,URLSearchParams,Map,Set,Promise,console});
 vm.runInContext(inline,context,{timeout:2000});
 return {el:id=>document.getElementById(id),context,getPrinted:()=>printed,getPublished:()=>published,getPublishCalls:()=>publishCalls,getPopup:()=>popup,getCleanups:()=>cleanups,releaseShard:()=>releaseShard?.()};
}
async function readyQuestionFixture(){
 const fixture=runFixture();await new Promise(resolve=>setTimeout(resolve,25));
 const sourceRow=vm.runInContext('selectableRows[0]',fixture.context,{timeout:2000});
 return {...fixture,sourceRow};
}
async function questionForFixture(context,sourceRow,question){
 const row={...sourceRow,uid:question.uid||sourceRow.uid,localOrdinal:Number.isInteger(question.id)?question.id:sourceRow.localOrdinal};
 const data={schemaVersion:'ALIVE_GENERATED_CONSUMER_SHARD_V1',records:[{generatedUid:row.uid,localOrdinal:row.localOrdinal,sourceKind:'generated',question}]};
 context.__testRow=row;context.__testShardData=data;
 vm.runInContext('cache.set(__testRow.shard,Promise.resolve(__testShardData))',context,{timeout:2000});
 return {row,question:await vm.runInContext('questionFor(__testRow)',context,{timeout:2000})};
}
function renderQuestionMarkup(context,row,question){
 const parent=new Node();context.__testRow=row;context.__testQuestion=question;context.__testParent=parent;
 vm.runInContext('questionMarkup(__testParent,__testQuestion,__testRow,true)',context,{timeout:2000});
 return parent;
}
function readPalmaQ01Questions(){
 const source=path.join(__dirname,'../archive/generated/lite/v1/2022/H1/H22-C2-07-FUNCTION_BASIC/shards/palma-2025-2final-qid9-q01.js');
 const sourceWindow={};vm.runInNewContext(fs.readFileSync(source,'utf8'),{window:sourceWindow},{timeout:2000});
 return sourceWindow.questionBank;
}
test('legacy source exam selection and print remain available; source counts match 23/26',async()=>{
 assert.ok(inline);new vm.Script(inline);
 assert.ok(!html.includes('개별 문항 검색'));assert.ok(!html.includes('검수 승인'));assert.ok(!html.includes('id="advanced"'));
 const {el,getPrinted,getPublished,getPopup}=runFixture();await new Promise(resolve=>setTimeout(resolve,25));
 assert.equal(el('exam-cards').children.length,2);
 assert.equal(el('print').disabled,true);
 const cards=el('exam-cards').children;
 const bok=cards.find(c=>c.children[0]?.textContent.includes('복성고'));
 const hyo=cards.find(c=>c.children[0]?.textContent.includes('효천고'));
 assert.ok(bok&&hyo);
 assert.match(bok.children[1].textContent,/23개 원본 문항/);
 assert.match(hyo.children[1].textContent,/26개 원본 문항/);
 bok.onclick();await el('print').listeners.click();
 assert.equal(getPrinted(),0);assert.equal(getPublished().questionCount,23);assert.match(getPublished().meta.title,/복성고/);assert.equal(new URL(getPopup().location.href).pathname,'/archive/mixed_engine.html');
 hyo.onclick();await el('print').listeners.click();
 assert.equal(getPrinted(),0);assert.equal(getPublished().questionCount,26);assert.match(getPublished().meta.title,/효천고/);
});
test('subjective HTML table is parsed as safe real table; unknown tags are escaped',()=>{
 const {context}=runFixture(),p=new Node();
 context.__p=p;context.__table=table;
 vm.runInContext("questionStem(__p,'표 '+__table+' 답하시오.')",context,{timeout:2000});
 const stem=p.children[0],wrap=stem.children.find(c=>c.className==='question-table-wrap');
 assert.ok(wrap);assert.equal(wrap.children[0].tag,'table');
 assert.equal(wrap.children[0].children.length,2);
 const p2=new Node();context.__p2=p2;
 vm.runInContext("questionStem(__p2,'앞<span onmouseover=alert(1)>오염</span>뒤')",context,{timeout:2000});
 assert.ok(p2.children[0].children.every(c=>c.tag==='span'));
 assert.match(p2.children[0].children[0].textContent,/onmouseover/);
});
test('AP Table Engine: pipe tables become real ap-table nodes (header row, decoded cells), idempotent, and fall back safely',()=>{
 const {context}=runFixture();
 context.ApTableEngine=require('../archive/js/ap-table-engine.js');
 const build=(source)=>{const p=new Node();context.__p=p;context.__source=source;vm.runInContext('questionStem(__p,__source)',context,{timeout:2000});return p.children[0];};
 const find=(node,pred,out=[])=>{for(const c of node.children||[]){if(pred(c))out.push(c);find(c,pred,out);}return out;};
 const pipe='표를 보고 답하시오.\n| $X$ | $0$ | $1$ |\n| :---: | :---: | :---: |\n| $P(X=x)$ | $a<b$ | $\frac{1}{2}$ |\n따라서 구하시오.';
 const stem=build(pipe);
 const wrap=stem.children.find(c=>c.className==='ap-table-wrap question-table-wrap');
 assert.ok(wrap,'pipe table is rendered as a table, not as | rows');
 const table=wrap.children[0];assert.equal(table.tag,'table');assert.match(table.className,/\bap-table\b/);
 assert.deepEqual(table.children.map(c=>c.tag),['thead','tbody']);
 const cells=find(table,c=>c.tag==='th'||c.tag==='td').map(c=>c.children.map(x=>x.textContent).join(''));
 assert.deepEqual(cells,['$X$','$0$','$1$','$P(X=x)$','$a<b$','$\frac{1}{2}$'],'cell text is decoded back to the source characters');
 assert.ok(!JSON.stringify(stem.children.filter(c=>c!==wrap).map(c=>c.textContent)).includes('|'),'no raw pipe rows left in the text');
 assert.equal(stem.dataset.sourceText,pipe,'the source text stays untouched');
 // idempotent: an already normalized table renders the same nodes
 const again=build(context.ApTableEngine.renderApTables(pipe));
 assert.equal(JSON.stringify(again.children),JSON.stringify(stem.children));
 // mixed cell content (br, b) and merged cells survive; unexpected markup in a table falls back to the source text path
 const merged=build('<table><tr><th colspan="2">구분</th></tr><tr><td>가<br>나</td><td><b>1</b></td></tr></table>');
 const mergedTable=find(merged,c=>c.tag==='table')[0];assert.ok(mergedTable);
 assert.equal(find(mergedTable,c=>c.tag==='th')[0].attributes.colspan,'2');
 assert.equal(find(mergedTable,c=>c.tag==='br').length,1);
 const hostile=build('<div class="question-table-wrap"><table class="question-table"><tr><td><img src=x onerror=alert(1)></td></tr></table></div>');
 assert.equal(find(hostile,c=>c.tag==='table').length,0,'unknown markup never becomes a node');
 assert.ok(find(hostile,c=>c.tag==='img').length===0);
 // no module: pipe text is left as it was (the page still opens)
 const {context:bare}=runFixture();const p=new Node();bare.__p=p;bare.__source='| a | b |'+String.fromCharCode(10)+'| 1 | 2 |';
 vm.runInContext('questionStem(__p,__source)',bare,{timeout:2000});
 assert.ok(find(p.children[0],c=>c.tag==='table').length===0);
});
test('source note boxes retain condition line breaks while unknown nested markup remains text',()=>{
 const {context}=runFixture(),parent=new Node();context.__parent=parent;
 vm.runInContext(`questionStem(__parent,"설명<div class='note-box'>(가) $x=2$<br>(나) $x=3$<br><span onclick=alert(1)>추가 조건</span></div>질문")`,context,{timeout:2000});
 const stem=parent.children[0],note=stem.children.find(child=>child.className==='note-box');
 assert.ok(note,'source note box must render as a condition group');
 assert.equal(note.children.filter(child=>child.tag==='br').length,2);
 assert.ok(note.children.filter(child=>child.tag==='span').some(child=>child.textContent.includes('onclick=alert(1)')));
 assert.ok(note.children.every(child=>child.tag==='span'||child.tag==='br'));
});
test('generated output accepts valid single, multiple, picture-choice, and descriptive answers',async()=>{
 const {context,sourceRow}=await readyQuestionFixture();
 const samples=[
  {id:1,uid:'ALITE-TEST-SINGLE',questionType:'객관식',choices:['1','2','3','4','5'],answer:'③',image:null},
  {id:2,uid:'ALITE-TEST-MULTI',questionType:'객관식',choices:['1','2','3','4','5'],answer:'①,④',image:null},
  {id:3,uid:'ALITE-TEST-PICTURE-MULTI',questionType:'객관식',choices:[],answer:'①, ④',image:'assets/generated-lite/qid9/ALITE-TEST-PICTURE-MULTI-problem.svg'},
  {id:4,uid:'ALITE-TEST-DESCRIPTIVE',questionType:'서술형',choices:[],answer:'x=2',image:null}
 ];
 for(const sample of samples){
  const {row,question}=await questionForFixture(context,sourceRow,sample);
  const rendered=renderQuestionMarkup(context,row,question);
  const choiceNodes=rendered.children.filter(child=>child.className==='choice');
  const answer=rendered.children.find(child=>child.className==='answer');
  assert.ok(answer);assert.ok(answer.textContent.startsWith('정답: '+sample.answer+'\n'));
  if(sample.choices.length)assert.equal(choiceNodes.length,5);
  else assert.equal(choiceNodes.length,0);
  if(sample.image){
   const imageWrap=rendered.children.find(child=>child.className?.startsWith('q-image-wrap'));
   assert.equal(imageWrap?.children[0]?.src,sample.image);
  }
 }
});
test('the nine Palma Q01 full-image choices with multiple answers load and print without rewriting source data',async()=>{
 const questions=readPalmaQ01Questions();assert.equal(questions.length,9);
 assert.ok(questions.every(question=>question.questionType==='객관식'&&Array.isArray(question.choices)&&question.choices.length===0&&typeof question.image==='string'));
 const {context,sourceRow,getPublished}=await readyQuestionFixture();
 for(const sourceQuestion of questions){
  assert.ok(fs.existsSync(path.join(__dirname,'../archive',sourceQuestion.image)),sourceQuestion.uid+' problem asset exists');
  const {row,question}=await questionForFixture(context,sourceRow,sourceQuestion);
  assert.equal(question.image,sourceQuestion.image,sourceQuestion.uid);
  const rendered=renderQuestionMarkup(context,row,question);
  const imageWrap=rendered.children.find(child=>child.className?.startsWith('q-image-wrap'));
  const answer=rendered.children.find(child=>child.className==='answer');
  assert.ok(imageWrap,sourceQuestion.uid+' image wrapper is rendered; children='+rendered.children.map(child=>child.className||child.tag).join(','));
  assert.equal(imageWrap.children[0]?.src,sourceQuestion.image,sourceQuestion.uid);
  assert.equal(rendered.children.filter(child=>child.className==='choice').length,0,sourceQuestion.uid);
  assert.ok(answer?.textContent.startsWith('정답: '+sourceQuestion.answer+'\n'),sourceQuestion.uid);
 }
 const rows=questions.map(question=>({...sourceRow,uid:question.uid,localOrdinal:question.id}));
 const consumerData={schemaVersion:'ALIVE_GENERATED_CONSUMER_SHARD_V1',records:questions.map(question=>({generatedUid:question.uid,localOrdinal:question.id,sourceKind:'generated',question}))};
 context.__testRows=rows;context.__testShardData=consumerData;
 vm.runInContext('cache.set(__testRows[0].shard,Promise.resolve(__testShardData));selectedGenerated.clear();for(const row of __testRows)selectedGenerated.set(row.uid,row)',context,{timeout:2000});
 await vm.runInContext('printGeneratedSelection()',context,{timeout:2000});
 const output=getPublished();
 assert.equal(output.mode,'exam');assert.equal(output.questionCount,9);
 assert.deepEqual(Array.from(output.questionUids),Array.from(questions,question=>question.uid));
 assert.deepEqual(Array.from(output.questions,question=>question.answer),Array.from(questions,question=>question.answer));
 assert.deepEqual(Array.from(output.questions,question=>question.image),Array.from(questions,question=>question.image));
});
test('generated objective and descriptive questions reject invalid answers, blank choices, and missing picture choices',async()=>{
 const {context,sourceRow}=await readyQuestionFixture();
 const objective=(answer,choices=['1','2','3','4','5'],image=null)=>({id:1,uid:'ALITE-TEST-INVALID',questionType:'객관식',choices,answer,image});
 const invalidQuestions=[
  objective('⑥'),objective('①,⑥'),objective('②, ②'),objective(''),objective('①,'),
  objective('①',['1','2','3','4']),objective('①',['1','','3','4','5']),
  objective('①',[],null),objective('①',[],'assets/generated-lite/qid9/../missing.svg'),
  {id:1,uid:'ALITE-TEST-EMPTY-SUBJECTIVE',questionType:'서술형',choices:[],answer:'  ',image:null}
 ];
 for(const [index,question] of invalidQuestions.entries()){
  if(index<5){
   context.__testAnswer=question.answer;
   assert.equal(vm.runInContext('objectiveAnswerPositions(__testAnswer).length',context,{timeout:2000}),0,'invalid answer token '+index);
  }
  await assert.rejects(questionForFixture(context,sourceRow,question),/문항 형식\/보기\/정답 결속 오류/,'invalid fixture '+index+' was accepted');
 }
});
test('source problem PNG and SVG paths render exactly while asset traversal fails closed',()=>{
 const {context}=runFixture(),parent=new Node();context.__parent=parent;
 for(const image of ['assets/images/26_복성고_1학기_기말_고1_기출/q18.png','assets/images/26_복성고_ALITE_B06/q18-through-prism.svg']){
  context.__image=image;vm.runInContext('figure(__parent,{image:__image})',context,{timeout:2000});
  const wrap=parent.children.at(-1);
  assert.equal(wrap.className,'q-image-wrap');
  assert.equal(wrap.children.length,1);
  assert.equal(wrap.children[0].src,image);
 }
 context.__image='assets/images/../../private.png';
 assert.throws(()=>vm.runInContext('figure(__parent,{image:__image})',context,{timeout:2000}),/문제 이미지 경로 오류/);
});
test('student preview never exposes answers or solution SVG and cannot open solution mode',async()=>{
 const {el,context,getPopup,getPublishCalls}=runFixture(),indexReady=new Promise(resolve=>setTimeout(resolve,25));await indexReady;
 const row=vm.runInContext("selectableRows[0]",context);context.__testRow=row;
 await vm.runInContext('openGeneratedPreview(__testRow)',context,{timeout:2000});
 const preview=el('generated-preview');
 assert.equal(preview.children.some(c=>c.textContent?.includes('교사용 해설 미리보기')),false);
 assert.equal(JSON.stringify(preview.children).includes('해설 그림'),false);
 assert.equal(JSON.stringify(preview.children).includes('해설'),false);
 assert.equal(JSON.stringify(preview.children).includes('정답:'),false);
 await vm.runInContext('openGeneratedSolution(__testRow)',context,{timeout:2000});
 assert.equal(getPopup(),null);assert.equal(getPublishCalls(),0);
});
test('direct generated UID links expand the manual search and show the matching approved question',async()=>{
 const uid='ALITE-TEST-BSG-001',{el}=runFixture({search:'?uid='+uid});await new Promise(resolve=>setTimeout(resolve,25));
 assert.equal(el('manual-section').open,true);
 assert.equal(el('generated-search').value,uid);
 assert.equal(el('generated-results').children.filter(child=>child.tag==='article').length,1);
 assert.equal(el('generated-selection-summary').textContent,'선택된 문항이 없습니다.');
});
test('explicit generated selection adds one active UID without opening or publishing output',async()=>{
 const uid='ALITE-TEST-BSG-001',fixture=runFixture({search:'?uid='+uid+'&select=1',sourceErrorCount:2});await new Promise(resolve=>setTimeout(resolve,25));
 assert.equal(fixture.el('manual-section').open,true);
 assert.match(fixture.el('generated-selection-summary').textContent,/1개 문항/);
 assert.match(fixture.el('message').textContent,/기술 오류 2건/);
 vm.runInContext('addGeneratedQuestion(selectableRows[0])',fixture.context);
 assert.match(fixture.el('generated-selection-summary').textContent,/1개 문항/);
 assert.equal(fixture.getPopup(),null);assert.equal(fixture.getPublishCalls(),0);assert.equal(fixture.getPrinted(),0);
 const source=fs.readFileSync(path.join(__dirname,'../archive/problem-bank-search.html'),'utf8');
 assert.match(source,/generated-bank\.html\?uid=.*&select=1/);
});
test('explicit selection explains disabled, held and unknown UIDs without adding them',async()=>{
 const cases=[['ALITE-TEST-BSG-001',['ALITE-TEST-BSG-001'],/비활성화/],['ALITE-TEST-HOLD',[],/보류/],['ALITE-UNKNOWN',[],/찾을 수 없습니다/]];
 for(const [uid,disabledUids,reason] of cases){
  const f=runFixture({search:'?uid='+uid+'&select=1',disabledUids});await new Promise(resolve=>setTimeout(resolve,25));
  assert.match(f.el('message').textContent,reason);assert.equal(f.el('generated-selection-summary').textContent,'선택된 문항이 없습니다.');
  assert.equal(f.getPopup(),null);assert.equal(f.getPublishCalls(),0);
 }
});
test('source filters keep upstream school and year choices and clear unsupported exact combinations',async()=>{
 const {el,context}=runFixture();await new Promise(resolve=>setTimeout(resolve,25));
 el('source-year').value='2026';el('source-year').listeners.change({currentTarget:el('source-year')});
 assert.equal(el('source-year').value,'2026');assert.ok(['복성고','효천고'].includes(el('source-school').value));
 el('source-school').value='복성고';el('source-school').listeners.change({currentTarget:el('source-school')});
 assert.equal(el('source-year').value,'2026');assert.equal(el('source-school').value,'복성고');assert.equal(el('source-semester').value,'1');assert.equal(el('source-term').value,'기말');
 el('source-term').value='중간';el('source-term').listeners.change({currentTarget:el('source-term')});
 assert.equal(el('source-year').value,'2026');assert.equal(el('source-school').value,'복성고');assert.equal(vm.runInContext('sourceExamChoice',context),null);
 assert.equal(el('source-exam-title').textContent,'시험지를 선택해 주세요.');
});
test('teacher solution preview uses approved Consumer question in shared single-column sol envelope',async()=>{
 const {el,context,getPublished,getPopup}=runFixture({session:{role:'teacher',session_token:'test-session'}});await new Promise(resolve=>setTimeout(resolve,25));
 const row=vm.runInContext("selectableRows[0]",context);context.__testRow=row;
 await vm.runInContext('openGeneratedPreview(__testRow)',context,{timeout:2000});
 assert.ok(el('generated-preview').children.some(c=>c.textContent==='교사용 해설 미리보기'));
 await vm.runInContext('openGeneratedSolution(__testRow)',context,{timeout:2000});
 const output=getPublished(),question=output.questions[0],url=new URL(getPopup().location.href);
 assert.equal(output.mode,'sol');assert.equal(output.meta.qpp,1);assert.equal(output.questionUids[0],row.uid);
 assert.equal(question.uid,row.uid);assert.equal(question.image,'assets/generated-lite/'+row.uid+'.svg');assert.deepEqual(Array.from(question.choices),['1','2','3','4','5']);assert.equal(question.solutionImage,'assets/generated-lite/'+row.uid+'-solution.svg');
 assert.equal(question.solutionImageSize,'full');assert.equal(question.solutionImageLayout,'fullwidth');
 assert.equal(question.solutionImageAlt,'해설 그림 '+row.uid);assert.equal(question.solutionImageCaption,'해설 캡션');
 assert.equal(question.content,'값을 구하시오.');assert.equal(question.answer,'③');
 assert.equal(url.pathname,'/archive/mixed_engine.html');assert.equal(url.searchParams.get('mode'),'sol');assert.equal(url.searchParams.get('preview'),'1');
 assert.equal(url.searchParams.get('outputOwnerId'),output.ownerId);assert.equal(url.searchParams.get('archive2Context'),'archive2');assert.equal(url.searchParams.get('archive2OutputContract'),'archive2-output-envelope-v1');
});
test('student mock output opens the mixer exam envelope with exact preview UID order',async()=>{
 const {context,getPublished,getPopup,getPublishCalls,getPrinted}=runFixture();await new Promise(resolve=>setTimeout(resolve,25));
 vm.runInContext("sourceExamChoice=SOURCE_EXAM_ROWS.find(exam=>exam.sha===selectableRows[0].sourceExamBlobSha);mockItems=selectableRows.slice(0,23).map(row=>({row,locked:false,question:null}));generatedConfigSnapshot=currentMockConfig();generatedConfigKey=mockConfigKey()",context,{timeout:2000});
 await vm.runInContext("printMock()",context,{timeout:2000});
 const output=getPublished(),url=new URL(getPopup().location.href),expected=vm.runInContext("selectableRows.slice(0,23).map(row=>row.uid)",context);
 assert.equal(getPublishCalls(),1);assert.equal(getPrinted(),0);assert.equal(output.mode,'exam');assert.equal(output.questionCount,23);
 assert.deepEqual(output.questionUids,expected);assert.deepEqual(output.questions.map(question=>question.uid),expected);
 assert.equal(url.pathname,'/archive/mixed_engine.html');assert.equal(url.searchParams.get('mode'),'exam');assert.equal(url.searchParams.get('preview'),'1');
});

test('teacher composed answer output preserves question UID order in the shared ans envelope',async()=>{
 const {context,getPublished,getPopup,getPublishCalls}=runFixture({session:{role:'teacher',session_token:'test-session'}});await new Promise(resolve=>setTimeout(resolve,25));
 vm.runInContext("sourceExamChoice=SOURCE_EXAM_ROWS.find(exam=>exam.sha===selectableRows[0].sourceExamBlobSha);mockItems=selectableRows.slice(0,23).map(row=>({row,locked:false,question:null}));generatedConfigSnapshot=currentMockConfig();generatedConfigKey=mockConfigKey()",context,{timeout:2000});
 await vm.runInContext("openMockOutput('ans')",context,{timeout:2000});
 const output=getPublished(),url=new URL(getPopup().location.href),expected=vm.runInContext("selectableRows.slice(0,23).map(row=>row.uid)",context);
 assert.equal(getPublishCalls(),1);assert.equal(output.mode,'ans');assert.equal(output.questionCount,23);
 assert.deepEqual(output.questionUids,expected);assert.deepEqual(output.meta.questionUids,expected);
 assert.deepEqual(output.questions.map(question=>question.uid),expected);assert.ok(output.questions.every(question=>question.answer));
 assert.equal(url.pathname,'/archive/mixed_engine.html');assert.equal(url.searchParams.get('mode'),'ans');assert.equal(url.searchParams.get('q'),'23');
});
test('teacher composed solution output preserves order and requests full-width solution visuals',async()=>{
 const {context,getPublished,getPopup,getPublishCalls}=runFixture({session:{role:'teacher',session_token:'test-session'}});await new Promise(resolve=>setTimeout(resolve,25));
 vm.runInContext("sourceExamChoice=SOURCE_EXAM_ROWS.find(exam=>exam.sha===selectableRows[0].sourceExamBlobSha);mockItems=selectableRows.slice(0,23).map(row=>({row,locked:false,question:null}));generatedConfigSnapshot=currentMockConfig();generatedConfigKey=mockConfigKey()",context,{timeout:2000});
 await vm.runInContext("openMockOutput('sol')",context,{timeout:2000});
 const output=getPublished(),url=new URL(getPopup().location.href),expected=vm.runInContext("selectableRows.slice(0,23).map(row=>row.uid)",context);
 assert.equal(getPublishCalls(),1);assert.equal(output.mode,'sol');assert.deepEqual(output.questionUids,expected);
 assert.deepEqual(output.questions.map(question=>question.uid),expected);
 assert.ok(output.questions.every(question=>question.solutionImage&&question.solutionImageAlt&&question.solutionImageCaption));
 assert.ok(output.questions.every(question=>question.solutionImageSize==='full'&&question.solutionImageLayout==='fullwidth'));
 assert.equal(url.pathname,'/archive/mixed_engine.html');assert.equal(url.searchParams.get('mode'),'sol');assert.equal(url.searchParams.get('q'),'23');
});
test('anonymous users cannot publish composed answer or solution output',async()=>{
 const {context,el,getPopup,getPublishCalls}=runFixture();await new Promise(resolve=>setTimeout(resolve,25));
 vm.runInContext("sourceExamChoice=SOURCE_EXAM_ROWS.find(exam=>exam.sha===selectableRows[0].sourceExamBlobSha);mockItems=selectableRows.slice(0,23).map(row=>({row,locked:false,question:null}));generatedConfigSnapshot=currentMockConfig();generatedConfigKey=mockConfigKey();renderTeacherMockControls()",context,{timeout:2000});
 assert.equal(el('teacher-mock-tools').hidden,true);
 await vm.runInContext("openMockOutput('ans')",context,{timeout:2000});
 assert.equal(getPopup(),null);assert.equal(getPublishCalls(),0);
});
test('teacher output refuses an approved row bound to a different selected source exam',async()=>{
 const {context,getPopup,getPublishCalls,el}=runFixture({session:{role:'teacher',session_token:'test-session'}});await new Promise(resolve=>setTimeout(resolve,25));
 vm.runInContext("sourceExamChoice=SOURCE_EXAM_ROWS.find(exam=>exam.school==='효천고');mockItems=[{row:selectableRows[0],locked:false,question:null}];generatedConfigSnapshot=currentMockConfig();generatedConfigKey=mockConfigKey()",context,{timeout:2000});
 await vm.runInContext("openMockOutput('ans')",context,{timeout:2000});
 assert.equal(getPopup(),null);assert.equal(getPublishCalls(),0);assert.match(el('message').textContent,/기준 시험지와의 일치 여부/);
});
test('mixed solution renderer gives qpp=1 a full-width single column and retains default two-column layout',()=>{
 assert.match(mixedHtml,/const singleColumn = normalizeMixedQpp\(AppState\.qpp\) === 1/);
 assert.match(mixedHtml,/\.grid-container\.sol-fullwidth-grid/);
 assert.match(mixedHtml,/q\.solutionImageLayout === 'fullwidth'/);
 assert.match(mixedHtml,/grid-template-columns: 1fr 1fr/);
 assert.match(solutionExecutor,/const singleColumn = Number\(appState\?\.qpp\) === 1/);
 assert.match(solutionExecutor,/grid-container\$\{singleColumn \? ' sol-fullwidth-grid' : ''\}/);
 assert.match(solutionExecutor,/if \(!singleColumn\) grid\.appendChild\(r\)/);
 assert.match(solutionExecutor,/if \(colIdx === 0 && cols\.length > 1\) colIdx = 1/);
});
test('typeset failure keeps exact one-question TeX diagnostics and still fails closed',()=>{
 assert.match(commonFastRuntime,/const unrenderedMathCount = root\.APRenderLoop\.unrenderedMathCount\(ctx\.targetArea\)/);
 assert.match(commonFastRuntime,/root\.__AP_SOLUTION_TYPESET_DIAGNOSTICS__/);
 assert.match(commonFastRuntime,/sourceQuestions\.length === 1 \? sourceQuestions\[0\] : null/);
 assert.match(commonFastRuntime,/dollarTextNodes: dollarTextNodes\(box\)/);
 assert.match(commonFastRuntime,/sourceSolutionTeX: String\(question\?\.solution \|\| question\?\.explanation \|\| question\?\.sol \|\| ''\)/);
 assert.match(commonFastRuntime,/throw Error\('MATH_TYPESET_INCOMPLETE'\)/);
});
test('closing the teacher popup while its Consumer shard is loading cancels output publication',async()=>{
 const {context,getPopup,getPublishCalls,releaseShard}=runFixture({session:{role:'teacher',session_token:'test-session'},holdShard:true});await new Promise(resolve=>setTimeout(resolve,25));
 const row=vm.runInContext("selectableRows[0]",context);context.__testRow=row;
 const pending=vm.runInContext('openGeneratedSolution(__testRow)',context,{timeout:2000});
 await new Promise(resolve=>setTimeout(resolve,0));getPopup().closed=true;releaseShard();await pending;
 assert.equal(getPublishCalls(),0);
});
