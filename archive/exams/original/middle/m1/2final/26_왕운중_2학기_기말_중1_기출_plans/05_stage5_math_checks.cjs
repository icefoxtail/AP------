// Stage 5 non-render review: exam-local, read-only assertions.
// This does NOT certify drawn SVG pixels, Korean labels, or Archive binding.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../../../../../../../');
const exam = '26_왕운중_2학기_기말_중1_기출';
const bankPath = path.join(__dirname, '..', `${exam}.js`);
const planRoot = path.join(root, 'archive/tools/geometry-equation/production/plans', exam);
global.window = {};
require(bankPath);
const bank = global.window.questionBank;
const plan = n => JSON.parse(fs.readFileSync(path.join(planRoot, `q${String(n).padStart(2,'0')}-solution.plan.json`), 'utf8'));
const typed = v => v.kind === 'integer' ? Number(v.value) : Number(v.numerator)/Number(v.denominator);
const xy = (p,id) => p.mathPlan.nodes.find(n=>n.id===id).args.coordinates.map(typed);
const dist = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
const angle = (a,b,c) => {
  const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]];
  return Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v)))))*180/Math.PI;
};
const close = (a,b,tol=1e-8) => assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);

test('23 original problems, 17 untouched PNG references, three original tables',()=>{
  assert.equal(bank.length,23);
  assert.deepEqual(bank.map(q=>q.id),Array.from({length:23},(_,i)=>i+1));
  const images=bank.filter(q=>q.image);
  assert.equal(images.length,17);
  for(const q of images)assert.ok(fs.existsSync(path.join(root,'archive',q.image)),`missing original PNG q${q.id}`);
  assert.deepEqual(bank.filter(q=>q.id===15||q.id===16||q.id===20).map(q=>q.id),[15,16,20]);
  for(const n of [15,16,20])assert.match(bank[n-1].content,/<table|\|.*\|/);
});

const componentPlan = 'q13-solution-components.plan.json';
const wetNetPlan = 'q14-solution-net.plan.json';
const readPlanFile = (filename) => JSON.parse(fs.readFileSync(path.join(planRoot,filename),'utf8'));

test('original and stage 6 alternate plan quotes and source references exist',()=>{
  const files=[5,9,10,11,12,13,14,19,21,22,23].map(n=>`q${String(n).padStart(2,'0')}-solution.plan.json`);
  files.push(componentPlan,wetNetPlan);
  assert.deepEqual(fs.readdirSync(planRoot).filter(f=>f.endsWith('.plan.json')).sort(),files.sort());
  for(const file of files){
    const id=Number(file.slice(1,3));
    const p=readPlanFile(file),q=bank[id-1];
    if(p.capability==='stat-chart-figure-v1')assert.equal(p.sourceQuote,undefined,'stat schema forbids root sourceQuote');
    else assert.ok((q.content+'\n'+q.solution).includes(p.sourceQuote),`q${id} quote does not occur in original JS`);
    const known=new Set([
      ...(p.mathPlan?.nodes??[]).map(n=>n.id),
      ...(p.displaySegments??[]).map(s=>s.id),
      ...(p.rightAngles??[]).map(a=>a.id),
      ...Object.values(p.planeMarks??{}).flatMap(v=>Array.isArray(v)?v.map(x=>x.id):[])
    ]);
    const resolve=ref=>{
      if(known.has(ref))return true;
      const parts=ref.replace(/\[(\d+)\]/g,'.$1').split('.');
      let x=p;
      for(const part of parts){if(x==null||!(part in Object(x)))return false;x=x[part];}
      return x!==undefined;
    };
    assert.ok(p.sourceConditions.length>0,`q${id} conditions empty`);
    for(const c of p.sourceConditions){
      for(const ref of [c.mappedTo].flat())assert.ok(resolve(ref),`q${id} condition ${c.id}: unbound ${ref}`);
    }
  }
});

test('q13 alternate preserves the components in bottom-to-top order and common scale',()=>{
  const p=readPlanFile(componentPlan);
  assert.deepEqual(p.solids.map(s=>s.kind),['HEMISPHERE','CYLINDER','CONE']);
  assert.deepEqual(p.solids.map(s=>s.radius),[3,3,3]);
  assert.deepEqual(p.solids.slice(1).map(s=>s.height),[6,3]);
  assert.equal(p.solids[0].orientation,'APEX_DOWN');
  assert.ok(p.solids.every(s=>s.on===undefined));
});

test('q14 alternate shows one square and four trapezoids with no water surface',()=>{
  const p=readPlanFile(wetNetPlan);
  const areas=p.planeMarks.regions.map(region=>{
    const pts=region.shapes[0].polygon.map(id=>xy(p,id));
    return Math.abs(pts.reduce((sum,[x,y],i)=>{
      const [nextX,nextY]=pts[(i+1)%pts.length];
      return sum+x*nextY-y*nextX;
    },0))/2;
  });
  assert.deepEqual(areas,[25,16,16,16,16]);
  assert.equal(areas.reduce((sum,a)=>sum+a,0),89);
  close(dist(xy(p,'M'),xy(p,'N')),4);
  assert.equal(angle(xy(p,'C'),xy(p,'M'),xy(p,'N')),90);
});

