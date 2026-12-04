import {fileURLToPath} from 'node:url';
import {objectSha,bytesSha} from '../../pipeline-core/canonical.mjs';
import {pythonWorker} from './worker.mjs';
import {typesetter} from './typography.mjs';
import {launchBrowser} from '../visual-browser-runtime.mjs';
import {captureAtDisplaySize,analyzeRenderedLayout} from '../verify-rendered-layout.mjs';
import {Stop,isDomainCode,esc,overlaps} from './quadratic-inequality-chain-v1.mjs';
import {PALETTE,PALETTE_NAMES,isPaletteName} from './palette.mjs';
import {readAccessibilityDescription} from './accessibility-description.mjs';
import {wrapTextFragment} from './wrap-text.mjs';
import {noteCandidate} from './score-candidate.mjs';

// A standalone statistics / probability figure (stat-chart-figure-v1): histogram, frequency polygon (also over a histogram), relative-frequency graph,
// stem-and-leaf plot, box plot, scatter plot, the 6x6 table of two dice and a probability tree. The author gives the data exactly (class boundaries and
// frequencies, values, branch probabilities); the engine derives every other number (class midpoints, polygon vertices with the zero-frequency end classes,
// relative frequencies, quartiles, sorted leaves, table cells, path probabilities) in exact arithmetic. stat_chart_observer.py re-derives all of it from the
// same plan with its own code and checks the final SVG bytes (the engine's own numbers are never trusted).
export const FIGURE_CAPABILITY='stat-chart-figure-v1';
// Korean accessible name of the figure (title and description, bound by aria-labelledby), the same ids the other figure engines write; fixed text per kind, so it never depends on plan prose.
const ACCESSIBLE_NAMES={
  HISTOGRAM:['히스토그램','계급별 도수를 막대로 나타내 자료의 분포를 보여 주는 히스토그램이다.'],
  FREQUENCY_POLYGON:['도수분포다각형','각 계급의 도수를 점으로 찍어 선분으로 이어 자료의 분포를 보여 주는 그래프이다.'],
  STEM_LEAF:['줄기와 잎 그림','자료를 줄기와 잎으로 나누어 분포를 나타낸 그림이다.'],
  BOX_PLOT:['상자그림','최솟값, 사분위수, 최댓값을 상자와 선으로 나타내 자료의 분포를 비교하는 그림이다.'],
  SCATTER:['산점도','두 변량의 값을 점으로 나타내 두 변량 사이의 관계를 보여 주는 그래프이다.'],
  DICE_TABLE:['두 주사위의 표','두 주사위를 던질 때 나오는 눈의 경우를 표로 나타낸 그림이다.'],
  TREE:['확률 나무그림','가지마다 확률을 적어 사건이 일어나는 경우를 나타낸 나무그림이다.'],
  SLOTS:['자리별 경우의 수 칸','자리마다 고를 수 있는 경우의 수를 칸에 적어 곱의 법칙(또는 합의 법칙)을 보여 주는 그림이다.'],
  DOT_PLOT:['점도표','자료의 값마다 점을 쌓아 분포를 나타낸 그림이다.'],
  SPARSE_OUTLINE_BARS:['막대 분포 비교','다섯 분포의 상대적 막대 높이를 빈 막대로 비교하는 그림이다.'],
  NORMAL_CURVE:['정규분포 곡선','정규분포를 나타내는 곡선과 확률에 해당하는 영역을 보여 주는 그래프이다.']
};
const accessibleNames=(kind,custom)=>{const [title,desc]=ACCESSIBLE_NAMES[kind];return `<title id="visual-title">${title}</title><desc id="visual-desc">${custom===undefined?desc:esc(custom)}</desc>`;};   // custom: the plan's own accessibilityDescription
export const MODEL_VERSION='STAT_CHART_MODEL_v1',SPEC_VERSION='STAT_CHART_SPEC_v1',SVG_VERSION='stat-chart-svg-v1';
const OBSERVER_SCRIPT=fileURLToPath(new URL('stat-chart-observer-worker.py',import.meta.url));
const PUBLICATION_VIEWPORT=Object.freeze({width:1440,height:1000});
const bad=code=>{throw Error(code);};
const isPlain=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
const onlyKeys=(value,keys,code)=>{if(!isPlain(value)||Object.keys(value).some(key=>!keys.includes(key)))bad(code);};
const r6=value=>{const v=Math.round(value*1e6)/1e6;return v===0?0:v;};

