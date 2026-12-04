"""Independent pinned MathJax italic capital outline audit for B25 named intersections."""
import functools,hashlib,json,math,os,re
from pathlib import Path
N='{http://www.w3.org/2000/svg}'
@functools.lru_cache(maxsize=1)
def references():
 here=Path(__file__).resolve().parent;lock=json.loads((here/'dependency-lock.json').read_text(encoding='utf8'))['node'];root=Path(os.environ.get('GEOMETRY_NODE_MODULES') or here.parents[3]/'.tmp/apmath-visual-engine/dependencies/node_modules');files=['mathjax-full/js/output/svg/fonts/tex/normal.js','mathjax-full/js/output/common/fonts/tex/normal.js'];data=[]
 for name in files:
  blob=(root/name).read_bytes()
  if lock.get(name)!='sha256:'+hashlib.sha256(blob).hexdigest():raise ValueError('INTERSECTION_GLYPH_DEPENDENCY_MISMATCH')
  data.append(blob.decode('utf8'))
 result={}
 for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
  code=format(0x1D434+ord(c)-ord('A'),'X');paths=re.findall(r'(?m)^\s*0x'+code+r": '([^']*)'\s*,?\s*$",data[0]);metrics=re.findall(r'(?m)^\s*0x'+code+r':\s*\[([^\]]+)\]\s*,?\s*$',data[1]);
  if len(paths)!=1 or len(metrics)!=1:raise ValueError('INTERSECTION_GLYPH_REFERENCE_MISSING')
  vals=[float(x.strip()) for x in metrics[0].split(',')[:3]]; italic=re.search(r'\bic:\s*([.0-9]+)',metrics[0]);vals[2]+=float(italic.group(1)) if italic else 0;result[c]=(code,'M'+paths[0]+'Z',*vals)
 return result

def verify(root,label,expected):
 code,expected_path,asc,desc,adv=references()[expected]
 try:
  parent={c:p for p in root.iter() for c in p};layer=parent[label]
  if parent.get(layer) is not root or layer.tag!=N+'g' or layer.attrib!={'data-layer':'90'}:raise ValueError()
  allowed={'id','data-label-kind','data-priority','data-font-px','data-owner','data-fragment-sha','transform'}
  if set(label.attrib)-allowed or label.get('id')!=expected+'-name' or label.get('data-owner')!=expected or label.get('data-label-kind')!='POINT_NAME' or len(label)!=1:raise ValueError()
  tr=re.fullmatch(r'translate\(([-\d.eE+]+)[ ,]([-\d.eE+]+)\)',label.get('transform',''));font=float(label.get('data-font-px',''))
  if not tr or not math.isfinite(font) or font<11:raise ValueError()
  x,y=map(float,tr.groups());v=label[0];w=font*adv;h=font*(asc+desc)
  if v.tag!=N+'svg' or set(v.attrib)!={'width','height','viewBox','data-outline-width','data-outline-height','id','data-owner','data-fact-role'} or v.get('data-owner')!=expected or v.get('data-fact-role')!='DERIVED_INTERMEDIATE' or len(v)!=1:raise ValueError()
  box=[float(z) for z in re.split(r'[ ,]+',v.get('viewBox','').strip())]; outer=v[0]
  if len(box)!=4 or any(not math.isfinite(z) for z in (x,y,*box)) or any(abs(a-b)>.025 for a,b in zip(box,(0,0,w,h))) or any(abs(float(v.get(k,''))-u)>.025 for k,u in [('width',w),('height',h),('data-outline-width',w),('data-outline-height',h)]):raise ValueError()
  visible=[float(z) for z in re.split(r'[ ,]+',root.get('viewBox','').strip())]
  if len(visible)!=4 or any(not math.isfinite(z) for z in visible) or not (visible[0]<=x and visible[1]<=y and x+w<=visible[0]+visible[2] and y+h<=visible[1]+visible[3]):raise ValueError()
  if outer.tag!=N+'g' or set(outer.attrib)!={'data-outline-units-per-em','transform'} or outer.get('data-outline-units-per-em')!='1000' or len(outer)!=1:raise ValueError()
  t=re.fullmatch(r'translate\(([-\d.eE+]+)[ ,]([-\d.eE+]+)\) scale\(([-\d.eE+]+)\)',outer.get('transform',''))
  if not t or abs(float(t.group(1)))>.025 or abs(float(t.group(2))-font*asc)>.025 or abs(float(t.group(3))-font/1000)>1e-7:raise ValueError()
  paint=outer[0]
  if paint.tag!=N+'g' or paint.attrib!={'stroke':'currentColor','fill':'currentColor','stroke-width':'30','transform':'scale(1,-1)'} or len(paint)!=1:raise ValueError()
  mathnode=paint[0]
  if mathnode.tag!=N+'g' or mathnode.attrib!={'data-mml-node':'math'} or len(mathnode)!=1:raise ValueError()
  mi=mathnode[0]
  if mi.tag!=N+'g' or mi.attrib!={'data-mml-node':'mi'} or len(mi)!=1:raise ValueError()
  path=mi[0]
  if path.tag!=N+'path' or set(path.attrib)!={'data-c','d'} or len(path) or path.get('data-c')!=code or path.get('d')!=expected_path:raise ValueError()
  return None
 except (KeyError,TypeError,ValueError,IndexError,OverflowError):return 'INTERSECTION_GLYPH_MISMATCH:'+expected
