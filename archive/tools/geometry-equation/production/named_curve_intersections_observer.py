"""D-only independent named-curve SVG observer; not connected to production worker."""
from fractions import Fraction
import math,xml.etree.ElementTree as ET
from mpmath.ctx_iv import MPIntervalContext
iv=MPIntervalContext();iv.dps=35

def _q(s):return Fraction(str(s))
def _num(q):return iv.mpf(q.numerator)/q.denominator
def _fn(row,t,derivative=False):
 b=math.log(float(Fraction(row['base']))); c=[float(Fraction(v)) for v in row['coefficients']]
 if row['kind']=='EXPONENTIAL':
  a,k,o=c; val=a*math.exp(b*k*(t-float(Fraction(row.get('shiftX','0')))));return val*k*b if derivative else o+val
 if row['kind']=='LOGARITHMIC':
  a,k,d,o=c; arg=k*t+d
  if arg<=0:raise ValueError('OBS_DOMAIN')
  return a*k/(arg*b) if derivative else o+a*math.log(arg)/b
 raise ValueError('OBS_KIND')
def _derivative_interval(row,lo,hi):
 def q(s):return _num(Fraction(str(s)))
 x=iv.mpf([q(lo).a,q(hi).b]);b=iv.ln(q(row['base']));c=[q(v) for v in row['coefficients']]
 if row['kind']=='EXPONENTIAL':
  a,k,_=c;return a*k*b*iv.exp(b*k*(x-q(row.get('shiftX','0'))))
 if row['kind']=='LOGARITHMIC':
  a,k,d,_=c;arg=k*x+d
  if arg.a<=0:raise ValueError('OBS_DOMAIN')
  return a*k/(arg*b)
 raise ValueError('OBS_KIND')
def _visible(node,parent,allow_self_transform=False):
 first=True
 while node is not None:
  attrs={k.lower():v.lower().replace(' ','') for k,v in node.attrib.items()}
  style={}
  for part in attrs.get('style','').split(';'):
   if ':' in part:
    k,v=part.split(':',1);style[k]=v
  if attrs.get('display',style.get('display'))=='none' or attrs.get('visibility',style.get('visibility')) in ('hidden','collapse'):return False
  if any(k in attrs or k in style for k in ('class','filter','color')):return False
  if ('transform' in attrs and not(first and allow_self_transform)) or 'clip-path' in attrs or 'mask' in attrs or 'clip-path' in style or 'mask' in style:return False
  for key in ('opacity','fill-opacity'):
   raw=attrs.get(key,style.get(key,'1'))
   try:
    if float(raw)<=0 or not math.isfinite(float(raw)):return False
   except ValueError:return False
  first=False
  node=parent.get(node)
 return True

def audit_named(plan,root,transform,label_check,model=False,glyph_check=None):
 raw=plan.get('namedIntersections',[])
 if not raw:return []
 errors=[]; parents={c:p for p in root.iter() for c in p};source={c.get('id'):c for c in plan.get('curves',[])}
 features=plan.get('multiCurveFeatures',{}).get('namedIntersections',[]);items={x.get('id'):x for x in features if isinstance(x,dict)}
 if not isinstance(features,list) or len(items)!=len(raw) or len(features)!=len(raw):return ['INTERSECTION_OBSERVER_INVENTORY']
 ids=set()
 try:
  if any(n.tag.split('}')[-1] in ('style','script','foreignObject') for n in root.iter()):raise ValueError('OBS_STYLE')
  sx,sy,scale=transform['sx'],transform['sy'],transform['displayScale'];vp=plan['viewport'];xmin,xmax,ymin,ymax=map(float,vp)
  view=list(map(float,root.attrib['viewBox'].replace(',',' ').split()))
  if len(view)!=4 or not all(math.isfinite(v) for v in view) or view[2]<=0 or view[3]<=0 or sx<=0 or sy<=0 or scale<=0:raise ValueError('OBS_VIEWBOX')
  for item in raw:
   name=item['id']; pair=item['curves'];a,b=map(_q,item['bracket']); c1,c2=(source[k] for k in pair)
   if name in ids or len(pair)!=2 or pair[0]==pair[1] or any(c.get('abs') or c.get('inverseOf') for c in (c1,c2)):raise ValueError('OBS_SPEC')
   ids.add(name);d1=list(map(_q,c1['domain']));d2=list(map(_q,c2['domain']));lo=max(d1[0],d2[0],_q(vp[0]));hi=min(d1[1],d2[1],_q(vp[1]))
   if not lo<=a<b<=hi:raise ValueError('OBS_BRACKET')
   signs=set()
   for i in range(128):
    left=lo+(hi-lo)*Fraction(i,128);right=lo+(hi-lo)*Fraction(i+1,128);d=_derivative_interval(c1,left,right)-_derivative_interval(c2,left,right)
    sg=1 if d.a>0 else -1 if d.b<0 else 0
    if not sg:raise ValueError('OBS_UNIQUENESS')
    signs.add(sg)
   if len(signs)!=1:raise ValueError('OBS_UNIQUENESS')
   left=float(a);right=float(b);f=lambda x:_fn(c1,x)-_fn(c2,x);fl,fr=f(left),f(right)
   if not math.isfinite(fl) or not math.isfinite(fr) or fl*fr>=0:raise ValueError('OBS_BRACKET')
   for _ in range(64):
    mid=(left+right)/2;fm=f(mid)
    if fm==0:left=right=mid;break
    if fl*fm<0:right=mid
    else:left=mid;fl=fm
   x=(left+right)/2;y=_fn(c1,x);feature=items[name]
   if feature.get('curves')!=pair or not math.isfinite(float(feature['x'])) or not math.isfinite(float(feature['y'])) or abs(float(feature['x'])-x)*sx*scale>.01 or abs(float(feature['y'])-y)*sy*scale>.01:errors.append('INTERSECTION_MODEL_MISMATCH:'+name)
   if model:continue  # graph model has curves; final compositor adds the named points
   found=[n for n in root.iter() if n.get('id')==name and n.tag.split('}')[-1]=='circle']
   if len(found)!=1:errors.append('INTERSECTION_POINT_MISSING:'+name);continue
   node=found[0];px=float(node.get('cx'));py=float(node.get('cy'));gotx=(px-transform['originX'])/sx;goty=(transform['originY']-py)/sy
   if not _visible(node,parents) or not (view[0]<px<view[0]+view[2] and view[1]<py<view[1]+view[3]) or node.get('data-role')!='point' or float(node.get('r','0'))<2 or node.get('fill') not in ('#111','#111111','black') or abs(gotx-x)*sx*scale>.35 or abs(goty-y)*sy*scale>.35 or not(xmin<gotx<xmax and ymin<goty<ymax):errors.append('INTERSECTION_POINT_MISMATCH:'+name)
   labels=[n for n in root.iter() if n.get('id')==name+'-name']
   if len(labels)!=1 or not _visible(labels[0],parents,True):errors.append('INTERSECTION_LABEL_HIDDEN:'+name)
   else:
    if glyph_check is None:
     from named_intersection_glyph_observer import verify as glyph_check
    issue=glyph_check(root,labels[0],name)
    if issue:errors.append(issue)
   errors.extend(label_check(root,name))
  return errors
 except (OSError,KeyError,TypeError,ValueError,OverflowError,ZeroDivisionError):return errors+['INTERSECTION_OBSERVER_UNSUPPORTED']
