"""Prototype independent readback of source arithmetic, arrows and glyph paths."""
import json,math,xml.etree.ElementTree as ET
from decision_flow_glyph_observer import verify_label
NS='{http://www.w3.org/2000/svg}'
def audit(svg,source,positions,sides,description):
 errors=[]
 try:
  root=ET.fromstring(svg); ids={}
  for el in root.iter():
   if el.get('id'):
    if el.get('id') in ids:errors.append('DUPLICATE')
    ids[el.get('id')]=el
  for el in root.iter():
   if el.tag not in {NS+t for t in ('svg','title','desc','rect','g','path','line','polygon','circle')}:errors.append('ELEMENT')
   if el.get('display','').lower()=='none' or el.get('visibility','').lower() in ('hidden','collapse') or any(k in el.attrib for k in ('style','clip-path','mask','filter','fill-rule','clip-rule')):errors.append('HIDDEN')
   for attr in ('opacity','fill-opacity','stroke-opacity'):
    if attr in el.attrib and float(el.get(attr))<1:errors.append('OPACITY')
  states=source['states'];div=source['divisor'];inc=source['increment'];state_set=set(states)
  allowed={'title','desc'}|{'node-'+str(n) for n in states}|{'edge-'+str(n) for n in states}|{'arrow-'+str(n) for n in states}|{'state-'+str(n) for n in states}|{'op-'+str(n) for n in states}
  children=list(root);background=[e for e in children if e.tag==NS+'rect' and not e.get('id')]
  if len(background)!=1 or children.index(background[0])!=2 or background[0].get('fill')!='#fff' or any(e not in background and e.get('id') not in allowed for e in children):errors.append('EXTRA_PAINT')
  if len(state_set)!=len(states):errors.append('DUPLICATE_STATE')
  if root.get('role')!='img' or root.get('aria-labelledby')!='title desc' or ids.get('title') is None or ids['title'].text!='수열의 상태 전이' or ids.get('desc') is None or ids['desc'].text!=description:errors.append('ACCESSIBILITY')
  if root.get('viewBox')!='0 0 1000 600' or root.get('width')!='1000' or root.get('height')!='600':errors.append('VIEWBOX')
  def near(a,b):return abs(float(a)-float(b))<.001
  def label(elid,text,x,y):
   el=ids[elid]
   if el.get('data-text')!=text or not verify_label(el,text):errors.append('GLYPH:'+elid)
   bx,by,w,h=map(float,el.get('data-box').split(','))
   if not near(bx+w/2,x) or not near(by+h/2,y) or el.get('transform') not in (f'translate({bx} {by})',f'translate({bx:g} {by:g})'):errors.append('LABEL_POSITION:'+elid)
  labels=[el for el in children if el.get('id','').startswith(('state-','op-'))]; lines=[el for el in children if el.get('id','').startswith('edge-')]; circles=[el for el in children if el.get('id','').startswith('node-')]
  def rect(el):return tuple(map(float,el.get('data-box').split(',')))
  def boxes(a,b):
   x,y,w,h=a;u,v,p,q=b;return x<u+p and x+w>u and y<v+q and y+h>v
  def hits(line,b):
   x,y,w,h=b;x1=float(line.get('x1'));y1=float(line.get('y1'));dx=float(line.get('x2'))-x1;dy=float(line.get('y2'))-y1;t0,t1=0.,1.
   for a,b in [(-dx,x1-x),(dx,x+w-x1),(-dy,y1-y),(dy,y+h-y1)]:
    if a==0:
     if b<0:return False
    else:
     t=b/a
     if a<0:t0=max(t0,t)
     else:t1=min(t1,t)
     if t0>t1:return False
   return True
  for i,l in enumerate(labels):
   x,y,w,h=rect(l)
   if x<0 or y<0 or x+w>1000 or y+h>600:errors.append('LABEL_BOUNDS')
   if any(boxes(rect(l),rect(other)) for other in labels[i+1:]):errors.append('LABEL_OVERLAP')
   for circle in circles:
    if l.get('id')=='state-'+circle.get('id')[5:]:continue
    cx=float(circle.get('cx'));cy=float(circle.get('cy'));qx=max(x,min(cx,x+w));qy=max(y,min(cy,y+h))
    if math.hypot(cx-qx,cy-qy)<32:errors.append('LABEL_NODE_OVERLAP')
  for i,line in enumerate(lines):
   if any(hits(line,rect(label)) for label in labels):errors.append('EDGE_LABEL_OVERLAP')
   x1=float(line.get('x1'));y1=float(line.get('y1'));x2=float(line.get('x2'));y2=float(line.get('y2'));dx=x2-x1;dy=y2-y1
   for circle in circles:
    if circle.get('id')=='node-'+line.get('id')[5:]:continue
    cx=float(circle.get('cx'));cy=float(circle.get('cy'));t=max(0,min(1,((cx-x1)*dx+(cy-y1)*dy)/(dx*dx+dy*dy)))
    if math.hypot(cx-x1-t*dx,cy-y1-t*dy)<29.9:errors.append('EDGE_NODE_OVERLAP')
   a=(x1,y1);b=(x2,y2)
   def cross(u,v,w):return (v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0])
   for other in lines[i+1:]:
    c=(float(other.get('x1')),float(other.get('y1')));d=(float(other.get('x2')),float(other.get('y2')))
    if cross(a,b,c)*cross(a,b,d)<0 and cross(c,d,a)*cross(c,d,b)<0:errors.append('EDGE_EDGE_CROSS')
  for n in states:
   x,y=positions[str(n)]; node=ids['node-'+str(n)]
   if node.tag!=NS+'circle' or node.get('fill')!='#fff' or node.get('stroke')!='#222' or node.get('stroke-width')!='2.5' or not all(near(node.get(k),v) for k,v in [('cx',x),('cy',y),('r',30)]):errors.append('NODE:'+str(n))
   label('state-'+str(n),str(n),x,y)
   dest=n//div if n%div==0 else n+inc
   if dest not in state_set:errors.append('TRANSITION');continue
   x2,y2=positions[str(dest)];dx=x2-x;dy=y2-y;length=math.hypot(dx,dy);ux=dx/length;uy=dy/length
   x1=x+30*ux;y1=y+30*uy;x2-=30*ux;y2-=30*uy
   line=ids['edge-'+str(n)]
   if line.get('stroke')!='#222' or line.get('stroke-width')!='2.5' or not all(near(line.get(k),v) for k,v in [('x1',x1),('y1',y1),('x2',x2),('y2',y2)]):errors.append('EDGE:'+str(n))
   arrow=ids['arrow-'+str(n)]
   if arrow.get('fill')!='#222':errors.append('ARROW_STYLE')
   pts=[tuple(map(float,p.split(','))) for p in arrow.get('points').split()];need=[(x2,y2),(x2-12*ux+6*uy,y2-12*uy-6*ux),(x2-12*ux-6*uy,y2-12*uy+6*ux)]
   if len(pts)!=3 or any(not near(a,c) or not near(b,d) for (a,b),(c,d) in zip(pts,need)):errors.append('ARROW:'+str(n))
   side=sides.get(str(n),1)
   if side not in (-1,1):errors.append('LABEL_SIDE')
   label('op-'+str(n),('÷'+str(div)) if n%div==0 else ('+'+str(inc)),(x1+x2)/2-uy*42*side,(y1+y2)/2+ux*42*side)
 except Exception as e:errors.append('INVALID:'+str(e))
 return {'status':'PASS' if not errors else 'FAIL','errors':errors,'finalSvgSha256':'sha256:'+__import__('hashlib').sha256(svg.encode('utf-8')).hexdigest()}
