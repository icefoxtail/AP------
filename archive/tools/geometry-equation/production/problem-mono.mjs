// Problem figures are drawn in black (2026-11-29, 원장님: "문제 SVG는 기본 검정색. 색이 아니라 선 굵기나 실선/점선으로 구분.").
// Exam papers are printed in black and white, and thin coloured lines (#205d9c, #266f73, #704895 ...) could not be seen on a phone.
// One common pass on the composed SVG, after the engine's own observers checked the coloured figure and before the Archive capture binds it,
// so geometry, labels and layout are exactly the ones that were checked; only paint changes:
//   - a coloured stroke, text or marker fill becomes ink (#111); greys, white, none and currentColor stay;
//   - each distinct coloured stroke is one line group (the engine's "same colour = same thing"): the groups take, from the heaviest (the main line) down, ties in order of first appearance,
//     solid, long dash, dash-dot, dotted, dash-dot-dot, and long-short dash. When the figure already has a solid ink curve (data-role="curve"), the first coloured group starts at the long dash.
//     An element that was already dashed keeps its own dash. A line that gets a dash is at least DASHED_MIN_WIDTH wide so the dash reads at phone width.
//   - each distinct light coloured fill (a region, an angle sector, a legend swatch) is one fill group: light grey, diagonal hatching, mid grey, cross hatching ...
//     (its opacity stays); a dark coloured fill (a filled point) is ink.
// Solution figures keep their colours. A problem figure that must keep colour says plan.keepProblemColor:true (the only exception).
// Which figure is a problem figure: plan.figureRole / item.figureRole 'problem'|'solution' when written, else the render name (the factory key
// "<exam>-q10-problem", a plan file "q10-problem.plan.json") names the problem slot; render-problem-figures.mjs always draws problem figures.
import {createHash} from 'node:crypto';

export const INK='#111';
// Leave space for the inherited round caps so the gaps survive at the Archive column width.
export const DASH_CYCLE=[null,'18 9','18 8 3 8','3 9','18 8 3 8 3 8','16 8 8 8'];
export const DASHED_MIN_WIDTH=1.6;
const FILL_GREYS=['#cfcfcf','#a8a8a8','#8a8a8a','#6e6e6e'];
const PROBLEM_NAME=/(?:^|[-_./\\])problem(?:$|[-_./\\])/i;
const ROLE_FIELDS=['figureRole','keepProblemColor'];

const SOLUTION_NAME=/(?:^|[-_./\\])solution(?:$|[-_./\\])/i;

export function isProblemFigure({plan,item,name,planPath}={}){
  const role=plan?.figureRole??item?.figureRole;
  if(role==='problem')return true;
  if(role==='solution')return false;
  if(role!==undefined)throw Error('INVALID_FIGURE_ROLE:'+String(role));
  const renderName=String(name??item?.dir??item?.tag??'');
  if(PROBLEM_NAME.test(renderName))return true;
  if(SOLUTION_NAME.test(renderName))return false;
  const planName=typeof planPath==='string'?planPath.split(/[\\/]/).at(-1):'';
  return PROBLEM_NAME.test(planName);
}
// The two fields are this pass's, not the figure's: they are taken off the plan before the engine reads it.
export function splitRoleFields(plan){
  if(!plan||typeof plan!=='object'||!ROLE_FIELDS.some(key=>Object.hasOwn(plan,key)))return {plan,role:{}};
  const rest={...plan},role={};
  for(const key of ROLE_FIELDS)if(Object.hasOwn(rest,key)){role[key]=rest[key];delete rest[key];}
  if(role.keepProblemColor!==undefined&&typeof role.keepProblemColor!=='boolean')throw Error('INVALID_KEEP_PROBLEM_COLOR');
  return {plan:rest,role};
}
export const wantsMono=({plan,role,item,name,planPath})=>{
  const merged={...(plan??{}),...(role??{})};
  return isProblemFigure({plan:merged,item,name,planPath})&&merged.keepProblemColor!==true;
};

