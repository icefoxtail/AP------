import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';import {dependencyRoot} from '../production/dependencies.mjs';import {assetIdentity} from '../production/contracts.mjs';import {pythonWorker} from '../production/worker.mjs';import {solveSolidFigure,solidFigureSpec,composeSolidFigurePanel} from '../production/solid-figure-v1.mjs';
const observer=fileURLToPath(new URL('../production/solid_figure_observer_worker.py',import.meta.url));
const identity=surface=>assetIdentity('sphere-q19|19',surface,'decisive-relation');
const plan=()=>JSON.parse(fs.readFileSync(new URL('../ops/golden/item161spherelevelq19/plan.json',import.meta.url),'utf8'));
const audit=async(p,svg)=>{const r=await pythonWorker({solidFigure:p,svg},{script:observer,timeoutMs:30000});assert.equal(r.status,'OK',JSON.stringify(r));return r.result;};
async function compose(p,surface){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sphere-audit-'));const old=process.env.APMS_DRAFT_DIR;process.env.APMS_DRAFT_DIR=dir;try{await assert.rejects(composeSolidFigurePanel({plan:p,model:solveSolidFigure(p),identity:identity(surface),typographyPolicy:{baseFontPx:20,displayScale:1,fontFloorCssPx:11},browser:{async newPage(){throw Error('BROWSER_NOT_STARTED')}}}),/BROWSER_NOT_STARTED/);const files=fs.readdirSync(dir).filter(x=>x.endsWith('.svg'));assert.equal(files.length,1);return fs.readFileSync(path.join(dir,files[0]),'utf8');}finally{if(old===undefined)delete process.env.APMS_DRAFT_DIR;else process.env.APMS_DRAFT_DIR=old;fs.rmSync(dir,{recursive:true,force:true});}}
test('q19 geometry is exact; misleading, derived-answer and incompatible fields are refused',()=>{const p=plan(),m=solveSolidFigure(p),s=solidFigureSpec(p,m);assert.equal(m.section.z,10);assert.ok(Math.abs(m.section.r-Math.sqrt(20))<1e-6);assert.ok(Math.abs(4**2+m.section.r**2-6**2)<1e-5);assert.equal(s.labels.length,4);for(const t of [p=>p.section.triangle.distance=3,p=>p.section.triangle.mode='SOLUTION',p=>p.section.triangle.foot='O',p=>p.section.at='1/2',p=>p.section.triangle.extra=1,p=>p.section.triangle.radiusLabel='6']){let q=plan();t(q);assert.throws(()=>solveSolidFigure(q),/SOLID_SPHERE_SECTION_TRIANGLE/);}});
test('both surface identities remain answer-safe and reject geometric and visibility mutations',async()=>{for(const surface of ['PROBLEM_VISUAL','SOLUTION_VISUAL']){const p=plan(),svg=await compose(p,surface);assert.equal((await audit(p,svg)).status,'PASS');assert.match(svg,/<ellipse[^>]+data-role="level-fill"[^>]+fill="none"/);assert.doesNotMatch(svg,/sphere-section-label-sphere-radius|sphere-section-label-section-radius|data-tex="6/);if(surface==='PROBLEM_VISUAL')assert.match(svg,/<desc[^>]*>[^<]*4cm[^<]*<\/desc>/);
 const start=svg.indexOf('<g id="sphere-section-name-center"'), end=svg.indexOf('</svg>',start)+6;assert.ok(start>=0&&end>start);const fragment=svg.slice(start,end);const changed=fn=>svg.slice(0,start)+fn(fragment)+svg.slice(end);
 const erased=changed(x=>x.replace(/(<path data-c="1D442" d=")[^"]+/, '$1M0 0'));
 const injected=changed(x=>x.replace('</svg>','<text x="0" y="10">6</text></svg>'));
 const hPath=/<path data-c="1D43B" d="([^"]+)"/.exec(svg)?.[1];assert.ok(hPath);
 const swapped=changed(x=>x.replace(/(<path data-c="1D442" d=")[^"]+/,(_,prefix)=>prefix+hPath));
 const cases=[erased,injected,swapped,svg.replace('id="sphere-section-distance"','id="sphere-section-bogus"'),svg.replace(/(<line id="sphere-section-distance"[^>]* x2=")([\d.]+)/,(_,a,n)=>a+(Number(n)+4)),svg.replace(/(<line id="sphere-section-distance"[^>]*?) stroke-dasharray="5 4"/,'$1'),svg.replace('data-layer="20"','data-layer="20" opacity="0"'),svg.replace('</svg>','<rect width="480" height="400" fill="#fff"/></svg>'),svg.replace(/(<polyline id="sphere-section-right-angle"[^>]*points=")([\d.]+)/,(_,a,n)=>a+(Number(n)+5)),svg.replace('viewBox="0 0 480 400"','viewBox="50 0 480 400"'),svg.replace(/(<path id="s1-outline-upper"[^>]*stroke=")#111/,'$1#fff'),svg.replace('<path id="s1-level-back"','<path stroke-dasharray="5 4" id="s1-level-back"')];for(const edited of cases){assert.notEqual(edited,svg);assert.equal((await audit(p,edited)).status,'FAIL');}}});

test('sections above and below the centre both retain correct dashed guides',async()=>{for(const at of ['1/5','4/5']){const p=plan();p.solids[0].radius=5;p.section.at=at;p.section.triangle.distance=3;const m=solveSolidFigure(p);assert.equal(m.section.r,4);const svg=await compose(p,'SOLUTION_VISUAL');assert.equal((await audit(p,svg)).status,'PASS');}});

test('independent glyph pins equal the locked MathJax font source for every supported character',()=>{
 const req=createRequire(import.meta.url),root=process.env.GEOMETRY_NODE_MODULES||path.join(dependencyRoot,'node_modules');
 const fontFile=path.join(root,'mathjax-full/js/output/svg/fonts/tex/normal.js');
 assert.equal(createHash('sha256').update(fs.readFileSync(fontFile)).digest('hex'),'2bd111364fc0383901ac7d4c74156067fa43fe7f509bd974d0e5 57261be7867a'.replace(' ',''));
 const font=req(fontFile).normal,prod=fileURLToPath(new URL('../production/',import.meta.url));
 const py='import sys,json;sys.path.insert(0,sys.argv[1]);from sphere_section_glyphs import GLYPHS;print(json.dumps(GLYPHS))';
 const pins=JSON.parse(execFileSync(process.env.GEOMETRY_PYTHON||'python',['-c',py,prod],{encoding:'utf8'}));
 for(const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ckm'){
  const cp=/[A-Z]/.test(c)?0x1D434+c.charCodeAt(0)-65:c.codePointAt(0),[h,d,w,o]=font[cp];
  assert.deepEqual(pins[c],[cp.toString(16).toUpperCase(),createHash('sha256').update('M'+o.p+'Z').digest('hex'),h,d,w,o.ic||0],c);
 }
});
