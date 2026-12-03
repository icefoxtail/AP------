import test from 'node:test';
import assert from 'node:assert/strict';
import {solveLattice,latticePathSpec} from '../production/lattice-path-v1.mjs';
const base={grid:{cols:4,rows:5}};
const mk=(cells,relation)=>({...base,cellPair:{cells,relation}});
const makePlan=lattice=>({capability:'lattice-path-figure-v1',lattice});
test('cell pairs classify exact side/corner contacts and count distinct unordered pairs',()=>{
  for(const [cells,kind] of [[[[0,0],[1,0]],'HORIZONTAL'],[[[0,0],[0,1]],'VERTICAL'],[[[0,0],[1,1]],'DIAGONAL'],[[[0,1],[1,0]],'DIAGONAL']]){
    const model=solveLattice(mk(cells,kind));
    assert.equal(model.cellPair.relation,kind);
    assert.deepEqual(model.cellPair.totals,{all:190,horizontal:15,vertical:16,diagonal:24});
    const spec=latticePathSpec(makePlan(mk(cells,kind)),model),rects=spec.prims.filter(p=>p.role==='cell-highlight');
    assert.equal(rects.length,2);assert.ok(rects.every(p=>p.layer===10&&p.width===spec.u-4&&p.height===spec.u-4));
    assert.ok(spec.prims.filter(p=>p.role==='road').every(p=>p.layer>10));
  }
});
test('legacy model unchanged and invalid cells, duplicates and misleading contacts refuse',()=>{
  assert.equal(Object.hasOwn(solveLattice(base),'cellPair'),false);
  for(const pair of [{cells:[[0,0],[0,0]],relation:'HORIZONTAL'},{cells:[[0,0],[1,1]],relation:'VERTICAL'},{cells:[[0,0],[2,0]],relation:'HORIZONTAL'}])
    assert.throws(()=>solveLattice({...base,cellPair:pair}),/LATTICE_CELL_PAIR_RELATION_INVALID/);
  for(const pair of [{cells:[[0,0],[4,0]],relation:'HORIZONTAL'},{cells:[[0,0]],relation:'HORIZONTAL'},{cells:[[0,0],[1.5,0]],relation:'HORIZONTAL'},{cells:[[0,0],[1,0]],relation:'HORIZONTAL',extra:1}])
    assert.throws(()=>solveLattice({...base,cellPair:pair}),/LATTICE_CELL_PAIR_INVALID/);
});

test('real produced cells pass the independent SVG observer before the browser stage',async()=>{
  const {composeLatticePathFigure}=await import('../production/lattice-path-v1.mjs');
  const {assetIdentity}=await import('../production/contracts.mjs');
  const fs=await import('node:fs'),os=await import('node:os'),path=await import('node:path');
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'lattice-cells-')),previous=process.env.APMS_DRAFT_DIR;
  process.env.APMS_DRAFT_DIR=dir;
  try{
    const lattice={...mk([[0,0],[1,1]],'DIAGONAL'),points:{A:[0,0],B:[4,5]}},plan=makePlan(lattice),model=solveLattice(lattice);
    const browser={newPage:async()=>{throw Error('BROWSER_STAGE_NOT_RUN');}};
    await assert.rejects(()=>composeLatticePathFigure({plan,model,identity:assetIdentity('18_테스트|1','SOLUTION_VISUAL','decisive-relation'),typographyPolicy:{baseFontPx:20,displayScale:1,fontFloorCssPx:11},browser}),/BROWSER_STAGE_NOT_RUN/);
    const files=fs.readdirSync(dir);assert.equal(files.length,1);
    const svg=fs.readFileSync(path.join(dir,files[0]),'utf8');
    assert.equal((svg.match(/data-role="cell-highlight"/g)||[]).length,2);
    assert.match(svg,/<title id="visual-title">격자의 두 칸<\/title>/);
    const {pythonWorker}=await import('../production/worker.mjs');
    const {latticeDescription}=await import('../production/lattice-path-v1.mjs');
    const {fileURLToPath}=await import('node:url');
    const observer=fileURLToPath(new URL('../production/lattice-path-observer-worker.py',import.meta.url));
    const forged=svg.replace(/(<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width=")[^"]+(" height=")[^"]+(" viewBox=)/,(_m,a,b,c)=>a+'1000'+b+'1000'+c);
    assert.notEqual(forged,svg);
    const audit=(await pythonWorker({lattice,svg:forged,accessibilityDescription:latticeDescription(plan,model)},{script:observer})).result;
    assert.equal(audit.status,'FAIL');assert.ok(audit.errors.includes('LP_CELL_LABEL_VIEWPORT_INVALID'));

  }finally{
    if(previous===undefined)delete process.env.APMS_DRAFT_DIR;else process.env.APMS_DRAFT_DIR=previous;
    for(const f of fs.readdirSync(dir))fs.unlinkSync(path.join(dir,f));fs.rmdirSync(dir);
  }
});