const rgbOf=value=>{
  const v=String(value).trim().toLowerCase();
  let m=/^#([0-9a-f]{3})$/.exec(v);
  if(m)return [...m[1]].map(c=>parseInt(c+c,16));
  m=/^#([0-9a-f]{6})$/.exec(v);
  if(m)return [0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16));
  m=/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/.exec(v);
  if(m)return m.slice(1,4).map(Number);
  const named={black:[0,0,0],red:[255,0,0],blue:[0,0,255],green:[0,128,0],orange:[255,165,0],purple:[128,0,128],navy:[0,0,128],teal:[0,128,128],crimson:[220,20,60],royalblue:[65,105,225],steelblue:[70,130,180],darkblue:[0,0,139],darkred:[139,0,0],darkgreen:[0,100,0]};
  return named[v]??null;
};
// chroma above ~10% of the range: blue, warm, green, rose, violet and the slate blues; greys stay as they are
export const isChromatic=value=>{const rgb=rgbOf(value);return !!rgb&&Math.max(...rgb)-Math.min(...rgb)>24;};
const luminance=rgb=>{const [r,g,b]=rgb.map(c=>{c/=255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4;});return 0.2126*r+0.7152*g+0.0722*b;};
const isLightFill=value=>{const rgb=rgbOf(value);return !!rgb&&luminance(rgb)>=0.2;};

const attrRe=name=>new RegExp(`(\\s${name}\\s*=\\s*")([^"]*)(")`);
const getAttr=(tag,name)=>attrRe(name).exec(tag)?.[2];
const setAttr=(tag,name,value)=>attrRe(name).test(tag)?tag.replace(attrRe(name),(_m,a,_v,c)=>a+value+c):tag.replace(/\s*(\/?)>$/,(_m,slash)=>` ${name}="${value}"${slash}>`);
const styleProp=(style,name)=>new RegExp(`(?:^|;)\\s*${name}\\s*:\\s*([^;]+)`).exec(style??'')?.[1]?.trim();
const setStyleProp=(style,name,value)=>{const re=new RegExp(`((?:^|;)\\s*${name}\\s*:\\s*)([^;]+)`);return re.test(style)?style.replace(re,(_m,a)=>a+value):(style.replace(/;?\s*$/,'')+(style.trim()?';':'')+`${name}:${value}`);};

const STROKED=/^(path|line|polyline|polygon|circle|ellipse|rect|use)$/;
const TEXTISH=/^(text|tspan|textPath)$/;

