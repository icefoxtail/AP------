import test from 'node:test';import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {checkSetDiagramPlan,setDiagramSpec,composeSetDiagramFigure} from '../production/set-diagram-v1.mjs';import {assetIdentity} from '../production/contracts.mjs';import {pythonWorker} from '../production/worker.mjs';
test('digit proof binds source and actual visible path, refusing altered and missing references',()=>{
const py=String.raw`
import os,re,sys,tempfile,shutil,xml.etree.ElementTree as E
from pathlib import Path
sys.path.insert(0,sys.argv[1]);from mathjax_digit_observer import verify_digit,_references
s=(Path(os.environ.get('GEOMETRY_NODE_MODULES') or sys.argv[2])/'mathjax-full/js/output/svg/fonts/tex/normal.js').read_text(encoding='utf8')
def glyph(c):
 m=re.search(r'(?m)^\s*0x'+format(ord(c),'X')+r": '([^']*)'\s*,?\s*$",s);assert m;return 'M'+m.group(1)+'Z'
def make(c,font=20):
 a,d={'0':(.666,.022),'1':(.666,0),'2':(.666,0),'3':(.665,.022),'4':(.677,0),'5':(.666,.022),'6':(.666,.022),'7':(.676,.022),'8':(.666,.022),'9':(.666,.022)}[c];w=.5*font;h=(a+d)*font;x=20;y=20;baseline=a*font
 xml=f'<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><g data-layer="90"><g id="element" data-font-px="{font}" data-owner="oval-X" data-box="{x},{y},{w},{h}" data-tex="{c}" transform="translate({x} {y})"><svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" data-outline-width="{w}" data-outline-height="{h}" id="lb-a" data-owner="oval-X" data-fact-role="GIVEN"><g data-outline-units-per-em="1000" transform="translate(0 {baseline}) scale({font/1000})"><g stroke="currentColor" fill="currentColor" stroke-width="30" transform="scale(1,-1)"><g data-mml-node="math"><g data-mml-node="mn"><path data-c="{ord(c):X}" d="{glyph(c)}"/></g></g></g></g></svg></g></g></svg>'
 root=E.fromstring(xml);label=next(x for x in root.iter() if x.get('id')=='element');return root,label
for c in '0123456789':
 for size in (12,20,32,40):
  root,label=make(c,size);assert verify_digit(root,label,c) is None,(c,size)
root,label=make('3');path=next(x for x in label.iter() if x.tag.endswith('path'));path.set('d',glyph('4'));assert verify_digit(root,label,'3')=='DIGIT_OUTLINE_MISMATCH';path.set('d','M0 0');assert verify_digit(root,label,'3')=='DIGIT_OUTLINE_MISMATCH'
root,label=make('3');path=next(x for x in label.iter() if x.tag.endswith('path'));parent=next(x for x in label.iter() if path in list(x));parent.append(E.fromstring(E.tostring(path)));assert verify_digit(root,label,'3')=='DIGIT_OUTLINE_MISMATCH'
root,label=make('3');label.set('visibility','hidden');assert verify_digit(root,label,'3')=='DIGIT_OUTLINE_MISMATCH'
root,label=make('3');root.set('opacity','0');assert verify_digit(root,label,'3')=='DIGIT_OUTLINE_MISMATCH'
root,label=make('3');label.set('class','hidden');assert verify_digit(root,label,'3')=='DIGIT_OUTLINE_MISMATCH'
root,label=make('3');E.SubElement(root,'{http://www.w3.org/2000/svg}style').text='path{opacity:0}';assert verify_digit(root,label,'3')=='DIGIT_OUTLINE_MISMATCH'
root,label=make('3');root.set('viewBox','1000 1000 100 100');assert verify_digit(root,label,'3')=='DIGIT_OUTLINE_MISMATCH'
root,label=make('3');assert verify_digit(root,label,'4')=='DIGIT_OUTLINE_MISMATCH'
try: verify_digit(root,label,'-3')
except ValueError as e: assert str(e)=='DIGIT_AUDIT_UNSUPPORTED'
else: raise AssertionError('unsupported input accepted')
old=os.environ.get('GEOMETRY_NODE_MODULES');os.environ['GEOMETRY_NODE_MODULES']=str(Path(sys.argv[1])/'absent-reference');_references.cache_clear()
try: verify_digit(root,label,'3')
except ValueError as e: assert str(e)=='DIGIT_REFERENCE_UNAVAILABLE'
else: raise AssertionError('missing reference accepted')
with tempfile.TemporaryDirectory() as td:
 source=Path(old or sys.argv[2]);dest=Path(td)
 for relative in ('mathjax-full/js/output/svg/fonts/tex/normal.js','mathjax-full/js/output/common/fonts/tex/normal.js'):
  target=dest/relative;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source/relative,target)
 bad=dest/'mathjax-full/js/output/svg/fonts/tex/normal.js';bad.write_bytes(bad.read_bytes()+b'\n// altered')
 os.environ['GEOMETRY_NODE_MODULES']=str(dest);_references.cache_clear()
 try: verify_digit(root,label,'3')
 except ValueError as e: assert str(e)=='DIGIT_REFERENCE_UNAVAILABLE'
 else: raise AssertionError('changed reference accepted')
if old is None: del os.environ['GEOMETRY_NODE_MODULES']
else: os.environ['GEOMETRY_NODE_MODULES']=old
_references.cache_clear()
`;
const prod=fileURLToPath(new URL('../production/',import.meta.url)),defaultModules=fileURLToPath(new URL('../../../../.tmp/apmath-visual-engine/dependencies/node_modules/',import.meta.url));const r=spawnSync(process.env.GEOMETRY_PYTHON||'python',['-X','utf8','-c',py,prod,defaultModules],{encoding:'utf8',windowsHide:true});assert.equal(r.status,0,r.stderr||r.error?.message);
});