// --- exact numbers: rationals [n,d] (BigInt, d>0, reduced) ---------------------------------------------------------------------------------
const gcdB=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;};
const Q=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}const g=gcdB(n,d)||1n;return [n/g,d/g];};
const ZERO=Q(0n),ONE=Q(1n);
const qadd=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qsub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),qmul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qdiv=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const qcmp=(a,b)=>{const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0;};
const qnum=a=>Number(a[0])/Number(a[1]);
const qceil=a=>{let q=a[0]/a[1];if(a[0]%a[1]!==0n&&a[0]>0n)q+=1n;return q;};
const qfloor=a=>{let q=a[0]/a[1];if(a[0]%a[1]!==0n&&a[0]<0n)q-=1n;return q;};
function parseQ(raw,code){
  const text=typeof raw==='number'&&Number.isSafeInteger(raw)?String(raw):raw;
  if(typeof text!=='string')bad(code);
  let m=/^(-?)(\d{1,12})(?:\.(\d{1,6}))?$/.exec(text);
  if(m){const frac=m[3]??'',n=BigInt(m[2]+frac),d=10n**BigInt(frac.length);return Q(m[1]?-n:n,d);}
  m=/^(-?)(\d{1,12})\/(\d{1,12})$/.exec(text);
  if(m&&BigInt(m[3])!==0n)return Q(m[1]?-BigInt(m[2]):BigInt(m[2]),BigInt(m[3]));
  return bad(code);
}
function decimalOf(a){
  let d=a[1],twos=0,fives=0;
  while(d%2n===0n){d/=2n;twos++;}while(d%5n===0n){d/=5n;fives++;}
  if(d!==1n)return null;
  const k=Math.max(twos,fives),n=a[0]*10n**BigInt(k)/a[1],neg=n<0n,abs=(neg?-n:n).toString().padStart(k+1,'0');
  return (neg?'-':'')+(k?abs.slice(0,-k)+'.'+abs.slice(-k):abs);
}
const qstr=a=>decimalOf(a)??`${a[0]}/${a[1]}`;
const qtex=a=>decimalOf(a)??`${a[0]<0n?'-':''}\\frac{${a[0]<0n?-a[0]:a[0]}}{${a[1]}}`;
const qfrac=a=>a[1]===1n?String(a[0]):`${a[0]<0n?'-':''}\\frac{${a[0]<0n?-a[0]:a[0]}}{${a[1]}}`;
const P=text=>parseQ(text,'STAT_MODEL_NUMBER_INVALID'),N=text=>qnum(P(text));
const titleText=(v,code,fallback)=>{if(v===undefined)return fallback;if(typeof v!=='string'||v.length<1||v.length>14||/[\u0000-\u001f<>&"\\]/.test(v))bad(code);return v;};
/** An axis title of a frequency chart: at most 14 characters as before, or up to 28 with a single space to break at into two lines of at most 14 each (E34). */
const titleLines=text=>{
  if(text.length<=14)return [text];
  if(/^ | $|  /.test(text))return null;
  let best=null;
  for(let i=0;i<text.length;i++)if(text[i]===' '){const a=text.slice(0,i),b=text.slice(i+1);if(a.length<=14&&b.length<=14){const d=Math.abs(a.length-b.length);if(!best||d<best.d)best={d,lines:[a,b]};}}
  return best&&best.lines;
};
const axisTitle=(v,fallback)=>typeof v==='string'&&v.length>14&&v.length<=28&&!/[\u0000-\u001f<>&"\\]/.test(v)&&titleLines(v)!==null?v:titleText(v,'STAT_TITLE_INVALID',fallback);
const intIn=(v,lo,hi,code)=>{if(!Number.isInteger(v)||v<lo||v>hi)bad(code);return v;};
const median=sorted=>{const n=sorted.length;return n%2?sorted[(n-1)/2]:qdiv(qadd(sorted[n/2-1],sorted[n/2]),Q(2n));};
/** The Korean curriculum quartiles: Q2 the median, Q1 the median of the lower half and Q3 of the upper half, the middle value excluded when n is odd. */
const fiveNumbers=sorted=>{const n=sorted.length,h=Math.floor(n/2);return {min:sorted[0],q1:median(sorted.slice(0,h)),median:median(sorted),q3:median(sorted.slice(n-h)),max:sorted[n-1]};};
const NICE=[1,2,5,10,20,50,100,200,500,1000,2000,5000];

// --- solving: the exact model --------------------------------------------------------------------------------------------------------------
export function solveStatChart(chart,opts={}){
  if(!isPlain(chart))bad('STAT_CHART_PLAN_INVALID');
  if(opts.compact===true&&chart.kind!=='DOT_PLOT'&&chart.kind!=='SCATTER'&&chart.kind!=='NORMAL_CURVE')bad('STAT_PANEL_KIND_UNSUPPORTED');   // a panel of a composite (G16) is a compact dot plot or scatter plot; a normal curve (G19) is drawn at its own size
  switch(chart.kind){
    case 'HISTOGRAM':case 'FREQUENCY_POLYGON':return solveFreq(chart);
    case 'STEM_LEAF':return solveStem(chart);
    case 'BOX_PLOT':return solveBox(chart);
    case 'SCATTER':return solveScatter(chart,opts);
    case 'DICE_TABLE':return solveDice(chart);
    case 'TREE':return solveTree(chart);
    case 'SLOTS':return solveSlots(chart);
    case 'DOT_PLOT':return solveDot(chart,opts);
    case 'NORMAL_CURVE':return solveNormal(chart);
    case 'SPARSE_OUTLINE_BARS':return solveSparseOutlineBars(chart);
    default:return bad('STAT_KIND_UNSUPPORTED');
  }
}
// Five option panels, each exactly three separate bars. Values are authored relative heights, not inferred data or calculated answers.
function solveSparseOutlineBars(c){
  onlyKeys(c,['kind','panels'],'STAT_CHART_PLAN_INVALID');
  if(!Array.isArray(c.panels)||c.panels.length!==5)bad('STAT_SPARSE_PANEL_COUNT');
  const panels=c.panels.map(p=>{
    onlyKeys(p,['heights'],'STAT_SPARSE_PANEL_INVALID');
    if(!Array.isArray(p.heights)||p.heights.length!==3)bad('STAT_SPARSE_PANEL_INVALID');
    const values=p.heights.map(h=>parseQ(h,'STAT_SPARSE_HEIGHT_INVALID'));
    if(values.some(v=>qcmp(v,ZERO)<=0||qcmp(v,Q(1000n))>0))bad('STAT_SPARSE_HEIGHT_INVALID');
    return values;
  });
  const max=panels.flat().reduce((a,b)=>qcmp(a,b)>=0?a:b);
  // Refuse a bar that would be too small to remain visible after the publication reduction.
  if(panels.flat().some(v=>qcmp(qmul(v,Q(10n)),max)<0))bad('STAT_SPARSE_HEIGHT_TOO_SMALL');
  return {schemaVersion:MODEL_VERSION,kind:'SPARSE_OUTLINE_BARS',panels:panels.map(v=>({heights:v.map(qstr)})),max:qstr(max)};
}
// Histogram / frequency polygon. Beyond the plain data it takes the marks a solution figure needs, each one checked here against the data and re-derived by the observer:
//  - a class frequency may be null (the problem tore or erased it: the bar and polygon vertex are simply not drawn there); `total` then fixes what the hidden classes add up to;
//  - restoredClasses: a bar the figure rebuilds from the total (dashed outline; its value is not written unless showRestoredValues);
//  - highlightClasses: bars of a histogram, or the points of every series of a polygon-only chart (an entry is a class or {class,tone:1|2});
//  - highlightPoints: single polygon points {series,class,tone?,showValue?}; classSums: a bracket under the axis over classes from..to with their summed frequency (classes:[[0,2],[4,5]]: one bracket per run of classes that need not touch, joined under the axis, E34);
//  - unknownLabels: [{class,label,relHeight?}] a hidden class of a histogram drawn as a dotted outline carrying a symbol (2x), the outlines standing in the ratio of their relHeight (E34); showEndValues: a polygon's two end points write their 0;
//  - a classSums label that is not a plain number (6명, 합계) is a stated fact: it is written as given and checked only where the engine can sum the bracket exactly.
function solveFreq(c){
  onlyKeys(c,['kind','boundaries','series','yKind','polygon','xTitle','yTitle','grid','showValues','highlightClasses','total','highlightPoints','classSums','restoredClasses','showRestoredValues','hideValues','unknownLabels','showEndValues'],'STAT_CHART_PLAN_INVALID');
  const polygonKind=c.kind==='FREQUENCY_POLYGON';
  if(!Array.isArray(c.boundaries)||c.boundaries.length<3||c.boundaries.length>13)bad('STAT_BOUNDARIES_INVALID');
  const b=c.boundaries.map(x=>parseQ(x,'STAT_BOUNDARIES_INVALID'));
  if(qcmp(b[0],ZERO)<0)bad('STAT_BOUNDARY_NEGATIVE');
  const width=qsub(b[1],b[0]);
  if(qcmp(width,ZERO)<=0)bad('STAT_BOUNDARIES_INVALID');
  for(let i=1;i<b.length;i++){const step=qsub(b[i],b[i-1]);if(qcmp(step,ZERO)<=0)bad('STAT_BOUNDARIES_INVALID');if(qcmp(step,width)!==0)bad('STAT_CLASS_WIDTH_UNEQUAL');}
  const n=b.length-1;
  if(!Array.isArray(c.series)||c.series.length<1||c.series.length>2)bad('STAT_SERIES_INVALID');
  if(!polygonKind&&c.series.length!==1)bad('STAT_HISTOGRAM_ONE_SERIES');
  if(polygonKind&&c.polygon!==undefined)bad('STAT_CHART_PLAN_INVALID');
  const anyRelative=c.series.some(s=>isPlain(s)&&s.relativeFrequencies!==undefined);
  const yKind=c.yKind===undefined?(anyRelative?'RELATIVE':'FREQUENCY'):c.yKind;
  if(yKind!=='FREQUENCY'&&yKind!=='RELATIVE')bad('STAT_Y_KIND_INVALID');
  if(yKind==='FREQUENCY'&&anyRelative)bad('STAT_SERIES_INVALID');
  if(c.total!==undefined&&c.series.length!==1)bad('STAT_SERIES_INVALID');
  const names=new Set();
  const series=c.series.map((s,i)=>{
    onlyKeys(s,['name','frequencies','relativeFrequencies','total'],'STAT_SERIES_INVALID');
    if((s.frequencies===undefined)===(s.relativeFrequencies===undefined))bad('STAT_SERIES_INVALID');
    if(c.series.length>1&&(typeof s.name!=='string'||!s.name))bad('STAT_SERIES_NAME_REQUIRED');
    const name=s.name===undefined?null:titleText(s.name,'STAT_SERIES_INVALID');
    if(name!==null){if(names.has(name))bad('STAT_SERIES_INVALID');names.add(name);}
    let freq=null,values,total=null,hasTotal=false,hiddenSum=null;
    if(s.frequencies!==undefined){
      if(!Array.isArray(s.frequencies)||s.frequencies.length!==n)bad('STAT_FREQUENCY_COUNT_MISMATCH');
      freq=s.frequencies.map(f=>f===null?null:intIn(f,0,999,'STAT_FREQUENCY_INVALID')); // null: the problem does not show this class
      const known=freq.filter(f=>f!==null),knownSum=known.reduce((x,y)=>x+y,0);
      if(!known.length)bad('STAT_FREQUENCY_INVALID');
      const given=s.total??(i===0?c.total:undefined);
      hasTotal=given!==undefined;
      if(known.length===n){
        total=knownSum;
        if(given!==undefined&&given!==total)bad('STAT_FREQUENCY_TOTAL_MISMATCH');
      }else if(given!==undefined){ // hidden classes: the stated total must leave them a non-negative sum, which is then what they add up to
        if(!Number.isInteger(given)||given<knownSum)bad('STAT_FREQUENCY_TOTAL_MISMATCH');
        total=given;
      }
      if(yKind==='FREQUENCY'){
        values=freq.map(f=>f===null?null:Q(BigInt(f)));
        if(total!==null&&known.length<n)hiddenSum=Q(BigInt(total-knownSum));
      }else{
        if(total===null)bad('STAT_UNKNOWN_NEEDS_TOTAL');
        if(total===0)bad('STAT_FREQUENCY_TOTAL_ZERO');
        values=freq.map(f=>f===null?null:Q(BigInt(f),BigInt(total)));
        if(known.length<n)hiddenSum=Q(BigInt(total-knownSum),BigInt(total));
      }
    }else{
      if(s.total!==undefined||c.total!==undefined)bad('STAT_SERIES_INVALID');
      if(!Array.isArray(s.relativeFrequencies)||s.relativeFrequencies.length!==n)bad('STAT_FREQUENCY_COUNT_MISMATCH');
      values=s.relativeFrequencies.map(x=>{if(x===null)return null;const v=parseQ(x,'STAT_FREQUENCY_INVALID');if(qcmp(v,ZERO)<0||qcmp(v,ONE)>0)bad('STAT_FREQUENCY_INVALID');return v;});
      const known=values.filter(v=>v!==null),sum=known.reduce(qadd,ZERO);
      if(!known.length)bad('STAT_FREQUENCY_INVALID');
      if(known.length===n){if(qcmp(sum,ONE)!==0)bad('STAT_RELATIVE_SUM_NOT_ONE');}
      else{if(qcmp(sum,ONE)>0)bad('STAT_RELATIVE_SUM_NOT_ONE');hiddenSum=qsub(ONE,sum);} // relative frequencies add up to 1, so what the hidden classes hold is known
    }
    return {name,frequencies:freq,total,values,hasTotal,hiddenSum};
  });
  const classes=[...Array(n).keys()].map(i=>({lo:b[i],hi:b[i+1],mid:qdiv(qadd(b[i],b[i+1]),Q(2n))}));
  const polygon=polygonKind||c.polygon===true;
  if(c.polygon!==undefined&&typeof c.polygon!=='boolean')bad('STAT_CHART_PLAN_INVALID');
  for(const k of ['grid','showValues','showRestoredValues'])if(c[k]!==undefined&&typeof c[k]!=='boolean')bad('STAT_CHART_PLAN_INVALID');
  const toneOf=(v,code)=>{if(v===undefined)return 1;if(v!==1&&v!==2)bad(code);return v;};
  let highlight=[],tone2=[];
  if(c.highlightClasses!==undefined){
    if(!Array.isArray(c.highlightClasses))bad('STAT_HIGHLIGHT_INVALID');
    const seen=new Set(),picked=[];
    for(const e of c.highlightClasses){
      let ks,tone=1;
      if(isPlain(e)){ // {class,tone} or a whole group {classes:[...],tone}: one emphasis colour for the group
        onlyKeys(e,['class','classes','tone'],'STAT_HIGHLIGHT_INVALID');
        if((e.class===undefined)===(e.classes===undefined))bad('STAT_HIGHLIGHT_INVALID');
        ks=e.class!==undefined?[intIn(e.class,0,n-1,'STAT_HIGHLIGHT_INVALID')]:(Array.isArray(e.classes)&&e.classes.length?e.classes.map(k=>intIn(k,0,n-1,'STAT_HIGHLIGHT_INVALID')):bad('STAT_HIGHLIGHT_INVALID'));
        tone=toneOf(e.tone,'STAT_HIGHLIGHT_INVALID');
      }else ks=[intIn(e,0,n-1,'STAT_HIGHLIGHT_INVALID')];
      for(const k of ks){
        if(seen.has(k))bad('STAT_HIGHLIGHT_INVALID');
        seen.add(k);
        if(series.some(s=>s.values[k]===null))bad('STAT_HIGHLIGHT_UNKNOWN_CLASS'); // a hidden class has no bar or point to mark
        picked.push({k,tone});
      }
    }
    picked.sort((x,y)=>x.k-y.k);highlight=picked.map(x=>x.k);tone2=picked.filter(x=>x.tone===2).map(x=>x.k);
  }
  if(c.showValues&&series.length>1)bad('STAT_VALUES_NEED_ONE_SERIES');
  let hidden=[];
  if(c.hideValues!==undefined){ // showValues writes every value; these classes keep theirs unwritten (the value is what the problem asks for)
    if(c.showValues!==true||!Array.isArray(c.hideValues)||!c.hideValues.length||new Set(c.hideValues).size!==c.hideValues.length)bad('STAT_HIDE_VALUES_INVALID');
    hidden=c.hideValues.map(k=>intIn(k,0,n-1,'STAT_HIDE_VALUES_INVALID')).sort((x,y)=>x-y);
  }
  // polygon points that carry a mark: the points of every series at a highlighted class (polygon-only chart) and the single points the plan names
  const marks=[];
  if(polygonKind)for(const k of highlight)for(let s=0;s<series.length;s++)marks.push({series:s,class:k,tone:tone2.includes(k)?2:1,showValue:false});
  if(c.highlightPoints!==undefined){
    if(!polygon||!Array.isArray(c.highlightPoints)||c.highlightPoints.length<1||c.highlightPoints.length>12)bad('STAT_HIGHLIGHT_POINT_INVALID');
    for(const e of c.highlightPoints){
      onlyKeys(e,['series','class','tone','showValue'],'STAT_HIGHLIGHT_POINT_INVALID');
      const s=e.series===undefined?0:intIn(e.series,0,series.length-1,'STAT_HIGHLIGHT_POINT_INVALID'),k=intIn(e.class,0,n-1,'STAT_HIGHLIGHT_POINT_INVALID'),tone=toneOf(e.tone,'STAT_HIGHLIGHT_POINT_INVALID');
      if(e.showValue!==undefined&&typeof e.showValue!=='boolean')bad('STAT_HIGHLIGHT_POINT_INVALID');
      if(series[s].values[k]===null)bad('STAT_HIGHLIGHT_UNKNOWN_CLASS');
      if(marks.some(x=>x.series===s&&x.class===k))bad('STAT_HIGHLIGHT_POINT_INVALID');
      if(e.showValue===true&&c.showValues===true)bad('STAT_HIGHLIGHT_POINT_INVALID'); // showValues already writes every value of the one series
      marks.push({series:s,class:k,tone,showValue:e.showValue===true});
    }
  }
  marks.sort((x,y)=>x.series-y.series||x.class-y.class);
  let restored=[];
  if(c.restoredClasses!==undefined){
    if(c.kind!=='HISTOGRAM'||polygon)bad('STAT_RESTORED_UNSUPPORTED'); // the restored bar is a bar of a histogram without its polygon
    if(!Array.isArray(c.restoredClasses)||!c.restoredClasses.length||new Set(c.restoredClasses).size!==c.restoredClasses.length)bad('STAT_RESTORED_INVALID');
    restored=c.restoredClasses.map(k=>intIn(k,0,n-1,'STAT_RESTORED_INVALID')).sort((x,y)=>x-y);
    if(restored.some(k=>series[0].values[k]===null))bad('STAT_RESTORED_INVALID'); // a restored class has its value (the figure draws it), a hidden one has none
    if(!series[0].hasTotal)bad('STAT_RESTORED_NEEDS_TOTAL'); // what is restored comes from a stated total, which the engine then checks
  }
  // unknownLabels: a class the problem erased (null) of a histogram drawn as a dotted outline with a symbol in it (the value is not drawn: a symbol is not a number)
  const unknown=[];
  if(c.unknownLabels!==undefined){
    if(c.kind!=='HISTOGRAM'||polygon)bad('STAT_UNKNOWN_LABEL_UNSUPPORTED');
    if(!Array.isArray(c.unknownLabels)||c.unknownLabels.length<1||c.unknownLabels.length>n)bad('STAT_UNKNOWN_LABEL_INVALID');
    for(const e of c.unknownLabels){
      onlyKeys(e,['class','label','relHeight'],'STAT_UNKNOWN_LABEL_INVALID');
      const k=intIn(e.class,0,n-1,'STAT_UNKNOWN_LABEL_INVALID');
      if(unknown.some(u=>u.class===k))bad('STAT_UNKNOWN_LABEL_INVALID');
      if(series[0].values[k]!==null)bad('STAT_UNKNOWN_LABEL_CLASS_KNOWN'); // only a class whose bar the problem does not show can carry a symbol
      if(typeof e.label!=='string'||!/^[A-Za-z0-9+\-= ()?]{1,10}$/.test(e.label)||e.label!==e.label.trim())bad('STAT_UNKNOWN_LABEL_INVALID');
      // relHeight (opt-in): the outline's height relative to the other outlines (2x drawn twice as high as x); the highest outline keeps the usual height, the others are scaled down to it
      let rel=null;
      if(e.relHeight!==undefined){rel=parseQ(e.relHeight,'STAT_UNKNOWN_LABEL_INVALID');if(qcmp(rel,Q(1n,20n))<0||qcmp(rel,Q(20n))>0)bad('STAT_UNKNOWN_LABEL_INVALID');}
      unknown.push({class:k,label:e.label,rel});
    }
    unknown.sort((x,y)=>x.class-y.class);
    if(unknown.some(u=>u.rel!==null))for(const u of unknown)u.rel=u.rel??ONE;
  }
  if(c.showEndValues!==undefined&&(typeof c.showEndValues!=='boolean'||(c.showEndValues&&(!polygon||series.length!==1))))bad('STAT_SHOW_END_VALUES_UNSUPPORTED');
  // class sums: the exact sum of the series' values over from..to; a numeric label must equal it (hidden classes count only when one bracket holds all of them and the total says what they add up to)
  const sums=[];
  if(c.classSums!==undefined){
    if(!Array.isArray(c.classSums)||c.classSums.length<1||c.classSums.length>6)bad('STAT_CLASS_SUM_INVALID');
    for(const e of c.classSums){
      onlyKeys(e,['series','from','to','classes','label','unit'],'STAT_CLASS_SUM_INVALID');
      const s=e.series===undefined?0:intIn(e.series,0,series.length-1,'STAT_CLASS_SUM_INVALID');
      // one bracket over classes from..to, or (classes) a group of runs that need not touch: [0,1,2,4,5] or [[0,2],[4,5]] (adjacent runs merge); every run gets its bracket, joined under the axis
      let runs;
      if(e.classes!==undefined){
        if(e.from!==undefined||e.to!==undefined||!Array.isArray(e.classes)||e.classes.length<2||e.classes.length>24)bad('STAT_CLASS_SUM_INVALID');
        const pairs=e.classes.every(x=>Array.isArray(x));
        const raw=pairs?e.classes.map(x=>x.length===2?[intIn(x[0],0,n-1,'STAT_CLASS_SUM_INVALID'),intIn(x[1],0,n-1,'STAT_CLASS_SUM_INVALID')]:bad('STAT_CLASS_SUM_INVALID')):e.classes.map(k=>{const v=intIn(k,0,n-1,'STAT_CLASS_SUM_INVALID');return [v,v];});
        runs=[];
        for(const [a,b] of raw){
          if(b<a||(runs.length&&a<=runs.at(-1)[1]))bad('STAT_CLASS_SUM_INVALID'); // ascending, no class twice
          if(runs.length&&a===runs.at(-1)[1]+1)runs.at(-1)[1]=b;else runs.push([a,b]);
        }
      }else{
        const from=intIn(e.from,0,n-1,'STAT_CLASS_SUM_INVALID'),to=intIn(e.to,0,n-1,'STAT_CLASS_SUM_INVALID');
        if(to<from)bad('STAT_CLASS_SUM_INVALID');
        runs=[[from,to]];
      }
      const from=runs[0][0],to=runs.at(-1)[1],members=runs.flatMap(([a,b])=>[...Array(b-a+1).keys()].map(i=>a+i));
      if(sums.some(x=>x.series===s&&x.members.some(k=>members.includes(k))))bad('STAT_CLASS_SUM_OVERLAP');
      const unit=e.unit===undefined?'':(typeof e.unit==='string'&&/^[가-힣A-Za-z%]{1,3}$/.test(e.unit)?e.unit:bad('STAT_CLASS_SUM_UNIT_INVALID'));
      const label=e.label===undefined||e.label===null?null:typeof e.label==='number'?String(e.label):e.label;
      const sr=series[s],inside=members.map(k=>sr.values[k]),hidden=inside.filter(v=>v===null).length,known=inside.filter(v=>v!==null).reduce(qadd,ZERO);
      let text=null,free=false;
      if(label!==null){
        if(typeof label!=='string')bad('STAT_CLASS_SUM_LABEL_INVALID');
        if(label==='?'){if(!hidden)bad('STAT_CLASS_SUM_LABEL_INVALID');text='?';} // the sum of hidden classes, still to be found
        else{
          // a plain number is the exact sum; any other text (6명, 합계) is a stated fact written as given, checked only where the sum is derivable
          free=!/^\d{1,6}(?:\.\d{1,4})?$/.test(label);
          if(free&&(!/^[0-9A-Za-z가-힣+=.%() -]{1,12}$/.test(label)||label!==label.trim()||e.unit!==undefined))bad('STAT_CLASS_SUM_LABEL_INVALID');
          let want=known,derivable=true;
          if(hidden){
            const allHidden=sr.values.flatMap((v,k)=>v===null?[k]:[]);
            derivable=!(sr.hiddenSum===null||allHidden.some(k=>!members.includes(k)));
            if(derivable)want=qadd(known,sr.hiddenSum);
          }
          if(!free&&!derivable)bad('STAT_CLASS_SUM_UNKNOWN');
          const number=free?/^(\d{1,6}(?:\.\d{1,4})?)(?=\D)/.exec(label)?.[1]??null:label;
          if(number!==null&&derivable&&qcmp(parseQ(number,'STAT_CLASS_SUM_LABEL_INVALID'),want)!==0)bad('STAT_CLASS_SUM_LABEL_MISMATCH');
          text=label; // written as the author gave it (0.30 stays 0.30); a number it starts with equals the exact sum whenever the engine can derive it
        }
      }
      sums.push({series:s,from,to,label:text,unit,...(free?{free:true}:{}),...(runs.length>1?{runs}:{}),members});
    }
    sums.sort((x,y)=>x.series-y.series||x.from-y.from);
    for(const x of sums)delete x.members;
  }
  const maxV=series.flatMap(s=>s.values).filter(v=>v!==null).reduce((x,y)=>qcmp(x,y)>=0?x:y);
  const steps=yKind==='FREQUENCY'?NICE.map(s=>Q(BigInt(s))):[Q(1n,100n),Q(1n,50n),Q(1n,20n),Q(1n,10n),Q(1n,5n),Q(1n,2n),Q(1n)];
  const step=steps.find(s=>qceil(qdiv(maxV,s))<=8n)??bad('STAT_Y_RANGE_TOO_LARGE');
  let top=qmul(step,Q(qceil(qdiv(maxV,step))));
  if(qcmp(top,maxV)===0)top=qadd(top,step);
  const ticks=[];for(let t=step;qcmp(t,top)<=0;t=qadd(t,step))ticks.push(qstr(t));
  return {schemaVersion:MODEL_VERSION,kind:c.kind,yKind,polygon,grid:c.grid===true,showValues:c.showValues===true,highlight,
    ...(tone2.length?{highlightTone2:tone2}:{}),...(marks.length?{marks}:{}),...(restored.length?{restored,showRestoredValues:c.showRestoredValues===true}:{}),...(hidden.length?{hideValues:hidden}:{}),...(sums.length?{classSums:sums}:{}),...(unknown.length?{unknown:unknown.map(u=>({class:u.class,label:u.label,...(u.rel!==null?{relHeight:qstr(u.rel)}:{})}))}:{}),...(c.showEndValues===true?{showEndValues:true}:{}),
    xTitle:axisTitle(c.xTitle,'계급'),yTitle:axisTitle(c.yTitle,yKind==='FREQUENCY'?'도수(명)':'상대도수'),
    boundaries:b.map(qstr),width:qstr(width),classes:classes.map(k=>({lo:qstr(k.lo),hi:qstr(k.hi),mid:qstr(k.mid)})),
    series:series.map(s=>({name:s.name,frequencies:s.frequencies,total:s.total,values:s.values.map(v=>v===null?null:qstr(v)),
      vertices:[[qstr(qsub(classes[0].mid,width)),'0'],...classes.map((k,i)=>s.values[i]===null?null:[qstr(k.mid),qstr(s.values[i])]),[qstr(qadd(classes[n-1].mid,width)),'0']],
      ...(s.hiddenSum!==null?{hiddenSum:qstr(s.hiddenSum)}:{})})),
    y:{step:qstr(step),top:qstr(top),ticks}};
}
// A stem-and-leaf leaf is a whole number 0..999 (stem = tens, leaf = ones) or a letter leaf {symbol:'a',stem:1,order:3}: a value the problem names with a letter
// instead of giving it. The engine never invents the letter's value; the author fixes only its place in the row (order = 1-based position among that stem's leaves
// in ascending order), and the engine refuses a place the row cannot hold. Ranks (marks) count positions in that ascending order, so a letter leaf can be ranked.
// The key text "1 | 4는 14분": the particle after the leaf digit follows how that digit is read. 영 일 삼 육 칠 팔 end in a final consonant (은); 이 사 오 구 do not (는).
const LEAF_PARTICLE=['은','은','는','은','는','는','은','은','은','는'];
const STEM_SYMBOL=/^[a-z]$/,MAX_STEM_MARKS=16; // circled leaves of one plan (a rank entry may list as many)
const stemRow=(g,s)=>{ // the leaves (ones digits, or {symbol}) of stem s in ascending order, the letter leaves put where the author says
  const row=g.numbers.filter(v=>Math.floor(v/10)===s).map(v=>v%10);
  const letters=g.symbols.filter(x=>x.stem===s).sort((x,y)=>x.order-y.order);
  letters.forEach((x,i)=>{if((i&&letters[i-1].order===x.order)||x.order-1>row.length)bad('STAT_STEM_SYMBOL_ORDER_CONFLICT');row.splice(x.order-1,0,{symbol:x.symbol});});
  return row;
};
function solveStem(c){
  onlyKeys(c,['kind','values','groups','unitText','title','key','marks','classGroups','rankLabels'],'STAT_CHART_PLAN_INVALID');
  if((c.values===undefined)===(c.groups===undefined))bad('STAT_STEM_PLAN_INVALID');
  const raw=c.values!==undefined?[{values:c.values}]:c.groups;
  if(!Array.isArray(raw)||raw.length<1||raw.length>2)bad('STAT_STEM_PLAN_INVALID');
  const groups=raw.map(g=>{
    onlyKeys(g,['name','values'],'STAT_STEM_PLAN_INVALID');
    if(!Array.isArray(g.values)||g.values.length<1||g.values.length>60)bad('STAT_STEM_PLAN_INVALID');
    const numbers=[],symbols=[];
    for(const v of g.values){
      if(isPlain(v)){
        onlyKeys(v,['symbol','stem','order'],'STAT_STEM_SYMBOL_INVALID');
        if(typeof v.symbol!=='string'||!STEM_SYMBOL.test(v.symbol))bad('STAT_STEM_SYMBOL_INVALID');
        symbols.push({symbol:v.symbol,stem:intIn(v.stem,0,99,'STAT_STEM_SYMBOL_INVALID'),order:intIn(v.order,1,60,'STAT_STEM_SYMBOL_INVALID')});
      }else numbers.push(intIn(v,0,999,'STAT_STEM_VALUE_INVALID'));
    }
    numbers.sort((x,y)=>x-y);
    return {name:g.name===undefined?null:titleText(g.name,'STAT_STEM_PLAN_INVALID'),numbers,symbols};
  });
  if(raw.length===2&&groups.some(g=>!g.name))bad('STAT_SERIES_NAME_REQUIRED');
  const letters=groups.flatMap(g=>g.symbols.map(x=>x.symbol));
  if(new Set(letters).size!==letters.length)bad('STAT_STEM_SYMBOL_DUPLICATE');
  const all=groups.flatMap(g=>g.numbers),rowStems=[...all.map(v=>Math.floor(v/10)),...groups.flatMap(g=>g.symbols.map(x=>x.stem))],lo=Math.min(...rowStems),hi=Math.max(...rowStems);
  if(hi-lo>11)bad('STAT_STEM_TOO_MANY_STEMS');
  const stems=[];for(let s=lo;s<=hi;s++)stems.push(s);
  const unitText=c.unitText===undefined?'':titleText(c.unitText,'STAT_TITLE_INVALID','');
  const title=c.title===undefined?null:titleText(c.title,'STAT_TITLE_INVALID',null);
  const rows=groups.map(g=>stems.map(s=>({stem:s,leaves:stemRow(g,s)})));
  // every leaf of a group in ascending order (a whole number is its full value; a letter leaf stays {symbol}): rank r is entry r-1
  const ordered=rows.map(rs=>rs.flatMap(r=>r.leaves.map(l=>typeof l==='number'?r.stem*10+l:l)));
  let key=null;
  const first=ordered[0].find(v=>typeof v==='number');
  if(c.key!==undefined){
    onlyKeys(c.key,['stem','leaf'],'STAT_STEM_KEY_INVALID');
    const value=intIn(c.key.stem,0,99,'STAT_STEM_KEY_INVALID')*10+intIn(c.key.leaf,0,9,'STAT_STEM_KEY_INVALID');
    if(!all.includes(value))bad('STAT_STEM_KEY_NOT_IN_DATA');
    key={stem:c.key.stem,leaf:c.key.leaf};
  }else if(first===undefined)bad('STAT_STEM_KEY_INVALID');
  else key={stem:Math.floor(first/10),leaf:first%10};
  key.value=key.stem*10+key.leaf;key.text=`${key.stem} | ${key.leaf}${LEAF_PARTICLE[key.leaf]} ${key.value}${unitText}`;
  const marks=[];
  if(c.marks!==undefined){
    if(!Array.isArray(c.marks)||c.marks.length>MAX_STEM_MARKS)bad('STAT_STEM_MARK_INVALID');
    for(const m of c.marks){
      onlyKeys(m,['group','ranks','median','rank'],'STAT_STEM_MARK_INVALID');
      const gi=m.group===undefined?0:intIn(m.group,0,groups.length-1,'STAT_STEM_MARK_INVALID'),n=ordered[gi].length;
      if(['ranks','median','rank'].filter(k=>m[k]!==undefined).length!==1)bad('STAT_STEM_MARK_INVALID');
      const ranks=m.median===true?(n%2?[(n+1)/2]:[n/2,n/2+1]):m.rank!==undefined?[intIn(m.rank,1,n,'STAT_STEM_MARK_INVALID')]:(Array.isArray(m.ranks)&&m.ranks.length>=1&&m.ranks.length<=MAX_STEM_MARKS?m.ranks.map(r=>intIn(r,1,n,'STAT_STEM_MARK_INVALID')):bad('STAT_STEM_MARK_INVALID'));
      for(const rank of ranks){
        if(marks.some(x=>x.group===gi&&x.rank===rank))bad('STAT_STEM_MARK_INVALID');
        const at=ordered[gi][rank-1];
        marks.push(typeof at==='number'?{group:gi,rank,value:at}:{group:gi,rank,value:null,symbol:at.symbol});
      }
    }
  }
  if(marks.length>MAX_STEM_MARKS)bad('STAT_STEM_MARK_INVALID');
  // rankLabels: the order number of every circled leaf counted from the largest (or smallest) value of its group is written above its circle
  let rankLabels=null;
  if(c.rankLabels!==undefined){
    if(c.rankLabels!=='FROM_LARGEST'&&c.rankLabels!=='FROM_SMALLEST'||!marks.length)bad('STAT_STEM_RANK_LABELS_INVALID');
    rankLabels=c.rankLabels;
  }
  // the median of a group that holds a letter leaf is a number only when the middle leaf (or both middle leaves) are whole numbers
  const medianOf=(g,i)=>{
    if(!g.symbols.length)return qstr(median(g.numbers.map(v=>Q(BigInt(v)))));
    const n=ordered[i].length,mid=(n%2?[(n+1)/2]:[n/2,n/2+1]).map(r=>ordered[i][r-1]);
    return mid.every(v=>typeof v==='number')?qstr(median(mid.map(v=>Q(BigInt(v))))):null;
  };
  // class groups: a value interval [from,to) inside one stem's row is bracketed under its leaves and its frequency written below. The frequency is counted here, never
  // taken from the author: a stated label must equal it. A letter leaf counts only when its place in the row settles it (between its whole-number neighbours).
  const classGroups=[];
  if(c.classGroups!==undefined){
    const wholeNumber=v=>typeof v==='string'&&/^\d{1,3}$/.test(v)?Number(v):v;
    if(!Array.isArray(c.classGroups)||c.classGroups.length<1||c.classGroups.length>8)bad('STAT_STEM_CLASS_INVALID');
    for(const cl of c.classGroups){
      onlyKeys(cl,['group','from','to','label','color'],'STAT_STEM_CLASS_INVALID');
      if(cl.color!==undefined&&!isPaletteName(cl.color))bad('STAT_STEM_CLASS_COLOR_INVALID');   // optional palette colour (BLUE WARM GREEN ROSE VIOLET): the bracket and its count are drawn in it, so a reader can tell which bracket belongs to which class
      const group=cl.group===undefined?0:intIn(cl.group,0,groups.length-1,'STAT_STEM_CLASS_INVALID'),from=intIn(wholeNumber(cl.from),0,999,'STAT_STEM_CLASS_INVALID'),to=intIn(wholeNumber(cl.to),1,1000,'STAT_STEM_CLASS_INVALID');
      const stem=Math.floor(from/10);
      if(to<=from||Math.floor((to-1)/10)!==stem)bad('STAT_STEM_CLASS_UNSUPPORTED');
      const row=stems.includes(stem)?rows[group][stems.indexOf(stem)].leaves:[],clo=from-10*stem,chi=to-10*stem,inside=[];
      row.forEach((leaf,j)=>{
        let isIn;
        if(typeof leaf==='number')isIn=leaf>=clo&&leaf<chi;
        else{ // a letter leaf lies between the whole-number leaves on either side of it
          const left=row.slice(0,j).filter(v=>typeof v==='number').at(-1)??0,right=row.slice(j+1).find(v=>typeof v==='number')??9;
          if(left>=clo&&right<chi)isIn=true;else if(right<clo||left>=chi)isIn=false;else bad('STAT_STEM_CLASS_UNDETERMINED');
        }
        if(isIn)inside.push(j);
      });
      if(!inside.length)bad('STAT_STEM_CLASS_EMPTY');
      if(inside.at(-1)-inside[0]+1!==inside.length)bad('STAT_STEM_CLASS_UNDETERMINED');
      if(classGroups.some(x=>x.group===group&&x.from<to&&from<x.to))bad('STAT_STEM_CLASS_OVERLAP');
      let label=null;
      if(cl.label!==undefined){
        label=typeof cl.label==='number'?String(cl.label):cl.label;
        if(typeof label!=='string'||!/^\d{1,3}$/.test(label)||Number(label)!==inside.length)bad('STAT_STEM_CLASS_COUNT_MISMATCH');
      }
      classGroups.push({group,from,to,stem,first:inside[0],last:inside.at(-1),count:inside.length,label,...(cl.color!==undefined?{color:cl.color}:{})});
    }
    classGroups.sort((x,y)=>x.group-y.group||x.from-y.from);
  }
  return {schemaVersion:MODEL_VERSION,kind:'STEM_LEAF',title,unitText,key,stems,marks,
    groups:groups.map((g,i)=>({name:g.name,n:ordered[i].length,sorted:g.symbols.length?ordered[i]:g.numbers,median:medianOf(g,i),rows:rows[i]})),
    ...(classGroups.length?{classGroups}:{}),...(rankLabels?{rankLabels}:{})};
}
function solveBox(c){
  onlyKeys(c,['kind','series','xTitle','step','showValues'],'STAT_CHART_PLAN_INVALID');
  if(!Array.isArray(c.series)||c.series.length<1||c.series.length>3)bad('STAT_SERIES_INVALID');
  const names=new Set();
  const series=c.series.map(s=>{
    onlyKeys(s,['name','values','summary'],'STAT_SERIES_INVALID');
    if((s.values===undefined)===(s.summary===undefined))bad('STAT_SERIES_INVALID');
    if(c.series.length>1&&!s.name)bad('STAT_SERIES_NAME_REQUIRED');
    const name=s.name===undefined?null:titleText(s.name,'STAT_SERIES_INVALID');
    if(name!==null){if(names.has(name))bad('STAT_SERIES_INVALID');names.add(name);}
    let five,n=null;
    if(s.values!==undefined){
      if(!Array.isArray(s.values)||s.values.length<4||s.values.length>60)bad('STAT_BOX_NEEDS_FOUR_VALUES');
      const sorted=s.values.map(v=>parseQ(v,'STAT_BOX_VALUE_INVALID')).sort(qcmp);n=sorted.length;five=fiveNumbers(sorted);
    }else{
      onlyKeys(s.summary,['min','q1','median','q3','max'],'STAT_BOX_SUMMARY_INVALID');
      five=Object.fromEntries(['min','q1','median','q3','max'].map(k=>[k,parseQ(s.summary[k],'STAT_BOX_SUMMARY_INVALID')]));
      const o=['min','q1','median','q3','max'];
      for(let i=1;i<o.length;i++)if(qcmp(five[o[i]],five[o[i-1]])<0)bad('STAT_BOX_SUMMARY_NOT_ORDERED');
    }
    if(qcmp(five.min,ZERO)<0)bad('STAT_VALUE_NEGATIVE');
    return {name,n,five};
  });
  const lo=series.map(s=>s.five.min).reduce((x,y)=>qcmp(x,y)<=0?x:y),hi=series.map(s=>s.five.max).reduce((x,y)=>qcmp(x,y)>=0?x:y);
  const step=c.step!==undefined?parseQ(c.step,'STAT_STEP_INVALID'):(()=>{const span=qsub(hi,lo);return Q(BigInt(NICE.find(s=>qceil(qdiv(span,Q(BigInt(s))))<=10n)??bad('STAT_RANGE_TOO_LARGE')));})();
  if(qcmp(step,ZERO)<=0)bad('STAT_STEP_INVALID');
  const tickLo=qmul(step,Q(qfloor(qdiv(lo,step)))),tickHi=qmul(step,Q(qceil(qdiv(hi,step))));
  const ticks=[];for(let t=tickLo;qcmp(t,tickHi)<=0;t=qadd(t,step)){ticks.push(qstr(t));if(ticks.length>14)bad('STAT_RANGE_TOO_LARGE');}
  if(c.showValues!==undefined&&typeof c.showValues!=='boolean')bad('STAT_CHART_PLAN_INVALID');
  return {schemaVersion:MODEL_VERSION,kind:'BOX_PLOT',xTitle:titleText(c.xTitle,'STAT_TITLE_INVALID',''),showValues:c.showValues===true,step:qstr(step),ticks,
    series:series.map(s=>({name:s.name,n:s.n,five:Object.fromEntries(Object.entries(s.five).map(([k,v])=>[k,qstr(v)]))}))};
}
// Exact geometry of a scatter plot's straight lines and half planes (G16): the line a x + b y = c cut by the plotted range, a polygon cut by a half plane.
const SCATTER_LINE_LABEL=/^[A-Za-z0-9+\-=.() ]{1,14}$/;
const qzero=a=>a[0]===0n;
function clipLine(a,b,c,xr,yr){ // the two ends of the line inside the rectangle xr x yr, left end first (lower end first when vertical), or null (misses it or only touches a corner)
  const ends=[];
  const add=(x,y)=>{if(qcmp(x,xr[0])>=0&&qcmp(x,xr[1])<=0&&qcmp(y,yr[0])>=0&&qcmp(y,yr[1])<=0&&!ends.some(e=>qcmp(e[0],x)===0&&qcmp(e[1],y)===0))ends.push([x,y]);};
  if(!qzero(b))for(const x of xr)add(x,qdiv(qsub(c,qmul(a,x)),b));
  if(!qzero(a))for(const y of yr)add(qdiv(qsub(c,qmul(b,y)),a),y);
  if(ends.length!==2)return null;
  return ends.sort((u,v)=>qcmp(u[0],v[0])||qcmp(u[1],v[1]));
}
function parseLine(g,xr,yr){
  const a=parseQ(g.a,'STAT_SCATTER_LINE_INVALID'),b=parseQ(g.b,'STAT_SCATTER_LINE_INVALID'),c=parseQ(g.c,'STAT_SCATTER_LINE_INVALID');
  if(qzero(a)&&qzero(b))bad('STAT_SCATTER_LINE_INVALID');
  const ends=clipLine(a,b,c,xr,yr);
  if(!ends)bad('STAT_SCATTER_LINE_INVALID');
  const k=qzero(a)?b:a,key=[a,b,c].map(v=>qstr(qdiv(v,k))).join(',');   // the same line written with other multiples has the same key
  return {a,b,c,ends,key};
}
const shoelace=poly=>poly.reduce((t,p,i)=>{const q=poly[(i+1)%poly.length];return qadd(t,qsub(qmul(p[0],q[1]),qmul(q[0],p[1])));},ZERO);
function clipHalfPlane(poly,val){ // Sutherland-Hodgman against the closed half plane val(p) >= 0 (val: exact signed value)
  const out=[];
  poly.forEach((p,i)=>{
    const q=poly[(i+1)%poly.length],vp=val(p),vq=val(q),sp=qcmp(vp,ZERO),sq=qcmp(vq,ZERO);
    if(sp>=0)out.push(p);
    if((sp>0&&sq<0)||(sp<0&&sq>0)){const t=qdiv(vp,qsub(vp,vq));out.push([qadd(p[0],qmul(t,qsub(q[0],p[0]))),qadd(p[1],qmul(t,qsub(q[1],p[1])))]);}
  });
  return out.filter((p,i)=>!out.slice(0,i).some(o=>qcmp(o[0],p[0])===0&&qcmp(o[1],p[1])===0));
}
function solveScatter(c,opts={}){
  onlyKeys(c,['kind','points','xRange','yRange','xStep','yStep','labelEvery','xTitle','yTitle','grid','diagonal','equalUnits','refLines','regions','pointGroups','trendArrow'],'STAT_CHART_PLAN_INVALID');
  if(!Array.isArray(c.points)||c.points.length<1||c.points.length>40)bad('STAT_SCATTER_POINTS_INVALID');
  const range=(r,code)=>{if(!Array.isArray(r)||r.length!==2)bad(code);const x=r.map(v=>parseQ(v,code));if(qcmp(x[0],ZERO)<0||qcmp(x[0],x[1])>=0)bad(code);return x;};
  const xr=range(c.xRange,'STAT_RANGE_INVALID'),yr=range(c.yRange,'STAT_RANGE_INVALID');
  const stepOf=(raw,r)=>{
    const s=raw!==undefined?parseQ(raw,'STAT_STEP_INVALID'):Q(BigInt(NICE.find(k=>qceil(qdiv(qsub(r[1],r[0]),Q(BigInt(k))))<=10n)??bad('STAT_RANGE_TOO_LARGE')));
    if(qcmp(s,ZERO)<=0)bad('STAT_STEP_INVALID');
    if(qcmp(qmul(Q(qfloor(qdiv(r[0],s))),s),r[0])!==0||qcmp(qmul(Q(qfloor(qdiv(r[1],s))),s),r[1])!==0)bad('STAT_RANGE_NOT_ON_STEP');
    if(qceil(qdiv(qsub(r[1],r[0]),s))>20n)bad('STAT_RANGE_TOO_LARGE');
    return s;
  };
  const xs=stepOf(c.xStep,xr),ys=stepOf(c.yStep,yr);
  const names=new Set();
  const points=c.points.map(p=>{
    onlyKeys(p,['x','y','name'],'STAT_SCATTER_POINTS_INVALID');
    const x=parseQ(p.x,'STAT_SCATTER_POINTS_INVALID'),y=parseQ(p.y,'STAT_SCATTER_POINTS_INVALID');
    if(qcmp(x,xr[0])<0||qcmp(x,xr[1])>0||qcmp(y,yr[0])<0||qcmp(y,yr[1])>0)bad('STAT_POINT_OUTSIDE_RANGE');
    if(p.name!==undefined){if(typeof p.name!=='string'||!/^[A-Z][0-9']?$/.test(p.name)||names.has(p.name))bad('STAT_SCATTER_POINTS_INVALID');names.add(p.name);}
    return {x,y,name:p.name??null};
  });
  const every=c.labelEvery===undefined?1:intIn(c.labelEvery,1,10,'STAT_LABEL_EVERY_INVALID');
  for(const k of ['grid','diagonal','equalUnits'])if(c[k]!==undefined&&typeof c[k]!=='boolean')bad('STAT_CHART_PLAN_INVALID');
  // reference lines and highlighted rectangles (E36); a plan without them is exactly the plan it always was
  const extra=c.equalUnits===true?{equalUnits:true}:{};
  if(c.refLines!==undefined){
    if(!Array.isArray(c.refLines)||c.refLines.length<1||c.refLines.length>4)bad('STAT_SCATTER_GUIDE_INVALID');
    const seen=new Set();
    extra.refLines=c.refLines.map(g=>{
      if(isPlain(g)&&g.kind!==undefined){ // a general straight line ax+by=c (G16), clipped to the plotted range
        onlyKeys(g,['kind','a','b','c','label','style'],'STAT_SCATTER_LINE_INVALID');
        if(g.kind!=='LINE')bad('STAT_SCATTER_LINE_INVALID');
        const line=parseLine(g,xr,yr);
        if(g.label!==undefined&&(typeof g.label!=='string'||!SCATTER_LINE_LABEL.test(g.label)))bad('STAT_SCATTER_LINE_INVALID');
        if(g.style!==undefined&&g.style!=='SOLID'&&g.style!=='DASHED')bad('STAT_SCATTER_LINE_INVALID');
        const key='LINE'+line.key;
        if(seen.has(key))bad('STAT_SCATTER_GUIDE_INVALID');seen.add(key);
        return {type:'LINE',a:qstr(line.a),b:qstr(line.b),c:qstr(line.c),label:g.label??null,style:g.style??'SOLID',from:line.ends[0].map(qstr),to:line.ends[1].map(qstr)};
      }
      onlyKeys(g,['type','value'],'STAT_SCATTER_GUIDE_INVALID');
      if(!['x=k','y=k','y=x'].includes(g.type))bad('STAT_SCATTER_GUIDE_INVALID');
      if(g.type==='y=x'){if(g.value!==undefined||c.diagonal===true)bad('STAT_SCATTER_GUIDE_INVALID');}
      else if(g.value===undefined)bad('STAT_SCATTER_GUIDE_INVALID');
      let value=null;
      if(g.type!=='y=x'){
        const r=g.type==='x=k'?xr:yr,st=g.type==='x=k'?xs:ys;
        value=parseQ(g.value,'STAT_SCATTER_GUIDE_INVALID');
        if(qcmp(value,r[0])<0||qcmp(value,r[1])>0)bad('STAT_SCATTER_GUIDE_OUT_OF_RANGE');
        if(qcmp(qmul(Q(qfloor(qdiv(value,st))),st),value)!==0)bad('STAT_SCATTER_GUIDE_NOT_ON_STEP');
      }
      const key=g.type+(value===null?'':qstr(value));
      if(seen.has(key))bad('STAT_SCATTER_GUIDE_INVALID');seen.add(key);
      return {type:g.type,value:value===null?null:qstr(value)};
    });
  }
  if(c.regions!==undefined){
    if(!Array.isArray(c.regions)||c.regions.length<1||c.regions.length>3)bad('STAT_SCATTER_REGION_INVALID');
    extra.regions=c.regions.map(g=>{
      if(isPlain(g)&&g.kind!==undefined){ // a half plane ax+by>=c (G16): the part of the plotted range on that side of the line
        onlyKeys(g,['kind','a','b','c','side','countLabel','countUnit','markPoints','tone'],'STAT_SCATTER_REGION_INVALID');
        if(g.kind!=='HALF_PLANE'||!['GE','LE','GT','LT'].includes(g.side))bad('STAT_SCATTER_REGION_INVALID');
        for(const k of ['countLabel','markPoints'])if(g[k]!==undefined&&typeof g[k]!=='boolean')bad('STAT_SCATTER_REGION_INVALID');
        if(g.tone!==undefined&&g.tone!==1&&g.tone!==2)bad('STAT_SCATTER_REGION_INVALID');
        if(g.countUnit!==undefined&&(g.countLabel!==true||typeof g.countUnit!=='string'||!/^[가-힣]{1,3}$/.test(g.countUnit)))bad('STAT_SCATTER_REGION_INVALID');
        const line=parseLine(g,xr,yr,true),greater=g.side==='GE'||g.side==='GT',strict=g.side==='GT'||g.side==='LT';
        const val=p=>{const v=qsub(qadd(qmul(line.a,p[0]),qmul(line.b,p[1])),line.c);return greater?v:qsub(ZERO,v);};   // > 0 inside the half plane, 0 on the line
        const polygon=clipHalfPlane([[xr[0],yr[0]],[xr[1],yr[0]],[xr[1],yr[1]],[xr[0],yr[1]]],val);
        if(polygon.length<3||qcmp(shoelace(polygon),ZERO)===0)bad('STAT_SCATTER_REGION_EMPTY');
        const inside=points.map((p,i)=>{const v=qcmp(val([p.x,p.y]),ZERO);return v>0||(!strict&&v===0)?i:-1;}).filter(i=>i>=0);
        if(!inside.length)bad('STAT_SCATTER_REGION_EMPTY');
        return {kind:'HALF_PLANE',a:qstr(line.a),b:qstr(line.b),c:qstr(line.c),side:g.side,polygon:polygon.map(q=>q.map(qstr)),edge:strict?[line.ends[0].map(qstr),line.ends[1].map(qstr)]:null,countLabel:g.countLabel===true,countUnit:g.countUnit??null,markPoints:g.markPoints===true,tone:g.tone??1,inside,count:inside.length};
      }
      onlyKeys(g,['xMin','xMax','yMin','yMax','countLabel','countUnit','markPoints','tone'],'STAT_SCATTER_REGION_INVALID');
      if(['xMin','xMax','yMin','yMax'].every(k=>g[k]===undefined))bad('STAT_SCATTER_REGION_INVALID');
      for(const k of ['countLabel','markPoints'])if(g[k]!==undefined&&typeof g[k]!=='boolean')bad('STAT_SCATTER_REGION_INVALID');
      if(g.tone!==undefined&&g.tone!==1&&g.tone!==2)bad('STAT_SCATTER_REGION_INVALID');
      if(g.countUnit!==undefined&&(g.countLabel!==true||typeof g.countUnit!=='string'||!/^[가-힣]{1,3}$/.test(g.countUnit)))bad('STAT_SCATTER_REGION_INVALID');
      const bound=(k,r,st,dflt)=>{
        if(g[k]===undefined)return dflt;
        const v=parseQ(g[k],'STAT_SCATTER_REGION_INVALID');
        if(qcmp(v,r[0])<0||qcmp(v,r[1])>0)bad('STAT_SCATTER_GUIDE_OUT_OF_RANGE');
        if(qcmp(qmul(Q(qfloor(qdiv(v,st))),st),v)!==0)bad('STAT_SCATTER_REGION_NOT_ON_STEP');
        return v;
      };
      const x0=bound('xMin',xr,xs,xr[0]),x1=bound('xMax',xr,xs,xr[1]),y0=bound('yMin',yr,ys,yr[0]),y1=bound('yMax',yr,ys,yr[1]);
      if(qcmp(x0,x1)>=0||qcmp(y0,y1)>=0)bad('STAT_SCATTER_REGION_INVALID');
      const inside=points.map((p,i)=>qcmp(p.x,x0)>=0&&qcmp(p.x,x1)<=0&&qcmp(p.y,y0)>=0&&qcmp(p.y,y1)<=0?i:-1).filter(i=>i>=0);
      if(!inside.length)bad('STAT_SCATTER_REGION_EMPTY');
      return {xMin:qstr(x0),xMax:qstr(x1),yMin:qstr(y0),yMax:qstr(y1),countLabel:g.countLabel===true,countUnit:g.countUnit??null,markPoints:g.markPoints===true,tone:g.tone??1,inside,count:inside.length};
    });
  }
  if(c.pointGroups!==undefined){ // points recoloured in a palette colour (G16): the coordinates must be points of the data
    if(!Array.isArray(c.pointGroups)||c.pointGroups.length<1||c.pointGroups.length>4)bad('STAT_SCATTER_GROUP_INVALID');
    const taken=new Set();
    extra.pointGroups=c.pointGroups.map(g=>{
      onlyKeys(g,['points','color','label'],'STAT_SCATTER_GROUP_INVALID');
      if(!isPaletteName(g.color)||!Array.isArray(g.points)||g.points.length<1||g.points.length>40)bad('STAT_SCATTER_GROUP_INVALID');
      if(g.label!==undefined&&(opts.compact===true||typeof g.label!=='string'||!/^[가-힣A-Za-z0-9 ()=<>+-]{1,8}$/.test(g.label)))bad('STAT_SCATTER_GROUP_INVALID');   // a panel has no room for a legend
      const idx=new Set();
      for(const e of g.points){
        if(!Array.isArray(e)||e.length!==2)bad('STAT_SCATTER_GROUP_INVALID');
        const x=parseQ(e[0],'STAT_SCATTER_GROUP_INVALID'),y=parseQ(e[1],'STAT_SCATTER_GROUP_INVALID');
        const hit=points.map((p,i)=>qcmp(p.x,x)===0&&qcmp(p.y,y)===0?i:-1).filter(i=>i>=0);
        if(!hit.length)bad('STAT_SCATTER_GROUP_POINT_UNKNOWN');
        for(const i of hit){if(taken.has(i)&&!idx.has(i))bad('STAT_SCATTER_GROUP_INVALID');idx.add(i);taken.add(i);}
      }
      return {color:g.color,label:g.label??null,points:[...idx].sort((u,v)=>u-v)};
    });
  }
  if(c.trendArrow!==undefined){ // an arrow along the least-squares line of the points: up for a positive correlation, down for a negative one (G16)
    onlyKeys(c.trendArrow,['direction'],'STAT_SCATTER_TREND_INVALID');
    if(c.trendArrow.direction!=='UP'&&c.trendArrow.direction!=='DOWN')bad('STAT_SCATTER_TREND_INVALID');
    if(points.length<3)bad('STAT_SCATTER_TREND_INVALID');
    const n=Q(BigInt(points.length)),mx=qdiv(points.reduce((t,p)=>qadd(t,p.x),ZERO),n),my=qdiv(points.reduce((t,p)=>qadd(t,p.y),ZERO),n);
    const sxx=points.reduce((t,p)=>qadd(t,qmul(qsub(p.x,mx),qsub(p.x,mx))),ZERO),sxy=points.reduce((t,p)=>qadd(t,qmul(qsub(p.x,mx),qsub(p.y,my))),ZERO);
    if(qcmp(sxx,ZERO)===0||qcmp(sxy,ZERO)===0)bad('STAT_SCATTER_TREND_INVALID');
    if((qcmp(sxy,ZERO)>0)!==(c.trendArrow.direction==='UP'))bad('STAT_SCATTER_TREND_MISMATCH');
    const slope=qdiv(sxy,sxx);
    const xs0=points.map(p=>p.x).reduce((u,v)=>qcmp(u,v)<=0?u:v),xs1=points.map(p=>p.x).reduce((u,v)=>qcmp(u,v)>=0?u:v);
    const line=clipLine(slope,Q(-1n),qsub(qmul(slope,mx),my),[xs0,xs1],yr);   // y = at(x): slope*x - y = slope*mx - my, kept inside the data's x extent and the y range
    if(!line)bad('STAT_SCATTER_TREND_INVALID');
    extra.trendArrow={direction:c.trendArrow.direction,from:line[0].map(qstr),to:line[1].map(qstr)};
  }
  return {schemaVersion:MODEL_VERSION,kind:'SCATTER',...(opts.compact===true?{compact:true}:{}),...extra,xRange:xr.map(qstr),yRange:yr.map(qstr),xStep:qstr(xs),yStep:qstr(ys),labelEvery:every,grid:c.grid!==false,diagonal:c.diagonal===true,
    xTitle:titleText(c.xTitle,'STAT_TITLE_INVALID',''),yTitle:titleText(c.yTitle,'STAT_TITLE_INVALID',''),
    points:points.map(p=>({x:qstr(p.x),y:qstr(p.y),name:p.name,onDiagonal:qcmp(p.x,p.y)===0})),onDiagonal:points.filter(p=>qcmp(p.x,p.y)===0).length};
}
// Dot plot (E34): the data as stacks of dots over a number line, one dot per datum. values [whole numbers] (or counts [{value,count}]); the engine tallies them, picks the label step
// (every integer between the labelled ticks gets a short tick) and gives the line a segment that runs a unit beyond the data on each side. axisBreak {from,to}: the data have a
// gap (an outlier far from the rest): values are all <= from or >= to, and the line is cut there by a break mark so that both parts keep one unit length.
const DOT_MAX_POINTS=60,DOT_MAX_STACK=12,DOT_MIN_UNIT_PX=6.2,DOT_STEPS=[1,2,5,10,20,50,100],DOT_MAPL=40,DOT_MAPR=422,DOT_MAX_TICKS=14;
const dotSegments=(points,br,step)=>{
  const groups=br?[points.filter(p=>p.v<=br.from),points.filter(p=>p.v>=br.to)]:[points];
  return groups.map(g=>{const lo=Math.max(0,Math.floor((g[0].v-1)/step)*step),hi=Math.ceil((g.at(-1).v+1)/step)*step;return {lo,hi};});
};
// where the line is cut the two end numbers next to the break need room: the gap is half the width of each (14.5 px a digit) and 8 px
// A panel of a composite (G16) is narrower (420 units: two of them and the gap stay inside the 848 units the solution column allows) and is laid out for the largest font the Archive policy
// gives a composite (32 units, so a number is 23.2 units a digit): a fixed assumption, so that the panel's size and step never depend on the measured font.
const PANEL_FONT_PX=32,PANEL_W=420;   // (the geometry objects DOT_GEO and DOT_GEO_PANEL follow the shared chart geometry below)
const dotGapPx=(segments,geo=DOT_GEO)=>segments.length>1?geo.digit*(String(segments[0].hi).length+String(segments[1].lo).length)/2+8:0;
const dotUnitPx=(segments,geo=DOT_GEO)=>(geo.mapr-geo.mapl-dotGapPx(segments,geo))/segments.reduce((t,g)=>t+g.hi-g.lo,0);
function solveDot(c,opts={}){
  const geo=opts.compact===true?DOT_GEO_PANEL:DOT_GEO;
  onlyKeys(c,['kind','values','counts','step','xTitle','axisBreak','marks'],'STAT_CHART_PLAN_INVALID');
  if((c.values===undefined)===(c.counts===undefined))bad('STAT_DOT_PLOT_INVALID');
  const whole=v=>{const n=typeof v==='string'&&/^\d{1,4}$/.test(v)?Number(v):v;return intIn(n,0,9999,'STAT_DOT_VALUE_INVALID');};
  const tally=new Map();
  if(c.values!==undefined){
    if(!Array.isArray(c.values)||c.values.length<1||c.values.length>DOT_MAX_POINTS)bad('STAT_DOT_PLOT_INVALID');
    for(const raw of c.values){const v=whole(raw);tally.set(v,(tally.get(v)??0)+1);}
  }else{
    if(!Array.isArray(c.counts)||c.counts.length<1||c.counts.length>DOT_MAX_POINTS)bad('STAT_DOT_PLOT_INVALID');
    for(const e of c.counts){
      onlyKeys(e,['value','count'],'STAT_DOT_PLOT_INVALID');
      if(e.value===undefined||e.count===undefined)bad('STAT_DOT_PLOT_INVALID');
      const v=whole(e.value),k=intIn(e.count,1,DOT_MAX_STACK,'STAT_DOT_STACK_TOO_TALL');
      if(tally.has(v))bad('STAT_DOT_PLOT_INVALID');
      tally.set(v,k);
    }
  }
  const points=[...tally.entries()].map(([v,count])=>({v,count})).sort((a,b)=>a.v-b.v);
  if(points.some(p=>p.count>DOT_MAX_STACK))bad('STAT_DOT_STACK_TOO_TALL');
  const total=points.reduce((t,p)=>t+p.count,0);
  if(total>DOT_MAX_POINTS)bad('STAT_DOT_PLOT_INVALID');
  let br=null;
  if(c.axisBreak!==undefined){
    onlyKeys(c.axisBreak,['from','to'],'STAT_DOT_BREAK_INVALID');
    const from=intIn(c.axisBreak.from,0,9999,'STAT_DOT_BREAK_INVALID'),to=intIn(c.axisBreak.to,0,9999,'STAT_DOT_BREAK_INVALID');
    if(to-from<2||points.some(p=>p.v>from&&p.v<to)||!points.some(p=>p.v<=from)||!points.some(p=>p.v>=to))bad('STAT_DOT_BREAK_INVALID');
    br={from,to};
  }
  // the labelled ticks must leave room for their numbers: a step is wide enough when it is more than the longest number of the line (14.5 px a digit and 6 px between) apart
  const fits=step=>{
    const seg=dotSegments(points,br,step),unit=dotUnitPx(seg,geo);
    return (seg.length<2||seg[0].hi<seg[1].lo)&&seg.every(g=>g.hi-g.lo>=step&&(g.hi-g.lo)/step+1<=DOT_MAX_TICKS&&(step*unit>=geo.digit*String(g.hi).length+6||(g.hi-g.lo)/step<1))&&unit>=DOT_MIN_UNIT_PX;
  };
  let step;
  if(c.step!==undefined){step=intIn(c.step,1,500,'STAT_DOT_STEP_INVALID');if(!fits(step))bad('STAT_DOT_PLOT_TOO_DENSE');}
  else{step=DOT_STEPS.find(fits)??bad('STAT_DOT_PLOT_TOO_DENSE');}
  const segments=dotSegments(points,br,step);
  const marks=c.marks===undefined?null:solveDotMarks(c.marks,points,total,segments);
  return {schemaVersion:MODEL_VERSION,kind:'DOT_PLOT',step,xTitle:titleText(c.xTitle,'STAT_TITLE_INVALID',''),total,maxStack:Math.max(...points.map(p=>p.count)),
    points:points.map(p=>({value:String(p.v),count:p.count})),segments,...(br?{axisBreak:br}:{}),...(marks?{marks}:{}),...(opts.compact===true?{compact:true}:{})};
}
// Marks on a dot plot (G16, opt-in; a plan without marks is exactly the plan it always was): a dashed vertical line at the mean and/or the median (the value is checked against the data,
// so a figure cannot show a mean the data do not have), single columns recoloured in a C1 palette colour (the lowest `count` dots of a value, default all of them) and the deviation (value - mean)
// written over every column. A line must fall on the drawn part of the number line (not in a break).
const DOT_MARK_LABEL=/^[0-9A-Za-z가-힣+=.()\/ -]{1,14}$/;
function solveDotMarks(raw,points,total,segments){
  onlyKeys(raw,['meanLine','medianLine','highlight','deviations'],'STAT_DOT_MARKS_INVALID');
  if(Object.keys(raw).length<1)bad('STAT_DOT_MARKS_INVALID');
  const sum=points.reduce((t,p)=>qadd(t,Q(BigInt(p.v*p.count))),ZERO),mean=qdiv(sum,Q(BigInt(total)));
  const expanded=points.flatMap(p=>Array(p.count).fill(Q(BigInt(p.v)))),med=median(expanded);
  const onAxis=v=>segments.some(g=>qcmp(v,Q(BigInt(g.lo)))>=0&&qcmp(v,Q(BigInt(g.hi)))<=0);
  const line=(key,truth,mismatch,word)=>{
    const e=raw[key];
    if(e===undefined)return undefined;
    onlyKeys(e,['value','label'],'STAT_DOT_MARKS_INVALID');
    if(e.value===undefined)bad('STAT_DOT_MARKS_INVALID');
    const value=parseQ(e.value,'STAT_DOT_MARKS_INVALID');
    if(qcmp(value,truth)!==0)bad(mismatch);
    if(!onAxis(value))bad('STAT_DOT_MARK_OFF_AXIS');
    if(e.label!==undefined&&(typeof e.label!=='string'||!DOT_MARK_LABEL.test(e.label)||e.label.trim()!==e.label))bad('STAT_DOT_MARKS_INVALID');
    return {value:qstr(value),label:e.label??`${word} ${qstr(value)}`};
  };
  const out={};
  const meanLine=line('meanLine',mean,'STAT_DOT_MEAN_MISMATCH','평균'),medianLine=line('medianLine',med,'STAT_DOT_MEDIAN_MISMATCH','중앙값');
  if(meanLine)out.meanLine=meanLine;
  if(medianLine)out.medianLine=medianLine;
  if(raw.highlight!==undefined){
    if(!Array.isArray(raw.highlight)||raw.highlight.length<1||raw.highlight.length>6)bad('STAT_DOT_HIGHLIGHT_INVALID');
    const seen=new Set();
    out.highlight=raw.highlight.map(h=>{
      onlyKeys(h,['value','count','color'],'STAT_DOT_HIGHLIGHT_INVALID');
      if(!isPaletteName(h.color))bad('STAT_DOT_HIGHLIGHT_INVALID');
      const v=Number.isInteger(h.value)?h.value:bad('STAT_DOT_HIGHLIGHT_INVALID'),point=points.find(p=>p.v===v);
      if(!point)bad('STAT_DOT_HIGHLIGHT_UNKNOWN_VALUE');
      if(seen.has(v))bad('STAT_DOT_HIGHLIGHT_INVALID');seen.add(v);
      const count=h.count===undefined?point.count:intIn(h.count,1,point.count,'STAT_DOT_HIGHLIGHT_INVALID');
      return {value:String(v),count,color:h.color};
    }).sort((a,b)=>Number(a.value)-Number(b.value));
  }
  if(raw.deviations!==undefined){
    if(raw.deviations!==true)bad('STAT_DOT_MARKS_INVALID');
    out.deviations=points.map(p=>{const d=qsub(Q(BigInt(p.v)),mean);return {value:String(p.v),deviation:qstr(d),tex:(qcmp(d,ZERO)>0?'+':'')+qtex(d)};});
  }
  return out;
}
// Normal curves (E36): the bell curve of N(mean, sd^2) drawn from the exact density, 1 to 3 curves on one x axis, with marked positions (ticks), shaded areas under a curve between two
// of them (a tail when one end is null), the area labels the problem gives (a table value, a sum of table values, or a letter for equal areas) and pairs of positions that sit
// symmetrically about a mean. mean and sd are exact numbers; one curve may instead be "framed" (a letter for mean and/or sd: m, σ): it is then drawn in units of σ and every position
// is a z value (the figure shows the problem's own letters, never a number the problem does not give). A label that is a number is checked against the area the engine integrates.
const NORM_MAX_CURVES=3,NORM_MAX_TICKS=10,NORM_MAX_SHADES=6,NORM_SD_RATIO=10,NORM_AREA_TOL=2e-4;
const NORM_SYMBOL=/^[A-Za-zμσ]$/,NORM_TEXT=/^[A-Za-z0-9μσ+\-=.()^]{1,10}$/,NORM_NAME=/^(?:[A-Za-z0-9μσ+\-=.()^, ]{1,14}|[가-힣][가-힣A-Za-z0-9 ()]{0,9})$/,NORM_PLAIN=/^-?\d{1,6}(?:\.\d{1,4})?$/;
const NORM_AREA_SUM=/^\d(?:\.\d{1,4})?(?:[+-]\d(?:\.\d{1,4})?){0,2}$/,NORM_AREA_SYMBOL=/^[A-Za-z?]$/;
// A table value the problem gives is rounded (0.34 for 0.3413, 0.477 for 0.4772): it may differ from the integral by 0.01 (2 decimals), 0.001 (3) or 0.0005 (4), by the most decimals one of its terms writes.
const tableAreaTol=text=>{const d=Math.max(...[...text.matchAll(/\d\.(\d+)/g)].map(m=>m[1].length),0);return d<=2?0.01:d===3?0.001:0.0005;};
const normalTeX=text=>text.replaceAll('σ','\\sigma ').replaceAll('μ','\\mu ').trim();
const tryQ=v=>{try{return parseQ(v,'STAT_NORMAL_NUMBER_INVALID');}catch(error){return null;}};
const normalPdf=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
function normalArea(za,zb){ // the area under the standard normal density between z values (null: no limit), by Simpson's rule
  const lo=za===null?-9:Math.max(za,-9),hi=zb===null?9:Math.min(zb,9),n=2000,h=(hi-lo)/n;
  let s=normalPdf(lo)+normalPdf(hi);for(let i=1;i<n;i++)s+=normalPdf(lo+i*h)*(i%2?4:2);
  return s*h/3;
}
const normalSymText=(c,z)=>{ // the text of a position at z standard deviations from the mean of a framed curve: m, m+3σ, 20-1.5σ
  if(z[0]===0n)return c.meanText;
  const abs=z[0]<0n?Q(-z[0],z[1]):z,sign=z[0]<0n?'-':'+';
  if(c.sdQ!==null){const off=decimalOf(qmul(abs,c.sdQ));if(off===null)bad('STAT_NORMAL_TICK_TEXT_UNREPRESENTABLE');return c.meanText+sign+off;}
  const coef=qcmp(abs,ONE)===0?'':decimalOf(abs);
  if(coef===null)bad('STAT_NORMAL_TICK_TEXT_UNREPRESENTABLE');
  return c.meanText+sign+coef+c.sdText;
};
function solveNormal(c){
  onlyKeys(c,['kind','curves','ticks','zAxis','shades','areaLabels','symmetry','xLabel','span'],'STAT_CHART_PLAN_INVALID');
  if(!Array.isArray(c.curves)||c.curves.length<1||c.curves.length>NORM_MAX_CURVES)bad('STAT_NORMAL_CURVE_INVALID');
  const ids=new Set();
  const curves=c.curves.map(raw=>{
    onlyKeys(raw,['id','mean','sd','label','meanLine','sdScale'],'STAT_NORMAL_CURVE_INVALID');
    if(typeof raw.id!=='string'||!/^[A-Za-z][A-Za-z0-9]{0,3}$/.test(raw.id)||ids.has(raw.id))bad('STAT_NORMAL_CURVE_INVALID');
    ids.add(raw.id);
    if(typeof raw.mean!=='string'&&typeof raw.mean!=='number'||typeof raw.sd!=='string'&&typeof raw.sd!=='number')bad('STAT_NORMAL_PARAM_INVALID');
    const meanQ=tryQ(raw.mean),sdQ=tryQ(raw.sd);
    if(meanQ===null&&!NORM_SYMBOL.test(raw.mean)||sdQ===null&&!NORM_SYMBOL.test(raw.sd))bad('STAT_NORMAL_PARAM_INVALID');
    if(sdQ!==null&&qcmp(sdQ,ZERO)<=0)bad('STAT_NORMAL_SD_INVALID');
    if(raw.label!==undefined&&(typeof raw.label!=='string'||!NORM_NAME.test(raw.label)))bad('STAT_NORMAL_LABEL_INVALID');
    if(raw.meanLine!==undefined&&typeof raw.meanLine!=='boolean')bad('STAT_NORMAL_CURVE_INVALID');
    const meanText=meanQ===null?raw.mean:decimalOf(meanQ);
    if(meanText===null)bad('STAT_NORMAL_PARAM_INVALID');
    // sdScale (G19): the sd of a letter-sd curve as a multiple of the first curve's letter sd (σ/√n with n=64 is "1/8"): the second curve of the sample mean under the same letter σ
    let scaleQ=ONE;
    if(raw.sdScale!==undefined){scaleQ=tryQ(raw.sdScale);if(scaleQ===null||qcmp(scaleQ,ZERO)<=0)bad('STAT_NORMAL_CURVE_INVALID');}
    return {id:raw.id,meanQ,sdQ,meanText,sdText:sdQ===null?raw.sd:decimalOf(sdQ)??qstr(sdQ),label:raw.label??null,meanLine:raw.meanLine??c.curves.length===1,scaleQ,scaled:raw.sdScale!==undefined};
  });
  // The name Z is the standard normal variable: a curve called Z with another mean or sd (a letter one included) makes the student read the figure as N(0,1) while its axis shows the real numbers.
  const isStandard=k=>k.meanQ!==null&&k.sdQ!==null&&qcmp(k.meanQ,ZERO)===0&&qcmp(k.sdQ,ONE)===0;
  if(curves.some(k=>k.label!==null&&STD_NORMAL_NAME.test(k.label.replace(/\s+/g,''))&&!isStandard(k)))bad('STAT_NORMAL_CURVE_NAME_Z_NOT_STANDARD');
  const framed=curves.some(k=>k.meanQ===null||k.sdQ===null),byId=new Map(curves.map(k=>[k.id,k]));
  // several letter curves are only the sample-mean picture: one mean text, one letter sd, every curve after the first scaled (sdScale) relative to the first
  if(framed&&curves.length>1&&!curves.every((k,i)=>k.sdQ===null&&k.meanText===curves[0].meanText&&k.sdText===curves[0].sdText&&k.scaled===(i>0)))bad('STAT_NORMAL_SYMBOLIC_MULTI');
  if(curves.some(k=>k.scaled)&&!framed)bad('STAT_NORMAL_CURVE_INVALID');
  if(framed){const sc=curves.map(k=>k.scaleQ);if(qcmp(sc.reduce((a,b)=>qcmp(a,b)>=0?a:b),qmul(sc.reduce((a,b)=>qcmp(a,b)<=0?a:b),Q(BigInt(NORM_SD_RATIO))))>0)bad('STAT_NORMAL_SD_RATIO');}
  let span=Q(4n);
  if(c.span!==undefined){span=tryQ(c.span);if(span===null||qcmp(span,Q(5n,2n))<0||qcmp(span,Q(5n))>0)bad('STAT_NORMAL_SPAN_INVALID');}
  let lo,hi;
  if(framed){lo=qmul(span,Q(-1n));hi=span;}
  else{
    const sds=curves.map(k=>k.sdQ),sdMin=sds.reduce((a,b)=>qcmp(a,b)<=0?a:b),sdMax=sds.reduce((a,b)=>qcmp(a,b)>=0?a:b);
    if(qcmp(sdMax,qmul(sdMin,Q(BigInt(NORM_SD_RATIO))))>0)bad('STAT_NORMAL_SD_RATIO');
    const means=curves.map(k=>k.meanQ),mMin=means.reduce((a,b)=>qcmp(a,b)<=0?a:b),mMax=means.reduce((a,b)=>qcmp(a,b)>=0?a:b);
    if(qcmp(qsub(mMax,mMin),qmul(sdMin,Q(6n)))>0)bad('STAT_NORMAL_WINDOW_TOO_WIDE');
    lo=curves.map(k=>qsub(k.meanQ,qmul(span,k.sdQ))).reduce((a,b)=>qcmp(a,b)<=0?a:b);
    hi=curves.map(k=>qadd(k.meanQ,qmul(span,k.sdQ))).reduce((a,b)=>qcmp(a,b)>=0?a:b);
  }
  // the marked positions
  if(!Array.isArray(c.ticks)||c.ticks.length<1||c.ticks.length>NORM_MAX_TICKS)bad('STAT_NORMAL_TICK_INVALID');
  const zOfX=(k,u)=>qdiv(qsub(u,k.meanQ),k.sdQ);
  const planTicks=c.ticks.map((raw,planIndex)=>{
    const t=typeof raw==='string'||typeof raw==='number'?{x:raw}:raw;
    onlyKeys(t,['x','z','text','curve','hideZ'],'STAT_NORMAL_TICK_INVALID');
    if((t.x===undefined)===(t.z===undefined))bad('STAT_NORMAL_TICK_INVALID');
    const k=t.curve===undefined?curves[0]:byId.get(t.curve)??bad('STAT_NORMAL_TICK_INVALID');
    if(t.hideZ!==undefined&&typeof t.hideZ!=='boolean')bad('STAT_NORMAL_TICK_INVALID');
    let u,z;
    if(framed){if(t.x!==undefined)bad('STAT_NORMAL_TICK_INVALID');z=parseQ(t.z,'STAT_NORMAL_TICK_INVALID');u=qmul(z,k.scaleQ);}
    else if(t.x!==undefined){u=parseQ(t.x,'STAT_NORMAL_TICK_INVALID');z=zOfX(k,u);}
    else{z=parseQ(t.z,'STAT_NORMAL_TICK_INVALID');u=qadd(k.meanQ,qmul(z,k.sdQ));}
    if(qcmp(u,lo)<0||qcmp(u,hi)>0)bad('STAT_NORMAL_TICK_OUT_OF_WINDOW');
    let text,tex;
    if(t.text!==undefined){
      if(typeof t.text!=='string'||!NORM_TEXT.test(t.text))bad('STAT_NORMAL_TICK_TEXT_INVALID');
      if(!framed&&NORM_PLAIN.test(t.text)&&qcmp(P(t.text),u)!==0)bad('STAT_NORMAL_TICK_TEXT_MISMATCH');
      text=t.text;tex=DISPLAY+normalTeX(text);
    }else if(framed){text=normalSymText(k,u);tex=DISPLAY+normalTeX(text);}
    else{text=decimalOf(u)??`${u[0]}/${u[1]}`;tex=DISPLAY+qtex(u);}
    return {planIndex,u,z,text,tex,curve:k.id,hideZ:t.hideZ===true};
  });
  for(const [i,a] of planTicks.entries())for(const b of planTicks.slice(i+1))if(qcmp(a.u,b.u)===0||a.text===b.text)bad('STAT_NORMAL_TICK_DUPLICATE');
  const ticks=[...planTicks].sort((a,b)=>qcmp(a.u,b.u));
  const refTick=ref=>{
    if(Number.isInteger(ref)&&ref>=0&&ref<planTicks.length)return planTicks[ref];
    if(typeof ref==='string'){const f=planTicks.find(t=>t.text===ref);if(f)return f;}
    return bad('STAT_NORMAL_BOUNDARY_NOT_TICKED');
  };
  for(const k of curves)if(k.meanLine&&!ticks.some(t=>qcmp(t.u,framed?ZERO:k.meanQ)===0))bad('STAT_NORMAL_MEAN_NOT_TICKED');
  // shaded areas
  const shadesRaw=c.shades===undefined?[]:c.shades;
  if(!Array.isArray(shadesRaw)||shadesRaw.length>NORM_MAX_SHADES)bad('STAT_NORMAL_SHADE_INVALID');
  const zOf=(k,u)=>framed?qdiv(u,k.scaleQ):zOfX(k,u);
  const shades=shadesRaw.map(raw=>{
    onlyKeys(raw,['curve','from','to','tone','color'],'STAT_NORMAL_SHADE_INVALID');
    const k=raw.curve===undefined?curves[0]:byId.get(raw.curve)??bad('STAT_NORMAL_SHADE_INVALID');
    const from=raw.from??null,to=raw.to??null;
    if(from===null&&to===null)bad('STAT_NORMAL_SHADE_INVALID');
    if(raw.tone!==undefined&&raw.tone!==1&&raw.tone!==2)bad('STAT_NORMAL_SHADE_INVALID');
    if(raw.color!==undefined&&(!isPaletteName(raw.color)||raw.tone!==undefined))bad('STAT_NORMAL_SHADE_COLOR_INVALID');   // a palette colour (BLUE WARM GREEN ROSE VIOLET) tells regions apart; it replaces the grey tone, never both
    const a=from===null?null:refTick(from),b=to===null?null:refTick(to);
    if(a&&b&&qcmp(a.u,b.u)>=0)bad('STAT_NORMAL_SHADE_RANGE');
    const za=a?qnum(zOf(k,a.u)):null,zb=b?qnum(zOf(k,b.u)):null;
    return {curve:k.id,from:a?qstr(a.u):null,to:b?qstr(b.u):null,tone:raw.tone??1,...(raw.color!==undefined?{color:raw.color}:{}),area:r6(normalArea(za,zb)),label:null};
  });
  const labelsRaw=c.areaLabels===undefined?[]:c.areaLabels;
  if(!Array.isArray(labelsRaw)||labelsRaw.length>shades.length)bad('STAT_NORMAL_AREA_LABEL_INVALID');
  for(const raw of labelsRaw){
    onlyKeys(raw,['shade','text','source','placement'],'STAT_NORMAL_AREA_LABEL_INVALID');
    if(raw.placement!==undefined&&raw.placement!=='LEADER')bad('STAT_NORMAL_AREA_LABEL_INVALID');   // placement LEADER: the label stands outside the area and a leader line points into it (G19)
    if(!Number.isInteger(raw.shade)||raw.shade<0||raw.shade>=shades.length||shades[raw.shade].label!==null||typeof raw.text!=='string')bad('STAT_NORMAL_AREA_LABEL_INVALID');
    if(raw.source!==undefined&&(raw.source!=='TABLE'||!NORM_AREA_SUM.test(raw.text)))bad('STAT_NORMAL_AREA_LABEL_INVALID');   // source TABLE: a value the problem gives (rounded), never a letter
    if(NORM_AREA_SUM.test(raw.text)){
      let v=0;for(const [,sign,term] of raw.text.matchAll(/([+-]?)(\d(?:\.\d{1,4})?)/g))v+=(sign==='-'?-1:1)*qnum(P(term));
      if(Math.abs(v-shades[raw.shade].area)>(raw.source==='TABLE'?tableAreaTol(raw.text):NORM_AREA_TOL))bad('STAT_NORMAL_AREA_LABEL_MISMATCH');
    }else if(!NORM_AREA_SYMBOL.test(raw.text))bad('STAT_NORMAL_AREA_LABEL_INVALID');
    shades[raw.shade].label=raw.text;
    if(raw.source==='TABLE')shades[raw.shade].labelSource='TABLE';
    if(raw.placement==='LEADER')shades[raw.shade].labelPlacement='LEADER';
  }
  for(const [i,a] of shades.entries())for(const b of shades.slice(i+1))if(a.label!==null&&a.label===b.label&&/^[A-Za-z]$/.test(a.label)&&Math.abs(a.area-b.area)>1e-5)bad('STAT_NORMAL_AREA_SYMBOL_UNEQUAL');
  // pairs symmetric about a mean
  const symRaw=c.symmetry===undefined?[]:c.symmetry;
  if(!Array.isArray(symRaw)||symRaw.length>2)bad('STAT_NORMAL_SYMMETRY_INVALID');
  const symmetry=symRaw.map(raw=>{
    onlyKeys(raw,['curve','pair'],'STAT_NORMAL_SYMMETRY_INVALID');
    const k=raw.curve===undefined?curves[0]:byId.get(raw.curve)??bad('STAT_NORMAL_SYMMETRY_INVALID');
    if(!Array.isArray(raw.pair)||raw.pair.length!==2)bad('STAT_NORMAL_SYMMETRY_INVALID');
    const [a,b]=raw.pair.map(refTick);
    if(a===b||qcmp(qadd(zOf(k,a.u),zOf(k,b.u)),ZERO)!==0)bad('STAT_NORMAL_SYMMETRY_MISMATCH');
    const [first,second]=qcmp(a.u,b.u)<0?[a,b]:[b,a];
    return {curve:k.id,pair:[qstr(first.u),qstr(second.u)]};
  });
  if(c.zAxis!==undefined&&typeof c.zAxis!=='boolean')bad('STAT_CHART_PLAN_INVALID');
  if(c.zAxis===true){if(curves.length>1)bad('STAT_NORMAL_Z_AXIS_AMBIGUOUS');if(!ticks.some(t=>!t.hideZ))bad('STAT_NORMAL_Z_AXIS_EMPTY');}
  if(c.xLabel!==undefined&&(typeof c.xLabel!=='string'||!/^[A-Za-z]$/.test(c.xLabel)))bad('STAT_NORMAL_LABEL_INVALID');
  // an axis named z (Z) is the axis of the standard normal variable: with a curve that is not N(0, 1) drawn in real units (a letter curve drawn in sigma units, with z ticks, may call its axis z)
  if(!framed&&(c.xLabel==='z'||c.xLabel==='Z')&&!curves.every(isStandard))bad('STAT_NORMAL_XLABEL_Z_NOT_STANDARD');
  return {schemaVersion:MODEL_VERSION,kind:'NORMAL_CURVE',framed,span:qstr(span),window:{lo:qstr(lo),hi:qstr(hi)},xLabel:c.xLabel??'x',zAxis:c.zAxis===true,
    curves:curves.map(k=>({id:k.id,mean:framed?k.meanText:qstr(k.meanQ),sd:framed?k.sdText:qstr(k.sdQ),label:k.label,meanLine:k.meanLine,...(k.scaled?{sdScale:qstr(k.scaleQ)}:{})})),
    ticks:ticks.map((t,i)=>({index:i,pos:qstr(t.u),z:framed||c.zAxis===true?qstr(t.z):null,text:t.text,tex:t.tex,curve:t.curve,hideZ:t.hideZ})),
    shades,symmetry};
}
// The dice predicate: a small expression grammar (integers, the two die letters, + - *, parentheses) compared to numbers; any/all/not combine.
const dice_normalize=text=>text.replace(/(\d)\s*([a-z(])/g,'$1*$2');   // a cell expression may write 2a for 2*a (a number directly before a letter or a bracket)
function exprTokens(text){
  text=dice_normalize(text);
  const tokens=text.replace(/\s+/g,'').match(/\d+|[a-z]|[+\-*()]/g)||[];
  if(tokens.join('')!==text.replace(/\s+/g,''))bad('STAT_DICE_EXPR_INVALID');
  return tokens;
}
function exprEval(text,vars,env){
  const tokens=exprTokens(text);let i=0;
  const peek=()=>tokens[i],take=()=>tokens[i++];
  const factor=()=>{const t=take();
    if(t==='-')return -factor();
    if(t==='(' ){const v=expr();if(take()!==')')bad('STAT_DICE_EXPR_INVALID');return v;}
    if(/^\d+$/.test(t??''))return Number(t);
    if(vars.includes(t))return env[t];
    return bad('STAT_DICE_EXPR_INVALID');};
  const term=()=>{let v=factor();while(peek()==='*'){take();v*=factor();}return v;};
  const expr=()=>{let v=term();while(peek()==='+'||peek()==='-'){const op=take(),w=term();v=op==='+'?v+w:v-w;}return v;};
  const value=expr();if(i!==tokens.length)bad('STAT_DICE_EXPR_INVALID');
  return value;
}
function checkPredicate(p,vars,depth=0,count={n:0}){
  if(!isPlain(p)||depth>3||++count.n>8)bad('STAT_DICE_PREDICATE_INVALID');
  const keys=Object.keys(p);
  if(keys.length===1&&(keys[0]==='any'||keys[0]==='all')){
    if(!Array.isArray(p[keys[0]])||p[keys[0]].length<2)bad('STAT_DICE_PREDICATE_INVALID');
    p[keys[0]].forEach(x=>checkPredicate(x,vars,depth+1,count));return;
  }
  if(keys.length===1&&keys[0]==='not'){checkPredicate(p.not,vars,depth+1,count);return;}
  if(typeof p.expr!=='string')bad('STAT_DICE_PREDICATE_INVALID');
  exprEval(p.expr,vars,Object.fromEntries(vars.map(v=>[v,1])));
  if(Object.keys(p).sort().join()==='expr,in'){if(!Array.isArray(p.in)||!p.in.length||p.in.some(v=>!/^-?\d{1,4}$/.test(String(v))))bad('STAT_DICE_PREDICATE_INVALID');return;}
  if(Object.keys(p).sort().join()==='cmp,expr,value'&&['=','<','<=','>','>='].includes(p.cmp)&&/^-?\d{1,4}$/.test(String(p.value)))return;
  bad('STAT_DICE_PREDICATE_INVALID');
}
function predicate(p,vars,env){
  if(p.any)return p.any.some(x=>predicate(x,vars,env));
  if(p.all)return p.all.every(x=>predicate(x,vars,env));
  if(p.not)return !predicate(p.not,vars,env);
  const v=exprEval(p.expr,vars,env);
  if(p.in)return p.in.map(Number).includes(v);
  const w=Number(p.value);
  return {'=':v===w,'<':v<w,'<=':v<=w,'>':v>w,'>=':v>=w}[p.cmp];
}
// highlightGroups [{highlight: condition | cells: [[col,row]...], tone: 1|2}] (E34): groups of cells in different greys (a cell in two groups is refused). colVar / rowVar: a lowercase letter
// (written in the corner and used in conditions), null (nothing written) or a Hangul phrase (written beside the table); one that is not a letter is called a (across) or b (down) in conditions.
function solveDice(c){
  onlyKeys(c,['kind','faces','cell','highlight','highlightGroups','colVar','rowVar','rowFaces','colFaces','cellExpr'],'STAT_CHART_PLAN_INVALID');
  // a rectangular table (G16): colFaces and rowFaces list the values across and down (1 to 8 whole numbers each); without them the table is the square of `faces`
  const rect=c.rowFaces!==undefined||c.colFaces!==undefined;
  if(rect&&(c.faces!==undefined||c.rowFaces===undefined||c.colFaces===undefined))bad('STAT_DICE_FACES_INVALID');
  const faces=rect?0:c.faces===undefined?6:intIn(c.faces,2,8,'STAT_DICE_FACES_INVALID');
  const listOf=v=>{if(!Array.isArray(v)||v.length<1||v.length>8||new Set(v).size!==v.length)bad('STAT_DICE_FACES_INVALID');return v.map(x=>intIn(x,1,99,'STAT_DICE_FACES_INVALID'));};
  const cols=rect?listOf(c.colFaces):[...Array(faces).keys()].map(i=>i+1),rows=rect?listOf(c.rowFaces):[...Array(faces).keys()].map(i=>i+1);
  const cell=c.cell===undefined?'PAIR':c.cell;
  if(!['PAIR','SUM','PRODUCT','NONE','EXPR'].includes(cell))bad('STAT_DICE_CELL_INVALID');
  if((cell==='EXPR')!==(c.cellExpr!==undefined)||(c.cellExpr!==undefined&&(typeof c.cellExpr!=='string'||c.cellExpr.length>20)))bad('STAT_DICE_CELL_INVALID');
  const nameOf=(v,fallback)=>{
    if(v===undefined)return {letter:fallback,show:'LETTER'};
    if(v===null)return {letter:fallback,show:'NONE'};
    if(typeof v==='string'&&/^[a-z]$/.test(v))return {letter:v,show:'LETTER'};
    if(typeof v==='string'&&/^[가-힣][가-힣 ]{0,7}$/u.test(v)&&!/ {2}| $/.test(v))return {letter:fallback,show:'TEXT',text:v};
    return bad('STAT_DICE_VARIABLE_INVALID');
  };
  const col=nameOf(c.colVar,'a'),row=nameOf(c.rowVar,'b'),colVar=col.letter,rowVar=row.letter;
  if(colVar===rowVar)bad('STAT_DICE_VARIABLE_INVALID');
  if(c.highlight!==undefined&&c.highlightGroups!==undefined)bad('STAT_DICE_GROUP_INVALID');
  if(c.highlight!==undefined)checkPredicate(c.highlight,[colVar,rowVar]);
  let groups=null;
  if(c.highlightGroups!==undefined){
    if(!Array.isArray(c.highlightGroups)||c.highlightGroups.length<1||c.highlightGroups.length>4)bad('STAT_DICE_GROUP_INVALID');
    groups=c.highlightGroups.map(g=>{
      onlyKeys(g,['highlight','cells','tone'],'STAT_DICE_GROUP_INVALID');
      if((g.highlight===undefined)===(g.cells===undefined))bad('STAT_DICE_GROUP_INVALID');
      const tone=g.tone===undefined?1:g.tone;
      if(tone!==1&&tone!==2)bad('STAT_DICE_GROUP_INVALID');
      if(g.highlight!==undefined){checkPredicate(g.highlight,[colVar,rowVar]);return {tone,highlight:g.highlight};}
      if(!Array.isArray(g.cells)||g.cells.length<1||g.cells.length>cols.length*rows.length)bad('STAT_DICE_GROUP_INVALID');
      const seen=new Set();
      for(const e of g.cells){
        if(!Array.isArray(e)||e.length!==2)bad('STAT_DICE_GROUP_INVALID');
        const a=intIn(e[0],1,99,'STAT_DICE_GROUP_INVALID'),b=intIn(e[1],1,99,'STAT_DICE_GROUP_INVALID');
        if(!cols.includes(a)||!rows.includes(b))bad('STAT_DICE_GROUP_INVALID');
        if(seen.has(a*100+b))bad('STAT_DICE_GROUP_INVALID');
        seen.add(a*100+b);
      }
      return {tone,cells:g.cells.map(e=>[e[0],e[1]])};
    });
  }
  if(cell==='EXPR')exprEval(dice_normalize(c.cellExpr),[colVar,rowVar],{[colVar]:1,[rowVar]:1});
  const cells=[];
  for(const r of rows)for(const k of cols){
    const env={[colVar]:k,[rowVar]:r};
    let highlighted=c.highlight===undefined?false:predicate(c.highlight,[colVar,rowVar],env),tone=0;
    if(groups){
      const hit=groups.filter(g=>g.highlight?predicate(g.highlight,[colVar,rowVar],env):g.cells.some(e=>e[0]===k&&e[1]===r));
      if(hit.length>1)bad('STAT_DICE_GROUP_OVERLAP');
      highlighted=hit.length===1;tone=highlighted?hit[0].tone:0;
    }
    cells.push({col:k,row:r,text:cell==='PAIR'?`(${k},${r})`:cell==='SUM'?String(k+r):cell==='PRODUCT'?String(k*r):cell==='EXPR'?String(exprEval(dice_normalize(c.cellExpr),[colVar,rowVar],env)):'',highlighted,...(groups&&highlighted?{tone}:{})});
  }
  if(groups&&groups.some(g=>!cells.some(x=>x.highlighted&&x.tone===g.tone&&(g.highlight?predicate(g.highlight,[colVar,rowVar],{[colVar]:x.col,[rowVar]:x.row}):g.cells.some(e=>e[0]===x.col&&e[1]===x.row)))))bad('STAT_DICE_GROUP_EMPTY');
  return {schemaVersion:MODEL_VERSION,kind:'DICE_TABLE',...(rect?{cols,rows}:{faces}),cell,...(cell==='EXPR'?{cellExpr:c.cellExpr}:{}),colVar,rowVar,...(col.show!=='LETTER'?{colLabel:col.show==='TEXT'?col.text:null}:{}),...(row.show!=='LETTER'?{rowLabel:row.show==='TEXT'?row.text:null}:{}),
    highlight:c.highlight??null,...(groups?{highlightGroups:groups}:{}),cells,highlightedCount:cells.filter(x=>x.highlighted).length,total:cols.length*rows.length};
}
// SLOTS (EXT-20261109-g): a row of boxes, one per place or group to fill, each holding the number of ways to fill it (count) or the fixed letter already placed there (fixed), with an optional
// short title above. Between two neighbouring count boxes stands the rule's sign (x for the product rule, + for the sum rule). The picture never writes the total: the solution does.
const SLOT_TITLE_BAD=/[\u0000-\u001f<>&"\\]/;
function solveSlots(c){
  onlyKeys(c,['kind','slots','join'],'STAT_CHART_PLAN_INVALID');
  if(c.join!==undefined&&c.join!=='TIMES'&&c.join!=='PLUS')bad('STAT_SLOTS_JOIN_INVALID');
  if(!Array.isArray(c.slots)||c.slots.length<2||c.slots.length>8)bad('STAT_SLOTS_INVALID');
  const slots=c.slots.map((raw,index)=>{
    onlyKeys(raw,['fixed','count','title'],'STAT_SLOTS_INVALID');
    if((raw.fixed===undefined)===(raw.count===undefined))bad('STAT_SLOTS_INVALID');
    if(raw.title!==undefined&&(typeof raw.title!=='string'||raw.title.length<1||raw.title.length>4||SLOT_TITLE_BAD.test(raw.title)))bad('STAT_SLOTS_TITLE_INVALID');
    const title=raw.title??null;
    if(raw.fixed!==undefined){
      if(typeof raw.fixed!=='string'||!/^[A-Za-z0-9]{1,3}$/.test(raw.fixed))bad('STAT_SLOTS_FIXED_INVALID');
      return {index,kind:'FIXED',text:raw.fixed,title};
    }
    if(typeof raw.count!=='string'||!/^[1-9][0-9]{0,3}$/.test(raw.count))bad('STAT_SLOTS_COUNT_INVALID');
    return {index,kind:'COUNT',text:raw.count,title};
  });
  if(!slots.some(slot=>slot.kind==='COUNT'))bad('STAT_SLOTS_NO_COUNT');
  return {schemaVersion:MODEL_VERSION,kind:'SLOTS',join:c.join??'TIMES',slots};
}
function solveTree(c){
  onlyKeys(c,['kind','root','showPathProbability','highlightPaths','pathColumn','leafLayout','labelWeight'],'STAT_CHART_PLAN_INVALID');
  // labelWeight MATH (EXT-20261109-g, opt-in): the Korean/plain node names are drawn with the weight of the math labels (probabilities, letters) beside them, so the tree reads in one face
  if(c.labelWeight!==undefined&&c.labelWeight!=='MATH')bad('STAT_TREE_LABEL_WEIGHT_INVALID');
  if(c.showPathProbability!==undefined&&typeof c.showPathProbability!=='boolean')bad('STAT_CHART_PLAN_INVALID');
  // pathColumn (E34): the path probabilities stand in one column right of the deepest leaf instead of each beside its own leaf (for leaves of different depths, whose wide labels would meet the deeper branches)
  if(c.pathColumn!==undefined&&typeof c.pathColumn!=='boolean')bad('STAT_CHART_PLAN_INVALID');
  if(c.pathColumn===true&&c.showPathProbability!==true)bad('STAT_TREE_PATH_NEEDS_PROBABILITIES');
  if(c.leafLayout!==undefined&&c.leafLayout!=='COMPACT')bad('STAT_TREE_COMPACT_INVALID');
  onlyKeys(c.root,['label','children'],'STAT_TREE_INVALID');
  const nodes=[];
  const lab=v=>{if(typeof v!=='string'||v.length<1||v.length>14||/[\u0000-\u001f<>&"\\]/.test(v))bad('STAT_TREE_LABEL_INVALID');return v;};
  const walk=(raw,id,parent,depth,p)=>{
    if(depth>3)bad('STAT_TREE_TOO_DEEP');
    const node={id,parent,depth,label:parent===null?(raw.label===undefined?null:lab(raw.label)):lab(raw.label),p:p===null?null:p,children:[]};
    nodes.push(node);
    if(raw.children!==undefined){
      // 1 to 5 children: a node with ONE child is a step that always happens (the professor opens a stone door), so its branch must carry p "1" (G13c)
      if(!Array.isArray(raw.children)||raw.children.length<1||raw.children.length>5)bad('STAT_TREE_INVALID');
      const given=raw.children.map(ch=>{onlyKeys(ch,['label','p','children'],'STAT_TREE_INVALID');return ch.p!==undefined;});
      if(raw.children.length===1&&(!given[0]||qcmp(parseQ(raw.children[0].p,'STAT_TREE_PROBABILITY_INVALID'),ONE)!==0))bad('STAT_TREE_SINGLE_CHILD_NOT_CERTAIN');
      if(given.some(g=>g!==given[0]))bad('STAT_TREE_PROBABILITY_MIXED');
      const ps=given[0]?raw.children.map(ch=>{const v=parseQ(ch.p,'STAT_TREE_PROBABILITY_INVALID');if(qcmp(v,ZERO)<=0||qcmp(v,ONE)>0)bad('STAT_TREE_PROBABILITY_INVALID');return v;}):raw.children.map(()=>null);
      if(given[0]&&qcmp(ps.reduce(qadd,ZERO),ONE)!==0)bad('STAT_TREE_BRANCH_PROBABILITY_SUM');
      raw.children.forEach((ch,i)=>{node.children.push(id+'.'+(i+1));walk(ch,id+'.'+(i+1),id,depth+1,ps[i]);});
    }
  };
  walk(c.root,'n0',null,0,null);
  const leaves=nodes.filter(n=>!n.children.length);
  if(c.leafLayout==='COMPACT'&&(nodes.some(n=>n.depth>2||n.p!==null||(n.label!==null&&n.label.length>3))||c.showPathProbability||c.pathColumn||c.highlightPaths!==undefined))bad('STAT_TREE_COMPACT_INVALID');
  if(leaves.length>(c.leafLayout==='COMPACT'?16:12)||nodes.length<3)bad(nodes.length<3?'STAT_TREE_INVALID':'STAT_TREE_TOO_LARGE');
  const byId=new Map(nodes.map(n=>[n.id,n]));
  const withP=nodes.filter(n=>n.parent!==null);
  const hasP=withP.some(n=>n.p!==null);
  if(withP.some(n=>(n.p!==null)!==hasP))bad('STAT_TREE_PROBABILITY_MIXED');
  if(c.showPathProbability===true&&!hasP)bad('STAT_TREE_PATH_NEEDS_PROBABILITIES');
  for(const n of nodes){n.path=n.parent===null?ONE:(hasP?qmul(byId.get(n.parent).path,n.p):null);}
  // every leaf at the same depth is not required, but the path probabilities of the leaves must add up to 1.
  if(hasP&&qcmp(leaves.map(n=>n.path).reduce(qadd,ZERO),ONE)!==0)bad('STAT_TREE_BRANCH_PROBABILITY_SUM');
  // highlightPaths [[label, label, ...]] (E34): each path names the labels from the root's child down to a leaf; its branches are drawn heavy and its leaf is ringed
  // an entry may also be {path:[labels],color} (G16): the path's last branch and its leaf ring are drawn in that C1 palette colour; a branch that several highlighted paths share is
  // coloured only when all of them have the same colour (otherwise it stays the plain heavy line)
  const lit=[],litColor=new Map();
  if(c.highlightPaths!==undefined){
    if(!Array.isArray(c.highlightPaths)||c.highlightPaths.length<1||c.highlightPaths.length>12)bad('STAT_TREE_HIGHLIGHT_INVALID');
    for(const entry of c.highlightPaths){
      let path=entry,color=null;
      if(isPlain(entry)){onlyKeys(entry,['path','color'],'STAT_TREE_HIGHLIGHT_INVALID');path=entry.path;if(entry.color!==undefined){if(!isPaletteName(entry.color))bad('STAT_TREE_HIGHLIGHT_INVALID');color=entry.color;}}
      if(!Array.isArray(path)||path.length<1||path.length>3||path.some(x=>typeof x!=='string'))bad('STAT_TREE_HIGHLIGHT_INVALID');
      let cur=byId.get('n0');
      for(const label of path){const next=cur.children.map(id=>byId.get(id)).filter(n=>n.label===label);if(next.length!==1)bad('STAT_TREE_HIGHLIGHT_INVALID');cur=next[0];}
      if(cur.children.length||lit.includes(cur.id))bad('STAT_TREE_HIGHLIGHT_INVALID');
      lit.push(cur.id);if(color)litColor.set(cur.id,color);
    }
    lit.sort((a,b)=>leaves.findIndex(n=>n.id===a)-leaves.findIndex(n=>n.id===b));
  }
  return {schemaVersion:MODEL_VERSION,kind:'TREE',...(c.leafLayout==='COMPACT'?{leafLayout:'COMPACT'}:{}),showPathProbability:c.showPathProbability===true,hasProbabilities:hasP,maxDepth:Math.max(...nodes.map(n=>n.depth)),...(lit.length?{highlightLeaves:lit}:{}),...(litColor.size?{highlightColors:Object.fromEntries([...litColor.entries()].sort())}:{}),...(c.pathColumn===true?{pathColumn:true}:{}),...(c.labelWeight==='MATH'?{labelWeight:'MATH'}:{}),
    nodes:nodes.map(n=>({id:n.id,parent:n.parent,depth:n.depth,label:n.label,p:n.p&&qstr(n.p),path:hasP&&!n.children.length?qstr(n.path):null,children:n.children})),leaves:leaves.map(n=>n.id)};
}

// --- text widths for the frame: a figure whose legend, axis title or leaf labels need more room than the standard frame grows (E34) ---------------------------------
// The size of the figure must be known before it is composed (the Archive measures that size), so the room labels need is worked out from the model with the same
// typesetter and the policy's font size that composing uses. Without a policy the smallest base font (20 px) is assumed.
let measureTypeset=null;
const DEFAULT_FONT_PX=20,MEASURE_IDENTITY={visualAssetKey:'sha256:stat-chart-measure'};
function labelSize(label,fontPx){
  try{
    measureTypeset??=typesetter();
    return measureTypeset({id:'measure',owner:'measure',factRole:'DERIVED_INTERMEDIATE',fontPx,panelId:'stat-chart',...(label.kind==='MATH'?{kind:'MATH',tex:label.tex}:{kind:'TEXT',text:label.text,...(label.weight==='MATH'?{weight:'MATH'}:{})})},MEASURE_IDENTITY).intrinsic;
  }catch(error){return {width:0,height:0};}   // a label that cannot be typeset is refused by composing with its own code
}
const textWidth=(text,fontPx)=>labelSize({kind:'TEXT',text},fontPx).width;

// --- geometry shared by the charts -------------------------------------------------------------------------------------------------------
const W=548,SAFE=12,MAPL=76,MAPR=422,ARROW_TIP=434,TITLE_X=442,AXIS_TOP=54,TICK=5,LABEL_BELOW=34;
const DOT_GEO={digit:14.5,mapl:DOT_MAPL,mapr:DOT_MAPR,tip:ARROW_TIP},DOT_GEO_PANEL={digit:14.5*PANEL_FONT_PX/20,mapl:DOT_MAPL,mapr:PANEL_W-SAFE-24,tip:PANEL_W-SAFE-2};
const STYLE={
  axis:'stroke="#111" stroke-width="1.2" fill="none"',tick:'stroke="#111" stroke-width="1.2" fill="none"',grid:'stroke="#b4b4b4" stroke-width="0.8" fill="none" stroke-dasharray="3 3"',
  sparseBar:'fill="none" stroke="#111" stroke-width="2"',
  arrow:'fill="#111" stroke="none"',bar:'fill="#ececec" stroke="#111" stroke-width="1.2"',barHi:'fill="#b5b5b5" stroke="#111" stroke-width="1.2"',
  poly0:'stroke="#111" stroke-width="2" fill="none"',poly1:'stroke="#111" stroke-width="2" fill="none" stroke-dasharray="7 4"',dot:'fill="#111" stroke="none"',
  brk:'stroke="#111" stroke-width="1.2" fill="none"',frame:'fill="none" stroke="#111" stroke-width="1.2"',rule:'stroke="#111" stroke-width="1.2" fill="none"',
  mark:'fill="none" stroke="#111" stroke-width="1.8"',box:'fill="#ececec" stroke="#111" stroke-width="1.4"',median:'stroke="#111" stroke-width="3" fill="none"',
  whisker:'stroke="#111" stroke-width="1.4" fill="none"',cell:'fill="#fff" stroke="#111" stroke-width="1"',cellHi:'fill="#c9c9c9" stroke="#111" stroke-width="1"',
  cellHi2:'fill="#9b9b9b" stroke="#111" stroke-width="1"',head:'fill="#f1f1f1" stroke="#111" stroke-width="1"',diag:'stroke="#555" stroke-width="1.2" fill="none" stroke-dasharray="6 4"',branch:'stroke="#111" stroke-width="1.4" fill="none"',branchHi:'stroke="#111" stroke-width="3" fill="none"',
  legend0:'stroke="#111" stroke-width="2" fill="none"',legend1:'stroke="#111" stroke-width="2" fill="none" stroke-dasharray="7 4"',diagonal:'stroke="#555" stroke-width="1.2" fill="none" stroke-dasharray="6 4"',
  barHi2:'fill="#8e8e8e" stroke="#111" stroke-width="1.2"',barR:'fill="#ececec" stroke="#111" stroke-width="1.2" stroke-dasharray="5 3"',barHiR:'fill="#b5b5b5" stroke="#111" stroke-width="1.2" stroke-dasharray="5 3"',
  barHi2R:'fill="#8e8e8e" stroke="#111" stroke-width="1.2" stroke-dasharray="5 3"',markRing:'fill="none" stroke="#111" stroke-width="1.8"',markDisc:'fill="#111" stroke="none"',
  sum0:'stroke="#111" stroke-width="1.2" fill="none"',sum1:'stroke="#111" stroke-width="1.2" fill="none" stroke-dasharray="4 3"',
  barU:'fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="1.5 3.5"',
  region1:'fill="#111" fill-opacity="0.12" stroke="none"',region2:'fill="#111" fill-opacity="0.26" stroke="none"',refline:'stroke="#333" stroke-width="1.8" fill="none"',
  ncurve0:'stroke="#111" stroke-width="2" fill="none"',ncurve1:'stroke="#111" stroke-width="2" fill="none" stroke-dasharray="8 4"',ncurve2:'stroke="#111" stroke-width="2" fill="none" stroke-dasharray="2 4"',
  shade1:'fill="#111" fill-opacity="0.16" stroke="none"',shade2:'fill="#111" fill-opacity="0.34" stroke="none"',guide:'stroke="#444" stroke-width="1.2" fill="none" stroke-dasharray="4 3"',
  leader:'stroke="#333" stroke-width="1" fill="none"',slotCount:'fill="#fff" stroke="#111" stroke-width="1.4"',slotFixed:'fill="#d9d9d9" stroke="#111" stroke-width="1.4"',
  reflineDash:'stroke="#333" stroke-width="1.8" fill="none" stroke-dasharray="7 4"',trend:'stroke="#555" stroke-width="3.2" fill="none"',trendHead:'fill="#555" stroke="none"',
  meanLine:'stroke="#333" stroke-width="1.6" fill="none" stroke-dasharray="6 4"',medianLine:'stroke="#333" stroke-width="1.6" fill="none" stroke-dasharray="2 3"',
  ...Object.fromEntries(PALETTE_NAMES.map(name=>['dot'+name,`fill="${PALETTE[name].line}" stroke="none"`])),
  ...Object.fromEntries(PALETTE_NAMES.map(name=>['shade'+name,`fill="${PALETTE[name].fill}" fill-opacity="${PALETTE[name].opacity}" stroke="none"`])),   // a normal-curve area in a palette colour (G20)
  ...Object.fromEntries(PALETTE_NAMES.map(name=>['classBracket'+name,`stroke="${PALETTE[name].line}" stroke-width="2" fill="none"`])),   // a stem-leaf class bracket in a palette colour
  ...Object.fromEntries(PALETTE_NAMES.flatMap(name=>[['branchHi'+name,`stroke="${PALETTE[name].line}" stroke-width="3" fill="none"`],['markRing'+name,`fill="none" stroke="${PALETTE[name].line}" stroke-width="1.8"`]]))
};
const L=(id,role,cls,x1,y1,x2,y2,data={},layer=30)=>({t:'line',id,role,cls,x1:r6(x1),y1:r6(y1),x2:r6(x2),y2:r6(y2),data,layer});
const rect=(id,role,cls,x,y,width,height,data={},layer=40)=>({t:'rect',id,role,cls,x:r6(x),y:r6(y),width:r6(width),height:r6(height),data,layer});
const DISPLAY='\\displaystyle ';
const math=(id,role,owner,tex,plain,ax,ay,x,y,extra={})=>({id,role,owner,kind:'MATH',tex,plain,anchor:{x:r6(x),y:r6(y),ax,ay},extra});
// (EXT-20261109-d) one font: an axis title, a legend entry or a series name that is only letters and digits (x, A, f(x)) is a math label like the ticks and values beside it; Korean text stays plain text
const MATH_NAME_ROLES=['axis-title','legend','series-name'],MATH_NAME=/^[A-Za-z0-9]{1,3}(?:\([A-Za-z0-9]{1,3}\))?$/;
const textLabel=(id,role,owner,text,ax,ay,x,y,extra={})=>MATH_NAME_ROLES.includes(role)&&MATH_NAME.test(text)
  ?{id,role,owner,kind:'MATH',tex:text,plain:text,anchor:{x:r6(x),y:r6(y),ax,ay},extra}
  :{id,role,owner,kind:'TEXT',text,plain:text,anchor:{x:r6(x),y:r6(y),ax,ay},extra};
function arrows(prims,{xStartPx,yAxisPx,base,tipX=ARROW_TIP,tipY=AXIS_TOP}){
  prims.push(L('x-axis','axis','axis',xStartPx,base,tipX-8,base,{axis:'x'}));
  prims.push({t:'polygon',id:'x-axis-arrow',role:'arrow',cls:'arrow',points:[[tipX,base],[tipX-9,base-4],[tipX-9,base+4]],data:{},layer:30});
  if(yAxisPx!==null){
    prims.push(L('y-axis','axis','axis',yAxisPx,base,yAxisPx,tipY+8,{axis:'y'}));
    prims.push({t:'polygon',id:'y-axis-arrow',role:'arrow',cls:'arrow',points:[[yAxisPx,tipY],[yAxisPx-4,tipY+9],[yAxisPx+4,tipY+9]],data:{},layer:30});
  }
}
const breakMark=(prims,axis,x,y)=>{
  if(axis==='x'){prims.push(L('x-axis-break-1','axis-break','brk',x-5,y+5,x-1,y-5,{axis:'x'}),L('x-axis-break-2','axis-break','brk',x+1,y+5,x+5,y-5,{axis:'x'}));}
  else prims.push(L('y-axis-break-1','axis-break','brk',x-5,y+1,x+5,y-3,{axis:'y'}),L('y-axis-break-2','axis-break','brk',x-5,y+5,x+5,y+1,{axis:'y'}));
};

// --- the charts: spec = ordered primitives + labels at anchors (positions need no label widths; the tree's branch ends are placed when labels are typeset) --------
// A class-sum bracket sits under the x tick labels: the first row's bottom line is SUM_Y0 below the axis, each further row (brackets that would overlap) SUM_PITCH lower; its text hangs beneath it.
const TREND_HEAD_LEN=16,TREND_HEAD_HALF=7,GROUP_DOT_R=4.4; // a recoloured scatter point is a little larger than a plain one so that the colour reads
const SUM_Y0=36,SUM_PITCH=44,SUM_INSET=2.5,SUM_ARM=5,SUM_TEXT_H=33,SUM_TEXT_GAP=3;
const SUM_JOIN_DROP=10; // a group of class runs (classSums[].classes): each run's bracket sends a stem this far down to one joining line, the label hangs beneath it
const UNKNOWN_BAR_FRACTION=0.4; // a hidden class drawn as a dotted outline this fraction of the plot high: a place-holder, not a value
const MARK_R={1:8,2:6};
function freqSpec(m,ctx){
  const fontPx=ctx?.fontPx??DEFAULT_FONT_PX;
  const n=m.classes.length,w=N(m.width),b0=N(m.boundaries[0]),bn=N(m.boundaries[n]),poly=m.kind==='FREQUENCY_POLYGON'||m.polygon;
  const marks=m.marks??[],sums=m.classSums??[],restored=m.restored??[],tone2=m.highlightTone2??[];
  let lowU,yAxisU,breakU=null;
  if(b0===0){lowU=poly?-.75*w:0;yAxisU=0;}else{lowU=b0-(poly?1.2:.8)*w;yAxisU=lowU;breakU=lowU+.3*w;}
  // each class sum goes in the first row where no earlier bracket of the figure overlaps its classes
  // (a figure with a group of runs puts the plain brackets first and the groups below them, so a group's joining line never runs through a plain bracket's label)
  const groups=sums.some(sm=>sm.runs),pitch=SUM_PITCH+(groups?SUM_JOIN_DROP:0),rowOf=sums.map(()=>null);
  [...sums.keys()].sort((a,b)=>(groups?(sums[a].runs?1:0)-(sums[b].runs?1:0):0)||a-b).forEach(k=>{const sm=sums[k];let r=0;while(sums.some((o,j)=>rowOf[j]===r&&j!==k&&o.from<=sm.to&&sm.from<=o.to))r++;rowOf[k]=r;});
  const sumRows=rowOf.length?Math.max(...rowOf)+1:0;
  // axis titles longer than 14 characters break into two lines (a y title adds a line of room above the axis); the legend and the x title may widen the frame
  const xLines=titleLines(m.xTitle),yLines=titleLines(m.yTitle),lineH=Math.ceil(1.5*fontPx),titleTopPad=Math.max(0,SAFE+lineH-AXIS_TOP),top=AXIS_TOP+(yLines.length-1)*lineH+titleTopPad;
  const right=Math.max(...xLines.map(line=>TITLE_X+textWidth(line,fontPx)),...(m.series.length>1?m.series.map(sr=>TITLE_X+27+textWidth(sr.name,fontPx)):[0])),extraWidth=Math.max(0,Math.ceil(right+SAFE)-W);
  const highU=bn+(poly?.8:.45)*w,PLOT_H=210,PT=top+18,BASE=PT+PLOT_H,H=sumRows?BASE+SUM_Y0+(sumRows-1)*pitch+(groups?SUM_JOIN_DROP:0)+SUM_TEXT_GAP+SUM_TEXT_H+SAFE:BASE+TICK+4+LABEL_BELOW+SAFE;
  const px=u=>r6(MAPL+(u-lowU)/(highU-lowU)*(MAPR-MAPL)),T=N(m.y.top),py=v=>r6(BASE-v/T*PLOT_H),yAxisPx=px(yAxisU),yTickLabelGap=poly&&b0===0?12:0;
  const prims=[],labels=[];
  const ys=m.y.ticks.map(t=>({t,v:N(t)}));
  if(m.grid){
    const gx2=px(bn+(poly?.5*w:0));
    for(const {t,v} of ys)prims.push(L(`grid-y-${t}`,'grid','grid',yAxisPx,py(v),gx2,py(v),{value:t},20));
    for(const [i,bb] of m.boundaries.entries())if(i>0)prims.push(L(`grid-x-${i}`,'grid','grid',px(N(bb)),BASE,px(N(bb)),PT,{value:bb},20));
  }
  if(m.kind==='HISTOGRAM')for(const [i,k] of m.classes.entries()){
    if(m.series[0].values[i]===null)continue; // a hidden class has no bar
    const v=N(m.series[0].values[i]),tone=m.highlight.includes(i)?(tone2.includes(i)?2:1):0,rebuilt=restored.includes(i);
    prims.push(rect(`bar-s0-${i}`,'bar',['bar','barHi','barHi2'][tone]+(rebuilt?'R':''),px(N(k.lo)),py(v),px(N(k.hi))-px(N(k.lo)),BASE-py(v),{series:0,class:i,highlight:tone,...(rebuilt?{restored:1}:{})},40));
  }
  const maxRel=Math.max(...(m.unknown??[]).map(u=>u.relHeight===undefined?1:N(u.relHeight)),1e-9);
  for(const u of m.unknown??[]){ // a dotted outline in the hidden class's place with its symbol inside (never a bar: no value is drawn)
    const k=m.classes[u.class],x0=px(N(k.lo)),x1=px(N(k.hi)),h=u.relHeight===undefined?UNKNOWN_BAR_FRACTION*PLOT_H:UNKNOWN_BAR_FRACTION*PLOT_H*N(u.relHeight)/maxRel;
    prims.push(rect(`unknown-s0-${u.class}`,'bar-unknown','barU',x0,BASE-h,x1-x0,h,{series:0,class:u.class},40));
    labels.push(math(`unknown-${u.class}-label`,'unknown-label',`unknown-s0-${u.class}`,DISPLAY+u.label,u.label,'center','middle',(x0+x1)/2,BASE-h/2,{class:u.class}));
  }
  arrows(prims,{xStartPx:px(lowU),yAxisPx,base:BASE,tipY:top});
  if(breakU!==null)breakMark(prims,'x',px(breakU),BASE);
  for(const [i,bb] of m.boundaries.entries()){
    const x=px(N(bb));
    prims.push(L(`x-tick-${i}`,'x-tick','tick',x,BASE,x,BASE+TICK,{axis:'x',value:bb}));
    labels.push(math(`x-tick-${i}-label`,'x-tick',`x-tick-${i}`,DISPLAY+qtex(P(bb)),bb,'center','top',x,BASE+TICK+4,{value:bb}));
  }
  for(const {t,v} of ys){
    prims.push(L(`y-tick-${t.replace('/','_')}`,'y-tick','tick',yAxisPx-TICK,py(v),yAxisPx,py(v),{axis:'y',value:t}));
    labels.push(math(`y-tick-${t.replace('/','_')}-label`,'y-tick',`y-tick-${t.replace('/','_')}`,DISPLAY+qtex(P(t)),t,'end','middle',yAxisPx-TICK-4-yTickLabelGap,py(v),{value:t}));
  }
  if(breakU!==null)labels.push(math('origin','origin','x-axis','O','O','end','top',yAxisPx-6,BASE+4));
  xLines.forEach((line,j)=>labels.push(textLabel(j?`x-title-${j+1}`:'x-title','axis-title','x-axis',line,'start','middle',TITLE_X,BASE+(j-(xLines.length-1)/2)*lineH)));
  yLines.forEach((line,j)=>{ // a y title wider than the room left of the axis starts at the frame's edge instead of overhanging it
    const wide=yAxisPx-textWidth(line,fontPx)/2<SAFE;
    labels.push(textLabel(j?`y-title-${j+1}`:'y-title','axis-title','y-axis',line,wide?'start':'center','bottom',wide?SAFE:yAxisPx,top-(yLines.length-1-j)*lineH));
  });
  const at=(s,k)=>[px(N(m.series[s].vertices[k][0])),py(N(m.series[s].vertices[k][1]))]; // the drawn place of a (known) polygon vertex
  if(poly)for(const [s,sr] of m.series.entries()){
    const pts=sr.vertices.map(v=>v===null?null:[px(N(v[0])),py(N(v[1]))]);
    // a hidden class breaks the polygon: one polyline per run of consecutive known vertices (a lone vertex is only its dot)
    const runs=[];let run=[];
    for(const p of [...pts,null]){if(p)run.push(p);else{if(run.length)runs.push(run);run=[];}}
    runs.filter(r=>r.length>=2).forEach((r,j)=>prims.push({t:'polyline',id:j?`polygon-s${s}~${j}`:`polygon-s${s}`,role:'polygon',cls:'poly'+s,points:r,data:{series:s},layer:50}));
    pts.forEach((p,k)=>{if(p)prims.push({t:'circle',id:`vertex-s${s}-${k}`,role:'point',cls:'dot',cx:p[0],cy:p[1],r:3.2,data:{series:s,vertex:k},layer:70});});
  }
  for(const mk of marks){ // a marked polygon point: a ring (tone 1) or a larger solid dot (tone 2) on its vertex
    const [cx,cy]=at(mk.series,mk.class+1);
    prims.push({t:'circle',id:`mark-s${mk.series}-c${mk.class}`,role:'point-mark',cls:mk.tone===1?'markRing':'markDisc',cx,cy,r:MARK_R[mk.tone],data:{series:mk.series,class:mk.class,tone:mk.tone},layer:65});
  }
  // value labels: the default place is centred above the bar top / polygon vertex; resolveValueLabels() moves a label only when that place touches a line or another label
  const ringed=(s,k)=>marks.some(x=>x.series===s&&x.class===k&&x.tone===1);
  const valueLabel=(id,owner,s,i,extra)=>{
    const v=m.series[s].values[i],[ax,ay]=at(s,i+1),gap=poly?(ringed(s,i)?MARK_R[1]+5.8:9):4;
    labels.push({...math(id,'value',owner,DISPLAY+qtex(P(v)),v,'center','bottom',ax,ay-gap,extra),place:{x:ax,y:ay,gap}});
  };
  if(m.showValues)for(const [i,k] of m.classes.entries()){
    const v=m.series[0].values[i];if(v===null||N(v)===0)continue;
    if(restored.includes(i)&&!m.showRestoredValues||(m.hideValues??[]).includes(i))continue; // the value of a restored bar, or of a class the plan hides, is what the problem asks for
    valueLabel(`value-${i}`,m.kind==='HISTOGRAM'&&!poly?`bar-s0-${i}`:`vertex-s0-${i+1}`,0,i,{value:v,class:i});
  }
  if(m.showEndValues)for(const k of [0,n+1]){ // the two zero-frequency end points of a polygon write their 0, placed like a value label
    const [ax,ay]=at(0,k),gap=9;
    labels.push({...math(`end-value-${k?'last':'first'}`,'end-value',`vertex-s0-${k}`,DISPLAY+'0','0','center','bottom',ax,ay-gap,{vertex:k}),place:{x:ax,y:ay,gap}});
  }
  for(const mk of marks)if(mk.showValue)valueLabel(`value-s${mk.series}-c${mk.class}`,`vertex-s${mk.series}-${mk.class+1}`,mk.series,mk.class,{value:m.series[mk.series].values[mk.class],class:mk.class,series:mk.series});
  // legend entries stand 30 apart; a font so large that two lines would touch (the frame grew, so the policy's font did) spaces them by its own line height
  const legendHeight=m.series.length>1?labelSize({kind:'TEXT',text:'수영'},fontPx).height:0,legendPitch=legendHeight<=30?30:Math.ceil(legendHeight)+1;
  if(m.series.length>1)for(const [s,sr] of m.series.entries()){
    const y=PT+14+s*legendPitch;
    prims.push(L(`legend-line-${s}`,'legend-line','legend'+s,TITLE_X,y,TITLE_X+20,y,{series:s}));
    labels.push(textLabel(`legend-${s}`,'legend',`legend-line-${s}`,sr.name,'start','middle',TITLE_X+27,y,{series:s}));
  }
  sums.forEach((sm,k)=>{ // a bracket under the axis labels from the left edge of class `from` to the right edge of class `to`; its sum is written beneath
    const yb=BASE+SUM_Y0+rowOf[k]*pitch,id=`class-sum-${k}`;
    if(sm.runs){ // a group of runs: one bracket per run, a stem from each down to one joining line, the sum written under the middle of it
      const spans=sm.runs.map(([a,b])=>({a,b,xl:px(N(m.boundaries[a]))+SUM_INSET,xr:px(N(m.boundaries[b+1]))-SUM_INSET}));
      spans.forEach((sp,j)=>prims.push({t:'polyline',id:`${id}-run-${j+1}`,role:'class-sum',cls:'sum'+sm.series,points:[[sp.xl,yb-SUM_ARM],[sp.xl,yb],[sp.xr,yb],[sp.xr,yb-SUM_ARM]],data:{series:sm.series,from:sp.a,to:sp.b,group:k,run:j+1},layer:50}));
      const xc=spans.map(sp=>(sp.xl+sp.xr)/2),yj=yb+SUM_JOIN_DROP;
      prims.push({t:'polyline',id:`${id}-join`,role:'class-sum-join',cls:'sum'+sm.series,points:[[xc[0],yb],[xc[0],yj],[xc.at(-1),yj],[xc.at(-1),yb]],data:{series:sm.series,from:sm.from,to:sm.to,group:k},layer:50});
      xc.slice(1,-1).forEach((x,j)=>prims.push(L(`${id}-stem-${j+2}`,'class-sum-stem','sum'+sm.series,x,yb,x,yj,{group:k,run:j+2},50)));
      if(sm.label!==null)labels.push(textLabel(`${id}-label`,'class-sum',`${id}-join`,sm.label+sm.unit,'center','top',(xc[0]+xc.at(-1))/2,yj+SUM_TEXT_GAP,{series:sm.series,from:sm.from,to:sm.to,group:k}));
      return;
    }
    const xl=px(N(m.boundaries[sm.from]))+SUM_INSET,xr=px(N(m.boundaries[sm.to+1]))-SUM_INSET;
    prims.push({t:'polyline',id,role:'class-sum',cls:'sum'+sm.series,points:[[xl,yb-SUM_ARM],[xl,yb],[xr,yb],[xr,yb-SUM_ARM]],data:{series:sm.series,from:sm.from,to:sm.to},layer:50});
    if(sm.label!==null)labels.push(textLabel(`${id}-label`,'class-sum',id,sm.label+sm.unit,'center','top',(xl+xr)/2,yb+SUM_TEXT_GAP,{series:sm.series,from:sm.from,to:sm.to}));
  });
  const newer=marks.length||sums.length||restored.length||tone2.length||(m.unknown??[]).length||m.showEndValues||m.series.some(sr=>sr.vertices.includes(null)); // a plan using none of the newer fields keeps its figure exactly
  return {size:{width:W+extraWidth,height:H},prims,labels,valueClearance:newer?2.5:0};
}
function stemSpec(m){
  const classes=m.classGroups??[],two=m.groups.length===2,PITCH=24,STEMW=48,PAD=14,HEAD_H=34,LBL=m.rankLabels?18:0,ROW_H=(classes.length?54:30)+LBL,RAISE=classes.length?10:0,X0=SAFE+6; // RAISE: leaves sit above the row middle so a class bracket and its count fit under them; LBL: room above each row for the order numbers of circled leaves
  const rowCy=ri=>top+HEAD_H+ROW_H*(ri+.5)-RAISE+LBL/2;
  const maxLeaves=Math.max(1,...m.groups.flatMap(g=>g.rows.map(r=>r.leaves.length)));
  const leafW=maxLeaves*PITCH+PAD,tableW=(two?2*leafW:leafW)+STEMW,top=SAFE+(m.title?34:0)+2;
  const rows=m.stems.length,trim=classes.some(k=>k.stem===m.stems.at(-1))?0:2*RAISE,bottom=top+HEAD_H+rows*ROW_H-trim,width=Math.max(Math.ceil(tableW+2*X0),230),x0=r6((width-tableW)/2);
  const prims=[],labels=[];
  prims.push(rect('table-frame','frame','frame',x0,top,tableW,bottom-top,{},20));
  prims.push(L('header-rule','rule','rule',x0,top+HEAD_H,x0+tableW,top+HEAD_H,{}));
  const sepL=two?x0+leafW:x0+STEMW,sepR=x0+leafW+STEMW;
  prims.push(L('stem-rule-1','rule','rule',sepL,top,sepL,bottom,{}));
  if(two)prims.push(L('stem-rule-2','rule','rule',sepR,top,sepR,bottom,{}));
  const stemCx=two?x0+leafW+STEMW/2:x0+STEMW/2;
  labels.push(textLabel('head-stem','header','table-frame','줄기','center','middle',stemCx,top+HEAD_H/2,{}));
  if(two){
    labels.push(textLabel('head-g0','header','table-frame',m.groups[0].name,'center','middle',x0+leafW/2,top+HEAD_H/2,{group:0}));
    labels.push(textLabel('head-g1','header','table-frame',m.groups[1].name,'center','middle',sepR+leafW/2,top+HEAD_H/2,{group:1}));
  }else labels.push(textLabel('head-leaf','header','table-frame','잎','center','middle',x0+STEMW+leafW/2,top+HEAD_H/2,{}));
  const leafX=(g,j)=>g===0&&two?x0+leafW-PAD-j*PITCH:(two?sepR:x0+STEMW)+PAD+j*PITCH;
  for(const [ri,s] of m.stems.entries()){
    const cy=rowCy(ri);
    labels.push(math(`stem-${s}`,'stem','table-frame',String(s),String(s),'center','middle',stemCx,cy,{value:String(s)}));
    for(const [gi,g] of m.groups.entries())g.rows[ri].leaves.forEach((leaf,j)=>{
      if(typeof leaf==='object')labels.push(math(`leaf-g${gi}-${s}-${j}`,'leaf','table-frame',leaf.symbol,leaf.symbol,'center','middle',leafX(gi,j),cy,{symbol:leaf.symbol,group:gi,stem:s,index:j}));
      else labels.push(math(`leaf-g${gi}-${s}-${j}`,'leaf','table-frame',String(leaf),String(leaf),'center','middle',leafX(gi,j),cy,{value:String(s*10+leaf),group:gi,stem:s,index:j}));
    });
  }
  for(const mk of m.marks){
    // the rank-th smallest leaf: walk the rows (ascending stems) until rank leaves have been passed; that row and place is where the circle goes
    let left=mk.rank,ri=0;
    while(left>m.groups[mk.group].rows[ri].leaves.length){left-=m.groups[mk.group].rows[ri].leaves.length;ri++;}
    const data=mk.symbol===undefined?{group:mk.group,rank:mk.rank,value:mk.value}:{group:mk.group,rank:mk.rank,symbol:mk.symbol};
    prims.push({t:'ellipse',id:`mark-g${mk.group}-r${mk.rank}`,role:'mark',cls:'mark',cx:r6(leafX(mk.group,left-1)),cy:r6(rowCy(ri)),rx:12,ry:13,data,layer:60});
    if(m.rankLabels){
      const order=m.rankLabels==='FROM_LARGEST'?m.groups[mk.group].n-mk.rank+1:mk.rank,id=`mark-g${mk.group}-r${mk.rank}`;
      labels.push(math(`${id}-order`,'rank-number',id,String(order),String(order),'center','bottom',leafX(mk.group,left-1),rowCy(ri)-13-2,{group:mk.group,rank:mk.rank,order}));
    }
  }
  for(const cl of classes){ // a bracket under the leaves of the class, its frequency centred below it
    const ri=m.stems.indexOf(cl.stem),xa=leafX(cl.group,cl.first),xb=leafX(cl.group,cl.last),xl=Math.min(xa,xb)-10,xr=Math.max(xa,xb)+10,yb=rowCy(ri)+17,id=`class-g${cl.group}-${cl.from}-${cl.to}`;
    prims.push({t:'polyline',id,role:'class-bracket',cls:cl.color?'classBracket'+cl.color:'rule',points:[[xl,yb-5],[xl,yb],[xr,yb],[xr,yb-5]],data:{group:cl.group,from:cl.from,to:cl.to,...(cl.color?{color:cl.color}:{})},layer:50});
    if(cl.label!==null)labels.push(math(`${id}-count`,'class-count',id,cl.label,cl.label,'center','top',(xl+xr)/2,yb+3,{group:cl.group,from:cl.from,to:cl.to,value:cl.label,...(cl.color?{color:cl.color}:{})}));
  }
  if(m.title)labels.push(textLabel('title','title','table-frame',m.title,'center','top',width/2,SAFE));
  labels.push(textLabel('key','key','table-frame',m.key.text,'end','top',x0+tableW,bottom+8,{}));
  return {size:{width,height:bottom+8+30+SAFE},prims,labels};
}
function boxSpec(m){
  const ROW=m.showValues?78:56,rows=m.series.length,top=18,axisY=top+rows*ROW+6,H=axisY+TICK+4+LABEL_BELOW+SAFE;
  const lo=N(m.ticks[0]),hi=N(m.ticks[m.ticks.length-1]),step=N(m.step),dLo=lo>0?lo-.8*step:lo,breakU=lo>0?lo-.45*step:null,dHi=hi+.6*step;
  const left=m.series.some(s=>s.name)?MAPL+8:MAPL-24,px=u=>r6(left+(u-dLo)/(dHi-dLo)*(MAPR-left));
  const prims=[],labels=[];
  prims.push(L('x-axis','axis','axis',px(dLo),axisY,ARROW_TIP-8,axisY,{axis:'x'}),{t:'polygon',id:'x-axis-arrow',role:'arrow',cls:'arrow',points:[[ARROW_TIP,axisY],[ARROW_TIP-9,axisY-4],[ARROW_TIP-9,axisY+4]],data:{},layer:30});
  if(breakU!==null)breakMark(prims,'x',px(breakU),axisY);
  for(const [i,t] of m.ticks.entries()){
    prims.push(L(`x-tick-${i}`,'x-tick','tick',px(N(t)),axisY,px(N(t)),axisY+TICK,{axis:'x',value:t}));
    labels.push(math(`x-tick-${i}-label`,'x-tick',`x-tick-${i}`,DISPLAY+qtex(P(t)),t,'center','top',px(N(t)),axisY+TICK+4,{value:t}));
  }
  if(m.xTitle)labels.push(textLabel('x-title','axis-title','x-axis',m.xTitle,'start','middle',TITLE_X,axisY));
  for(const [s,sr] of m.series.entries()){
    const cy=top+ROW*s+(m.showValues?22+(ROW-22)/2:ROW/2),f=Object.fromEntries(Object.entries(sr.five).map(([k,v])=>[k,px(N(v))]));
    prims.push(L(`whisker-s${s}-lo`,'whisker','whisker',f.min,cy,f.q1,cy,{series:s}),L(`whisker-s${s}-hi`,'whisker','whisker',f.q3,cy,f.max,cy,{series:s}));
    prims.push(L(`cap-s${s}-min`,'cap','whisker',f.min,cy-8,f.min,cy+8,{series:s}),L(`cap-s${s}-max`,'cap','whisker',f.max,cy-8,f.max,cy+8,{series:s}));
    prims.push(rect(`box-s${s}`,'box','box',f.q1,cy-14,f.q3-f.q1,28,{series:s},40));
    prims.push(L(`median-s${s}`,'median','median',f.median,cy-14,f.median,cy+14,{series:s},45));
    if(sr.name)labels.push(textLabel(`name-s${s}`,'series-name',`box-s${s}`,sr.name,'end','middle',left-10,cy,{series:s}));
    if(m.showValues)for(const k of ['min','q1','median','q3','max'])labels.push(math(`value-s${s}-${k}`,'value',`box-s${s}`,DISPLAY+qtex(P(sr.five[k])),sr.five[k],'center','bottom',f[k],cy-18,{series:s,key:k,value:sr.five[k]}));
  }
  return {size:{width:W,height:H},prims,labels};
}
// A scatter plot as a panel of a composite (G16): 420 units wide, laid out for the largest composite font (PANEL_FONT_PX), the x title under the numbers and a taller room for the y title above the axis.
const SC_PANEL={mapl:88,mapr:PANEL_W-SAFE-30,tip:PANEL_W-SAFE-4,top:76,plotH:220};
function scatterSpec(m,ctx){
  const compact=m.compact===true;
  const fontPx=compact?PANEL_FONT_PX:(ctx?.fontPx??DEFAULT_FONT_PX),xlo=N(m.xRange[0]),xhi=N(m.xRange[1]),ylo=N(m.yRange[0]),yhi=N(m.yRange[1]),xs=N(m.xStep),ys=N(m.yStep);
  const mapl=compact?SC_PANEL.mapl:MAPL,mapr=compact?SC_PANEL.mapr:MAPR,axisTop=compact?SC_PANEL.top:AXIS_TOP,tickRow=compact?Math.ceil(1.5*fontPx):LABEL_BELOW,titleRow=compact&&m.xTitle?Math.ceil(1.45*fontPx)+2:0;
  const dxLo=xlo>0?xlo-.8*xs:0,dxHi=xhi+.6*xs,dyLo=ylo>0?ylo-.8*ys:0,dyHi=yhi+.5*ys,PLOT_H=compact?SC_PANEL.plotH:250,PT=axisTop+18,BASE=PT+PLOT_H,H=BASE+TICK+4+tickRow+titleRow+SAFE;
  // Opt in to physical equality of one data unit, including the existing padded ranges.
  // Keep the legacy arithmetic path verbatim when absent/false (including SVG rounding).
  const unit=m.equalUnits===true?Math.min((mapr-mapl)/(dxHi-dxLo),PLOT_H/(dyHi-dyLo)):null;
  const px=unit===null?u=>r6(mapl+(u-dxLo)/(dxHi-dxLo)*(mapr-mapl)):u=>r6(mapl+(u-dxLo)*unit);
  const py=unit===null?v=>r6(BASE-(v-dyLo)/(dyHi-dyLo)*PLOT_H):v=>r6(BASE-(v-dyLo)*unit),yAxisPx=px(dxLo);
  const prims=[],labels=[];
  const ticks=(lo,hi,s)=>{const t=[];for(let k=Math.round(lo/s);k<=Math.round(hi/s);k++)t.push({v:k*s,k,idx:k-Math.round(lo/s)});return t;};
  const xt=ticks(xlo,xhi,xs),yt=ticks(ylo,yhi,ys);
  const xv=k=>qstr(qmul(Q(BigInt(k)),P(m.xStep))),yv=k=>qstr(qmul(Q(BigInt(k)),P(m.yStep)));
  if(m.grid){
    for(const t of xt)prims.push(L(`grid-x-${t.k}`,'grid','grid',px(t.v),py(ylo),px(t.v),py(yhi),{value:xv(t.k)},20));
    for(const t of yt)prims.push(L(`grid-y-${t.k}`,'grid','grid',px(xlo),py(t.v),px(xhi),py(t.v),{value:yv(t.k)},20));
  }
  arrows(prims,compact?{xStartPx:yAxisPx,yAxisPx,base:BASE,tipX:SC_PANEL.tip,tipY:axisTop}:{xStartPx:yAxisPx,yAxisPx,base:BASE});
  if(xlo>0)breakMark(prims,'x',px(xlo-.45*xs),BASE);
  if(ylo>0)breakMark(prims,'y',yAxisPx,py(ylo-.45*ys));
  for(const t of xt){
    if(Math.round(t.k)%m.labelEvery!==0)continue;
    prims.push(L(`x-tick-${t.k}`,'x-tick','tick',px(t.v),BASE,px(t.v),BASE+TICK,{axis:'x',value:xv(t.k)}));
    labels.push(math(`x-tick-${t.k}-label`,'x-tick',`x-tick-${t.k}`,DISPLAY+qtex(P(xv(t.k))),xv(t.k),'center','top',px(t.v),BASE+TICK+4,{value:xv(t.k)}));
  }
  for(const t of yt){
    if(Math.round(t.k)%m.labelEvery!==0)continue;
    prims.push(L(`y-tick-${t.k}`,'y-tick','tick',yAxisPx-TICK,py(t.v),yAxisPx,py(t.v),{axis:'y',value:yv(t.k)}));
    labels.push(math(`y-tick-${t.k}-label`,'y-tick',`y-tick-${t.k}`,DISPLAY+qtex(P(yv(t.k))),yv(t.k),'end','middle',yAxisPx-TICK-4,py(t.v),{value:yv(t.k)}));
  }
  if(xlo>0||ylo>0)labels.push(math('origin','origin','x-axis','O','O','end','top',yAxisPx-6,BASE+4));
  if(m.xTitle)labels.push(compact?textLabel('x-title','axis-title','x-axis',m.xTitle,'end','top',PANEL_W-SAFE,BASE+TICK+4+tickRow):textLabel('x-title','axis-title','x-axis',m.xTitle,'start','middle',TITLE_X,BASE));
  if(m.yTitle)labels.push(textLabel('y-title','axis-title','y-axis',m.yTitle,'center','bottom',yAxisPx,axisTop-4));
  if(m.diagonal){const t0=Math.max(xlo,ylo),t1=Math.min(xhi,yhi);prims.push(L('diagonal','diagonal','diagonal',px(t0),py(t0),px(t1),py(t1),{},35));}
  for(const [j,g] of (m.regions??[]).entries()){
    if(g.kind==='HALF_PLANE'){ // a half plane: the polygon the plotted range keeps (G16); a strict side (GT, LT) draws its boundary dotted
      const pts=g.polygon.map(([x,y])=>[px(N(x)),py(N(y))]),cx=pts.reduce((t,q)=>t+q[0],0)/pts.length,cy=pts.reduce((t,q)=>t+q[1],0)/pts.length;
      prims.push({t:'polygon',id:`region-${j}`,role:'scatter-region',cls:`region${g.tone}`,points:pts,data:{index:j,kind:'HALF_PLANE',a:g.a,b:g.b,c:g.c,side:g.side,tone:g.tone},layer:18});
      if(g.edge)prims.push(L(`region-${j}-edge`,'region-edge','guide',px(N(g.edge[0][0])),py(N(g.edge[0][1])),px(N(g.edge[1][0])),py(N(g.edge[1][1])),{index:j},36));
      if(g.markPoints)for(const i of g.inside)prims.push({t:'circle',id:`ring-${j}-${i}`,role:'point-ring',cls:'markRing',cx:px(N(m.points[i].x)),cy:py(N(m.points[i].y)),r:7.6,data:{region:j,point:i},layer:72});
      if(g.countLabel){
        const text=String(g.count)+(g.countUnit??'');
        labels.push({...(g.countUnit?textLabel(`region-${j}-count`,'count-value',`region-${j}`,text,'center','middle',cx,cy,{region:j,value:String(g.count)}):math(`region-${j}-count`,'count-value',`region-${j}`,DISPLAY+String(g.count),String(g.count),'center','middle',cx,cy,{region:j,value:String(g.count)})),place:{x:cx,y:cy,gap:4}});
      }
      continue;
    }
    const x0=px(N(g.xMin)),x1=px(N(g.xMax)),y0=py(N(g.yMax)),y1=py(N(g.yMin));
    prims.push(rect(`region-${j}`,'scatter-region',`region${g.tone}`,x0,y0,x1-x0,y1-y0,{index:j,xmin:g.xMin,xmax:g.xMax,ymin:g.yMin,ymax:g.yMax,tone:g.tone},18));
    if(g.markPoints)for(const i of g.inside)prims.push({t:'circle',id:`ring-${j}-${i}`,role:'point-ring',cls:'markRing',cx:px(N(m.points[i].x)),cy:py(N(m.points[i].y)),r:7.6,data:{region:j,point:i},layer:72});
    if(g.countLabel){
      const text=String(g.count)+(g.countUnit??''),at={x:x1-6,y:y0+6};
      labels.push({...(g.countUnit?textLabel(`region-${j}-count`,'count-value',`region-${j}`,text,'end','top',at.x,at.y,{region:j,value:String(g.count)}):math(`region-${j}-count`,'count-value',`region-${j}`,DISPLAY+String(g.count),String(g.count),'end','top',at.x,at.y,{region:j,value:String(g.count)})),place:{x:at.x,y:at.y,gap:4}});
    }
  }
  for(const [i,g] of (m.refLines??[]).entries()){
    if(g.type==='x=k'){const x=px(N(g.value));prims.push(L(`ref-${i}`,'ref-line','refline',x,py(ylo),x,py(yhi),{type:g.type,value:g.value},36));}
    else if(g.type==='y=k'){const y=py(N(g.value));prims.push(L(`ref-${i}`,'ref-line','refline',px(xlo),y,px(xhi),y,{type:g.type,value:g.value},36));}
    else if(g.type==='LINE'){ // ax+by=c cut by the plotted range (G16); its name stands at the upper end, stepping aside from dots and lines
      const [e0,e1]=[g.from,g.to].map(([x,y])=>[px(N(x)),py(N(y))]);
      prims.push(L(`ref-${i}`,'ref-line',g.style==='DASHED'?'reflineDash':'refline',e0[0],e0[1],e1[0],e1[1],{type:'LINE',a:g.a,b:g.b,c:g.c,style:g.style},36));
      if(g.label){const top=e0[1]<=e1[1]?e0:e1;labels.push({...math(`ref-${i}-label`,'ref-label',`ref-${i}`,DISPLAY+g.label,g.label,'center','bottom',top[0],top[1]-6,{value:g.label}),place:{x:top[0],y:top[1],gap:6}});}
    }
    else{const t0=Math.max(xlo,ylo),t1=Math.min(xhi,yhi);prims.push(L(`ref-${i}`,'ref-line','refline',px(t0),py(t0),px(t1),py(t1),{type:g.type},36));}
  }
  if(m.trendArrow){ // a thick arrow along the least-squares line of the points, from the left end to the right end; its head is a filled triangle
    const [e0,e1]=[m.trendArrow.from,m.trendArrow.to].map(([x,y])=>[px(N(x)),py(N(y))]),len=Math.hypot(e1[0]-e0[0],e1[1]-e0[1]),ux=(e1[0]-e0[0])/len,uy=(e1[1]-e0[1])/len;
    const bx=e1[0]-TREND_HEAD_LEN*ux,by=e1[1]-TREND_HEAD_LEN*uy;
    prims.push(L('trend-arrow','trend-arrow','trend',e0[0],e0[1],bx,by,{direction:m.trendArrow.direction},60));
    prims.push({t:'polygon',id:'trend-arrow-head',role:'trend-arrow-head',cls:'trendHead',points:[[e1[0],e1[1]],[bx-TREND_HEAD_HALF*uy,by+TREND_HEAD_HALF*ux],[bx+TREND_HEAD_HALF*uy,by-TREND_HEAD_HALF*ux]],data:{direction:m.trendArrow.direction},layer:60});
  }
  const colourOf=new Map();
  for(const g of m.pointGroups??[])for(const i of g.points)colourOf.set(i,g.color);
  (m.pointGroups??[]).forEach((g,j)=>{ // a group with a label stands in a legend at the top right
    if(!g.label)return;
    const y=PT+14+j*Math.ceil(1.5*fontPx);
    prims.push({t:'circle',id:`legend-${j}-dot`,role:'legend-dot',cls:'dot'+g.color,cx:TITLE_X+5,cy:y,r:GROUP_DOT_R,data:{group:j},layer:70});
    labels.push(textLabel(`legend-${j}-label`,'legend',`legend-${j}-dot`,g.label,'start','middle',TITLE_X+16,y,{group:j,value:g.label}));
  });
  m.points.forEach((p,i)=>{
    prims.push({t:'circle',id:`pt-${i}`,role:'point',cls:colourOf.has(i)?'dot'+colourOf.get(i):'dot',cx:px(N(p.x)),cy:py(N(p.y)),r:colourOf.has(i)?GROUP_DOT_R:3.6,data:{index:i},layer:70});
    if(p.name)labels.push(math(`pt-${i}-name`,'point-name',`pt-${i}`,p.name,p.name,'start','middle',px(N(p.x))+9,py(N(p.y)),{index:i,value:p.name}));
  });
  const legendRight=Math.max(0,...(m.pointGroups??[]).filter(g=>g.label).map(g=>TITLE_X+16+textWidth(g.label,fontPx)));
  const extraWidth=Math.max(m.xTitle?Math.max(0,Math.ceil(TITLE_X+textWidth(m.xTitle,fontPx)+SAFE)-W):0,legendRight?Math.max(0,Math.ceil(legendRight+SAFE)-W):0);   // an x title longer than the room right of the arrow widens the frame (E36); a title that fits leaves the figure as it was
  return {size:{width:compact?PANEL_W:W+extraWidth,height:H},prims,labels};
}
function diceSpec(m,ctx){
  const fontPx=ctx?.fontPx??DEFAULT_FONT_PX,CELL=m.cell==='PAIR'?54:40,cols=m.cols??[...Array(m.faces).keys()].map(i=>i+1),rows=m.rows??[...Array(m.faces).keys()].map(i=>i+1),nc=cols.length,nr=rows.length;
  // a variable written beside the table (a Hangul phrase) takes a band above the columns or left of the rows; letters stand in the corner
  const colText=typeof m.colLabel==='string',rowText=typeof m.rowLabel==='string',lineH=Math.ceil(1.5*fontPx);
  const x0=SAFE+14+(rowText?Math.ceil(textWidth(m.rowLabel,fontPx))+10:0),y0=SAFE+14+(colText?lineH+6:0),width=x0+(nc+1)*CELL+SAFE+14,height=y0+(nr+1)*CELL+SAFE+14;
  const colLetter=m.colLabel===undefined,rowLetter=m.rowLabel===undefined;
  const prims=[],labels=[];
  prims.push(rect('corner','head','head',x0,y0,CELL,CELL,{},40));
  if(colLetter||rowLetter)prims.push(L('corner-diagonal','rule','rule',x0,y0,x0+CELL,y0+CELL,{},41));
  if(colLetter)labels.push(math('corner-col','var','corner',m.colVar,m.colVar,'center','middle',x0+CELL*.72,y0+CELL*.3,{value:m.colVar,axis:'col'}));
  if(rowLetter)labels.push(math('corner-row','var','corner',m.rowVar,m.rowVar,'center','middle',x0+CELL*.28,y0+CELL*.7,{value:m.rowVar,axis:'row'}));
  if(colText)labels.push(textLabel('name-col','var-name','corner',m.colLabel,'center','bottom',x0+CELL+nc*CELL/2,y0-4,{value:m.colLabel,axis:'col'}));
  if(rowText)labels.push(textLabel('name-row','var-name','corner',m.rowLabel,'end','middle',x0-8,y0+CELL+nr*CELL/2,{value:m.rowLabel,axis:'row'}));
  for(let i=0;i<Math.max(nc,nr);i++){   // the column and the row head of one position together (the order a square table always drew them in)
    if(i<nc){const k=cols[i];prims.push(rect(`head-col-${k}`,'head','head',x0+(i+1)*CELL,y0,CELL,CELL,{axis:'col',value:k},40));}
    if(i<nr){const k=rows[i];prims.push(rect(`head-row-${k}`,'head','head',x0,y0+(i+1)*CELL,CELL,CELL,{axis:'row',value:k},40));}
    if(i<nc){const k=cols[i];labels.push(math(`head-col-${k}-label`,'head-value',`head-col-${k}`,String(k),String(k),'center','middle',x0+(i+1.5)*CELL,y0+CELL/2,{value:String(k),axis:'col'}));}
    if(i<nr){const k=rows[i];labels.push(math(`head-row-${k}-label`,'head-value',`head-row-${k}`,String(k),String(k),'center','middle',x0+CELL/2,y0+(i+1.5)*CELL,{value:String(k),axis:'row'}));}
  }
  for(const c of m.cells){
    const id=`cell-${c.col}-${c.row}`;
    const ci=cols.indexOf(c.col)+1,ri=rows.indexOf(c.row)+1;
    prims.push(rect(id,'cell',c.highlighted?(c.tone===2?'cellHi2':'cellHi'):'cell',x0+ci*CELL,y0+ri*CELL,CELL,CELL,{col:c.col,row:c.row,highlight:c.highlighted?(c.tone??1):0},40));
    if(c.text)labels.push(math(id+'-label','cell-value',id,c.text,c.text,'center','middle',x0+(ci+.5)*CELL,y0+(ri+.5)*CELL,{value:c.text,col:c.col,row:c.row}));
  }
  return {size:{width,height},prims,labels};
}
const SLOT_W=64,SLOT_H=52,SLOT_GAP=36;
function slotsSpec(m,ctx){
  const fontPx=ctx?.fontPx??DEFAULT_FONT_PX,n=m.slots.length,titled=m.slots.some(slot=>slot.title!==null),titleH=titled?Math.ceil(1.5*fontPx)+6:0;
  const x0=SAFE+14,y0=SAFE+14+titleH,width=2*x0+n*SLOT_W+(n-1)*SLOT_GAP,height=y0+SLOT_H+SAFE+14,cy=y0+SLOT_H/2;
  const prims=[],labels=[];
  for(const slot of m.slots){
    const id=`slot-${slot.index}`,x=x0+slot.index*(SLOT_W+SLOT_GAP);
    prims.push(rect(id,'slot',slot.kind==='FIXED'?'slotFixed':'slotCount',x,y0,SLOT_W,SLOT_H,{index:slot.index,kind:slot.kind},40));
    labels.push(math(`${id}-label`,'slot-value',id,slot.text,slot.text,'center','middle',x+SLOT_W/2,cy,{value:slot.text,index:slot.index}));
    if(slot.title!==null)labels.push(/^[A-Za-z0-9]{1,3}$/.test(slot.title)
      ?math(`${id}-title`,'slot-title',id,slot.title,slot.title,'center','bottom',x+SLOT_W/2,y0-6,{value:slot.title,index:slot.index})
      :{...textLabel(`${id}-title`,'slot-title',id,slot.title,'center','bottom',x+SLOT_W/2,y0-6,{value:slot.title,index:slot.index}),weight:'MATH'});
    const next=m.slots[slot.index+1];
    if(next&&slot.kind==='COUNT'&&next.kind==='COUNT')labels.push(math(`slot-sign-${slot.index}`,'slot-sign',id,m.join==='PLUS'?'+':'\\times',m.join==='PLUS'?'+':'×','center','middle',x+SLOT_W+SLOT_GAP/2,cy,{index:slot.index}));
  }
  return {size:{width,height},prims,labels};
}
const TREE_COLW=150,TREE_ROW=68,TREE_X0=44,TREE_TOP=58;
// A node name of up to 6 characters is one line as it always was. A longer name (up to 14 characters) is one line when it is no wider than 6 em, else two lines broken at a space, each no wider than
// 6 em; anything wider is refused (STAT_TREE_LABEL_TOO_WIDE). A tree with such a longer name also spaces its columns and rows by the measured label sizes; every other tree keeps the constants above.
const TREE_LABEL_MAX_EM=6,TREE_SHORT_NAME=6,TREE_BRANCH_ROOM=72;
const nodeWeight=m=>m.labelWeight==='MATH'?{weight:'MATH'}:{};
function nodeFragment(typeset,identity,label,fontPx){
  const base={id:label.id,owner:label.owner,factRole:'DERIVED_INTERMEDIATE',fontPx,panelId:'stat-chart',kind:'TEXT',text:label.text,...(label.weight==='MATH'?{weight:'MATH'}:{})};
  const one=typeset(base,identity);
  if(label.text.length<=TREE_SHORT_NAME||one.intrinsic.width<=TREE_LABEL_MAX_EM*fontPx+1e-6)return one;
  const wrapped=wrapTextFragment(typeset,{id:label.id,owner:label.owner,text:label.text},identity,fontPx,2,{panelId:'stat-chart',factRole:'DERIVED_INTERMEDIATE',typesetExtra:label.weight==='MATH'?{weight:'MATH'}:{}});
  if(!wrapped||wrapped.intrinsic.width>TREE_LABEL_MAX_EM*fontPx+1e-6)throw new Stop('STAT_TREE_LABEL_TOO_WIDE',{labelId:label.id});
  return wrapped;
}
/** The drawn size of every named node of a tree at the policy font ({width,height}; a node without a name is a dot). */
function treeNodeSizes(m,fontPx){
  const sizes=new Map();
  for(const n of m.nodes){
    if(n.label===null){sizes.set(n.id,{width:8,height:8});continue;}
    if(/^[A-Za-z0-9]{1,3}$/.test(n.label)){const s=labelSize({kind:'MATH',tex:n.label},fontPx);sizes.set(n.id,{width:s.width,height:s.height});continue;}
    measureTypeset??=typesetter();
    try{const f=nodeFragment(measureTypeset,MEASURE_IDENTITY,{id:'measure',owner:'measure',text:n.label,...nodeWeight(m)},fontPx);sizes.set(n.id,{width:f.intrinsic.width,height:f.intrinsic.height});}
    catch(error){const s=labelSize({kind:'TEXT',text:n.label,...nodeWeight(m)},fontPx);sizes.set(n.id,{width:s.width,height:s.height});}   // refused later by composing with its own code
  }
  return sizes;
}
const treeHasLongName=m=>m.nodes.some(n=>n.label!==null&&n.label.length>TREE_SHORT_NAME);
/** Column pitch and the least row pitch of a tree: the constants, unless the tree has a name longer than 6 characters. */
function treePitch(m,fontPx){
  if(!treeHasLongName(m))return {colw:TREE_COLW,rowMin:0};
  const sizes=treeNodeSizes(m,fontPx),wide=[],tall=[];
  for(const n of m.nodes){const s=sizes.get(n.id);wide[n.depth]=Math.max(wide[n.depth]??0,s.width);tall.push(s.height);}
  let colw=TREE_COLW;
  for(let d=0;d+1<wide.length;d++)colw=Math.max(colw,Math.ceil((wide[d]+wide[d+1])/2+TREE_BRANCH_ROOM));
  return {colw,rowMin:Math.ceil(Math.max(...tall)+14)};
}
// A tree that uses the E34 marks (highlighted paths, a path column) spaces its leaves wider, and wider still with a larger font, so that the stacked fractions of neighbouring branches keep apart.
const treeRow=(m,fontPx,scale=1)=>Math.ceil(scale*Math.max(treeRowBase(m,fontPx),treePitch(m,fontPx).rowMin));
const treeRowBase=(m,fontPx)=>m.leafLayout==='COMPACT'?Math.ceil(48*Math.max(1,fontPx/20)):m.pathColumn||m.highlightLeaves?Math.ceil(TREE_ROW*1.15*Math.max(1,fontPx/20)):TREE_ROW;
function treeCenters(m,rowH,colw,top,left){
  const byId=new Map(m.nodes.map(n=>[n.id,n])),pos=new Map();let leaf=0;
  const place=id=>{const n=byId.get(id);if(!n.children.length){pos.set(id,top+rowH*leaf++);return;}n.children.forEach(place);pos.set(id,(pos.get(n.children[0])+pos.get(n.children[n.children.length-1]))/2);};
  place('n0');
  return new Map(m.nodes.map(n=>[n.id,{x:r6(left+n.depth*colw),y:r6(pos.get(n.id))}]));
}
function treeSpec(m,ctx){
  const fontPx=ctx?.fontPx??DEFAULT_FONT_PX;
  const nodeSizes=treeNodeSizes(m,fontPx);
  const rowH=treeRow(m,fontPx,ctx?.rowScale??1),{colw}=treePitch(m,fontPx),top=TREE_TOP+(ctx?.roomPad??0);
  const left=Math.ceil(Math.max(TREE_X0,...m.nodes.map(n=>SAFE+nodeSizes.get(n.id).width/2-n.depth*colw)));
  const c=treeCenters(m,rowH,colw,top,left),leaves=m.leaves.length,width0=left+m.maxDepth*colw+(m.showPathProbability?190:80),height=top*2+(leaves-1)*rowH;   // roomPad: the label-room MARGIN step (label-room.mjs); absent for a figure that fits
  const labels=[],prims=[],byIdNode=new Map(m.nodes.map(n=>[n.id,n])),lit=new Set(m.highlightLeaves??[]),litBranch=new Set();
  const branchColors=new Map();   // branch (by its child node) -> the colours of the highlighted leaves below it ('' for a leaf without a colour)
  for(const id of lit)for(let cur=byIdNode.get(id);cur&&cur.parent!==null;cur=byIdNode.get(cur.parent)){litBranch.add(cur.id);if(!branchColors.has(cur.id))branchColors.set(cur.id,new Set());branchColors.get(cur.id).add(m.highlightColors?.[id]??'');}
  const branchColor=id=>{const set=branchColors.get(id);return set&&set.size===1&&[...set][0]!==''?[...set][0]:null;};
  const pathTex=n=>{const chain=[];for(let id=n.id;id;id=byIdNode.get(id).parent)chain.unshift(byIdNode.get(id));return DISPLAY+chain.slice(1).map(x=>qfrac(P(x.p))).join('\\times ')+'='+qfrac(P(n.path));};
  // a frame too narrow for a leaf's label and its path probability (a product of three fractions is wide) grows to hold them
  let need=0;
  // a name wider than the standard frame's right end (a large policy font, a long name) grows the frame to hold it: a tree whose names fit keeps its frame
  for(const n of m.nodes)need=Math.max(need,left+n.depth*colw+nodeSizes.get(n.id).width/2+SAFE);
  if(m.showPathProbability){
    const longTree=treeHasLongName(m),leafNodes=m.nodes.filter(x=>!x.children.length),nodeWidth=n=>n.label===null?0:longTree?nodeSizes.get(n.id).width:labelSize(/^[A-Za-z0-9]{1,3}$/.test(n.label)?{kind:'MATH',tex:n.label}:{kind:'TEXT',text:n.label},fontPx).width;
    const pathWidth=n=>labelSize({kind:'MATH',tex:pathTex(n)},fontPx).width;
    if(m.pathColumn)need=Math.max(need,Math.max(...leafNodes.map(n=>left+n.depth*colw+nodeWidth(n)/2))+16+Math.max(...leafNodes.map(pathWidth))+SAFE);
    else for(const n of leafNodes)need=Math.max(need,left+n.depth*colw+nodeWidth(n)/2+16+pathWidth(n)+SAFE);
  }
  const width=Math.max(width0,Math.ceil(need));
  for(const n of m.nodes){
    const p=c.get(n.id);
    if(n.label!==null){
      const asMath=/^[A-Za-z0-9]{1,3}$/.test(n.label);
      labels.push(asMath?math(`node-${n.id}`,'node',n.id,n.label,n.label,'center','middle',p.x,p.y,{node:n.id,cx:p.x,cy:p.y,value:n.label}):{...textLabel(`node-${n.id}`,'node',n.id,n.label,'center','middle',p.x,p.y,{node:n.id,cx:p.x,cy:p.y,value:n.label}),...(m.labelWeight==='MATH'?{weight:'MATH'}:{})});
    }else prims.push({t:'circle',id:`node-${n.id}`,role:'point',cls:'dot',cx:p.x,cy:p.y,r:4,data:{node:n.id},layer:70});
    if(lit.has(n.id))prims.push({t:'ellipse',id:`leaf-ring-${n.id}`,role:'leaf-ring',cls:'markRing'+(m.highlightColors?.[n.id]??''),cx:p.x,cy:p.y,rx:9,ry:9,data:{leaf:n.id},layer:65});
    if(n.parent!==null){
      prims.push({t:'branch',id:`branch-${n.id}`,role:'branch',cls:litBranch.has(n.id)?'branchHi'+(branchColor(n.id)??''):'branch',parent:n.parent,child:n.id,data:{parent:n.parent,child:n.id,...(litBranch.has(n.id)?{highlight:1}:{})},layer:30});
      if(m.hasProbabilities)labels.push({id:`branch-${n.id}-p`,role:'branch-probability',owner:`branch-${n.id}`,kind:'MATH',tex:DISPLAY+qfrac(P(n.p)),plain:n.p,anchor:{x:0,y:0,ax:'center',ay:'middle'},extra:{value:n.p,child:n.id},placement:'branch'});
    }
    if(!n.children.length&&m.showPathProbability){
      labels.push({id:`path-${n.id}`,role:'path-probability',owner:`node-${n.id}`,kind:'MATH',tex:pathTex(n),plain:n.path,anchor:{x:0,y:0,ax:'start',ay:'middle'},extra:{value:n.path,leaf:n.id},placement:'leaf'});
    }
  }
  return {size:{width,height},prims,labels,centers:Object.fromEntries([...c.entries()]),tree:true,...(m.pathColumn?{pathColumn:true}:{})};
}
// The dot plot: the line along the bottom (a break mark where the plan cuts it), a labelled tick every `step`, a short tick at every other integer, and the dots: the first one
// DOT_FIRST above the line, the others one pitch (a diameter and DOT_GAP) apart; the dot radius follows the length of a unit so that neighbours never touch.
const DOT_FIRST=7,DOT_GAP=1.5,DOT_MAX_R=5.5,DOT_MINOR=3;
function dotSpec(m,ctx){
  const compact=m.compact===true,geo=compact?DOT_GEO_PANEL:DOT_GEO;
  const fontPx=compact?PANEL_FONT_PX:(ctx?.fontPx??DEFAULT_FONT_PX),segs=m.segments,gap=dotGapPx(segs,geo);
  const unit=dotUnitPx(segs,geo),r=r6(Math.min(DOT_MAX_R,.45*unit)),pitch=2*r+DOT_GAP;
  const stackH=DOT_FIRST+m.maxStack*pitch+10;
  const mk=m.marks??{},lineMarks=[['mean-line','meanLine','meanLine'],['median-line','medianLine','medianLine']].filter(([,key])=>mk[key]);
  // room for what the marks add above the tallest stack: a row of deviations and a row for the names of the lines
  const devH=mk.deviations?Math.ceil(1.45*fontPx)+4:0,nameRow=lineMarks.length?Math.ceil(1.45*fontPx)+6:0;
  const px=v=>{const k=segs.findIndex(g=>v>=g.lo&&v<=g.hi);return r6(geo.mapl+(k?(segs[0].hi-segs[0].lo)*unit+gap:0)+(v-segs[k].lo)*unit);};
  // a panel has no room right of the arrow: its x title stands under the tick numbers, at the right end
  const tickRow=compact?Math.ceil(1.5*fontPx):LABEL_BELOW,titleRow=compact&&m.xTitle?Math.ceil(1.45*fontPx)+2:0;
  const BASE=r6(SAFE+20+stackH+devH+nameRow),H=Math.ceil(BASE+TICK+4+tickRow+titleRow+SAFE);
  const right=m.xTitle&&!compact?TITLE_X+textWidth(m.xTitle,fontPx):0,extraWidth=compact?0:Math.max(0,Math.ceil(right+SAFE)-W);
  const prims=[],labels=[];
  arrows(prims,{xStartPx:SAFE+14,yAxisPx:null,base:BASE,tipX:geo.tip});
  if(segs.length>1)breakMark(prims,'x',r6((px(segs[0].hi)+px(segs[1].lo))/2),BASE);
  for(const g of segs)for(let v=g.lo;v<=g.hi;v++){
    const x=px(v);
    if(v%m.step===0){
      prims.push(L(`x-tick-${v}`,'x-tick','tick',x,BASE,x,BASE+TICK,{axis:'x',value:String(v)}));
      labels.push(math(`x-tick-${v}-label`,'x-tick',`x-tick-${v}`,DISPLAY+String(v),String(v),'center','top',x,BASE+TICK+4,{value:String(v)}));
    }else prims.push(L(`x-minor-${v}`,'x-minor','tick',x,BASE,x,BASE+DOT_MINOR,{axis:'x',value:String(v)}));
  }
  const hi=new Map((mk.highlight??[]).map(h=>[h.value,h]));
  for(const p of m.points)for(let j=0;j<p.count;j++){const h=hi.get(p.value);prims.push({t:'circle',id:`dot-${p.value}-${j+1}`,role:'dot',cls:h&&j<h.count?'dot'+h.color:'dot',cx:px(Number(p.value)),cy:r6(BASE-DOT_FIRST-r-j*pitch),r,data:{value:p.value,index:j+1},layer:70});}
  // the dashed lines at the mean / median reach from the number line to a row above the stacks (and the deviations); the name stands over the line's top
  const lineTop=BASE-stackH-devH;
  // one line: its name centred over it; two lines whose names would run into each other: the left one's name ends at its line and the right one's starts at its line, so no line crosses a name
  const lx=lineMarks.map(([,key])=>px(N(mk[key].value)));
  const close=lineMarks.length===2&&Math.abs(lx[0]-lx[1])<(textWidth(mk[lineMarks[0][1]].label,fontPx)+textWidth(mk[lineMarks[1][1]].label,fontPx))/2+8;
  const leftFirst=lx[0]<=lx[1],mid=lineMarks.length===2?(lx[0]+lx[1])/2:0;
  lineMarks.forEach(([id,key,cls],i)=>{
    const e=mk[key],x=lx[i],top=r6(lineTop);
    prims.push(L(id,id,cls,x,BASE,x,top,{value:e.value},35));
    const isLeft=leftFirst?i===0:i===1;
    labels.push(close?(isLeft?textLabel(id+'-label','mark-label',id,e.label,'end','bottom',Math.min(x+2,mid-1),top-2,{value:e.value}):textLabel(id+'-label','mark-label',id,e.label,'start','bottom',Math.max(x-2,mid+1),top-2,{value:e.value}))
      :textLabel(id+'-label','mark-label',id,e.label,'center','bottom',x,top-2,{value:e.value}));
  });
  // deviations (value - mean) over their columns; a label that would touch a dot or a line steps aside (resolveValueLabels)
  for(const d of mk.deviations??[]){
    const p=m.points.find(q=>q.value===d.value),x=px(Number(d.value)),topY=r6(BASE-DOT_FIRST-2*r-(p.count-1)*pitch);
    labels.push({...math(`dev-${d.value}`,'deviation',`dot-${d.value}-${p.count}`,DISPLAY+d.tex,d.deviation,'center','bottom',x,topY-3,{value:d.deviation,column:d.value}),place:{x,y:topY,gap:3}});
  }
  if(m.xTitle)labels.push(compact?textLabel('x-title','axis-title','x-axis',m.xTitle,'end','top',PANEL_W-SAFE,BASE+TICK+4+tickRow):textLabel('x-title','axis-title','x-axis',m.xTitle,'start','middle',TITLE_X,BASE));
  return {size:{width:compact?PANEL_W:W+extraWidth,height:H},prims,labels};
}
// Normal curves (E36): the x axis along the bottom, the window the curves' mean ± span·sd (a framed curve: ± span, in σ units), each curve a polyline of the exact density (the tallest, the one with the
// smallest sd, NORM_PEAK high; the others in the ratio of their sds), a labelled tick at every marked position, the shaded areas as polygons that end in vertical edges at their two positions (a tail
// runs to the window end), dotted guides at the means and at symmetric pairs. Area labels and curve names are placed after typesetting (resolveNormal): inside their area when it fits, else outside
// with a leader line that ends in a dot inside the area.
const DOT_ROOM=4.3,MIN_ROOM=1.5,FINE_ROOM=1.05;   // a leader's dot keeps DOT_ROOM px from its area's outline (the observer asks for 4); a thin tail may go down to MIN_ROOM
const polygonRoom=(pt,ring)=>{ // the distance from a point to the outline of a polygon, negative outside it
  let best=Infinity,inside=false;
  for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length];
    best=Math.min(best,pointSegDist(pt,a,b));
    if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<a[0]+(pt[1]-a[1])*(b[0]-a[0])/(b[1]-a[1]))inside=!inside;
  }
  return inside?best:-best;
};
const LEADER_GAP=2,NAME_GAP=10,LABEL_APART=8; // a curve name keeps NAME_GAP px from the other labels so that it is not read as part of an area label
const NORM_XL=44,NORM_XR=490,NORM_TIP=512,NORM_XR_NARROW=482,NORM_TIP_NARROW=500,NORM_PEAK=140,NORM_PEAK_TALL=260,NORM_TOP=58,NORM_STEP_MAX=2,NORM_STEP_MIN=0.5,NORM_Z_ROW=1.5;
// A labelled tail beyond about 3 sd is under 2 px high at the usual bell height: no value label or leader dot fits in it (the observer asks the dot for 1 px of room). Such a figure (and only such a figure)
// draws its tallest curve NORM_PEAK_TALL high instead of NORM_PEAK, so the tail is high enough to point into. The choice depends on the model alone, so the measured size and the drawing agree.
const STD_NORMAL_NAME=/^(?:[Zz](?:\(0,1\))?|N\(0,1\))$/;   // the ways a curve is named as the standard normal variable (spaces removed)
const NORM_THIN_TAIL=1.7,NORM_TICK_APART=5;   // tick numbers nearer than this (px) to each other stand in two rows: nearer than that they read as one number (65 and 67.6 as 6567.6); further apart they stay in one row as they always were
function normalPeakOf(m){
  const sdOf=c=>m.framed?(c.sdScale===undefined?1:N(c.sdScale)):N(c.sd),meanOf=c=>m.framed?0:N(c.mean),sdMin=Math.min(...m.curves.map(sdOf)),byId=new Map(m.curves.map(c=>[c.id,c]));
  for(const s of m.shades){
    if(s.label===null||(s.from!==null&&s.to!==null))continue;
    const c=byId.get(s.curve),u=N(s.from===null?s.to:s.from),z=(u-meanOf(c))/sdOf(c);
    if(NORM_PEAK*sdMin/sdOf(c)*Math.exp(-z*z/2)<NORM_THIN_TAIL)return NORM_PEAK_TALL;
  }
  return NORM_PEAK;
}
function normalSpec(m,ctx){
  const fontPx=ctx?.fontPx??DEFAULT_FONT_PX,PEAK=normalPeakOf(m),BASE=NORM_TOP+PEAK;
  // The axis runs to NORM_XR (arrow tip NORM_TIP) as it always did. Only when the axis name (and the z of a z row) would not fit between the tip and the safe margin at this font does it stop
  // 8 and 12 units sooner (NORM_XR_NARROW, NORM_TIP_NARROW): a figure whose name fits is drawn exactly as before.
  const titleW=Math.max(labelSize({kind:'MATH',tex:m.xLabel},fontPx).width,m.zAxis?labelSize({kind:'MATH',tex:'z'},fontPx).width:0);
  const narrow=NORM_TIP+8+titleW>W-SAFE,NORM_XR_=narrow?NORM_XR_NARROW:NORM_XR,NORM_TIP_=narrow?NORM_TIP_NARROW:NORM_TIP;
  const lo=N(m.window.lo),hi=N(m.window.hi),scale=(NORM_XR_-NORM_XL)/(hi-lo);
  const px=u=>r6(NORM_XL+(u-lo)*scale);
  const sdOf=c=>m.framed?(c.sdScale===undefined?1:N(c.sdScale)):N(c.sd),meanOf=c=>m.framed?0:N(c.mean),sdMin=Math.min(...m.curves.map(sdOf));
  const byId=new Map(m.curves.map(c=>[c.id,c])),hOf=c=>PEAK*sdMin/sdOf(c);
  const yOf=(c,u)=>r6(BASE-hOf(c)*Math.exp(-(((u-meanOf(c))/sdOf(c))**2)/2));
  const prims=[],labels=[];
  arrows(prims,{xStartPx:NORM_XL-20,yAxisPx:null,base:BASE,tipX:NORM_TIP_});
  // the curves
  const pts=new Map();
  for(const c of m.curves){
    const dx=Math.min(NORM_STEP_MAX,Math.max(NORM_STEP_MIN,sdOf(c)*scale/10)),n=Math.ceil((NORM_XR_-NORM_XL)/dx),list=[];
    for(let k=0;k<=n;k++){const x=r6(NORM_XL+(NORM_XR_-NORM_XL)*k/n);list.push([x,yOf(c,lo+(x-NORM_XL)/scale)]);}
    pts.set(c.id,list);
  }
  const topOf=(id,x)=>{ // the curve's height at pixel x by its own vertices
    const list=pts.get(id);let a=0,b=list.length-1;
    while(b-a>1){const mid=(a+b)>>1;if(list[mid][0]<=x)a=mid;else b=mid;}
    const [x0,y0]=list[a],[x1,y1]=list[b];return x1===x0?y0:y0+(y1-y0)*(x-x0)/(x1-x0);
  };
  // shaded areas first (under everything)
  const regions=[];
  for(const [j,s] of m.shades.entries()){
    const c=byId.get(s.curve),ua=s.from===null?null:N(s.from),ub=s.to===null?null:N(s.to);
    const xa=ua===null?NORM_XL:px(ua),xb=ub===null?NORM_XR_:px(ub);
    const ya=ua===null?null:yOf(c,ua),yb=ub===null?null:yOf(c,ub);
    const inner=pts.get(c.id).filter(([x])=>x>xa&&x<xb),top=[];
    if(ua===null)top.push(...pts.get(c.id).filter(([x])=>x<=xa));else top.push([xa,ya]);
    top.push(...inner);
    if(ub===null)top.push(...pts.get(c.id).filter(([x])=>x>=xb));else top.push([xb,yb]);
    const poly=[[xa,BASE],...top,[xb,BASE]];
    prims.push({t:'polygon',id:`shade-${j}`,role:'shade',cls:`shade${s.color??s.tone}`,points:poly,data:s.color===undefined?{curve:c.id,tone:s.tone}:{curve:c.id,color:s.color},layer:24});
    if(ua!==null)prims.push(L(`edge-${j}-from`,'shade-edge','rule',xa,BASE,xa,ya,{shade:j},32));
    if(ub!==null)prims.push(L(`edge-${j}-to`,'shade-edge','rule',xb,BASE,xb,yb,{shade:j},32));
    // the weighted middle of the area: where a label is most welcome
    let wsum=0,xsum=0;for(const [x,y] of top){const h=BASE-y;wsum+=h;xsum+=x*h;}
    regions.push({shade:j,curve:c.id,xa,xb,top,pref:r6(xsum/wsum)});
  }
  // guides: the means, the symmetric pairs
  for(const c of m.curves)if(c.meanLine){const x=px(meanOf(c));prims.push(L(`mean-${c.id}`,'mean-line','guide',x,BASE,x,yOf(c,meanOf(c)),{curve:c.id},28));}
  for(const [s,sy] of m.symmetry.entries()){
    const c=byId.get(sy.curve),[ua,ub]=sy.pair.map(N),xa=px(ua),xb=px(ub),y=yOf(c,ua);
    prims.push(L(`sym-${s}-a`,'symmetry','guide',xa,BASE,xa,y,{curve:c.id,side:'a'},28),L(`sym-${s}-b`,'symmetry','guide',xb,BASE,xb,yOf(c,ub),{curve:c.id,side:'b'},28),L(`sym-${s}-bar`,'symmetry','guide',xa,y,xb,y,{curve:c.id},28));
  }
  for(const [i,c] of m.curves.entries())prims.push({t:'polyline',id:`curve-${c.id}`,role:'curve',cls:`ncurve${i}`,points:pts.get(c.id),data:{curve:c.id,mean:c.mean,sd:c.sd},layer:45});
  // ticks and their labels (and the z row)
  // Ticks so close that their numbers would touch (marks one unit apart on a window of 16 units, two-digit numbers at the Archive font) take two rows: every second label, in the order along the axis,
  // stands one row lower under its own tick. Only a figure whose labels are nearer than NORM_TICK_APART in one row does this, and the decision follows the font, like the size.
  const rowH=Math.ceil(fontPx*NORM_Z_ROW);
  const roomOn=ctx?.room==="MARGIN"||ctx?.room==="BEST";   // label-room MARGIN step: the rows below the axis follow the real height of their labels (a stacked fraction is taller than one text row)
  const byPos=m.ticks.map(t=>{const size=labelSize({kind:'MATH',tex:t.tex},fontPx);return {t,x:px(N(t.pos)),w:size.width,h:size.height};}).sort((a,b)=>a.x-b.x);
  // a number stands in the first row when it is NORM_TICK_APART or more clear of the last number of that row, otherwise one row lower (so a narrow number between two wide ones, 0 between -0.3 and 0.3, does not leave its neighbours touching)
  const lowerRow=new Set();let right0=-Infinity;
  for(const e of byPos){const left=e.x-e.w/2,right=e.x+e.w/2;if(left-right0>=NORM_TICK_APART){right0=right;}else{lowerRow.add(e.t.index);}}
  const stagger=lowerRow.size>0;
  const lowerStep=Math.ceil(Math.max(...byPos.map(e=>e.h)))+6,xRowH=roomOn?Math.max(rowH,Math.ceil(Math.max(...byPos.map(e=>e.h)))+4):rowH,zy=BASE+TICK+4+(stagger?lowerStep:0)+xRowH;
  for(const t of m.ticks){
    const x=px(N(t.pos));
    prims.push(L(`x-tick-${t.index}`,'x-tick','tick',x,BASE,x,BASE+TICK,{axis:'x',index:t.index}));
    labels.push(math(`x-tick-${t.index}-label`,'x-tick',`x-tick-${t.index}`,t.tex,t.text,'center','top',x,BASE+TICK+4+(lowerRow.has(t.index)?lowerStep:0),{value:t.text}));
    if(m.zAxis&&!t.hideZ)labels.push(math(`z-tick-${t.index}-label`,'z-tick',`x-tick-${t.index}`,DISPLAY+qtex(P(t.z)),t.z,'center','top',x,zy,{value:t.z}));
  }
  labels.push(math('x-label','axis-title','x-axis',m.xLabel,m.xLabel,'start','middle',NORM_TIP_+8,BASE,{value:m.xLabel}));
  if(m.zAxis)labels.push(math('z-label','axis-title','z-row','z','z','start','top',NORM_TIP_+8,zy,{value:'z'}));
  // labels placed after typesetting
  for(const c of m.curves)if(c.label!==null){
    const hangul=/[가-힣]/.test(c.label);
    labels.push({...(hangul?textLabel(`curve-${c.id}-name`,'curve-name',`curve-${c.id}`,c.label,'start','top',0,0,{curve:c.id,value:c.label}):math(`curve-${c.id}-name`,'curve-name',`curve-${c.id}`,DISPLAY+normalTeX(c.label),c.label,'start','top',0,0,{curve:c.id,value:c.label})),placement:'curve'});
  }
  for(const [j,s] of m.shades.entries())if(s.label!==null)labels.push({...math(`area-${j}`,'area-value',`shade-${j}`,DISPLAY+normalTeX(s.label),s.label,'start','top',0,0,{shade:j,value:s.label}),placement:'area',...(s.labelPlacement==='LEADER'||ctx?.room==='LEADER'?{leader:true}:{})});
  const zRowH=roomOn&&m.zAxis?Math.max(rowH,...m.ticks.filter(t=>!t.hideZ).map(t=>Math.ceil(labelSize({kind:"MATH",tex:DISPLAY+qtex(P(t.z))},fontPx).height)+2)):rowH;
  const H=Math.ceil((m.zAxis?zy:BASE+TICK+4+(stagger?lowerStep:0))+(m.zAxis?zRowH:xRowH)+SAFE+(ctx?.roomPad??0));
  return {size:{width:W,height:H},prims,labels,normal:{base:BASE,curves:m.curves.map(c=>({id:c.id,peak:[px(meanOf(c)),yOf(c,meanOf(c))],right:[px(meanOf(c)+1.2*sdOf(c)),yOf(c,meanOf(c)+1.2*sdOf(c))],left:[px(meanOf(c)-1.2*sdOf(c)),yOf(c,meanOf(c)-1.2*sdOf(c))]})),regions}};
}
// Three cells across, then two: 720 by 500 units. A cell always carries its own axes and circled option number.
function sparseOutlineBarsSpec(m){
  const prims=[],labels=[],mx=N(m.max),cellW=240,cellH=250;
  for(let i=0;i<5;i++){
    const ox=(i%3)*cellW,oy=Math.floor(i/3)*cellH,base=oy+180,x0=ox+65;
    prims.push(L(`sparse-x-${i}`,'sparse-axis','axis',x0,base,ox+214,base,{panel:i,axis:'x'}));
    prims.push(L(`sparse-y-${i}`,'sparse-axis','axis',x0,base,x0,oy+48,{panel:i,axis:'y'}));
    prims.push({t:'polygon',id:`sparse-x-head-${i}`,role:'sparse-arrow',cls:'arrow',points:[[ox+222,base],[ox+213,base-4],[ox+213,base+4]],data:{panel:i,axis:'x'},layer:30});
    prims.push({t:'polygon',id:`sparse-y-head-${i}`,role:'sparse-arrow',cls:'arrow',points:[[x0,oy+40],[x0-4,oy+49],[x0+4,oy+49]],data:{panel:i,axis:'y'},layer:30});
    prims.push({t:'circle',id:`sparse-option-ring-${i}`,role:'sparse-ring',cls:'markRing',cx:ox+36,cy:oy+40,r:24,data:{panel:i},layer:30});
    labels.push(math(`sparse-option-${i}`,'sparse-option',`sparse-option-ring-${i}`,String(i+1),String(i+1),'center','middle',ox+36,oy+40,{panel:i}));
    labels.push(math(`sparse-origin-${i}`,'sparse-origin',`sparse-y-${i}`,'0','0','end','top',x0-5,base+4,{panel:i}));
    for(let j=0;j<3;j++){const h=110*N(m.panels[i].heights[j])/mx;prims.push(rect(`sparse-bar-${i}-${j}`,'sparse-bar','sparseBar',ox+87+j*40,base-h,25,h,{panel:i,bar:j}));}
  }
  return {size:{width:720,height:500},prims,labels};
}
const SPEC_BY_KIND={SPARSE_OUTLINE_BARS:sparseOutlineBarsSpec,HISTOGRAM:freqSpec,FREQUENCY_POLYGON:freqSpec,STEM_LEAF:stemSpec,BOX_PLOT:boxSpec,SCATTER:scatterSpec,DICE_TABLE:diceSpec,TREE:treeSpec,SLOTS:slotsSpec,DOT_PLOT:dotSpec,NORMAL_CURVE:normalSpec};
// label-room MARGIN for a chart whose labels end a few px past the bottom or right edge: ctx.roomGrow {right, bottom} (px) makes the frame that much larger, nothing in it moves. Absent for a figure that fits.
const grown=(size,ctx)=>ctx?.roomGrow?{width:size.width+(ctx.roomGrow.right??0),height:size.height+(ctx.roomGrow.bottom??0)}:size;
export const statChartSize=(model,ctx)=>({...grown(SPEC_BY_KIND[model.kind](model,ctx).size,ctx)});
export const STAT_SAFE=SAFE;
export function statChartSpec(plan,model,ctx){
  if(plan?.capability!==FIGURE_CAPABILITY||!isPlain(plan.chart))bad('STAT_CHART_PLAN_INVALID');
  if(objectSha(solveStatChart(plan.chart,{compact:model?.compact===true}))!==objectSha(model))bad('STAT_MODEL_MISMATCH');
  const spec=SPEC_BY_KIND[model.kind](model,ctx);
  if(ctx?.roomGrow)spec.size=grown(spec.size,ctx);
  return {schemaVersion:SPEC_VERSION,...spec};
}

/** A dot plot as a panel of a composite (G16): the compact model, its size, its canonical spec and the plain texts of its labels (what the composite observation expects to read). */
export const solveStatPanel=chart=>solveStatChart(chart,{compact:true});
export const statChartPanelSpec=(plan,model)=>JSON.parse(JSON.stringify(statChartSpec(plan,model,{})));
export const statChartLabelTexts=spec=>spec.labels.map(label=>label.plain);
// --- value labels: a label that would touch a polygon line, a dot or ring, an axis, a bracket or another label is moved to the nearest free place around its point ---
const strokeOf=cls=>{const st=STYLE[cls]??'',mm=/stroke-width="([\d.]+)"/.exec(st);return !mm||/stroke="none"/.test(st)?0:Number(mm[1]);};
const rectDist=(x,y,b)=>Math.hypot(Math.max(b.x-x,0,x-b.x-b.width),Math.max(b.y-y,0,y-b.y-b.height));
const rectGap=(a,b)=>Math.hypot(Math.max(b.x-(a.x+a.width),0,a.x-(b.x+b.width)),Math.max(b.y-(a.y+a.height),0,a.y-(b.y+b.height)));
function segHitsRect(a,c,b){ // Liang-Barsky: does the segment a-c meet the closed rectangle b
  let t0=0,t1=1;const dx=c[0]-a[0],dy=c[1]-a[1];
  for(const [p,q] of [[-dx,a[0]-b.x],[dx,b.x+b.width-a[0]],[-dy,a[1]-b.y],[dy,b.y+b.height-a[1]]]){
    if(p===0){if(q<0)return false;continue;}
    const t=q/p;
    if(p<0){if(t>t1)return false;if(t>t0)t0=t;}else{if(t<t0)return false;if(t<t1)t1=t;}
  }
  return true;
}
const pointSegDist=(p,a,c)=>{const dx=c[0]-a[0],dy=c[1]-a[1],len2=dx*dx+dy*dy,t=len2?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/len2)):0;return Math.hypot(p[0]-(a[0]+t*dx),p[1]-(a[1]+t*dy));};
const segRectDist=(a,c,b)=>{
  if(segHitsRect(a,c,b))return 0;
  const corners=[[b.x,b.y],[b.x+b.width,b.y],[b.x+b.width,b.y+b.height],[b.x,b.y+b.height]];
  return Math.min(rectDist(a[0],a[1],b),rectDist(c[0],c[1],b),...corners.map(p=>pointSegDist(p,a,c)));
};
function obstacles(prims){ // every line, polyline, dot and bar edge a label must stay clear of (grid lines are cut around labels instead)
  const out=[];
  for(const p of prims){
    if(p.role==='grid')continue;
    const pad=strokeOf(p.cls)/2;
    if(p.t==='line')out.push({segs:[[[p.x1,p.y1],[p.x2,p.y2]]],pad});
    else if(p.t==='polyline')out.push({segs:p.points.slice(1).map((q,i)=>[p.points[i],q]),pad});
    else if(p.t==='polygon'&&p.role!=='scatter-region')out.push({segs:p.points.map((q,i)=>[q,p.points[(i+1)%p.points.length]]),pad});
    else if(p.t==='circle')out.push({circle:[p.cx,p.cy,p.r],pad});
    else if(p.t==='rect'&&p.role==='bar'){const c=[[p.x,p.y],[p.x+p.width,p.y],[p.x+p.width,p.y+p.height],[p.x,p.y+p.height]];out.push({segs:c.map((q,i)=>[q,c[(i+1)%4]]),pad});}
  }
  return out;
}
function resolveValueLabels(spec,placed){
  const items=placed.filter(item=>item.label.place);
  if(!items.length)return;
  const obs=obstacles(spec.prims),{width,height}=spec.size,PREFER=spec.valueClearance??0;
  for(const item of items){
    const {x:ax,y:ay,gap}=item.label.place,{width:w,height:h}=item.box,others=placed.filter(o=>o!==item).map(o=>o.box);
    const clearance=box=>{ // the smallest gap to anything it must not touch; negative when it touches or leaves the figure
      if(box.x<SAFE||box.y<SAFE||box.x+box.width>width-SAFE||box.y+box.height>height-SAFE)return -1;
      let s=Infinity;
      for(const o of obs){
        if(o.circle)s=Math.min(s,rectDist(o.circle[0],o.circle[1],box)-o.circle[2]-o.pad);
        else for(const [a,c] of o.segs)s=Math.min(s,segRectDist(a,c,box)-o.pad);
      }
      for(const other of others)s=Math.min(s,overlaps(box,other)?-1:rectGap(box,other));
      return s;
    };
    const cands=[item.box];
    for(const g of [gap,gap+6,gap+12,gap+20]){
      const d=g*.72;
      cands.push({x:ax-w/2,y:ay-g-h},{x:ax-d-w,y:ay-d-h},{x:ax+d,y:ay-d-h},{x:ax+g,y:ay-h/2},{x:ax-g-w,y:ay-h/2},{x:ax-w/2,y:ay+g},{x:ax+d,y:ay+d},{x:ax-d-w,y:ay+d});
    }
    const boxes=cands.map(c=>({x:r6(c.x),y:r6(c.y),width:w,height:h}));
    const scores=boxes.map(clearance);
    // the default place stays when it is free (PREFER is 0 for a chart that uses none of the newer marks, so its old figure is unchanged); otherwise the first candidate with room, else the roomiest one
    let pick=scores[0]>PREFER?0:scores.findIndex(s=>s>=2.5);
    if(pick<0){const best=Math.max(...scores);pick=best>0.3?scores.indexOf(best):-1;}
    if(pick<0)throw new Stop(item.label.role==='deviation'?'STAT_DOT_DEVIATION_NO_ROOM':'STAT_VALUE_LABEL_NO_ROOM',{labelId:item.label.id});
    item.box=boxes[pick];
  }
}

// Normal curves (E36): the labels that need a free place. An area label goes inside its area (on the x axis side, as near the weighted middle of the area as it fits) when its box fits under the
// curve with 3 px to spare; otherwise above the curves with a leader line that ends in a dot inside the area. A curve name goes beside its curve's peak or shoulder. Every label keeps 2.5 px from
// every drawn line and from the other labels.
function resolveNormal(spec,placed){
  const {base:BASE,regions,curves}=spec.normal,{width,height}=spec.size,CLEAR=2.5;
  const fixed=placed.filter(item=>item.label.placement===undefined).map(item=>item.box),done=[...fixed];
  const lines=()=>obstacles(spec.prims);
  // a leader may cross its own curve and its own area outline (it enters the area that way) and the dotted guides, but no other line
  const crossing=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0;};
  const leaderCrosses=(a,b,shade,curveId)=>spec.prims.some(prim=>{
    if(prim.id===`curve-${curveId}`||prim.id===`shade-${shade}`||String(prim.id).startsWith(`edge-${shade}-`)||prim.cls==='guide'||prim.role==='grid')return false;
    const segs=prim.t==='line'?[[[prim.x1,prim.y1],[prim.x2,prim.y2]]]:prim.t==='polyline'||prim.t==='polygon'?prim.points.map((q,i)=>[q,prim.points[(i+1)%prim.points.length]]).slice(0,prim.t==='polygon'?prim.points.length:prim.points.length-1):[];
    return segs.some(([c,d])=>crossing(a,b,c,d));
  });
  const clearance=(box,obs,boxGap=CLEAR)=>{ // the smallest margin to a line (CLEAR needed) or to another label (boxGap needed), in units where CLEAR is the pass mark
    if(box.x<SAFE||box.y<SAFE||box.x+box.width>width-SAFE||box.y+box.height>height-SAFE)return -1;
    let s=Infinity;
    for(const o of obs){
      if(o.circle)s=Math.min(s,rectDist(o.circle[0],o.circle[1],box)-o.circle[2]-o.pad);
      else for(const [a,c] of o.segs)s=Math.min(s,segRectDist(a,c,box)-o.pad);
    }
    for(const other of done)s=Math.min(s,(overlaps(box,other)?-1:rectGap(box,other))-(boxGap-CLEAR));
    return s;
  };
  const topAt=(top,x)=>{let a=0,b=top.length-1;if(x<=top[0][0])return top[0][1];if(x>=top[b][0])return top[b][1];while(b-a>1){const mid=(a+b)>>1;if(top[mid][0]<=x)a=mid;else b=mid;}const [x0,y0]=top[a],[x1,y1]=top[b];return x1===x0?Math.min(y0,y1):y0+(y1-y0)*(x-x0)/(x1-x0);};
  const curveMinY=(x0,x1)=>{let y=BASE;for(const prim of spec.prims)if(prim.role==='curve')for(const [x,yy] of prim.points)if(x>=x0&&x<=x1&&yy<y)y=yy;return y;};
  for(const item of placed.filter(i=>i.label.placement==='area')){
    const region=regions[item.label.extra.shade],{width:w,height:h}=item.box,obs=lines();
    const inside=[];
    if(!item.label.leader)for(let cx=region.xa+3+w/2;cx<=region.xb-3-w/2+1e-9;cx+=1.5)for(let row=0;row<4;row++){
      const box={x:r6(cx-w/2),y:r6(BASE-7-h-row*10),width:w,height:h};
      let fits=true;
      for(let x=box.x;x<=box.x+w+1e-9;x+=2)if(topAt(region.top,x)>box.y-3){fits=false;break;}
      if(fits&&topAt(region.top,box.x+w)>box.y-3)fits=false;
      if(fits)inside.push({box,score:Math.abs(cx-region.pref)+row*30});
    }
    inside.sort((a,b)=>a.score-b.score);
    const pick=inside.find(c=>clearance(c.box,obs)>=CLEAR);
    if(pick){item.box=pick.box;done.push(pick.box);continue;}
    // outside with a leader: the dot goes where the area is tall enough to hold it (first at the weighted middle, then at other places along the area)
    const shade=item.label.extra.shade,peakX=curves.find(k=>k.id===region.curve).peak[0],list=spec.prims.find(prim=>prim.id===`curve-${region.curve}`).points;
    const spots=[region.pref,...[.5,.3,.7,.15,.85].map(f=>region.xa+f*(region.xb-region.xa))].filter(x=>BASE-topAt(region.top,x)>=16);
    // A thin tail (G19) has no place 16 px tall: the dot then goes where the area holds the most room (a clearance of DOT_ROOM px from its outline when there is such a place, else the roomiest places down to MIN_ROOM px).
    const ring=[[region.xa,BASE],...region.top,[region.xb,BASE]],roomAt=x=>{const y=(topAt(region.top,x)+BASE)/2;return polygonRoom([x,y],ring);};
    const scan=[];for(let x=Math.ceil(region.xa)+1;x<region.xb-1;x++)scan.push([x,roomAt(x)]);
    const spread=list=>{const out=[];for(const [x] of list)if(out.every(o=>Math.abs(o-x)>=5)){out.push(x);if(out.length>=8)break;}return out;};
    const roomy=scan.filter(([,r])=>r>=DOT_ROOM).sort((a,b)=>Math.abs(a[0]-region.pref)-Math.abs(b[0]-region.pref)),thin=scan.filter(([,r])=>r>=MIN_ROOM).sort((a,b)=>b[1]-a[1]||Math.abs(a[0]-region.pref)-Math.abs(b[0]-region.pref));
    const firstThin=spots.length;
    spots.push(...spread(roomy.length?roomy:thin));
    // A tail so thin that the middle of its height holds no dot (G19 tails beyond 3 sd) is searched again with the dot nearer the axis, where a wedge is roomiest: the observer asks the dot for 1 px of room.
    // Only a figure that had no place at all gets here, so a figure that was placed before is drawn exactly as it was.
    const dotY=new Map();
    if(!spots.length){
      const fine=[];
      for(let x=Math.ceil(region.xa)+1;x<region.xb-1;x++){let top=null;for(const lift of [0.8,1,1.2,1.5,1.8,2.2,2.6]){const y=BASE-lift,r=polygonRoom([x,y],ring);if(r>=FINE_ROOM&&(top===null||r>top.r))top={x,y,r};}if(top)fine.push(top);}
      fine.sort((a,b)=>b.r-a.r||Math.abs(a.x-region.pref)-Math.abs(b.x-region.pref));
      for(const p of fine)if(spots.every(o=>Math.abs(o-p.x)>=5)&&spots.length<8){spots.push(p.x);dotY.set(p.x,p.y);}
    }
    let found=null,ax=0,ay=0;
    for(const spot of spots){
      ax=r6(spot);ay=dotY.has(spot)?r6(dotY.get(spot)):r6((topAt(region.top,ax)+BASE)/2);
      const accept=(box,sx,sy)=>{
        if(clearance(box,obs,LABEL_APART)<CLEAR)return false;
        if(done.some(o=>segHitsRect([sx,sy],[ax,ay],{x:o.x-2,y:o.y-2,width:o.width+4,height:o.height+4})))return false;
        if(leaderCrosses([sx,sy],[ax,ay],shade,region.curve))return false;
        found={box,sx,sy};return true;
      };
      // an area off to one side of its curve's peak puts its label beside the curve on that side (a level-ish leader); otherwise (and as a second choice) the label stands above the curves
      const side=ax>peakX+8?1:ax<peakX-8?-1:0;
      const trySide=()=>{
        if(!side||found)return;
        let edge=side>0?Math.max(region.xb,ax):Math.min(region.xa,ax);
        for(const [x,y] of side>0?list.filter(([x])=>x>ax):[...list].reverse().filter(([x])=>x<ax))if(y>=ay){edge=side>0?Math.max(edge,x):Math.min(edge,x);break;}
        search:for(const shift of [0,-14,14,-28,28])for(const gap of [12,20,30]){
          const box={x:r6(side>0?edge+gap:edge-gap-w),y:r6(ay+shift-h/2),width:w,height:h};
          if(accept(box,r6(side>0?box.x-LEADER_GAP:box.x+w+LEADER_GAP),r6(box.y+h/2)))break search;
        }
      };
      const tryAbove=()=>{
        if(found)return;
        search:for(const gap of [14,22,32,44])for(const k of [0,-.7,.7,-1.4,1.4,-2.1,2.1,-2.8,2.8]){
          const cx=ax+k*w,x=cx-w/2,y=curveMinY(x-4,x+w+4)-gap-h,box={x:r6(x),y:r6(y),width:w,height:h};
          if(accept(box,r6(Math.max(box.x+4,Math.min(box.x+w-4,ax))),r6(box.y+h+LEADER_GAP)))break search;
        }
      };
      // a thin tail's label (G19) stands above the curve, over its tail: beside the curve it would end up under the axis arrow and read as part of the x label
      if(spots.indexOf(spot)>=firstThin){tryAbove();trySide();}else{trySide();tryAbove();}
      if(found)break;
    }
    if(!found)throw new Stop('STAT_NORMAL_AREA_LABEL_NO_ROOM',{shade});
    item.box=found.box;done.push(found.box);
    spec.prims.push(L(`area-${item.label.extra.shade}-leader`,'area-leader','leader',found.sx,found.sy,ax,ay,{shade:item.label.extra.shade},60),{t:'circle',id:`area-${item.label.extra.shade}-dot`,role:'area-dot',cls:'dot',cx:ax,cy:ay,r:2.4,data:{shade:item.label.extra.shade},layer:61});
  }
  for(const item of placed.filter(i=>i.label.placement==='curve')){
    const c=curves.find(k=>k.id===item.label.extra.curve),{width:w,height:h}=item.box,obs=lines(),[px0,py0]=c.peak;
    const anchors=[[px0,py0,'peak'],[c.right[0],c.right[1],'right'],[c.left[0],c.left[1],'left']];
    let pick=null;
    // curves of very different widths (G19: sigma and sigma/sqrt(n), up to 10 times): the first free place may sit on the flank of the narrow bell and read as its name, so the name takes the free place farthest from the other curves
    const heights=curves.map(k=>BASE-k.peak[1]),farApart=curves.length>1&&Math.max(...heights)/Math.min(...heights)>4;
    const others=spec.prims.filter(prim=>prim.role==='curve'&&prim.id!==`curve-${c.id}`),farOf=box=>Math.min(...others.map(prim=>Math.min(...prim.points.slice(1).map((q,i)=>segRectDist(prim.points[i],q,box)))));
    const own=spec.prims.find(prim=>prim.id===`curve-${c.id}`),nearOf=box=>Math.min(...own.points.slice(1).map((q,i)=>segRectDist(own.points[i],q,box))),roomy=[];
    search:for(const [ax,ay,where] of anchors)for(const g of [6,12,20,30]){
      const d=g*.72,boxes=where==='peak'?[{x:ax-w/2,y:ay-g-h},{x:ax+d,y:ay-d-h},{x:ax-d-w,y:ay-d-h},{x:ax+g,y:ay-h/2},{x:ax-g-w,y:ay-h/2}]:where==='right'?[{x:ax+d,y:ay-d-h},{x:ax+g,y:ay-h/2},{x:ax-w/2,y:ay-g-h}]:[{x:ax-d-w,y:ay-d-h},{x:ax-g-w,y:ay-h/2},{x:ax-w/2,y:ay-g-h}];
      for(const b of boxes){
        const box={x:r6(b.x),y:r6(b.y),width:w,height:h};
        if(clearance(box,obs,NAME_GAP)<CLEAR)continue;
        if(!farApart){pick=box;break search;}
        roomy.push({box,far:farOf(box),near:nearOf(box)});
      }
    }
    if(farApart&&roomy.length){ // clear of the other curves by 25 px and as near as possible to its own; else the free place farthest from them
      const clear=roomy.filter(r=>r.far>=25).sort((a,b)=>a.near-b.near);
      pick=(clear[0]??roomy.reduce((a,b)=>b.far>a.far?b:a)).box;
    }
    if(!pick)throw new Stop('STAT_NORMAL_CURVE_NAME_NO_ROOM',{curve:c.id});
    item.box=pick;done.push(pick);
  }
}
// --- composing ----------------------------------------------------------------------------------------------------------------------------
const PLAIN_KEYS=['capability','chart','caption','sourceConditions','newVisualInformation','accessibilityDescription','sourceQuote'];
export function checkStatChartPlan(plan){
  onlyKeys(plan,PLAIN_KEYS,'STAT_CHART_PLAN_INVALID');
  if(plan.capability!==FIGURE_CAPABILITY)bad('STAT_CHART_PLAN_INVALID');
  readAccessibilityDescription(plan);
  if(plan.sourceQuote!==undefined&&(typeof plan.sourceQuote!=='string'||!plan.sourceQuote.trim()||plan.sourceQuote.length>200))bad('STAT_SOURCE_QUOTE_INVALID');
  return solveStatChart(plan.chart);
}
const fmt=n=>String(r6(n));
function printPrim(p){
  const data=Object.entries(p.data??{}).map(([k,v])=>` data-${k}="${esc(v)}"`).join(''),head=`id="${p.id}" data-role="${p.role}"${data}`,style=STYLE[p.cls];
  let tag;
  switch(p.t){
    case 'line':tag=`<line ${head} x1="${fmt(p.x1)}" y1="${fmt(p.y1)}" x2="${fmt(p.x2)}" y2="${fmt(p.y2)}" ${style}/>`;break;
    case 'rect':tag=`<rect ${head} x="${fmt(p.x)}" y="${fmt(p.y)}" width="${fmt(p.width)}" height="${fmt(p.height)}" ${style}/>`;break;
    case 'polyline':tag=`<polyline ${head} points="${p.points.map(([x,y])=>fmt(x)+','+fmt(y)).join(' ')}" ${style}/>`;break;
    case 'polygon':tag=`<polygon ${head} points="${p.points.map(([x,y])=>fmt(x)+','+fmt(y)).join(' ')}" ${style}/>`;break;
    case 'circle':tag=`<circle ${head} cx="${fmt(p.cx)}" cy="${fmt(p.cy)}" r="${p.r}" ${style}/>`;break;
    case 'ellipse':tag=`<ellipse ${head} cx="${fmt(p.cx)}" cy="${fmt(p.cy)}" rx="${p.rx}" ry="${p.ry}" ${style}/>`;break;
    default:throw Error('STAT_PRIMITIVE_UNKNOWN');
  }
  return `<g data-layer="${p.layer}">${tag}</g>`;
}
// A grid line never runs under a label: it is cut into the pieces that clear every label box (the labels are glyph outlines, the grid only a reading aid).
function cutGrid(spec,placed){
  const boxes=placed.map(item=>({x:item.box.x-3,y:item.box.y-3,width:item.box.width+6,height:item.box.height+6}));
  const out=[];
  for(const prim of spec.prims){
    if(prim.role!=='grid'){out.push(prim);continue;}
    const horizontal=prim.y1===prim.y2,lo=Math.min(horizontal?prim.x1:prim.y1,horizontal?prim.x2:prim.y2),hi=Math.max(horizontal?prim.x1:prim.y1,horizontal?prim.x2:prim.y2);
    const covers=boxes.filter(b=>horizontal?b.y<prim.y1&&prim.y1<b.y+b.height&&b.x<hi&&b.x+b.width>lo:b.x<prim.x1&&prim.x1<b.x+b.width&&b.y<hi&&b.y+b.height>lo)
      .map(b=>horizontal?[b.x,b.x+b.width]:[b.y,b.y+b.height]).sort((u,v)=>u[0]-v[0]);
    const pieces=[];let cur=lo;
    for(const [c0,c1] of covers){if(c0>cur)pieces.push([cur,c0]);cur=Math.max(cur,c1);}
    if(hi>cur)pieces.push([cur,hi]);
    const kept=pieces.filter(([a,b])=>b-a>=4);
    kept.forEach(([a,b],k)=>out.push({...prim,id:kept.length===1&&a===lo&&b===hi?prim.id:`${prim.id}~${k}`,...(horizontal?{x1:r6(a),x2:r6(b)}:{y1:r6(a),y2:r6(b)})}));
  }
  spec.prims=out;
}
// The tree: branch ends sit just outside the two node label boxes on the line between the node centres; a probability label stands beside its branch, clear of it.
function resolveTree(spec,placed){
  const boxOf=new Map(placed.filter(item=>item.label.role==='node').map(item=>[item.label.extra.node,item.box]));
  const centers=spec.centers,GAP=4;
  const clip=(a,b,box)=>{ // the point where the segment a->b leaves the (grown) box around a
    if(!box){const d=Math.hypot(b.x-a.x,b.y-a.y);return {x:a.x+(b.x-a.x)/d*7,y:a.y+(b.y-a.y)/d*7};}// a dot node: start just outside it, on the line
    const g={x:box.x-GAP,y:box.y-GAP,width:box.width+2*GAP,height:box.height+2*GAP},dx=b.x-a.x,dy=b.y-a.y;
    const t=Math.min(dx>0?(g.x+g.width-a.x)/dx:dx<0?(g.x-a.x)/dx:Infinity,dy>0?(g.y+g.height-a.y)/dy:dy<0?(g.y-a.y)/dy:Infinity);
    return {x:a.x+dx*t,y:a.y+dy*t};
  };
  const lines=new Map();
  for(const prim of spec.prims.filter(p=>p.t==='branch')){
    const a=centers[prim.parent],b=centers[prim.child],s=clip(a,b,boxOf.get(prim.parent)),e=clip(b,a,boxOf.get(prim.child));
    prim.t='line';prim.x1=r6(s.x);prim.y1=r6(s.y);prim.x2=r6(e.x);prim.y2=r6(e.y);prim.data={...prim.data,cx1:centers[prim.parent].x,cy1:centers[prim.parent].y,cx2:centers[prim.child].x,cy2:centers[prim.child].y};
    lines.set(prim.child,prim);
  }
  // one column for the path probabilities: right of the leaf label that reaches furthest
  const columnX=spec.pathColumn?r6(Math.max(...spec.labels.filter(l=>l.placement==='leaf').map(l=>{const nb=boxOf.get(l.extra.leaf),c=centers[l.extra.leaf];return (nb?nb.x+nb.width:c.x);}))+16):0;
  for(const prim of spec.prims.filter(p=>p.role==='leaf-ring')){ // a ring round the label of a highlighted leaf (round the dot of an unlabelled one)
    const nb=boxOf.get(prim.data.leaf);
    if(nb){prim.cx=r6(nb.x+nb.width/2);prim.cy=r6(nb.y+nb.height/2);prim.rx=r6(nb.width/2+8);prim.ry=r6(nb.height/2+6);}
  }
  const branchItems=[];
  for(const item of placed){
    const {label,fragment}=item,{width,height}=fragment.intrinsic;
    if(label.placement==='branch'){
      branchItems.push(item);
      const ln=lines.get(label.extra.child),mx=(ln.x1+ln.x2)/2,my=(ln.y1+ln.y2)/2,len=Math.hypot(ln.x2-ln.x1,ln.y2-ln.y1);
      // the label stands on the outer side of its branch: above a branch that rises or runs level, below one that falls (siblings never share the gap between them)
      const falls=centers[ln.data.child].y>centers[ln.data.parent].y+.5;
      let nx=-(ln.y2-ln.y1)/len,ny=(ln.x2-ln.x1)/len;if(falls?ny<0:ny>0){nx=-nx;ny=-ny;}
      const d=(width/2)*Math.abs(nx)+(height/2)*Math.abs(ny)+5;
      item.box={x:r6(mx+nx*d-width/2),y:r6(my+ny*d-height/2),width,height};
    }else if(label.placement==='leaf'){
      const c=centers[label.extra.leaf],nb=boxOf.get(label.extra.leaf);
      item.box={x:r6(spec.pathColumn?columnX:(nb?nb.x+nb.width:c.x)+16),y:r6(c.y-height/2),width,height};
    }
  }
  slideBranchLabels(spec,placed,branchItems,lines);
}
// Branch probability labels, placed by search. The first place of every label is the middle of its branch on the outer side. When two of those boxes touch (the fractions of the
// branches fanning out of one node), each label tries the other places beside its own branch - slid along it (nearer the child end or the parent end), on the other side, or farther
// off - and is taken from the candidates by score (the nearer its own branch middle and the likelier to be read as its own branch's, the better). A place counts only when its box
// touches no other label, no branch line (its own branch keeps a small gap) and no node ring. The most constrained label is settled first. When some label has no place left the
// tree is too tight at this leaf pitch: composeStatChartFigure then spaces the leaves wider and tries again.
const TREE_ROW_SCALES=[1,1.2,1.45,1.8];   // the leaf pitch of a tree is widened step by step when its branch labels find no room
const BRANCH_LABEL_SLIDES=[.5,.4,.6,.3,.7,.22,.78];
const BRANCH_LABEL_GAPS=[5,9,14];
const BRANCH_LABEL_PAD=2;
const BRANCH_LABEL_REACH=52;   // the observer refuses a probability label farther than 60 from the middle of its branch (SC_BRANCH_PROBABILITY_PLACE)
const segmentBoxGap=(a,b,box)=>{
  let best=Infinity;const N=24;
  for(let i=0;i<=N;i++){const x=a.x+(b.x-a.x)*i/N,y=a.y+(b.y-a.y)*i/N;best=Math.min(best,Math.hypot(Math.max(box.x-x,0,x-box.x-box.width),Math.max(box.y-y,0,y-box.y-box.height)));}
  return best;
};
const touches=(u,v,pad=BRANCH_LABEL_PAD)=>u.x<v.x+v.width+pad&&v.x<u.x+u.width+pad&&u.y<v.y+v.height+pad&&v.y<u.y+u.height+pad;
function slideBranchLabels(spec,placed,branchItems,lines){
  if(branchItems.length<2)return;
  const fixed=placed.filter(item=>item.label.placement!=='branch').map(item=>item.box);
  const rings=spec.prims.filter(p=>p.role==='leaf-ring').map(p=>({x:p.cx-p.rx,y:p.cy-p.ry,width:2*p.rx,height:2*p.ry}));
  const draws=[...lines.values()].map(ln=>({id:ln.data.child,a:{x:ln.x1,y:ln.y1},b:{x:ln.x2,y:ln.y2}}));
  const clash=(items,boxes)=>items.some((u,i)=>boxes.some((v,j)=>i!==j&&touches(u.box,v)));
  // nothing touches at the first places: keep them exactly (no figure that already reads clearly moves)
  const first=branchItems.map(i=>i.box);
  const bad=(box,own)=>fixed.some(f=>touches(box,f))||rings.some(r=>touches(box,r,0))||draws.some(d=>segmentBoxGap(d.a,d.b,box)<(d.id===own?3:BRANCH_LABEL_PAD+1));
  if(!first.some((u,i)=>first.some((v,j)=>i<j&&touches(u,v))||bad(u,branchItems[i].label.extra.child)))return;
  const options=branchItems.map(item=>{
    const {width,height}=item.fragment.intrinsic,ln=lines.get(item.label.extra.child);
    const len=Math.hypot(ln.x2-ln.x1,ln.y2-ln.y1);let nx=-(ln.y2-ln.y1)/len,ny=(ln.x2-ln.x1)/len;
    const falls=spec.centers[ln.data.child].y>spec.centers[ln.data.parent].y+.5;if(falls?ny<0:ny>0){nx=-nx;ny=-ny;}   // the outer side
    const mx=(ln.x1+ln.x2)/2,my=(ln.y1+ln.y2)/2,list=[];
    for(const side of [1,-1])for(const gap of BRANCH_LABEL_GAPS)for(const t of BRANCH_LABEL_SLIDES){
      const px=ln.x1+(ln.x2-ln.x1)*t,py=ln.y1+(ln.y2-ln.y1)*t,d=(width/2)*Math.abs(nx)+(height/2)*Math.abs(ny)+gap;
      const box={x:r6(px+side*nx*d-width/2),y:r6(py+side*ny*d-height/2),width,height};
      if(Math.hypot(box.x+width/2-mx,box.y+height/2-my)>BRANCH_LABEL_REACH)continue;
      if(bad(box,item.label.extra.child))continue;
      list.push({box,score:Math.abs(t-.5)*40+(side===1?0:25)+gap});
    }
    return list.sort((u,v)=>u.score-v.score);
  });
  const chosen=new Array(branchItems.length).fill(null);
  for(let round=0;round<branchItems.length;round++){
    let pick=-1;
    for(let i=0;i<options.length;i++)if(!chosen[i]&&(pick<0||options[i].length<options[pick].length))pick=i;
    if(options[pick].length===0)throw new Stop('STAT_BRANCH_LABEL_NO_ROOM',{label:branchItems[pick].label.id});
    chosen[pick]=options[pick][0];
    for(let i=0;i<options.length;i++)if(!chosen[i])options[i]=options[i].filter(o=>!touches(o.box,chosen[pick].box));
  }
  branchItems.forEach((item,i)=>{item.box=chosen[i].box;});
}
/** Typeset every label, place it, build the SVG, run the independent observer on its bytes and the rendered layout check in Chrome. */
// room / roomPad / degrade (label-room.mjs): only a figure that already failed with a room code is composed again with them. room 'LEADER' leads the normal-curve area labels out, room 'MARGIN' sizes the rows below the
// axis by the real label heights and roomPad (px) widens the margins; degrade (a collector) turns the final geometry checks into a record and the audits into notes, so the best place is drawn (status BEST_EFFORT, never bound).
export async function composeStatChartFigure({plan,model,identity,typographyPolicy,browser,minSize,rowScale:startScale=1,room,roomPad,roomGrow,degrade}={}){
  const lineage={planSha256:null,modelSha256:null,typographyPolicySha256:null,specSha256:null,fragmentSha256s:null,svgSha256:null,staticAuditSha256:null,renderedLayoutSha256:null};
  const state={svg:null,staticAudit:{status:'NOT_RUN'},renderedLayout:{status:'NOT_RUN'}};
  const outcome=(status,detail=null)=>({schemaVersion:status==='COMPOSED'?'construction-candidate-svg-v1':SVG_VERSION,status,detail,rowScale:state.rowScale??startScale,svg:status==='COMPOSED'||status==='BEST_EFFORT'?state.svg:null,lineage:{...lineage},staticAudit:state.staticAudit,renderedLayout:state.renderedLayout,layoutRepairs:[],productionAuthorized:false});
  let ownBrowser=null;
  try{
    if(!typographyPolicy||!Number.isFinite(typographyPolicy.baseFontPx)||!(typographyPolicy.displayScale>0))throw new Stop('TYPOGRAPHY_POLICY_INVALID');
    lineage.planSha256=objectSha(plan);lineage.modelSha256=objectSha(model);lineage.typographyPolicySha256=objectSha(typographyPolicy);
    let spec,placed;const font=typographyPolicy.baseFontPx;
    let usedScale=startScale;
    for(const rowScale of TREE_ROW_SCALES.filter(scale=>scale>=startScale)){
      usedScale=rowScale;
      try{spec=statChartSpec(plan,model,{fontPx:typographyPolicy.baseFontPx,rowScale,...(room?{room}:{}),...(roomPad?{roomPad}:{}),...(roomGrow?{roomGrow}:{})});}catch(error){if(!isDomainCode(error))throw error;throw new Stop(error.message==='STAT_MODEL_MISMATCH'?error.message:'STAT_SPEC_ERROR',{code:error.message});}
      if(minSize)spec.size={width:Math.max(spec.size.width,minSize.width),height:Math.max(spec.size.height,minSize.height)};   // the size the Archive measured (never smaller than the labels need)
      lineage.specSha256=objectSha(JSON.parse(JSON.stringify(spec)));
      const typeset=typesetter();placed=[];
      for(const label of spec.labels){
        let fragment;
        try{fragment=label.role==='node'&&label.kind==='TEXT'?nodeFragment(typeset,identity,{id:label.id,owner:label.owner,text:label.text,weight:label.weight},font):typeset({id:label.id,owner:label.owner,factRole:['value','leaf','cell-value','path-probability','branch-probability'].includes(label.role)?'CONCLUSION':'DERIVED_INTERMEDIATE',fontPx:font,panelId:'stat-chart',...(label.kind==='MATH'?{kind:'MATH',tex:label.tex}:{kind:'TEXT',text:label.text,...(label.weight==='MATH'?{weight:'MATH'}:{})})},identity);}
        catch(error){if(!isDomainCode(error))throw error;throw new Stop('STAT_TYPESET_ERROR',{labelId:label.id,code:error.message});}
        const {width,height}=fragment.intrinsic,{x,y,ax,ay}=label.anchor;
        placed.push({label,fragment,box:{x:r6(ax==='end'?x-width:ax==='center'?x-width/2:x),y:r6(ay==='bottom'?y-height:ay==='middle'?y-height/2:y),width,height}});
      }
      if(spec.tree){
        // a tree whose branch labels find no free place at this leaf pitch is spaced wider (the labels of the branches fanning out of one node get more room) and composed again
        try{resolveTree(spec,placed);}catch(error){if(error instanceof Stop&&error.status==='STAT_BRANCH_LABEL_NO_ROOM'&&rowScale!==TREE_ROW_SCALES[TREE_ROW_SCALES.length-1])continue;if(degrade&&error instanceof Stop&&error.status==='STAT_BRANCH_LABEL_NO_ROOM')degrade.unplaced(error.status,error.detail?.label??null);else throw error;}
      }
      break;
    }
    if(spec.normal)resolveNormal(spec,placed);
    if(degrade){try{resolveValueLabels(spec,placed);}catch(error){if(error instanceof Stop&&/_NO_ROOM$/.test(error.status))degrade.unplaced(error.status,error.detail?.labelId??null);else throw error;}}else resolveValueLabels(spec,placed);
    cutGrid(spec,placed);
    const {width,height}=spec.size;
    for(const item of placed){
      const b=item.box;
      if(b.x<SAFE||b.y<SAFE||b.x+b.width>width-SAFE||b.y+b.height>height-SAFE){if(degrade){degrade.outOfBounds('STAT_LABEL_OUT_OF_BOUNDS',item.label.id,b,{width,height},SAFE);continue;}throw new Stop('STAT_LABEL_OUT_OF_BOUNDS',{labelId:item.label.id,box:b,size:{width,height}});}
    }
    for(let i=0;i<placed.length;i++)for(const other of placed.slice(i+1))if(overlaps(placed[i].box,other.box)){if(degrade){degrade.touching('STAT_LABELS_TOO_CLOSE',placed[i].label.id,other.label.id,placed[i].box,other.box);continue;}throw new Stop('STAT_LABELS_TOO_CLOSE',{labels:[placed[i].label.id,other.label.id]});}
    lineage.fragmentSha256s=Object.fromEntries(placed.map(item=>[item.label.id,item.fragment.fragmentSha256]));
    let body=`<rect width="${width}" height="${height}" fill="#fff"/>`;
    for(const prim of [...spec.prims].sort((a,b)=>a.layer-b.layer))body+=printPrim(prim);
    for(const {label,fragment,box} of placed){
      const extra=Object.entries(label.extra??{}).map(([k,v])=>` data-${k}="${esc(v)}"`).join('');
      body+=`<g data-layer="90"><g id="${label.id}" data-label-kind="COORDINATE_LABEL" data-label-role="${label.role}" data-priority="0" data-font-px="${font}" data-owner="${label.owner}"${extra}${label.kind==='MATH'?` data-tex="${esc(label.tex)}"`:` data-text="${esc(label.text)}"`} data-fragment-sha="${fragment.fragmentSha256}"${fragment.lines?` data-lines="${fragment.lines.map(l=>`${l.x},${l.y},${l.width},${l.height}`).join(';')}"`:''} data-box="${box.x},${box.y},${box.width},${box.height}"${isPaletteName(label.extra?.color)?` color="${PALETTE[label.extra.color].line}"`:''} transform="translate(${box.x} ${box.y})">${fragment.svg}</g></g>`;
    }
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="visual-title visual-desc" data-stat-chart="${FIGURE_CAPABILITY}" data-kind="${model.kind}" data-publication-profile="fragment-publication-spike-v1" data-safe-margin="${SAFE}" style="max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round">${accessibleNames(model.kind,readAccessibilityDescription(plan))}${body}</svg>`;
    lineage.svgSha256=bytesSha(Buffer.from(svg,'utf8'));
    if(process.env.APMS_DRAFT_DIR)(await import('node:fs')).writeFileSync(process.env.APMS_DRAFT_DIR+'/'+(process.env.APMS_DRAFT_TAG||'draft')+'-stat-chart-'+Date.now()+'.svg',svg);
    let response;
    try{response=await pythonWorker({chart:plan.chart,svg,...(model.compact===true?{compact:true}:{}),...(readAccessibilityDescription(plan)!==undefined?{accessibilityDescription:readAccessibilityDescription(plan)}:{})},{script:OBSERVER_SCRIPT});}catch(error){throw new Stop('WORKER_ERROR',{stage:'statChartAudit',code:String(error?.message??error)});}
    if(response?.status!=='OK')throw new Stop('WORKER_ERROR',{stage:'statChartAudit',code:response?.result?.code??null});
    const audit=response.result;lineage.staticAuditSha256=objectSha(audit);
    const errors=[...(audit.errors??[])];
    if(audit.status==='PASS'&&audit.finalSvgSha256!==lineage.svgSha256)errors.push('STATIC_AUDIT_SVG_BYTES_MISMATCH');
    state.staticAudit={status:audit.status==='PASS'&&!errors.length?'PASS':'FAIL',errors};
    if(state.staticAudit.status!=='PASS'){if(degrade)degrade.observed('static-audit',errors);else throw new Stop('STAT_CHART_STATIC_AUDIT_FAIL',{errors});}
    const display={width:width*typographyPolicy.displayScale,height:height*typographyPolicy.displayScale};
    const page=await (browser??(ownBrowser=await launchBrowser())).newPage({viewport:{width:Math.max(1,Math.ceil(display.width)),height:Math.max(1,Math.ceil(display.height))}});
    let layout;
    try{layout=analyzeRenderedLayout(await captureAtDisplaySize(page,svg,display,{publicationViewport:PUBLICATION_VIEWPORT}));}finally{await page.close();}
    lineage.renderedLayoutSha256=objectSha({svgSha256:lineage.svgSha256,layout});
    state.renderedLayout={status:layout.status,display,errors:layout.errors,...(layout.displayTextBelow11px?{displayTextBelow11px:true,displayTextBelow11pxLabelCount:layout.displayTextBelow11pxLabelCount}:{})};
    // Score gate acceptance (off unless a scored re-render turned it on): noteCandidate() answers true when the violations score PASS, and the figure then goes on to the archive capture.
    // A best-effort pass (R1-2 degrade) never reaches noteCandidate: its figure is already a deliberate second best.
    const scoredAccepted=layout.status!=='PASS'&&!degrade&&noteCandidate({site:'figure',svg:svg,violations:layout.violations,errors:layout.errors});
    if(layout.status!=='PASS'&&!scoredAccepted){if(degrade)degrade.observed('rendered-layout',layout.errors);else throw new Stop('STAT_CHART_RENDERED_LAYOUT_FAIL',{errors:layout.errors});}
    state.svg=svg;state.rowScale=usedScale;
    return degrade?outcome('BEST_EFFORT',{degrees:degrade.items}):outcome('COMPOSED');
  }catch(error){
    if(!(error instanceof Stop))throw error;
    return outcome(error.status,error.detail);
  }finally{if(ownBrowser)await ownBrowser.close();}
}
