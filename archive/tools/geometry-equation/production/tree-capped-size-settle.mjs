// One bounded TREE recovery after its row pitch changes the real SVG size.
// The already selected font must be at its policy maximum, so a successful
// second measurement cannot require a larger font. All normal gates still run.
const sizeFromSvg=svg=>{
  const root=typeof svg==='string'?svg.match(/^\s*<svg\b[^>]*>/)?.[0]:null;
  if(!root)return null;
  const w=root.match(/\bwidth="(\d+)"/),h=root.match(/\bheight="(\d+)"/),v=root.match(/\bviewBox="0 0 (\d+) (\d+)"/);
  if(!w||!h||!v||w[1]!==v[1]||h[1]!==v[2])return null;
  const width=Number(w[1]),height=Number(h[1]);
  return Number.isSafeInteger(width)&&Number.isSafeInteger(height)&&width>0&&height>0?{width,height}:null;
};
const strict=x=>x?.status==='COMPOSED'&&x.staticAudit?.status==='PASS'&&x.renderedLayout?.status==='PASS';
const same=(a,b)=>a?.width===b?.width&&a?.height===b?.height;
export async function settleCappedTreeSize({model,size,measured,composed,rc,tag='',sizeOf,measure,compose}){
  const original={measured,composed};
  if(model?.kind!=='TREE'||!strict(composed)||!(composed.rowScale>1))return original;
  const policy=measured?.policy,cap=policy?.maximumBaseFontPx;
  if(!Number.isFinite(cap)||policy.baseFontPx!==cap)return original;
  const actual=sizeFromSvg(composed.svg),expected=sizeOf(model,{fontPx:cap,rowScale:composed.rowScale,...(rc??{})});
  if(!actual||!same(actual,{width:Math.max(size.width,expected.width),height:Math.max(size.height,expected.height)})||same(actual,size)||actual.width<size.width||actual.height<size.height)return original;
  try{
    const nextMeasured=await measure(actual,`${tag}-tree-cap`);
    if(nextMeasured?.policy?.baseFontPx!==cap||nextMeasured.policy.maximumBaseFontPx!==cap)return original;
    const next=await compose(nextMeasured,{minSize:actual,rowScale:composed.rowScale,...(rc??{})});
    if(!strict(next)||next.rowScale!==composed.rowScale||!same(sizeFromSvg(next.svg),actual))return original;
    return {measured:nextMeasured,composed:next};
  }catch{return original;}
}