/** Turn one SVG document (no embedded panels) into its black-and-white problem form. Deterministic: the same input gives the same bytes. */
export function monoSvg(svg){
  if(typeof svg!=='string')throw Error('MONO_SVG_INPUT');
  const tags=[...svg.matchAll(/<([a-zA-Z][\w:-]*)\b[^<>]*?\/?>/g)];
  const paint=(tag,name)=>{const style=getAttr(tag,'style');return styleProp(style,name)??getAttr(tag,name);};
  // first pass: line groups (coloured strokes) and fill groups (light coloured fills), in order of appearance
  const strokeSeen=new Map(),strokeGroups=new Map(),fillGroups=new Map();let inkCurve=false;
  for(const m of tags){
    const tag=m[0],el=m[1];
    if(el==='svg')continue;
    const stroke=paint(tag,'stroke');
    if(stroke&&STROKED.test(el)&&isChromatic(stroke)){const key=stroke.toLowerCase(),width=Number(paint(tag,'stroke-width'));const g=strokeSeen.get(key)??{first:strokeSeen.size,width:0};if(Number.isFinite(width))g.width=Math.max(g.width,width);strokeSeen.set(key,g);}
    if(stroke&&!isChromatic(stroke)&&/data-role="curve"/.test(tag)&&!paint(tag,'stroke-dasharray')){const rgb=rgbOf(stroke);if(rgb&&luminance(rgb)<0.2)inkCurve=true;}
    const fill=paint(tag,'fill');
    if(fill&&isChromatic(fill)&&!TEXTISH.test(el)&&isLightFill(fill)){const key=fill.toLowerCase();if(!fillGroups.has(key))fillGroups.set(key,fillGroups.size);}
  }
  // the heaviest group is the main line and stays solid; ties keep the order of first appearance
  [...strokeSeen].sort((x,y)=>y[1].width-x[1].width||x[1].first-y[1].first).forEach(([key],i)=>strokeGroups.set(key,i));
  const start=inkCurve?1:0;
  const dashFor=key=>{
    const index=strokeGroups.get(key)+start;
    if(index===0)return null;
    return DASH_CYCLE[1+(index-1)%(DASH_CYCLE.length-1)];
  };
  const patterns=new Set();
  const fillFor=key=>{
    const k=fillGroups.get(key);
    if(k%2===0)return FILL_GREYS[(k/2)%FILL_GREYS.length];
    const id=`apm-mono-hatch-${k}`;patterns.add(k);return `url(#${id})`;
  };
  const out=svg.replace(/<([a-zA-Z][\w:-]*)\b[^<>]*?\/?>/g,(tag,el)=>{
    if(tag.startsWith('</'))return tag;
    let t=tag;
    const style=getAttr(t,'style');
    // stroke
    const stroke=paint(t,'stroke');
    if(stroke&&isChromatic(stroke)){
      const key=stroke.toLowerCase();
      const inStyle=styleProp(style,'stroke')!==undefined;
      if(inStyle)t=setAttr(t,'style',setStyleProp(getAttr(t,'style'),'stroke',INK));else t=setAttr(t,'stroke',INK);
      if(STROKED.test(el)&&strokeGroups.has(key)&&!paint(t,'stroke-dasharray')){
        const dash=dashFor(key);
        if(dash){
          t=setAttr(t,'stroke-dasharray',dash);
          const width=Number(paint(t,'stroke-width'));
          if(Number.isFinite(width)&&width<DASHED_MIN_WIDTH){
            if(styleProp(getAttr(t,'style'),'stroke-width')!==undefined)t=setAttr(t,'style',setStyleProp(getAttr(t,'style'),'stroke-width',String(DASHED_MIN_WIDTH)));
            else t=setAttr(t,'stroke-width',String(DASHED_MIN_WIDTH));
          }
        }
      }
    }
    // fill
    const fill=paint(t,'fill');
    if(fill&&isChromatic(fill)){
      const key=fill.toLowerCase();
      const value=!TEXTISH.test(el)&&fillGroups.has(key)?fillFor(key):INK;
      if(styleProp(getAttr(t,'style'),'fill')!==undefined)t=setAttr(t,'style',setStyleProp(getAttr(t,'style'),'fill',value));else t=setAttr(t,'fill',value);
    }
    // text colour (currentColor) and gradient stops
    const color=paint(t,'color');
    if(color&&isChromatic(color)){if(styleProp(getAttr(t,'style'),'color')!==undefined)t=setAttr(t,'style',setStyleProp(getAttr(t,'style'),'color',INK));else t=setAttr(t,'color',INK);}
    const stop=paint(t,'stop-color');
    if(stop&&isChromatic(stop)){const g=Math.round(255*Math.min(0.92,Math.max(0.35,luminance(rgbOf(stop))**(1/2.2))));const grey='#'+g.toString(16).padStart(2,'0').repeat(3);
      if(styleProp(getAttr(t,'style'),'stop-color')!==undefined)t=setAttr(t,'style',setStyleProp(getAttr(t,'style'),'stop-color',grey));else t=setAttr(t,'stop-color',grey);}
    return t;
  });
  // CSS in <style> blocks: colours become ink (strokes, text) or the first grey (fills); no per-element dash is possible there, so a stylesheet colour only loses its hue.
  let result=out.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/g,(_m,open,css,close)=>open+css.replace(/(\b(?:stroke|fill|color|stop-color)\s*:\s*)(#[0-9a-fA-F]{3,6}|rgb\([^)]*\))/g,(m2,prop,value)=>{
    if(!isChromatic(value))return m2;
    return prop+(/^fill/.test(prop.trim())&&isLightFill(value)?FILL_GREYS[0]:INK);
  })+close);
  if(patterns.size){
    const defs=[...patterns].sort((a,b)=>a-b).map(k=>{
      const id=`apm-mono-hatch-${k}`,cross=(k-1)/2%2===1,bg=FILL_GREYS[Math.floor(k/2)%FILL_GREYS.length];
      return `<pattern id="${id}" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)"><rect width="7" height="7" fill="${k===1?'#e6e6e6':bg}"/><line x1="0" y1="0" x2="0" y2="7" stroke="${INK}" stroke-width="1.3"/>${cross?`<line x1="0" y1="3.5" x2="7" y2="3.5" stroke="${INK}" stroke-width="1.3"/>`:''}</pattern>`;
    }).join('');
    result=result.replace(/(<svg\b[^>]*>)/,`$1<defs data-role="mono-hatch">${defs}</defs>`);
  }
  return result;
}

