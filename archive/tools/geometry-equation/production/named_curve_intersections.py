"""D-only B25 proof. Consumes graph_framing.multi_curve_source outputs; not registered in engine."""
from fractions import Fraction
import math,re
from mpmath.ctx_iv import MPIntervalContext
iv=MPIntervalContext();iv.dps=35

def rat(v):
 if not isinstance(v,str) or not re.fullmatch(r'-?(?:0|[1-9]\d{0,5})(?:/[1-9]\d{0,5})?',v):raise ValueError('INTERSECTION_RATIONAL_INVALID')
 return Fraction(v)
def I(q):return iv.mpf(q.numerator)/q.denominator
def interval(a,b):return iv.mpf([I(a).a,I(b).b])
def sign(z):
 if z.a>0:return 1
 if z.b<0:return -1
 return 0

def values(curve,x):
 if curve.get('abs') or curve.get('inverseOf') or curve.get('kind') not in ('EXPONENTIAL','LOGARITHMIC'):raise ValueError('INTERSECTION_KIND_UNSUPPORTED')
 b=I(curve['base']);l=iv.ln(b); c=[I(q) for q in curve['coefficients']]
 if curve['kind']=='EXPONENTIAL':
  a,k,v=c; y=a*iv.exp(l*k*(x-I(curve['shiftX'])))+v; return y,a*k*l*iv.exp(l*k*(x-I(curve['shiftX'])))
 a,k,b,c=c;arg=k*x+b
 if arg.a<=0:raise ValueError('INTERSECTION_DOMAIN_INVALID')
 return c+a*iv.ln(arg)/l,a*k/(arg*l)

def solve(curves,row,window):
 if not isinstance(row,dict) or set(row)!={'id','curves','bracket'} or not re.fullmatch(r'[A-Z]',str(row['id'])):raise ValueError('INTERSECTION_SPEC_INVALID')
 ids=row['curves'];br=row['bracket']
 if not isinstance(ids,list) or len(ids)!=2 or ids[0]==ids[1] or any(k not in curves for k in ids):raise ValueError('INTERSECTION_PAIR_INVALID')
 if not isinstance(br,list) or len(br)!=2:raise ValueError('INTERSECTION_BRACKET_INVALID')
 a,b=map(rat,br);c1,c2=(curves[k] for k in ids)
 lo=max(c1['interval'][0],c2['interval'][0],window[0]);hi=min(c1['interval'][1],c2['interval'][1],window[1])
 if not(lo<=a<b<=hi):raise ValueError('INTERSECTION_BRACKET_OUTSIDE')
 def f(x):return values(c1,x)[0]-values(c2,x)[0]
 signs=set()
 for j in range(128):
  start=lo+(hi-lo)*Fraction(j,128);end=lo+(hi-lo)*Fraction(j+1,128);x=interval(start,end)
  slope=values(c1,x)[1]-values(c2,x)[1];s=sign(slope)
  if not s:raise ValueError('INTERSECTION_UNIQUENESS_UNPROVEN')
  signs.add(s)
 if len(signs)!=1:raise ValueError('INTERSECTION_UNIQUENESS_UNPROVEN')
 left_sign,right_sign=sign(f(I(a))),sign(f(I(b)))
 if not left_sign or not right_sign or left_sign==right_sign:raise ValueError('INTERSECTION_BRACKET_NO_CROSSING')
 for _ in range(80):
  if b-a<Fraction(1,10**12):break
  mid=(a+b)/2;s=sign(f(I(mid)))
  if not s:raise ValueError('INTERSECTION_CONVERGENCE_UNPROVEN')
  if s==left_sign:a=mid
  else:b=mid
 x=(a+b)/2;y=values(c1,I(x))[0]
 return {'id':row['id'],'curves':ids,'x':float(x),'y':float(y.mid),'isolationWidth':float(b-a)}
