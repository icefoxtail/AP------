import {isProblemFigure} from './problem-mono.mjs';
// A missing role/name is not evidence that a figure belongs to a solution.
export function isKnownSolutionFigure(context={}){
  if(isProblemFigure(context))return false;
  const role=context.plan?.figureRole??context.item?.figureRole;
  if(role!==undefined)return role==='solution';
  const solution=/(?:^|[-_./\\])solution(?:$|[-_./\\])/i;
  return solution.test(String(context.name??context.item?.dir??context.item?.tag??''))||solution.test(String(context.planPath??'').split(/[\\/]/).at(-1));
}
// An opt-in recovery for a measured two-cycle. No extra measurement is used.
// The producer may call this only after the original unpadded figure passed its
// normal rendered-layout and panel audits; the capture gate remains unchanged.
export function compositeCycleTarget(history){
  if(!Array.isArray(history)||history.length!==3)return null;
  const [first,previous,last]=history;
  if(![first,previous,last].every(x=>x&&x.measured&&x.actual))return null;
  const values=history.flatMap(x=>[x.measured.width,x.measured.height,x.actual.width,x.actual.height]);
  if(values.some(x=>!Number.isSafeInteger(x)||x<1))return null;
  const w=last.measured.width;
  if(history.some(x=>x.measured.width!==w||x.actual.width!==w))return null;
  if(first.actual.height!==previous.measured.height||previous.actual.height!==last.measured.height||last.actual.height!==previous.measured.height)return null;
  if(last.actual.height>=last.measured.height)return null;
  return {width:w,naturalHeight:last.actual.height,height:last.measured.height};
}

// The original viewport is nested without a transform and clipped to its old
// bounds. Its prior audit thus cannot be hidden by enlarging the outer canvas.
export function compositeCanvasSvg({width,naturalHeight,height,accessibleNames,body}){
  if(!Number.isSafeInteger(width)||width<1||!Number.isSafeInteger(naturalHeight)||naturalHeight<1||!Number.isSafeInteger(height)||height<naturalHeight||typeof accessibleNames!=='string'||typeof body!=='string')throw Error('COMPOSITE_CYCLE_CANVAS_INVALID');
  const outer=h=>`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${h}" viewBox="0 0 ${width} ${h}" role="img" aria-labelledby="visual-title visual-desc" data-composite="composite-panels-v1">`;
  const natural=outer(naturalHeight)+accessibleNames+body+'</svg>';
  if(height===naturalHeight)return {svg:natural,natural};
  const padded=outer(height)+accessibleNames+`<rect x="0" y="${naturalHeight}" width="${width}" height="${height-naturalHeight}" fill="#fff" data-role="cycle-padding"/><svg x="0" y="0" width="${width}" height="${naturalHeight}" viewBox="0 0 ${width} ${naturalHeight}" overflow="hidden" data-role="natural-viewport">`+body+'</svg></svg>';
  return {svg:padded,natural};
}

const strictlyAudited=value=>value?.status==='COMPOSED'&&value.renderedLayout?.status==='PASS'&&Array.isArray(value.panels)&&value.panels.length===2&&value.panels.every(panel=>panel.status==='COMPOSED'&&panel.staticAudit?.status==='PASS'&&panel.renderedLayout?.status==='PASS');
export function recoverableNormalCompositeCycle({history,problem,normalPanels,composed}){
  if(problem||!normalPanels||!strictlyAudited(composed))return null;
  return compositeCycleTarget(history);
}
export function acceptsCompositeCyclePadding({cycle,natural,padded}){
  if(!cycle||!strictlyAudited(natural)||!strictlyAudited(padded)||!natural.lineage?.svgSha256||padded.lineage?.naturalSvgSha256!==natural.lineage.svgSha256)return false;
  const tag=typeof padded.svg==='string'?padded.svg.match(/^<svg\b[^>]*>/)?.[0]:null;
  const attr=name=>tag?.match(new RegExp(`\\s${name}="([^"]+)"`))?.[1];
  const expectedViewBox=`0 0 ${cycle.width} ${cycle.height}`;
  return attr('width')===String(cycle.width)&&attr('height')===String(cycle.height)&&attr('viewBox')===expectedViewBox&&padded.layout?.cyclePadding?.height===cycle.height&&padded.layout?.cyclePadding?.naturalHeight===cycle.naturalHeight;
}
export const compositeCanvasExceedsLimit=(height,displayScale,limit)=>height*displayScale>limit;
