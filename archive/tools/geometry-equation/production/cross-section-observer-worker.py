"""Re-derive the plotted solid and inspect the final SVG points, independently of its JS model."""
import hashlib,json,math,sys,xml.etree.ElementTree as ET
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from visual_engine.math_expression import parse,evaluate
from worker import read_request,VERSION
from cross_section_model import closed_interval_domain

def audit(s,svg):
 closed_interval_domain(s['side'],s['domain'],s.get('parameter',{}))
 env={k:float(evaluate(parse(v),{})) for k,v in s.get('parameter',{}).items()}
 lo,hi=[float(evaluate(parse(v),{})) for v in s['domain']]
 at=float(evaluate(parse(s['sample']),env))
 def side(x):
  try:return float(evaluate(parse(s['side']),{**env,'x':x}))
  except (ValueError,ZeroDivisionError,OverflowError):
   if abs(x-lo)<1e-10 or abs(x-hi)<1e-10:return 0.0
   raise
 def coords(x):
  w=side(x);t=x-lo
  if s['axis']=='X':
   return [[t,0,0],[t,w,0],[t,w,w],[t,0,w]] if s['shape']=='SQUARE' else [[t,0,0],[t,w,0],[t,w/2,w*math.sqrt(3)/2]]
  return [[0,0,t],[w,0,t],[w,w,t],[0,w,t]] if s['shape']=='SQUARE' else [[0,0,t],[w,0,t],[0,w,t]]
 rows=[coords(lo+(hi-lo)*i/100) for i in range(101)]; cut=coords(at)
 def project(p):return [math.sqrt(3)*p[0]/2-p[1]/2,-p[0]/4-math.sqrt(3)*p[1]/4-math.sqrt(3)*p[2]/2]
 maxside=max(side(lo+(hi-lo)*i/100) for i in range(101))
 axes=[([0,0,0],[(hi-lo)*1.08,0,0],'x-axis'),([0,0,0],[0,maxside*1.12,0],'y-axis')] if s['axis']=='X' else [([0,0,0],[0,0,(hi-lo)*1.08],'height-axis')]
 cloud=[project(p) for row in rows for p in row]+[project(p) for p in cut]+[project(p) for a,b,_ in axes for p in (a,b)]
 minx=min(p[0] for p in cloud);maxx=max(p[0] for p in cloud);miny=min(p[1] for p in cloud);maxy=max(p[1] for p in cloud)
 scale=min(410/(maxx-minx),210/(maxy-miny))
 def pos(p):
  x,y=project(p);return [100+(x-minx)*scale,150+(y-miny)*scale]
 root=ET.fromstring(svg); errors=[]
 def verify(attr,key,expected):
  matches=[e for e in root.iter() if e.get(attr)==str(key)]
  if len(matches)!=1: errors.append('SECTION_ELEMENT_MISSING:'+attr+':'+str(key));return
  try:actual=[[float(c) for c in part.split(',')] for part in matches[0].get('points','').split()]
  except ValueError:errors.append('SECTION_BAD_POINTS');return
  if len(actual)!=len(expected) or any(len(a)!=2 or math.dist(a,pos(b))>0.002 for a,b in zip(actual,expected)):
   errors.append('SECTION_GEOMETRY_MISMATCH:'+attr+':'+str(key))
 for start,end,name in axes:
  found=[e for e in root.iter() if e.get('data-axis-id')==name]
  if len(found)!=1:errors.append('SECTION_AXIS_MISSING:'+name)
  else:
   try:
    e=found[0]; a=[float(e.get('x1')),float(e.get('y1'))];b=[float(e.get('x2')),float(e.get('y2'))]
    if math.dist(a,pos(start))>0.002 or math.dist(b,pos(end))>0.002:errors.append('SECTION_AXIS_MISMATCH:'+name)
   except (TypeError,ValueError):errors.append('SECTION_AXIS_MISMATCH:'+name)
 for j in range(len(cut)):verify('data-outline',j,[r[j] for r in rows])
 verify('data-section','representative',cut)
 for i,row in enumerate((rows[0],rows[-1])):
  if any(math.dist(pos(row[0]),pos(v))>0.01 for v in row):verify('data-end',i,row)
  elif any(e.get('data-end')==str(i) for e in root.iter()):errors.append('SECTION_DEGENERATE_END:'+str(i))
 for required in ('sample','formula','lower','upper'):
  found=[e for e in root.iter() if e.get('data-label-id')==required]
  if len(found)!=1 or not list(found[0]):errors.append('SECTION_LABEL_MISSING:'+required)
 return {'status':'PASS' if not errors else 'FAIL','errors':errors,'finalSvgSha256':'sha256:'+hashlib.sha256(svg.encode('utf-8')).hexdigest()}
input_hash,payload=read_request(sys.stdin.buffer.read(4000001))
try: result=audit(payload['section'],payload['svg']); status='OK'
except (ValueError,KeyError,TypeError,IndexError,ZeroDivisionError,OverflowError,ET.ParseError) as error:result={'code':str(error)};status='ERROR'
print(json.dumps({'wireVersion':VERSION,'inputObjectSha256':input_hash,'status':status,'result':result},ensure_ascii=False,allow_nan=False))