const sha=text=>'sha256:'+createHash('sha256').update(Buffer.isBuffer(text)?text:Buffer.from(text,'utf8')).digest('hex');
const PANEL_IMAGE=/(<image id="p(\d+)-panel"[^>]*\shref="data:image\/svg\+xml;base64,)([A-Za-z0-9+/=]+)(")/g;

/** Mono pass on a composed record (construction-candidate-svg-v1 or composite-candidate-svg-v1): the panels embedded as data: images are each made mono,
 *  and the lineage hashes (svgSha256, panelSvgSha256s) are those of the new bytes, so the Archive capture binds exactly what is written. */
export function monoComposed(composed){
  if(!composed||composed.status!=='COMPOSED'||typeof composed.svg!=='string')return composed;
  const hashFormat=composed.lineage?.svgSha256;const bare=typeof hashFormat==='string'&&!hashFormat.startsWith('sha256:');
  const h=bytes=>bare?sha(bytes).slice(7):sha(bytes);
  const panelShas=[];
  let svg=composed.svg.replace(PANEL_IMAGE,(_m,head,panel,b64,tail)=>{
    const bytes=Buffer.from(monoSvg(Buffer.from(b64,'base64').toString('utf8')),'utf8');
    panelShas.push(h(bytes));
    const boundHead=head.replace(/(\sdata-panel-svg-sha=")[^"]*(")/,(_whole,a,b)=>a+h(bytes)+b);
    return boundHead+bytes.toString('base64')+tail;
  });
  svg=monoSvg(svg);
  const lineage=composed.lineage&&typeof composed.lineage==='object'?{...composed.lineage}:composed.lineage;
  if(lineage&&typeof lineage==='object'){
    if(typeof lineage.svgSha256==='string')lineage.svgSha256=h(svg);
    if(Array.isArray(lineage.panelSvgSha256s)&&lineage.panelSvgSha256s.length===panelShas.length)lineage.panelSvgSha256s=panelShas;
  }
  const next={...composed,svg,lineage,problemMono:true};
  if(typeof composed.outputSha256==='string')next.outputSha256=h(svg);
  if(typeof composed.svgSha256==='string')next.svgSha256=h(svg);
  // Keep pre-mono evidence in memory only: never embed original coloured SVG in the student asset.
  if(composed.schemaVersion==='composite-candidate-svg-v1')Object.defineProperty(next,'problemMonoSource',{value:structuredClone(composed),enumerable:false});
  return next;
}

/** The callback must run the existing composed, panel and repair-policy checks on the original.
 * The non-enumerable source intentionally does not survive JSON serialization: missing evidence fails closed. */
export function validateMonoCompositeDerivation(candidate,validateOriginal){
  if(candidate?.schemaVersion!=='composite-candidate-svg-v1'||candidate.problemMono!==true||typeof validateOriginal!=='function')throw Error('MONO_COMPOSITE_INVALID');
  const source=candidate.problemMonoSource;
  if(!source||source.problemMono===true||source.schemaVersion!=='composite-candidate-svg-v1')throw Error('MONO_COMPOSITE_SOURCE_MISSING');
  validateOriginal(source); // existing checks remain authoritative, including original layout repairs
  const checkEmbedded=record=>{
    const tags=[...record.svg.matchAll(/<image id="p(\d+)-panel"[^>]*>/g)];
    const hashes=record.lineage?.panelSvgSha256s;
    if(!Array.isArray(hashes)||!hashes.length||tags.length!==hashes.length)throw Error('MONO_COMPOSITE_PANEL_COUNT_MISMATCH');
    tags.forEach((match,i)=>{
      const tag=match[0],data=/\shref="data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)"/.exec(tag),bound=/\sdata-panel-svg-sha="([^"]+)"/.exec(tag);
      if(Number(match[1])!==i+1||!data||!bound||sha(Buffer.from(data[1],'base64'))!==hashes[i]||bound[1]!==hashes[i])throw Error('MONO_COMPOSITE_PANEL_BINDING_MISMATCH');
    });
  };
  checkEmbedded(source);checkEmbedded(candidate);
  const expected=monoComposed(source);
  if(JSON.stringify(expected)!==JSON.stringify(candidate))throw Error('MONO_COMPOSITE_DERIVATION_MISMATCH');
  return true;
}