test('digit proof is opt-in and rejects unsupported element types',()=>{
 const diagram={kind:'MAPPING',columns:[{id:'X',elements:['3']},{id:'Y',elements:['2']}],arrows:[{from:{column:0,element:0},to:{column:1,element:0}}]};
 const base={capability:'set-diagram-figure-v1',diagram},a=checkSetDiagramPlan(base),b=checkSetDiagramPlan({...base,auditDigitOutlines:true});
 assert.deepEqual(a,b);assert.deepEqual(setDiagramSpec(base,a),setDiagramSpec({...base,auditDigitOutlines:true},b));
 assert.throws(()=>checkSetDiagramPlan({...base,auditDigitOutlines:'true'}),e=>e.message==='SET_DIGIT_AUDIT_INVALID');
 const other={...diagram,columns:[{id:'X',elements:['10']},diagram.columns[1]]};
 assert.doesNotThrow(()=>checkSetDiagramPlan({...base,diagram:other}));
 assert.throws(()=>checkSetDiagramPlan({...base,diagram:other,auditDigitOutlines:true}),e=>e.message==='SET_DIGIT_AUDIT_UNSUPPORTED');
});


test('opt-in mapping worker rejects a different but nonempty glyph and duplicated label',async()=>{
 const diagram={kind:'MAPPING',columns:[{id:'X',elements:['3']},{id:'Y',elements:['2']},{id:'Z',elements:['4']},{id:'W',elements:['2']}],arrows:[0,1,2].map(n=>({from:{column:n,element:0},to:{column:n+1,element:0}}))};
 const plan={capability:'set-diagram-figure-v1',diagram,auditDigitOutlines:true,caption:'합성 반복',sourceConditions:[{id:'c',condition:'반복 값',mappedTo:'diagram'}],newVisualInformation:['반복 대응']};
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'ap-digit-proof-')),before=process.env.APMS_DRAFT_DIR,tag=process.env.APMS_DRAFT_TAG;process.env.APMS_DRAFT_DIR=temp;process.env.APMS_DRAFT_TAG='digit';
 try{
  await assert.rejects(composeSetDiagramFigure({plan,model:checkSetDiagramPlan(plan),identity:assetIdentity('digit-fixture|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:{baseFontPx:30,displayScale:.4,fontFloorCssPx:11},browser:{async newPage(){throw Error('NO_BROWSER_AFTER_STATIC')}}}),e=>e.message==='NO_BROWSER_AFTER_STATIC');
  const file=fs.readdirSync(temp).find(n=>n.startsWith('digit-set-diagram-')&&n.endsWith('.svg'));assert.ok(file);
  const svg=fs.readFileSync(path.join(temp,file),'utf8'),script=fileURLToPath(new URL('../production/set-diagram-observer-worker.py',import.meta.url));
  const audit=async(text,flag=true)=>(await pythonWorker({diagram,svg:text,...(flag?{auditDigitOutlines:true}:{})},{script})).result;
  assert.equal((await audit(svg)).status,'PASS');
  const d3=svg.match(/<path data-c="33" d="([^"]+)"/)[1],d4=svg.match(/<path data-c="34" d="([^"]+)"/)[1];
  const altered=svg.replace(d3,d4);assert.equal((await audit(altered,false)).status,'PASS');
  assert.ok((await audit(altered)).errors.includes('SD_DIGIT_OUTLINE:0:0'));
  const group=svg.match(/<g data-layer="90"><g id="element-0-0"[\s\S]*?<\/svg><\/g><\/g>/)[0];
  const duplicate=svg.replace(/<\/svg>$/,group+'</svg>');assert.ok((await audit(duplicate)).errors.includes('SD_DIGIT_LABEL_INVENTORY'));
 }finally{
  if(before===undefined)delete process.env.APMS_DRAFT_DIR;else process.env.APMS_DRAFT_DIR=before;
  if(tag===undefined)delete process.env.APMS_DRAFT_TAG;else process.env.APMS_DRAFT_TAG=tag;
  const realTemp=fs.realpathSync(temp),realParent=fs.realpathSync(os.tmpdir());if(realTemp.startsWith(realParent+path.sep)&&path.basename(realTemp).startsWith('ap-digit-proof-'))fs.rmSync(realTemp,{recursive:true,force:true});
 }
});