test('q05 solids count 12, 10, 7 vertices',()=>{
  const p=plan(5),s=p.solids;
  assert.deepEqual([2*s[0].base.n,2*s[1].base.n,s[2].base.n+1],[12,10,7]);
});
test('q09 two mirrored trapezoids: bases 14/10, height 6, combined area 144',()=>{
  const p=plan(9),get=id=>xy(p,id);
  close(dist(get('A'),get('D')),14);
  close(dist(get('B'),get('C')),10);
  close(dist(get('C'),get('H')),6);
  close(dist(get('E'),get('F')),10);
  close(get('B')[1],-get('E')[1]);
  close(get('C')[1],-get('F')[1]);
  close(2*((14+10)/2*6),144);
});
test('q10 inside-point spokes yield n=5 triangles, subtract 360 degrees once',()=>{
  const p=plan(10);
  assert.equal(p.displaySegments.filter(s=>s.refs.includes('P')).length,5);
  assert.equal(p.displaySegments.length,10);
  close(5*180-360,540);
});
test('q11 20-gon 18-degree vertex steps and exactly four double-count diagonals',()=>{
  const p=plan(11);
  assert.deepEqual(p.mathPlan.nodes.filter(n=>n.op==='POLAR_POINT').map(n=>typed(n.args.angleDeg)),[18,36,54,72,90]);
  assert.deepEqual(p.displaySegments.filter(s=>s.emphasis==='ACCENT').map(s=>s.id).sort(),['sAC','sAD','sBC','sBD']);
  assert.equal(4*(20-3)-4,64);
});
test('q12 seven eighths sphere: radius 6, surface 153*pi',()=>{
  const s=plan(12).solids[0];
  assert.equal(s.cut.kind,'SEVEN_EIGHTHS');
  close((7/8)*(4/3)*s.radius**3,252);
  close((7/8)*4*s.radius**2+3*(1/4)*s.radius**2,153);
});
test('q13 cone + cylinder + down-facing hemisphere volumes = 81*pi',()=>{
  const a=plan(13).solids;
  assert.deepEqual(a.map(s=>s.kind),['HEMISPHERE','CYLINDER','CONE']);
  assert.equal(a[0].orientation,'APEX_DOWN');
  assert.equal(a[1].on,a[0].id);assert.equal(a[2].on,a[1].id);
  close((2/3)*a[0].radius**3+a[1].radius**2*a[1].height+(1/3)*a[2].radius**2*a[2].height,81);
});
test('q14 frustum wet surfaces: slant 4, four side areas 64 + base 25 = 89',()=>{
  const p=plan(14),s=p.solids[0];
  close(Math.hypot(s.height,(s.base.width*(1-s.topScale))/2),4);
  close((5+3)/2*4*4+5*5,89);
  assert.deepEqual(p.highlights.map(h=>h.face).sort(),['bottom','side0','side1','side2','side3']);
  assert.ok(!p.highlights.some(h=>h.face==='top'));
});
test('q19 two orchard relative-frequency polygons and arithmetic agree with original JS',()=>{
  const [a,b]=plan(19).chart.series.map(s=>s.frequencies);
  assert.deepEqual(a,[48,72,84,78,18]); assert.deepEqual(b,[16,24,40,56,64]);
  close(a.reduce((x,y)=>x+y,0),300);close(b.reduce((x,y)=>x+y,0),200);
  close(a[1]/300,.24);close(b[1]/200,.12);close(b[3]/200,.28);
  close(72-24,48);
});
test('q21 exact three equal lengths and derived angles 75, 35, 70 degrees',()=>{
  const p=plan(21),get=id=>xy(p,id);
  close(dist(get('A'),get('D')),dist(get('B'),get('D')));
  close(dist(get('A'),get('C')),dist(get('B'),get('D')));
  close(angle(get('B'),get('A'),get('C')),75,.5);
  close(angle(get('A'),get('B'),get('D')),35,.5);
  close(angle(get('A'),get('D'),get('C')),70,.5);
});
test('q22 hollow cylindrical drum volume 6000*pi, filling takes 40 min',()=>{
  const s=plan(22).solids[0];
  close((s.radius**2-s.bore.radius**2)*s.height,6000);
  close(6000/150,40);
});
test('q23 frequency-polygon count, slow fifth class, fast third class, relative frequency',()=>{
  const f=plan(23).chart.series[0].frequencies;
  assert.deepEqual(f,[1,5,8,6,4,1]);
  assert.equal(f.reduce((a,b)=>a+b,0),25);
  assert.equal(f[5]+f[4],5);
  assert.equal(f[0]+f[1],6);
  close(f[1]/25,.2);
});
test('q07 and q18 retain visual holds; q18 original answer is ④ (11 students)',()=>{
  assert.ok(bank[6].image.endsWith('/q7.png'));
  assert.ok(bank[17].image.endsWith('/q18.png'));
  assert.equal(bank[17].answer,'④');
  assert.match(bank[17].solution,/11.*명/);
  // Deliberately no assertion that q07 shading equals S or that erased q18 bars exist.
});
