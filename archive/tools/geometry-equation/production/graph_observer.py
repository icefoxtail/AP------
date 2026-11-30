"""Independent final-polyline observer. Does not import producer/sampler helpers.

Scope: rational-coefficient degree <=4 polynomial plus exactly split Q(sqrt(r)) cubics, rational with denominator
degree <=2, sqrt of a positive-slope affine polynomial. Uses conservative
second-derivative bounds; sqrt boundary uses its exact secant envelope.
"""
import bisect
import math
import re
import xml.etree.ElementTree as ET
from fractions import Fraction
import sympy as S
x = S.Symbol('x', real=True)

def polynomial(values, limit):
    if not isinstance(values,list) or not 1<=len(values)<=limit+1: raise ValueError('UNSUPPORTED_POLYNOMIAL_DEGREE')
    if any(isinstance(value,str) and 'sqrt' in value for value in values):
        if limit!=4 or any(not isinstance(value,str) or len(value)>64 for value in values):raise ValueError('INVALID_COEFFICIENT')
        radicands={int(value) for text in values for value in re.findall(r'sqrt\((\d+)\)',text)}
        if len(radicands)!=1:raise ValueError('INVALID_COEFFICIENT')
        radicand=next(iter(radicands))
        if radicand<=1 or any(power!=1 for power in S.factorint(radicand).values()):raise ValueError('INVALID_COEFFICIENT')
        radical=S.sqrt(radicand);field=S.QQ.algebraic_field(radical)
        try:
            coefficients=[_pp_exact(value) for value in values]
            for coefficient in coefficients:field.from_sympy(coefficient)
            result=S.Poly(sum(coefficient*x**i for i,coefficient in enumerate(coefficients)),x,extension=radical)
        except (ValueError,TypeError,NotImplementedError):raise ValueError('INVALID_COEFFICIENT') from None
        if result.degree()!=3 or any(factor.degree()!=1 for poly in (result,result.diff(),result.diff().diff()) for factor,_ in poly.factor_list()[1]):raise ValueError('UNSUPPORTED_ALGEBRAIC_POLYNOMIAL_FACTORISATION')
        return result
    if any(not isinstance(v,str) or len(v)>64 or not re.fullmatch(r'-?\d+(?:/\d+)?',v) for v in values): raise ValueError('INVALID_COEFFICIENT')
    if any('/' in value and int(value.split('/',1)[1])==0 for value in values):raise ValueError('INVALID_COEFFICIENT')
    return S.Poly(sum(S.Rational(v)*x**i for i,v in enumerate(values)),x)

def real_roots(poly,lo,hi):
    if poly.is_zero: return []
    if getattr(poly.domain,'is_AlgebraicField',False):
        try:
            factors=poly.factor_list()[1]
            if any(factor.degree()!=1 for factor,_ in factors):raise ValueError
            roots=[(S.cancel(-factor.nth(0)/factor.nth(1)),int(multiplicity)) for factor,multiplicity in factors]
            if any(root.is_real is not True for root,_ in roots):raise ValueError
        except (ValueError,TypeError,NotImplementedError):raise ValueError('UNSUPPORTED_ALGEBRAIC_POLYNOMIAL_FACTORISATION') from None
        return [(float(root),multiplicity) for root,multiplicity in sorted(roots,key=lambda row:float(row[0])) if float(root)>=lo and float(root)<=hi]
    if poly.domain==S.EX:
        # Display-frame crossings are not source features. For a q(sqrt(r)) curve their exact cubic roots need not remain in that
        # field after subtracting an arbitrary viewport level, so isolate those clipping cuts numerically at high precision only.
        radical_atoms={atom for value in poly.all_coeffs() for atom in S.sympify(value).atoms(S.Pow) if atom.exp==S.Rational(1,2) and atom.base.is_Integer and atom.base>1}
        radicands={int(atom.base) for atom in radical_atoms}
        if len(radicands)==1:
            radicand=next(iter(radicands))
            if all(power==1 for power in S.factorint(radicand).values()):
                radical=S.sqrt(radicand);field=S.QQ.algebraic_field(radical)
                try:
                    for value in poly.all_coeffs():field.from_sympy(S.sympify(value))
                    exact=S.Poly(poly.as_expr(),x,extension=radical)
                    roots=[]
                    for root in exact.nroots(n=60,maxsteps=500):
                        real,imag=S.re(root),S.im(root)
                        if abs(S.N(imag,60))<S.Float('1e-45',60):
                            value=float(S.N(real,30))
                            if lo<=value<=hi:roots.append((value,1))
                    return sorted(roots)
                except (ValueError,TypeError,NotImplementedError):raise ValueError('UNSUPPORTED_ALGEBRAIC_CLIPPING_ROOTS') from None
    # Exact rational root isolation, retaining multiplicity and clustered roots.
    return [(float((a+b)/2),multiplicity) for (a,b),multiplicity in poly.intervals(eps=S.Rational(1,10**14)) if float(b)>=lo and float(a)<=hi]

# A repeated root is the touch/crossing point of the curve with the x-axis. These checks read only the FINAL polyline: the point where it
# meets the axis, the sign on each side, and (for multiplicity 3 or 4) how wide the flat band around the axis is. The multiplicities
# themselves are recomputed from the source polynomial by real_roots, never taken from the producer.
ROOT_AXIS_PROBE_CSS_PX=10.0
ROOT_AXIS_TOUCH_TOLERANCE_CSS_PX=.35
ROOT_FLAT_BAND_CSS_PX=3.0
ROOT_FLAT_MIN_WIDTH_CSS_PX=12.0

def root_axis_behaviour_errors(roots,points,transform):
    errors=[]
    if not roots or not points:return errors
    sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale']
    if not math.isfinite(sx) or not math.isfinite(sy) or sx<=0 or sy<=0:return errors
    ordered=sorted(points,key=lambda point:point[0])
    xs=[point[0] for point in ordered]
    def value_at(x):
        index=bisect.bisect_left(xs,x)
        if index<len(ordered) and abs(xs[index]-x)<=1e-12:return ordered[index][1]
        if index==0:return ordered[0][1] if (ordered[0][0]-x)*sx<=ROOT_AXIS_PROBE_CSS_PX else None
        if index>=len(ordered):return ordered[-1][1] if (x-ordered[-1][0])*sx<=ROOT_AXIS_PROBE_CSS_PX else None
        (x0,y0),(x1,y1)=ordered[index-1],ordered[index]
        if x1==x0:return y1
        return y0+(y1-y0)*(x-x0)/(x1-x0)
    def sign(value):
        return 1 if value>0 else -1 if value<0 else 0
    for root,multiplicity in roots:
        if not xs[0]-1e-12<=root<=xs[-1]+1e-12:continue
        on_axis=value_at(root)
        if on_axis is None or abs(on_axis)*sy>ROOT_AXIS_TOUCH_TOLERANCE_CSS_PX:errors.append('OVERVIEW_ROOT_NOT_ON_OBSERVED_AXIS')
        probe=ROOT_AXIS_PROBE_CSS_PX/sx
        left,right=value_at(root-probe),value_at(root+probe)
        if left is None or right is None:errors.append('OVERVIEW_ROOT_NEIGHBOURHOOD_MISSING');continue
        left_sign,right_sign=sign(left),sign(right)
        if multiplicity%2==0:
            if left_sign*right_sign<0 or left_sign==0 or right_sign==0:errors.append('OVERVIEW_EVEN_ROOT_CROSSES_AXIS')
        else:
            if left_sign*right_sign>=0:errors.append('OVERVIEW_ODD_ROOT_DOES_NOT_CROSS_AXIS')
            if multiplicity>=3:
                # Crossing with flattening: the curve stays inside a thin band around the axis over a readable width (a straight crossing
                # would leave it almost at once).
                band=[point for point in ordered if abs(point[1])*sy<=ROOT_FLAT_BAND_CSS_PX and abs(point[0]-root)*sx<=60]
                width=(max(point[0] for point in band)-min(point[0] for point in band))*sx if len(band)>=2 else 0.0
                if width<ROOT_FLAT_MIN_WIDTH_CSS_PX:errors.append('OVERVIEW_ODD_ROOT_NOT_FLAT')
    return errors

def polynomial_feature_inventory(poly,lo,hi):
    groups=[]
    def add(root,role,key,multiplicity):
        value=float(poly.eval(S.Rational(str(root))))
        row=next((item for item in groups if abs(item['x']-root)<=1e-12*max(1,abs(root)) and abs(item['y']-value)<=1e-12*max(1,abs(value))),None)
        if row is None:
            row={'x':root,'y':value,'roles':set(),'multiplicity':{'root':None,'derivative':None,'secondDerivative':None}}
            groups.append(row)
        row['roles'].add(role);row['multiplicity'][key]=int(multiplicity)
    for root,multiplicity in real_roots(poly,lo,hi):add(root,'ROOT','root',multiplicity)
    for root,multiplicity in real_roots(poly.diff(),lo,hi):add(root,'STATIONARY_EXTREMUM' if multiplicity%2 else 'STATIONARY_INFLECTION','derivative',multiplicity)
    for root,multiplicity in real_roots(poly.diff().diff(),lo,hi):
        if multiplicity%2:add(root,'INFLECTION','secondDerivative',multiplicity)
    order={'ROOT':0,'STATIONARY_EXTREMUM':1,'STATIONARY_INFLECTION':2,'INFLECTION':3}
    groups.sort(key=lambda row:(row['x'],row['y']))
    rows=[{'id':f'feature-{index}','kind':'POLYNOMIAL_FEATURE','x':row['x'],'y':row['y'],'roles':sorted(row['roles'],key=lambda role:order[role]),'multiplicity':row['multiplicity']} for index,row in enumerate(groups,1)]
    directions=expected_end_directions(poly);left_slope='DOWN' if directions['left']=='UP' else 'UP'
    rows.extend([{'id':'tail-left','kind':'TAIL_DIRECTION','side':'LEFT','endpointX':lo,'direction':directions['left'],'slopeDirection':left_slope},{'id':'tail-right','kind':'TAIL_DIRECTION','side':'RIGHT','endpointX':hi,'direction':directions['right'],'slopeDirection':directions['right']}])
    return rows

def expected_end_directions(poly):
    degree=poly.degree();leading=poly.LC();sign=1 if leading>0 else -1
    left=sign if degree%2==0 else -sign
    return {'left':'UP' if left>0 else 'DOWN','right':'UP' if sign>0 else 'DOWN'}

def _hidden_overview_point_errors(plan,poly,point,index,root,transform):
    """Bind the marker to the exact curve point, then look for its suppressed coordinate label or leader."""
    ident=point['id']
    marker_id=f'required-point-{index}'
    try:
        exact=(plan.get('exactCoordinates') or {}).get(ident)
        if exact is None:
            px,py=(S.Rational(str(point[key])) for key in ('x','y'))
        else:
            px,py=(_pp_exact(value.replace(' ','')) for value in exact)
        if any(abs(float(value)-point[key])>1e-9*max(1,abs(point[key])) for key,value in (('x',px),('y',py))):
            return ['EXACT_COORDINATES_MISMATCH:'+ident]
        if S.simplify(poly.eval(px)-py)!=0:
            return ['OVERVIEW_REQUIRED_FEATURE_NOT_ON_CURVE:'+ident]
    except (ValueError,TypeError,AttributeError):
        return ['EXACT_COORDINATES_MISMATCH:'+ident]

    errors=[]
    markers=[node for node in root.iter() if node.get('id')==marker_id]
    marker=markers[0] if len(markers)==1 else None
    if marker is None or marker.tag.split('}')[-1]!='circle' or marker.get('data-role')!='point':
        errors.append('OVERVIEW_REQUIRED_FEATURE_DOT_MISSING:'+ident)
    else:
        try:
            cx,cy,radius=(float(marker.get(key)) for key in ('cx','cy','r'))
            expected_x=transform['originX']+float(px)*transform['sx']
            expected_y=transform['originY']-float(py)*transform['sy']
            if (not all(math.isfinite(value) for value in (cx,cy,radius)) or radius<=0 or
                marker.get('fill') not in ('#111','#000','black') or
                max(abs(cx-expected_x),abs(cy-expected_y))*transform['displayScale']>.35):
                errors.append('OVERVIEW_REQUIRED_FEATURE_DOT_MISMATCH:'+ident)
        except (TypeError,ValueError):
            errors.append('OVERVIEW_REQUIRED_FEATURE_DOT_MISMATCH:'+ident)
    prefix=marker_id+'-coordinate'
    if any((node.get('id') or '').startswith(prefix) or (node.get('data-owner-label') or '').startswith(prefix) or
           (node.get('data-owner')==marker_id and node.get('data-label-kind')=='COORDINATE_LABEL') for node in root.iter()):
        errors.append('COORDINATE_BAND_HIDDEN_POINT_SHOWN:'+ident)
    return errors

def cubic_quartic_overview_audit(plan,poly,points,transform,root):
    if poly.degree() not in (3,4):return {'status':'UNSUPPORTED','errors':['UNSUPPORTED_CUBIC_QUARTIC_OVERVIEW_DEGREE']}
    if plan.get('sourceDomain')!={'kind':'ALL_REALS'}:return {'status':'UNSUPPORTED','errors':['CUBIC_QUARTIC_SOURCE_DOMAIN_UNSUPPORTED']}
    if plan.get('overviewPolicy')!='POLYNOMIAL_CUBIC_QUARTIC_OVERVIEW_v1':return {'status':'UNSUPPORTED','errors':['CUBIC_QUARTIC_OVERVIEW_POLICY_REQUIRED']}
    xmin,xmax,ymin,ymax=plan['viewport'];lo,hi=plan['domain'];errors=[]
    roots=real_roots(poly,lo,hi)
    expected=polynomial_feature_inventory(poly,lo,hi);declared=plan.get('overviewFeatures')
    feature_policy={'schemaVersion':'POLYNOMIAL_CUBIC_QUARTIC_FEATURE_POLICY_v1','repeatedSourceRootPolicy':'EXACT_MULTIPLICITY','tangencyPolicy':'TOUCHES_AXIS_EVEN_CROSSES_ODD','minimumDistinctFeatureSeparationCssPx':1,'stationaryInflectionPolicy':'MERGE_ROLES_AT_SAME_POINT'}
    if plan.get('overviewFeaturePolicy')!=feature_policy:errors.append('OVERVIEW_FEATURE_POLICY_BINDING_MISMATCH')
    if not isinstance(declared,list) or len(declared)!=len(expected):errors.append('OVERVIEW_FEATURE_INVENTORY_MISMATCH')
    else:
        for actual,wanted in zip(declared,expected):
            if not isinstance(actual,dict):errors.append('OVERVIEW_FEATURE_INVENTORY_MISMATCH');break
            if wanted['kind']=='TAIL_DIRECTION':
                if set(actual)!={'id','kind','side','endpointX','direction','slopeDirection'} or actual.get('id')!=wanted['id'] or actual.get('side')!=wanted['side'] or actual.get('direction')!=wanted['direction'] or actual.get('slopeDirection')!=wanted['slopeDirection'] or not isinstance(actual.get('endpointX'),(int,float)) or abs(actual['endpointX']-wanted['endpointX'])>1e-10:
                    errors.append('OVERVIEW_TAIL_DIRECTION_INVENTORY_MISMATCH');break
            else:
                if set(actual)!={'id','kind','x','y','roles','multiplicity'}:
                    errors.append('OVERVIEW_FEATURE_INVENTORY_MISMATCH');break
                tolerance_x=1e-8*max(1,abs(wanted['x']));tolerance_y=1e-8*max(1,abs(wanted['y']))
                if actual['id']!=wanted['id'] or actual['kind']!=wanted['kind'] or actual['roles']!=wanted['roles'] or actual['multiplicity']!=wanted['multiplicity'] or not isinstance(actual['x'],(int,float)) or not isinstance(actual['y'],(int,float)) or not math.isfinite(actual['x']) or not math.isfinite(actual['y']) or abs(actual['x']-wanted['x'])>tolerance_x or abs(actual['y']-wanted['y'])>tolerance_y:
                    errors.append('OVERVIEW_FEATURE_INVENTORY_MISMATCH');break
    end_directions=expected_end_directions(poly)
    if plan.get('overviewEndDirections')!=end_directions:errors.append('OVERVIEW_END_DIRECTION_BINDING_MISMATCH')
    width=(xmax-xmin)*transform['sx']*transform['displayScale'];height=(ymax-ymin)*transform['sy']*transform['displayScale']
    if not (xmin<0<xmax and ymin<0<ymax):errors.append('OVERVIEW_AXES_ORIGIN_NOT_VISIBLE')
    feature_rows=[{'id':row['id'],'kind':row['kind'],'modelPoint':[row['x'],row['y']],'roles':row['roles'],'multiplicity':row['multiplicity']} for row in expected if row['kind']=='POLYNOMIAL_FEATURE']
    px_tol=.35/max(1e-12,transform['sx']*transform['displayScale']);py_tol=.35/max(1e-12,transform['sy']*transform['displayScale'])
    math_features=[feature for feature in expected if feature['kind']=='POLYNOMIAL_FEATURE']
    for feature in math_features:
        fx,fy=feature['x'],feature['y']
        if not xmin+.05*(xmax-xmin)<fx<xmax-.05*(xmax-xmin) or not ymin+.05*(ymax-ymin)<fy<ymax-.05*(ymax-ymin):errors.append('OVERVIEW_FEATURE_OUTSIDE_INTERIOR:'+feature['id'])
        if not any(abs(point[0]-fx)<=px_tol and abs(point[1]-fy)<=py_tol for point in points):errors.append('OVERVIEW_FEATURE_NOT_OBSERVED:'+feature['id'])
    required=plan.get('requiredPoints',[])
    band=plan.get('coordinateBand')
    hidden=band['hide'] if isinstance(band,dict) and isinstance(band.get('hide'),list) else []
    for index,point in enumerate(required,1):
        if not isinstance(point,dict) or set(point)!={'id','x','y'}:errors.append('INVALID_REQUIRED_GRAPH_POINT');continue
        px,py=float(point['x']),float(point['y'])
        if not xmin+.05*(xmax-xmin)<=px<=xmax-.05*(xmax-xmin) or not ymin+.05*(ymax-ymin)<=py<=ymax-.05*(ymax-ymin):errors.append('OVERVIEW_REQUIRED_FEATURE_CLIPPED:'+point['id'])
        if not any(abs(q[0]-px)<=px_tol and abs(q[1]-py)<=py_tol for q in points):errors.append('OVERVIEW_REQUIRED_FEATURE_NOT_OBSERVED:'+point['id'])
        exact_y=float(poly.eval(S.Rational(str(px))))
        if abs(exact_y-py)>1e-8:errors.append('OVERVIEW_REQUIRED_FEATURE_NOT_ON_CURVE:'+point['id'])
        if point['id'] in hidden:errors.extend(_hidden_overview_point_errors(plan,poly,point,index,root,transform))
    critical=[row for row in math_features if any(role.startswith('STATIONARY_') for role in row['roles'])]
    if not critical:critical=[row for row in math_features if 'INFLECTION' in row['roles']]
    sorted_points=sorted(points,key=lambda point:point[0]);tails={row['side']:row for row in expected if row['kind']=='TAIL_DIRECTION'};arms=[]
    if not critical:errors.append('OVERVIEW_CRITICAL_FEATURE_MISSING')
    elif len(sorted_points)<3:errors.append('OVERVIEW_FINAL_CURVE_POINTS_MISSING')
    else:
        if abs(sorted_points[0][0]-lo)*transform['sx']*transform['displayScale']>.5:errors.append('OVERVIEW_LEFT_END_EXIT_MISSING')
        if abs(sorted_points[-1][0]-hi)*transform['sx']*transform['displayScale']>.5:errors.append('OVERVIEW_RIGHT_END_EXIT_MISSING')
        left_anchor=min(critical,key=lambda row:row['x']);right_anchor=max(critical,key=lambda row:row['x'])
        for side,anchor in [('LEFT',left_anchor),('RIGHT',right_anchor)]:
            arm=[point for point in sorted_points if point[0]<=anchor['x']+px_tol] if side=='LEFT' else [point for point in sorted_points if point[0]>=anchor['x']-px_tol]
            if len(arm)<3:errors.append('OVERVIEW_'+side+'_END_ARM_MISSING');arms.append({'side':side,'status':'FAIL'});continue
            horizontal=max(abs(point[0]-anchor['x'])*transform['sx']*transform['displayScale'] for point in arm)
            vertical=max(abs(point[1]-anchor['y'])*transform['sy']*transform['displayScale'] for point in arm)
            # Read the end direction over a fixed 20 CSS px of horizontal travel instead of a fixed sample count:
            # the sampler's step is dense on a tall cubic, so three samples can span under 5 CSS px and hide a
            # perfectly readable arm. The same 5 px vertical threshold and the same slope direction are required.
            if side=='LEFT':
                edge=[arm[0]]
                for point in arm[1:]:
                    edge.append(point)
                    if (point[0]-arm[0][0])*transform['sx']*transform['displayScale']>=20:break
            else:
                edge=[arm[-1]]
                for point in reversed(arm[:-1]):
                    edge.append(point)
                    if (arm[-1][0]-point[0])*transform['sx']*transform['displayScale']>=20:break
                edge.reverse()
            delta=edge[-1][1]-edge[0][1];trend=abs(delta)*transform['sy']*transform['displayScale']
            tail=tails.get(side);direction=tail['direction'] if tail else None;slope=tail['slopeDirection'] if tail else None
            trend_matches=(delta>0 and slope=='UP') or (delta<0 and slope=='DOWN')
            if horizontal<max(20,width*.12):errors.append('OVERVIEW_'+side+'_ARM_TOO_NARROW')
            if vertical<max(50,height*.18):errors.append('OVERVIEW_'+side+'_ARM_TOO_SHORT')
            if not trend_matches or trend<5:errors.append('OVERVIEW_'+side+'_END_DIRECTION_UNREADABLE')
            arms.append({'side':side,'horizontalCssPx':horizontal,'verticalExcursionCssPx':vertical,'endDirection':direction,'observedSlopeDirection':'UP' if delta>0 else 'DOWN','observedTrendCssPx':trend})
    min_feature_px=feature_policy['minimumDistinctFeatureSeparationCssPx']
    for index,left_feature in enumerate(math_features):
        for right_feature in math_features[index+1:]:
            dx=(right_feature['x']-left_feature['x'])*transform['sx']*transform['displayScale'];dy=(right_feature['y']-left_feature['y'])*transform['sy']*transform['displayScale']
            if math.hypot(dx,dy)<min_feature_px:return {'status':'UNSUPPORTED','errors':['OVERVIEW_FEATURES_BELOW_DISPLAY_RESOLUTION'],'features':feature_rows,'endDirections':end_directions}
    distinct_roots=sorted(root for root,_ in roots)
    if any((right-left)*transform['sx']*transform['displayScale']<1 for left,right in zip(distinct_roots,distinct_roots[1:])):
        return {'status':'UNSUPPORTED','errors':['OVERVIEW_ROOTS_BELOW_DISPLAY_RESOLUTION'],'features':feature_rows,'endDirections':end_directions}
    errors.extend(root_axis_behaviour_errors(roots,points,transform))
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors)),'degree':poly.degree(),'plotCssSize':[width,height],'features':feature_rows,'endDirections':end_directions,'arms':arms if critical else [],'policy':'POLYNOMIAL_CUBIC_QUARTIC_OVERVIEW_v1','mathMethod':'EXACT_RATIONAL_SOURCE_ROOT_ISOLATION','rootMultiplicities':[{'x':root,'multiplicity':multiplicity} for root,multiplicity in roots]}


SQRT_AFFINE_GENERAL_POLICY='SQRT_AFFINE_GENERAL_OVERVIEW_v1'

def _sqrt_general_coefficient(value,code):
    """Exact rational or p+q*sqrt(r) coefficient, read by the observer's own parser (never the producer's)."""
    try:return _pp_coeff(value)
    except ValueError as error:
        if 'IRRATIONAL_FORM' in str(error):raise ValueError('SQRT_AFFINE_IRRATIONAL_FORM_UNSUPPORTED')
        raise ValueError(code) from None

def _sqrt_general_fields(plan):
    radicand=plan.get('radicand')
    if not isinstance(radicand,list) or len(radicand)!=2:raise ValueError('UNSUPPORTED_SQRT_AFFINE_GRAMMAR')
    constant=_sqrt_general_coefficient(radicand[0],'INVALID_SQRT_AFFINE_COEFFICIENT')
    slope=_sqrt_general_coefficient(radicand[1],'INVALID_SQRT_AFFINE_COEFFICIENT')
    if slope==0:raise ValueError('UNSUPPORTED_SQRT_AFFINE_SLOPE')
    amplitude=_sqrt_general_coefficient(plan.get('amplitude','1'),'INVALID_SQRT_AMPLITUDE')
    if amplitude<=0:raise ValueError('SQRT_AMPLITUDE_MUST_BE_POSITIVE')
    sign=plan.get('sign',1)
    if isinstance(sign,bool) or sign not in (1,-1):raise ValueError('INVALID_SQRT_SIGN')
    offset=_sqrt_general_coefficient(plan.get('offset','0'),'INVALID_SQRT_OFFSET')
    scale=S.Integer(int(sign))*amplitude
    boundary=-constant/slope
    return constant,slope,amplitude,int(sign),offset,scale,boundary

def _sqrt_exact_text(value):
    """Canonical text of a rational or p+q*sqrt(r), written exactly like the plan's exact-value strings."""
    value=S.radsimp(S.expand(value))
    if value.is_Rational:return str(value)
    powers=[power for power in value.atoms(S.Pow) if power.exp==S.Rational(1,2) and power.base.is_Integer and power.base>1]
    if len(powers)!=1 or len({power.base for power in powers})!=1:return str(value)
    base=powers[0].base
    constant=S.expand(value.subs(S.sqrt(base),0));coefficient=S.simplify((value-constant)/S.sqrt(base))
    if not constant.is_Rational or not coefficient.is_Rational:return str(value)
    def rat(number):return str(Fraction(int(number.p),int(number.q)))
    magnitude=abs(coefficient);body=('' if magnitude.p==1 else str(int(magnitude.p))+'*')+'sqrt('+str(int(base))+')'+('' if magnitude.q==1 else '/'+str(int(magnitude.q)))
    head='' if constant==0 else rat(constant)
    return head+('-' if coefficient<0 else '+' if constant!=0 else '')+body

def resolve(plan):
    family=plan['family'];holes=[];poles=[];boundary=[];corners=[];root_inventory=None;general_sqrt=None
    if family=='polynomial':
        p=polynomial(plan['coefficients'],4);f=p.as_expr();den=S.Poly(1,x)
    elif family=='rational':
        p=polynomial(plan['numerator'],4);den=polynomial(plan['denominator'],2)
        if den.is_zero: raise ValueError('ZERO_DENOMINATOR')
        f=p.as_expr()/den.as_expr()
        for root,multiplicity in real_roots(den,*plan['domain']):
            # Classify with exact gcd multiplicity; preserve uncancelled source domain.
            g=S.gcd(p,den)
            matches=[m for r,m in real_roots(g,*plan['domain']) if abs(root-r)<1e-12]
            (holes if matches and matches[0]>=multiplicity else poles).append(root)
    elif family=='sqrt-affine' and plan.get('overviewPolicy')==SQRT_AFFINE_GENERAL_POLICY:
        constant,slope,amplitude,sign,offset,scale,root_x=_sqrt_general_fields(plan)
        general_sqrt=(constant,slope,offset,scale,root_x)
        p=S.Poly(S.expand(constant+slope*x),x)
        f=offset+scale*S.sqrt(p.as_expr());den=S.Poly(1,x);boundary=[float(root_x)]
        threshold=-offset/scale
        if threshold>=0:
            target=threshold*threshold;root_value=(target-constant)/slope
            root_inventory=[(float(root_value),1)] if S.N(constant+slope*root_value)>=0 else []
        else:root_inventory=[]
    elif family=='sqrt-affine':
        p=polynomial(plan['radicand'],1)
        if p.degree()!=1 or p.nth(1)<=0: raise ValueError('UNSUPPORTED_SQRT_RADICAND')
        f=S.sqrt(p.as_expr());den=S.Poly(1,x);boundary=[float(-p.nth(0)/p.nth(1))]
    elif family=='absolute-value':
        values=plan.get('coefficients')
        if not isinstance(values,list) or len(values)!=4 or any(not isinstance(value,str) for value in values):raise ValueError('UNSUPPORTED_ABSOLUTE_VALUE_GRAMMAR')
        b,a,scale,offset=(S.Rational(value) for value in values)
        if a==0 or scale==0:raise ValueError('UNSUPPORTED_ABSOLUTE_VALUE_DEGENERACY')
        p=S.Poly(a*x+b,x);den=S.Poly(1,x);corner=-b/a;corners=[float(corner)];f=scale*S.Abs(p.as_expr())+offset
        threshold=-offset/scale
        if threshold<0:root_inventory=[]
        elif threshold==0:root_inventory=[(float(corner),2)]
        else:
            delta=threshold/abs(a);root_inventory=sorted([(float(corner-delta),1),(float(corner+delta),1)])
    else: raise ValueError('UNSUPPORTED_GRAPH_FAMILY')
    lo,hi=plan['domain'];xmin,xmax,ymin,ymax=plan['viewport']
    if not all(math.isfinite(v) for v in [lo,hi,xmin,xmax,ymin,ymax]) or not lo<hi or not xmin<xmax or not ymin<ymax: raise ValueError('INVALID_GRAPH_DOMAIN')
    if general_sqrt is not None:
        if general_sqrt[1]>0:lo=max(lo,xmin,float(general_sqrt[4]))
        else:hi=min(hi,xmax,float(general_sqrt[4]))
    else:lo=max(lo,xmin,boundary[0] if boundary else lo)
    hi=min(hi,xmax)
    cuts=[lo,hi,*holes,*poles,*boundary,*corners]
    for level in [ymin,ymax]:
        if family=='sqrt-affine':
            if general_sqrt is not None:
                constant,slope,offset,scale,root_x=general_sqrt
                target=(S.Rational(str(level))-offset)/scale
                if target>=0:
                    crossing=(target*target-constant)/slope
                    if lo<=float(crossing)<=hi:cuts.append(float(crossing))
            elif level>=0:cuts.extend(r for r,_ in real_roots(S.Poly(p.as_expr()-S.Rational(str(level))**2,x),lo,hi))
        elif family=='absolute-value':
            distance=(S.Rational(str(level))-offset)/scale
            if distance>=0:
                delta=distance/abs(a);cuts.extend([float(corner-delta),float(corner+delta)])
        else:
            equation=S.together(f-S.Rational(str(level))).as_numer_denom()[0]
            cuts.extend(r for r,_ in real_roots(S.Poly(equation,x),lo,hi))
    cuts=sorted(set(v for v in cuts if lo<=v<=hi));evaluate=S.lambdify(x,f,'math')
    visible=[]
    for a,b in zip(cuts,cuts[1:]):
        if a==b:continue
        mid=(a+b)/2
        try:
            y=float(evaluate(mid))
            if ymin<=y<=ymax:visible.append([a,b])
        except (ValueError,ZeroDivisionError): pass
    return f,den,p,evaluate,{'holes':holes,'poles':poles,'boundary':boundary,'corners':corners,'visibleIntervals':visible,'roots':root_inventory if root_inventory is not None else real_roots(p,*plan['domain'])}

INTERVAL_STATE_FILLS={'CLOSED':{'#111','black','#000'},'OPEN':{'#fff','white','#ffffff'}}

def polynomial_interval_audit(plan,poly,points,transform,svg_root):
    """Independent: the interval and its end states from sourceDomain, the end values from the coefficients, then the drawn curve and dots."""
    source=plan.get('sourceDomain');errors=[];unsupported=[]
    try:
        if not isinstance(source,dict) or source.get('kind')!='INTERVAL' or set(source)-{'kind','range','states'}:raise ValueError
        raw=source['range'];states=source.get('states',['CLOSED','CLOSED'])
        if not isinstance(raw,list) or len(raw)!=2 or any(isinstance(v,bool) or not isinstance(v,(int,float,str)) for v in raw):raise ValueError
        if not isinstance(states,list) or len(states)!=2 or any(state not in INTERVAL_STATE_FILLS for state in states):raise ValueError
        lo,hi=(S.Rational(str(v)) for v in raw)
        if not lo<hi:raise ValueError
    except (ValueError,TypeError,KeyError,S.SympifyError):return {'status':'UNSUPPORTED','errors':['POLYNOMIAL_SOURCE_INTERVAL_INVALID']}
    if poly.degree()!=2:return {'status':'UNSUPPORTED','errors':['POLYNOMIAL_INTERVAL_QUADRATIC_ONLY']}
    if plan.get('overviewPolicy')!='POLYNOMIAL_INTERVAL_OVERVIEW_v1':return {'status':'UNSUPPORTED','errors':['POLYNOMIAL_INTERVAL_OVERVIEW_POLICY_REQUIRED']}
    policy={'schemaVersion':'POLYNOMIAL_INTERVAL_POLICY_v1','markerRadiusIntrinsicPx':4,'minimumMarkerDiameterCssPx':3}
    endpoints=[{'side':'START','x':str(lo),'y':str(poly.eval(lo)),'state':states[0]},{'side':'END','x':str(hi),'y':str(poly.eval(hi)),'state':states[1]}]
    if plan.get('intervalFeaturePolicy')!=policy:errors.append('POLYNOMIAL_INTERVAL_POLICY_MISMATCH')
    if plan.get('intervalFeatures')!={'schemaVersion':'POLYNOMIAL_INTERVAL_FEATURES_v1','endpoints':endpoints}:errors.append('POLYNOMIAL_INTERVAL_INVENTORY_MISMATCH')
    if plan.get('domain')!=[float(lo),float(hi)]:errors.append('POLYNOMIAL_INTERVAL_DRAW_DOMAIN_CHANGED')
    if plan.get('equalUnits') is not True:errors.append('EQUAL_UNIT_DECLARATION_MISSING')
    errors.extend(axis_ratio_errors(plan,transform))
    errors.extend(application_axes_errors(plan,transform))
    xmin,xmax,ymin,ymax=plan['viewport'];sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale']
    if not xmin<0<xmax or not ymin<0<ymax:errors.append('POLYNOMIAL_INTERVAL_AXES_OUTSIDE_VIEW')
    if not points:return {'status':'FAIL','errors':['POLYNOMIAL_INTERVAL_CURVE_MISSING']}
    ordered=sorted(points,key=lambda point:point[0]);ends=[(float(lo),float(poly.eval(lo))),(float(hi),float(poly.eval(hi)))]
    if any(x<ends[0][0]-.35/sx or x>ends[1][0]+.35/sx for x,_ in ordered):errors.append('POLYNOMIAL_CURVE_OUTSIDE_SOURCE_INTERVAL')
    for got,(ex,ey),side in ((ordered[0],ends[0],'START'),(ordered[-1],ends[1],'END')):
        if abs(got[0]-ex)*sx>.35 or abs(got[1]-ey)*sy>.35:errors.append('POLYNOMIAL_INTERVAL_'+side+'_NOT_AT_CURVE_END')
    for point in plan.get('requiredPoints',[]):
        px=S.Rational(str(point['x']))
        if not lo<=px<=hi:errors.append('POLYNOMIAL_REQUIRED_POINT_OUTSIDE_SOURCE_INTERVAL:'+point['id'])
        elif px==lo and states[0]=='OPEN' or px==hi and states[1]=='OPEN':errors.append('POLYNOMIAL_REQUIRED_POINT_AT_OPEN_ENDPOINT:'+point['id'])
    markers=[]
    for node in svg_root.iter():
        if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='interval-endpoint':
            try:markers.append({'point':((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy']),'radius':float(node.get('r')),'fill':node.get('fill'),'stroke':node.get('stroke'),'strokeWidth':float(node.get('stroke-width'))})
            except (TypeError,ValueError):errors.append('POLYNOMIAL_INTERVAL_MARKER_INVALID')
    if len(markers)!=2:errors.append('POLYNOMIAL_INTERVAL_MARKER_COUNT_MISMATCH')
    for (ex,ey),state,side in zip(ends,states,('START','END')):
        found=[m for m in markers if abs(m['point'][0]-ex)*sx<=.35 and abs(m['point'][1]-ey)*sy<=.35]
        if len(found)!=1:errors.append('POLYNOMIAL_INTERVAL_'+side+'_MARKER_MISSING');continue
        marker=found[0]
        if marker['fill'] not in INTERVAL_STATE_FILLS[state] or marker['stroke'] in (None,'none','') or marker['strokeWidth']<=0 or marker['radius']<policy['markerRadiusIntrinsicPx']-.01:errors.append('POLYNOMIAL_INTERVAL_'+side+'_MARKER_STATE_MISMATCH')
        if 2*marker['radius']*transform['displayScale']<policy['minimumMarkerDiameterCssPx']:unsupported.append('POLYNOMIAL_INTERVAL_MARKER_BELOW_DISPLAY_RESOLUTION')
    return {'status':'UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS','errors':sorted(set(errors+unsupported)),'endpoints':endpoints,'observedEndpointMarkers':len(markers),'plotCssSize':[(xmax-xmin)*sx,(ymax-ymin)*sy],'policy':'POLYNOMIAL_INTERVAL_OVERVIEW_v1'}

def poly_abs_upper(poly,a,b):
    # Triangle inequality on powers, with exact coefficients from the source.
    m=max(abs(a),abs(b))
    return sum(abs(float(coef))*m**power[0] for power,coef in poly.terms())

def denominator_lower(poly,a,b):
    # Exact rational enclosure in t=x-a, t in [0,b-a]. No sampled minimum.
    start=S.Rational(str(a));width=S.Rational(str(b))-start
    shifted=S.Poly(poly.as_expr().subs(x,x+start),x)
    low=high=shifted.nth(0)
    for degree in range(1,shifted.degree()+1):
        extent=shifted.nth(degree)*width**degree
        low+=min(0,extent);high+=max(0,extent)
    bound=low if low>0 else -high if high<0 else S.Integer(0)
    return max(0,float(bound)*(1-1e-12))

AXIS_SCALE_PROPORTION_LIMIT=64

def axis_scale_proportion(scale):
    """Independent read of a plan's axisScale {x,y}: the exact y/x proportion, or None when the field is malformed or outside 1:64 .. 64:1."""
    if not isinstance(scale,dict) or set(scale)!={'x','y'}:return None
    parts=[]
    for axis in ('x','y'):
        value=scale[axis]
        if isinstance(value,bool) or not isinstance(value,(int,str)) or not re.fullmatch(r'\d+(?:/\d+|\.\d+)?',str(value)):return None
        try:part=S.Rational(str(value))
        except (TypeError,ValueError,S.SympifyError):return None
        if not part>0:return None
        parts.append(part)
    proportion=parts[1]/parts[0]
    return proportion if S.Rational(1,AXIS_SCALE_PROPORTION_LIMIT)<=proportion<=AXIS_SCALE_PROPORTION_LIMIT else None

def axis_ratio_errors(plan,transform):
    """One scale on both axes, or y at the recorded axisRatio (between 1/2 and 1, a squeeze after a failure at one scale) times the x scale.
    With an author's axisScale {x,y} the ratio is y/x as the author wrote it (recomputed here), whatever the figure's proportions: the plan's
    axisRatio must repeat it and the observed final-SVG scale must follow it."""
    if 'axisScale' in plan:
        proportion=axis_scale_proportion(plan['axisScale'])
        if proportion is None or plan.get('overviewPolicy') not in ('PIECEWISE_POLYNOMIAL_OVERVIEW_v1','MULTI_CURVE_OVERVIEW_v1') or plan.get('axisSqueeze') not in (None,False):return ['AXIS_SCALE_INVALID']
        declared=float(proportion);recorded=plan.get('axisRatio')
        if isinstance(recorded,bool) or not isinstance(recorded,(int,float)) or abs(recorded-declared)>1e-9*declared:return ['AXIS_SCALE_RATIO_MISMATCH']
        return ['EQUAL_UNIT_SCALE_MISMATCH'] if abs(transform['sy']-declared*transform['sx'])>1e-6*transform['sx'] else []
    ratio=plan.get('axisRatio',1)
    if plan.get('applicationAxes') is True:
        # Application-problem axes (a count against a money amount): each axis has its own scale, so any positive ratio is the declared one.
        if isinstance(ratio,bool) or not isinstance(ratio,(int,float)) or not ratio>0 or plan.get('overviewPolicy')!='POLYNOMIAL_INTERVAL_OVERVIEW_v1':return ['AXIS_RATIO_INVALID']
    elif isinstance(ratio,bool) or not isinstance(ratio,(int,float)) or not .5-1e-12<=ratio<=1:return ['AXIS_RATIO_INVALID']
    return ['EQUAL_UNIT_SCALE_MISMATCH'] if abs(transform['sy']-ratio*transform['sx'])>1e-6*transform['sx'] else []

def application_ticks_valid(values,lo,hi):
    """Independent copy of the tick rule: 2 to 8 distinct nonzero values in an arithmetic progression with step 1, 2 or 5 times a power of ten,
    each a multiple of the step and inside the viewport."""
    try:ticks=sorted(float(S.Rational(str(v))) for v in values)
    except (TypeError,ValueError,S.SympifyError):return False
    if not 2<=len(ticks)<=8 or any(abs(v)<1e-12 or not lo<=v<=hi for v in ticks):return False
    step=ticks[1]-ticks[0]
    if step<=0 or any(abs((b-a)-step)>1e-9*max(1,abs(step)) for a,b in zip(ticks,ticks[1:])):return False
    mantissa=step/10**math.floor(math.log10(step))
    return any(abs(mantissa-m)<1e-9 for m in (1,2,5)) and all(abs(v/step-round(v/step))<1e-9 for v in ticks)

def application_axes_errors(plan,transform):
    """applicationAxes: each axis has its own scale. The plot canvas must equal the viewport span times that axis scale on both axes, and the ticks
    must be the real values on a 1/2/5 grid."""
    if plan.get('applicationAxes') is not True:return []
    errors=[];xmin,xmax,ymin,ymax=plan['viewport'];canvas=plan.get('plotCanvas') or {}
    sx=transform['sx'];sy=transform['sy']
    if abs((xmax-xmin)*sx-canvas.get('width',-1))>1e-6*max(1,sx) or abs((ymax-ymin)*sy-canvas.get('height',-1))>1e-6*max(1,sy):errors.append('APPLICATION_AXES_SCALE_MISMATCH')
    ticks=plan.get('axisTickValues')
    for axis,(lo,hi) in (('x',(xmin,xmax)),('y',(ymin,ymax))):
        if not isinstance(ticks,dict) or set(ticks)!={'x','y'} or not isinstance(ticks[axis],list) or not application_ticks_valid(ticks[axis],lo,hi):errors.append('APPLICATION_AXES_TICKS_INVALID:'+axis)
    return errors

def equal_unit_overview_audit(plan,poly,points,transform):
    """A quadratic drawn at one scale (QUADRATIC_EQUAL_UNIT_OVERVIEW_v1): the same px per unit on both axes, the vertex inside, the natural
    arms (half-span 2/sqrt|a|) drawn on both sides and wide enough to read, the key points inside and on the curve."""
    a=poly.nth(2);h=-poly.nth(1)/(2*a);k=poly.eval(h);h,k,a=map(float,(h,k,a));errors=[]
    xmin,xmax,ymin,ymax=plan['viewport'];lo,hi=plan['domain'];sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale']
    if plan.get('equalUnits') is not True:errors.append('EQUAL_UNIT_DECLARATION_MISSING')
    errors.extend(axis_ratio_errors(plan,transform))
    if not xmin+.05*(xmax-xmin)<h<xmax-.05*(xmax-xmin) or not ymin+.05*(ymax-ymin)<k<ymax-.05*(ymax-ymin):errors.append('OVERVIEW_VERTEX_OUTSIDE_INTERIOR')
    natural=2/math.sqrt(abs(a))
    if min(h-lo,hi-h)<natural*(1-1e-9):errors.append('OVERVIEW_DOMAIN_TOO_NARROW')
    if (hi-lo)*sx<28 or 2*natural*sx<14:errors.append('EQUAL_UNIT_PARABOLA_TOO_NARROW')
    for point in plan.get('requiredPoints',[]):
        px,py=point['x'],point['y']
        if not xmin+.05*(xmax-xmin)<=px<=xmax-.05*(xmax-xmin) or not ymin+.05*(ymax-ymin)<=py<=ymax-.05*(ymax-ymin):errors.append('OVERVIEW_REQUIRED_FEATURE_CLIPPED:'+point['id'])
        if not any(abs(q[0]-px)*sx<=.35 and abs(q[1]-py)*sy<=.35 for q in points):errors.append('OVERVIEW_REQUIRED_FEATURE_NOT_OBSERVED:'+point['id'])
    for name,arm in [('LEFT',[p for p in points if p[0]<=h]),('RIGHT',[p for p in points if p[0]>=h])]:
        if max((abs(p[0]-h) for p in arm),default=0)<natural*(1-1e-6):errors.append('OVERVIEW_'+name+'_ARM_TOO_NARROW')
    return {'status':'FAIL' if errors else 'PASS','errors':errors,'vertex':[h,k],'opening':'UP' if a>0 else 'DOWN','plotCssSize':[(xmax-xmin)*sx,(ymax-ymin)*sy],'naturalWindowCssPx':2*natural*sx,'policy':'QUADRATIC_EQUAL_UNIT_OVERVIEW_v1'}

def overview_audit(plan,poly,points,transform,root):
    """Independent shape adequacy from source coefficients and observed curves."""
    if poly.degree()==2 and plan.get('overviewPolicy')=='QUADRATIC_EQUAL_UNIT_OVERVIEW_v1':return equal_unit_overview_audit(plan,poly,points,transform)
    if poly.degree() in (3,4):return cubic_quartic_overview_audit(plan,poly,points,transform,root)
    if poly.degree()!=2:return {'status':'UNSUPPORTED','errors':['UNSUPPORTED_OVERVIEW_DEGREE']}
    a=poly.nth(2);h=-poly.nth(1)/(2*a);k=poly.eval(h);h,k,a=map(float,(h,k,a))
    xmin,xmax,ymin,ymax=plan['viewport'];lo,hi=plan['domain'];errors=[]
    width=(xmax-xmin)*transform['sx']*transform['displayScale'];height=(ymax-ymin)*transform['sy']*transform['displayScale']
    if not xmin+.05*(xmax-xmin)<h<xmax-.05*(xmax-xmin) or not ymin+.05*(ymax-ymin)<k<ymax-.05*(ymax-ymin):errors.append('OVERVIEW_VERTEX_OUTSIDE_INTERIOR')
    natural=2/math.sqrt(abs(a))
    if min(h-lo,hi-h)<natural*(1-1e-9):errors.append('OVERVIEW_DOMAIN_TOO_NARROW')
    for point in plan.get('requiredPoints',[]):
        px,py=point['x'],point['y']
        if not xmin+.05*(xmax-xmin)<=px<=xmax-.05*(xmax-xmin) or not ymin+.05*(ymax-ymin)<=py<=ymax-.05*(ymax-ymin):errors.append('OVERVIEW_REQUIRED_FEATURE_CLIPPED:'+point['id'])
        if not any(abs(q[0]-px)*transform['sx']*transform['displayScale']<=.35 and abs(q[1]-py)*transform['sy']*transform['displayScale']<=.35 for q in points):errors.append('OVERVIEW_REQUIRED_FEATURE_NOT_OBSERVED:'+point['id'])
    left=[p for p in points if p[0]<=h];right=[p for p in points if p[0]>=h]
    measured=[]
    for name,arm in [('LEFT',left),('RIGHT',right)]:
        horizontal=max((abs(p[0]-h)*transform['sx']*transform['displayScale'] for p in arm),default=0)
        rise=max(((p[1]-k)*(1 if a>0 else -1)*transform['sy']*transform['displayScale'] for p in arm),default=0)
        if horizontal<max(40,width*.22):errors.append('OVERVIEW_'+name+'_ARM_TOO_NARROW')
        if rise<max(50,height*.45):errors.append('OVERVIEW_'+name+'_ARM_TOO_SHORT')
        measured.append({'arm':name,'horizontalCssPx':horizontal,'riseCssPx':rise})
    return {'status':'FAIL' if errors else 'PASS','errors':errors,'vertex':[h,k],'opening':'UP' if a>0 else 'DOWN','plotCssSize':[width,height],'arms':measured,'policy':'QUADRATIC_OVERVIEW_v1'}

def absolute_value_overview_audit(plan,poly,points,transform,topology,svg_root):
    errors=[];unsupported=[]
    if plan.get('sourceDomain')!={'kind':'ALL_REALS'}:return {'status':'UNSUPPORTED','errors':['ABSOLUTE_VALUE_SOURCE_DOMAIN_REQUIRES_ALL_REALS']}
    values=plan.get('coefficients')
    if not isinstance(values,list) or len(values)!=4 or any(not isinstance(value,str) or not re.fullmatch(r'-?\d+(?:/\d+)?',value) for value in values):return {'status':'UNSUPPORTED','errors':['UNSUPPORTED_ABSOLUTE_VALUE_GRAMMAR']}
    try:b,a,scale,offset=(S.Rational(value) for value in values)
    except (TypeError,ValueError):return {'status':'UNSUPPORTED','errors':['INVALID_ABSOLUTE_VALUE_COEFFICIENT']}
    if a==0 or scale==0:return {'status':'UNSUPPORTED','errors':['ABSOLUTE_VALUE_NONZERO_SCALE_REQUIRED']}
    corner=-b/a;direction='UP' if scale>0 else 'DOWN';threshold=-offset/scale
    if threshold<0:roots=[]
    elif threshold==0:roots=[corner]
    else:
        delta=threshold/abs(a);roots=sorted([corner-delta,corner+delta])
    expected={'schemaVersion':'ABSOLUTE_VALUE_FEATURES_v1','corner':{'x':str(corner),'y':str(offset),'state':'CLOSED'},'xIntercepts':[str(value) for value in roots],'leftTailDirection':direction,'rightTailDirection':direction,'leftArmSlope':str(-scale*abs(a)),'rightArmSlope':str(scale*abs(a))}
    policy={'schemaVersion':'ABSOLUTE_VALUE_FEATURE_POLICY_v1','sourceDomain':'ALL_REALS','grammar':'K_ABS_AX_PLUS_B_PLUS_C','cornerMarkerRadiusIntrinsicPx':4,'minimumCornerMarkerDiameterCssPx':3,'minimumArmSpanCssPx':50,'minimumArmRiseCssPx':24}
    if plan.get('overviewPolicy')!='ABSOLUTE_VALUE_AFFINE_OVERVIEW_v1':return {'status':'UNSUPPORTED','errors':['ABSOLUTE_VALUE_OVERVIEW_POLICY_REQUIRED']}
    if plan.get('absoluteFeaturePolicy')!=policy:errors.append('ABSOLUTE_VALUE_FEATURE_POLICY_MISMATCH')
    actual=plan.get('absoluteFeatures')
    if actual!=expected:errors.append('ABSOLUTE_VALUE_FEATURE_INVENTORY_MISMATCH')
    if topology.get('corners')!=[float(corner)]:errors.append('ABSOLUTE_VALUE_TOPOLOGY_CORNER_MISMATCH')
    lo,hi=plan['domain'];xmin,xmax,ymin,ymax=plan['viewport'];sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale'];width=(xmax-xmin)*sx;height=(ymax-ymin)*sy
    if not lo<float(corner)<hi or not xmin< float(corner)<xmax or not ymin<float(offset)<ymax:errors.append('ABSOLUTE_VALUE_CORNER_OUTSIDE_OVERVIEW')
    if not points:return {'status':'FAIL','errors':['ABSOLUTE_VALUE_CURVE_MISSING']}
    ordered=sorted(points,key=lambda point:point[0]);left=[point for point in ordered if point[0]<float(corner)];right=[point for point in ordered if point[0]>float(corner)]
    if not left or not right:return {'status':'FAIL','errors':['ABSOLUTE_VALUE_CORNER_ARM_MISSING']}
    corner_point=min(ordered,key=lambda point:abs(point[0]-float(corner)))
    if abs(corner_point[0]-float(corner))*sx>.35 or abs(corner_point[1]-float(offset))*sy>.35:errors.append('ABSOLUTE_VALUE_CORNER_NOT_OBSERVED')
    left_span=(float(corner)-left[0][0])*sx;right_span=(right[-1][0]-float(corner))*sx
    sign=1 if scale>0 else -1
    left_rise=max((point[1]-float(offset))*sign*sy for point in left);right_rise=max((point[1]-float(offset))*sign*sy for point in right)
    if left_span<policy['minimumArmSpanCssPx']:unsupported.append('ABSOLUTE_VALUE_LEFT_ARM_BELOW_PROFILE_FLOOR')
    if right_span<policy['minimumArmSpanCssPx']:unsupported.append('ABSOLUTE_VALUE_RIGHT_ARM_BELOW_PROFILE_FLOOR')
    if left_rise<policy['minimumArmRiseCssPx']:unsupported.append('ABSOLUTE_VALUE_LEFT_RISE_BELOW_PROFILE_FLOOR')
    if right_rise<policy['minimumArmRiseCssPx']:unsupported.append('ABSOLUTE_VALUE_RIGHT_RISE_BELOW_PROFILE_FLOOR')
    corner_x_tolerance=.35/max(1e-12,sx)
    left_near=max((point for point in left if point[0]<float(corner)-corner_x_tolerance),key=lambda point:point[0],default=None)
    right_near=min((point for point in right if point[0]>float(corner)+corner_x_tolerance),key=lambda point:point[0],default=None)
    if left_near is None or right_near is None:return {'status':'UNSUPPORTED','errors':['ABSOLUTE_VALUE_ONE_SIDED_TREND_BELOW_DISPLAY_RESOLUTION'],'features':expected,'plotCssSize':[width,height]}
    observed_left=(float(offset)-left_near[1])/(float(corner)-left_near[0]);observed_right=(right_near[1]-float(offset))/(right_near[0]-float(corner))
    if abs(observed_left-float(-scale*abs(a)))>1e-5*max(1,abs(float(scale*a))):errors.append('ABSOLUTE_VALUE_LEFT_TANGENT_DIRECTION_MISMATCH')
    if abs(observed_right-float(scale*abs(a)))>1e-5*max(1,abs(float(scale*a))):errors.append('ABSOLUTE_VALUE_RIGHT_TANGENT_DIRECTION_MISMATCH')
    if abs(ordered[0][0]-lo)*sx>.5 or abs(ordered[-1][0]-hi)*sx>.5:errors.append('ABSOLUTE_VALUE_VISIBLE_ARM_COVERAGE_MISSING')
    for root_value in roots:
        if not any(abs(px-float(root_value))*sx<=.35 and abs(py)*sy<=.35 for px,py in points):errors.append('ABSOLUTE_VALUE_X_INTERCEPT_NOT_OBSERVED')
    markers=[]
    for node in svg_root.iter():
        if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='absolute-corner':
            try:markers.append({'point':((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy']),'radius':float(node.get('r')),'fill':node.get('fill'),'stroke':node.get('stroke'),'strokeWidth':float(node.get('stroke-width'))})
            except (TypeError,ValueError):errors.append('ABSOLUTE_VALUE_CORNER_MARKER_INVALID')
    if len(markers)!=1:errors.append('ABSOLUTE_VALUE_CORNER_MARKER_MISSING_OR_DUPLICATED')
    else:
        marker=markers[0]
        if abs(marker['point'][0]-float(corner))*sx>.35 or abs(marker['point'][1]-float(offset))*sy>.35:errors.append('ABSOLUTE_VALUE_CORNER_MARKER_POSITION_MISMATCH')
        if marker['fill'] not in {'black','#111','#000'} or marker['stroke'] in (None,'none','') or marker['strokeWidth']<=0 or marker['radius']<policy['cornerMarkerRadiusIntrinsicPx']-.01:errors.append('ABSOLUTE_VALUE_CORNER_MARKER_NOT_CLOSED_AND_OUTLINED')
        if 2*marker['radius']*transform['displayScale']<policy['minimumCornerMarkerDiameterCssPx']:unsupported.append('ABSOLUTE_VALUE_CORNER_MARKER_BELOW_PROFILE_FLOOR')
    return {'status':'UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS','errors':sorted(set(errors+unsupported)),'features':expected,'plotCssSize':[width,height],'arms':[{'side':'LEFT','spanCssPx':left_span,'riseCssPx':left_rise},{'side':'RIGHT','spanCssPx':right_span,'riseCssPx':right_rise}],'observedCornerMarkers':len(markers),'topology':{'corner':topology.get('corners'),'roots':topology.get('roots')},'mathMethod':'EXACT_ABS_AFFINE_CORNER_AND_BRANCHES'}

DISPLAY_WINDOW_OBSERVER_POLICY='AUTHOR_DISPLAY_WINDOW_EQUAL_UNITS_v1'
FORMULA_AT_MAX_DISTANCE_PX=110.0

def _display_window_audit(plan,transform):
    """graphPlan.displayWindow, re-validated here: ([errors], [xmin,xmax,ymin,ymax] or None). The drawn frame must be the author's window at one
    scale (448 px plot width): x exactly, y widened by less than a pixel at each side (a whole-pixel plot height), the origin inside."""
    raw=plan.get('displayWindow')
    try:
        if not isinstance(raw,list) or len(raw)!=4 or any(isinstance(value,bool) or not isinstance(value,(int,float)) or not math.isfinite(value) for value in raw):raise ValueError
        wx0,wx1,wy0,wy1=(float(value) for value in raw)
        if not (wx0<wx1 and wy0<wy1 and wx0<0<wx1 and wy0<0<wy1):raise ValueError
    except ValueError:return ['DISPLAY_WINDOW_INVALID'],None
    errors=[];x0,x1,y0,y1=plan['viewport'];sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale']
    if abs(x0-wx0)*sx>.01 or abs(x1-wx1)*sx>.01 or abs((x1-x0)*sx-448)>.01:errors.append('DISPLAY_WINDOW_VIEWPORT_MISMATCH')
    if y0>wy0+1e-9 or y1<wy1-1e-9 or (wy0-y0)*sy>1.0 or (y1-wy1)*sy>1.0:errors.append('DISPLAY_WINDOW_VIEWPORT_MISMATCH')
    return errors,[wx0,wx1,wy0,wy1]

def _window_visible_branches(pole,residue,window,sx,sy):
    """For y=residue/(x-pole) in the window: {'left': bool|None, 'right': bool|None}; True = the exact curve has a stretch of at least 1.5 px
    in the window on that side, False = none at all, None = a sliver too small to demand or forbid."""
    wx0,wx1,wy0,wy1=window;result={}
    for side,(a,b) in (('left',(wx0,min(wx1,pole))),('right',(max(wx0,pole),wx1))):
        if not a<b:result[side]=False;continue
        def value(x):
            if abs(x-pole)<1e-12:return math.copysign(math.inf,residue*(1 if side=='right' else -1))
            return residue/(x-pole)
        ya,yb=value(a),value(b);low,high=max(min(ya,yb),wy0),min(max(ya,yb),wy1)
        if low>=high-1e-12:result[side]=False;continue
        result[side]=True if (high-low)*sy>=1.5 else None
    return result

def rational_constant_overview_audit(plan,points,transform,topology,svg_root):
    """Inverse proportion y=k/(d0+d1*x) (a nonzero constant numerator over a linear denominator), recomputed from the plan's exact coefficients
    (never the producer's features) and read back from the SVG: the single pole and its two branches, the asymptote that lies on an axis NOT drawn
    (y=0 is the x-axis; x=0 is the y-axis) and an off-axis vertical asymptote drawn dashed over the full height, one scale on both axes and the
    required points as dots on the curve."""
    errors=[]
    try:
        numerator=polynomial(plan.get('numerator'),1);denominator=polynomial(plan.get('denominator'),1)
    except (ValueError,TypeError):return {'status':'UNSUPPORTED','errors':['RATIONAL_CONSTANT_OVER_LINEAR_GRAMMAR_REQUIRED']}
    if numerator.is_zero or numerator.degree()!=0 or denominator.degree()!=1:return {'status':'UNSUPPORTED','errors':['RATIONAL_CONSTANT_OVER_LINEAR_GRAMMAR_REQUIRED']}
    k=numerator.nth(0);d0=denominator.nth(0);d1=denominator.nth(1)
    pole_exact=-d0/d1;residue=k/d1;pole=float(pole_exact)
    # graphPlan.displayWindow (E22): the author names the window; the observer then checks the window itself and which branches the exact curve
    # puts inside it, instead of the overview rules (both branches, centred pole). The plan's own displayWindow is re-validated here.
    windowed=plan.get('displayWindow') is not None
    window_errors,window=_display_window_audit(plan,transform) if windowed else ([],None)
    errors.extend(window_errors)
    pole_in_window=window is not None and window[0]<pole<window[1]
    drawn_vertical=(pole_exact!=0 and pole_in_window) if windowed else pole_exact!=0
    vertical={'x':str(pole_exact),'drawn':drawn_vertical}
    if not drawn_vertical:vertical['reason']=('ON_Y_AXIS' if pole_exact==0 else 'OUTSIDE_WINDOW') if windowed else 'ON_Y_AXIS'
    expected={'schemaVersion':'RATIONAL_CONSTANT_OVER_LINEAR_FEATURES_v1','constant':str(k),'singularity':{'kind':'VERTICAL_POLE','x':str(pole_exact)},'horizontalAsymptoteY':'0','xIntercept':None,
              'poleDirection':{'left':'DOWN' if residue>0 else 'UP','right':'UP' if residue>0 else 'DOWN'},
              'asymptotes':{'horizontal':{'y':'0','drawn':False,'reason':'ON_X_AXIS'},'vertical':vertical}}
    policy={'schemaVersion':'RATIONAL_CONSTANT_OVER_LINEAR_OVERVIEW_POLICY_v1','sourceDomain':'ALL_REALS_WITH_DENOMINATOR_EXCLUSION','degreeGrammar':'CONSTANT_OVER_LINEAR','singularityPolicy':'ONE_SIMPLE_REAL_POLE','horizontalAsymptotePolicy':'Y_EQUALS_ZERO_IS_THE_X_AXIS_NOT_DRAWN','asymptoteOnAxisPolicy':'AXIS_IS_THE_ASYMPTOTE_NO_DASHED_LINE','minimumFeatureSeparationCssPx':1,**({'windowPolicy':DISPLAY_WINDOW_OBSERVER_POLICY} if windowed else {})}
    if plan.get('rationalFeatures')!=expected:errors.append('RATIONAL_FEATURE_INVENTORY_MISMATCH')
    if plan.get('rationalFeaturePolicy')!=policy:errors.append('RATIONAL_FEATURE_POLICY_MISMATCH')
    if plan.get('equalUnits') is not True:errors.append('EQUAL_UNIT_DECLARATION_MISSING')
    errors.extend(axis_ratio_errors(plan,transform))
    x0,x1,y0,y1=plan['viewport'];sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale']
    width=(x1-x0)*sx;height=(y1-y0)*sy
    if not windowed and not x0+.05*(x1-x0)<pole<x1-.05*(x1-x0):errors.append('RATIONAL_SINGULARITY_OUTSIDE_OVERVIEW')
    if not x0<0<x1 or not y0<0<y1:errors.append('RATIONAL_AXES_ORIGIN_NOT_VISIBLE')
    pole_list=topology.get('poles',[]);hole_list=topology.get('holes',[])
    if plan.get('formulaAt') is not None:
        # formulaAt: the author's spot for the formula label (inside the window); the label the layout placed must stand near it.
        spot=plan['formulaAt']
        if not windowed or not isinstance(spot,list) or len(spot)!=2 or window is None or not (window[0]<spot[0]<window[1] and window[2]<spot[1]<window[3]):errors.append('FORMULA_AT_INVALID')
        else:
            holder={node.get('id'):node for node in svg_root.iter() if node.tag.split('}')[-1]=='g' and node.get('id')=='formula'}
            if holder:
                box=_region_label_box(holder,'formula')
                anchor=(transform['originX']+spot[0]*transform['sx'],transform['originY']-spot[1]*transform['sy'])
                if box is None or _ov_point_box_distance(anchor,box)>FORMULA_AT_MAX_DISTANCE_PX:errors.append('FORMULA_LABEL_NOT_AT_ANCHOR')
    if windowed:
        if len(pole_list)!=(1 if pole_in_window else 0) or (pole_list and abs(pole_list[0]-pole)>.00000001) or hole_list:errors.append('RATIONAL_POLE_TOPOLOGY_MISMATCH')
    elif len(pole_list)!=1 or abs(pole_list[0]-pole)>.00000001 or hole_list:errors.append('RATIONAL_POLE_TOPOLOGY_MISMATCH')
    left_points=[point for point in points if point[0]<pole];right_points=[point for point in points if point[0]>pole]
    if windowed:
        # Which branches the exact curve puts inside the window, against which branches the drawing has.
        wanted_sides=_window_visible_branches(pole,float(residue),window,sx,sy) if window is not None else {'left':False,'right':False}
        if not wanted_sides['left'] and not wanted_sides['right']:errors.append('RATIONAL_WINDOW_SHOWS_NO_CURVE')
        for side,have in (('left',left_points),('right',right_points)):
            if wanted_sides[side] is True and not have:errors.append('RATIONAL_WINDOW_BRANCH_MISSING:'+side)
            elif wanted_sides[side] is False and have:errors.append('RATIONAL_WINDOW_BRANCH_UNEXPECTED:'+side)
        for point in points:
            if point[1]*(float(residue)*(point[0]-pole))<0 and abs(point[1])*sy>.35:errors.append('RATIONAL_BRANCH_IN_WRONG_QUADRANT');break
    else:
        if not left_points or not right_points:errors.append('RATIONAL_BRANCH_SIDE_MISSING')
        branch_width_floor=max(20,width*.10)
        if left_points and (pole-min(point[0] for point in left_points))*sx<branch_width_floor:errors.append('RATIONAL_LEFT_BRANCH_TOO_NARROW')
        if right_points and (max(point[0] for point in right_points)-pole)*sx<branch_width_floor:errors.append('RATIONAL_RIGHT_BRANCH_TOO_NARROW')
    if not windowed and left_points and right_points:
        # Near the pole each branch runs off the frame on the side the sign of k/d1 dictates (clipped at the frame edge); far away it flattens onto y=0.
        left_edge=y1 if residue<0 else y0
        right_edge=y1 if residue>0 else y0
        nearest_left=max(left_points,key=lambda point:point[0]);nearest_right=min(right_points,key=lambda point:point[0])
        if abs(nearest_left[1]-left_edge)*sy>1.25:errors.append('RATIONAL_LEFT_POLE_BRANCH_WRONG_SIDE')
        if abs(nearest_right[1]-right_edge)*sy>1.25:errors.append('RATIONAL_RIGHT_POLE_BRANCH_WRONG_SIDE')
        if max(abs(point[1]) for point in left_points)*sy<max(18,height*.12):errors.append('RATIONAL_LEFT_BRANCH_TOO_SHORT')
        if max(abs(point[1]) for point in right_points)*sy<max(18,height*.12):errors.append('RATIONAL_RIGHT_BRANCH_TOO_SHORT')
        left_end=min(points,key=lambda point:point[0]);right_end=max(points,key=lambda point:point[0])
        if abs(left_end[1])*sy>height*.35 or abs(right_end[1])*sy>height*.35:errors.append('RATIONAL_HORIZONTAL_TAIL_NOT_VISIBLE')
        # No point may sit in the wrong quadrant pair: every point has the sign of k/(d0+d1*x).
        for point in points:
            if point[1]*(float(residue)*(point[0]-pole))<0 and abs(point[1])*sy>.35:errors.append('RATIONAL_BRANCH_IN_WRONG_QUADRANT');break
    # Asymptote cues: the vertical one only when it is off the y-axis; never one over an axis (y=0 always, x=0 for k/x).
    px_tolerance=.5/max(1e-12,sx);py_tolerance=.5/max(1e-12,sy);asymptote_lines=[]
    for node in svg_root.iter():
        if node.tag.split('}')[-1]=='line' and node.get('data-role')=='asymptote':
            if not node.get('stroke-dasharray'):errors.append('RATIONAL_ASYMPTOTE_MUST_BE_DASHED')
            try:asymptote_lines.append(tuple(float(node.get(key)) for key in ('x1','y1','x2','y2')))
            except (TypeError,ValueError):errors.append('RATIONAL_ASYMPTOTE_LINE_INVALID')
    seen_vertical=0
    for x_a,y_a,x_b,y_b in asymptote_lines:
        mx_a,mx_b=(x_a-transform['originX'])/transform['sx'],(x_b-transform['originX'])/transform['sx']
        my_a,my_b=(transform['originY']-y_a)/transform['sy'],(transform['originY']-y_b)/transform['sy']
        if abs(my_a)<=py_tolerance and abs(my_b)<=py_tolerance:errors.append('RATIONAL_ASYMPTOTE_DRAWN_ON_X_AXIS')
        elif abs(mx_a)<=px_tolerance and abs(mx_b)<=px_tolerance:errors.append('RATIONAL_ASYMPTOTE_DRAWN_ON_Y_AXIS')
        elif drawn_vertical and abs(mx_a-pole)<=px_tolerance and abs(mx_b-pole)<=px_tolerance and min(my_a,my_b)<=y0+py_tolerance and max(my_a,my_b)>=y1-py_tolerance:seen_vertical+=1
        else:errors.append('RATIONAL_ASYMPTOTE_GEOMETRY_MISMATCH')
    if len(asymptote_lines)!=(1 if drawn_vertical else 0):errors.append('RATIONAL_ASYMPTOTE_INVENTORY_MISMATCH')
    if drawn_vertical and seen_vertical!=1:errors.append('RATIONAL_VERTICAL_ASYMPTOTE_MISSING_OR_WRONG')
    if any(node.tag.split('}')[-1]=='circle' and node.get('data-role')=='hole' for node in svg_root.iter()):errors.append('UNEXPECTED_RATIONAL_HOLE_MARKER')
    # Required points: exactly on the curve (exact arithmetic), one dot each at its place, and the drawn curve passes through it.
    required=plan.get('requiredPoints',[]) or []
    dots={node.get('id'):node for node in svg_root.iter() if node.tag.split('}')[-1]=='circle' and (node.get('id') or '').startswith('required-point-')}
    if len(dots)!=len(required):errors.append('RATIONAL_REQUIRED_POINT_INVENTORY_MISMATCH')
    labels_expected=[]
    for index,point in enumerate(required,1):
        try:
            px=S.Rational(str(point['x']));denominator_value=denominator.eval(px)
            if denominator_value==0 or abs(float(k/denominator_value)-float(point['y']))>1e-8:errors.append('RATIONAL_REQUIRED_POINT_NOT_ON_CURVE:'+str(point.get('id')));continue
        except (KeyError,TypeError,ValueError,AttributeError):errors.append('RATIONAL_REQUIRED_POINT_NOT_ON_CURVE');continue
        wx,wy=float(point['x']),float(point['y'])
        if not any(abs(x-wx)*sx<=.35 and abs(y-wy)*sy<=.35 for x,y in points):errors.append('RATIONAL_REQUIRED_POINT_NOT_OBSERVED:'+str(point.get('id')))
        node=dots.get('required-point-'+str(index))
        try:got=None if node is None else ((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy'])
        except (TypeError,ValueError):got=None
        if got is None or node.get('data-role')!='point' or abs(got[0]-wx)*sx>.35 or abs(got[1]-wy)*sy>.35:errors.append('RATIONAL_REQUIRED_POINT_DOT_MISSING:'+str(point.get('id')))
        exact=(plan.get('exactCoordinates') or {}).get(point.get('id'))
        if exact is not None or all(isinstance(point.get(key),int) and not isinstance(point.get(key),bool) for key in ('x','y')):labels_expected.append((index,point.get('id')))
    # In the composed figure every printed coordinate belongs to its own dot.
    if labels_expected and any((node.get('data-label-kind') is not None) for node in svg_root.iter()):
        groups={node.get('id'):node for node in svg_root.iter() if node.tag.split('}')[-1]=='g' and node.get('id')}
        for index,ident in labels_expected:
            group=groups.get('required-point-'+str(index)+'-coordinates')
            if group is None:errors.append('RATIONAL_REQUIRED_POINT_COORDINATES_MISSING:'+str(ident))
            elif group.get('data-owner')!='required-point-'+str(index):errors.append('RATIONAL_REQUIRED_POINT_COORDINATES_OWNER_MISMATCH:'+str(ident))
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors)),'features':expected,'plotCssSize':[width,height],'topology':{'poles':pole_list,'holes':hole_list,'visibleIntervals':topology.get('visibleIntervals')},'asymptoteLines':len(asymptote_lines),'branchSideCounts':[len(left_points),len(right_points)],'mathMethod':'EXACT_CONSTANT_OVER_LINEAR_RATIONAL_TOPOLOGY'}

def equal_units_opt_in_errors(plan,transform):
    """(G18b) graphPlan.equalUnits on a rational or square-root figure: the plan records ratio 1 and the plot canvas, and the final figure draws one x unit and one y unit the same
    length (+-1 px over the plot). Plans without the field are untouched."""
    if 'equalUnits' not in plan:return []
    errors=[];plot=plan.get('plotCanvas')
    if plan.get('equalUnits') is not True or plan.get('axisRatio')!=1 or not isinstance(plot,dict) or set(plot)!={'width','height'}:errors.append('EQUAL_UNIT_DECLARATION_MISSING')
    x0,x1,y0,y1=plan['viewport']
    if abs(transform['sy']-transform['sx'])*max(x1-x0,y1-y0)*transform['displayScale']>1.0:errors.append('EQUAL_UNIT_SCALE_MISMATCH')
    return errors

def rational_asymptote_only_errors(root, singularity_x, horizontal, transform, model):
    errors=[]
    if any(node.get('data-role') in ('axis','tick') for node in root.iter()):
        errors.append('RATIONAL_ASYMPTOTE_ONLY_AXES_OR_TICKS_PRESENT')
    labels=[node for node in root.iter() if node.get('data-label-kind')]
    if model:
        if labels:errors.append('RATIONAL_ASYMPTOTE_ONLY_MODEL_LABELS_PRESENT')
        return errors

    expected={
        'horizontal-asymptote-label':('y',horizontal,'horizontal'),
        'vertical-asymptote-label':('x',singularity_x,'vertical'),
    }
    if sorted(node.get('id','') for node in labels)!=sorted(expected) or any(
        node.tag.split('}')[-1] in ('text','foreignObject') for node in root.iter()
    ):
        errors.append('RATIONAL_ASYMPTOTE_ONLY_LABEL_INVENTORY_MISMATCH')
    groups={node.get('id'):node for node in labels}
    for ident,(variable,value,direction) in expected.items():
        node=groups.get(ident)
        if node is None:continue
        codes=_ov_glyph_codes(node)
        want=_ov_label_codes(f'{variable}={value}')
        fractions=sum(child.get('data-mml-node')=='mfrac' for child in node.iter())
        if (node.get('data-label-kind')!='EQUATION_LABEL' or len(codes)!=len(want)
            or any(code not in allowed for code,allowed in zip(codes,want))
            or fractions!=int(value.q!=1)):
            errors.append('RATIONAL_ASYMPTOTE_ONLY_LABEL_MISMATCH:'+ident)
        box=_region_label_box(groups,ident)
        if box is None:
            errors.append('RATIONAL_ASYMPTOTE_ONLY_LABEL_BOX_UNREADABLE:'+ident)
            continue
        x=transform['originX']+float(singularity_x)*transform['sx']
        y=transform['originY']-float(horizontal)*transform['sy']
        vertical_gap=max(box[0]-x,x-box[0]-box[2],0.0)
        horizontal_gap=max(box[1]-y,y-box[1]-box[3],0.0)
        own,other=(vertical_gap,horizontal_gap) if direction=='vertical' else (horizontal_gap,vertical_gap)
        if own>35 or own>=other:
            errors.append('RATIONAL_ASYMPTOTE_ONLY_LABEL_DETACHED:'+ident)
    return errors

def rational_overview_audit(plan,poly,points,transform,topology,svg_root,model=False):
    errors=[]
    if plan.get('sourceDomain')!={'kind':'ALL_REALS'}:return {'status':'UNSUPPORTED','errors':['RATIONAL_SOURCE_DOMAIN_REQUIRES_ALL_REALS']}
    if plan.get('overviewPolicy')=='RATIONAL_CONSTANT_OVER_LINEAR_OVERVIEW_v1':
        if 'asymptoteOnly' in plan:return {'status':'UNSUPPORTED','errors':['ASYMPTOTE_ONLY_REQUIRES_LINEAR_NUMERATOR']}
        return rational_constant_overview_audit(plan,points,transform,topology,svg_root)
    if plan.get('overviewPolicy')!='RATIONAL_LINEAR_OVER_LINEAR_OVERVIEW_v1':return {'status':'UNSUPPORTED','errors':['RATIONAL_OVERVIEW_POLICY_REQUIRED']}
    try:
        numerator=polynomial(plan.get('numerator'),1);denominator=polynomial(plan.get('denominator'),1)
    except (ValueError,TypeError):return {'status':'UNSUPPORTED','errors':['RATIONAL_LINEAR_OVER_LINEAR_GRAMMAR_REQUIRED']}
    if numerator.degree()!=1 or denominator.degree()!=1:return {'status':'UNSUPPORTED','errors':['RATIONAL_LINEAR_OVER_LINEAR_GRAMMAR_REQUIRED']}
    singularity_x=-denominator.nth(0)/denominator.nth(1)
    numerator_root=-numerator.nth(0)/numerator.nth(1)
    horizontal=numerator.LC()/denominator.LC()
    is_hole=numerator.eval(singularity_x)==0
    if 'asymptoteOnly' in plan:
        if plan['asymptoteOnly'] is not True:return {'status':'UNSUPPORTED','errors':['ASYMPTOTE_ONLY_INVALID']}
        if is_hole:return {'status':'UNSUPPORTED','errors':['ASYMPTOTE_ONLY_REQUIRES_VERTICAL_POLE']}
        errors.extend(rational_asymptote_only_errors(svg_root,singularity_x,horizontal,transform,model))
    expected={'schemaVersion':'RATIONAL_LINEAR_OVER_LINEAR_FEATURES_v1','singularity':{'kind':'REMOVABLE_HOLE','x':str(singularity_x),'y':str(horizontal)} if is_hole else {'kind':'VERTICAL_POLE','x':str(singularity_x)},'horizontalAsymptoteY':str(horizontal),'xIntercept':None if is_hole else str(numerator_root)}
    policy={'schemaVersion':'RATIONAL_LINEAR_OVER_LINEAR_OVERVIEW_POLICY_v1','sourceDomain':'ALL_REALS_WITH_DENOMINATOR_EXCLUSION','degreeGrammar':'LINEAR_OVER_LINEAR','singularityPolicy':'ONE_SIMPLE_REAL_POLE_OR_ONE_REMOVABLE_HOLE','horizontalAsymptotePolicy':'EXACT_LEADING_COEFFICIENT_RATIO','minimumFeatureSeparationCssPx':1,'holeMarkerRadiusIntrinsicPx':6,'minimumHoleMarkerDiameterCssPx':4.5}
    if plan.get('rationalFeatures')!=expected:errors.append('RATIONAL_FEATURE_INVENTORY_MISMATCH')
    if plan.get('rationalFeaturePolicy')!=policy:errors.append('RATIONAL_FEATURE_POLICY_MISMATCH')
    errors+=equal_units_opt_in_errors(plan,transform)
    x0,x1,y0,y1=plan['viewport'];lo,hi=plan['domain'];sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale']
    width=(x1-x0)*sx;height=(y1-y0)*sy
    pole=float(singularity_x);asym=float(horizontal);root_x=float(numerator_root)
    if not x0+.05*(x1-x0)<pole<x1-.05*(x1-x0):errors.append('RATIONAL_SINGULARITY_OUTSIDE_OVERVIEW')
    if not x0<0<x1 or not y0<0<y1:errors.append('RATIONAL_AXES_ORIGIN_NOT_VISIBLE')
    if not y0+.05*(y1-y0)<asym<y1-.05*(y1-y0):errors.append('RATIONAL_HORIZONTAL_ASYMPTOTE_OUTSIDE_OVERVIEW')
    if is_hole:
        hole_y=float(horizontal)
        if not x0+.05*(x1-x0)<pole<x1-.05*(x1-x0) or not y0+.05*(y1-y0)<hole_y<y1-.05*(y1-y0):errors.append('RATIONAL_HOLE_OUTSIDE_OVERVIEW')
    else:
        if not x0+.05*(x1-x0)<root_x<x1-.05*(x1-x0):errors.append('RATIONAL_NUMERATOR_ZERO_OUTSIDE_OVERVIEW')
        if abs(root_x-pole)*sx<1:return {'status':'UNSUPPORTED','errors':['RATIONAL_ROOT_FEATURE_BELOW_DISPLAY_RESOLUTION'],'features':expected}
    pole_list=topology.get('poles',[]);hole_list=topology.get('holes',[])
    if is_hole:
        if len(hole_list)!=1 or abs(hole_list[0]-pole)>.00000001 or pole_list:errors.append('RATIONAL_HOLE_TOPOLOGY_MISMATCH')
    elif len(pole_list)!=1 or abs(pole_list[0]-pole)>.00000001 or hole_list:errors.append('RATIONAL_POLE_TOPOLOGY_MISMATCH')
    x_tolerance=.35/max(1e-12,sx);left_points=[point for point in points if point[0]<pole];right_points=[point for point in points if point[0]>pole]
    if not left_points or not right_points:errors.append('RATIONAL_BRANCH_SIDE_MISSING')
    branch_width_floor=max(20,width*.10)
    if left_points and (pole-min(point[0] for point in left_points))*sx<branch_width_floor:errors.append('RATIONAL_LEFT_BRANCH_TOO_NARROW')
    if right_points and (max(point[0] for point in right_points)-pole)*sx<branch_width_floor:errors.append('RATIONAL_RIGHT_BRANCH_TOO_NARROW')
    if not is_hole and left_points and right_points:
        residue=float((numerator.eval(singularity_x)/denominator.diff().eval(singularity_x)))
        left_edge=y1 if residue<0 else y0
        right_edge=y1 if residue>0 else y0
        nearest_left=max(left_points,key=lambda point:point[0]);nearest_right=min(right_points,key=lambda point:point[0])
        if abs(nearest_left[1]-left_edge)*sy>1.25:errors.append('RATIONAL_LEFT_POLE_BRANCH_WRONG_SIDE')
        if abs(nearest_right[1]-right_edge)*sy>1.25:errors.append('RATIONAL_RIGHT_POLE_BRANCH_WRONG_SIDE')
        if max(abs(point[1]-asym) for point in left_points)*sy<max(18,height*.12):errors.append('RATIONAL_LEFT_BRANCH_TOO_SHORT')
        if max(abs(point[1]-asym) for point in right_points)*sy<max(18,height*.12):errors.append('RATIONAL_RIGHT_BRANCH_TOO_SHORT')
        left_end=min(points,key=lambda point:point[0]);right_end=max(points,key=lambda point:point[0])
        if abs(left_end[1]-asym)*sy>height*.35 or abs(right_end[1]-asym)*sy>height*.35:errors.append('RATIONAL_HORIZONTAL_TAIL_NOT_VISIBLE')
    elif is_hole and left_points and right_points:
        nearest_left=max(left_points,key=lambda point:point[0]);nearest_right=min(right_points,key=lambda point:point[0])
        if abs(nearest_left[0]-pole)*sx>.35 or abs(nearest_right[0]-pole)*sx>.35:errors.append('RATIONAL_HOLE_BRANCH_GAP_TOO_WIDE')
    asymptote_lines=[]
    for node in svg_root.iter():
        if node.tag.split('}')[-1]=='line' and node.get('data-role')=='asymptote':
            if not node.get('stroke-dasharray'):errors.append('RATIONAL_ASYMPTOTE_MUST_BE_DASHED')
            try:asymptote_lines.append(tuple(float(node.get(key)) for key in ('x1','y1','x2','y2')))
            except (TypeError,ValueError):errors.append('RATIONAL_ASYMPTOTE_LINE_INVALID')
    expected_line_count=2 if not is_hole else 1
    if len(asymptote_lines)!=expected_line_count:errors.append('RATIONAL_ASYMPTOTE_INVENTORY_MISMATCH')
    seen_horizontal=seen_vertical=0
    px_tolerance=.5/max(1e-12,sx);py_tolerance=.5/max(1e-12,sy)
    for x_a,y_a,x_b,y_b in asymptote_lines:
        mx_a,mx_b=(x_a-transform['originX'])/transform['sx'],(x_b-transform['originX'])/transform['sx']
        my_a,my_b=(transform['originY']-y_a)/transform['sy'],(transform['originY']-y_b)/transform['sy']
        if abs(my_a-asym)<=py_tolerance and abs(my_b-asym)<=py_tolerance and abs(mx_a-x0)<=px_tolerance and abs(mx_b-x1)<=px_tolerance:seen_horizontal+=1
        elif not is_hole and abs(mx_a-pole)<=px_tolerance and abs(mx_b-pole)<=px_tolerance and abs(my_a-y0)<=py_tolerance and abs(my_b-y1)<=py_tolerance:seen_vertical+=1
        else:errors.append('RATIONAL_ASYMPTOTE_GEOMETRY_MISMATCH')
    if seen_horizontal!=1:errors.append('RATIONAL_HORIZONTAL_ASYMPTOTE_MISSING_OR_WRONG')
    if not is_hole and seen_vertical!=1:errors.append('RATIONAL_VERTICAL_ASYMPTOTE_MISSING_OR_WRONG')
    expected_hole=[]
    for node in svg_root.iter():
        if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='hole' and node.get('fill') in {'white','#fff','#ffffff'}:
            try:expected_hole.append({'point':((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy']),'radius':float(node.get('r')),'stroke':node.get('stroke'),'strokeWidth':float(node.get('stroke-width'))})
            except (TypeError,ValueError):errors.append('RATIONAL_HOLE_MARKER_INVALID')
    if is_hole:
        if len(expected_hole)!=1:errors.append('REMOVABLE_HOLE_MARKER_MISSING_OR_WRONG')
        else:
            marker=expected_hole[0]
            if abs(marker['point'][0]-pole)*sx>.35 or abs(marker['point'][1]-asym)*sy>.35:errors.append('REMOVABLE_HOLE_MARKER_MISSING_OR_WRONG')
            if marker['radius']<policy['holeMarkerRadiusIntrinsicPx']-.01 or marker['stroke'] in (None,'none','') or marker['strokeWidth']<=0:errors.append('RATIONAL_HOLE_MARKER_OUTLINE_INVALID')
            if 2*marker['radius']*transform['displayScale']<policy['minimumHoleMarkerDiameterCssPx']:return {'status':'UNSUPPORTED','errors':['RATIONAL_HOLE_MARKER_BELOW_DISPLAY_RESOLUTION'],'features':expected,'plotCssSize':[width,height]}
    elif expected_hole:errors.append('UNEXPECTED_RATIONAL_HOLE_MARKER')
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors)),'features':expected,'plotCssSize':[width,height],'topology':{'poles':pole_list,'holes':hole_list,'visibleIntervals':topology.get('visibleIntervals')},'asymptoteLines':len(asymptote_lines),'branchSideCounts':[len(left_points),len(right_points)],'mathMethod':'EXACT_LINEAR_OVER_LINEAR_RATIONAL_TOPOLOGY'}

def sqrt_affine_overview_audit(plan,poly,points,transform,topology,svg_root):
    errors=[];unsupported=[]
    errors+=equal_units_opt_in_errors(plan,transform)
    try:radicand=polynomial(plan.get('radicand'),1)
    except (ValueError,TypeError):return {'status':'UNSUPPORTED','errors':['SQRT_AFFINE_GRAMMAR_REQUIRED']}
    if radicand.degree()!=1 or radicand.nth(1)<=0:return {'status':'UNSUPPORTED','errors':['SQRT_AFFINE_POSITIVE_SLOPE_REQUIRED']}
    boundary=-radicand.nth(0)/radicand.nth(1);source_domain=plan.get('sourceDomain')
    if source_domain=={'kind':'NATURAL_SQRT_AFFINE'}:
        mode='NATURAL_SQRT_AFFINE';source_range=None
        endpoints=[{'x':str(boundary),'y':0.0,'state':'CLOSED','source':'NATURAL_RADICAND_BOUNDARY'}]
    elif isinstance(source_domain,dict) and set(source_domain)=={'kind','range'} and source_domain.get('kind')=='CLOSED_INTERVAL':
        raw_range=source_domain['range']
        if not isinstance(raw_range,list) or len(raw_range)!=2 or any(not isinstance(value,str) for value in raw_range):return {'status':'UNSUPPORTED','errors':['INVALID_SQRT_SOURCE_INTERVAL']}
        try:exact_range=[S.Rational(value) for value in raw_range]
        except (TypeError,ValueError):return {'status':'UNSUPPORTED','errors':['INVALID_SQRT_SOURCE_INTERVAL']}
        if not exact_range[0]<exact_range[1] or exact_range[0]<boundary:return {'status':'UNSUPPORTED','errors':['SQRT_SOURCE_INTERVAL_BELOW_NATURAL_BOUNDARY']}
        mode='CLOSED_INTERVAL';source_range=[float(value) for value in exact_range]
        endpoints=[{'x':str(exact_range[0]),'y':math.sqrt(float(radicand.eval(exact_range[0]))),'state':'CLOSED','source':'SOURCE_INTERVAL_START'},{'x':str(exact_range[1]),'y':math.sqrt(float(radicand.eval(exact_range[1]))),'state':'CLOSED','source':'SOURCE_INTERVAL_END'}]
    else:return {'status':'UNSUPPORTED','errors':['SQRT_SOURCE_DOMAIN_UNSUPPORTED']}
    policy={'schemaVersion':'SQRT_AFFINE_FEATURE_POLICY_v1','sourceDomainMode':mode,'boundaryPolicy':'NATURAL_NONNEGATIVE_RADICAND','endpointState':'CLOSED','rightTailDirection':'UP','endpointMarkerRadiusIntrinsicPx':4,'minimumEndpointMarkerDiameterCssPx':3,'minimumEndpointToTailSpanCssPx':48}
    wanted={'schemaVersion':'SQRT_AFFINE_FEATURES_v1','radicandBoundaryX':str(boundary),'sourceEndpoints':endpoints,'rightTailDirection':'UP'}
    if plan.get('overviewPolicy')!='SQRT_AFFINE_ENDPOINT_OVERVIEW_v1':return {'status':'UNSUPPORTED','errors':['SQRT_AFFINE_OVERVIEW_POLICY_REQUIRED']}
    if plan.get('sqrtFeaturePolicy')!=policy:errors.append('SQRT_FEATURE_POLICY_MISMATCH')
    actual=plan.get('sqrtFeatures')
    if not isinstance(actual,dict) or set(actual)!={'schemaVersion','radicandBoundaryX','sourceEndpoints','rightTailDirection'} or actual.get('schemaVersion')!=wanted['schemaVersion'] or actual.get('radicandBoundaryX')!=wanted['radicandBoundaryX'] or actual.get('rightTailDirection')!='UP' or not isinstance(actual.get('sourceEndpoints'),list) or len(actual['sourceEndpoints'])!=len(endpoints):errors.append('SQRT_ENDPOINT_INVENTORY_MISMATCH')
    else:
        for got,expected in zip(actual['sourceEndpoints'],endpoints):
            if not isinstance(got,dict) or set(got)!=set(expected) or any(got.get(key)!=expected[key] for key in ('x','state','source')) or not isinstance(got.get('y'),(int,float)) or not math.isfinite(got['y']) or abs(got['y']-expected['y'])>1e-8:errors.append('SQRT_ENDPOINT_INVENTORY_MISMATCH');break
    lo,hi=plan['domain'];xmin,xmax,ymin,ymax=plan['viewport'];sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale'];x_tol=.35/max(1e-12,sx);y_tol=.35/max(1e-12,sy)
    start=source_range[0] if mode=='CLOSED_INTERVAL' else float(boundary);end=source_range[1] if mode=='CLOSED_INTERVAL' else hi
    if mode=='CLOSED_INTERVAL':
        if lo!=source_range[0] or hi!=source_range[1]:errors.append('SQRT_SOURCE_INTERVAL_EXPANDED_OR_SHRUNK')
    elif abs(lo-start)>1e-10:errors.append('SQRT_NATURAL_DOMAIN_START_MISMATCH')
    if not xmin+1e-6<start<xmax-1e-6 or not ymin<0<ymax:errors.append('SQRT_ENDPOINT_OR_AXES_OUTSIDE_OVERVIEW')
    endpoint_to_tail_span_css=(end-start)*sx
    if endpoint_to_tail_span_css<policy['minimumEndpointToTailSpanCssPx']:unsupported.append('SQRT_ENDPOINT_TO_TAIL_SPAN_BELOW_PROFILE_FLOOR')
    if lo<start-1e-10 or hi>end+1e-10:errors.append('SQRT_SAMPLED_OUTSIDE_SOURCE_DOMAIN')
    if not points:return {'status':'FAIL','errors':['SQRT_FINAL_CURVE_MISSING']}
    ordered=sorted(points,key=lambda point:point[0])
    if ordered[0][0]<start-x_tol:errors.append('SQRT_CURVE_BEFORE_SOURCE_DOMAIN')
    if abs(ordered[0][0]-start)*sx>.35 or abs(ordered[0][1]-endpoints[0]['y'])*sy>.35:errors.append('SQRT_SOURCE_START_ENDPOINT_NOT_OBSERVED')
    if abs(ordered[-1][0]-end)*sx>.5:errors.append('SQRT_SOURCE_END_ENDPOINT_NOT_OBSERVED')
    if len(ordered)>1 and ordered[1][1]<=ordered[0][1]:errors.append('SQRT_ONE_SIDED_TREND_NOT_INCREASING')
    if ordered[-1][1]<=ordered[0][1]:errors.append('SQRT_RIGHT_TAIL_NOT_INCREASING')
    for point in plan.get('requiredPoints',[]):
        px,py=float(point['x']),float(point['y']);exact_value=radicand.eval(S.Rational(str(px)))
        if exact_value<0 or abs(py*py-float(exact_value))>1e-8:errors.append('SQRT_REQUIRED_POINT_NOT_ON_CURVE:'+point['id']);continue
        if mode=='CLOSED_INTERVAL' and not source_range[0]<=px<=source_range[1]:errors.append('SQRT_REQUIRED_POINT_OUTSIDE_SOURCE_INTERVAL:'+point['id'])
        if not any(abs(x-px)<=x_tol and abs(y-py)<=y_tol for x,y in points):errors.append('SQRT_REQUIRED_POINT_NOT_OBSERVED:'+point['id'])
    markers=[]
    for node in svg_root.iter():
        if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='domain-endpoint':
            try:markers.append({'point':((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy']),'radius':float(node.get('r')),'fill':node.get('fill'),'stroke':node.get('stroke'),'strokeWidth':float(node.get('stroke-width'))})
            except (TypeError,ValueError):errors.append('SQRT_ENDPOINT_MARKER_INVALID')
    if len(markers)!=len(endpoints):errors.append('SQRT_ENDPOINT_MARKER_COUNT_MISMATCH')
    else:
        for marker,endpoint in zip(markers,endpoints):
            x,y=float(S.Rational(endpoint['x'])),float(endpoint['y'])
            if abs(marker['point'][0]-x)*sx>.35 or abs(marker['point'][1]-y)*sy>.35:errors.append('SQRT_ENDPOINT_MARKER_POSITION_MISMATCH')
            if marker['fill'] not in {'#111','black','#000'} or marker['stroke'] in (None,'none','') or marker['strokeWidth']<=0 or marker['radius']<policy['endpointMarkerRadiusIntrinsicPx']-.01:errors.append('SQRT_ENDPOINT_MARKER_MUST_BE_CLOSED_AND_OUTLINED')
            if 2*marker['radius']*transform['displayScale']<policy['minimumEndpointMarkerDiameterCssPx']:unsupported.append('SQRT_ENDPOINT_MARKER_BELOW_DISPLAY_RESOLUTION')
    return {'status':'UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS','errors':sorted(set(errors+unsupported)),'features':wanted,'plotCssSize':[(xmax-xmin)*sx,(ymax-ymin)*sy],'endpointToTailSpanCss':endpoint_to_tail_span_css,'minimumEndpointToTailSpanCss':policy['minimumEndpointToTailSpanCssPx'],'topology':{'boundary':topology.get('boundary'),'visibleIntervals':topology.get('visibleIntervals')},'observedEndpointMarkers':len(markers),'rightTailDirection':'UP','mathMethod':'EXACT_AFFINE_RADICAND_DOMAIN_AND_ENDPOINT'}

def sqrt_affine_general_overview_audit(plan,points,transform,topology,svg_root):
    """y = q + s*k*sqrt(a*(x-p)): the endpoint, branch side, monotone direction, range side, endpoints/markers and key points are all
    recomputed from the plan's exact coefficients and checked against the final polyline."""
    errors=equal_units_opt_in_errors(plan,transform);unsupported=[]
    try:constant,slope,amplitude,sign,offset,scale,root_x=_sqrt_general_fields(plan)
    except (ValueError,TypeError):return {'status':'UNSUPPORTED','errors':['SQRT_AFFINE_GENERAL_GRAMMAR_REQUIRED']}
    right=slope>0
    source_domain=plan.get('sourceDomain')
    if source_domain=={'kind':'NATURAL_SQRT_AFFINE'}:
        mode='NATURAL_SQRT_AFFINE';source_range=None
        endpoints=[{'x':_sqrt_exact_text(root_x),'y':float(offset),'state':'CLOSED','source':'NATURAL_RADICAND_BOUNDARY'}]
    elif isinstance(source_domain,dict) and set(source_domain)=={'kind','range'} and source_domain.get('kind')=='CLOSED_INTERVAL':
        raw=source_domain.get('range')
        if not isinstance(raw,list) or len(raw)!=2:return {'status':'UNSUPPORTED','errors':['INVALID_SQRT_SOURCE_INTERVAL']}
        try:exact_range=[S.Rational(value) for value in raw]
        except (TypeError,ValueError):return {'status':'UNSUPPORTED','errors':['INVALID_SQRT_SOURCE_INTERVAL']}
        if not exact_range[0]<exact_range[1]:return {'status':'UNSUPPORTED','errors':['INVALID_SQRT_SOURCE_INTERVAL']}
        if right and exact_range[0]<root_x:return {'status':'UNSUPPORTED','errors':['SQRT_SOURCE_INTERVAL_BELOW_NATURAL_BOUNDARY']}
        if not right and exact_range[1]>root_x:return {'status':'UNSUPPORTED','errors':['SQRT_SOURCE_INTERVAL_BEYOND_NATURAL_BOUNDARY']}
        mode='CLOSED_INTERVAL';source_range=[float(value) for value in exact_range]
        endpoints=[]
        for value,source_name in ((exact_range[0],'SOURCE_INTERVAL_START'),(exact_range[1],'SOURCE_INTERVAL_END')):
            y_value=offset+scale*S.sqrt(constant+slope*value)
            endpoints.append({'x':str(value),'y':float(y_value),'state':'CLOSED','source':source_name})
    else:return {'status':'UNSUPPORTED','errors':['SQRT_SOURCE_DOMAIN_UNSUPPORTED']}
    branch_direction='RIGHT' if right else 'LEFT';tail_direction='UP' if scale>0 else 'DOWN';range_direction='ABOVE' if scale>0 else 'BELOW'
    policy={'schemaVersion':'SQRT_AFFINE_GENERAL_FEATURE_POLICY_v1','sourceDomainMode':mode,'boundaryPolicy':'NATURAL_NONNEGATIVE_RADICAND','endpointState':'CLOSED','branchDirection':branch_direction,'tailDirection':tail_direction,'rangeDirection':range_direction,'endpointMarkerRadiusIntrinsicPx':4,'minimumEndpointMarkerDiameterCssPx':3,'minimumEndpointToTailSpanCssPx':48}
    wanted={'schemaVersion':'SQRT_AFFINE_GENERAL_FEATURES_v1','endpoint':{'x':_sqrt_exact_text(root_x),'y':_sqrt_exact_text(offset)},'radicandBoundaryX':_sqrt_exact_text(root_x),'branchDirection':branch_direction,'tailDirection':tail_direction,'rangeDirection':range_direction,'sourceEndpoints':endpoints}
    if plan.get('overviewPolicy')!=SQRT_AFFINE_GENERAL_POLICY:return {'status':'UNSUPPORTED','errors':['SQRT_AFFINE_GENERAL_OVERVIEW_POLICY_REQUIRED']}
    if plan.get('sqrtFeaturePolicy')!=policy:errors.append('SQRT_GENERAL_FEATURE_POLICY_MISMATCH')
    actual=plan.get('sqrtFeatures')
    if not isinstance(actual,dict) or set(actual)!=set(wanted) or any(actual.get(key)!=wanted[key] for key in ('schemaVersion','endpoint','radicandBoundaryX','branchDirection','tailDirection','rangeDirection')) or not isinstance(actual.get('sourceEndpoints'),list) or len(actual['sourceEndpoints'])!=len(endpoints):errors.append('SQRT_GENERAL_ENDPOINT_INVENTORY_MISMATCH')
    else:
        for got,expected in zip(actual['sourceEndpoints'],endpoints):
            if not isinstance(got,dict) or set(got)!=set(expected) or any(got.get(key)!=expected[key] for key in ('x','state','source')) or not isinstance(got.get('y'),(int,float)) or not math.isfinite(got['y']) or abs(got['y']-expected['y'])>1e-8:errors.append('SQRT_GENERAL_ENDPOINT_INVENTORY_MISMATCH');break
    lo,hi=plan['domain'];xmin,xmax,ymin,ymax=plan['viewport'];sx=transform['sx']*transform['displayScale'];sy=transform['sy']*transform['displayScale'];x_tol=.35/max(1e-12,sx);y_tol=.35/max(1e-12,sy)
    start=source_range[0] if mode=='CLOSED_INTERVAL' else (float(root_x) if right else lo)
    end=source_range[1] if mode=='CLOSED_INTERVAL' else (hi if right else float(root_x))
    if mode=='CLOSED_INTERVAL':
        if lo!=source_range[0] or hi!=source_range[1]:errors.append('SQRT_SOURCE_INTERVAL_EXPANDED_OR_SHRUNK')
    elif right:
        if abs(lo-float(root_x))>1e-10:errors.append('SQRT_GENERAL_DOMAIN_START_MISMATCH')
    else:
        if abs(hi-float(root_x))>1e-10:errors.append('SQRT_GENERAL_DOMAIN_START_MISMATCH')
    if not (xmin-1e-6<=start<=xmax+1e-6 and xmin-1e-6<=end<=xmax+1e-6):errors.append('SQRT_ENDPOINT_OR_AXES_OUTSIDE_OVERVIEW')
    if any(not ymin-1e-6<=endpoint['y']<=ymax+1e-6 for endpoint in endpoints):errors.append('SQRT_ENDPOINT_OR_AXES_OUTSIDE_OVERVIEW')
    endpoint_to_tail_span_css=(end-start)*sx
    if endpoint_to_tail_span_css<policy['minimumEndpointToTailSpanCssPx']:unsupported.append('SQRT_ENDPOINT_TO_TAIL_SPAN_BELOW_PROFILE_FLOOR')
    if lo<start-1e-10 or hi>end+1e-10:errors.append('SQRT_SAMPLED_OUTSIDE_SOURCE_DOMAIN')
    if not points:return {'status':'FAIL','errors':['SQRT_FINAL_CURVE_MISSING']}
    ordered=sorted(points,key=lambda point:point[0])
    if right and ordered[0][0]<float(root_x)-x_tol:errors.append('SQRT_CURVE_BEFORE_SOURCE_DOMAIN')
    if not right and ordered[-1][0]>float(root_x)+x_tol:errors.append('SQRT_CURVE_BEFORE_SOURCE_DOMAIN')
    if mode=='CLOSED_INTERVAL':
        if abs(ordered[0][0]-start)*sx>.5 or abs(ordered[0][1]-endpoints[0]['y'])*sy>.35:errors.append('SQRT_SOURCE_START_ENDPOINT_NOT_OBSERVED')
        if abs(ordered[-1][0]-end)*sx>.5 or abs(ordered[-1][1]-endpoints[-1]['y'])*sy>.35:errors.append('SQRT_SOURCE_END_ENDPOINT_NOT_OBSERVED')
    elif right:
        if abs(ordered[0][0]-start)*sx>.5 or abs(ordered[0][1]-endpoints[0]['y'])*sy>.35:errors.append('SQRT_SOURCE_START_ENDPOINT_NOT_OBSERVED')
        if abs(ordered[-1][0]-end)*sx>.5:errors.append('SQRT_SOURCE_END_ENDPOINT_NOT_OBSERVED')
    else:
        if abs(ordered[0][0]-start)*sx>.5:errors.append('SQRT_SOURCE_START_ENDPOINT_NOT_OBSERVED')
        if abs(ordered[-1][0]-end)*sx>.5 or abs(ordered[-1][1]-endpoints[0]['y'])*sy>.35:errors.append('SQRT_SOURCE_END_ENDPOINT_NOT_OBSERVED')
    increasing=scale*slope>0
    trend_errors=[(right_point[1]-left_point[1])*(1 if increasing else -1) for left_point,right_point in zip(ordered,ordered[1:])]
    if any(value<-y_tol for value in trend_errors):errors.append('SQRT_ONE_SIDED_TREND_NOT_INCREASING' if increasing else 'SQRT_ONE_SIDED_TREND_NOT_DECREASING')
    if increasing and ordered[-1][1]<=ordered[0][1]:errors.append('SQRT_RIGHT_TAIL_NOT_INCREASING')
    if not increasing and ordered[-1][1]>=ordered[0][1]:errors.append('SQRT_RIGHT_TAIL_NOT_DECREASING')
    offset_float=float(offset)
    if any((point[1]-offset_float)*(1 if scale>0 else -1)<-y_tol for point in ordered):errors.append('SQRT_RANGE_SIDE_MISMATCH')
    for point in plan.get('requiredPoints',[]):
        px,py=float(point['x']),float(point['y']);radicand=constant+slope*S.Rational(str(px));root_term=(S.Rational(str(py))-offset)/scale
        if radicand<0 or root_term<0 or abs(S.N(root_term*root_term-radicand,40))>S.Float('1e-20',40):errors.append('SQRT_REQUIRED_POINT_NOT_ON_CURVE:'+point['id']);continue
        if text_outside(px,start,end,right,mode):errors.append('SQRT_REQUIRED_POINT_OUTSIDE_SOURCE_INTERVAL:'+point['id'])
        if not any(abs(x-px)<=x_tol and abs(y-py)<=y_tol for x,y in points):errors.append('SQRT_REQUIRED_POINT_NOT_OBSERVED:'+point['id'])
    markers=[]
    for node in svg_root.iter():
        if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='domain-endpoint':
            try:markers.append({'point':((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy']),'radius':float(node.get('r')),'fill':node.get('fill'),'stroke':node.get('stroke'),'strokeWidth':float(node.get('stroke-width'))})
            except (TypeError,ValueError):errors.append('SQRT_ENDPOINT_MARKER_INVALID')
    if len(markers)!=len(endpoints):errors.append('SQRT_ENDPOINT_MARKER_COUNT_MISMATCH')
    else:
        for marker,endpoint in zip(markers,endpoints):
            endpoint_x=float(S.Rational(endpoint['x'])) if re.fullmatch(r'-?\d+(?:/\d+)?',endpoint['x']) else float(S.N(S.sympify(endpoint['x'])))
            if abs(marker['point'][0]-endpoint_x)*sx>.35 or abs(marker['point'][1]-endpoint['y'])*sy>.35:errors.append('SQRT_ENDPOINT_MARKER_POSITION_MISMATCH')
            if marker['fill'] not in {'#111','black','#000'} or marker['stroke'] in (None,'none','') or marker['strokeWidth']<=0 or marker['radius']<policy['endpointMarkerRadiusIntrinsicPx']-.01:errors.append('SQRT_ENDPOINT_MARKER_MUST_BE_CLOSED_AND_OUTLINED')
            if 2*marker['radius']*transform['displayScale']<policy['minimumEndpointMarkerDiameterCssPx']:unsupported.append('SQRT_ENDPOINT_MARKER_BELOW_DISPLAY_RESOLUTION')
    return {'status':'UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS','errors':sorted(set(errors+unsupported)),'features':wanted,'plotCssSize':[(xmax-xmin)*sx,(ymax-ymin)*sy],'endpointToTailSpanCss':endpoint_to_tail_span_css,'minimumEndpointToTailSpanCss':policy['minimumEndpointToTailSpanCssPx'],'topology':{'boundary':topology.get('boundary'),'visibleIntervals':topology.get('visibleIntervals')},'observedEndpointMarkers':len(markers),'branchDirection':branch_direction,'tailDirection':tail_direction,'rangeDirection':range_direction,'mathMethod':'EXACT_GENERAL_SQRT_ENDPOINT_BRANCH_AND_RANGE_SIDE'}

def text_outside(value,start,end,right,mode):
    if mode=='CLOSED_INTERVAL':return not start-1e-9<=value<=end+1e-9
    return value<start-1e-9 if right else value>end+1e-9

def _piecewise_rational(value,code):
    if not isinstance(value,str) or len(value)>64 or not re.fullmatch(r'(?:0|-?[1-9]\d*)(?:/[1-9]\d*)?',value):raise ValueError(code)
    try:parsed=Fraction(value)
    except (ValueError,ZeroDivisionError):raise ValueError(code) from None
    if str(parsed)!=value:raise ValueError(code)
    return parsed

def piecewise_affine_overview_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        source=plan.get('sourceDomain');piecewise=plan.get('piecewise');features=plan.get('piecewiseFeatures');policy=plan.get('piecewiseFeaturePolicy')
        if not isinstance(source,dict) or set(source)!={'kind','range'} or source.get('kind')!='CLOSED_INTERVAL' or not isinstance(source.get('range'),list) or len(source['range'])!=2:raise ValueError('PIECEWISE_SOURCE_DOMAIN_REQUIRES_CLOSED_INTERVAL')
        lo,hi=(_piecewise_rational(value,'INVALID_PIECEWISE_SOURCE_ENDPOINT') for value in source['range'])
        if not lo<hi:raise ValueError('INVALID_PIECEWISE_SOURCE_INTERVAL')
        if plan.get('domain')!=[float(lo),float(hi)]:errors.append('PIECEWISE_DRAW_DOMAIN_EXPANDED_OR_CHANGED')
        if not isinstance(piecewise,dict) or set(piecewise)!={'breakX','owner','left','right'} or piecewise.get('owner') not in {'LEFT','RIGHT'}:raise ValueError('INVALID_PIECEWISE_GRAMMAR')
        br=_piecewise_rational(piecewise.get('breakX'),'INVALID_PIECEWISE_BREAKPOINT')
        if not lo<br<hi:raise ValueError('PIECEWISE_BREAKPOINT_OUTSIDE_SOURCE_INTERIOR')
        coeff={}
        for side in ('left','right'):
            values=piecewise.get(side)
            if not isinstance(values,list) or len(values)!=2:raise ValueError('INVALID_PIECEWISE_BRANCH')
            coeff[side]=tuple(_piecewise_rational(value,'INVALID_PIECEWISE_COEFFICIENT') for value in values)
        left_m,left_c=coeff['left'];right_m,right_c=coeff['right']
        left_start=left_m*lo+left_c;left_limit=left_m*br+left_c;right_limit=right_m*br+right_c;right_end=right_m*hi+right_c
        owner_value=left_limit if piecewise['owner']=='LEFT' else right_limit
        continuity='CONTINUOUS' if left_limit==right_limit else 'JUMP'
        expected_markers=[{'id':'source-start','kind':'SOURCE_ENDPOINT','x':str(lo),'y':str(left_start),'state':'CLOSED','owner':'LEFT'}, {'id':'source-end','kind':'SOURCE_ENDPOINT','x':str(hi),'y':str(right_end),'state':'CLOSED','owner':'RIGHT'}]
        if continuity=='CONTINUOUS':expected_markers.append({'id':'breakpoint-closed','kind':'BREAKPOINT','x':str(br),'y':str(owner_value),'state':'CLOSED','owner':piecewise['owner']})
        else:
            other='RIGHT' if piecewise['owner']=='LEFT' else 'LEFT';other_value=right_limit if other=='RIGHT' else left_limit
            expected_markers.extend([{'id':'breakpoint-owner-closed','kind':'BREAKPOINT','x':str(br),'y':str(owner_value),'state':'CLOSED','owner':piecewise['owner']},{'id':'breakpoint-limit-open','kind':'BREAKPOINT','x':str(br),'y':str(other_value),'state':'OPEN','owner':other}])
        expected_features={'schemaVersion':'PIECEWISE_AFFINE_FEATURES_v1','sourceInterval':{'lo':str(lo),'hi':str(hi),'startState':'CLOSED','endState':'CLOSED'},'breakpoint':{'x':str(br),'owner':piecewise['owner'],'leftLimitY':str(left_limit),'rightLimitY':str(right_limit),'valueY':str(owner_value),'continuity':continuity},'markers':expected_markers}
        expected_policy={'schemaVersion':'PIECEWISE_AFFINE_FEATURE_POLICY_v1','sourceDomainMode':'CLOSED_INTERVAL','breakpointOwnership':piecewise['owner'],'outerEndpointState':'CLOSED','jumpPolicy':'OWNER_CLOSED_OTHER_LIMIT_OPEN','continuousJoinPolicy':'ONE_CLOSED_MARKER','markerRadiusIntrinsicPx':4,'minimumMarkerDiameterCssPx':3,'minimumBranchSpanCssPx':32}
        if features!=expected_features:errors.append('PIECEWISE_FEATURE_INVENTORY_MISMATCH')
        if policy!=expected_policy:errors.append('PIECEWISE_FEATURE_POLICY_MISMATCH')
        if plan.get('overviewPolicy')!='PIECEWISE_AFFINE_TWO_BRANCH_OVERVIEW_v1':errors.append('PIECEWISE_OVERVIEW_POLICY_REQUIRED')
        transform_keys={'originX','originY','sx','sy','displayScale'}
        if set(transform)!=transform_keys or any(not isinstance(value,(int,float)) or not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root=ET.fromstring(svg);sx=transform['sx'];sy=transform['sy'];display=transform['displayScale'];x_tol=.35/max(1e-12,sx*display);y_tol=.35/max(1e-12,sy*display)
        paths=[node for node in root.iter() if node.tag.split('}')[-1]=='polyline' and node.get('data-role')=='curve']
        branches={node.get('data-branch'):node for node in paths}
        if len(paths)!=2 or set(branches)!={'LEFT','RIGHT'}:errors.append('PIECEWISE_BRANCH_PRIMITIVE_INVENTORY_MISMATCH')
        branch_rows=[];all_points=[]
        for side,(start,end,(slope,intercept)) in {'LEFT':(lo,br,coeff['left']),'RIGHT':(br,hi,coeff['right'])}.items():
            node=branches.get(side)
            if node is None:continue
            values=[float(value) for value in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
            if len(values)<4 or len(values)%2 or not all(math.isfinite(value) for value in values):errors.append('PIECEWISE_CURVE_POINTS_INVALID');continue
            points=[((values[index]-transform['originX'])/sx,(transform['originY']-values[index+1])/sy) for index in range(0,len(values),2)]
            all_points.extend(points)
            if any(right[0]<=left[0] for left,right in zip(points,points[1:])):errors.append('PIECEWISE_BRANCH_NOT_STRICTLY_INCREASING_X')
            if points[0][0]<float(start)-x_tol or points[-1][0]>float(end)+x_tol:errors.append('PIECEWISE_BRANCH_CROSSES_OWNERSHIP_INTERVAL')
            if abs(points[0][0]-float(start))>x_tol or abs(points[-1][0]-float(end))>x_tol:errors.append('PIECEWISE_BRANCH_ENDPOINT_COVERAGE_FAIL:'+side)
            for px,py in points:
                exact_y=slope*Fraction(str(px))+intercept
                if abs(py-float(exact_y))>y_tol:errors.append('PIECEWISE_WRONG_BRANCH_EQUATION:'+side);break
                if not plan['viewport'][0]-x_tol<=px<=plan['viewport'][1]+x_tol or not plan['viewport'][2]-y_tol<=py<=plan['viewport'][3]+y_tol:errors.append('PIECEWISE_CURVE_CLIPPED:'+side)
            if any(left[0]<float(br)-x_tol and right[0]>float(br)+x_tol for left,right in zip(points,points[1:])):errors.append('PIECEWISE_CROSS_BREAK_CHORD:'+side)
            branch_span=(float(end-start))*sx*display
            if branch_span<policy['minimumBranchSpanCssPx']:unsupported.append('PIECEWISE_BRANCH_BELOW_PROFILE_FLOOR:'+side)
            branch_rows.append({'side':side,'sourceInterval':[str(start),str(end)],'points':len(points),'branchSpanCssPx':branch_span})
        markers=[]
        for node in root.iter():
            role=node.get('data-role')
            if node.tag.split('}')[-1]=='circle' and role in {'piecewise-source-endpoint','piecewise-breakpoint'}:
                try:markers.append({'id':node.get('id'),'kind':role,'state':node.get('data-state'),'owner':node.get('data-owner'),'point':((float(node.get('cx'))-transform['originX'])/sx,(transform['originY']-float(node.get('cy')))/sy),'radius':float(node.get('r')),'fill':node.get('fill'),'stroke':node.get('stroke'),'strokeWidth':float(node.get('stroke-width'))})
                except (TypeError,ValueError):errors.append('PIECEWISE_MARKER_INVALID')
        expected_rows=[{'id':'piecewise-'+marker['id'],'kind':'piecewise-source-endpoint' if marker['kind']=='SOURCE_ENDPOINT' else 'piecewise-breakpoint','state':marker['state'],'owner':marker['owner'],'point':(float(Fraction(marker['x'])),float(Fraction(marker['y'])))} for marker in expected_markers]
        if len(markers)!=len(expected_rows):errors.append('PIECEWISE_MARKER_COUNT_MISMATCH')
        else:
            unused=list(markers)
            for expected in expected_rows:
                found=next((marker for marker in unused if marker['id']==expected['id']),None)
                if found is None:errors.append('PIECEWISE_MARKER_ID_MISMATCH');continue
                unused.remove(found)
                if found['kind']!=expected['kind'] or found['state']!=expected['state'] or found['owner']!=expected['owner']:errors.append('PIECEWISE_MARKER_OWNERSHIP_MISMATCH')
                if abs(found['point'][0]-expected['point'][0])*sx*display>.35 or abs(found['point'][1]-expected['point'][1])*sy*display>.35:errors.append('PIECEWISE_MARKER_POSITION_MISMATCH')
                fill_ok=found['fill'] in ({'white','#fff','#ffffff'} if expected['state']=='OPEN' else {'black','#111','#000'})
                if not fill_ok or found['stroke'] in (None,'none','') or found['strokeWidth']<=0 or found['radius']<policy['markerRadiusIntrinsicPx']-.01:errors.append('PIECEWISE_MARKER_STATE_STYLE_MISMATCH')
                if 2*found['radius']*display<policy['minimumMarkerDiameterCssPx']:unsupported.append('PIECEWISE_MARKER_BELOW_PROFILE_FLOOR:'+expected['id'])
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        topology={'sourceInterval':[str(lo),str(hi)],'breakpointOwnership':piecewise['owner'],'continuity':continuity,'leftIntervalState':['CLOSED','CLOSED' if piecewise['owner']=='LEFT' else 'OPEN'],'rightIntervalState':['CLOSED' if piecewise['owner']=='RIGHT' else 'OPEN','CLOSED'],'visibleIntervals':[[float(lo),float(br)],[float(br),float(hi)]]}
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':expected_features,'branchCoverage':branch_rows,'markers':markers,'topology':topology,'maximumMarkerDiameterCssFloor':policy['minimumMarkerDiameterCssPx'],'minimumBranchSpanCssFloor':policy['minimumBranchSpanCssPx'],'mathMethod':'EXACT_RATIONAL_TWO_BRANCH_SOURCE_INTERVAL_AND_OWNER_RECOMPUTATION'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,ET.ParseError) as error:
        return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'PIECEWISE_SOURCE_OR_SVG_SCHEMA_INVALID']}

def _observed_svg_points(root,transform,multiple=False):
    sx,sy=transform['sx'],transform['sy']
    paths=[node for node in root.iter() if node.tag.split('}')[-1]=='polyline' and node.get('data-role')=='curve']
    if multiple:
        if not paths:return [],['GRAPH_CURVE_PRIMITIVE_INVENTORY_MISMATCH']
        paths=sorted(paths,key=lambda node:int(re.search(r'-(\d+)$',node.get('id','-0')).group(1)) if re.search(r'-(\d+)$',node.get('id','')) else 0)
    elif len(paths)!=1:return [],['GRAPH_CURVE_PRIMITIVE_INVENTORY_MISMATCH']
    points=[]
    for path in paths:
        values=[float(value) for value in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',path.get('points',''))]
        if len(values)<4 or len(values)%2 or not all(math.isfinite(value) for value in values):return [],['GRAPH_CURVE_POINTS_INVALID']
        points.extend(((values[i]-transform['originX'])/sx,(transform['originY']-values[i+1])/sy) for i in range(0,len(values),2))
    return points,[ ]

def _audit_feature_line(root,role,axis,coordinate,transform):
    nodes=[node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('data-role')==role]
    if len(nodes)!=1:return ['GRAPH_ASYMPTOTE_PRIMITIVE_MISSING_OR_DUPLICATED']
    node=nodes[0]
    try:
        a=((float(node.get('x1'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y1')))/transform['sy'])
        b=((float(node.get('x2'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y2')))/transform['sy'])
    except (TypeError,ValueError):return ['GRAPH_ASYMPTOTE_PRIMITIVE_INVALID']
    tol=.35/(transform['sx']*transform['displayScale'] if axis=='vertical' else transform['sy']*transform['displayScale'])
    if node.get('stroke-dasharray') not in {'5 4','5,4'}:return ['GRAPH_ASYMPTOTE_MUST_BE_DASHED']
    if axis=='horizontal' and (abs(a[1]-coordinate)>tol or abs(b[1]-coordinate)>tol or a[0]>=b[0]):return ['GRAPH_HORIZONTAL_ASYMPTOTE_POSITION_MISMATCH']
    if axis=='vertical' and (abs(a[0]-coordinate)>tol or abs(b[0]-coordinate)>tol or a[1]>=b[1]):return ['GRAPH_VERTICAL_DOMAIN_CUE_POSITION_MISMATCH']
    return []

def _audit_reference_marker(root,role,point,policy,transform):
    nodes=[node for node in root.iter() if node.tag.split('}')[-1]=='circle' and node.get('data-role')==role]
    if len(nodes)!=1:return ['GRAPH_REFERENCE_MARKER_MISSING_OR_DUPLICATED'],None
    node=nodes[0]
    try:
        observed=((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy'])
        radius=float(node.get('r'));stroke_width=float(node.get('stroke-width'))
    except (TypeError,ValueError):return ['GRAPH_REFERENCE_MARKER_INVALID'],None
    errors=[]
    if node.get('fill') not in {'black','#111','#000'} or node.get('stroke') in (None,'none','') or stroke_width<=0 or radius<policy['referenceMarkerRadiusIntrinsicPx']-.01:errors.append('GRAPH_REFERENCE_MARKER_STYLE_MISMATCH')
    if abs(observed[0]-point[0])*transform['sx']*transform['displayScale']>.35 or abs(observed[1]-point[1])*transform['sy']*transform['displayScale']>.35:errors.append('GRAPH_REFERENCE_MARKER_POSITION_MISMATCH')
    if 2*radius*transform['displayScale']<policy['minimumReferenceMarkerDiameterCssPx']:errors.append('GRAPH_REFERENCE_MARKER_BELOW_PROFILE_FLOOR')
    return errors,observed

def exponential_affine_overview_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        values=plan.get('coefficients');a,k,c=(_piecewise_rational(value,'INVALID_EXPONENTIAL_COEFFICIENT') for value in values)
        if plan.get('sourceDomain')!={'kind':'ALL_REALS'}:raise ValueError('EXPONENTIAL_SOURCE_DOMAIN_REQUIRES_ALL_REALS')
        if a==0 or k==0:raise ValueError('EXPONENTIAL_NONZERO_SCALE_AND_RATE_REQUIRED')
        lo,hi=plan['domain'];xmin,xmax,ymin,ymax=plan['viewport'];features=plan.get('exponentialFeatures');policy=plan.get('exponentialFeaturePolicy')
        expected_features={'schemaVersion':'EXPONENTIAL_AFFINE_FEATURES_v1','referencePoint':{'x':'0','y':str(a+c)},'horizontalAsymptote':{'y':str(c),'side':'LEFT' if k>0 else 'RIGHT','approachedFrom':'ABOVE' if a>0 else 'BELOW'},'monotonicity':'INCREASING' if a*k>0 else 'DECREASING','growthSide':'RIGHT' if k>0 else 'LEFT','growthDirection':'UP' if a>0 else 'DOWN'}
        expected_policy={'schemaVersion':'EXPONENTIAL_AFFINE_FEATURE_POLICY_v1','sourceDomain':'ALL_REALS','referenceArgument':'EXPONENT_ZERO','asymptotePolicy':'EXACT_VERTICAL_SHIFT','referenceMarkerRadiusIntrinsicPx':4,'minimumReferenceMarkerDiameterCssPx':3,'minimumAsymptoteSeparationCssPx':2,'minimumBranchSpanCssPx':32}
        if features!=expected_features:errors.append('EXPONENTIAL_FEATURE_INVENTORY_MISMATCH')
        if policy!=expected_policy:errors.append('EXPONENTIAL_FEATURE_POLICY_MISMATCH')
        if plan.get('overviewPolicy')!='EXPONENTIAL_AFFINE_OVERVIEW_v1':errors.append('EXPONENTIAL_OVERVIEW_POLICY_REQUIRED')
        if not xmin<0<xmax:errors.append('EXPONENTIAL_REFERENCE_OUTSIDE_VIEWPORT')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root=ET.fromstring(svg);points,point_errors=_observed_svg_points(root,transform);errors.extend(point_errors)
        if points:
            points=sorted(points,key=lambda point:point[0]);scale=transform['sy']*transform['displayScale'];xscale=transform['sx']*transform['displayScale'];x_tol=.35/max(1e-12,xscale)
            if abs(points[0][0]-lo)>x_tol or abs(points[-1][0]-hi)>x_tol:errors.append('EXPONENTIAL_DRAW_DOMAIN_COVERAGE_FAIL')
            direction=1 if a*k>0 else -1
            if any((right[1]-left[1])*direction< -1e-8 for left,right in zip(points,points[1:])):errors.append('EXPONENTIAL_MONOTONICITY_FAIL')
            for px,py in points:
                expected=float(a)*math.exp(float(k)*px)+float(c)
                if not math.isfinite(expected) or abs(py-expected)*scale>.35:errors.append('EXPONENTIAL_WRONG_CURVE');break
            if (hi-lo)*xscale<policy['minimumBranchSpanCssPx']:unsupported.append('EXPONENTIAL_BRANCH_BELOW_PROFILE_FLOOR')
        asym=float(c);errors.extend(_audit_feature_line(root,'exponential-asymptote','horizontal',asym,transform))
        ref=(0.0,float(a+c));marker_errors,marker=_audit_reference_marker(root,'exponential-reference',ref,policy,transform);errors.extend(marker_errors)
        separation=abs(float(a))*transform['sy']*transform['displayScale']
        if separation<policy['minimumAsymptoteSeparationCssPx']:unsupported.append('EXPONENTIAL_REFERENCE_ASYMPTOTE_BELOW_PROFILE_FLOOR')
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':expected_features,'monotonicity':expected_features['monotonicity'],'curvePoints':len(points),'referenceMarker':marker,'referenceAsymptoteSeparationCssPx':separation,'mathMethod':'EXACT_RATIONAL_COEFFICIENTS_AND_INDEPENDENT_EXPONENTIAL_EVALUATION'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'EXPONENTIAL_SOURCE_SCHEMA_INVALID']}

def logarithmic_affine_overview_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        a,k,b,c=(_piecewise_rational(value,'INVALID_LOGARITHMIC_COEFFICIENT') for value in plan.get('coefficients'))
        if plan.get('sourceDomain')!={'kind':'NATURAL_LOG_AFFINE'}:raise ValueError('LOGARITHMIC_SOURCE_DOMAIN_REQUIRES_NATURAL_AFFINE')
        if a==0 or k==0:raise ValueError('LOGARITHMIC_NONZERO_SCALE_AND_RATE_REQUIRED')
        root=-b/k;reference=(1-b)/k;lo,hi=plan['domain'];xmin,xmax,ymin,ymax=plan['viewport'];features=plan.get('logarithmicFeatures');policy=plan.get('logarithmicFeaturePolicy')
        boundary_side='RIGHT' if k>0 else 'LEFT';limit_direction='DOWN' if a>0 else 'UP';monotonicity='INCREASING' if a*k>0 else 'DECREASING'
        expected_features={'schemaVersion':'LOGARITHMIC_AFFINE_FEATURES_v1','naturalDomainBoundaryX':str(root),'boundarySide':boundary_side,'boundaryLimitDirection':limit_direction,'referencePoint':{'x':str(reference),'y':str(c),'argument':'1'},'monotonicity':monotonicity,'sampleBoundaryArgument':'1/8','sampleDomain':plan['domain']}
        expected_policy={'schemaVersion':'LOGARITHMIC_AFFINE_FEATURE_POLICY_v1','sourceDomain':'kx+b>0','domainBoundaryPolicy':'NATURAL_OPEN_BOUNDARY','referenceArgument':'1','sampleBoundaryArgument':'1/8','boundaryCue':'DASHED_VERTICAL_LINE','referenceMarkerRadiusIntrinsicPx':4,'minimumReferenceMarkerDiameterCssPx':3,'minimumBoundaryApproachGapCssPx':2,'minimumBranchSpanCssPx':32}
        if features!=expected_features:errors.append('LOGARITHMIC_FEATURE_INVENTORY_MISMATCH')
        if policy!=expected_policy:errors.append('LOGARITHMIC_FEATURE_POLICY_MISMATCH')
        if plan.get('overviewPolicy')!='LOGARITHMIC_AFFINE_OVERVIEW_v1':errors.append('LOGARITHMIC_OVERVIEW_POLICY_REQUIRED')
        if not (lo<hi and (float(root)<lo if k>0 else hi<float(root))):errors.append('LOGARITHMIC_DRAW_DOMAIN_WRONG_SIDE_OF_BOUNDARY')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root_svg=ET.fromstring(svg);points,point_errors=_observed_svg_points(root_svg,transform);errors.extend(point_errors)
        if points:
            points=sorted(points,key=lambda point:point[0]);xscale=transform['sx']*transform['displayScale'];yscale=transform['sy']*transform['displayScale'];x_tol=.35/max(1e-12,xscale)
            if abs(points[0][0]-lo)>x_tol or abs(points[-1][0]-hi)>x_tol:errors.append('LOGARITHMIC_DRAW_DOMAIN_COVERAGE_FAIL')
            sign=1 if a*k>0 else -1
            if any((right[1]-left[1])*sign< -1e-8 for left,right in zip(points,points[1:])):errors.append('LOGARITHMIC_MONOTONICITY_FAIL')
            for px,py in points:
                argument=float(k)*px+float(b)
                if argument<=0:errors.append('LOGARITHMIC_CURVE_OUTSIDE_NATURAL_DOMAIN');break
                expected=float(a)*math.log(argument)+float(c)
                if not math.isfinite(expected) or abs(py-expected)*yscale>.35:errors.append('LOGARITHMIC_WRONG_CURVE');break
            near_boundary=points[0][0] if k>0 else points[-1][0];gap=abs(near_boundary-float(root))*xscale
            if gap<policy['minimumBoundaryApproachGapCssPx']:unsupported.append('LOGARITHMIC_BOUNDARY_GAP_BELOW_PROFILE_FLOOR')
            if (hi-lo)*xscale<policy['minimumBranchSpanCssPx']:unsupported.append('LOGARITHMIC_BRANCH_BELOW_PROFILE_FLOOR')
        else:gap=0.0
        errors.extend(_audit_feature_line(root_svg,'logarithmic-domain-boundary','vertical',float(root),transform))
        reference_point=(float(reference),float(c));marker_errors,marker=_audit_reference_marker(root_svg,'logarithmic-reference',reference_point,policy,transform);errors.extend(marker_errors)
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':expected_features,'monotonicity':monotonicity,'curvePoints':len(points),'boundaryApproachGapCssPx':gap,'referenceMarker':marker,'mathMethod':'EXACT_AFFINE_LOG_DOMAIN_AND_INDEPENDENT_NATURAL_LOG_EVALUATION'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'LOGARITHMIC_SOURCE_SCHEMA_INVALID']}

def _exp_log_observer_base(value,code):
    """Independent exact base parser (never imports the producer). None/'e' is the natural base e."""
    if value in (None,'e'):return {'text':'e','kind':'NATURAL','exact':S.E,'greaterThanOne':True,'float':math.e}
    if not isinstance(value,str) or len(value)>32:raise ValueError(code+'_BASE_GRAMMAR_REQUIRED')
    text=value.strip()
    if re.fullmatch(r'-?\d+',text):
        parsed=Fraction(int(text));kind='INTEGER'
    elif re.fullmatch(r'-?\d+/[1-9]\d*',text):
        parsed=Fraction(text);kind='RATIONAL'
    elif re.fullmatch(r'sqrt\([1-9]\d*\)',text):
        n=int(text[5:-1]);root=math.isqrt(n)
        if root*root==n or any(n%(prime*prime)==0 for prime in range(2,root+1)):raise ValueError(code+'_BASE_RADICAL_NOT_SQUARE_FREE')
        parsed=None;kind='RADICAL'
    else:raise ValueError(code+'_BASE_GRAMMAR_REQUIRED')
    if kind=='RATIONAL' and parsed.denominator==1:kind='INTEGER'
    if kind!='RADICAL' and (parsed<=0 or parsed==1):raise ValueError(code+'_BASE_OUT_OF_RANGE')
    exact=S.Integer(int(text)) if kind=='INTEGER' else S.Rational(parsed.numerator,parsed.denominator) if kind=='RATIONAL' else S.sqrt(int(text[5:-1]))
    greater=kind=='RADICAL' or parsed>1
    return {'text':str(int(parsed)) if kind=='INTEGER' else str(parsed) if kind=='RATIONAL' else 'sqrt('+text[5:-1]+')','kind':kind,'exact':exact,'greaterThanOne':greater,'float':float(exact.evalf(30))}

def _exp_log_base_fields(base):
    return {'base':base['text'],'baseKind':base['kind'],'baseGreaterThanOne':base['greaterThanOne']}

def _exp_log_exact_value(row,x_value):
    """Recompute one exp/log curve at an x coordinate from its exact coefficients/base (floats only for the final comparison)."""
    if row['family']=='exponential-affine':
        a,k,c=row['_coefficients']
        return float(a)*(row['_base']['float']**(float(k)*(float(x_value)-float(row['_shift']))))+float(c)
    a,k,b,c=row['_coefficients']
    argument=float(k)*float(x_value)+float(b)
    if argument<=0:raise ValueError('LOGARITHMIC_CURVE_OUTSIDE_NATURAL_DOMAIN')
    return float(a)*math.log(argument)/math.log(row['_base']['float'])+float(c)

def _observed_curve_branches(root,transform):
    rows={}
    for node in root.iter():
        if node.tag.split('}')[-1]!='polyline' or node.get('data-role')!='curve':continue
        branch=node.get('data-branch')
        if not branch:return {},['GRAPH_CURVE_BRANCH_TAG_MISSING']
        values=[float(value) for value in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
        if len(values)<4 or len(values)%2 or not all(math.isfinite(value) for value in values):return {},['GRAPH_CURVE_POINTS_INVALID']
        rows.setdefault(branch,[]).append([((values[i]-transform['originX'])/transform['sx'],(transform['originY']-values[i+1])/transform['sy']) for i in range(0,len(values),2)])
    return rows,[]

def _audit_id_line(root,element_id,axis,coordinate,transform,dashed=True):
    nodes=[node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('id')==element_id]
    if len(nodes)!=1:return ['GRAPH_ID_LINE_MISSING_OR_DUPLICATED:'+element_id]
    node=nodes[0]
    try:
        a=((float(node.get('x1'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y1')))/transform['sy'])
        b=((float(node.get('x2'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y2')))/transform['sy'])
    except (TypeError,ValueError):return ['GRAPH_ID_LINE_INVALID:'+element_id]
    tol=.35/(transform['sx']*transform['displayScale'] if axis=='vertical' else transform['sy']*transform['displayScale'])
    if dashed and node.get('stroke-dasharray') not in {'5 4','5,4','4 3','4,3'}:return ['GRAPH_ID_LINE_MUST_BE_DASHED:'+element_id]
    if axis=='horizontal' and (abs(a[1]-coordinate)>tol or abs(b[1]-coordinate)>tol or a[0]>=b[0]):return ['GRAPH_HORIZONTAL_ASYMPTOTE_POSITION_MISMATCH:'+element_id]
    if axis=='vertical' and (abs(a[0]-coordinate)>tol or abs(b[0]-coordinate)>tol or a[1]>=b[1]):return ['GRAPH_VERTICAL_DOMAIN_CUE_POSITION_MISMATCH:'+element_id]
    return []

def _audit_id_marker(root,element_id,point,policy,transform):
    nodes=[node for node in root.iter() if node.tag.split('}')[-1]=='circle' and node.get('id')==element_id]
    if len(nodes)!=1:return ['GRAPH_REFERENCE_MARKER_MISSING_OR_DUPLICATED:'+element_id],None
    node=nodes[0]
    try:
        observed=((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy'])
        radius=float(node.get('r'));stroke_width=float(node.get('stroke-width'))
    except (TypeError,ValueError):return ['GRAPH_REFERENCE_MARKER_INVALID:'+element_id],None
    errors=[]
    if node.get('fill') not in {'black','#111','#000'} or node.get('stroke') in (None,'none','') or stroke_width<=0 or radius<policy['referenceMarkerRadiusIntrinsicPx']-.01:errors.append('GRAPH_REFERENCE_MARKER_STYLE_MISMATCH:'+element_id)
    if abs(observed[0]-point[0])*transform['sx']*transform['displayScale']>.35 or abs(observed[1]-point[1])*transform['sy']*transform['displayScale']>.35:errors.append('GRAPH_REFERENCE_MARKER_POSITION_MISMATCH:'+element_id)
    if 2*radius*transform['displayScale']<policy['minimumReferenceMarkerDiameterCssPx']:errors.append('GRAPH_REFERENCE_MARKER_BELOW_PROFILE_FLOOR:'+element_id)
    return errors,observed

def _glyph_digits(value):
    return [format(ord(ch), 'X') for ch in str(abs(int(value)))]

def _glyph_fraction(value):
    """The glyphs of a non-negative exact number: its digits, or the numerator then the denominator of a stacked fraction."""
    value = Fraction(abs(value))
    return _glyph_digits(value.numerator) + (_glyph_digits(value.denominator) if value.denominator != 1 else [])

def _exp_formula_glyphs(a, k, c, base, shift):
    """(Worked out from the exact numbers, not from the engine's label text.) The glyph codes, in reading order, that the printed formula y=a*b^(k*(x-p))+c must show.
    A factor and an integer base never touch (their digits would read as one number), so a multiplication dot stands between them; a bracketed fraction or root base,
    or e, follows its factor directly; the exponent is a superscript without brackets (x+1, 2x, 2(x+1), x/2, -x)."""
    X, PLUS, MINUS, DOT, OPEN, CLOSE = '1D465', '2B', '2212', '22C5', '28', '29'
    out = ['1D466', '3D']
    if a == -1:
        out.append(MINUS)
    elif a != 1:
        out += ([MINUS] if a < 0 else []) + _glyph_fraction(a)
    kind = base['kind']
    if a not in (1, -1) and kind == 'INTEGER':
        out.append(DOT)
    if kind == 'NATURAL':
        out.append('1D452')
    elif kind == 'INTEGER':
        out += _glyph_digits(base['exact'])
    elif kind == 'RATIONAL':
        ratio = Fraction(base['text'])
        out += [OPEN] + _glyph_digits(ratio.numerator) + _glyph_digits(ratio.denominator) + [CLOSE]
    else:
        out += [OPEN] + _glyph_digits(int(base['text'][5:-1])) + ['221A', CLOSE]
    inner = [X] if shift == 0 else [X, (PLUS if shift < 0 else MINUS)] + _glyph_fraction(shift)
    bracketed = [OPEN] + inner + [CLOSE] if shift != 0 else inner
    if k == 1:
        exponent = inner
    elif k == -1:
        exponent = [MINUS] + bracketed
    else:
        magnitude = abs(k)
        sign = [MINUS] if k < 0 else []
        if magnitude.denominator == 1:
            exponent = sign + _glyph_digits(magnitude.numerator) + bracketed
        elif magnitude.numerator == 1 and k > 0:
            exponent = inner + _glyph_digits(magnitude.denominator)
        else:
            exponent = sign + ([] if magnitude.numerator == 1 else _glyph_digits(magnitude.numerator)) + bracketed + _glyph_digits(magnitude.denominator)
    out += exponent
    if c != 0:
        out += [PLUS if c > 0 else MINUS] + _glyph_fraction(c)
    return out

def _exp_formula_label_errors(root, label_id, a, k, c, base, shift):
    """The drawn formula label of an exponential curve against the glyphs worked out from its exact numbers (EXPONENTIAL_FORMULA_LABEL_MISMATCH).
    A label that is not drawn (hidden, or a name only) is not an error here."""
    nodes = [node for node in root.iter() if node.get('id') == label_id and node.tag.split('}')[-1] == 'g']
    if len(nodes) != 1:
        return []
    want = _exp_formula_glyphs(Fraction(a), Fraction(k), Fraction(c), base, Fraction(shift))
    return [] if _ov_glyph_codes(nodes[0]) == want else ['EXPONENTIAL_FORMULA_LABEL_MISMATCH:' + label_id]

def exponential_base_overview_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        a,k,c=(_piecewise_rational(value,'INVALID_EXPONENTIAL_COEFFICIENT') for value in plan.get('coefficients'))
        base=_exp_log_observer_base(plan.get('base'),'EXPONENTIAL')
        shift=_piecewise_rational(plan.get('shiftX','0'),'INVALID_EXPONENTIAL_SHIFT')
        if plan.get('sourceDomain')!={'kind':'ALL_REALS'}:raise ValueError('EXPONENTIAL_SOURCE_DOMAIN_REQUIRES_ALL_REALS')
        if a==0 or k==0:raise ValueError('EXPONENTIAL_NONZERO_SCALE_AND_RATE_REQUIRED')
        growth=(k>0)==base['greaterThanOne'];lo,hi=plan['domain'];xmin,xmax,ymin,ymax=plan['viewport'];features=plan.get('exponentialFeatures');policy=plan.get('exponentialFeaturePolicy')
        expected_features={'schemaVersion':'EXPONENTIAL_BASE_FEATURES_v1',**_exp_log_base_fields(base),'shiftX':str(shift),'referencePoint':{'x':str(shift),'y':str(a+c)},'horizontalAsymptote':{'y':str(c),'side':'LEFT' if growth else 'RIGHT','approachedFrom':'ABOVE' if a>0 else 'BELOW'},'monotonicity':'INCREASING' if (a>0)==growth else 'DECREASING','growthSide':'RIGHT' if growth else 'LEFT','growthDirection':'UP' if a>0 else 'DOWN'}
        expected_policy={'schemaVersion':'EXPONENTIAL_BASE_FEATURE_POLICY_v1','sourceDomain':'ALL_REALS','referenceArgument':'EXPONENT_ZERO','asymptotePolicy':'EXACT_VERTICAL_SHIFT','basePolicy':'POSITIVE_BASE_NOT_ONE','referenceMarkerRadiusIntrinsicPx':4,'minimumReferenceMarkerDiameterCssPx':3,'minimumAsymptoteSeparationCssPx':2,'minimumBranchSpanCssPx':32}
        if features!=expected_features:errors.append('EXPONENTIAL_FEATURE_INVENTORY_MISMATCH')
        if policy!=expected_policy:errors.append('EXPONENTIAL_FEATURE_POLICY_MISMATCH')
        if plan.get('overviewPolicy')!='EXPONENTIAL_BASE_OVERVIEW_v1':errors.append('EXPONENTIAL_OVERVIEW_POLICY_REQUIRED')
        if not xmin<float(shift)<xmax:errors.append('EXPONENTIAL_REFERENCE_OUTSIDE_VIEWPORT')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root=ET.fromstring(svg);points,point_errors=_observed_svg_points(root,transform);errors.extend(point_errors);errors.extend(_exp_formula_label_errors(root,'formula',a,k,c,base,shift))
        if points:
            points=sorted(points,key=lambda point:point[0]);scale=transform['sy']*transform['displayScale'];xscale=transform['sx']*transform['displayScale'];x_tol=.35/max(1e-12,xscale)
            if abs(points[0][0]-lo)>x_tol or abs(points[-1][0]-hi)>x_tol:errors.append('EXPONENTIAL_DRAW_DOMAIN_COVERAGE_FAIL')
            direction=1 if (a>0)==growth else -1
            if any((right[1]-left[1])*direction< -1e-8 for left,right in zip(points,points[1:])):errors.append('EXPONENTIAL_MONOTONICITY_FAIL')
            for px,py in points:
                try:expected=float(a)*(base['float']**(float(k)*(px-float(shift))))+float(c)
                except OverflowError:errors.append('EXPONENTIAL_WRONG_CURVE');break
                if not math.isfinite(expected) or abs(py-expected)*scale>.35:errors.append('EXPONENTIAL_WRONG_CURVE');break
            if (hi-lo)*xscale<policy['minimumBranchSpanCssPx']:unsupported.append('EXPONENTIAL_BRANCH_BELOW_PROFILE_FLOOR')
        asym=float(c);errors.extend(_audit_feature_line(root,'exponential-asymptote','horizontal',asym,transform))
        ref=(float(shift),float(a+c));marker_errors,marker=_audit_reference_marker(root,'exponential-reference',ref,policy,transform);errors.extend(marker_errors)
        separation=abs(float(a))*transform['sy']*transform['displayScale']
        if separation<policy['minimumAsymptoteSeparationCssPx']:unsupported.append('EXPONENTIAL_REFERENCE_ASYMPTOTE_BELOW_PROFILE_FLOOR')
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':expected_features,'monotonicity':expected_features['monotonicity'],'curvePoints':len(points),'referenceMarker':marker,'referenceAsymptoteSeparationCssPx':separation,'mathMethod':'EXACT_POSITIVE_BASE_AND_INDEPENDENT_BASE_EXPONENTIAL_EVALUATION'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'EXPONENTIAL_SOURCE_SCHEMA_INVALID']}

def logarithmic_base_overview_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        a,k,b,c=(_piecewise_rational(value,'INVALID_LOGARITHMIC_COEFFICIENT') for value in plan.get('coefficients'))
        base=_exp_log_observer_base(plan.get('base'),'LOGARITHMIC')
        if plan.get('sourceDomain')!={'kind':'NATURAL_LOG_AFFINE'}:raise ValueError('LOGARITHMIC_SOURCE_DOMAIN_REQUIRES_NATURAL_AFFINE')
        if a==0 or k==0:raise ValueError('LOGARITHMIC_NONZERO_SCALE_AND_RATE_REQUIRED')
        root_x=-b/k;reference=(1-b)/k;lo,hi=plan['domain'];xmin,xmax,ymin,ymax=plan['viewport'];features=plan.get('logarithmicFeatures');policy=plan.get('logarithmicFeaturePolicy')
        increasing=(a*k>0)==base['greaterThanOne']
        expected_features={'schemaVersion':'LOGARITHMIC_BASE_FEATURES_v1',**_exp_log_base_fields(base),'naturalDomainBoundaryX':str(root_x),'boundarySide':'RIGHT' if k>0 else 'LEFT','boundaryLimitDirection':'DOWN' if a>0 else 'UP','referencePoint':{'x':str(reference),'y':str(c),'argument':'1'},'monotonicity':'INCREASING' if increasing else 'DECREASING','sampleBoundaryArgument':'1/8','sampleDomain':plan['domain']}
        expected_policy={'schemaVersion':'LOGARITHMIC_BASE_FEATURE_POLICY_v1','sourceDomain':'kx+b>0','domainBoundaryPolicy':'NATURAL_OPEN_BOUNDARY','referenceArgument':'1','sampleBoundaryArgument':'1/8','boundaryCue':'DASHED_VERTICAL_LINE','basePolicy':'POSITIVE_BASE_NOT_ONE','referenceMarkerRadiusIntrinsicPx':4,'minimumReferenceMarkerDiameterCssPx':3,'minimumBoundaryApproachGapCssPx':2,'minimumBranchSpanCssPx':32}
        if features!=expected_features:errors.append('LOGARITHMIC_FEATURE_INVENTORY_MISMATCH')
        if policy!=expected_policy:errors.append('LOGARITHMIC_FEATURE_POLICY_MISMATCH')
        if plan.get('overviewPolicy')!='LOGARITHMIC_BASE_OVERVIEW_v1':errors.append('LOGARITHMIC_OVERVIEW_POLICY_REQUIRED')
        if not (lo<hi and (float(root_x)<lo if k>0 else hi<float(root_x))):errors.append('LOGARITHMIC_DRAW_DOMAIN_WRONG_SIDE_OF_BOUNDARY')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root_svg=ET.fromstring(svg);points,point_errors=_observed_svg_points(root_svg,transform);errors.extend(point_errors)
        if points:
            points=sorted(points,key=lambda point:point[0]);xscale=transform['sx']*transform['displayScale'];yscale=transform['sy']*transform['displayScale'];x_tol=.35/max(1e-12,xscale)
            if abs(points[0][0]-lo)>x_tol or abs(points[-1][0]-hi)>x_tol:errors.append('LOGARITHMIC_DRAW_DOMAIN_COVERAGE_FAIL')
            direction=1 if increasing else -1
            if any((right[1]-left[1])*direction< -1e-8 for left,right in zip(points,points[1:])):errors.append('LOGARITHMIC_MONOTONICITY_FAIL')
            for px,py in points:
                argument=float(k)*px+float(b)
                if argument<=0:errors.append('LOGARITHMIC_CURVE_OUTSIDE_NATURAL_DOMAIN');break
                expected=float(a)*math.log(argument)/math.log(base['float'])+float(c)
                if not math.isfinite(expected) or abs(py-expected)*yscale>.35:errors.append('LOGARITHMIC_WRONG_CURVE');break
            near_boundary=points[0][0] if k>0 else points[-1][0];gap=abs(near_boundary-float(root_x))*xscale
            if gap<policy['minimumBoundaryApproachGapCssPx']:unsupported.append('LOGARITHMIC_BOUNDARY_GAP_BELOW_PROFILE_FLOOR')
            if (hi-lo)*xscale<policy['minimumBranchSpanCssPx']:unsupported.append('LOGARITHMIC_BRANCH_BELOW_PROFILE_FLOOR')
        else:gap=0.0
        errors.extend(_audit_feature_line(root_svg,'logarithmic-domain-boundary','vertical',float(root_x),transform))
        reference_point=(float(reference),float(c));marker_errors,marker=_audit_reference_marker(root_svg,'logarithmic-reference',reference_point,policy,transform);errors.extend(marker_errors)
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':expected_features,'monotonicity':expected_features['monotonicity'],'curvePoints':len(points),'boundaryApproachGapCssPx':gap,'referenceMarker':marker,'mathMethod':'EXACT_POSITIVE_BASE_AND_INDEPENDENT_BASE_LOGARITHM_EVALUATION'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'LOGARITHMIC_SOURCE_SCHEMA_INVALID']}

def _exp_log_pair_name_errors(plan,root,model):
    errors=[]
    for curve in plan.get('curves',[]):
        if 'formulaLabel' not in curve:continue
        ident=curve.get('id','')
        if curve['formulaLabel']!='NAME' or not re.fullmatch('[A-Za-z]',ident):
            errors.append('EXP_LOG_PAIR_FORMULA_LABEL_INVALID:'+ident)
            continue
        labels=[node for node in root.iter() if node.get('id')=='formula-'+ident]
        if model:
            if labels:errors.append('EXP_LOG_PAIR_NAME_LABEL_IN_MODEL:'+ident)
            continue
        expected=_ov_label_codes(ident+'(x)')
        glyphs=_ov_glyph_codes(labels[0]) if len(labels)==1 else []
        if len(glyphs)!=len(expected) or any(code not in allowed for code,allowed in zip(glyphs,expected)):
            errors.append('EXP_LOG_PAIR_NAME_LABEL_MISMATCH:'+ident)
    return errors

def _exp_log_pair_reference_name_errors(root,owner):
    nodes=list(root.iter())
    names=[node for node in nodes if node.get('id')==owner+'-name'
           or node.get('data-owner')==owner and node.get('data-label-kind')=='POINT_NAME']
    if len(names)!=1 or names[0].get('id')!=owner+'-name' or names[0].get('data-owner')!=owner or names[0].get('data-label-kind')!='POINT_NAME':
        return ['EXP_LOG_PAIR_REFERENCE_NAME_OWNER_MISMATCH:'+owner]
    glyphs=_ov_glyph_codes(names[0])
    if len(glyphs)!=1 or glyphs[0] not in _ov_label_codes(owner)[0]:
        return ['EXP_LOG_PAIR_REFERENCE_NAME_TEXT_MISMATCH:'+owner]
    dots={node.get('id'):node for node in nodes if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='point'}
    box=_region_label_box({owner+'-name':names[0]},owner+'-name')
    dot=dots.get(owner)
    position_error='EXP_LOG_PAIR_REFERENCE_NAME_POSITION_MISMATCH:'+owner
    if dot is None or box is None or not all(math.isfinite(value) for value in box) or min(box[2:])<=0:
        return [position_error]
    centre=lambda node:(float(node.get('cx')),float(node.get('cy')))
    own=centre(dot)
    if not all(math.isfinite(value) for value in own):return [position_error]
    leader=next((node for node in nodes if node.get('data-role')=='leader' and node.get('data-owner-label')==owner+'-name'),None)
    if leader is None:
        distance=_ov_point_box_distance(own,box)
        if distance>OV_COORDINATE_LABEL_OWN_MAX_PX or any(_ov_point_box_distance(centre(node),box)+.5<distance for ident,node in dots.items() if ident!=owner):
            return [position_error]
    else:
        start=(float(leader.get('x1')),float(leader.get('y1')))
        end=(float(leader.get('x2')),float(leader.get('y2')))
        x,y,w,h=box
        corners=[(x,y),(x+w,y),(x+w,y+h),(x,y+h)]
        edge_distance=min(_ov_point_segment_distance(end,a,b) for a,b in zip(corners,corners[1:]+corners[:1]))
        if (leader.get('data-owner')!=owner or not all(math.isfinite(value) for value in (*start,*end))
            or math.dist(start,own)>float(dot.get('r') or 0)+OV_LEADER_TOLERANCE_PX or edge_distance>OV_LEADER_TOLERANCE_PX):
            return [position_error]
    return []

def _exp_log_pair_reference_label_errors(plan,root,model,expected_rows):
    errors=[]
    for curve in plan.get('curves',[]):
        ident=curve.get('id','')
        name_only=curve.get('referenceLabelMode')=='NAME'
        if 'referenceLabelMode' in curve and (not name_only or curve.get('formulaLabel')!='NAME' or 'referenceLabelPoint' not in curve):
            errors.append('EXP_LOG_PAIR_REFERENCE_LABEL_MODE_INVALID:'+ident)
            continue
        if 'referenceLabelPoint' not in curve:continue
        owner=curve['referenceLabelPoint']
        code='EXP_LOG_PAIR_REFERENCE_LABEL_POINT_MISMATCH:'+ident
        if not isinstance(owner,str) or not re.fullmatch('[A-Z]',owner):
            errors.append('EXP_LOG_PAIR_REFERENCE_LABEL_POINT_INVALID:'+ident)
            continue
        points=(plan.get('overlays') or {}).get('points',[])
        owners=[point for point in points if point.get('id')==owner]
        show_coordinates=not name_only
        if (len(owners)!=1 or owners[0].get('coordinates') is not show_coordinates or owners[0].get('unnamed',False) is not False
            or owners[0].get('marker','FILLED')!='FILLED'):
            errors.append(code)
            continue
        k=_piecewise_rational(curve['coefficients'][1],code)
        if curve['family']=='exponential-affine':
            x=_piecewise_rational(curve.get('shiftX','0'),code)
            y=sum(_piecewise_rational(curve['coefficients'][index],code) for index in (0,2))
        else:
            x=(1-_piecewise_rational(curve['coefficients'][2],code))/k
            y=_piecewise_rational(curve['coefficients'][3],code)
        row=next((row for row in expected_rows if row['id']==ident),None)
        if (row is None or row['referencePoint']['x']!=str(x) or row['referencePoint']['y']!=str(y)
            or _piecewise_rational(owners[0].get('x'),code)!=x or _piecewise_rational(owners[0].get('y'),code)!=y):
            errors.append(code)
        if any(node.get('id')=='reference-'+ident+'-value' for node in root.iter()):
            errors.append('EXP_LOG_PAIR_REFERENCE_LABEL_NOT_SUPPRESSED:'+ident)
        if name_only:
            if any(node.get('id')==owner+'-coordinates' or (node.get('data-owner')==owner and node.get('data-label-kind') in ('COORDINATE_LABEL','EQUATION_LABEL')) for node in root.iter()):
                errors.append('EXP_LOG_PAIR_REFERENCE_COORDINATES_NOT_SUPPRESSED:'+owner)
            if not model:
                errors.extend(_exp_log_pair_reference_name_errors(root,owner))
        elif not model:
            labels=[node for node in root.iter() if node.get('id')==owner+'-coordinates']
            if len(labels)!=1 or labels[0].get('data-owner')!=owner or labels[0].get('data-label-kind') not in ('COORDINATE_LABEL','EQUATION_LABEL'):
                errors.append('EXP_LOG_PAIR_REFERENCE_OVERLAY_LABEL_MISSING:'+owner)
    return errors

def exp_log_pair_overview_audit(plan,svg,transform,model=False):
    errors=[];unsupported=[]
    try:
        features=plan.get('expLogPairFeatures');policy=plan.get('expLogPairPolicy')
        if not isinstance(features,dict) or features.get('schemaVersion')!='EXP_LOG_PAIR_FEATURES_v1' or not isinstance(policy,dict):raise ValueError('EXP_LOG_PAIR_FEATURE_INVENTORY_REQUIRED')
        if plan.get('overviewPolicy')!='EXP_LOG_PAIR_OVERVIEW_v1':raise ValueError('EXP_LOG_PAIR_OVERVIEW_POLICY_REQUIRED')
        rows=features.get('curves')
        if not isinstance(rows,list) or len(rows)!=2:raise ValueError('EXP_LOG_PAIR_FEATURE_INVENTORY_REQUIRED')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root=ET.fromstring(svg);expected_rows=[]
        for row in rows:
            if not isinstance(row,dict) or row.get('family') not in {'exponential-affine','logarithmic-affine'}:raise ValueError('EXP_LOG_PAIR_FEATURE_INVENTORY_REQUIRED')
            coefficients=tuple(_piecewise_rational(value,'INVALID_EXP_LOG_PAIR_COEFFICIENT') for value in row.get('coefficients',[]))
            if len(coefficients)!=(3 if row['family']=='exponential-affine' else 4):raise ValueError('INVALID_EXP_LOG_PAIR_COEFFICIENT')
            base=_exp_log_observer_base(row.get('base'),'EXP_LOG_PAIR')
            a,k=coefficients[0],coefficients[1]
            if a==0 or k==0:raise ValueError('EXP_LOG_PAIR_NONZERO_SCALE_AND_RATE_REQUIRED')
            if row['family']=='exponential-affine':
                shift=_piecewise_rational(row.get('shiftX','0'),'INVALID_EXP_LOG_PAIR_SHIFT')
                growth=(k>0)==base['greaterThanOne'];c=coefficients[2]
                expected={'id':row.get('id'),'family':row['family'],**_exp_log_base_fields(base),'coefficients':[str(value) for value in coefficients],'shiftX':str(shift),'domain':row.get('domain'),'referencePoint':{'x':str(shift),'y':str(a+c)},'horizontalAsymptote':{'y':str(c),'side':'LEFT' if growth else 'RIGHT','approachedFrom':'ABOVE' if a>0 else 'BELOW'},'monotonicity':'INCREASING' if (a>0)==growth else 'DECREASING','growthSide':'RIGHT' if growth else 'LEFT','growthDirection':'UP' if a>0 else 'DOWN'}
                reference=(float(shift),float(a+c));asymptote=float(c)
            else:
                b=coefficients[2];c=coefficients[3];root_x=-b/k;reference_x=(1-b)/k;increasing=(a*k>0)==base['greaterThanOne']
                expected={'id':row.get('id'),'family':row['family'],**_exp_log_base_fields(base),'coefficients':[str(value) for value in coefficients],'domain':row.get('domain'),'naturalDomainBoundaryX':str(root_x),'boundarySide':'RIGHT' if k>0 else 'LEFT','boundaryLimitDirection':'DOWN' if a>0 else 'UP','referencePoint':{'x':str(reference_x),'y':str(c),'argument':'1'},'monotonicity':'INCREASING' if increasing else 'DECREASING'}
                reference=(float(reference_x),float(c));asymptote=float(root_x)
            if expected!=row:errors.append('EXP_LOG_PAIR_FEATURE_INVENTORY_MISMATCH:'+str(row.get('id')))
            domain=row.get('domain')
            if not isinstance(domain,list) or len(domain)!=2 or any(isinstance(value,bool) or not isinstance(value,(int,float)) or not math.isfinite(value) for value in domain) or not domain[0]<domain[1]:raise ValueError('EXP_LOG_PAIR_DOMAIN_INVALID')
            if row['family']=='logarithmic-affine' and not (float(root_x)<domain[0] if k>0 else domain[1]<float(root_x)):errors.append('LOGARITHMIC_DRAW_DOMAIN_WRONG_SIDE_OF_BOUNDARY:'+str(row.get('id')))
            expected_rows.append({**expected,'_coefficients':coefficients,'_base':base,'_shift':shift if row['family']=='exponential-affine' else Fraction(0),'_reference':reference,'_asymptote':asymptote})
        branches,branch_errors=_observed_curve_branches(root,transform);errors.extend(branch_errors)
        if set(branches)!={'REF_'+row['id'] for row in expected_rows}:errors.append('EXP_LOG_PAIR_CURVE_BRANCH_INVENTORY_MISMATCH')
        xscale=transform['sx']*transform['displayScale'];yscale=transform['sy']*transform['displayScale']
        for row in expected_rows:
            if row['family']=='exponential-affine' and not any(isinstance(item,dict) and item.get('id')==row['id'] and item.get('formulaLabel')=='NAME' for item in plan.get('curves',[])):
                errors.extend(_exp_formula_label_errors(root,'formula-'+str(row['id']),row['_coefficients'][0],row['_coefficients'][1],row['_coefficients'][2],row['_base'],row['_shift']))
            curves=branches.get('REF_'+row['id'],[])
            if len(curves)!=1:errors.append('EXP_LOG_PAIR_CURVE_BRANCH_MISSING_OR_DUPLICATED:'+str(row['id']));continue
            points=sorted(curves[0],key=lambda point:point[0]);lo,hi=row['domain'];x_tol=.35/max(1e-12,xscale);y_tol=.35/max(1e-12,yscale)
            if points[0][0]<lo-x_tol or points[-1][0]>hi+x_tol:errors.append('EXP_LOG_PAIR_DRAW_DOMAIN_COVERAGE_FAIL:'+str(row['id']))
            # The display window clips tall/steep parts of a curve: an end that is not at the domain endpoint must sit on the top/bottom edge.
            ymin,ymax=plan['viewport'][2],plan['viewport'][3]
            for index,endpoint in ((0,lo),(-1,hi)):
                try:expected=_exp_log_exact_value(row,endpoint)
                except (ValueError,OverflowError):expected=None
                if expected is not None and ymin-1e-9<=expected<=ymax+1e-9:
                    if abs(points[index][0]-endpoint)>x_tol:errors.append('EXP_LOG_PAIR_DRAW_DOMAIN_COVERAGE_FAIL:'+str(row['id']))
                elif not (abs(points[index][1]-ymin)<=y_tol or abs(points[index][1]-ymax)<=y_tol):errors.append('EXP_LOG_PAIR_DRAW_DOMAIN_CLIP_FAIL:'+str(row['id']))
            direction=1 if row['monotonicity']=='INCREASING' else -1
            if any((right[1]-left[1])*direction< -1e-8 for left,right in zip(points,points[1:])):errors.append('EXP_LOG_PAIR_MONOTONICITY_FAIL:'+str(row['id']))
            for px,py in points:
                try:expected=_exp_log_exact_value(row,px)
                except (ValueError,OverflowError):errors.append('EXP_LOG_PAIR_WRONG_CURVE:'+str(row['id']));break
                if not math.isfinite(expected) or abs(py-expected)*yscale>.35:errors.append('EXP_LOG_PAIR_WRONG_CURVE:'+str(row['id']));break
            if (points[-1][0]-points[0][0])*xscale<policy['minimumBranchSpanCssPx']:unsupported.append('EXP_LOG_PAIR_BRANCH_BELOW_PROFILE_FLOOR:'+str(row['id']))
            marker_errors,marker=_audit_id_marker(root,'reference-'+str(row['id']),row['_reference'],policy,transform);errors.extend(marker_errors)
            if row['family']=='exponential-affine':
                errors.extend(_audit_id_line(root,'asymptote-'+str(row['id']),'horizontal',row['_asymptote'],transform))
                separation=abs(float(row['_coefficients'][0]))*yscale
                if separation<policy['minimumAsymptoteSeparationCssPx']:unsupported.append('EXP_LOG_PAIR_REFERENCE_ASYMPTOTE_BELOW_PROFILE_FLOOR:'+str(row['id']))
            else:
                errors.extend(_audit_id_line(root,'boundary-'+str(row['id']),'vertical',row['_asymptote'],transform))
                near=points[0][0] if row['_coefficients'][1]>0 else points[-1][0]
                if abs(near-row['_asymptote'])*xscale<policy['minimumBoundaryApproachGapCssPx']:unsupported.append('EXP_LOG_PAIR_BOUNDARY_GAP_BELOW_PROFILE_FLOOR:'+str(row['id']))
        identity_nodes=[node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('id')=='identity-line']
        if features.get('identityLine') is True:
            if len(identity_nodes)!=1:errors.append('EXP_LOG_PAIR_IDENTITY_LINE_MISSING_OR_DUPLICATED')
            else:
                node=identity_nodes[0]
                try:
                    a=((float(node.get('x1'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y1')))/transform['sy'])
                    b=((float(node.get('x2'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y2')))/transform['sy'])
                except (TypeError,ValueError):errors.append('EXP_LOG_PAIR_IDENTITY_LINE_INVALID')
                else:
                    if abs(a[1]-a[0])*yscale>.35 or abs(b[1]-b[0])*yscale>.35:errors.append('EXP_LOG_PAIR_IDENTITY_LINE_POSITION_MISMATCH')
                    if node.get('stroke-dasharray') not in {'4 3','4,3'}:errors.append('EXP_LOG_PAIR_IDENTITY_LINE_MUST_BE_DASHED')
        elif identity_nodes:errors.append('EXP_LOG_PAIR_UNEXPECTED_IDENTITY_LINE')
        errors.extend(_exp_log_pair_name_errors(plan,root,model))
        errors.extend(_exp_log_pair_reference_label_errors(plan,root,model,expected_rows))
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'curves':[{key:value for key,value in row.items() if not key.startswith('_')} for row in expected_rows],'curveBranches':{key:len(value) for key,value in branches.items()},'identityLine':features.get('identityLine') is True,'mathMethod':'EXACT_BASES_AND_INDEPENDENT_MODEL_RECOMPUTATION'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError,ET.ParseError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'EXP_LOG_PAIR_SOURCE_SCHEMA_INVALID']}

def trigonometric_overview_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        function=plan.get('function');a,k,c=(_piecewise_rational(value,'INVALID_TRIGONOMETRIC_COEFFICIENT') for value in plan.get('coefficients'));phase=_piecewise_rational(plan.get('phasePi'),'INVALID_TRIGONOMETRIC_PHASE')
        if function not in {'SIN','COS','TAN'}:raise ValueError('UNSUPPORTED_TRIGONOMETRIC_FUNCTION')
        expected_source={'kind':'ALL_REALS'} if function in {'SIN','COS'} else {'kind':'ALL_REALS_WITH_TAN_POLES'}
        if plan.get('sourceDomain')!=expected_source:raise ValueError('TRIGONOMETRIC_SOURCE_DOMAIN_UNSUPPORTED')
        if a==0 or k==0:raise ValueError('TRIGONOMETRIC_NONZERO_SCALE_AND_RATE_REQUIRED')
        center=-phase/k;rate=abs(k);features=plan.get('trigFeatures');policy=plan.get('trigFeaturePolicy');domain=plan.get('domain');viewport=plan.get('viewport')
        if function in {'SIN','COS'}:
            center_x=float(center)*math.pi;radius=math.pi/float(rate);expected_domain=[center_x-radius,center_x+radius];phase_points=[];sign_k=1 if k>0 else -1
            for index in range(-2,3):
                x_pi=center+Fraction(index,2)/rate
                factor=(0 if index in {-2,0,2} else sign_k if index>0 else -sign_k) if function=='SIN' else (1 if index==0 else 0 if abs(index)==1 else -1)
                y=a*factor+c;kind='X_INTERCEPT' if y==0 and factor==0 else 'MIDLINE_CROSSING' if factor==0 else 'EXTREMUM'
                row={'id':f'phase-{index+2}','kind':kind,'index':index,'xPiMultiple':str(x_pi),'y':str(y)}
                if kind=='EXTREMUM':row['extreme']='MAXIMUM' if y>c else 'MINIMUM'
                phase_points.append(row)
            center_behavior=('INCREASING' if a*k>0 else 'DECREASING') if function=='SIN' else ('MAXIMUM' if a>0 else 'MINIMUM')
            expected_features={'schemaVersion':'TRIGONOMETRIC_FEATURES_v1','function':function,'phasePi':str(phase),'cycleCenterPi':str(center),'periodPiMultiple':str(Fraction(2,1)/rate),'amplitude':str(a),'midline':str(c),'centerBehavior':center_behavior,'phasePoints':phase_points}
            expected_policy={'schemaVersion':'TRIGONOMETRIC_FEATURE_POLICY_v1','function':function,'sourceDomain':'ALL_REALS','displayWindow':'ONE_FULL_PERIOD','markerRadiusIntrinsicPx':3.5,'minimumMarkerDiameterCssPx':2.5,'minimumFeatureSeparationCssPx':2,'minimumPeriodSpanCssPx':80,'minimumAmplitudeCssPx':20}
        else:
            left_pole=center-Fraction(1,2)/rate;right_pole=center+Fraction(1,2)/rate;epsilon=Fraction(3,25)/rate
            expected_domain=[float(left_pole)*math.pi+float(epsilon),float(right_pole)*math.pi-float(epsilon)]
            expected_features={'schemaVersion':'TRIGONOMETRIC_FEATURES_v1','function':'TAN','phasePi':str(phase),'cycleCenterPi':str(center),'periodPiMultiple':str(Fraction(1,1)/rate),'amplitude':str(a),'midline':str(c),'centerBehavior':'INCREASING' if a*k>0 else 'DECREASING','referencePoint':{'xPiMultiple':str(center),'y':str(c)},'poles':[{'id':'pole-left','xPiMultiple':str(left_pole),'side':'LEFT'},{'id':'pole-right','xPiMultiple':str(right_pole),'side':'RIGHT'}],'sampleBoundaryDistance':'3/25'}
            expected_policy={'schemaVersion':'TRIGONOMETRIC_FEATURE_POLICY_v1','function':'TAN','sourceDomain':'ALL_REALS_WITH_TAN_POLES','displayWindow':'ONE_COMPLETE_POLE_TO_POLE_BRANCH','markerRadiusIntrinsicPx':3.5,'minimumMarkerDiameterCssPx':2.5,'minimumBoundaryApproachGapCssPx':2,'minimumBranchSpanCssPx':80}
        if features!=expected_features:errors.append('TRIG_FEATURE_INVENTORY_MISMATCH')
        if policy!=expected_policy:errors.append('TRIG_FEATURE_POLICY_MISMATCH')
        if plan.get('overviewPolicy')!='TRIGONOMETRIC_PERIODIC_OVERVIEW_v1':errors.append('TRIG_OVERVIEW_POLICY_REQUIRED')
        if not isinstance(domain,list) or len(domain)!=2 or any(not isinstance(value,(int,float)) or isinstance(value,bool) or not math.isfinite(value) for value in domain):raise ValueError('TRIG_DRAW_INTERVAL_INVALID')
        if any(abs(actual-expected)>1e-9*max(1.0,abs(expected)) for actual,expected in zip(domain,expected_domain)):errors.append('TRIG_DRAW_WINDOW_MISMATCH')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root=ET.fromstring(svg);points,point_errors=_observed_svg_points(root,transform);errors.extend(point_errors)
        if not points:return {'status':'FAIL','errors':sorted(set(errors+['TRIG_FINAL_CURVE_MISSING']))}
        points=[point for index,point in enumerate(points) if index==0 or abs(point[0]-points[index-1][0])>1e-12 or abs(point[1]-points[index-1][1])>1e-12]
        points=sorted(points,key=lambda point:point[0]);xscale=transform['sx']*transform['displayScale'];yscale=transform['sy']*transform['displayScale'];x_tol=.35/max(1e-12,xscale)
        if any(right[0]<=left[0] for left,right in zip(points,points[1:])):errors.append('TRIG_CURVE_NOT_MONOTONE_IN_X')
        if abs(points[0][0]-domain[0])>x_tol or abs(points[-1][0]-domain[1])>x_tol:errors.append('TRIG_DRAW_DOMAIN_COVERAGE_FAIL')
        evaluator={'SIN':math.sin,'COS':math.cos,'TAN':math.tan}[function]
        for px,py in points:
            angle=float(k)*px+float(phase)*math.pi
            try:expected=float(a)*evaluator(angle)+float(c)
            except (ValueError,OverflowError):errors.append('TRIG_NONREAL_OR_POLE_SAMPLE');break
            if not math.isfinite(expected) or abs(py-expected)*yscale>.35:errors.append('TRIG_WRONG_FUNCTION_CURVE');break
        span=(domain[1]-domain[0])*xscale
        if function in {'SIN','COS'}:
            amplitude=abs(float(a))*yscale
            if span<policy['minimumPeriodSpanCssPx']:unsupported.append('TRIG_PERIOD_BELOW_PROFILE_FLOOR')
            if amplitude<policy['minimumAmplitudeCssPx']:unsupported.append('TRIG_AMPLITUDE_BELOW_PROFILE_FLOOR')
            marker_nodes=[node for node in root.iter() if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='trig-feature']
            if len(marker_nodes)!=len(phase_points):errors.append('TRIG_FEATURE_MARKER_COUNT_MISMATCH')
            for feature in phase_points:
                wanted=(float(Fraction(feature['xPiMultiple']))*math.pi,float(Fraction(feature['y'])));node=next((item for item in marker_nodes if item.get('id')=='trig-'+feature['id']),None)
                if node is None:errors.append('TRIG_FEATURE_MARKER_MISSING:'+feature['id']);continue
                try:observed=((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy']);radius=float(node.get('r'));stroke=float(node.get('stroke-width'))
                except (TypeError,ValueError):errors.append('TRIG_FEATURE_MARKER_INVALID:'+feature['id']);continue
                if node.get('data-feature-kind')!=feature['kind'] or abs(observed[0]-wanted[0])*xscale>.35 or abs(observed[1]-wanted[1])*yscale>.35:errors.append('TRIG_FEATURE_MARKER_POSITION_OR_KIND_MISMATCH:'+feature['id'])
                if node.get('fill') not in {'black','#111','#000'} or node.get('stroke') in (None,'none','') or stroke<=0 or radius<policy['markerRadiusIntrinsicPx']-.01:errors.append('TRIG_FEATURE_MARKER_STYLE_MISMATCH:'+feature['id'])
                if 2*radius*transform['displayScale']<policy['minimumMarkerDiameterCssPx']:unsupported.append('TRIG_FEATURE_MARKER_BELOW_PROFILE_FLOOR:'+feature['id'])
            feature_points=[(float(Fraction(row['xPiMultiple']))*math.pi,float(Fraction(row['y']))) for row in phase_points]
            for left,right in zip(feature_points,feature_points[1:]):
                if math.hypot((right[0]-left[0])*xscale,(right[1]-left[1])*yscale)<policy['minimumFeatureSeparationCssPx']:unsupported.append('TRIG_PHASE_FEATURES_BELOW_PROFILE_FLOOR')
            feature_detail={'amplitudeCssPx':amplitude,'periodSpanCssPx':span,'phasePointCount':len(phase_points)}
        else:
            poles=[]
            for pole in expected_features['poles']:
                expected_x=float(Fraction(pole['xPiMultiple']))*math.pi
                nodes=[node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('data-role')=='trig-pole' and node.get('data-pole-side')==pole['side']]
                if len(nodes)!=1:errors.append('TRIG_POLE_CUE_MISSING_OR_DUPLICATED:'+pole['side']);continue
                node=nodes[0]
                try:x1=(float(node.get('x1'))-transform['originX'])/transform['sx'];x2=(float(node.get('x2'))-transform['originX'])/transform['sx'];y1=(transform['originY']-float(node.get('y1')))/transform['sy'];y2=(transform['originY']-float(node.get('y2')))/transform['sy']
                except (TypeError,ValueError):errors.append('TRIG_POLE_CUE_INVALID:'+pole['side']);continue
                if abs(x1-expected_x)*xscale>.35 or abs(x2-expected_x)*xscale>.35 or y1>=y2 or node.get('stroke-dasharray') not in {'5 4','5,4'}:errors.append('TRIG_POLE_CUE_POSITION_OR_STYLE_FAIL:'+pole['side'])
                poles.append(expected_x)
            reference=expected_features['referencePoint'];ref_point=(float(Fraction(reference['xPiMultiple']))*math.pi,float(Fraction(reference['y'])));ref_nodes=[node for node in root.iter() if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='trig-reference']
            if len(ref_nodes)!=1:errors.append('TRIG_REFERENCE_MARKER_MISSING')
            else:
                node=ref_nodes[0]
                try:rx=(float(node.get('cx'))-transform['originX'])/transform['sx'];ry=(transform['originY']-float(node.get('cy')))/transform['sy'];radius=float(node.get('r'))
                except (TypeError,ValueError):errors.append('TRIG_REFERENCE_MARKER_INVALID');rx=ry=0;radius=0
                if abs(rx-ref_point[0])*xscale>.35 or abs(ry-ref_point[1])*yscale>.35:errors.append('TRIG_REFERENCE_MARKER_POSITION_MISMATCH')
                if 2*radius*transform['displayScale']<policy['minimumMarkerDiameterCssPx']:unsupported.append('TRIG_REFERENCE_MARKER_BELOW_PROFILE_FLOOR')
            near_gap=min(abs(domain[0]-poles[0]),abs(domain[1]-poles[-1]))*xscale if len(poles)==2 else 0
            if near_gap<policy['minimumBoundaryApproachGapCssPx']:unsupported.append('TRIG_TAN_POLE_APPROACH_BELOW_PROFILE_FLOOR')
            if span<policy['minimumBranchSpanCssPx']:unsupported.append('TRIG_TAN_BRANCH_BELOW_PROFILE_FLOOR')
            if len(poles)==2 and not (poles[0]<domain[0]<domain[1]<poles[1]):errors.append('TRIG_TAN_BRANCH_OUTSIDE_ADJACENT_POLES')
            if len(poles)==2 and any(px<=poles[0] or px>=poles[1] for px,_ in points):errors.append('TRIG_TAN_BRANCH_OUTSIDE_ADJACENT_POLES')
            monotone_sign=1 if a*k>0 else -1
            if any((right[1]-left[1])*monotone_sign< -1e-8 for left,right in zip(points,points[1:])):errors.append('TRIG_TAN_MONOTONICITY_FAIL')
            feature_detail={'poleXs':poles,'boundaryApproachGapCssPx':near_gap,'branchSpanCssPx':span}
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':expected_features,'featureDetail':feature_detail,'curvePoints':len(points),'mathMethod':'EXACT_RATIONAL_PI_MULTIPLE_PHASE_PERIOD_POLES_AND_INDEPENDENT_TRIGONOMETRIC_EVALUATION'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'TRIGONOMETRIC_SOURCE_SCHEMA_INVALID']}

def _pp_rational(value):
    if isinstance(value,bool) or not (isinstance(value,int) or isinstance(value,str) and len(value)<=64 and re.fullmatch(r'-?\d+(?:/\d+)?',value)):raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
    return Fraction(value)

def _pp_exact(text):
    """Own parser for an exact value string (integers, a/b, sqrt, + - * /, parentheses): a SymPy number."""
    if not isinstance(text,str) or not re.fullmatch(r'[0-9+\-*/()sqrt]{1,64}',text):raise ValueError('PIECEWISE_POLY_EXACT_VALUE_INVALID')
    tokens=re.findall(r'sqrt|\d+|[+\-*/()]',text);position=[0]
    if ''.join(tokens)!=text:raise ValueError('PIECEWISE_POLY_EXACT_VALUE_INVALID')
    def take():
        token=tokens[position[0]] if position[0]<len(tokens) else None;position[0]+=1;return token
    def peek():return tokens[position[0]] if position[0]<len(tokens) else None
    def unit():
        token=take()
        if token in ('-','+'):value=unit();return -value if token=='-' else value
        if token=='sqrt' and take()=='(':
            value=sum_();
            if take()==')' and not value.is_negative:return S.sqrt(value)
        elif token=='(':
            value=sum_()
            if take()==')':return value
        elif token is not None and token.isdigit():return S.Integer(int(token))
        raise ValueError('PIECEWISE_POLY_EXACT_VALUE_INVALID')
    def product():
        value=unit()
        while peek() in ('*','/'):
            op=take();right=unit()
            if op=='/' and right==0:raise ValueError('PIECEWISE_POLY_EXACT_VALUE_INVALID')
            value=value*right if op=='*' else value/right
        return value
    def sum_():
        value=product()
        while peek() in ('+','-'):op=take();right=product();value=value+right if op=='+' else value-right
        return value
    value=sum_()
    if position[0]!=len(tokens):raise ValueError('PIECEWISE_POLY_EXACT_VALUE_INVALID')
    return value

def _pp_coeff(value):
    """An exact coefficient/coordinate/line value: an integer, an 'a/b' string or p+q*sqrt(r) (own reading, then the form is checked here
    again: one radical of squarefree r, no nested or higher roots). A normalised SymPy number."""
    if isinstance(value,bool):raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
    if isinstance(value,int) or isinstance(value,str) and len(value)<=64 and re.fullmatch(r'-?\d+(?:/\d+)?',value):return S.Rational(value)
    if not isinstance(value,str):raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
    number=S.radsimp(S.expand(_pp_exact(value.replace(' ',''))))
    if number.is_Rational:return number
    powers=list(number.atoms(S.Pow))
    if not powers or any(power.exp!=S.Rational(1,2) or not power.base.is_Integer for power in powers) or len({power.base for power in powers})!=1:raise ValueError('PIECEWISE_POLY_IRRATIONAL_FORM_UNSUPPORTED')
    return number

def _pp_same(a,b):
    """Equal as exact numbers (60 digits for nested radicals that do not simplify)."""
    difference=S.sympify(a)-S.sympify(b)
    return difference==0 or abs(S.N(difference,60))<S.Float('1e-40',60)

def _pp_real_roots(poly):
    """The distinct real roots (60 digits, increasing) of a polynomial of degree <= 2 with exact coefficients, found by the discriminant and
    SymPy's numeric root finder (not by the engine's closed formula); None when it is identically zero."""
    if poly.is_zero:return None
    poly=S.Poly(S.expand(poly.as_expr()),x)
    if poly.degree()<=0:return []
    if poly.degree()==1:
        c1,c0=poly.all_coeffs();return [S.N(-c0/c1,60)]
    if poly.degree()>2:
        if poly.degree()>4 or any(not value.is_Rational for value in poly.all_coeffs()):raise ValueError('PIECEWISE_POLY_HIGH_DEGREE_IRRATIONAL_UNSUPPORTED')
        found=[]
        for root in sorted(S.N(value,60) for value in S.Poly(poly.as_expr(),x,domain='QQ').real_roots()):
            if not found or abs(root-found[-1])>S.Float('1e-40',60):found.append(root)
        return found
    c2,c1,c0=poly.all_coeffs();disc=S.N(S.expand(c1**2-4*c2*c0),80)
    if abs(disc)<S.Float('1e-60',80):return [S.N(-c1/(2*c2),60)]
    if disc<0:return []
    return sorted(S.re(S.N(root,60)) for root in poly.nroots(n=60,maxsteps=500))

def _pp_formula(text):
    """Own reading of the display formula as a SymPy expression in x (integers, x, abs, + - * / ^, parentheses, implicit products)."""
    if not isinstance(text,str) or not re.fullmatch(r'[0-9x+\-*/^()abs ]{1,120}',text):raise ValueError('PIECEWISE_POLY_FORMULA_INVALID')
    compact=text.replace(' ','');tokens=re.findall(r'abs|\d+|x|[+\-*/^()]',compact)
    if ''.join(tokens)!=compact:raise ValueError('PIECEWISE_POLY_FORMULA_INVALID')
    spaced=[]
    for token in tokens:
        # An implicit product (2x, 3(x+1), x abs(...), )( ) becomes an explicit one; a number after x or ) is not allowed.
        if spaced and (token in ('x','abs','(') and (spaced[-1] in ('x',')') or spaced[-1].isdigit())):spaced.append('*')
        elif spaced and token.isdigit() and spaced[-1] in ('x',')'):raise ValueError('PIECEWISE_POLY_FORMULA_INVALID')
        spaced.append({'abs':'Abs','^':'**'}.get(token,token))
    try:value=S.sympify(''.join(spaced),locals={'x':x,'Abs':S.Abs},rational=True)
    except (S.SympifyError,SyntaxError,TypeError):raise ValueError('PIECEWISE_POLY_FORMULA_INVALID') from None
    if value.free_symbols-{x}:raise ValueError('PIECEWISE_POLY_FORMULA_INVALID')
    return value

def _pp_eval_poly(poly,value):
    degree=poly.degree()
    if not isinstance(degree,int) or degree<0:return 0.0
    return sum(float(poly.nth(k))*value**k for k in range(degree+1))

def _pp_in_closed(value,interval):
    tolerance=S.Float('1e-40',60);a,b=interval
    return (a is None or value>=S.N(a,60)-tolerance) and (b is None or value<=S.N(b,60)+tolerance)

def _pp_in_source(value,source):
    tolerance=S.Float('1e-40',60);lo,hi,states=source
    if lo is not None and (value<S.N(lo,60)-tolerance or states[0]=='OPEN' and abs(value-S.N(lo,60))<tolerance):return False
    if hi is not None and (value>S.N(hi,60)+tolerance or states[1]=='OPEN' and abs(value-S.N(hi,60))<tolerance):return False
    return True

def _pp_in_domain(value,interval,source):return _pp_in_closed(value,interval) and _pp_in_source(value,source)

def _pp_piece_poly(values):
    """One piece as a SymPy polynomial: up to five coefficients; above degree 2 they must be rational (no radical)."""
    poly=S.Poly(sum(_pp_coeff(v)*x**i for i,v in enumerate(values)),x)
    if poly.degree()>2 and any(not value.is_Rational for value in poly.all_coeffs()):raise ValueError('PIECEWISE_POLY_HIGH_DEGREE_IRRATIONAL_UNSUPPORTED')
    return poly

def _pp_local_extrema(poly,a,b,inside):
    """Local extrema of one piece strictly inside (a,b): (x, y, MAX|MIN). A quadratic has its vertex; a cubic or quartic every stationary
    point whose first non-vanishing derivative of order >= 2 has even order (found numerically to 60 digits, from the plan's own coefficients)."""
    rows=[]
    if poly.degree()==2:
        h=S.radsimp(S.expand(-poly.nth(1)/(2*poly.nth(2))))
        if inside(h,a,b,True):rows.append((h,S.radsimp(S.expand(poly.eval(h))),'MAX' if poly.nth(2)<0 else 'MIN'))
    elif poly.degree()>2:
        tiny=S.Float('1e-30',60)
        for h in _pp_real_roots(poly.diff(x)) or []:
            derivative=poly.diff(x);order=1;value=None
            while not derivative.is_zero:
                derivative=derivative.diff(x);order+=1
                if derivative.is_zero:break
                candidate=derivative.eval(h)
                if abs(candidate)>tiny:value=candidate;break
            if value is not None and inside(h,a,b,True) and order%2==0:rows.append((h,S.N(poly.eval(h),60),'MAX' if value<0 else 'MIN'))
    return rows

def _pp_second_bound(poly,ax,bx):
    """An upper bound of |f''| on [ax,bx] (the chord sag of the drawn polyline is at most this times the squared step over 8)."""
    if poly.degree()<=2:return abs(float(poly.nth(2)))*2 if poly.degree()==2 else 0.0
    second=poly.diff(x).diff(x);cands=[ax,bx]
    cands+=[float(r) for r in (_pp_real_roots(second.diff(x)) or []) if ax<float(r)<bx]
    return max(abs(float(second.eval(S.Float(c,30)))) for c in cands)

def _pp_reference_source(entry):
    raw=entry.get('sourceDomain',{'kind':'ALL_REALS'})
    if raw=={'kind':'ALL_REALS'}:return None,None,['CLOSED','CLOSED']
    if isinstance(raw,dict) and raw.get('kind')=='INTERVAL' and not set(raw)-{'kind','range','states'}:
        lo,hi=(_pp_rational(v if isinstance(v,(str,int)) else str(v)) for v in raw['range']);states=list(raw.get('states',['CLOSED','CLOSED']))
        if not lo<hi or len(states)!=2 or any(state not in INTERVAL_STATE_FILLS for state in states):raise ValueError('PIECEWISE_POLY_REFERENCE_CURVE_SOURCE_DOMAIN_INVALID')
        return S.Rational(lo.numerator,lo.denominator),S.Rational(hi.numerator,hi.denominator),states
    raise ValueError('PIECEWISE_POLY_REFERENCE_CURVE_SOURCE_DOMAIN_INVALID')

def _pp_reference_row(entry,errors):
    """Independently rebuild one referenceCurves entry: a quadratic (coefficients) or its own piecewise function with its own domain."""
    if not isinstance(entry,dict) or not isinstance(entry.get('id'),str):raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
    ref_id=entry['id'];claimed=entry.get('intersectionX')
    if not isinstance(claimed,list) or len(claimed)>8:raise ValueError('PIECEWISE_POLY_REFERENCE_CURVES_INVALID')
    if ('coefficients' in entry)==('pieces' in entry):raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
    row={'id':ref_id,'entry':entry,'claimed':claimed,'kind':'piecewise'}
    if 'coefficients' in entry:
        values=entry['coefficients']
        if not isinstance(values,list) or len(values)!=3:raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
        refpoly=S.Poly(sum(_pp_coeff(v)*x**i for i,v in enumerate(values)),x)
        if refpoly.degree()!=2:raise ValueError('PIECEWISE_POLY_REFERENCE_CURVE_NOT_QUADRATIC:'+ref_id)
        row.update(kind='quadratic',pieces=[refpoly],intervals=[(None,None)],source=(None,None,['CLOSED','CLOSED']),corners=[],extrema=[])
        return row
    raw_pieces=entry['pieces'];raw_breaks=entry.get('breakpoints',[])
    if not isinstance(raw_pieces,list) or not 1<=len(raw_pieces)<=4 or not isinstance(raw_breaks,list) or len(raw_breaks)!=len(raw_pieces)-1:raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
    ref_pieces=[]
    for piece in raw_pieces:
        values=piece.get('coefficients') if isinstance(piece,dict) else None
        if not isinstance(values,list) or not 1<=len(values)<=5:raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
        ref_pieces.append(_pp_piece_poly(values))
    ref_breaks=[(_pp_coeff(breakpoint['x']),_pp_coeff(breakpoint['y'])) for breakpoint in raw_breaks]
    if any(not a[0]<b[0] for a,b in zip(ref_breaks,ref_breaks[1:])):raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
    ref_lo,ref_hi,ref_states=_pp_reference_source(entry)
    cuts=[ref_lo,*[at for at,_ in ref_breaks],ref_hi];ref_intervals=list(zip(cuts,cuts[1:]))
    for index,(at,claimed_y) in enumerate(ref_breaks):
        left,right=ref_pieces[index].eval(S.sympify(at)),ref_pieces[index+1].eval(S.sympify(at))
        if not _pp_same(left,right):errors.append('PIECEWISE_POLY_REFERENCE_CURVE_DISCONTINUOUS:'+ref_id+':'+str(at))
        elif not _pp_same(left,S.sympify(claimed_y)):errors.append('PIECEWISE_POLY_REFERENCE_CURVE_BREAKPOINT_CLAIM_MISMATCH:'+ref_id+':'+str(at))
    corners=[(at,ref_pieces[index].eval(S.sympify(at))) for index,(at,_) in enumerate(ref_breaks)]
    extrema=[]
    ref_inside=lambda value,a,b,strict:(a is None or value>a) and (b is None or value<b)
    for poly,(a,b) in zip(ref_pieces,ref_intervals):
        extrema.extend(_pp_local_extrema(poly,a,b,ref_inside))
    row.update(pieces=ref_pieces,intervals=ref_intervals,source=(ref_lo,ref_hi,ref_states),corners=corners,extrema=extrema)
    return row

def _pp_ref_value(row,value):
    for poly,(a,b) in zip(row['pieces'],row['intervals']):
        if _pp_in_domain(value,(a,b),row['source']):return poly.eval(value)
    return None

def _pp_ref_boundary_value(row,value):
    for poly,(a,b) in zip(row['pieces'],row['intervals']):
        if _pp_in_closed(value,(a,b)):return poly.eval(value)
    return None

def _pp_ref_crossings(pieces,intervals,source,row):
    found=[]
    for poly,(a,b) in zip(pieces,intervals):
        for other,(c,d) in zip(row['pieces'],row['intervals']):
            roots=_pp_real_roots(poly-other)
            if roots is None:raise ValueError('PIECEWISE_POLY_REFERENCE_CURVE_CONTAINS_A_PIECE')
            for root in roots:
                at=S.N(root,60)
                if not _pp_in_domain(at,(a,b),source) or not _pp_in_domain(at,(c,d),row['source']):continue
                if not any(abs(at-seen)<S.Float('1e-40',60) for seen in found):found.append(at)
    return sorted(found)


GRAPH_REGION_FILLS={'LIGHT':'#e4e7ec','MEDIUM':'#c7ccd5','BLUE':'#7fa6e8','WARM':'#f2a65a','GREEN':'#6fcf97','ROSE':'#e98aa8','VIOLET':'#a78bdb'}
# the colour-group tints (C1) are translucent: this observer's own copy of their fill-opacity (the gray ones carry none)
GRAPH_REGION_OPACITY={'BLUE':0.32,'WARM':0.42,'GREEN':0.42,'ROSE':0.42,'VIOLET':0.42}
# (G12-2) the colour-group line colours of overlay lines, segments, polygon outlines and drawn curves: this observer's own copy of the table (tests/test_palette_c1.py ties it)
GRAPH_COLOR_LINES={'BLUE':'#1f5fa8','WARM':'#b85c00','GREEN':'#2e7d32','ROSE':'#b8325f','VIOLET':'#6b46b3'}
ANGLE_MARK_LEG_DEGREES=1.5      # (G13a) a drawn square / arc leg lies along its named ray within this many degrees
ANGLE_MARK_VERTEX_PX=0.8        # ... its vertex within this many px of the exact vertex
ANGLE_MARK_SQUARE_PX=16.0        # ... a right-angle square leg is this long (px), the engine's graph size
ANGLE_MARK_SQUARE_TOLERANCE_PX=0.6
ANGLE_MARK_ARC_RADIUS_PX=0.6    # ... an arc keeps one radius (px) about the vertex
ANGLE_MARK_VALUE_DEGREES=1.0    # ... and subtends the exact angle within this many degrees
GRAPH_COLOR_LINE_WIDTH=2.4  # stroke width of a coloured overlay line, segment or polygon outline (a plain one is thinner)
GRAPH_REGION_BOUNDARY_TOLERANCE=0.75   # svg px: a fill boundary against the boundary curve at sample x
GRAPH_REGION_OUTSIDE=0.02              # relative band height: how far outside counts as outside the fill

def _region_rows(plan,pieces,intervals,refs,name,from_x,to_x,region_id):
    """One band side recomputed from the plan's exact fields (no producer rows are trusted): 'f', 'axis', a reference curve id or a line id."""
    def polynomial_rows(rows):
        out=[]
        for poly,(a,b) in rows:
            start=from_x if a is None else max(from_x,a);end=to_x if b is None else min(to_x,b)
            if start<end:out.append(([poly.nth(index) if hasattr(poly,'nth') else poly[index] for index in range(max(3,poly.degree()+1) if hasattr(poly,'nth') else 3)],(start,end)))
        out.sort(key=lambda row:float(row[1][0]))
        return out
    if from_x>=to_x:raise ValueError('GRAPH_REGION_DOMAIN_INVALID:'+region_id)
    if name=='axis':rows=[([S.Integer(0),S.Integer(0),S.Integer(0)],(from_x,to_x))]
    elif name=='f':rows=polynomial_rows(list(zip(pieces,intervals)))
    else:
        match=[ref for ref in refs if ref['id']==name];rows=[]
        if match:
            ref=match[0];rows=polynomial_rows(list(zip(ref['pieces'],ref['intervals'])))
        else:
            line=next((entry for entry in plan.get('referenceLines',[]) if entry.get('id')==name),None)
            if line is None:raise ValueError('GRAPH_REGION_BOUNDARY_UNKNOWN:'+region_id+':'+str(name))
            if 'slope' in line:m=_pp_coeff(line['slope']);level=_pp_coeff(line['intercept'])
            else:m=S.Integer(0);level=_pp_coeff(line['y'])
            rows=[([level,m,S.Integer(0)],(from_x,to_x))]
    if not rows or abs(float(rows[0][1][0])-float(from_x))>1e-9 or abs(float(rows[-1][1][1])-float(to_x))>1e-9:
        raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED:'+region_id+':'+str(name))
    for (_,first),(_,(next_start,_)) in zip(rows,rows[1:]):
        if abs(float(first[1])-float(next_start))>1e-9:raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED:'+region_id+':'+str(name))
    return rows

def _region_value(rows,x_value):
    for coefficients,(a,b) in rows:
        if float(a)<=x_value<=float(b):
            return sum(float(value)*x_value**index for index,value in enumerate(coefficients))
    raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED')

def _region_polygon(node):
    d=node.get('d') or ''
    if not d.strip().startswith('M') or not d.strip().endswith('Z'):raise ValueError('GRAPH_REGION_PATH_INVALID')
    if re.search(r'[AaCcQqSsTt]',d):raise ValueError('GRAPH_REGION_PATH_INVALID')
    values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',d)]
    if len(values)<6 or len(values)%2:raise ValueError('GRAPH_REGION_PATH_INVALID')
    return [(values[i],values[i+1]) for i in range(0,len(values),2)]

def _region_inside(polygon,point):
    x,y=point;hit=False
    for (ax,ay),(bx,by) in zip(polygon,polygon[1:]+polygon[:1]):
        if (ay>y)!=(by>y) and x<(bx-ax)*(y-ay)/(by-ay)+ax:hit=not hit
    return hit

def _region_crossings(polygon,x):
    ys=[]
    for (ax,ay),(bx,by) in zip(polygon,polygon[1:]+polygon[:1]):
        if (ax>x)!=(bx>x):ys.append(ay+(by-ay)*(x-ax)/(bx-ax))
    return sorted(ys)

def _region_label_box(elements,label_id):
    node=elements.get(label_id)
    if node is None:return None
    kind=node.tag.split('}')[-1]
    if kind=='text':
        try:return (float(node.get('x')),float(node.get('y')),0.0,0.0)
        except (TypeError,ValueError):return None
    if kind=='g' and node.get('transform'):
        match=re.fullmatch(r'translate\(([-\d.eE+]+)[ ,]([-\d.eE+]+)\)',node.get('transform'))
        inner=next((child for child in node if child.tag.split('}')[-1]=='svg'),None)
        if match and inner is not None:
            try:return (float(match.group(1)),float(match.group(2)),float(inner.get('width')),float(inner.get('height')))
            except (TypeError,ValueError):return None
    return None

GRAPH_REGION_LEADER_TOLERANCE_PX=2.5
GRAPH_REGION_LEADER_PROBE_PX=3.0
GRAPH_REGION_DOT_CLEAR_PX=8.0       # the observer's own limits for the dot a leader starts on (not read from the engine)
GRAPH_REGION_DOT_STROKE_PX=6.0

def _grl_dist(point,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];length2=dx*dx+dy*dy
    t=0.0 if length2<=1e-18 else max(0.0,min(1.0,((point[0]-a[0])*dx+(point[1]-a[1])*dy)/length2))
    return math.hypot(point[0]-(a[0]+t*dx),point[1]-(a[1]+t*dy))

def _grl_cross(a,b,c,d):
    u=(b[0]-a[0],b[1]-a[1]);v=(d[0]-c[0],d[1]-c[1]);w=(c[0]-a[0],c[1]-a[1])
    det=u[0]*v[1]-u[1]*v[0]
    if abs(det)<1e-9:return False
    t=(w[0]*v[1]-w[1]*v[0])/det;s=(w[0]*u[1]-w[1]*u[0])/det
    return 1e-6<t<1-1e-6 and 1e-6<s<1-1e-6

def _graph_region_leader_labels(entries,polygons,transform,root):
    """A graph-region label that stands outside its band (the band is too thin or crowded to hold it) must be tied to that band by a drawn leader (data-role=leader,
    data-owner-label) that starts on a dot INSIDE the band (data-role=leader-dot): clear of the band's boundary and of every stroke, in no other band. The label box lies outside every
    band, the leader ends on the label box, leaves the band once and never enters a band again, and crosses a drawn stroke only where that stroke is the band's own boundary.
    A label outside its band with no such leader stays an error (GRAPH_REGION_LABEL_OUTSIDE)."""
    errors=[]
    if not entries:return errors
    px=lambda point:(transform['originX']+transform['sx']*point[0],transform['originY']-transform['sy']*point[1])
    areas={region_id:[px(point) for point in polygon] for region_id,polygon in polygons}
    leaders={node.get('data-owner-label'):node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('data-role')=='leader' and node.get('data-owner-label')}
    strokes=[]
    for node in root.iter():
        kind=node.tag.split('}')[-1]
        if node.get('data-role')=='leader' or node.get('data-mark')=='graph-region':continue
        try:
            if kind=='line':strokes.append((node.get('id'),[(float(node.get('x1')),float(node.get('y1'))),(float(node.get('x2')),float(node.get('y2')))]))
            elif kind=='polyline' and node.get('points'):
                nums=[float(v) for v in re.split(r'[\s,]+',node.get('points').strip()) if v];strokes.append((node.get('id'),list(zip(nums[0::2],nums[1::2]))))
        except (TypeError,ValueError):continue
    for region_id,box in entries:
        own=areas.get(region_id);leader=leaders.get('region-'+region_id+'-label')
        if own is None or leader is None:errors.append('GRAPH_REGION_LABEL_OUTSIDE:'+region_id);continue
        try:a=(float(leader.get('x1')),float(leader.get('y1')));b=(float(leader.get('x2')),float(leader.get('y2')))
        except (TypeError,ValueError):errors.append('GRAPH_REGION_LEADER_UNREADABLE:'+region_id);continue
        x,y,w,h=box
        probes=[(x+w*i/4,y+h*j/2) for i in range(5) for j in range(3)]
        if any(_region_inside(poly,p) for poly in areas.values() for p in probes):errors.append('GRAPH_REGION_LABEL_NOT_OUTSIDE:'+region_id)
        edges=[((x,y),(x+w,y)),((x+w,y),(x+w,y+h)),((x+w,y+h),(x,y+h)),((x,y+h),(x,y))]
        if min(_grl_dist(b,c,d) for c,d in edges)>GRAPH_REGION_LEADER_TOLERANCE_PX:errors.append('GRAPH_REGION_LEADER_NOT_ON_LABEL:'+region_id)
        length=math.dist(a,b)
        if length<=1e-9:errors.append('GRAPH_REGION_LEADER_EMPTY:'+region_id);continue
        # The leader starts on a dot INSIDE its own band (never on the boundary, where it reads as a tick value or as the name of the curve it touches): the dot is drawn at the start,
        # lies in no other band, clear of the band's boundary and of every stroke; the leader leaves the band once and never enters a band again.
        dot=next((n for n in root.iter() if n.tag.split('}')[-1]=='circle' and n.get('data-role')=='leader-dot' and n.get('data-owner-label')=='region-'+region_id+'-label'),None)
        try:dot_at=(float(dot.get('cx')),float(dot.get('cy'))) if dot is not None else None
        except (TypeError,ValueError):dot_at=None
        if dot_at is None or math.dist(dot_at,a)>GRAPH_REGION_LEADER_TOLERANCE_PX:errors.append('GRAPH_REGION_LEADER_DOT_MISSING:'+region_id);continue
        if not _region_inside(own,a):errors.append('GRAPH_REGION_LEADER_NOT_FROM_INSIDE:'+region_id)
        if min(_grl_dist(a,c,d) for c,d in zip(own,own[1:]+own[:1]))<GRAPH_REGION_DOT_CLEAR_PX:errors.append('GRAPH_REGION_LEADER_START_NEAR_BOUNDARY:'+region_id)
        if any(_region_inside(poly,a) for other_id,poly in areas.items() if other_id!=region_id):errors.append('GRAPH_REGION_LEADER_START_IN_OTHER_REGION:'+region_id)
        if any(_grl_dist(a,c,d)<GRAPH_REGION_DOT_STROKE_PX for stroke_id,points in strokes for c,d in zip(points,points[1:])):errors.append('GRAPH_REGION_LEADER_START_NEAR_STROKE:'+region_id)
        unit=((b[0]-a[0])/length,(b[1]-a[1])/length)
        steps=max(2,int(length//4));left=False;came_back=False
        for k in range(steps+1):
            d=length*k/steps
            point=(a[0]+unit[0]*d,a[1]+unit[1]*d)
            if any(_region_inside(poly,point) for other_id,poly in areas.items() if other_id!=region_id):errors.append('GRAPH_REGION_LEADER_IN_REGION:'+region_id);break
            if _region_inside(own,point):
                if left:came_back=True
            elif d>=GRAPH_REGION_LEADER_PROBE_PX:left=True
        if not left:errors.append('GRAPH_REGION_LEADER_NOT_LEAVING:'+region_id)
        if came_back:errors.append('GRAPH_REGION_LEADER_ENTERS_REGION:'+region_id)
        own_edges=list(zip(own,own[1:]+own[:1]))
        for stroke_id,points in strokes:
            # a stroke is crossed only where it is the band's own boundary (the leader leaves through it once)
            for c,d in zip(points,points[1:]):
                if not _grl_cross(a,b,c,d):continue
                det=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);t_at=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/det
                hit=(a[0]+(b[0]-a[0])*t_at,a[1]+(b[1]-a[1])*t_at)
                if min(_grl_dist(hit,p,q) for p,q in own_edges)>GRAPH_REGION_LEADER_TOLERANCE_PX:errors.append('GRAPH_REGION_LEADER_CROSSES:'+region_id+':'+str(stroke_id));break
            else:continue
            break
    return errors

def graph_region_audit(plan,svg,transform,pieces,intervals,refs,features,root):
    """Independent graph-region check on the FINAL SVG: the expected band is rebuilt from the plan's exact fields; the drawn fill path must
    follow both boundaries, stay inside [from,to], be painted beneath every stroke, carry the declared fill and hold its label inside."""
    errors=[];observations=[]
    declared=plan.get('regions') or []
    frozen=features.get('regions') or []
    if not isinstance(declared,list) or not isinstance(frozen,list):raise ValueError('GRAPH_REGION_INVENTORY_REQUIRED')
    frozen_by={row.get('id'):row for row in frozen if isinstance(row,dict)}
    if sorted(frozen_by)!=sorted(row.get('id') for row in declared if isinstance(row,dict)):errors.append('GRAPH_REGION_INVENTORY_MISMATCH')
    elements={node.get('id'):node for node in root.iter() if node.get('id')}
    order={id(node):index for index,node in enumerate(root.iter())}
    paths={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='path' and node.get('data-mark')=='graph-region'}
    declared_ids=set();polygons=[];label_leaders=[]
    for entry in declared:
        if not isinstance(entry,dict):errors.append('GRAPH_REGION_INVENTORY_MISMATCH');continue
        region_id=entry.get('id')
        if not isinstance(region_id,str):errors.append('GRAPH_REGION_INVENTORY_MISMATCH');continue
        declared_ids.add(region_id)
        frozen_row=frozen_by.get(region_id)
        try:
            from_x=_pp_exact(str(entry.get('from')).replace(' ',''));to_x=_pp_exact(str(entry.get('to')).replace(' ',''))
            if from_x>=to_x:raise ValueError
            upper=_region_rows(plan,pieces,intervals,refs,entry.get('upper'),from_x,to_x,region_id)
            lower=_region_rows(plan,pieces,intervals,refs,entry.get('lower'),from_x,to_x,region_id)
        except (ValueError,KeyError,TypeError):
            errors.append('GRAPH_REGION_INVENTORY_MISMATCH:'+str(region_id));continue
        fill=entry.get('fill','LIGHT')
        if fill not in GRAPH_REGION_FILLS:errors.append('GRAPH_REGION_FILL_UNSUPPORTED:'+region_id)
        if frozen_row is not None:
            try:
                frozen_same=(abs(float(_pp_exact(str(frozen_row.get('from')).replace(' ','')))-float(from_x))<=1e-9*max(1,abs(float(from_x)))
                    and abs(float(_pp_exact(str(frozen_row.get('to')).replace(' ','')))-float(to_x))<=1e-9*max(1,abs(float(to_x)))
                    and frozen_row.get('upper')==entry.get('upper') and frozen_row.get('lower')==entry.get('lower')
                    and frozen_row.get('fill')==fill and frozen_row.get('label')==entry.get('label'))
            except (ValueError,TypeError):frozen_same=False
            if not frozen_same:errors.append('GRAPH_REGION_INVENTORY_MISMATCH:'+region_id)
        node=paths.get('region-'+region_id)
        if node is None:errors.append('GRAPH_REGION_MISSING:'+region_id);continue
        if node.get('fill')!=GRAPH_REGION_FILLS.get(fill) or (None if node.get('fill-opacity') is None else round(float(node.get('fill-opacity')),6))!=GRAPH_REGION_OPACITY.get(fill):errors.append('GRAPH_REGION_FILL_MISMATCH:'+region_id)
        if node.get('fill-rule')!='evenodd':errors.append('GRAPH_REGION_FILL_RULE_MISMATCH:'+region_id)
        if node.get('stroke') not in {None,'none'}:errors.append('GRAPH_REGION_STROKE_PRESENT:'+region_id)
        try:polygon=[((px-transform['originX'])/transform['sx'],(transform['originY']-py)/transform['sy']) for px,py in _region_polygon(node)]
        except ValueError as error:errors.append(str(error)+':'+region_id);continue
        if not polygon:errors.append('GRAPH_REGION_PATH_INVALID:'+region_id);continue
        polygons.append((region_id,polygon))
        xscale=transform['sx']*transform['displayScale'];yscale=transform['sy']*transform['displayScale']
        xtol=GRAPH_REGION_BOUNDARY_TOLERANCE/max(1e-12,xscale);ytol=GRAPH_REGION_BOUNDARY_TOLERANCE/max(1e-12,yscale)
        if abs(min(x for x,_ in polygon)-float(from_x))>xtol or abs(max(x for x,_ in polygon)-float(to_x))>xtol:errors.append('GRAPH_REGION_OUTSIDE_INTERVAL:'+region_id)
        if any(x<float(from_x)-xtol or x>float(to_x)+xtol for x,_ in polygon):errors.append('GRAPH_REGION_OUTSIDE_INTERVAL:'+region_id)
        checks=0
        for index in range(1,10):
            x=float(from_x)+(float(to_x)-float(from_x))*index/10
            try:yu=_region_value(upper,x);yl=_region_value(lower,x)
            except ValueError:errors.append('GRAPH_REGION_BOUNDARY_UNDEFINED:'+region_id);break
            if yu<=yl:errors.append('GRAPH_REGION_BOUNDARIES_CROSS:'+region_id);break
            crossings=_region_crossings(polygon,x)
            if len(crossings)!=2:
                nudged=_region_crossings(polygon,x+1e-7*max(1,abs(x)))
                if len(nudged)!=2:errors.append('GRAPH_REGION_BOUNDARY_MISMATCH:'+region_id);continue
                crossings=nudged
            if abs(crossings[-1]-yu)>ytol or abs(crossings[0]-yl)>ytol:errors.append('GRAPH_REGION_BOUNDARY_MISMATCH:'+region_id)
            band=max(abs(yu-yl),1e-9)
            if not _region_inside(polygon,(x,(yu+yl)/2)):errors.append('GRAPH_REGION_INTERIOR_MISSING:'+region_id)
            if _region_inside(polygon,(x,yu+max(4*ytol,GRAPH_REGION_OUTSIDE*band))):errors.append('GRAPH_REGION_OUTSIDE_BOUNDARY:'+region_id)
            if _region_inside(polygon,(x,yl-max(4*ytol,GRAPH_REGION_OUTSIDE*band))):errors.append('GRAPH_REGION_OUTSIDE_BOUNDARY:'+region_id)
            checks+=1
        mine=order[id(node)]
        if any(order[id(other)]<mine and (other.tag.split('}')[-1] in {'line','circle','polyline','polygon'} or (other.tag.split('}')[-1]=='path' and other.get('data-mark')!='graph-region')) for other in root.iter()):
            errors.append('GRAPH_REGION_NOT_BENEATH_STROKES:'+region_id)
        if entry.get('label') is not None:
            box=_region_label_box(elements,'region-'+region_id+'-label')
            if box is None:errors.append('GRAPH_REGION_LABEL_MISSING:'+region_id)
            else:
                x,y,w,h=box
                to_model=lambda px,py:((px-transform['originX'])/transform['sx'],(transform['originY']-py)/transform['sy'])
                corners=[to_model(x,y),to_model(x+w,y),to_model(x,y+h),to_model(x+w,y+h)]
                if not _region_inside(polygon,to_model(x+w/2,y+h/2)) or any(not _region_inside(polygon,corner) for corner in corners):label_leaders.append((region_id,box))
        observations.append({'id':region_id,'type':'GRAPH_REGION','fill':fill,'from':float(from_x),'to':float(to_x),'samples':checks,'areaPx2':abs(0.5*sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(polygon,polygon[1:]+polygon[:1])))})
    for path_id in paths:
        if path_id not in {'region-'+region_id for region_id in declared_ids}:errors.append('GRAPH_REGION_UNDECLARED:'+str(path_id))
    errors.extend(_graph_region_leader_labels(label_leaders,polygons,transform,root))
    for index,(left_id,left) in enumerate(polygons):
        for right_id,right in polygons[index+1:]:
            xs=sorted({point[0] for point in left});ys=sorted({point[1] for point in left})
            found=False
            for i in range(1,10):
                for j in range(1,10):
                    point=(xs[0]+(xs[-1]-xs[0])*i/10,ys[0]+(ys[-1]-ys[0])*j/10)
                    if _region_inside(left,point) and _region_inside(right,point):errors.append('GRAPH_REGION_OVERLAP:'+left_id+':'+right_id);found=True;break
                if found:break
    return sorted(set(errors)),observations

def _pp_expected_frame_edge(poly,key_x,edge_x,ymin,ymax):
    """Independently intersect the outer polynomial with the visible rectangle."""
    edge = S.Rational(str(edge_x))
    edge_y = _pp_eval_poly(poly,edge)
    if ymin<=edge_y<=ymax:
        return float(edge),float(edge_y)
    level = ymin if edge_y<ymin else ymax
    roots = _pp_real_roots(poly-S.Poly(S.Rational(str(level)),x))
    low,high=sorted((edge,S.Rational(str(key_x))))
    visible=[root for root in (roots or []) if low<=root<=high]
    if not visible:
        raise ValueError('PIECEWISE_POLY_FRAME_EDGE_UNRESOLVED')
    root=min(visible,key=lambda candidate:abs(candidate-key_x))
    return float(root),float(level)


def piecewise_polynomial_audit(plan,svg,transform):
    """Independent: the pieces, continuity, breakpoint claims, vertices, every crossing with each horizontal line and the display formula are
    recomputed from the source fields; then the drawn pieces, key points, lines, crossing dots and interval end dots are read from the SVG."""
    errors=[];unsupported=[]
    try:
        pieces=[]
        for piece in plan.get('pieces') or []:
            values=piece.get('coefficients') if isinstance(piece,dict) else None
            if not isinstance(values,list) or not 1<=len(values)<=5:raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
            pieces.append(_pp_piece_poly(values))
        breaks=[(_pp_coeff(row['x']),_pp_coeff(row['y'])) for row in plan.get('breakpoints') or []]
        if not 1<=len(pieces)<=4 or len(breaks)!=len(pieces)-1 or any(not a[0]<b[0] for a,b in zip(breaks,breaks[1:])):raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
        # referenceCurves: a quadratic or its own piecewise function, rebuilt again from the plan's own exact fields and its own domain.
        ref_rows=plan.get('referenceCurves') or []
        if not isinstance(ref_rows,list) or len(ref_rows)>2:raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
        refs=[_pp_reference_row(entry,errors) for entry in ref_rows]
        for ref in refs:
            if ref['kind']=='quadratic':
                poly=ref['pieces'][0];h=S.radsimp(S.expand(-poly.nth(1)/(2*poly.nth(2))));ref['vertex']=(h,S.radsimp(S.expand(poly.eval(h))))
            else:ref['vertex']=None
        source=plan.get('sourceDomain')
        if source=={'kind':'ALL_REALS'}:lo=hi=None;states=['CLOSED','CLOSED']
        elif isinstance(source,dict) and source.get('kind')=='INTERVAL' and not set(source)-{'kind','range','states'}:
            lo,hi=(_pp_rational(v if isinstance(v,(str,int)) else str(v)) for v in source['range']);states=source.get('states',['CLOSED','CLOSED'])
            if not lo<hi or states[0] not in INTERVAL_STATE_FILLS or states[1] not in INTERVAL_STATE_FILLS or any(not lo<b<hi for b,_ in breaks):raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
        else:raise ValueError('PIECEWISE_POLY_SOURCE_INVALID')
        outer_arms=plan.get('outerArms')
        if 'outerArms' in plan:
            if outer_arms!='FRAME_EDGE':
                raise ValueError('PIECEWISE_POLY_OUTER_ARMS_INVALID')
            if lo is not None or refs or plan.get('regions') or any(poly.degree()>2 for poly in pieces):
                raise ValueError('PIECEWISE_POLY_FRAME_EDGE_UNSUPPORTED')
        rational=lambda value:S.sympify(value)
        cuts=[lo,*[b for b,_ in breaks],hi];intervals=list(zip(cuts,cuts[1:]))
        for index,(bx,by) in enumerate(breaks):
            left,right=pieces[index].eval(rational(bx)),pieces[index+1].eval(rational(bx))
            if not _pp_same(left,right):errors.append('PIECEWISE_POLY_DISCONTINUOUS:'+str(bx))
            elif not _pp_same(left,rational(by)):errors.append('PIECEWISE_POLY_BREAKPOINT_CLAIM_MISMATCH:'+str(bx))
        inside=lambda value,a,b,strict:(a is None or (value>rational(a) if strict else value>=rational(a))) and (b is None or (value<rational(b) if strict else value<=rational(b)))
        extrema_exact=[]
        for poly,(a,b) in zip(pieces,intervals):
            extrema_exact.extend(_pp_local_extrema(poly,a,b,inside))
        corners_exact=[(bx,by,None) for bx,by in breaks]
        extrema=[{'x':str(h),'y':str(y),'kind':kind} for h,y,kind in extrema_exact]
        corners=[{'x':str(bx),'y':str(by)} for bx,by,_ in corners_exact]
        features=plan.get('piecewisePolynomialFeatures')
        if not isinstance(features,dict) or features.get('schemaVersion')!='PIECEWISE_POLYNOMIAL_FEATURES_v1':raise ValueError('PIECEWISE_POLY_FEATURE_INVENTORY_REQUIRED')
        def rows_match(frozen,expected):
            # The frozen inventory is compared as exact numbers, not as text (a surd can be written in several equal ways).
            if not isinstance(frozen,list) or len(frozen)!=len(expected):return False
            for row,(ex,ey,kind) in zip(frozen,expected):
                try:
                    if not _pp_same(_pp_exact(row['x'].replace(' ','')),ex) or not _pp_same(_pp_exact(row['y'].replace(' ','')),ey) or row.get('kind')!=kind:return False
                except (ValueError,KeyError,AttributeError,TypeError):return False
            return True
        if not rows_match(features.get('corners'),corners_exact):errors.append('PIECEWISE_POLY_CORNER_INVENTORY_MISMATCH')
        if not rows_match(features.get('extrema'),extrema_exact):errors.append('PIECEWISE_POLY_EXTREMUM_INVENTORY_MISMATCH')
        required=plan.get('requiredPoints',[])
        def g_exact(value):
            for poly,(a,b) in zip(pieces,intervals):
                if inside(value,a,b,False):return poly.eval(value)
            return None
        for point in required:
            gy=g_exact(S.Rational(str(point['x'])))
            near=lambda value:abs(float(value)-point['y'])<=1e-8*max(1,abs(point['y']))
            if not ((gy is not None and near(gy)) or any((value:=_pp_ref_value(ref,S.Rational(str(point['x'])))) is not None and near(value) for ref in refs)):errors.append('PIECEWISE_POLY_REQUIRED_POINT_NOT_ON_CURVE:'+str(point.get('id')))
        ref_vertices=[]
        for ref in refs:
            if ref['kind']=='quadratic':ref_vertices.append((*ref['vertex'],ref['id']))
            else:
                ref_vertices.extend((at,value,ref['id']) for at,value in ref['corners'])
                ref_vertices.extend((at,value,ref['id']) for at,value,_ in ref['extrema'])
        for fx,fy,_ in corners_exact+extrema_exact+[(a,b,None) for a,b,_ in ref_vertices]:
            if not any(abs(p['x']-float(fx))<=1e-9*max(1,abs(p['x'])) and abs(p['y']-float(fy))<=1e-9*max(1,abs(p['y'])) for p in required):errors.append('PIECEWISE_POLY_FEATURE_NOT_MARKED:'+str(fx))
        formula=plan.get('formula')
        if formula is not None:
            expression=_pp_formula(formula)
            for poly,(a,b) in zip(pieces,intervals):
                if a is not None and b is not None:samples=[rational(a)+(rational(b)-rational(a))*S.Rational(k,7) for k in range(8)]
                elif b is not None:samples=[rational(b)-S.Rational(k,3) for k in range(8)]+[rational(b)-50]
                elif a is not None:samples=[rational(a)+S.Rational(k,3) for k in range(8)]+[rational(a)+50]
                else:samples=[S.Rational(k-4,3) for k in range(9)]
                if any(S.simplify(expression.subs(x,value)-poly.eval(value))!=0 for value in samples):errors.append('PIECEWISE_POLY_FORMULA_MISMATCH');break
        # Crossings with each horizontal line, recomputed and compared with the claimed exact x values (and the frozen inventory).
        lines=plan.get('referenceLines',[]);expected_rows=[]
        claimed_rows={row.get('lineId'):row for row in features.get('intersections',[]) if isinstance(row,dict)}
        if len(claimed_rows)!=len(lines):errors.append('PIECEWISE_POLY_INTERSECTION_INVENTORY_MISMATCH')
        for line in lines:
            # Horizontal {y} or slanted {slope,intercept}: m*x+c with m=0 for the horizontal one.
            slanted='slope' in line
            if slanted and (set(line)-{'id','intersectionX','labelIntersections','slope','intercept','hideLabel'} or 'intercept' not in line):raise ValueError('PIECEWISE_POLY_REFERENCE_LINE_INVALID')
            m=_pp_coeff(line['slope']) if slanted else S.Integer(0)
            level=_pp_coeff(line['intercept'] if slanted else line['y']);roots=[]
            if slanted and m==0:raise ValueError('PIECEWISE_POLY_SLANTED_LINE_SLOPE_ZERO')
            tolerance=S.Float('1e-40',60)
            for poly,(a,b) in zip(pieces,intervals):
                shifted=poly-S.Poly(m*x+level,x)
                found=_pp_real_roots(shifted)
                if found is None:errors.append('PIECEWISE_POLY_LINE_CONTAINS_A_PIECE');continue
                for root in found:
                    if a is not None and root<S.N(rational(a),60)-tolerance or b is not None and root>S.N(rational(b),60)+tolerance:continue
                    if lo is not None and (abs(root-S.N(rational(lo),60))<tolerance and states[0]=='OPEN' or abs(root-S.N(rational(hi),60))<tolerance and states[1]=='OPEN'):continue
                    if not any(abs(root-other)<tolerance for other in roots):roots.append(root)
            roots.sort(key=float)
            claimed=sorted((_pp_exact(text.replace(' ','')) for text in line.get('intersectionX',[])),key=float)
            if len(claimed)!=len(roots) or any(abs(S.N(c,60)-r)>tolerance for c,r in zip(claimed,roots)):errors.append('PIECEWISE_POLY_INTERSECTION_CLAIM_MISMATCH:'+str(line.get('id')))
            frozen=claimed_rows.get(line.get('id'))
            # A crossing at a marked key point is drawn once, as that key point.
            heights=[float(m*r+level) for r in roots]
            keys=[next((p['id'] for p in required if abs(p['x']-float(r))<=1e-9*max(1,abs(float(r))) and abs(p['y']-h)<=1e-9*max(1,abs(h))),None) for r,h in zip(roots,heights)]
            def frozen_same(key,value):
                try:return _pp_same(_pp_exact(str(frozen.get(key)).replace(' ','')),value)
                except ValueError:return False
            if slanted and (not frozen or not frozen_same('slope',m) or not frozen_same('intercept',level) or any(abs(p.get('yValue',math.nan)-h)>1e-9*max(1,abs(h)) for p,h in zip(frozen.get('points',[]),heights))):errors.append('PIECEWISE_POLY_INTERSECTION_INVENTORY_MISMATCH:'+str(line.get('id')))
            if not frozen or (not slanted and not frozen_same('y',level)) or len(frozen.get('points',[]))!=len(roots) or any(abs(p.get('xValue',math.nan)-float(r))>1e-9*max(1,abs(float(r))) or p.get('keyPoint')!=key for p,r,key in zip(frozen.get('points',[]),roots,keys)):errors.append('PIECEWISE_POLY_INTERSECTION_INVENTORY_MISMATCH:'+str(line.get('id')))
            expected_rows.append((line.get('id'),float(level),[float(r) for r in roots],keys,float(m),heights))
        # Crossings with each reference curve, recomputed piece pair by piece pair from the plan's own fields (a root outside either piece's
        # domain, or at an open end, is not a crossing), then compared with the claim and with the frozen inventory.
        curve_rows=[];claimed_curves={row.get('curveId'):row for row in features.get('curveIntersections',[]) if isinstance(row,dict)}
        if len(claimed_curves)!=len(refs) or sorted(claimed_curves)!=sorted(ref['id'] for ref in refs):errors.append('PIECEWISE_POLY_INTERSECTION_INVENTORY_MISMATCH')
        frozen_refs={row.get('id'):row for row in features.get('referenceCurves',[]) if isinstance(row,dict)}
        for ref in refs:
            ref_id=ref['id'];tolerance=S.Float('1e-40',60)
            try:roots=_pp_ref_crossings(pieces,intervals,(lo,hi,states),ref)
            except ValueError as error:
                if 'CONTAINS_A_PIECE' in str(error):errors.append('PIECEWISE_POLY_REFERENCE_CURVE_CONTAINS_A_PIECE');roots=[]
                else:raise
            claimed=sorted((_pp_exact(text.replace(' ','')) for text in ref['claimed']),key=float)
            if len(claimed)!=len(roots) or any(abs(S.N(c,60)-r)>tolerance for c,r in zip(claimed,roots)):errors.append('PIECEWISE_POLY_INTERSECTION_CLAIM_MISMATCH:'+ref_id)
            heights=[float(_pp_ref_value(ref,r)) for r in roots]
            keys=[next((p['id'] for p in required if abs(p['x']-float(r))<=1e-9*max(1,abs(float(r))) and abs(p['y']-h)<=1e-9*max(1,abs(h))),None) for r,h in zip(roots,heights)]
            frozen=claimed_curves.get(ref_id) or {}
            if len(frozen.get('points',[]))!=len(roots) or any(abs(q.get('xValue',math.nan)-float(r))>1e-9*max(1,abs(float(r))) or abs(q.get('yValue',math.nan)-h)>1e-9*max(1,abs(h)) or q.get('keyPoint')!=key for q,r,h,key in zip(frozen.get('points',[]),roots,heights,keys)):errors.append('PIECEWISE_POLY_INTERSECTION_INVENTORY_MISMATCH:'+ref_id)
            frozen_draw=frozen_refs.get(ref_id)
            if ref['kind']=='quadratic':
                try:inventory_same=frozen_draw is not None and len(frozen_draw.get('coefficients',[]))==3 and all(_pp_same(_pp_exact(str(v).replace(' ','')),ref['pieces'][0].nth(i)) for i,v in enumerate(frozen_draw.get('coefficients',[])))
                except ValueError:inventory_same=False
            else:
                # The frozen draught of a piecewise reference is its own pieces, draw intervals, corners, extrema and source ends.
                # A reference piece entirely outside the drawn window is not frozen; the drawn branches are checked below.
                inventory_same=isinstance(frozen_draw,dict) and isinstance(frozen_draw.get('pieces'),list) and 1<=len(frozen_draw['pieces'])<=len(ref['pieces'])
                if inventory_same:
                    for frozen_piece,poly,(a,b) in zip(frozen_draw['pieces'],ref['pieces'],ref['intervals']):
                        try:
                            coefficients_same=all(_pp_same(_pp_exact(str(v).replace(' ','')),poly.nth(i)) for i,v in enumerate(frozen_piece.get('coefficients',[])))
                        except (ValueError,AttributeError):coefficients_same=False
                        if not coefficients_same or not isinstance(frozen_piece.get('drawInterval'),list):inventory_same=False;break
                    if inventory_same:
                        frozen_corners=frozen_draw.get('corners') or []
                        inventory_same=len(frozen_corners)==len(ref['corners']) and all(_pp_same(_pp_exact(c['x'].replace(' ','')),at) and _pp_same(_pp_exact(c['y'].replace(' ','')),value) for c,(at,value) in zip(frozen_corners,ref['corners']))
                    if inventory_same:
                        frozen_extrema=frozen_draw.get('extrema') or []
                        inventory_same=len(frozen_extrema)==len(ref['extrema']) and all(_pp_same(_pp_exact(e['x'].replace(' ','')),at) and _pp_same(_pp_exact(e['y'].replace(' ','')),value) and e.get('kind')==kind for e,(at,value,kind) in zip(frozen_extrema,ref['extrema']))
                    if inventory_same:
                        expected_source=ref['source']
                        frozen_source=frozen_draw.get('sourceInterval')
                        if expected_source[0] is None:inventory_same=frozen_source is None
                        else:inventory_same=isinstance(frozen_source,dict) and _pp_same(_pp_exact(frozen_source['lo'].replace(' ','')),expected_source[0]) and _pp_same(_pp_exact(frozen_source['hi'].replace(' ','')),expected_source[1]) and frozen_source.get('startState')==expected_source[2][0] and frozen_source.get('endState')==expected_source[2][1]
            if not inventory_same:errors.append('PIECEWISE_POLY_REFERENCE_CURVE_INVENTORY_MISMATCH:'+ref_id)
            curve_rows.append((ref_id,ref,[float(r) for r in roots],keys,heights))
        # The drawn window: each piece on its own interval cut to the draw domain; outer arms of an all-real source go past every key point.
        domain=plan.get('domain');draw_rows=features.get('pieces',[])
        if not isinstance(domain,list) or len(domain)!=2 or not domain[0]<domain[1] or len(draw_rows)!=len(pieces):raise ValueError('PIECEWISE_POLY_DRAW_DOMAIN_INVALID')
        expected_draw=[[domain[0] if a is None else float(a),domain[1] if b is None else float(b)] for a,b in intervals]
        if [row.get('drawInterval') for row in draw_rows]!=expected_draw:errors.append('PIECEWISE_POLY_DRAW_INTERVAL_MISMATCH')
        if lo is not None and domain!=[float(lo),float(hi)]:errors.append('PIECEWISE_POLY_DRAW_DOMAIN_CHANGED')
        if plan.get('equalUnits') is not True:errors.append('EQUAL_UNIT_DECLARATION_MISSING')
        errors.extend(axis_ratio_errors(plan,transform))
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not isinstance(v,(int,float)) or not math.isfinite(v) for v in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        sx,sy,display=transform['sx'],transform['sy'],transform['displayScale'];x_tol=.35/(sx*display);y_tol=.35/(sy*display)
        key_x=[float(fx) for fx,_,_ in corners_exact+extrema_exact]+[p['x'] for p in required]+[v for _,_,xs,_,_,_ in expected_rows for v in xs]+[v for _,_,xs,_,_ in curve_rows for v in xs]+[float(fx) for fx,_,_ in ref_vertices]+[float(at) for ref in refs if ref['source'][0] is not None and ref['kind']=='piecewise' for at in (ref['source'][0],ref['source'][1])]
        if lo is None and key_x and (min(key_x)-domain[0])*sx*display<8 or lo is None and key_x and (domain[1]-max(key_x))*sx*display<8:errors.append('PIECEWISE_POLY_ARM_TOO_SHORT')
        root=ET.fromstring(svg);xmin,xmax,ymin,ymax=plan['viewport']
        frame_edges={}
        if outer_arms=='FRAME_EDGE':
            for side,index,key_x_value,edge_x in (
                    ('LEFT',0,min(key_x,default=0.0),xmin),
                    ('RIGHT',-1,max(key_x,default=0.0),xmax)):
                expected_end=_pp_expected_frame_edge(pieces[index],key_x_value,edge_x,ymin,ymax)
                frame_edges[side]=expected_end
                if abs(domain[index]-expected_end[0])>x_tol:
                    errors.append('PIECEWISE_POLY_FRAME_EDGE_DOMAIN_MISMATCH:'+side)
            if any(node.get('data-role')=='interval-endpoint' or (node.get('id') or '').startswith('interval-endpoint-') for node in root.iter()):
                errors.append('PIECEWISE_POLY_FRAME_EDGE_ENDPOINT_MARKER')
        to_model=lambda px,py:((px-transform['originX'])/sx,(transform['originY']-py)/sy)
        curves=[node for node in root.iter() if node.tag.split('}')[-1]=='polyline' and node.get('data-role')=='curve']
        by_piece={};by_ref={}
        for node in curves:(by_ref if (node.get('data-branch') or '').startswith('REF_') else by_piece).setdefault(node.get('data-branch'),[]).append(node)
        if sorted(by_piece)!=sorted('PIECE_'+str(i) for i in range(1,len(pieces)+1)) or any(len(nodes)!=1 for nodes in by_piece.values()):errors.append('PIECEWISE_POLY_PIECE_PRIMITIVE_INVENTORY_MISMATCH')
        coverage=[]
        for index,(poly,(start,end)) in enumerate(zip(pieces,expected_draw),1):
            nodes=by_piece.get('PIECE_'+str(index))
            if not nodes:continue
            values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',nodes[0].get('points',''))]
            if len(values)<4 or len(values)%2:errors.append('PIECEWISE_POLY_CURVE_POINTS_INVALID');continue
            points=[to_model(values[i],values[i+1]) for i in range(0,len(values),2)]
            if any(b[0]<=a[0] for a,b in zip(points,points[1:])):errors.append('PIECEWISE_POLY_PIECE_NOT_INCREASING_X:'+str(index))
            if abs(points[0][0]-start)>x_tol or abs(points[-1][0]-end)>x_tol:errors.append('PIECEWISE_POLY_PIECE_COVERAGE_FAIL:'+str(index))
            for side,edge_index,actual in (('LEFT',1,points[0]),('RIGHT',len(pieces),points[-1])):
                if side in frame_edges and index==edge_index:
                    ex,ey=frame_edges[side]
                    if math.hypot((actual[0]-ex)*sx,(actual[1]-ey)*sy)*display>.35:
                        errors.append('PIECEWISE_POLY_FRAME_EDGE_MISSING:'+side)
            if any(px<start-x_tol or px>end+x_tol for px,_ in points):errors.append('PIECEWISE_POLY_PIECE_CROSSES_ITS_INTERVAL:'+str(index))
            worst=0.0
            evaluate=lambda value:_pp_eval_poly(poly,value)
            for (ax,ay),(bx,by) in zip(points,points[1:]):
                bound=(max(abs(ay-evaluate(ax)),abs(by-evaluate(bx)))+_pp_second_bound(poly,ax,bx)*(bx-ax)**2/8)*sy*display
                worst=max(worst,bound)
            for px,py in points:
                if not (xmin-x_tol<=px<=xmax+x_tol and ymin-y_tol<=py<=ymax+y_tol):errors.append('PIECEWISE_POLY_CURVE_OUTSIDE_VIEW:'+str(index));break
            if worst>.35:errors.append('PIECEWISE_POLY_CURVE_INTERIOR_BOUND_FAIL:'+str(index))
            coverage.append({'piece':index,'interval':[start,end],'points':len(points),'maxErrorCssPx':worst})
        # Every reference piece is drawn only on its own interval clipped to the drawn window, under the id scheme the producer uses.
        expected_ref_draws=[]
        for ref in refs:
            rows=[]
            for poly,(a,b) in zip(ref['pieces'],ref['intervals']):
                start=domain[0] if a is None else max(domain[0],float(a));end=domain[1] if b is None else min(domain[1],float(b))
                if end-start<=1e-9:continue
                rows.append((poly,start,end))
            expected_ref_draws.append((ref,rows))
        expected_branches=[]
        for ref,rows in expected_ref_draws:
            if not rows:continue
            for index,(_,start,end) in enumerate(rows,1):
                branch='REF_'+ref['id'] if len(rows)==1 else 'REF_'+ref['id']+'_'+str(index)
                expected_branches.append((branch,rows[index-1]))
        if sorted(by_ref)!=sorted(branch for branch,_ in expected_branches) or any(len(nodes)!=1 for nodes in by_ref.values()):errors.append('PIECEWISE_POLY_REFERENCE_CURVE_PRIMITIVE_MISSING')
        for branch,(refpoly,start,end) in expected_branches:
            nodes=by_ref.get(branch)
            if not nodes:continue
            ref_id=branch[4:]
            values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',nodes[0].get('points',''))]
            if len(values)<4 or len(values)%2:errors.append('PIECEWISE_POLY_CURVE_POINTS_INVALID');continue
            points=[to_model(values[i],values[i+1]) for i in range(0,len(values),2)]
            if any(b[0]<=a[0] for a,b in zip(points,points[1:])):errors.append('PIECEWISE_POLY_PIECE_NOT_INCREASING_X:'+ref_id)
            if abs(points[0][0]-start)>x_tol or abs(points[-1][0]-end)>x_tol:errors.append('PIECEWISE_POLY_REFERENCE_CURVE_COVERAGE_FAIL:'+ref_id)
            if any(px<start-x_tol or px>end+x_tol for px,_ in points):errors.append('PIECEWISE_POLY_REFERENCE_PIECE_CROSSES_ITS_INTERVAL:'+ref_id)
            worst=0.0
            evaluate=lambda value,refpoly=refpoly:_pp_eval_poly(refpoly,value)
            for (ax,ay),(bx,by) in zip(points,points[1:]):
                worst=max(worst,(max(abs(ay-evaluate(ax)),abs(by-evaluate(bx)))+_pp_second_bound(refpoly,ax,bx)*(bx-ax)**2/8)*sy*display)
            for px,py in points:
                if not (xmin-x_tol<=px<=xmax+x_tol and ymin-y_tol<=py<=ymax+y_tol):errors.append('PIECEWISE_POLY_CURVE_OUTSIDE_VIEW:'+ref_id);break
            if worst>.35:errors.append('PIECEWISE_POLY_CURVE_INTERIOR_BOUND_FAIL:'+ref_id)
        circles={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle'}
        def dot_at(node_id,wx,wy,role='point'):
            node=circles.get(node_id)
            if node is None or node.get('data-role')!=role:return False
            mx,my=to_model(float(node.get('cx')),float(node.get('cy')))
            return abs(mx-wx)<=x_tol and abs(my-wy)<=y_tol
        # coordinateBand.hide (G6c): a hidden required point keeps its dot at the exact place (checked below like any key point) but has no coordinate text in the band or beside it.
        band_hidden=set(plan['coordinateBand']['hide']) if isinstance(plan.get('coordinateBand'),dict) and isinstance(plan['coordinateBand'].get('hide'),list) else set()
        for index,point in enumerate(required,1):
            if point.get('marker')=='NONE':
                # marker NONE (G12-1): the key point is part of the claims but is not drawn: no dot, no name, no coordinates under its id
                if any((node.get('id') or '')=='required-point-'+str(index) or (node.get('id') or '').startswith('required-point-'+str(index)+'-') for node in root.iter()):errors.append('PIECEWISE_POLY_KEY_POINT_MARKER_SHOWN:'+str(point.get('id')))
                continue
            if not dot_at('required-point-'+str(index),point['x'],point['y']):errors.append('PIECEWISE_POLY_KEY_POINT_DOT_MISSING:'+str(point.get('id')))
            if point.get('id') in band_hidden and any((node.get('id') or '').startswith('required-point-'+str(index)+'-coordinate') for node in root.iter()):errors.append('COORDINATE_BAND_HIDDEN_POINT_SHOWN:'+str(point.get('id')))
        for line_id,level,xs,keys,m,heights in expected_rows:
            node=next((n for n in root.iter() if n.tag.split('}')[-1]=='line' and n.get('id')=='line-'+str(line_id)),None)
            if node is None:errors.append('PIECEWISE_POLY_REFERENCE_LINE_MISSING:'+str(line_id));continue
            (ax,ay),(bx,by)=to_model(float(node.get('x1')),float(node.get('y1'))),to_model(float(node.get('x2')),float(node.get('y2')))
            if m==0:
                if abs(ay-level)>y_tol or abs(by-level)>y_tol or min(ax,bx)>domain[0]+x_tol or max(ax,bx)<domain[1]-x_tol:errors.append('PIECEWISE_POLY_REFERENCE_LINE_POSITION_MISMATCH:'+str(line_id))
            else:
                # A slanted line is clipped by the view: both ends lie on y=m*x+c, the segment is long enough to read and it reaches every crossing.
                if abs(m*ax+level-ay)>y_tol+abs(m)*x_tol or abs(m*bx+level-by)>y_tol+abs(m)*x_tol or math.hypot((bx-ax)*sx*display,(by-ay)*sy*display)<40 or xs and (min(ax,bx)>min(xs)+x_tol or max(ax,bx)<max(xs)-x_tol):errors.append('PIECEWISE_POLY_REFERENCE_LINE_POSITION_MISMATCH:'+str(line_id))
            dots=[node_id for node_id in circles if node_id.startswith('intersection-'+str(line_id)+'-')]
            if len(dots)!=sum(key is None for key in keys):errors.append('PIECEWISE_POLY_INTERSECTION_DOT_COUNT_MISMATCH:'+str(line_id))
            for k,(value,key,height) in enumerate(zip(xs,keys,heights),1):
                if key is None and not dot_at('intersection-'+str(line_id)+'-'+str(k),value,height):errors.append('PIECEWISE_POLY_INTERSECTION_DOT_MISSING:'+str(line_id)+'-'+str(k))
        for ref_id,_,xs,keys,heights in curve_rows:
            dots=[node_id for node_id in circles if node_id.startswith('intersection-'+ref_id+'-')]
            if len(dots)!=sum(key is None for key in keys):errors.append('PIECEWISE_POLY_INTERSECTION_DOT_COUNT_MISMATCH:'+ref_id)
            for k,(value,key,height) in enumerate(zip(xs,keys,heights),1):
                if key is None and not dot_at('intersection-'+ref_id+'-'+str(k),value,height):errors.append('PIECEWISE_POLY_INTERSECTION_DOT_MISSING:'+ref_id+'-'+str(k))
        if lo is not None:
            ends=[(float(lo),float(pieces[0].eval(rational(lo))),states[0],'start'),(float(hi),float(pieces[-1].eval(rational(hi))),states[1],'end')]
            for wx,wy,state,side in ends:
                node=circles.get('interval-endpoint-'+side)
                if node is None or not dot_at('interval-endpoint-'+side,wx,wy,'interval-endpoint') or node.get('fill') not in INTERVAL_STATE_FILLS[state]:errors.append('PIECEWISE_POLY_INTERVAL_END_MARKER_MISMATCH:'+side)
        # A piecewise reference curve's own domain ends are hollow (OPEN) or filled (CLOSED) dots.
        for ref,rows in expected_ref_draws:
            source=ref['source']
            if source[0] is None:continue
            for side,state,at in (('start',source[2][0],source[0]),('end',source[2][1],source[1])):
                value=_pp_ref_boundary_value(ref,at)
                node=circles.get('ref-endpoint-'+ref['id']+'-'+side)
                if node is None or node.get('data-role')!='reference-endpoint' or not dot_at('ref-endpoint-'+ref['id']+'-'+side,float(at),float(value),'reference-endpoint') or node.get('fill') not in INTERVAL_STATE_FILLS[state]:errors.append('PIECEWISE_POLY_REFERENCE_ENDPOINT_MARKER_MISMATCH:'+ref['id']+'-'+side)
        # Shaded regions: rebuild each band from the plan's exact fields and read the final fill path back.
        region_errors,region_observations=graph_region_audit(plan,svg,transform,pieces,intervals,refs,features,root)
        errors.extend(region_errors)
        # Marks closer than one CSS pixel cannot be told apart at this size.
        marks=[]
        for mark in sorted(set([(float(fx),float(fy)) for fx,fy,_ in corners_exact+extrema_exact]+[(v,h) for _,_,xs,_,_,heights in expected_rows for v,h in zip(xs,heights)]+[(v,h) for _,_,xs,_,heights in curve_rows for v,h in zip(xs,heights)]+[(float(a),float(b)) for a,b,_ in ref_vertices])):
            if not any(abs(mark[0]-m[0])<=1e-9*max(1,abs(m[0])) and abs(mark[1]-m[1])<=1e-9*max(1,abs(m[1])) for m in marks):marks.append(mark)
        if any(math.hypot((a[0]-b[0])*sx*display,(a[1]-b[1])*sy*display)<1 for i,a in enumerate(marks) for b in marks[i+1:]):unsupported.append('PIECEWISE_POLY_FEATURES_BELOW_DISPLAY_RESOLUTION')
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'corners':corners,'extrema':extrema,'intersections':[{'lineId':i,**({'slope':m,'intercept':l} if m else {'y':l}),'x':xs,'keyPoints':keys} for i,l,xs,keys,m,_ in expected_rows],'coverage':coverage,'topology':{'pieces':len(pieces),'continuity':'CONTINUOUS' if not any(e.startswith('PIECEWISE_POLY_DISCONTINUOUS') for e in errors) else 'BROKEN'},'regions':region_observations,'policy':'PIECEWISE_POLYNOMIAL_OVERVIEW_v1','mathMethod':'EXACT_RATIONAL_PIECES_AND_SYMPY_SURD_CROSSINGS'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,ET.ParseError) as error:
        return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'PIECEWISE_POLY_SOURCE_OR_SVG_SCHEMA_INVALID']}

def _trig_interval_expected(plan):
    """The source fields of an interval trigonometric plan, read again by SymPy: the curve expression, the interval, and every crossing with each reference line.
    Crossings are found without the engine's closed form: the gap curve and its derivative are evaluated at 40 digits (mpmath) and refined by bisection on every
    sign change of the gap, and a root of the derivative where the gap vanishes is a touching (double) crossing."""
    import mpmath
    function=plan.get('function')
    if function not in {'SIN','COS'}:raise ValueError('UNSUPPORTED_TRIGONOMETRIC_FUNCTION')
    a,k,c=(_piecewise_rational(value,'INVALID_TRIGONOMETRIC_COEFFICIENT') for value in plan.get('coefficients'));phase=_piecewise_rational(plan.get('phasePi'),'INVALID_TRIGONOMETRIC_PHASE')
    source=plan.get('sourceDomain')
    if not isinstance(source,dict) or source.get('kind')!='INTERVAL_PI' or set(source)-{'kind','rangePi','states'} or not isinstance(source.get('rangePi'),list) or len(source['rangePi'])!=2:raise ValueError('TRIGONOMETRIC_SOURCE_DOMAIN_UNSUPPORTED')
    lo,hi=(_piecewise_rational(value,'INVALID_TRIG_INTERVAL') for value in source['rangePi']);states=source.get('states',['CLOSED','CLOSED'])
    if not lo<hi or not isinstance(states,list) or len(states)!=2 or any(state not in INTERVAL_STATE_FILLS for state in states):raise ValueError('INVALID_TRIG_INTERVAL')
    if a==0 or k==0:raise ValueError('TRIGONOMETRIC_NONZERO_SCALE_AND_RATE_REQUIRED')
    periods=(hi-lo)*abs(k)/2
    if periods<Fraction(1,4) or periods>12:raise ValueError('TRIG_INTERVAL_PERIOD_COUNT_UNSUPPORTED')
    trig=S.sin if function=='SIN' else S.cos
    rat=lambda value:S.Rational(value.numerator,value.denominator)
    expression=rat(a)*trig(rat(k)*x+rat(phase)*S.pi)+rat(c)
    x0=rat(lo)*S.pi;x1=rat(hi)*S.pi
    mpmath.mp.dps=40
    lo_f,hi_f=mpmath.mpf(str(x0.evalf(45))),mpmath.mpf(str(x1.evalf(45)))
    def refine(fn,left,right):
        fl=fn(left)
        for _ in range(140):
            mid=(left+right)/2;fm=fn(mid)
            if fl*fm<=0:right=mid
            else:left,fl=mid,fm
        return (left+right)/2
    lines=[]
    for row in plan.get('referenceLines') or []:
        if not isinstance(row,dict) or not isinstance(row.get('id'),str):raise ValueError('TRIG_REFERENCE_LINES_INVALID')
        if 'y' in row:slope=Fraction(0);intercept=_piecewise_rational(row['y'],'TRIG_LINE_COEFFICIENT_INVALID:'+row['id'])
        else:slope=_piecewise_rational(row.get('slope'),'TRIG_LINE_COEFFICIENT_INVALID:'+row['id']);intercept=_piecewise_rational(row.get('intercept'),'TRIG_LINE_COEFFICIENT_INVALID:'+row['id'])
        gap=expression-(rat(slope)*x+rat(intercept))
        g=S.lambdify(x,gap,'mpmath');dg=S.lambdify(x,S.diff(gap,x),'mpmath')
        steps=max(4000,int(800*float(hi-lo)))
        grid=[lo_f+(hi_f-lo_f)*i/steps for i in range(steps+1)]
        values=[g(t) for t in grid];slopes=[dg(t) for t in grid];roots=[]
        for i in range(steps):
            if values[i]==0:roots.append(grid[i])
            elif values[i]*values[i+1]<0:roots.append(refine(g,grid[i],grid[i+1]))
        if values[-1]==0:roots.append(grid[-1])
        for i in range(steps):
            if slopes[i]*slopes[i+1]<0:
                critical=refine(dg,grid[i],grid[i+1])
                if abs(g(critical))<mpmath.mpf(10)**-25:roots.append(critical)
        unique=[]
        for r in sorted(roots):
            if not unique or abs(r-unique[-1])>mpmath.mpf(10)**-12:unique.append(r)
        eps=mpmath.mpf(10)**-12
        kept=[r for r in unique if (r>lo_f+eps if states[0]=='OPEN' else r>=lo_f-eps) and (r<hi_f-eps if states[1]=='OPEN' else r<=hi_f+eps)]
        lines.append({'id':row['id'],'kind':'HORIZONTAL' if 'y' in row else 'SLANTED','slope':slope,'intercept':intercept,'claim':row.get('intersectionCount'),'x':[float(r) for r in kept]})
    f=S.lambdify(x,expression,'mpmath')
    return {'function':function,'a':a,'k':k,'c':c,'phase':phase,'lo':lo,'hi':hi,'states':states,'x0':float(x0),'x1':float(x1),'f':f,'lines':lines,'endY':[float(f(lo_f)),float(f(hi_f))]}

def trigonometric_interval_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        import mpmath
        want=_trig_interval_expected(plan);features=plan.get('trigIntervalFeatures');policy=plan.get('trigIntervalPolicy')
        if plan.get('overviewPolicy')!='TRIGONOMETRIC_INTERVAL_OVERVIEW_v1':errors.append('TRIG_OVERVIEW_POLICY_REQUIRED')
        if not isinstance(features,dict) or features.get('schemaVersion')!='TRIGONOMETRIC_INTERVAL_FEATURES_v1' or not isinstance(policy,dict) or policy.get('schemaVersion')!='TRIGONOMETRIC_INTERVAL_POLICY_v1':raise ValueError('TRIG_FEATURE_INVENTORY_REQUIRED')
        head={'schemaVersion':'TRIGONOMETRIC_INTERVAL_FEATURES_v1','function':want['function'],'phasePi':str(want['phase']),'periodPiMultiple':str(Fraction(2,1)/abs(want['k'])),'amplitude':str(want['a']),'midline':str(want['c']),'sourceInterval':{'loPi':str(want['lo']),'hiPi':str(want['hi']),'states':want['states']}}
        if {key:value for key,value in features.items() if key!='lines'}!=head:errors.append('TRIG_FEATURE_INVENTORY_MISMATCH')
        domain=plan.get('domain')
        if not isinstance(domain,list) or len(domain)!=2 or any(abs(actual-expected)>1e-9*max(1.0,abs(expected)) for actual,expected in zip(domain,[want['x0'],want['x1']])):errors.append('TRIG_DRAW_WINDOW_MISMATCH')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root=ET.fromstring(svg);points,point_errors=_observed_svg_points(root,transform);errors.extend(point_errors)
        if not points:return {'status':'FAIL','errors':sorted(set(errors+['TRIG_FINAL_CURVE_MISSING']))}
        xscale=transform['sx']*transform['displayScale'];yscale=transform['sy']*transform['displayScale'];x_tol=.35/max(1e-12,xscale)
        points=sorted(points,key=lambda point:point[0])
        if abs(points[0][0]-want['x0'])>x_tol or abs(points[-1][0]-want['x1'])>x_tol:errors.append('TRIG_DRAW_DOMAIN_COVERAGE_FAIL')
        for px,py in points:
            if not want['x0']-x_tol<=px<=want['x1']+x_tol:errors.append('TRIG_CURVE_OUTSIDE_INTERVAL');break
            if abs(py-float(want['f'](mpmath.mpf(px))))*yscale>.35:errors.append('TRIG_WRONG_FUNCTION_CURVE');break
        span=(want['x1']-want['x0'])*xscale;amplitude=abs(float(want['a']))*yscale
        if span<policy['minimumPeriodSpanCssPx']:unsupported.append('TRIG_PERIOD_BELOW_PROFILE_FLOOR')
        if amplitude<policy['minimumAmplitudeCssPx']:unsupported.append('TRIG_AMPLITUDE_BELOW_PROFILE_FLOOR')
        circles={n.get('id'):n for n in root.iter() if n.tag.split('}')[-1]=='circle'};line_nodes={n.get('id'):n for n in root.iter() if n.tag.split('}')[-1]=='line'}
        def read_circle(node_id):
            node=circles.get(node_id)
            if node is None:return None
            try:return ((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy'],node)
            except (TypeError,ValueError):return None
        for side,(wx,wy),state in zip(('start','end'),((want['x0'],want['endY'][0]),(want['x1'],want['endY'][1])),want['states']):
            got=read_circle('interval-endpoint-'+side)
            if got is None or abs(got[0]-wx)*xscale>.35 or abs(got[1]-wy)*yscale>.35 or got[2].get('fill') not in INTERVAL_STATE_FILLS[state]:errors.append('TRIG_INTERVAL_END_MARKER_MISMATCH:'+side)
        frozen=features.get('lines');frozen_ids=[row.get('id') for row in frozen] if isinstance(frozen,list) else None
        if frozen_ids!=[row['id'] for row in want['lines']]:errors.append('TRIG_LINE_INVENTORY_MISMATCH')
        detail=[];all_marks=[]
        for index,row in enumerate(want['lines']):
            xs=row['x'];count=len(xs)
            if row['claim']!=count:errors.append('TRIG_LINE_INTERSECTION_COUNT_MISMATCH:'+row['id']+':observer finds '+str(count)+' intersection(s)')
            slope,intercept=float(row['slope']),float(row['intercept']);ys=[slope*t+intercept for t in xs]
            if isinstance(frozen,list) and index<len(frozen) and frozen[index].get('id')==row['id']:
                got=frozen[index].get('intersections')
                if not isinstance(got,list) or len(got)!=count or any(abs(g['x']-t)>1e-6*max(1.0,abs(t)) or abs(g['y']-v)>1e-6*max(1.0,abs(v)) for g,t,v in zip(got,xs,ys)):errors.append('TRIG_LINE_INTERSECTION_INVENTORY_MISMATCH:'+row['id'])
                if frozen[index].get('slope')!=str(row['slope']) or frozen[index].get('intercept')!=str(row['intercept']) or frozen[index].get('kind')!=row['kind']:errors.append('TRIG_LINE_INVENTORY_MISMATCH')
            node=line_nodes.get('line-'+row['id'])
            if node is None:errors.append('TRIG_LINE_MISSING:'+row['id'])
            else:
                try:
                    p1=((float(node.get('x1'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y1')))/transform['sy']);p2=((float(node.get('x2'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y2')))/transform['sy'])
                    if any(abs(p[1]-(slope*p[0]+intercept))*yscale>.35 for p in (p1,p2)):errors.append('TRIG_LINE_POSITION_MISMATCH:'+row['id'])
                    if xs and not (min(p1[0],p2[0])<=min(xs)+x_tol and max(p1[0],p2[0])>=max(xs)-x_tol):errors.append('TRIG_LINE_DOES_NOT_SPAN_CROSSINGS:'+row['id'])
                except (TypeError,ValueError):errors.append('TRIG_LINE_INVALID:'+row['id'])
            dots=[node_id for node_id in circles if node_id and node_id.startswith('intersection-'+row['id']+'-')]
            if len(dots)!=count:errors.append('TRIG_INTERSECTION_DOT_COUNT_MISMATCH:'+row['id'])
            for k,(tx,ty) in enumerate(zip(xs,ys),1):
                got=read_circle('intersection-'+row['id']+'-'+str(k))
                if got is None or abs(got[0]-tx)*xscale>.35 or abs(got[1]-ty)*yscale>.35:errors.append('TRIG_INTERSECTION_DOT_MISSING:'+row['id']+'-'+str(k))
            all_marks.extend(zip(xs,ys));detail.append({'id':row['id'],'kind':row['kind'],'crossings':count,'x':xs})
        if any(math.hypot((p[0]-q[0])*xscale,(p[1]-q[1])*yscale)<policy['minimumFeatureSeparationCssPx'] for i,p in enumerate(all_marks) for q in all_marks[i+1:]):unsupported.append('TRIG_INTERSECTIONS_BELOW_PROFILE_FLOOR')
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':head,'lines':detail,'curvePoints':len(points),'mathMethod':'SYMPY_EXACT_EXPRESSION_AND_MPMATH_40_DIGIT_ROOT_SCAN_OF_THE_GAP_AND_ITS_DERIVATIVE'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError,ET.ParseError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'TRIGONOMETRIC_SOURCE_SCHEMA_INVALID']}

def _pd_pieces(plan):
    """The pieces read again from the plan's own fields (pieces or a step block), exact and ordered."""
    if ('pieces' in plan)==('step' in plan):raise ValueError('PIECEWISE_DISCONTINUOUS_SOURCE_INVALID')
    if 'step' in plan:
        step=plan['step']
        if not isinstance(step,dict) or set(step)!={'values','xFrom','xTo'}:raise ValueError('STEP_INTERVAL_INVALID')
        values=step['values']
        if not isinstance(values,list) or not 1<=len(values)<=6:raise ValueError('STEP_INTERVAL_INVALID')
        x_from=_pp_rational(step['xFrom']);x_to=_pp_rational(step['xTo'])
        if not x_from<x_to:raise ValueError('STEP_INTERVAL_INVALID')
        heights=[_pp_coeff(value) for value in values]
        width=S.Rational(x_to-x_from,len(heights))
        return [{'coefficients':[height,S.Integer(0),S.Integer(0)],'a':S.Rational(x_from+index*width),'b':S.Rational(x_from+(index+1)*width),'start':'CLOSED','end':'CLOSED' if index==len(heights)-1 else 'OPEN'} for index,height in enumerate(heights)]
    raw=plan['pieces']
    if not isinstance(raw,list) or not 1<=len(raw)<=12:raise ValueError('PIECEWISE_TOO_MANY_PIECES')
    pieces=[]
    for entry in raw:
        if isinstance(entry,dict) and entry.get('kind')=='ARC':
            pieces.append(_pd_arc_read(entry));continue
        if not isinstance(entry,dict) or set(entry)-{'coefficients','domain','start','end'} or 'coefficients' not in entry or 'domain' not in entry:raise ValueError('PIECEWISE_DISCONTINUOUS_SOURCE_INVALID')
        values=entry['coefficients']
        if not isinstance(values,list) or not 1<=len(values)<=3:raise ValueError('PIECEWISE_DISCONTINUOUS_SOURCE_INVALID')
        coefficients=[_pp_coeff(value) for value in values]+[S.Integer(0)]*(3-len(values))
        domain=entry['domain']
        if not isinstance(domain,list) or len(domain)!=2:raise ValueError('PIECEWISE_DISCONTINUOUS_SOURCE_INVALID')
        a=None if domain[0] is None else _pp_coeff(domain[0]);b=None if domain[1] is None else _pp_coeff(domain[1])
        if a is not None and b is not None and not a<b:raise ValueError('PIECEWISE_DISCONTINUOUS_SOURCE_INVALID')
        start=entry.get('start','CLOSED');end=entry.get('end','CLOSED')
        if start not in INTERVAL_STATE_FILLS or end not in INTERVAL_STATE_FILLS:raise ValueError('PIECEWISE_ENDPOINT_STATE_INVALID')
        if a is None and start=='OPEN' or b is None and end=='OPEN':raise ValueError('PIECEWISE_ENDPOINT_STATE_INVALID')
        pieces.append({'coefficients':coefficients,'a':a,'b':b,'start':start,'end':end})
    for index,piece in enumerate(pieces):
        if piece['a'] is None and index!=0 or piece['b'] is None and index!=len(pieces)-1:raise ValueError('PIECEWISE_DISCONTINUOUS_SOURCE_INVALID')
    for previous,current in zip(pieces,pieces[1:]):
        if previous['b'] is None or current['a'] is None:raise ValueError('PIECEWISE_DISCONTINUOUS_SOURCE_INVALID')
        if previous['b']>current['a']:raise ValueError('PIECEWISE_DOMAIN_OVERLAP')
    return pieces

def _pd_arc_read(entry):
    """An ARC piece read again from the plan: y=cy+-sqrt(r2-(x-cx)^2) on fromX..toX, UPPER or LOWER half of the circle, exact."""
    if set(entry)-{'kind','center','radiusSquared','fromX','toX','branch','leftClosed','rightClosed'} or not {'center','radiusSquared','fromX','toX','branch'}<=set(entry):raise ValueError('PIECEWISE_ARC_INVALID')
    center=entry['center']
    if not isinstance(center,list) or len(center)!=2 or entry['branch'] not in ('UPPER','LOWER'):raise ValueError('PIECEWISE_ARC_INVALID')
    cx=_pp_coeff(str(center[0]));cy=_pp_coeff(str(center[1]));r2=_pp_coeff(str(entry['radiusSquared']));a=_pp_coeff(str(entry['fromX']));b=_pp_coeff(str(entry['toX']))
    if not r2>0 or not a<b:raise ValueError('PIECEWISE_ARC_INVALID')
    for flag in ('leftClosed','rightClosed'):
        if flag in entry and not isinstance(entry[flag],bool):raise ValueError('PIECEWISE_ARC_INVALID')
    if any(S.N(r2-(value-cx)**2,60)<-S.Float('1e-40',60) for value in (a,b)):raise ValueError('PIECEWISE_ARC_OUT_OF_DOMAIN')
    return {'kind':'ARC','coefficients':[S.Integer(0)]*3,'a':a,'b':b,'start':'CLOSED' if entry.get('leftClosed',True) else 'OPEN','end':'CLOSED' if entry.get('rightClosed',True) else 'OPEN','arc':{'cx':cx,'cy':cy,'r2':r2,'sign':1 if entry['branch']=='UPPER' else -1}}

def _pd_defines(piece,value):
    tolerance=S.Float('1e-40',60);a,b=piece['a'],piece['b']
    if a is not None and (value<S.N(a,60)-tolerance or abs(value-S.N(a,60))<tolerance and piece['start']=='OPEN'):return False
    if b is not None and (value>S.N(b,60)+tolerance or abs(value-S.N(b,60))<tolerance and piece['end']=='OPEN'):return False
    return True

def _pd_value(piece,value):
    arc=piece.get('arc')
    if arc is not None:return arc['cy']+arc['sign']*S.sqrt(arc['r2']-(value-arc['cx'])**2)
    poly=S.Poly(sum(coefficient*x**index for index,coefficient in enumerate(piece['coefficients'])),x)
    return poly.eval(value)

def _pd_jumps(plan,pieces):
    raw=plan.get('jumpValues',[])
    if not isinstance(raw,list) or len(raw)>8:raise ValueError('PIECEWISE_DISCONTINUOUS_JUMP_VALUES_INVALID')
    rows=[]
    for entry in raw:
        if not isinstance(entry,dict) or set(entry)!={'x','y'}:raise ValueError('PIECEWISE_DISCONTINUOUS_JUMP_VALUES_INVALID')
        at=_pp_coeff(entry['x']);value=_pp_coeff(entry['y'])
        if any(_pp_same(at,other[0]) for other in rows):raise ValueError('PIECEWISE_VALUE_CONFLICT')
        rows.append((at,value))
    for at,value in rows:
        for piece in pieces:
            if _pd_defines(piece,at) and not _pp_same(_pd_value(piece,at),value):raise ValueError('PIECEWISE_VALUE_CONFLICT')
    for previous,current in zip(pieces,pieces[1:]):
        if previous['b'] is None or current['a'] is None or not _pp_same(previous['b'],current['a']):continue
        left,right=previous['end']=='CLOSED',current['start']=='CLOSED'
        if left and right:raise ValueError('PIECEWISE_DOMAIN_OVERLAP')
        declared=[value for at,value in rows if _pp_same(at,current['a'])]
        if not left and not right:
            if not declared:raise ValueError('PIECEWISE_DISCONTINUITY_UNDECLARED')
        elif declared:
            expected=_pd_value(previous if left else current,current['a'])
            if any(not _pp_same(value,expected) for value in declared):raise ValueError('PIECEWISE_VALUE_CONFLICT')
    return rows

def _pd_markers(pieces,jumps):
    rows=[]
    def add(at,value,state):
        for row in rows:
            if _pp_same(row[0],at) and _pp_same(row[1],value):
                if state=='CLOSED':row[2]='CLOSED'
                return
        rows.append([at,value,state])
    for piece in pieces:
        if piece['a'] is not None:add(piece['a'],_pd_value(piece,piece['a']),piece['start'])
        if piece['b'] is not None:add(piece['b'],_pd_value(piece,piece['b']),piece['end'])
    for at,value in jumps:add(at,value,'CLOSED')
    return sorted(rows,key=lambda row:(float(row[0]),float(row[1])))

def _pd_extrema(pieces):
    rows=[]
    for piece in pieces:
        arc=piece.get('arc')
        if arc is not None:
            if piece['a']<arc['cx']<piece['b']:rows.append((arc['cx'],S.radsimp(arc['cy']+arc['sign']*S.sqrt(arc['r2'])),'MAX' if arc['sign']>0 else 'MIN'))
            continue
        poly=S.Poly(sum(coefficient*x**index for index,coefficient in enumerate(piece['coefficients'])),x)
        if poly.degree()!=2:continue
        h=S.radsimp(S.expand(-poly.nth(1)/(2*poly.nth(2))))
        if (piece['a'] is None or h>piece['a']) and (piece['b'] is None or h<piece['b']):rows.append((h,S.radsimp(S.expand(poly.eval(h))),'MAX' if poly.nth(2)<0 else 'MIN'))
    return rows

def _pd_crossings(pieces,level,jumps):
    tolerance=S.Float('1e-40',60);found=[]
    for piece in pieces:
        arc=piece.get('arc')
        if arc is not None:
            dy=level-arc['cy'];rest=arc['r2']-dy**2
            if arc['sign']*dy<0 or S.N(rest,60)<-tolerance:continue
            for root in ([arc['cx']] if abs(S.N(rest,60))<=tolerance else [arc['cx']-S.sqrt(rest),arc['cx']+S.sqrt(rest)]):
                root=S.N(root,60)
                if _pd_defines(piece,root) and not any(abs(root-other)<tolerance for other in found):found.append(root)
            continue
        poly=S.Poly(sum(coefficient*x**index for index,coefficient in enumerate(piece['coefficients'])),x)-S.Poly(level,x)
        roots=_pp_real_roots(poly)
        if roots is None:raise ValueError('PIECEWISE_REFERENCE_LINE_CONTAINS_A_PIECE')
        for root in roots:
            if not _pd_defines(piece,root):continue
            if not any(abs(root-other)<tolerance for other in found):found.append(root)
    for at,value in jumps:
        if _pp_same(value,level) and not any(abs(S.N(at,60)-other)<tolerance for other in found):found.append(S.N(at,60))
    return sorted(found)

def _pd_limit_arrow_errors(plan,pieces,features,root,to_model,sx,sy,display,x_tol,y_tol,prefix=''):
    """limitArrows, recomputed from the raw plan: the piece that reaches `at` from the stated side must approach exactly toY; then the FINAL drawing
    is read back: the arrow (line + head) lies ON that piece, on the stated side, tip short of the approached point, and the two dashed guides run
    from that point to the axes (none when the point is on an axis)."""
    errors=[];raw=plan.get('limitArrows',[])
    if not isinstance(raw,list):return ['PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_INVALID']
    frozen=features.get('limitArrows',[]) if isinstance(features,dict) else []
    nodes={node.get('id'):node for node in root.iter() if node.get('id')}
    drawn=[n for n in nodes if str(n).startswith(prefix+'limit-arrow-') and not str(n).endswith(('-arrow-end','-guide-x','-guide-y'))]
    if len(drawn)!=len(raw) or len(frozen)!=len(raw):errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_COUNT_MISMATCH')
    for index,entry in enumerate(raw,1):
        tag=str(index)
        try:
            at=_pp_coeff(entry['at']);to_y=_pp_coeff(entry['toY']);left=entry['side']=='LEFT'
            if entry['side'] not in ('LEFT','RIGHT'):raise ValueError('side')
        except (ValueError,KeyError,TypeError):errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_INVALID:'+tag);continue
        owner=[piece for piece in pieces if (piece['a'] is None or (S.N(piece['a'],60)<S.N(at,60) if left else S.N(piece['a'],60)<=S.N(at,60))) and (piece['b'] is None or (S.N(at,60)<=S.N(piece['b'],60) if left else S.N(at,60)<S.N(piece['b'],60)))]
        if len(owner)!=1:errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_AT_INVALID:'+tag);continue
        piece=owner[0]
        if not _pp_same(_pd_value(piece,at),to_y):errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_VALUE_MISMATCH:'+tag);continue
        line=nodes.get(prefix+'limit-arrow-'+tag);head=nodes.get(prefix+'limit-arrow-'+tag+'-arrow-end')
        if line is None or head is None or line.tag.split('}')[-1]!='line' or head.tag.split('}')[-1]!='polygon':errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_MISSING:'+tag);continue
        tail=to_model(float(line.get('x1')),float(line.get('y1')));tip=to_model(float(line.get('x2')),float(line.get('y2')))
        a_f,b_f=float(at),float(to_y)
        side=-1 if left else 1
        def on_piece(point):
            if (point[0]-a_f)*side<=0 or (piece['a'] is not None and point[0]<float(piece['a'])-x_tol) or (piece['b'] is not None and point[0]>float(piece['b'])+x_tol):return False
            if piece.get('arc') is not None:
                arc=piece['arc'];return abs(math.hypot(point[0]-float(arc['cx']),point[1]-float(arc['cy']))-math.sqrt(float(arc['r2'])))<=1.5*max(x_tol,y_tol) and arc['sign']*(point[1]-float(arc['cy']))>=-y_tol
            return abs(float(_pd_value(piece,S.Float(point[0],30)))-point[1])<=y_tol+abs(float(S.diff(sum(c*x**k for k,c in enumerate(piece['coefficients'])),x).subs(x,point[0])))*x_tol
        if not on_piece(tail) or not on_piece(tip):errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_OFF_CURVE:'+tag)
        if abs(tail[0]-a_f)<=abs(tip[0]-a_f):errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_DIRECTION:'+tag)
        gap=math.hypot((tip[0]-a_f)*sx*display,(tip[1]-b_f)*sy*display);length=math.hypot((tip[0]-tail[0])*sx*display,(tip[1]-tail[1])*sy*display)
        if not 8<=gap<=24:errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_TIP_GAP:'+tag)
        if length<24:errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_TOO_SHORT:'+tag)
        values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:e-?\d+)?',head.get('points',''))]
        if len(values)!=6 or abs(to_model(values[0],values[1])[0]-tip[0])>x_tol or abs(to_model(values[0],values[1])[1]-tip[1])>y_tol:errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_ARROW_HEAD_MISMATCH:'+tag)
        for axis,end,present in (('x',(a_f,0.0),abs(b_f)>1e-12),('y',(0.0,b_f),abs(a_f)>1e-12)):
            guide=nodes.get('limit-arrow-'+tag+'-guide-'+axis)
            if not present:
                if guide is not None:errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_GUIDE_UNEXPECTED:'+tag+axis)
                continue
            if guide is None or 'stroke-dasharray' not in guide.attrib and guide.get('data-dash') is None and 'dash' not in (guide.get('style') or '') and 'stroke-dasharray' not in (guide.get('style') or ''):errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_GUIDE_MISSING:'+tag+axis);continue
            p1=to_model(float(guide.get('x1')),float(guide.get('y1')));p2=to_model(float(guide.get('x2')),float(guide.get('y2')))
            if not ((abs(p1[0]-a_f)<=x_tol and abs(p1[1]-b_f)<=y_tol and abs(p2[0]-end[0])<=x_tol and abs(p2[1]-end[1])<=y_tol) or (abs(p2[0]-a_f)<=x_tol and abs(p2[1]-b_f)<=y_tol and abs(p1[0]-end[0])<=x_tol and abs(p1[1]-end[1])<=y_tol)):errors.append('PIECEWISE_DISCONTINUOUS_LIMIT_GUIDE_MISPLACED:'+tag+axis)
    return errors

def _pd_audit_curve(plan,svg,transform,prefix='',shared_mode=False):
    """Independent: the pieces, their endpoint states and jumps, the declared values, the in-piece vertices and every crossing with each
    horizontal line are recomputed from the plan; then the drawn pieces (one polyline per piece, never bridged across a jump), the
    hollow/filled endpoint dots and the crossing dots are read from the final SVG."""
    errors=[];unsupported=[]
    try:
        pieces=_pd_pieces(plan);jumps=_pd_jumps(plan,pieces)
        extrema=_pd_extrema(pieces)
        required=plan.get('requiredPoints',[])
        if not isinstance(required,list):raise ValueError('INVALID_REQUIRED_GRAPH_FEATURES')
        def defined_value(value):
            for piece in pieces:
                if _pd_defines(piece,value):return _pd_value(piece,value)
            return None
        for point in required:
            # A required point's x is a float in the framed plan (1/2 -> 0.5); its exact text is the plan's exactCoordinates entry (the framer checked it against the float), and the observer
            # reads that exact value and checks the float against it, so a fraction or a root is compared exactly and never through a decimal.
            pair=(plan.get('exactCoordinates') or {}).get(point.get('id'))
            if isinstance(pair,list) and len(pair)==2:
                at=_pp_coeff(str(pair[0]))
                if abs(float(at)-point['x'])>1e-9*max(1,abs(point['x'])):errors.append('PIECEWISE_DISCONTINUOUS_REQUIRED_POINT_X_MISMATCH:'+str(point.get('id')))
            else:at=_pp_coeff(str(point['x']))
            near=lambda value:abs(float(value)-point['y'])<=1e-8*max(1,abs(point['y']))
            value=defined_value(at)
            if not ((value is not None and near(value)) or any(_pp_same(at,at_value) and near(declared) for at_value,declared in jumps)):errors.append('PIECEWISE_DISCONTINUOUS_REQUIRED_POINT_NOT_ON_CURVE:'+str(point.get('id')))
        for at,value,_ in extrema:
            if not any(abs(p['x']-float(at))<=1e-9*max(1,abs(p['x'])) and abs(p['y']-float(value))<=1e-9*max(1,abs(p['y'])) for p in required):errors.append('PIECEWISE_DISCONTINUOUS_EXTREMUM_NOT_MARKED:'+str(at))
        markers=_pd_markers(pieces,jumps)
        features=plan.get('piecewiseDiscontinuousFeatures')
        if not isinstance(features,dict) or features.get('schemaVersion')!='PIECEWISE_DISCONTINUOUS_FEATURES_v1':raise ValueError('PIECEWISE_DISCONTINUOUS_FEATURE_INVENTORY_REQUIRED')
        # The frozen inventory must be exactly what the plan says (pieces, endpoint states, declared values, vertices).
        frozen_pieces=features.get('pieces')
        if not isinstance(frozen_pieces,list) or len(frozen_pieces)!=len(pieces):errors.append('PIECEWISE_DISCONTINUOUS_PIECE_INVENTORY_MISMATCH')
        else:
            for row,piece in zip(frozen_pieces,pieces):
                if piece.get('arc') is not None:
                    arc=piece['arc']
                    try:arc_same=row.get('kind')=='ARC' and row.get('branch')==('UPPER' if arc['sign']>0 else 'LOWER') and _pp_same(_pp_coeff(str(row['center'][0])),arc['cx']) and _pp_same(_pp_coeff(str(row['center'][1])),arc['cy']) and _pp_same(_pp_coeff(str(row['radiusSquared'])),arc['r2']) and _pp_same(_pp_coeff(str(row['interval'][0])),piece['a']) and _pp_same(_pp_coeff(str(row['interval'][1])),piece['b'])
                    except (ValueError,AttributeError,KeyError,TypeError,IndexError):arc_same=False
                    if not arc_same or row.get('start')!=piece['start'] or row.get('end')!=piece['end']:errors.append('PIECEWISE_DISCONTINUOUS_PIECE_INVENTORY_MISMATCH')
                    continue
                try:
                    coefficients_same=all(_pp_same(_pp_coeff(str(value)),piece['coefficients'][index]) for index,value in enumerate(row.get('coefficients',[]))) and len(row.get('coefficients',[]))==3
                except (ValueError,AttributeError):coefficients_same=False
                interval=row.get('interval')
                interval_same=isinstance(interval,list) and len(interval)==2 and ((piece['a'] is None and interval[0] is None) or (piece['a'] is not None and interval[0] is not None and _pp_same(_pp_coeff(interval[0]),piece['a']))) and ((piece['b'] is None and interval[1] is None) or (piece['b'] is not None and interval[1] is not None and _pp_same(_pp_coeff(interval[1]),piece['b'])))
                if not coefficients_same or not interval_same or row.get('start')!=piece['start'] or row.get('end')!=piece['end']:errors.append('PIECEWISE_DISCONTINUOUS_PIECE_INVENTORY_MISMATCH')
        frozen_markers=features.get('markers')
        if not isinstance(frozen_markers,list) or len(frozen_markers)!=len(markers):errors.append('PIECEWISE_DISCONTINUOUS_MARKER_INVENTORY_MISMATCH')
        else:
            for index,(row,(at,value,state)) in enumerate(zip(frozen_markers,markers),1):
                try:same=_pp_same(_pp_coeff(str(row.get('x'))),at) and _pp_same(_pp_coeff(str(row.get('y'))),value)
                except (ValueError,AttributeError):same=False
                if not same or row.get('state')!=state or row.get('id')!='endpoint-'+str(index):errors.append('PIECEWISE_DISCONTINUOUS_MARKER_INVENTORY_MISMATCH')
        frozen_extrema=features.get('extrema')
        if not isinstance(frozen_extrema,list) or len(frozen_extrema)!=len(extrema):errors.append('PIECEWISE_DISCONTINUOUS_EXTREMUM_INVENTORY_MISMATCH')
        else:
            for row,(at,value,kind) in zip(frozen_extrema,extrema):
                try:same=_pp_same(_pp_coeff(str(row.get('x'))),at) and _pp_same(_pp_coeff(str(row.get('y'))),value)
                except (ValueError,AttributeError):same=False
                if not same or row.get('kind')!=kind:errors.append('PIECEWISE_DISCONTINUOUS_EXTREMUM_INVENTORY_MISMATCH')
        # Reference lines: the claimed exact crossings are recomputed piece by piece; the frozen inventory is compared too.
        lines=plan.get('referenceLines',[])
        if not isinstance(lines,list):raise ValueError('PIECEWISE_REFERENCE_LINES_INVALID')
        claimed_rows={row.get('lineId'):row for row in features.get('intersections',[]) if isinstance(row,dict)}
        if len(claimed_rows)!=len(lines):errors.append('PIECEWISE_INTERSECTION_INVENTORY_MISMATCH')
        expected=[]
        for line in lines:
            level=_pp_coeff(line['y']);roots=_pd_crossings(pieces,level,jumps)
            claimed=sorted((_pp_coeff(str(text)) for text in line.get('intersectionX',[])),key=float)
            if len(claimed)!=len(roots) or any(not _pp_same(value,root) for value,root in zip(claimed,[S.N(root,60) for root in roots])):errors.append('PIECEWISE_INTERSECTION_CLAIM_MISMATCH:'+str(line.get('id')))
            frozen=claimed_rows.get(line.get('id')) or {}
            keys=[next((p.get('id') for p in required if abs(p['x']-root)<=1e-9*max(1,abs(root)) and abs(p['y']-float(level))<=1e-9*max(1,abs(float(level)))),None) for root in roots]
            marker_flags=[key is None and any(abs(float(at)-root)<=1e-9*max(1,abs(root)) and abs(float(value)-float(level))<=1e-9*max(1,abs(float(level))) for at,value,_ in markers) for root,key in zip(roots,keys)]
            if len(frozen.get('points',[]))!=len(roots) or any(abs(point.get('xValue',math.nan)-root)>1e-9*max(1,abs(root)) or point.get('keyPoint')!=key or bool(point.get('marker'))!=flag for point,root,key,flag in zip(frozen.get('points',[]),roots,keys,marker_flags)):errors.append('PIECEWISE_INTERSECTION_INVENTORY_MISMATCH:'+str(line.get('id')))
            expected.append((line.get('id'),float(level),roots,keys,marker_flags))
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not isinstance(v,(int,float)) or not math.isfinite(v) for v in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        sx,sy,display=transform['sx'],transform['sy'],transform['displayScale'];x_tol=.35/(sx*display);y_tol=.35/(sy*display)
        root=ET.fromstring(svg);xmin,xmax,ymin,ymax=plan['viewport']
        to_model=lambda px,py:((px-transform['originX'])/sx,(transform['originY']-py)/sy)
        domain=plan.get('domain')
        if not isinstance(domain,list) or len(domain)!=2 or not domain[0]<domain[1]:raise ValueError('PIECEWISE_DISCONTINUOUS_DRAW_DOMAIN_INVALID')
        expected_draw=[[domain[0] if piece['a'] is None else float(piece['a']),domain[1] if piece['b'] is None else float(piece['b'])] for piece in pieces]
        for row,draw in zip(frozen_pieces or [],expected_draw):
            if row.get('drawInterval')!=draw:errors.append('PIECEWISE_DISCONTINUOUS_DRAW_INTERVAL_MISMATCH')
        if plan.get('equalUnits') is not True:errors.append('EQUAL_UNIT_DECLARATION_MISSING')
        errors.extend(axis_ratio_errors(plan,transform))
        # One polyline per piece, on its own interval only: a jump is never bridged by a connecting segment.
        branch_tag='G_PIECE_' if prefix else 'PIECE_'
        curves=[node for node in root.iter() if node.get('data-role')=='curve' and (not shared_mode or str(node.get('data-branch','')).startswith(branch_tag))]
        if any(node.tag.split('}')[-1]!='polyline' for node in curves):errors.append('PIECEWISE_DISCONTINUOUS_STRAY_CURVE_PRIMITIVE')
        by_piece={}
        for node in curves:by_piece.setdefault(node.get('data-branch'),[]).append(node)
        if sorted(by_piece)!=sorted(branch_tag+str(index) for index in range(1,len(pieces)+1)) or any(len(nodes)!=1 for nodes in by_piece.values()):errors.append('PIECEWISE_DISCONTINUOUS_PIECE_PRIMITIVE_INVENTORY_MISMATCH')
        coverage=[]
        for index,(piece,(start,end)) in enumerate(zip(pieces,expected_draw),1):
            nodes=by_piece.get(branch_tag+str(index))
            if not nodes:continue
            values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',nodes[0].get('points',''))]
            if len(values)<4 or len(values)%2:errors.append('PIECEWISE_DISCONTINUOUS_CURVE_POINTS_INVALID');continue
            points=[to_model(values[i],values[i+1]) for i in range(0,len(values),2)]
            if any(b[0]<=a[0] for a,b in zip(points,points[1:])):errors.append('PIECEWISE_DISCONTINUOUS_PIECE_NOT_INCREASING_X:'+str(index))
            if abs(points[0][0]-start)>x_tol or abs(points[-1][0]-end)>x_tol:errors.append('PIECEWISE_DISCONTINUOUS_PIECE_COVERAGE_FAIL:'+str(index))
            if any(px<start-x_tol or px>end+x_tol for px,_ in points):errors.append('PIECEWISE_DISCONTINUOUS_PIECE_CROSSES_ITS_INTERVAL:'+str(index))
            worst=0.0
            if piece.get('arc') is not None:
                # A circular arc: every drawn vertex lies on the circle (on the stated upper/lower half) and no chord sags more than the polyline tolerance.
                arc=piece['arc'];cxf,cyf,rf=float(arc['cx']),float(arc['cy']),math.sqrt(float(arc['r2']))
                if abs(sx-sy)>1e-6*max(sx,sy):errors.append('PIECEWISE_ARC_REQUIRES_EQUAL_UNITS')
                for px,py in points:
                    worst=max(worst,abs(math.hypot(px-cxf,py-cyf)-rf)*sy*display)
                    if arc['sign']*(py-cyf)<-y_tol:errors.append('PIECEWISE_ARC_WRONG_BRANCH:'+str(index));break
                radius_px=rf*sy*display
                for (ax,ay),(bx,by) in zip(points,points[1:]):
                    half=math.hypot(bx-ax,by-ay)/2*sy*display
                    worst=max(worst,radius_px-math.sqrt(max(0.0,radius_px**2-half**2)))
            else:
                poly=S.Poly(sum(coefficient*x**k for k,coefficient in enumerate(piece['coefficients'])),x)
                curvature=abs(float(poly.nth(2)))*2 if poly.degree()==2 else 0.0
                for (ax,ay),(bx,by) in zip(points,points[1:]):
                    worst=max(worst,(max(abs(ay-_pp_eval_poly(poly,ax)),abs(by-_pp_eval_poly(poly,bx)))+curvature*(bx-ax)**2/8)*sy*display)
            for px,py in points:
                if not (xmin-x_tol<=px<=xmax+x_tol and ymin-y_tol<=py<=ymax+y_tol):errors.append('PIECEWISE_DISCONTINUOUS_CURVE_OUTSIDE_VIEW:'+str(index));break
            if worst>.35:errors.append('PIECEWISE_DISCONTINUOUS_CURVE_INTERIOR_BOUND_FAIL:'+str(index))
            coverage.append({'piece':index,'interval':[start,end],'points':len(points),'maxErrorCssPx':worst})
        circles={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle'}
        def dot_at(node_id,wx,wy):
            node=circles.get(node_id)
            if node is None:return False
            mx,my=to_model(float(node.get('cx')),float(node.get('cy')))
            return abs(mx-wx)<=x_tol and abs(my-wy)<=y_tol
        marker_nodes=[node for node in root.iter() if node.get('data-role')=='discontinuous-endpoint' and str(node.get('id','')).startswith('discontinuous-'+prefix+'endpoint-')]
        if len(marker_nodes)!=len(markers):errors.append('PIECEWISE_DISCONTINUOUS_MARKER_COUNT_MISMATCH')
        for index,(at,value,state) in enumerate(markers,1):
            node=circles.get('discontinuous-'+prefix+'endpoint-'+str(index))
            if node is None or node.get('data-role')!='discontinuous-endpoint' or not dot_at('discontinuous-'+prefix+'endpoint-'+str(index),float(at),float(value)) or node.get('fill') not in INTERVAL_STATE_FILLS[state]:errors.append('PIECEWISE_DISCONTINUOUS_ENDPOINT_MARKER_MISMATCH:'+str(index))
        for index,point in enumerate(required,1):
            if not dot_at(prefix+'required-point-'+str(index),point['x'],point['y']):errors.append('PIECEWISE_DISCONTINUOUS_KEY_POINT_DOT_MISSING:'+str(point.get('id')))
        for line_id,level,roots,keys,marker_flags in expected:
            node=next((n for n in root.iter() if n.tag.split('}')[-1]=='line' and n.get('id')=='line-'+str(line_id)),None)
            if node is None:errors.append('PIECEWISE_REFERENCE_LINE_MISSING:'+str(line_id));continue
            (ax,ay),(bx,by)=to_model(float(node.get('x1')),float(node.get('y1'))),to_model(float(node.get('x2')),float(node.get('y2')))
            if abs(ay-level)>y_tol or abs(by-level)>y_tol or min(ax,bx)>domain[0]+x_tol or max(ax,bx)<domain[1]-x_tol:errors.append('PIECEWISE_REFERENCE_LINE_POSITION_MISMATCH:'+str(line_id))
            dots=[node_id for node_id in circles if node_id and node_id.startswith('intersection-'+str(line_id)+'-')]
            if len(dots)!=sum(key is None and not flag for key,flag in zip(keys,marker_flags)):errors.append('PIECEWISE_INTERSECTION_DOT_COUNT_MISMATCH:'+str(line_id))
            for k,(value,key,flag) in enumerate(zip(roots,keys,marker_flags),1):
                if key is None and not flag and not dot_at('intersection-'+str(line_id)+'-'+str(k),value,level):errors.append('PIECEWISE_INTERSECTION_DOT_MISSING:'+str(line_id)+'-'+str(k))
        errors.extend(_pd_limit_arrow_errors(plan,pieces,features,root,to_model,sx,sy,display,x_tol,y_tol,prefix))
        marks=[]
        for mark in sorted(set([(float(at),float(value)) for at,value,_ in markers]+[(float(at),float(value)) for at,value,_ in extrema]+[(float(root),level) for _,level,roots,_,_ in expected for root in roots])):
            if not any(abs(mark[0]-other[0])<=1e-9*max(1,abs(mark[0])) and abs(mark[1]-other[1])<=1e-9*max(1,abs(mark[1])) for other in marks):marks.append(mark)
        if any(math.hypot((a[0]-b[0])*sx*display,(a[1]-b[1])*sy*display)<1 for i,a in enumerate(marks) for b in marks[i+1:]):unsupported.append('PIECEWISE_DISCONTINUOUS_FEATURES_BELOW_DISPLAY_RESOLUTION')
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'markers':[{'x':float(at),'y':float(value),'state':state} for at,value,state in markers],'extrema':[{'x':float(at),'y':float(value),'kind':kind} for at,value,kind in extrema],'intersections':[{'lineId':line_id,'y':level,'x':[float(root) for root in roots],'keyPoints':keys} for line_id,level,roots,keys,marker_flags in expected],'coverage':coverage,'topology':{'pieces':len(pieces),'discontinuous':True},'policy':'PIECEWISE_DISCONTINUOUS_OVERVIEW_v1','mathMethod':'EXACT_RATIONAL_PIECES_WITH_ENDPOINT_STATES_AND_SYMPY_ROOT_SCAN'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,ET.ParseError) as error:
        return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'PIECEWISE_DISCONTINUOUS_SOURCE_OR_SVG_SCHEMA_INVALID']}

# ---------------------------------------------------------------------------
# Graph overlays (G1), observed independently: the observer re-derives every overlay coordinate from the RAW graphPlan.overlays field
# with its own exact reader and its own curve evaluator, then compares the FINAL SVG (and the model SVG) element by element.
OVERLAY_ERROR_PREFIX='OVERLAY_'

def _ov_reader(value,code='OVERLAY_VALUE_INVALID'):
    try:return _pp_coeff(value)
    except ValueError:raise ValueError(code) from None

def _ov_base(value):
    if value in (None,'e'):return S.E
    if not isinstance(value,str):raise ValueError('OVERLAY_BASE_INVALID')
    match=re.fullmatch(r'sqrt\((\d+)\)',value)
    if match:
        base=S.sqrt(S.Integer(int(match.group(1))))
    else:
        try:base=S.Rational(value)
        except (ValueError,ZeroDivisionError):raise ValueError('OVERLAY_BASE_INVALID') from None
    if base<=0 or base==1:raise ValueError('OVERLAY_BASE_INVALID')
    return base

def _ov_curve_value(plan,value,curve_id=None):
    """The observer's own exact y at x: it never reads overlaysFeatures or any producer number."""
    family=plan.get('family')
    if family=='polynomial':
        return sum((_ov_reader(c)*value**i for i,c in enumerate(plan['coefficients'])),S.Integer(0))
    if family=='rational':
        numerator=sum((_ov_reader(c)*value**i for i,c in enumerate(plan['numerator'])),S.Integer(0))
        denominator=sum((_ov_reader(c)*value**i for i,c in enumerate(plan['denominator'])),S.Integer(0))
        if denominator==0:raise ValueError('OVERLAY_POINT_NOT_ON_CURVE')
        return numerator/denominator
    if family=='sqrt-affine':
        radicand=sum((_ov_reader(c)*value**i for i,c in enumerate(plan['radicand'])),S.Integer(0))
        if radicand<0:raise ValueError('OVERLAY_POINT_NOT_ON_CURVE')
        if any(plan.get(key) is not None for key in ('amplitude','sign','offset')):
            # (G18b) the general square root y = offset + sign*amplitude*sqrt(radicand): the point of curveX is on that curve, not on the bare root
            fields=_sqrt_general_fields(plan);return fields[4]+fields[5]*S.sqrt(radicand)
        return S.sqrt(radicand)
    if family=='absolute-value':
        b,a,scale,offset=(_ov_reader(item) for item in plan['coefficients'])
        return scale*S.Abs(a*value+b)+offset
    if family=='piecewise-affine':
        source=plan.get('sourceDomain') or {};interval=source.get('range')
        if interval:
            lo,hi=(_ov_reader(item) for item in interval)
            if not lo<=value<=hi:raise ValueError('OVERLAY_POINT_OUTSIDE_SOURCE_DOMAIN')
        piece=plan['piecewise'];break_x=_ov_reader(piece['breakX']);owner=piece.get('owner','RIGHT')
        coefficients=piece['left'] if value<break_x or (value==break_x and owner=='LEFT') else piece['right']
        return _ov_reader(coefficients[0])*value+_ov_reader(coefficients[1])
    if family=='exponential-affine':
        a,k,c=(_ov_reader(item) for item in plan['coefficients']);base=_ov_base(plan.get('base'));shift=_ov_reader(plan.get('shiftX','0'))
        return a*base**(k*(value-shift))+c
    if family=='logarithmic-affine':
        a,k,b,c=(_ov_reader(item) for item in plan['coefficients']);base=_ov_base(plan.get('base'));argument=k*value+b
        if argument<=0:raise ValueError('OVERLAY_POINT_NOT_ON_CURVE')
        return a*S.log(argument)/S.log(base)+c
    if family=='trigonometric':
        function={'SIN':S.sin,'COS':S.cos,'TAN':S.tan}.get(plan.get('function'))
        if function is None:raise ValueError('OVERLAY_CURVE_UNSUPPORTED')
        if plan.get('ratePi') is not None or plan.get('phase') is not None:
            # the general grammar: ratePi -> coefficients [A,C] with the rate m*pi, otherwise [A,k,C]; phase in radians or phasePi
            coefficients=plan['coefficients']
            if plan.get('ratePi') is not None:
                if not isinstance(coefficients,list) or len(coefficients)!=2:raise ValueError('OVERLAY_CURVE_UNSUPPORTED')
                a,c=(_ov_reader(item) for item in coefficients);rate=_ov_reader(plan['ratePi'])*S.pi
            else:
                if not isinstance(coefficients,list) or len(coefficients)!=3:raise ValueError('OVERLAY_CURVE_UNSUPPORTED')
                a,rate,c=(_ov_reader(item) for item in coefficients)
            phase=_ov_reader(plan['phase']) if plan.get('phase') is not None else _ov_reader(plan.get('phasePi','0'))*S.pi
            return a*function(rate*value+phase)+c
        a,k,c=(_ov_reader(item) for item in plan['coefficients']);phase=_ov_reader(plan.get('phasePi','0'))
        return a*function(k*value+phase*S.pi)+c
    if family=='piecewise-polynomial':
        pieces=plan.get('pieces') or [];breaks=plan.get('breakpoints') or []
        values=[_pp_coeff_coefficients(piece.get('coefficients')) for piece in pieces]
        points=[_ov_reader(breakpoint.get('x')) for breakpoint in breaks]
        source=plan.get('sourceDomain') or {}
        if source.get('kind')=='INTERVAL':
            lo,hi=(_ov_reader(item) for item in source.get('range',[]))
            if not lo<=value<=hi:raise ValueError('OVERLAY_POINT_OUTSIDE_SOURCE_DOMAIN')
        for index,coefficients in enumerate(values):
            left=None if index==0 else points[index-1];right=None if index==len(values)-1 else points[index]
            if (left is None or left<=value) and (right is None or value<=right):
                return sum((coefficient*value**i for i,coefficient in enumerate(coefficients)),S.Integer(0))
        raise ValueError('OVERLAY_POINT_NOT_ON_CURVE')
    if family=='piecewise-discontinuous':
        # SHARED (G7c): curve_id is f's name (or None) or g's id; the exact pieces (and a declared isolated value) decide the y.
        body=plan
        if curve_id is not None and curve_id!=plan.get('functionName','f'):
            shared=plan.get('sharedCurve')
            if not isinstance(shared,dict) or shared.get('id')!=curve_id:raise ValueError('OVERLAY_POINT_CURVE_UNKNOWN')
            body=shared
        pieces=_pd_pieces(body)
        for piece in pieces:
            if _pd_defines(piece,value):return _pd_value(piece,value)
        for at,declared in _pd_jumps(body,pieces):
            if _pp_same(at,value):return declared
        raise ValueError('OVERLAY_POINT_NOT_ON_CURVE')
    if family=='exp-log-pair':
        rows=plan.get('curves') or []
        row=next((item for item in rows if item.get('id')==curve_id),None)
        if row is None:raise ValueError('OVERLAY_CURVE_UNKNOWN')
        if row.get('family')=='exponential-affine':
            a,k,c=(_ov_reader(item) for item in row['coefficients']);base=_ov_base(row.get('base'));shift=_ov_reader(row.get('shiftX','0'))
            return a*base**(k*(value-shift))+c
        if row.get('family')=='logarithmic-affine':
            a,k,b,c=(_ov_reader(item) for item in row['coefficients']);base=_ov_base(row.get('base'));argument=k*value+b
            if argument<=0:raise ValueError('OVERLAY_POINT_NOT_ON_CURVE')
            return a*S.log(argument)/S.log(base)+c
        raise ValueError('OVERLAY_CURVE_UNSUPPORTED')
    raise ValueError('OVERLAY_CURVE_UNSUPPORTED')

# The observer is independent of graph_framing, so the limit is declared here; it must equal graph_framing.PIECEWISE_POLY_MAX_COEFFICIENTS
# (constant ... x^4: a cubic or quartic piece is a valid plan, and the exact evaluation below is generic in the degree).
_PP_MAX_COEFFICIENTS=5

def _pp_coeff_coefficients(values):
    if not isinstance(values,list) or len(values)>_PP_MAX_COEFFICIENTS:raise ValueError('OVERLAY_CURVE_UNSUPPORTED')
    return [_ov_reader(item) for item in values]

def _ov_drop_fraction_brackets(text):
    """(EXT-20261109-b) The brackets that wrap a whole numerator or denominator are not drawn: (x+2)/(x-2) is x+2 over x-2. Kept: a bracket that is only part of an
    operand (2(x+1)/3, 2*(x+1)/3, x/(x-1)^2, -(x+1)/3, x^(2)/3)."""
    def match(open_at):
        depth=0
        for index in range(open_at,len(text)):
            depth+=(text[index]=='(')-(text[index]==')')
            if depth==0:return index
        return None
    drop=set()
    for at,ch in enumerate(text):
        if ch!='/':continue
        if at+1<len(text) and text[at+1]=='(':
            close=match(at+1)
            if close is not None and not (close+1<len(text) and text[close+1]=='^'):drop|={at+1,close}
        if at>0 and text[at-1]==')':
            close=at-1;depth=0;open_at=None
            for index in range(close,-1,-1):
                depth+=(text[index]==')')-(text[index]=='(')
                if depth==0:open_at=index;break
            if open_at is None:continue
            before=text[open_at-1] if open_at>0 else ''
            before2=text[open_at-2] if open_at>1 else ''
            binary_minus=before=='-' and (before2.isalnum() or before2==')')
            if before=='' or before in '=+,(' or binary_minus:drop|={open_at,close}
    return ''.join(ch for index,ch in enumerate(text) if index not in drop)

OV_GREEK_ITALIC={'α':0x1D6FC,'β':0x1D6FD,'γ':0x1D6FE,'δ':0x1D6FF,'θ':0x1D703,'π':0x1D70B}   # MathJax draws a Greek letter as its mathematical italic code
def _ov_label_codes(text):
    """The glyph codes (a set of acceptable hex codes per glyph, in reading order) of a free equation text: letters are themselves or their italic math code, - is the minus
    sign; spaces, * (an implicit product) and the / of a stacked fraction or the ^ of a power draw no glyph of their own. (EXT-20261109-c) A Greek letter is its italic code and
    the root sign draws its radicand first and the radical glyph U+221A after it (the brackets of sqrt(...) are not drawn)."""
    return _ov_codes_of(_ov_drop_exponent_brackets(_ov_drop_fraction_brackets(text.replace(' ',''))))

def _ov_drop_exponent_brackets(text):
    """A bracketed exponent is a superscript and its brackets are not drawn (2^(x+1) is 2 with x+1 raised; e^(-x)), except a bracketed bare number (x^(2), x^(-1)),
    which keeps them."""
    drop=set()
    for at,ch in enumerate(text):
        if ch!='^' or at+1>=len(text) or text[at+1]!='(':continue
        depth=0;close=None
        for index in range(at+1,len(text)):
            depth+=(text[index]=='(')-(text[index]==')')
            if depth==0:close=index;break
        if close is None:continue
        if not re.fullmatch(r'[-+−]?[0-9]+(?:[.][0-9]+)?',text[at+2:close]):drop|={at+1,close}
    return ''.join(ch for index,ch in enumerate(text) if index not in drop)

def _ov_codes_of(text):
    out=[];index=0
    while index<len(text):
        ch=text[index]
        if ch=='√':
            start=index+1
            if start<len(text) and text[start]=='(':
                depth=0;close=start
                while close<len(text):
                    depth+=(text[close]=='(')-(text[close]==')')
                    if depth==0:break
                    close+=1
                out+=_ov_codes_of(text[start+1:close]);index=close+1
            else:
                operand=re.match('[0-9]+(?:[.][0-9]+)?|[A-Za-zαβγδθπ]+',text[start:])
                if operand is None:raise ValueError('OVERLAY_CALLOUT_TEXT_INVALID')
                out+=_ov_codes_of(operand.group(0));index=start+len(operand.group(0))
            out.append({'221A'});continue
        index+=1
        if ch in '*/^_':continue
        if ch=='-':out.append({'2212','2D'})
        elif 'a'<=ch<='z':out.append({format(ord(ch),'X'),format(0x210E if ch=='h' else 0x1D44E+ord(ch)-97,'X')})
        elif 'A'<=ch<='Z':out.append({format(ord(ch),'X'),format(0x1D434+ord(ch)-65,'X')})
        elif ch in OV_GREEK_ITALIC:out.append({format(ord(ch),'X'),format(OV_GREEK_ITALIC[ch],'X')})
        else:out.append({format(ord(ch),'X')})
    return out

def _ov_label_problem(line):
    """The independent reading (sympy) of an overlay line's free equation text: 'OVERLAY_LABEL_NOT_THE_LINE' when the text is an equation with no letter left but x and y
    (labelValues gives the number the other letters stand for in the drawing) and is not the line drawn; 'OVERLAY_LABEL_NOT_LINEAR' for a power or a product of x and y;
    None for a symbolic text (a letter with no value), a name without '=' or a surd line."""
    text=line.get('label')
    if not isinstance(text,str) or text.count('=')!=1:return None
    from sympy.parsing.sympy_parser import parse_expr,standard_transformations,implicit_multiplication_application,convert_xor
    names={c:S.Symbol(c) for c in set(re.findall('[A-Za-z]',text))}
    values=line.get('labelValues') or {}
    left,right=text.split('=')
    try:
        expression=parse_expr(left,local_dict=names,transformations=standard_transformations+(implicit_multiplication_application,convert_xor))-parse_expr(right,local_dict=names,transformations=standard_transformations+(implicit_multiplication_application,convert_xor))
        expression=expression.subs({names[key]:S.Rational(value) for key,value in values.items() if key in names})
    except (SyntaxError,TypeError,ValueError,ZeroDivisionError):return None
    xs,ys=names.get('x',S.Symbol('x')),names.get('y',S.Symbol('y'))
    if expression.free_symbols-{xs,ys}:return None
    poly=S.Poly(S.expand(expression),xs,ys)
    if poly.total_degree()>1:return 'OVERLAY_LABEL_NOT_LINEAR'
    a,b,c=poly.coeff_monomial(xs),poly.coeff_monomial(ys),poly.coeff_monomial(1)
    if line['kind']=='VERTICAL':want=(S.Integer(1),S.Integer(0),-line['x'])
    else:want=(line['slope'],S.Integer(-1),line['intercept'])
    if not all(value.is_Rational for value in (*want,a,b,c)):return None
    if a==0 and b==0:return 'OVERLAY_LABEL_NOT_THE_LINE'
    same=a*want[1]==b*want[0] and a*want[2]==c*want[0] and b*want[2]==c*want[1]
    return None if same else 'OVERLAY_LABEL_NOT_THE_LINE'

def _ov_math_name_problem(plan,name):
    """A MATH name beside a single straight piece (E31), read again here with sympy: 'OVERLAY_NAME_NOT_THE_CURVE' when the text is an equation with no letter left but x and y that
    is not the drawn line y=c0+c1*x; 'OVERLAY_NAME_NOT_LINEAR' for a power or a product of x and y; None for anything it cannot compare."""
    pieces=plan.get('pieces')
    if plan.get('family')!='piecewise-polynomial' or not isinstance(pieces,list) or len(pieces)!=1:return None
    try:values=[_ov_reader(c) for c in pieces[0].get('coefficients',[])]
    except (ValueError,TypeError,AttributeError):return None
    if len(values)>2 and any(v!=0 for v in values[2:]):return None
    c0=values[0] if values else S.Integer(0);c1=values[1] if len(values)>1 else S.Integer(0)
    problem=_ov_label_problem({'label':name['text'],'labelValues':name.get('labelValues'),'kind':'LINE','slope':c1,'intercept':c0})
    return {'OVERLAY_LABEL_NOT_THE_LINE':'OVERLAY_NAME_NOT_THE_CURVE','OVERLAY_LABEL_NOT_LINEAR':'OVERLAY_NAME_NOT_LINEAR'}.get(problem)

def _ov_line(entry):
    if not isinstance(entry,dict):raise ValueError('OVERLAY_LINE_INVALID')
    # labelAt (E31): START / END / a fraction 0..1 of the drawn line from its left (lower) end, read from the raw field here.
    at=entry.get('labelAt')
    if at is not None and not (at in ('START','END') or (isinstance(at,(int,float)) and not isinstance(at,bool) and 0<=at<=1)):raise ValueError('OVERLAY_LINE_LABEL_AT_INVALID')
    extra={'lineAt':at} if at is not None else {}
    if entry.get('label') is not None:extra['label']=entry['label']
    if 'style' in entry:
        if entry['style'] not in ('SOLID','DASHED'):raise ValueError('OVERLAY_LINE_STYLE_INVALID')
        extra['style']=entry['style']
    if 'color' in entry:
        if entry['color'] not in GRAPH_COLOR_LINES:raise ValueError('OVERLAY_COLOR_INVALID')
        extra['color']=entry['color']
    if entry.get('labelValues') is not None:extra['labelValues']=entry['labelValues']
    if 'ownership' in entry and entry['ownership'] not in ('STRICT','NEAREST'):raise ValueError('OVERLAY_LINE_OWNERSHIP_INVALID')
    if 'x' in entry:
        if 'slope' in entry or 'intercept' in entry:raise ValueError('OVERLAY_LINE_INVALID')
        return {'id':entry.get('id'),'kind':'VERTICAL','x':_ov_reader(entry.get('x')),**extra}
    if 'slope' not in entry or 'intercept' not in entry:raise ValueError('OVERLAY_LINE_INVALID')
    return {'id':entry.get('id'),'kind':'LINE','slope':_ov_reader(entry.get('slope')),'intercept':_ov_reader(entry.get('intercept')),**extra}

def _ov_circle_line_root(line,ring,pick):
    """The observer's own intersection of an overlay line with an overlay circle, in floating point at 40 digits: the root the plan's pick names."""
    cx,cy,r2=[float(S.N(v,40)) for v in ring]
    if line['kind']=='VERTICAL':
        x0=float(S.N(line['x'],40));disc=r2-(x0-cx)**2
        if disc<-1e-12:raise ValueError('OVERLAY_CIRCLE_LINE_NO_INTERSECTION')
        s=math.sqrt(max(disc,0.0));roots=[(x0,cy+s),(x0,cy-s)]
    else:
        m=float(S.N(line['slope'],40));q=float(S.N(line['intercept'],40))
        a=1+m*m;b=2*(m*(q-cy)-cx);c=cx*cx+(q-cy)**2-r2;disc=b*b-4*a*c
        if disc<-1e-9:raise ValueError('OVERLAY_CIRCLE_LINE_NO_INTERSECTION')
        s=math.sqrt(max(disc,0.0));roots=[((-b+s)/(2*a),None),((-b-s)/(2*a),None)];roots=[(rx,m*rx+q) for rx,_ in roots]
    if len(roots)==2 and abs(roots[0][0]-roots[1][0])<1e-9 and abs(roots[0][1]-roots[1][1])<1e-9:roots=roots[:1]
    if pick is None:
        if len(roots)!=1:raise ValueError('OVERLAY_CIRCLE_PICK_REQUIRED')
        chosen=roots[0]
    else:
        if pick not in ('MIN_X','MAX_X','MIN_Y','MAX_Y') or (line['kind']=='VERTICAL')!=(pick in ('MIN_Y','MAX_Y')):raise ValueError('OVERLAY_CIRCLE_PICK_INVALID')
        index=0 if pick.endswith('X') else 1
        chosen=(min if pick.startswith('MIN') else max)(roots,key=lambda point:point[index])
    return S.Float(chosen[0],30),S.Float(chosen[1],30)

def _ov_curve_circle_root(plan,ring,curve_ref,pick):
    """The observer's own curve x circle intersection (G6b): the drawn curve scanned at 500 samples of its drawn interval for sign changes of
    (x-cx)^2+(y-cy)^2-r^2 (its own bisection, 80 steps, curve values from _ov_curve_value), then the root the plan's pick names."""
    cx,cy,r2=[float(S.N(v,40)) for v in ring]
    curve_id=curve_ref.split(':',1)[1] if ':' in curve_ref else None
    lo,hi=plan['domain']
    def residual(x):
        try:y=float(S.N(_ov_curve_value(plan,S.Float(x,40),curve_id),40))
        except (ValueError,TypeError,ZeroDivisionError):return None
        return (x-cx)**2+(y-cy)**2-r2 if math.isfinite(y) else None
    n=500;xs=[lo+(hi-lo)*i/n for i in range(n+1)];fs=[residual(x) for x in xs];roots=[]
    for i in range(n):
        a,b,fa,fb=xs[i],xs[i+1],fs[i],fs[i+1]
        if fa is None or fb is None or fa*fb>0:continue
        if fa==0:roots.append(a);continue
        for _ in range(80):
            m=(a+b)/2;fm=residual(m)
            if fm is None:break
            if fa*fm<=0:b=m
            else:a,fa=m,fm
        roots.append((a+b)/2)
    if fs and fs[-1]==0:roots.append(xs[-1])
    roots=sorted(roots);roots=[r for k,r in enumerate(roots) if k==0 or r-roots[k-1]>1e-7]
    # G6c: a touching root gives no sign change. The observer finds it its own way: a local minimum of |residual| that reaches zero (refined by golden-section
    # search); the curve slope there must equal the circle's tangent slope.
    touching=[]
    if plan.get('family') in ('polynomial','rational','piecewise-polynomial'):
        def slope_matches(x0):
            h=1e-6
            try:y0,yp,ym=(float(S.N(_ov_curve_value(plan,S.Float(v,40),curve_id),40)) for v in (x0,x0+h,x0-h))
            except (ValueError,TypeError,ZeroDivisionError):return False
            return abs(y0-cy)>1e-9 and abs((yp-ym)/(2*h)-(-(x0-cx)/(y0-cy)))<=1e-4
        candidates=list(roots);magnitude=[abs(v) if v is not None else None for v in fs]
        for i in range(1,n):
            if magnitude[i-1] is None or magnitude[i] is None or magnitude[i+1] is None or not (magnitude[i]<=magnitude[i-1] and magnitude[i]<=magnitude[i+1]):continue
            a,b=xs[i-1],xs[i+1];phi=(math.sqrt(5)-1)/2
            for _ in range(120):
                c=b-phi*(b-a);d=a+phi*(b-a);fc,fd=residual(c),residual(d)
                if fc is None or fd is None:break
                if abs(fc)<abs(fd):b=d
                else:a=c
            x0=(a+b)/2;f0=residual(x0)
            if f0 is not None and abs(f0)<=1e-9*max(1.0,r2) and not any(abs(x0-r)<=1e-6 for r in candidates):candidates.append(x0)
        touching=sorted(x0 for x0 in candidates if slope_matches(x0))
        roots=[r for r in roots if not any(abs(r-t)<=1e-6 for t in touching)]
    if pick=='TANGENT':
        if plan.get('family') not in ('polynomial','rational','piecewise-polynomial'):raise ValueError('OVERLAY_CIRCLE_CURVE_INTERSECTION_NOT_EXACT')
        if not touching:raise ValueError('OVERLAY_CIRCLE_CURVE_TANGENT_NOT_FOUND')
        if len(touching)!=1:raise ValueError('OVERLAY_CIRCLE_CURVE_TANGENT_AMBIGUOUS')
        roots=touching
    else:roots=sorted(roots+touching)
    if not roots:raise ValueError('OVERLAY_CIRCLE_CURVE_NO_INTERSECTION')
    if pick is None:
        if len(roots)!=1:raise ValueError('OVERLAY_CIRCLE_PICK_REQUIRED')
        x=roots[0]
    else:
        if pick not in ('MIN_X','MAX_X','TANGENT'):raise ValueError('OVERLAY_CIRCLE_PICK_INVALID')
        x=roots[0] if pick in ('MIN_X','TANGENT') else roots[-1]
    y=float(S.N(_ov_curve_value(plan,S.Float(x,40),curve_id),40))
    def snapped(value):
        # a root that is a rational to 1e-9 is kept as that rational (the coordinate labels read rationals); anything else stays a 30-digit float
        rational=S.nsimplify(value,rational=True,tolerance=1e-9)
        return rational if abs(float(rational)-value)<1e-9 and rational.is_Rational else S.Float(value,30)
    return snapped(x),snapped(y)

def _ov_boundary_region(plan,entry,circles,points):
    """circleRegions in boundary form (G6c), read from the raw plan only: pieces of the drawn curve (exact x ends) and circle arcs between declared points."""
    if set(entry)-{'id','boundary','fill','label'} or not isinstance(entry.get('id'),str) or entry.get('fill','LIGHT') not in ('LIGHT','MEDIUM') or not isinstance(entry['boundary'],list) or not 2<=len(entry['boundary'])<=4:raise ValueError('OVERLAY_CIRCLE_REGION_INVALID')
    pieces=[]
    for piece in entry['boundary']:
        if isinstance(piece,dict) and 'curve' in piece:
            ref=piece['curve']
            if not isinstance(ref,str):raise ValueError('OVERLAY_CIRCLE_REGION_CURVE_UNKNOWN')
            if plan.get('family')=='exp-log-pair':
                curve_id=ref.split(':',1)[1] if ref.startswith('curve:') else ref
                if not any(isinstance(row,dict) and row.get('id')==curve_id for row in plan.get('curves') or []):raise ValueError('OVERLAY_CIRCLE_REGION_CURVE_UNKNOWN')
            else:
                curve_id=None
                if ref!='curve' and ref!=plan.get('functionName'):raise ValueError('OVERLAY_CIRCLE_REGION_CURVE_UNKNOWN')
            pieces.append({'kind':'CURVE','curveId':curve_id,'x0':float(S.N(_ov_reader(piece['fromX']),30)),'x1':float(S.N(_ov_reader(piece['toX']),30))})
        elif isinstance(piece,dict) and 'arc' in piece:
            if piece['arc'] not in circles or piece.get('from') not in points or piece.get('to') not in points or piece.get('sweep') not in ('MINOR','MAJOR'):raise ValueError('OVERLAY_CIRCLE_REGION_INVALID')
            pieces.append({'kind':'ARC','circle':piece['arc'],'from':piece['from'],'to':piece['to'],'sweep':piece['sweep']})
        else:raise ValueError('OVERLAY_CIRCLE_REGION_INVALID')
    return {'id':entry['id'],'fill':entry.get('fill','LIGHT'),'pieces':pieces,'label':entry.get('label')}

def _ov_point_in_polygon(polygon,point):
    inside=False;x,y=point
    for (ax,ay),(bx,by) in zip(polygon,polygon[1:]+polygon[:1]):
        if (ay>y)!=(by>y) and x<(bx-ax)*(y-ay)/(by-ay)+ax:inside=not inside
    return inside

def _ov_check_boundary_path(plan,region,node,expected,to_data,sx,display,near,errors):
    """The boundary region path M v0 (L... | A...)* Z read back against the raw plan: every curve vertex lies on the drawn curve between the declared x, every arc has the
    circle's radius, flags and end, the junctions are the declared points, and a point inside the expected area is inside the drawn path (even-odd)."""
    ident=str(region['id']);tol=.6/(sx*display)
    tokens=re.findall(r'[MLAZ]|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('d') or '')
    position=0
    def number(count):
        nonlocal position
        values=[float(token) for token in tokens[position+1:position+1+count]];position+=1+count;return values
    try:
        if tokens[0]!='M':raise ValueError
        position=0;start=to_data(*number(2));current=start;drawn=[start];expected_polygon=[start]
        for piece in region['pieces']:
            if piece['kind']=='CURVE':
                first=(piece['x0'],float(S.N(_ov_curve_value(plan,S.Float(piece['x0'],40),piece['curveId']),40)));last=(piece['x1'],float(S.N(_ov_curve_value(plan,S.Float(piece['x1'],40),piece['curveId']),40)))
                if not near(current,first):errors.append('OVERLAY_CIRCLE_REGION_CORNER_MISMATCH:'+ident)
                count=0;direction=1 if piece['x1']>piece['x0'] else -1;previous=current
                while position<len(tokens) and tokens[position]=='L':
                    vertex=to_data(*number(2));count+=1;drawn.append(vertex)
                    want=float(S.N(_ov_curve_value(plan,S.Float(vertex[0],40),piece['curveId']),40))
                    if abs(want-vertex[1])>max(tol*sx/sx,1e-3*max(1,abs(want))):errors.append('OVERLAY_CIRCLE_REGION_CURVE_MISMATCH:'+ident);break
                    if (vertex[0]-previous[0])*direction<=0 or (vertex[0]-piece['x0'])*direction<-tol or (vertex[0]-piece['x1'])*direction>tol:errors.append('OVERLAY_CIRCLE_REGION_CURVE_RANGE_MISMATCH:'+ident);break
                    previous=vertex
                    if near(vertex,last):break
                if count<4 or not near(previous,last):errors.append('OVERLAY_CIRCLE_REGION_CURVE_MISMATCH:'+ident)
                current=previous
                for k in range(49):
                    xv=piece['x0']+(piece['x1']-piece['x0'])*k/48;expected_polygon.append((xv,float(S.N(_ov_curve_value(plan,S.Float(xv,40),piece['curveId']),40))))
            else:
                cx,cy,r2=[float(S.N(v,30)) for v in expected['circles'][piece['circle']]];radius=math.sqrt(r2)
                a=[float(S.N(v,30)) for v in expected['points'][piece['from']]];b=[float(S.N(v,30)) for v in expected['points'][piece['to']]]
                ccw=(math.atan2(b[1]-cy,b[0]-cx)-math.atan2(a[1]-cy,a[0]-cx))%(2*math.pi)
                counter=(ccw<math.pi)==(piece['sweep']=='MINOR');angle=ccw if counter else 2*math.pi-ccw
                if tokens[position]!='A':raise ValueError
                n=number(7);end=to_data(n[5],n[6])
                if not near(current,(a[0],a[1])) or not near(end,(b[0],b[1])):errors.append('OVERLAY_CIRCLE_REGION_CORNER_MISMATCH:'+ident)
                if abs(n[0]/sx-radius)>max(.5/(sx*display),1e-3*radius) or abs(n[1]/sx-radius)>max(.5/(sx*display),1e-3*radius) or n[2]!=0:errors.append('OVERLAY_CIRCLE_REGION_RADIUS_MISMATCH:'+ident)
                if (int(n[3]),int(n[4]))!=(1 if angle>math.pi+1e-9 else 0,0 if counter else 1):errors.append('OVERLAY_CIRCLE_REGION_ARC_SIDE_MISMATCH:'+ident)
                base=math.atan2(a[1]-cy,a[0]-cx);sign=1 if counter else -1
                dense=[(cx+radius*math.cos(base+sign*angle*k/90),cy+radius*math.sin(base+sign*angle*k/90)) for k in range(1,91)]
                drawn.extend(dense);expected_polygon.extend(dense);current=end
        if tokens[position:]!=['Z'] or not near(current,start):errors.append('OVERLAY_CIRCLE_REGION_PATH_INVALID:'+ident);return
    except (ValueError,IndexError,KeyError,TypeError,ZeroDivisionError):
        errors.append('OVERLAY_CIRCLE_REGION_PATH_INVALID:'+ident);return
    # a point inside the expected area (the centroid of the recomputed outline, when it falls inside) must be painted by the drawn path
    twice=sum(ax*by-bx*ay for (ax,ay),(bx,by) in zip(expected_polygon,expected_polygon[1:]+expected_polygon[:1]))
    if abs(twice)>1e-12:
        centroid=(sum((ax+bx)*(ax*by-bx*ay) for (ax,ay),(bx,by) in zip(expected_polygon,expected_polygon[1:]+expected_polygon[:1]))/(3*twice),sum((ay+by)*(ax*by-bx*ay) for (ax,ay),(bx,by) in zip(expected_polygon,expected_polygon[1:]+expected_polygon[:1]))/(3*twice))
        if _ov_point_in_polygon(expected_polygon,centroid) and not _ov_point_in_polygon(drawn,centroid):errors.append('OVERLAY_CIRCLE_REGION_INTERIOR_NOT_FILLED:'+ident)

def _ov_zero(expression):
    """Exact zero test of a small algebraic number: expand, simplify, then a 60-digit numeric proof."""
    value=S.expand(expression)
    if value==0:return True
    try:
        if S.simplify(value)==0:return True
    except (ValueError,TypeError,NotImplementedError):pass
    return abs(S.N(value,60))<S.Float('1e-40',60)

def _ov_angle_marks(plan,raw,points,by_line):
    """(G13a) rightAngles / angles / equalAngles read again from the raw field, with this observer's own point lookup and exact tests. Each row: the vertex and the unit directions
    (data space, y up) of the two legs in the order the engine draws them, the angle in degrees, the colour and the arc count. `lines` rows allow either sense of each line."""
    required=plan.get('requiredPoints') if isinstance(plan.get('requiredPoints'),list) else []
    def coordinate(value):
        if isinstance(value,float):return S.Rational(str(value))
        return _ov_reader(value)
    def place(name):
        if isinstance(name,str) and name in points:return points[name]
        row=next((item for item in required if isinstance(item,dict) and item.get('id')==name),None) if isinstance(name,str) else None
        if row is not None and 'x' in row and 'y' in row:return (coordinate(row['x']),coordinate(row['y']))
        raise ValueError('GRAPH_ANGLE_POINT_UNKNOWN')
    def vectors(vertex,a,b):
        u=(a[0]-vertex[0],a[1]-vertex[1]);w=(b[0]-vertex[0],b[1]-vertex[1])
        lu=S.sqrt(S.expand(u[0]**2+u[1]**2));lw=S.sqrt(S.expand(w[0]**2+w[1]**2))
        if lu==0 or lw==0:raise ValueError('GRAPH_ANGLE_DEGENERATE')
        return u,w,S.expand(u[0]*w[0]+u[1]*w[1]),lu*lw
    def unit(vec):
        x,y=float(S.N(vec[0],30)),float(S.N(vec[1],30));n=math.hypot(x,y);return (x/n,y/n)
    rows=[]
    for index,entry in enumerate(raw.get('rightAngles',[]) or []):
        if not isinstance(entry,dict):raise ValueError('GRAPH_RIGHT_ANGLE_INVALID')
        ident=entry.get('id','ra'+str(index+1))
        if 'lines' in entry:
            pair=entry['lines']
            if not isinstance(pair,list) or len(pair)!=2 or any(name not in by_line for name in pair):raise ValueError('GRAPH_RIGHT_ANGLE_INVALID')
            first,second=by_line[pair[0]],by_line[pair[1]]
            if first['kind']=='VERTICAL' and second['kind']=='VERTICAL':raise ValueError('GRAPH_RIGHT_ANGLE_NOT_PERPENDICULAR')
            if first['kind']=='VERTICAL':vx=first['x'];vy=second['slope']*vx+second['intercept'];ok=second['slope']==0;legs=[(0.0,1.0),(1.0,float(S.N(second['slope'],30)))]
            elif second['kind']=='VERTICAL':vx=second['x'];vy=first['slope']*vx+first['intercept'];ok=first['slope']==0;legs=[(1.0,float(S.N(first['slope'],30))),(0.0,1.0)]
            else:
                if first['slope']==second['slope']:raise ValueError('GRAPH_RIGHT_ANGLE_NOT_PERPENDICULAR')
                vx=(second['intercept']-first['intercept'])/(first['slope']-second['slope']);vy=first['slope']*vx+first['intercept'];ok=_ov_zero(first['slope']*second['slope']+1)
                legs=[(1.0,float(S.N(first['slope'],30))),(1.0,float(S.N(second['slope'],30)))]
            if not ok:raise ValueError('GRAPH_RIGHT_ANGLE_NOT_PERPENDICULAR')
            legs=[(x/math.hypot(x,y),y/math.hypot(x,y)) for x,y in legs]
            rows.append({'id':ident,'kind':'RIGHT','vertex':(float(S.N(vx,30)),float(S.N(vy,30))),'legs':legs,'either':True,'value':90.0,'color':None,'arcs':0})
        else:
            pair=entry.get('from')
            if not isinstance(pair,list) or len(pair)!=2:raise ValueError('GRAPH_RIGHT_ANGLE_INVALID')
            vertex=place(entry.get('at'));u,w,dot,_norms=vectors(vertex,place(pair[0]),place(pair[1]))
            if not _ov_zero(dot):raise ValueError('GRAPH_RIGHT_ANGLE_NOT_PERPENDICULAR')
            rows.append({'id':ident,'kind':'RIGHT','vertex':(float(S.N(vertex[0],30)),float(S.N(vertex[1],30))),'legs':[unit(u),unit(w)],'either':False,'value':90.0,'color':None,'arcs':0})
    angle_rows=raw.get('angles',[]) or []
    groups={}
    for gindex,entry in enumerate(raw.get('equalAngles',[]) or []):
        if not isinstance(entry,dict) or entry.get('color') not in GRAPH_COLOR_LINES or not isinstance(entry.get('angles'),list):raise ValueError('GRAPH_EQUAL_ANGLES_INVALID')
        for item in entry['angles']:
            if isinstance(item,bool) or not isinstance(item,int) or not 0<=item<len(angle_rows) or item in groups:raise ValueError('GRAPH_EQUAL_ANGLES_INVALID')
            groups[item]=entry
    measured=[]
    for index,entry in enumerate(angle_rows):
        if not isinstance(entry,dict):raise ValueError('GRAPH_ANGLE_INVALID')
        ident=entry.get('id','ang'+str(index+1))
        vertex=place(entry.get('at'));u,w,dot,norms=vectors(vertex,place(entry.get('from')),place(entry.get('to')))
        group=groups.get(index);color=entry.get('color')
        if group is not None:color=group['color'] if color is None or color==group['color'] else 'CONFLICT'
        if color is not None and color not in GRAPH_COLOR_LINES:raise ValueError('OVERLAY_COLOR_INVALID')
        arcs=entry.get('arcs',group.get('arcs') if group is not None else None) or 1
        degrees=math.degrees(math.acos(max(-1.0,min(1.0,float(S.N(dot/norms,30))))))
        rows.append({'id':ident,'kind':'ANGLE','vertex':(float(S.N(vertex[0],30)),float(S.N(vertex[1],30))),'legs':[unit(u),unit(w)],'either':False,'value':degrees,'color':color,'arcs':arcs})
        measured.append((dot,norms,color,ident))
    for group in groups.values():
        members=[measured[item] for item in group['angles']]
        if any(not _ov_zero(members[0][0]*other[1]-other[0]*members[0][1]) for other in members[1:]):raise ValueError('GRAPH_EQUAL_ANGLES_MISMATCH')
    return rows

def _ov_asymptote_values(plan):
    """(Independent of the framing code.) The exact asymptotes, not an axis, of the exponential, logarithmic and rational curves of a plan: [('h',y)|('v',x)]."""
    family=plan.get('family');rows=[]
    if family in ('exponential-affine','logarithmic-affine','rational'):rows.append((family,plan))
    elif family=='exp-log-pair':
        rows+=[(curve.get('family'),curve) for curve in plan.get('curves') or [] if isinstance(curve,dict)]
    elif family=='multi-curve':
        names={'EXPONENTIAL':'exponential-affine','LOGARITHMIC':'logarithmic-affine','RATIONAL':'rational'}
        rows+=[(names.get(curve.get('kind')),curve) for curve in plan.get('curves') or [] if isinstance(curve,dict)]
    out=[]
    for name,row in rows:
        try:
            exact=lambda items:[S.Rational(Fraction(str(value))) for value in (items or [])]
            fold=(lambda value:abs(value)) if row.get('abs') is True else (lambda value:value)   # y=|f(x)| approaches |C|
            if name=='exponential-affine':
                c=exact(row.get('coefficients'))
                if len(c)==3:out.append(('h',fold(c[2])))
            elif name=='logarithmic-affine':
                c=exact(row.get('coefficients'))
                if len(c)==4 and c[1]!=0:out.append(('v',-c[2]/c[1]))
            elif name=='rational':
                n=exact(row.get('numerator'));d=exact(row.get('denominator'))
                if len(d)==2 and d[1]!=0:
                    out.append(('v',-d[0]/d[1]))
                    if len(n)==2:out.append(('h',fold(n[1]/d[1])))
        except (ValueError,TypeError,ZeroDivisionError):continue
    return [item for item in out if item[1]!=0]

def _ov_asymptote_twin(line,groups,own_label_id):
    """True when a label other than the overlay line's own reads exactly the asymptote's value (x=p, y=q: the text the line itself would carry), i.e. the curve's family writes it already."""
    if line['kind']=='VERTICAL':text='x='+str(line['x'])
    else:text='y='+str(line['intercept'])
    if isinstance(line.get('label'),str):text=line['label']
    want=_ov_label_codes(text)
    for ident,node in groups.items():
        if ident==own_label_id:continue
        got=_ov_glyph_codes(node)
        if got and len(got)==len(want) and all(code in allowed for code,allowed in zip(got,want)):return True
    return False

def _ov_mark_asymptote_lines(plan,lines):
    """An overlay line with no style and no colour that lies on an asymptote of a drawn curve is read as an asymptote line: dashed, and thinner than an axis."""
    wanted=_ov_asymptote_values(plan)
    for line in lines:
        if 'style' in line or 'color' in line:continue
        if line['kind']=='VERTICAL':hit=any(axis=='v' and value==line['x'] for axis,value in wanted)
        else:hit=line['slope']==0 and any(axis=='h' and value==line['intercept'] for axis,value in wanted)
        if hit:line['style']='DASHED';line['asymptote']=True

def _ov_open_endpoints(plan):
    """(Independent of the framing code.) [(x,y)]: the ends of the source interval the plan declares OPEN, with the curve's limit there."""
    domain=plan.get('sourceDomain')
    if not isinstance(domain,dict) or domain.get('kind')!='INTERVAL':return []
    bounds=domain.get('range');states=domain.get('states')
    if not (isinstance(bounds,list) and len(bounds)==2 and isinstance(states,list) and len(states)==2):return []
    closed={**plan,'sourceDomain':{**domain,'states':['CLOSED','CLOSED']}};out=[]
    for value,state in zip(bounds,states):
        if state!='OPEN':continue
        try:
            x=_ov_reader(value);out.append((x,_ov_curve_value(closed,x)))
        except (ValueError,TypeError,KeyError):continue
    return out

def _ov_expected(plan):
    """Every overlay element recomputed from the raw plan: points; lines; segments, guides and polygons."""
    raw=plan.get('overlays')
    if raw is None:return None
    if not isinstance(raw,dict):raise ValueError('OVERLAY_PLAN_INVALID')
    lines=[_ov_line(entry) for entry in raw.get('lines',[])]
    _ov_mark_asymptote_lines(plan,lines)
    by_line={line['id']:line for line in lines}
    circles={};circle_fills={}
    for entry in raw.get('circles',[]) or []:
        if not isinstance(entry,dict) or not isinstance(entry.get('id'),str) or entry['id'] in circles or not isinstance(entry.get('center'),list) or len(entry['center'])!=2:raise ValueError('OVERLAY_CIRCLE_INVALID')
        radius_squared=_ov_reader(entry.get('radiusSquared'))
        if not radius_squared>0:raise ValueError('OVERLAY_CIRCLE_INVALID')
        circles[entry['id']]=(_ov_reader(entry['center'][0]),_ov_reader(entry['center'][1]),radius_squared)
        fill=entry.get('fill','NONE')
        if fill not in ('NONE','LIGHT','MEDIUM'):raise ValueError('OVERLAY_CIRCLE_FILL_INVALID')
        if fill!='NONE':circle_fills[entry['id']]=fill
    points={};coordinates={};unnamed=set();point_looks={}
    for entry in raw.get('points',[]):
        if not isinstance(entry,dict):raise ValueError('OVERLAY_POINT_INVALID')
        ident=entry.get('id')
        if not isinstance(ident,str) or ident in points:raise ValueError('OVERLAY_POINT_INVALID')
        # (marker / color) the dot's own look, read from the raw field: OPEN is a hollow circle, a colour is a palette group's line colour
        if entry.get('marker','FILLED') not in ('FILLED','OPEN'):raise ValueError('OVERLAY_POINT_MARKER_INVALID')
        if 'color' in entry and entry['color'] not in GRAPH_COLOR_LINES:raise ValueError('OVERLAY_COLOR_INVALID')
        point_looks[ident]={'open':entry.get('marker')=='OPEN','color':entry.get('color')}
        if 'curveX' in entry:
            pair_family=plan.get('family')=='piecewise-discontinuous'
            x=_ov_reader(entry.get('curveX'));lo,hi=[None,None] if pair_family else plan.get('domain',[None,None])
            if lo is not None and not lo<=float(S.N(x,30))<=hi:raise ValueError('OVERLAY_POINT_OUTSIDE_SOURCE_DOMAIN')
            y=_ov_curve_value(plan,x,entry.get('on') if pair_family else entry.get('curve'))
        elif 'intersect' in entry:
            pair=entry.get('intersect')
            if not isinstance(pair,list) or len(pair)!=2:raise ValueError('OVERLAY_POINT_INVALID')
            first=by_line.get(pair[0]);second=by_line.get(pair[1])
            if isinstance(pair[0],str) and (pair[0]=='curve' or pair[0].startswith('curve:')) and first is None:
                ring=circles.get(pair[1])
                if ring is None:raise ValueError('OVERLAY_POINT_UNKNOWN')
                x,y=_ov_curve_circle_root(plan,ring,pair[0],entry.get('pick'))
            elif (first is None and pair[0] in circles) or (second is None and pair[1] in circles):
                line=first if first is not None else second;ring=circles.get(pair[1] if first is not None else pair[0])
                if line is None or ring is None:raise ValueError('OVERLAY_POINT_UNKNOWN')
                x,y=_ov_circle_line_root(line,ring,entry.get('pick'))
            elif first is None or second is None:raise ValueError('OVERLAY_POINT_UNKNOWN')
            elif first['kind']=='VERTICAL' and second['kind']=='VERTICAL':raise ValueError('OVERLAY_LINE_PARALLEL')
            elif first['kind']=='VERTICAL':x=first['x'];y=second['slope']*x+second['intercept']
            elif second['kind']=='VERTICAL':x=second['x'];y=first['slope']*x+first['intercept']
            else:
                if first['slope']==second['slope']:raise ValueError('OVERLAY_LINE_PARALLEL')
                x=(second['intercept']-first['intercept'])/(first['slope']-second['slope']);y=first['slope']*x+first['intercept']
        elif 'axis' in entry:
            value=_ov_reader(entry.get('value'))
            if entry.get('axis')=='x':x,y=value,S.Integer(0)
            elif entry.get('axis')=='y':x,y=S.Integer(0),value
            else:raise ValueError('OVERLAY_POINT_INVALID')
        elif 'x' in entry and 'y' in entry:
            x,y=_ov_reader(entry['x']),_ov_reader(entry['y'])
        else:raise ValueError('OVERLAY_POINT_INVALID')
        if 'onCircle' in entry:
            ring=circles.get(entry['onCircle'])
            if ring is None or abs(float(S.N((x-ring[0])**2+(y-ring[1])**2-ring[2],40)))>1e-12:raise ValueError('OVERLAY_POINT_NOT_ON_CIRCLE')
        points[ident]=(x,y)
        if 'marker' not in entry and any(x==end[0] and y==end[1] for end in _ov_open_endpoints(plan)):point_looks[ident]['open']=True
        if entry.get('unnamed') is True:unnamed.add(ident)
        if entry.get('coordinates') is True:
            if not (_ov_surd_form(x) and _ov_surd_form(y)):raise ValueError('COORDINATE_SURD_FORM_UNSUPPORTED')
            coordinates[ident]=(x,y)
    def point_ref(value):
        if value not in points:raise ValueError('OVERLAY_POINT_UNKNOWN')
        return points[value]
    segments=[]
    for entry in raw.get('segments',[]):
        if not isinstance(entry,dict):raise ValueError('OVERLAY_SEGMENT_INVALID')
        row={'id':entry.get('id'),'from':point_ref(entry.get('from')),'to':point_ref(entry.get('to')),'dashed':entry.get('dashed',False)}
        if 'color' in entry:
            if entry['color'] not in GRAPH_COLOR_LINES or entry.get('dashed',False):raise ValueError('OVERLAY_COLOR_INVALID')
            row['color']=entry['color']
        if entry.get('length') is True:
            (x1,y1),(x2,y2)=row['from'],row['to'];row['lengthCodes']=_ov_length_codes(S.sqrt(S.expand((x2-x1)**2+(y2-y1)**2)))
        segments.append(row)
    guides=[]
    for entry in raw.get('guides',[]):
        if not isinstance(entry,dict):raise ValueError('OVERLAY_GUIDE_INVALID')
        point=point_ref(entry.get('from'));axis=entry.get('axis','BOTH')
        if axis not in ('x','y','BOTH'):raise ValueError('OVERLAY_GUIDE_INVALID')
        guides.append({'id':entry.get('id'),'from':point,'axis':axis,'dashed':entry.get('dashed',True)})
    polygons=[]
    for entry in raw.get('polygons',[]):
        if not isinstance(entry,dict) or not isinstance(entry.get('points'),list) or not 3<=len(entry['points'])<=6:raise ValueError('OVERLAY_POLYGON_INVALID')
        label=entry.get('label');label_kind=entry.get('labelKind')
        if label is None:
            if label_kind is not None:raise ValueError('OVERLAY_POLYGON_LABEL_KIND_WITHOUT_LABEL')
        else:
            if label_kind is None:label_kind='MATH'
            if label_kind not in ('MATH','TEXT'):raise ValueError('OVERLAY_POLYGON_LABEL_KIND_INVALID')
            if not isinstance(label,str) or not label.strip() or len(label)>40 or any(ord(char)<32 for char in label) or (label_kind=='MATH' and not re.fullmatch(r'[0-9A-Za-z=+\-*/().\^ ]{1,40}',label)):raise ValueError('OVERLAY_POLYGON_LABEL_INVALID')
        if entry.get('fill','LIGHT') not in ('LIGHT','MEDIUM','NONE',*GRAPH_COLOR_LINES):raise ValueError('OVERLAY_FILL_INVALID')
        polygons.append({'id':entry.get('id'),'points':[point_ref(value) for value in entry['points']],'fill':entry.get('fill','LIGHT'),'label':label,'labelKind':label_kind})
    names=[];seen_names=set()
    for entry in raw.get('names',[]):
        if not isinstance(entry,dict):raise ValueError('OVERLAY_NAME_INVALID')
        ident=entry.get('id');text=entry.get('text')
        math_kind=entry.get('labelKind') or ('MATH' if 'curveX' in entry and isinstance(text,str) and re.fullmatch(r'[A-Za-z0-9 ()]{1,10}',text) else 'TEXT')
        if math_kind not in ('TEXT','MATH'):raise ValueError('OVERLAY_NAME_INVALID')
        pattern=OV_NAME_PATTERN if math_kind=='TEXT' else r'[0-9A-Za-z=+\-*/().^ ]{1,40}'
        if not isinstance(ident,str) or ident in seen_names or not isinstance(text,str) or text!=text.strip() or not re.fullmatch(pattern,text):raise ValueError('OVERLAY_NAME_INVALID')
        seen_names.add(ident);forms=[key for key in ('segment','line','curveX') if key in entry]
        if len(forms)!=1 or (math_kind=='MATH' and forms[0]!='curveX'):raise ValueError('OVERLAY_NAME_INVALID')
        row={'id':ident,'text':text,'form':forms[0],'labelKind':math_kind,'labelValues':entry.get('labelValues')}
        if forms[0]=='segment':
            if entry['segment'] not in [segment['id'] for segment in segments]:raise ValueError('OVERLAY_NAME_TARGET_UNKNOWN')
            row['ref']=entry['segment']
        elif forms[0]=='line':
            if entry['line'] not in by_line:raise ValueError('OVERLAY_NAME_TARGET_UNKNOWN')
            row['ref']=entry['line']
        else:
            x=_ov_reader(entry['curveX']);lo,hi=plan.get('domain',[None,None])
            if lo is not None and not lo<=float(S.N(x,30))<=hi:raise ValueError('OVERLAY_POINT_OUTSIDE_SOURCE_DOMAIN')
            row['at']=(float(S.N(x,30)),float(S.N(_ov_curve_value(plan,x,entry.get('curve')),30)))
        names.append(row)
    quadrants=[];seen_quadrants=set()
    for entry in raw.get('quadrants',[]) or []:
        # quadrants (E31): read again from the raw field here
        if not isinstance(entry,dict) or set(entry)-{'id','quadrant','label','fill'}:raise ValueError('OVERLAY_QUADRANT_INVALID')
        number=entry.get('quadrant');label=entry.get('label');fill=entry.get('fill')
        if not isinstance(entry.get('id'),str) or isinstance(number,bool) or number not in (1,2,3,4) or number in seen_quadrants:raise ValueError('OVERLAY_QUADRANT_INVALID')
        if label is None and fill is None:raise ValueError('OVERLAY_QUADRANT_INVALID')
        if label is not None and (not isinstance(label,str) or label!=label.strip() or not re.fullmatch(r'[가-힣A-Za-z0-9 ()]{1,12}',label)):raise ValueError('OVERLAY_QUADRANT_INVALID')
        if fill is not None and fill not in ('LIGHT','MEDIUM'):raise ValueError('OVERLAY_QUADRANT_INVALID')
        seen_quadrants.add(number);quadrants.append({'id':entry['id'],'quadrant':number,'label':label,'fill':fill})
    callouts=[];seen_callouts=set();required_rows=plan.get('requiredPoints') if isinstance(plan.get('requiredPoints'),list) else []
    for entry in raw.get('callouts',[]) or []:
        # callouts (G12-1): a label pulled out on a leader that starts on its own point; read again here from the raw field
        if not isinstance(entry,dict) or set(entry)-{'id','point','text','direction','labelKind'}:raise ValueError('OVERLAY_CALLOUT_INVALID')
        ident=entry.get('id');text=entry.get('text');ref=entry.get('point')
        if not isinstance(ident,str) or ident in seen_callouts or not isinstance(ref,str) or not isinstance(text,str) or text!=text.strip() or not text:raise ValueError('OVERLAY_CALLOUT_INVALID')
        seen_callouts.add(ident)
        kind=entry.get('labelKind') or ('TEXT' if re.search('[가-힣]',text) else 'MATH')
        if kind not in ('TEXT','MATH') or (kind=='TEXT' and not re.fullmatch(r'[가-힣A-Za-z0-9 (),.+\-=αβγθ′√]{1,14}' if any(mark in text for mark in ',αβγθ′√') else OV_NAME_PATTERN,text)) or (kind=='MATH' and not re.fullmatch(r'[0-9A-Za-zαβγδθπ′√=+*/().^ ,_-]{1,20}',text)):raise ValueError('OVERLAY_CALLOUT_INVALID')
        if ref in points:dot=ref;at=(float(S.N(points[ref][0],30)),float(S.N(points[ref][1],30)))
        else:
            index=next((i for i,point in enumerate(required_rows) if isinstance(point,dict) and point.get('id')==ref),None)
            if index is None or required_rows[index].get('marker')=='NONE':raise ValueError('OVERLAY_CALLOUT_INVALID')
            dot='required-point-'+str(index+1)
            at=tuple(float(S.N(_ov_reader(required_rows[index][k]),30)) if isinstance(required_rows[index][k],str) else float(required_rows[index][k]) for k in ('x','y'))
        callouts.append({'id':ident,'dot':dot,'at':at,'text':text,'labelKind':kind})
    circle_regions=[]
    for entry in raw.get('circleRegions',[]) or []:
        if isinstance(entry,dict) and 'boundary' in entry:
            circle_regions.append(_ov_boundary_region(plan,entry,circles,points));continue
        if not isinstance(entry,dict) or set(entry)-{'id','circle','from','to','side','fill'} or entry.get('circle') not in circles or entry.get('from') not in points or entry.get('to') not in points or entry.get('from')==entry.get('to'):raise ValueError('OVERLAY_CIRCLE_REGION_INVALID')
        if entry.get('side') not in ('ABOVE','BELOW','LEFT','RIGHT') or entry.get('fill','LIGHT') not in ('LIGHT','MEDIUM'):raise ValueError('OVERLAY_CIRCLE_REGION_INVALID')
        circle_regions.append({'id':entry['id'],'circle':entry['circle'],'from':entry['from'],'to':entry['to'],'side':entry['side'],'fill':entry.get('fill','LIGHT')})
    return {'angleMarks':_ov_angle_marks(plan,raw,points,by_line),'callouts':callouts,'circleFills':circle_fills,'circleRegions':circle_regions,'circles':circles,'quadrants':quadrants,'lines':lines,'points':points,'segments':segments,'guides':guides,'polygons':polygons,'coordinates':coordinates,'unnamed':unnamed,'names':names,'lattice':_ov_lattice(plan,raw.get('latticePoints')),'pointLooks':point_looks}

OV_DIGIT=lambda text:[format(0x30+int(d),'X') for d in str(text)]

def _ov_int_codes(value):
    """MathJax glyph codes (data-c) of a rational number: a minus sign (U+2212), then its digits; a fraction (E31) stacks, so its numerator digits come before its denominator digits."""
    value=S.Rational(value)
    return (['2212'] if value<0 else [])+OV_DIGIT(abs(int(value.p)))+(OV_DIGIT(int(value.q)) if value.q!=1 else [])

def _ov_surd_terms(value):
    """(G5b) The observer's own reading of a coordinate: (terms, denominator) with value = (a + b*sqrt(r)) / d, a, b, d integers (d > 0, a may be 0), one squarefree radicand r,
    the integer term first; None for a rational or any other form (a second radical, a nested radical)."""
    if value.is_Rational:return None
    p=S.Integer(0);q=S.Integer(0);radicand=None
    for term in S.Add.make_args(S.expand(S.radsimp(value))):
        coefficient,radical=term.as_coeff_Mul()
        if not coefficient.is_Rational:return None
        if radical==1:p+=coefficient;continue
        if not radical.is_Pow or radical.exp!=S.Rational(1,2) or not radical.base.is_Integer or radical.base<2 or radicand not in (None,radical.base):return None
        radicand=radical.base;q+=coefficient
    if radicand is None or q==0:return None
    d=S.ilcm(p.q,q.q);a=int(p*d)
    return ([(a,None)] if a else [])+[(int(q*d),int(radicand))],int(d)

def _ov_surd_form(value):
    value=S.expand(S.radsimp(S.sympify(value)))   # an exact curve value such as (-3-sqrt(5))**2+6*(-3-sqrt(5))+4 is the rational 0 only once expanded
    return value.is_Rational or _ov_surd_terms(value) is not None

def _ov_coordinate_codes(value):
    """(G5b) Glyph codes of a coordinate written as an integer, a fraction or p+q*sqrt(r) over a denominator: terms in reading order (+ is U+002B, - is U+2212), the radicand
    digits before the radical U+221A (MathJax draws the radicand first), then the denominator digits (a stacked fraction reads numerator first)."""
    value=S.expand(S.radsimp(S.sympify(value)))
    if value.is_Rational:return _ov_int_codes(value)
    rows=_ov_surd_terms(value)
    if rows is None:raise ValueError('COORDINATE_SURD_FORM_UNSUPPORTED')
    terms,denominator=rows;out=[]
    for index,(coefficient,base) in enumerate(terms):
        out+=['2212'] if coefficient<0 else (['2B'] if index else [])
        if base is None:out+=OV_DIGIT(abs(coefficient))
        else:out+=(OV_DIGIT(abs(coefficient)) if abs(coefficient)!=1 else [])+OV_DIGIT(base)+['221A']
    return out+(OV_DIGIT(denominator) if denominator!=1 else [])

def _ov_length_codes(value):
    """Glyph codes of a segment length written as an integer, a fraction or p*sqrt(q): the digits (numerator then denominator), or the coefficient, the radicand digits and then the radical U+221A (MathJax order)."""
    value=value if value.is_Integer else S.simplify(value)
    if value.is_Integer:return OV_DIGIT(int(value))
    if value.is_Rational and value>0:return OV_DIGIT(int(value.p))+OV_DIGIT(int(value.q))   # a fraction (G12-3): the numerator digits, then the denominator digits
    coefficient,radical=value.as_coeff_Mul()
    if coefficient.is_Integer and coefficient>0 and radical.is_Pow and radical.exp==S.Rational(1,2) and radical.base.is_Integer and radical.base>1:
        return (OV_DIGIT(int(coefficient)) if coefficient!=1 else [])+OV_DIGIT(int(radical.base))+['221A']   # MathJax draws the radicand before the radical sign (as in a coordinate)
    raise ValueError('OVERLAY_SEGMENT_LENGTH_UNSUPPORTED')

def _ov_lattice(plan,entry):
    """graphPlan.overlays.latticePoints enumerated again from the raw field with the observer's own exact curve: {'points':[(x,y)],'columns':{x:(count,top)},'counts':bool}, or None."""
    if entry is None:return None
    if not isinstance(entry,dict):raise ValueError('OVERLAY_LATTICE_INVALID')
    region=entry.get('region');span=entry.get('xRange');strict=entry.get('strict',True)
    if region not in ('BELOW_CURVE','ABOVE_CURVE') or not isinstance(span,list) or len(span)!=2 or any(isinstance(v,bool) or not isinstance(v,int) for v in span) or span[0]>span[1]:raise ValueError('OVERLAY_LATTICE_INVALID')
    bound=entry.get('yMin' if region=='BELOW_CURVE' else 'yMax')
    if isinstance(bound,bool) or not isinstance(bound,int) or not isinstance(strict,bool):raise ValueError('OVERLAY_LATTICE_INVALID')
    points=[];columns={}
    for x in range(span[0],span[1]+1):
        y_curve=_ov_curve_value(plan,S.Integer(x),entry.get('curve'))
        if region=='BELOW_CURVE':
            ys=[y for y in range(bound,int(S.ceiling(y_curve))+(0 if strict else 1)) if (y<y_curve if strict else y<=y_curve)]
        else:
            ys=[y for y in range(int(S.floor(y_curve)),bound+1) if (y>y_curve if strict else y>=y_curve)]
        if ys:columns[x]=(len(ys),max(ys));points.extend((x,y) for y in ys)
    if 'color' in entry and entry['color'] not in GRAPH_COLOR_LINES:raise ValueError('OVERLAY_COLOR_INVALID')
    return {'points':points,'columns':columns,'counts':entry.get('counts',False) is True,'color':entry.get('color')}

def _ov_final_window(viewport,plan=None):
    """The window a graph figure is drawn in. The figure shows its axes, so the origin and the unit points (1,0) and (0,1) must lie strictly inside it; when one does not (a
    framed window that stops short of y=1, say) the drawing window is the plan's window widened by 8 % of the whole span on every side, the rule of visual_engine/viewport.py
    restated here from the plan. Every overlay line is cut by this window, not by the plan's own."""
    xmin,xmax,ymin,ymax=viewport
    if plan is not None and isinstance(plan.get('axisFold'),dict):return list(viewport)   # a folded figure does not hold the origin: the window is the plan's own
    unit_points=((0.0,0.0),(1.0,0.0),(0.0,1.0))
    if plan is not None and 'axisScale' in plan:unit_points=((0.0,0.0),)   # (G18c) a declared axisScale frame is never widened for the unit points
    # A squeezed frame (the plan records axisRatio other than 1: a tall figure drawn at a smaller y scale) is not widened either: widening each axis by its own span would break the recorded ratio.
    if plan is not None and isinstance(plan.get('axisRatio'),(int,float)) and not isinstance(plan.get('axisRatio'),bool) and plan['axisRatio']!=1:unit_points=((0.0,0.0),)
    if all(xmin<x<xmax and ymin<y<ymax for x,y in unit_points):return list(viewport)
    xs=[xmin,xmax]+[x for x,_ in unit_points];ys=[ymin,ymax]+[y for _,y in unit_points]
    lo_x,hi_x,lo_y,hi_y=min(xs),max(xs),min(ys),max(ys);dx=(hi_x-lo_x)*.08;dy=(hi_y-lo_y)*.08
    return [lo_x-dx,hi_x+dx,lo_y-dy,hi_y+dy]

def _ov_clip(viewport,line):
    xmin,xmax,ymin,ymax=viewport
    if line['kind']=='VERTICAL':
        x=float(line['x']);return [(x,ymin),(x,ymax)]
    m=float(line['slope']);q=float(line['intercept']);ends=[]
    for x in (xmin,xmax):
        y=m*x+q
        if ymin-1e-6<=y<=ymax+1e-6:ends.append((x,max(ymin,min(ymax,y))))
    if m!=0:
        for y in (ymin,ymax):
            x=(y-q)/m
            if xmin-1e-6<=x<=xmax+1e-6 and not any(abs(x-a)<1e-6 for a,_ in ends):ends.append((max(xmin,min(xmax,x)),y))
    return ends[:2]

OV_LINE_AT_TOLERANCE=.4      # lineAt: the label's place along its drawn line (0 = left end) is within this fraction of the place the plan names
OV_LABEL_STRICT_OWN_MAX_PX=12.0
OV_LABEL_STRICT_MARGIN_PX=12.0
OV_LABEL_LOOSE_OWN_MAX_PX=60.0
OV_LABEL_LOOSE_MARGIN_PX=-8.0
OV_COORDINATE_LABEL_OWN_MAX_PX=60.0
OV_COORDINATE_LABEL_MARGIN_PX=4.0
OV_LEADER_TOLERANCE_PX=1.5
OV_NAME_PATTERN=r'[가-힣A-Za-z0-9 ()]{1,10}'
OV_NAME_CURVE_ANCHOR_MAX_PX=48.0
OV_NAME_CURVE_OWN_MAX_PX=18.0
OV_NAME_CURVE_MARGIN_PX=6.0
OV_CALLOUT_LEADER_MIN_PX=8.0       # a callout's leader is long enough to be seen
OV_CALLOUT_START_SLACK_PX=3.0      # where the leader leaves its own dot it may touch the stroke the dot sits on

def _ov_point_segment_distance(point,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];length2=dx*dx+dy*dy
    t=0.0 if length2<=1e-18 else max(0.0,min(1.0,((point[0]-a[0])*dx+(point[1]-a[1])*dy)/length2))
    return math.hypot(point[0]-(a[0]+t*dx),point[1]-(a[1]+t*dy))

def _ov_point_box_distance(point,box):
    return math.hypot(max(box[0]-point[0],0.0,point[0]-box[0]-box[2]),max(box[1]-point[1],0.0,point[1]-box[1]-box[3]))

def _ov_segment_hits_box(a,b,box):
    dx,dy=b[0]-a[0],b[1]-a[1];low,high=0.0,1.0
    for p,q in ((-dx,a[0]-box[0]),(dx,box[0]+box[2]-a[0]),(-dy,a[1]-box[1]),(dy,box[1]+box[3]-a[1])):
        if p==0:
            if q<0:return False
        else:
            t=q/p
            if p<0:low=max(low,t)
            else:high=min(high,t)
            if low>high:return False
    return True

def _ov_box_segment_distance(box,a,b):
    """Distance from a label box to a drawn segment (0 when they touch): exact, from the end points and the four corners."""
    if _ov_segment_hits_box(a,b,box):return 0.0
    corners=((box[0],box[1]),(box[0]+box[2],box[1]),(box[0],box[1]+box[3]),(box[0]+box[2],box[1]+box[3]))
    return min(_ov_point_box_distance(a,box),_ov_point_box_distance(b,box),*[_ov_point_segment_distance(corner,a,b) for corner in corners])

def _ov_collinear(own,other,tolerance=0.5):
    """True when the drawn segment `other` lies on the line through `own` (both end points within `tolerance` px): the same line drawn twice
    (a polygon edge or a segment over an overlay line) is not a competitor for a label."""
    (ax,ay),(bx,by)=own;length=math.hypot(bx-ax,by-ay)
    if length<=1e-9:return False
    return all(abs((bx-ax)*(ay-p[1])-(ax-p[0])*(by-ay))/length<=tolerance for p in other)

def _ov_glyph_codes(node):
    return [(child.get('data-c') or '').upper() for child in node.iter() if child.tag.split('}')[-1]=='path' and child.get('data-c')]

def _ov_codes_match(got,want):
    return len(got)==len(want) and all(code in allowed for code,allowed in zip(got,want))

def _ov_logb_operands(text):
    """Read the two operands of one literal logb call independently of the typesetter."""
    depth=0;separator=None
    for index,char in enumerate(text):
        if char=='(':depth+=1
        elif char==')':
            depth-=1
            if depth<0:return None
        elif char==',' and depth==0:
            if separator is not None:return None
            separator=index
    if depth or separator is None:return None
    base,argument=text[:separator].strip(),text[separator+1:].strip()
    return (base,argument) if base and argument else None

def _ov_math_callout_matches(node,text):
    if node.get('data-text') is not None:return False
    call=re.match(r'(?:(?P<lhs>[A-Za-zαβγδθπ])\s*=\s*)?logb\s*\(',text)
    if call is None:return _ov_codes_match(_ov_glyph_codes(node),_ov_label_codes(text))
    operands=_ov_logb_operands(text[call.end():-1]) if text.endswith(')') else None
    if operands is None:return False
    base,argument=operands
    prefix=_ov_label_codes(call['lhs']+'=') if call['lhs'] else []
    math_groups=[group for group in node.iter() if group.get('data-mml-node')=='math']
    if len(math_groups)!=1:return False
    children=list(math_groups[0]);operator_at=len(prefix)
    if len(children)!=operator_at+3:return False
    operator,application,argument_group=children[operator_at:]
    if [group.get('data-mml-node') for group in (operator,application,argument_group)]!=['msub','mo','mrow'] or len(operator)!=2:
        return False
    upright,subscript=operator
    if upright.get('data-mml-node')!='mi' or _ov_glyph_codes(upright)!=['6C','6F','67']:return False
    # The locked MathJax serializer draws a real, lowered subscript at reduced scale.
    subscript_transform=re.fullmatch(r'translate\(([\d.]+),(-[\d.]+)\) scale\(([\d.]+)\)',subscript.get('transform',''))
    if subscript_transform is None:return False
    try:dx,dy,scale=map(float,subscript_transform.groups())
    except ValueError:return False
    if not (math.isfinite(dx) and math.isfinite(dy) and dx>0 and dy<0 and 0<scale<1):return False
    # U+2061 is a single empty function-application glyph in this exact slot.
    glyphs=[child for child in node.iter() if child.tag.split('}')[-1]=='path']
    paths=[child for child in math_groups[0].iter() if child.tag.split('}')[-1]=='path']
    if len(application)!=1 or application[0] not in paths or application[0].get('data-c')!='2061' or application[0].get('d')!='':
        return False
    if glyphs!=paths or any(not child.get('data-c') or not child.get('d') for child in paths if child is not application[0]):
        return False
    got_prefix=[code for group in children[:operator_at] for code in _ov_glyph_codes(group)]
    return (_ov_codes_match(got_prefix,prefix) and _ov_codes_match(_ov_glyph_codes(subscript),_ov_label_codes(base)) and
            _ov_codes_match(_ov_glyph_codes(argument_group),_ov_label_codes('('+argument+')')))

def _ov_color_errors(node,color,code):
    """(G12-2) The stroke of one drawn overlay line or segment against the plan's colour name: a coloured one wears the palette's line colour at the colour width, a plain one
    wears no palette colour (a colour the plan did not declare is as wrong as a missing one)."""
    stroke=node.get('stroke')
    if color is None:return [code] if stroke in GRAPH_COLOR_LINES.values() else []
    try:width=float(node.get('stroke-width') or 0)
    except ValueError:return [code]
    return [] if stroke==GRAPH_COLOR_LINES[color] and abs(width-GRAPH_COLOR_LINE_WIDTH)<1e-6 else [code]

OV_OPEN_DOT_MIN_STROKE=1.4   # a hollow overlay dot's ring is at least this wide (px), so it reads as a circle and not as a speck
def _ov_dot_look_errors(node,open_dot,color,code):
    """(marker / color) One drawn overlay dot against the plan's look: a coloured dot is filled and ringed in the palette's line colour; an OPEN one has the figure's white inside and a ring in
    that colour (black without one) at least OV_OPEN_DOT_MIN_STROKE wide; a plain one wears no palette colour and is not white. A look the plan did not declare is as wrong as a missing one."""
    fill=(node.get('fill') or '').lower();stroke=(node.get('stroke') or '').lower();line=GRAPH_COLOR_LINES[color] if color else None
    white=fill in ('#fff','#ffffff','white')
    if open_dot:
        try:width=float(node.get('stroke-width') or 0)
        except ValueError:return [code]
        ring_ok=stroke==line if line else stroke in ('#111','#000','black')
        return [] if white and ring_ok and width>=OV_OPEN_DOT_MIN_STROKE and node.get('data-state')=='OPEN' else [code]
    if line:return [] if fill==line and stroke==line else [code]
    return [] if not white and fill not in GRAPH_COLOR_LINES.values() and stroke not in GRAPH_COLOR_LINES.values() and node.get('data-state')!='OPEN' else [code]

def overlays_audit(plan,svg,transform):
    raw=plan.get('overlays')
    if raw is None:return None
    errors=[]
    try:
        expected=_ov_expected(plan)
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:
            return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        ox,oy,sx,sy=[transform[key] for key in ('originX','originY','sx','sy')]
        to_data=lambda px,py:((px-ox)/sx,(oy-py)/sy)
        xtol=.35/(sx*transform['displayScale']);ytol=.35/(sy*transform['displayScale'])
        root=ET.fromstring(svg)
        lines={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='line'}
        circles={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle'}
        polylines={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='polyline'}
        def read_line(ident):
            node=lines.get(ident)
            if node is None:return None
            try:return [to_data(float(node.get('x1')),float(node.get('y1'))),to_data(float(node.get('x2')),float(node.get('y2')))]
            except (TypeError,ValueError):return None
        def read_circle(ident):
            node=circles.get(ident)
            if node is None:return None
            try:return to_data(float(node.get('cx')),float(node.get('cy')))
            except (TypeError,ValueError):return None
        def read_polyline(ident):
            node=polylines.get(ident)
            if node is None:return None
            try:
                values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
                return [to_data(values[i],values[i+1]) for i in range(0,len(values)-1,2)]
            except (TypeError,ValueError,IndexError):return None
        def near(a,b,tolerance_x=xtol,tolerance_y=ytol):
            return abs(a[0]-b[0])<=max(tolerance_x,1e-6*max(1,abs(b[0]))) and abs(a[1]-b[1])<=max(tolerance_y,1e-6*max(1,abs(b[1])))
        claimed=set()
        for line in expected['lines']:
            obj_id='overlay-line-'+str(line['id']);claimed.add(obj_id)
            got=read_line(obj_id)
            if got is None:errors.append('OVERLAY_LINE_MISSING:'+str(line['id']));continue
            # the composed figure is cut by its final window, the bare model (no labels) by the plan's own
            want=_ov_clip(_ov_final_window(plan['viewport'],plan) if 'data-label-kind' in svg else plan['viewport'],line)
            if len(want)!=2:errors.append('OVERLAY_LINE_OUTSIDE_VIEWPORT:'+str(line['id']));continue
            if not (near(got[0],want[0]) and near(got[1],want[1]) or near(got[0],want[1]) and near(got[1],want[0])):errors.append('OVERLAY_LINE_MISMATCH:'+str(line['id']))
            if 'data-label-kind' in svg:
                # style (E31): a DASHED overlay line carries a stroke-dasharray, a SOLID one (the default) none
                if (lines[obj_id].get('stroke-dasharray') is not None)!=(line.get('style')=='DASHED'):errors.append('OVERLAY_LINE_STYLE_MISMATCH:'+str(line['id']))
                errors+=_ov_color_errors(lines[obj_id],line.get('color'),'OVERLAY_COLOR_MISMATCH:'+str(line['id']))
                if line.get('asymptote'):
                    # an asymptote line is thinner than an axis (1.2): it must not read as one
                    try:weight=float(lines[obj_id].get('stroke-width'))
                    except (TypeError,ValueError):weight=None
                    if weight is None or weight>1.0+1e-9:errors.append('OVERLAY_ASYMPTOTE_LINE_TOO_HEAVY:'+str(line['id']))
        for ident,(x,y) in expected['points'].items():
            claimed.add(ident);got=read_circle(ident)
            if got is None:errors.append('OVERLAY_POINT_MISSING:'+ident)
            elif not near(got,(float(S.N(x,30)),float(S.N(y,30)))):errors.append('OVERLAY_POINT_MISMATCH:'+ident)
            else:
                look=expected['pointLooks'][ident];errors+=_ov_dot_look_errors(circles[ident],look['open'],look['color'],'OVERLAY_POINT_LOOK_MISMATCH:'+ident)
        # circles (G6): centre, radius and a single scale for both axes (a circle drawn as an ellipse is refused), all recomputed from the raw field
        for ident,(cx,cy,r2) in expected['circles'].items():
            oid='overlay-circle-'+str(ident);claimed.add(oid);node=circles.get(oid)
            if node is None:errors.append('OVERLAY_CIRCLE_MISSING:'+str(ident));continue
            if abs(sx-sy)>.005*max(sx,sy):errors.append('OVERLAY_CIRCLE_NOT_EQUAL_SCALE:'+str(ident))
            try:
                centre=to_data(float(node.get('cx')),float(node.get('cy')));radius=float(node.get('r'))/sx
            except (TypeError,ValueError):errors.append('OVERLAY_CIRCLE_UNREADABLE:'+str(ident));continue
            if not near(centre,(float(S.N(cx,30)),float(S.N(cy,30)))):errors.append('OVERLAY_CIRCLE_CENTER_MISMATCH:'+str(ident))
            want=math.sqrt(float(S.N(r2,30)))
            if abs(radius-want)>max(.5/(sx*transform['displayScale']),1e-3*want):errors.append('OVERLAY_CIRCLE_RADIUS_MISMATCH:'+str(ident))
        # circle fill (G6b): a shaded disk is a second circle element under the outline, same centre and radius, no stroke; an unshaded circle has none
        palette={'LIGHT':'#e4e7ec','MEDIUM':'#c7ccd5'}
        for ident,(cx,cy,r2) in expected['circles'].items():
            node=circles.get('overlay-circle-'+str(ident)+'-fill')
            if ident not in expected['circleFills']:
                if node is not None:errors.append('OVERLAY_CIRCLE_FILL_UNDECLARED:'+str(ident))
                continue
            if node is None:errors.append('OVERLAY_CIRCLE_FILL_MISSING:'+str(ident));continue
            try:centre=to_data(float(node.get('cx')),float(node.get('cy')));radius=float(node.get('r'))/sx
            except (TypeError,ValueError):errors.append('OVERLAY_CIRCLE_FILL_UNREADABLE:'+str(ident));continue
            want=math.sqrt(float(S.N(r2,30)))
            if not near(centre,(float(S.N(cx,30)),float(S.N(cy,30)))) or abs(radius-want)>max(.5/(sx*transform['displayScale']),1e-3*want):errors.append('OVERLAY_CIRCLE_FILL_MISMATCH:'+str(ident))
            if node.get('fill')!=palette[expected['circleFills'][ident]]:errors.append('OVERLAY_CIRCLE_FILL_COLOR_MISMATCH:'+str(ident))
            if node.get('stroke') not in (None,'none'):errors.append('OVERLAY_CIRCLE_FILL_STROKE_PRESENT:'+str(ident))
        # circleRegions (G6b): the circular segment is one path M P A r r 0 large sweep Q L P Z; the arc's radius, both flags and the three corners are recomputed here
        paths={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='path'}
        for region in expected['circleRegions']:
            ident='overlay-circle-region-'+str(region['id']);claimed.add(ident);node=paths.get(ident)
            if node is None:errors.append('OVERLAY_CIRCLE_REGION_MISSING:'+str(region['id']));continue
            if 'pieces' in region:
                if region.get('label'):claimed.add(ident+'-label')
                _ov_check_boundary_path(plan,region,node,expected,to_data,sx,transform['displayScale'],near,errors)
                if node.get('fill')!=palette[region['fill']]:errors.append('OVERLAY_CIRCLE_REGION_FILL_MISMATCH:'+str(region['id']))
                if node.get('stroke') not in (None,'none'):errors.append('OVERLAY_CIRCLE_REGION_STROKE_PRESENT:'+str(region['id']))
                continue
            cx,cy,r2=[float(S.N(v,30)) for v in expected['circles'][region['circle']]];radius=math.sqrt(r2)
            first=[float(S.N(v,30)) for v in expected['points'][region['from']]];second=[float(S.N(v,30)) for v in expected['points'][region['to']]]
            a0=math.atan2(first[1]-cy,first[0]-cx);ccw=(math.atan2(second[1]-cy,second[0]-cx)-a0)%(2*math.pi);mx,my=cx+radius*math.cos(a0+ccw/2),cy+radius*math.sin(a0+ccw/2)
            if region['side'] in ('ABOVE','BELOW'):
                offset=my-(first[1]+(second[1]-first[1])/(second[0]-first[0])*(mx-first[0]));wanted=offset>0 if region['side']=='ABOVE' else offset<0
            else:
                offset=mx-(first[0]+(second[0]-first[0])/(second[1]-first[1])*(my-first[1]));wanted=offset>0 if region['side']=='RIGHT' else offset<0
            angle=ccw if wanted else 2*math.pi-ccw;want_large=1 if angle>math.pi+1e-9 else 0;want_sweep=0 if wanted else 1
            tokens=re.findall(r'[MLAZ]|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('d') or '')
            if len(tokens)!=15 or [tokens[i] for i in (0,3,11,14)]!=['M','A','L','Z']:errors.append('OVERLAY_CIRCLE_REGION_PATH_INVALID:'+str(region['id']));continue
            try:
                n=[float(v) for v in tokens[1:3]+tokens[4:11]+tokens[12:14]]
                start=to_data(n[0],n[1]);end=to_data(n[7],n[8]);back=to_data(n[9],n[10]);rx,ry=n[2]/sx,n[3]/sx
            except (TypeError,ValueError):errors.append('OVERLAY_CIRCLE_REGION_PATH_INVALID:'+str(region['id']));continue
            if not (near(start,(first[0],first[1])) and near(end,(second[0],second[1])) and near(back,(first[0],first[1]))):errors.append('OVERLAY_CIRCLE_REGION_CORNER_MISMATCH:'+str(region['id']))
            if abs(rx-radius)>max(.5/(sx*transform['displayScale']),1e-3*radius) or abs(ry-radius)>max(.5/(sx*transform['displayScale']),1e-3*radius) or n[4]!=0:errors.append('OVERLAY_CIRCLE_REGION_RADIUS_MISMATCH:'+str(region['id']))
            if (int(n[5]),int(n[6]))!=(want_large,want_sweep):errors.append('OVERLAY_CIRCLE_REGION_ARC_SIDE_MISMATCH:'+str(region['id']))
            if node.get('fill')!=palette[region['fill']]:errors.append('OVERLAY_CIRCLE_REGION_FILL_MISMATCH:'+str(region['id']))
            if node.get('stroke') not in (None,'none'):errors.append('OVERLAY_CIRCLE_REGION_STROKE_PRESENT:'+str(region['id']))
        for segment in expected['segments']:
            ident='overlay-segment-'+str(segment['id']);claimed.add(ident);got=read_line(ident)
            if got is None:errors.append('OVERLAY_SEGMENT_MISSING:'+str(segment['id']));continue
            want=[(float(S.N(segment['from'][0],30)),float(S.N(segment['from'][1],30))),(float(S.N(segment['to'][0],30)),float(S.N(segment['to'][1],30)))]
            if not (near(got[0],want[0]) and near(got[1],want[1]) or near(got[0],want[1]) and near(got[1],want[0])):errors.append('OVERLAY_SEGMENT_MISMATCH:'+str(segment['id']))
            if 'data-label-kind' in svg:errors+=_ov_color_errors(lines[ident],segment.get('color'),'OVERLAY_COLOR_MISMATCH:'+str(segment['id']))
        for guide in expected['guides']:
            point=guide['from'];px,py=float(S.N(point[0],30)),float(S.N(point[1],30))
            wanted=[]
            if guide['axis'] in ('x','BOTH'):wanted.append(('overlay-guide-'+str(guide['id'])+'-x',[(px,py),(px,0.0)]))
            if guide['axis'] in ('y','BOTH'):wanted.append(('overlay-guide-'+str(guide['id'])+'-y',[(px,py),(0.0,py)]))
            for ident,want in wanted:
                claimed.add(ident);got=read_line(ident)
                if got is None:errors.append('OVERLAY_GUIDE_MISSING:'+str(guide['id']));continue
                if not (near(got[0],want[0]) and near(got[1],want[1]) or near(got[0],want[1]) and near(got[1],want[0])):errors.append('OVERLAY_GUIDE_MISMATCH:'+str(guide['id']))
        for polygon in expected['polygons']:
            ident='overlay-polygon-'+str(polygon['id']);claimed.add(ident)
            got=read_polyline(ident)
            want=[(float(S.N(x,30)),float(S.N(y,30))) for x,y in polygon['points']]
            if got is None:errors.append('OVERLAY_POLYGON_MISSING:'+str(polygon['id']));continue
            if len(got)!=len(want)+1 or any(not near(a,b) for a,b in zip(got,want)) or not near(got[-1],want[0]):errors.append('OVERLAY_POLYGON_MISMATCH:'+str(polygon['id']))
            if polygon['fill']!='NONE':
                claimed.add(ident+'-fill');fill=polylines.get(ident+'-fill',None) or root.find(f'.//*[@id="{ident}-fill"]')
                if fill is None:errors.append('OVERLAY_FILL_MISSING:'+str(polygon['id']))
                elif 'data-label-kind' in svg:
                    # (G12-2) the tint is the plan's own: a palette colour carries its tint colour and opacity, a gray one its gray (and no opacity)
                    tone=fill.get('fill');opacity=fill.get('fill-opacity')
                    if polygon['fill'] in GRAPH_COLOR_LINES:
                        if tone!=GRAPH_REGION_FILLS[polygon['fill']] or opacity is None or round(float(opacity),6)!=GRAPH_REGION_OPACITY[polygon['fill']]:errors.append('OVERLAY_COLOR_MISMATCH:'+str(polygon['id']))
                    elif tone!=GRAPH_REGION_FILLS[polygon['fill']] or opacity is not None:errors.append('OVERLAY_COLOR_MISMATCH:'+str(polygon['id']))
            if 'data-label-kind' in svg and ident in polylines:
                outline=polylines[ident]
                if polygon['fill'] in GRAPH_COLOR_LINES:
                    if outline.get('stroke')!=GRAPH_COLOR_LINES[polygon['fill']] or abs(float(outline.get('stroke-width') or 0)-GRAPH_COLOR_LINE_WIDTH)>1e-6:errors.append('OVERLAY_COLOR_MISMATCH:'+str(polygon['id']))
                elif outline.get('stroke') in GRAPH_COLOR_LINES.values():errors.append('OVERLAY_COLOR_MISMATCH:'+str(polygon['id']))
            if polygon['label'] is not None:claimed.add(ident+'-label')
        # (G13a) right-angle squares and equal-angle arcs: the final SVG is read back at the vertex the plan names, at the one scale of the plot, with the legs along the named rays
        marks=expected.get('angleMarks') or []
        if marks and 'data-label-kind' in svg:
            by_id={node.get('id'):node for node in root.iter() if node.get('id')}
            def pixels(ident):
                node=by_id.get(ident)
                if node is None:return None
                try:values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
                except ValueError:return None
                return [(values[i],values[i+1]) for i in range(0,len(values)-1,2)] if len(values)>=4 else None
            def data_direction(vec):
                x,y=vec[0]/sx,-vec[1]/sy;n=math.hypot(x,y);return (x/n,y/n) if n>1e-12 else None
            def turn(a,b):return math.degrees(math.acos(max(-1.0,min(1.0,a[0]*b[0]+a[1]*b[1]))))
            def along(direction,leg,either):
                if direction is None:return False
                angle=turn(direction,leg);return angle<=ANGLE_MARK_LEG_DEGREES or (either and angle>=180-ANGLE_MARK_LEG_DEGREES)
            for mark in marks:
                ident=str(mark['id']);right=mark['kind']=='RIGHT';unit_code='GRAPH_RIGHT_ANGLE_UNEQUAL_UNITS' if right else 'GRAPH_ANGLE_UNEQUAL_UNITS'
                if abs(sx-sy)>.005*max(sx,sy):errors.append(unit_code+':'+ident);continue
                vertex=(ox+mark['vertex'][0]*sx,oy-mark['vertex'][1]*sy);legs=mark['legs'];either=mark['either']
                if right:
                    object_id='overlay-rightangle-'+ident;claimed.add(object_id);pts=pixels(object_id)
                    if pts is None or len(pts)!=3:errors.append('GRAPH_RIGHT_ANGLE_MARK_MISSING:'+ident);continue
                    corner=(pts[0][0]+pts[2][0]-pts[1][0],pts[0][1]+pts[2][1]-pts[1][1]);u=(pts[0][0]-corner[0],pts[0][1]-corner[1]);w=(pts[2][0]-corner[0],pts[2][1]-corner[1])
                    if math.dist(corner,vertex)>ANGLE_MARK_VERTEX_PX:errors.append('GRAPH_RIGHT_ANGLE_MARK_NOT_AT_VERTEX:'+ident);continue
                    lu,lw=math.hypot(*u),math.hypot(*w)
                    if abs(lu-ANGLE_MARK_SQUARE_PX)>ANGLE_MARK_SQUARE_TOLERANCE_PX or abs(lu-lw)>.5:errors.append('GRAPH_RIGHT_ANGLE_MARK_NOT_SQUARE:'+ident);continue
                    if abs(u[0]*w[0]+u[1]*w[1])/(lu*lw)>math.sin(math.radians(ANGLE_MARK_LEG_DEGREES)):errors.append('GRAPH_RIGHT_ANGLE_MARK_NOT_SQUARE:'+ident);continue
                    du,dw=data_direction(u),data_direction(w)
                    straight=along(du,legs[0],either) and along(dw,legs[1],either);swapped=along(du,legs[1],either) and along(dw,legs[0],either)
                    if not (straight or swapped):errors.append('GRAPH_RIGHT_ANGLE_MARK_LEGS_MISMATCH:'+ident)
                    continue
                object_id='overlay-angle-'+ident;claimed.add(object_id+'-sector');sector=by_id.get(object_id+'-sector')
                tone=GRAPH_REGION_FILLS[mark['color']] if mark['color'] else '#d9d9d9'
                if sector is None:errors.append('GRAPH_ANGLE_SECTOR_MISSING:'+ident)
                elif (sector.get('fill') or '').lower()!=tone:errors.append('GRAPH_ANGLE_COLOR_MISMATCH:'+ident)
                for k in range(1,mark['arcs']+1):
                    arc_id=object_id+'-arc-'+str(k);claimed.add(arc_id);pts=pixels(arc_id)
                    if pts is None or len(pts)<8:errors.append('GRAPH_ANGLE_MARK_MISSING:'+ident);break
                    radii=[math.dist(point,vertex) for point in pts]
                    if max(radii)-min(radii)>ANGLE_MARK_ARC_RADIUS_PX or min(radii)<6:errors.append('GRAPH_ANGLE_MARK_NOT_AT_VERTEX:'+ident);break
                    first=data_direction((pts[0][0]-vertex[0],pts[0][1]-vertex[1]));last=data_direction((pts[-1][0]-vertex[0],pts[-1][1]-vertex[1]))
                    if first is None or last is None or not ((along(first,legs[0],False) and along(last,legs[1],False)) or (along(first,legs[1],False) and along(last,legs[0],False))):errors.append('GRAPH_ANGLE_MARK_LEGS_MISMATCH:'+ident);break
                    if abs(turn(first,last)-mark['value'])>ANGLE_MARK_VALUE_DEGREES:errors.append('GRAPH_ANGLE_MARK_VALUE_MISMATCH:'+ident);break
                    stroke=(by_id[arc_id].get('stroke') or '').lower()
                    if (mark['color'] and stroke!=GRAPH_COLOR_LINES[mark['color']]) or (not mark['color'] and stroke in GRAPH_COLOR_LINES.values()):errors.append('GRAPH_ANGLE_COLOR_MISMATCH:'+ident);break
        # Lattice points: the observer enumerates them itself from the exact curve; the figure must show exactly those dots, small and unnamed.
        lattice=expected.get('lattice')
        lattice_dots={ident:node for ident,node in circles.items() if (ident or '').startswith('overlay-lattice-')}
        if lattice is not None:
            unmatched=dict(lattice_dots)
            for (lx,ly) in lattice['points']:
                match=next((ident for ident in unmatched if (lambda got:got is not None and near(got,(float(lx),float(ly))))(read_circle(ident))),None)
                if match is None:errors.append('OVERLAY_LATTICE_POINT_MISSING:%d,%d'%(lx,ly));continue
                claimed.add(match);node=unmatched.pop(match)
                try:radius=float(node.get('r'))
                except (TypeError,ValueError):radius=0.0
                if not 0<radius<=3.0:errors.append('OVERLAY_LATTICE_DOT_SIZE:'+match)
                errors+=_ov_dot_look_errors(node,False,lattice['color'],'OVERLAY_LATTICE_DOT_LOOK_MISMATCH:'+match)
            for ident in unmatched:errors.append('OVERLAY_LATTICE_POINT_UNEXPECTED:'+ident)
        # Labels: in the composed figure every overlay line has its equation label, owned by that line. (The model SVG has no labels.)
        if 'data-label-kind' in svg:
            groups={}
            for node in root.iter():
                if node.tag.split('}')[-1]=='g' and node.get('id'):groups[node.get('id')]=node
            leaders={node.get('data-owner-label'):node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('data-role')=='leader' and node.get('data-owner-label')}
            def px_segment(ident):
                node=lines.get(ident)
                try:return None if node is None else ((float(node.get('x1')),float(node.get('y1'))),(float(node.get('x2')),float(node.get('y2'))))
                except (TypeError,ValueError):return None
            def label_belongs(label_id,owner_id,code,strict,others):
                """The label stands beside its own drawn line/segment: nearest to it by a margin, or tied to it by a leader that starts on it and ends on the label box."""
                box=_region_label_box(groups,label_id);own=px_segment(owner_id)
                if box is None or own is None:errors.append(code+'_LABEL_BOX_UNREADABLE:'+label_id);return
                leader=leaders.get(label_id)
                if leader is not None:
                    claimed.add(label_id+'-owner-leader')
                    try:start=(float(leader.get('x1')),float(leader.get('y1')));end=(float(leader.get('x2')),float(leader.get('y2')))
                    except (TypeError,ValueError):errors.append(code+'_LEADER_UNREADABLE:'+label_id);return
                    edges=[((box[0],box[1]),(box[0]+box[2],box[1])),((box[0]+box[2],box[1]),(box[0]+box[2],box[1]+box[3])),((box[0]+box[2],box[1]+box[3]),(box[0],box[1]+box[3])),((box[0],box[1]+box[3]),(box[0],box[1]))]
                    if leader.get('data-owner')!=owner_id or _ov_point_segment_distance(start,*own)>OV_LEADER_TOLERANCE_PX:errors.append(code+'_LEADER_NOT_ON_OWNER:'+label_id)
                    if min(_ov_point_segment_distance(end,a,b) for a,b in edges)>OV_LEADER_TOLERANCE_PX:errors.append(code+'_LEADER_NOT_ON_LABEL:'+label_id)
                    return
                near_own=_ov_box_segment_distance(box,*own)
                others=[other for other in others if not _ov_collinear(own,other)]
                limit,margin=(OV_LABEL_STRICT_OWN_MAX_PX,OV_LABEL_STRICT_MARGIN_PX) if strict else (OV_LABEL_LOOSE_OWN_MAX_PX,OV_LABEL_LOOSE_MARGIN_PX)
                if near_own>limit:errors.append(code+'_LABEL_NOT_NEAR_OWNER:'+label_id)
                elif any(_ov_box_segment_distance(box,*other)<near_own+margin for other in others):errors.append(code+'_LABEL_AMBIGUOUS_OWNER:'+label_id)
            for line in expected['lines']:
                label_id='overlay-line-'+str(line['id'])+'-equation';claimed.add(label_id)
                node=groups.get(label_id)
                if line.get('asymptote') and _ov_asymptote_twin(line,groups,label_id):
                    # the curve's own label already writes this asymptote's value beside the dashed line: the overlay line must not write it a second time
                    if node is not None:errors.append('OVERLAY_ASYMPTOTE_LABEL_DUPLICATE:'+str(line['id']))
                    continue
                if node is None:errors.append('OVERLAY_LABEL_MISSING:'+str(line['id']))
                elif node.get('data-owner')!='overlay-line-'+str(line['id']):errors.append('OVERLAY_LABEL_OWNER_MISMATCH:'+str(line['id']))
                elif not any(child.tag.split('}')[-1] in {'path','text'} for child in node.iter()):errors.append('OVERLAY_LABEL_EMPTY:'+str(line['id']))
                else:
                    # An equation written the ordinary way has no leader and sits within a generous distance of its line, never clearly nearer another
                    # overlay line; one moved away by the layout's fallback carries a leader that starts on its line and ends on the label box.
                    label_belongs(label_id,'overlay-line-'+str(line['id']),'OVERLAY_LINE',False,[segment for other in expected['lines'] if other is not line for segment in [px_segment('overlay-line-'+str(other['id']))] if segment is not None])
                    if isinstance(line.get('label'),str):
                        # a free equation text (E31): drawn as written (glyph codes), and an equation of the line itself when it can be read
                        want=_ov_label_codes(line['label']);got=_ov_glyph_codes(node)
                        if len(got)!=len(want) or any(code not in allowed for code,allowed in zip(got,want)):errors.append('OVERLAY_LABEL_TEXT_MISMATCH:'+str(line['id']))
                        problem=_ov_label_problem(line)
                        if problem:errors.append(problem+':'+str(line['id']))
                    if line.get('lineAt') is not None:
                        # lineAt: where along its drawn line the equation stands: the leader's start, or the box centre's foot on the line.
                        own=px_segment('overlay-line-'+str(line['id']));box=_region_label_box(groups,label_id)
                        if own is not None and box is not None:
                            a,b=sorted(own,key=lambda point:(point[0],-point[1]));leader=leaders.get(label_id)
                            spot=(float(leader.get('x1')),float(leader.get('y1'))) if leader is not None else (box[0]+box[2]/2,box[1]+box[3]/2)
                            along=((spot[0]-a[0])*(b[0]-a[0])+(spot[1]-a[1])*(b[1]-a[1]))/max(1e-9,(b[0]-a[0])**2+(b[1]-a[1])**2)
                            want=line['lineAt'];target={'START':.08,'END':.92}.get(want,want)
                            if abs(along-target)>OV_LINE_AT_TOLERANCE:errors.append('OVERLAY_LINE_LABEL_NOT_AT:'+str(line['id']))
            # unnamed:true points carry no name label at all (a coordinate label alone is the `(x,y)` form).
            for ident in expected['unnamed']:
                if any(node.get('data-owner')==ident and node.get('data-label-kind')=='POINT_NAME' for node in groups.values()):errors.append('OVERLAY_POINT_NAME_UNEXPECTED:'+ident)
                if ident in expected['coordinates'] and (groups.get(ident+'-coordinates') is not None and groups[ident+'-coordinates'].get('data-label-kind')!='COORDINATE_LABEL'):errors.append('OVERLAY_COORDINATES_LABEL_NAMED:'+ident)
            # coordinates:true points: the label is `name(x,y)` or `(x,y)` (integers), owned by its point, nearer to it than to any other overlay point.
            for ident,(cx,cy) in expected['coordinates'].items():
                label_id=ident+'-coordinates';claimed.add(label_id);node=groups.get(label_id)
                want=['28',*_ov_coordinate_codes(cx),'2C',*_ov_coordinate_codes(cy),'29']
                if node is None:errors.append('OVERLAY_COORDINATES_LABEL_MISSING:'+ident);continue
                if node.get('data-owner')!=ident or node.get('data-label-kind') not in ('COORDINATE_LABEL','EQUATION_LABEL'):errors.append('OVERLAY_COORDINATES_LABEL_OWNER_MISMATCH:'+ident);continue
                codes=_ov_glyph_codes(node)
                head_ok=len(codes)>len(want) if node.get('data-label-kind')=='EQUATION_LABEL' else len(codes)==len(want)
                if codes[len(codes)-len(want):]!=want or not head_ok:errors.append('OVERLAY_COORDINATES_LABEL_TEXT_MISMATCH:'+ident+':got='+' '.join(codes)+':want=..'+' '.join(want))
                box=_region_label_box(groups,label_id);own=circles.get(ident)
                if box is None or own is None:errors.append('OVERLAY_COORDINATES_LABEL_BOX_UNREADABLE:'+ident);continue
                dot=lambda node_id:(float(circles[node_id].get('cx')),float(circles[node_id].get('cy')))
                tie=leaders.get(label_id)
                if tie is not None:
                    # (E31) moved off its point to the nearest free sector: a leader that starts on its own dot and ends on the label box names the owner
                    try:start=(float(tie.get('x1')),float(tie.get('y1')));end=(float(tie.get('x2')),float(tie.get('y2')))
                    except (TypeError,ValueError):errors.append('OVERLAY_COORDINATES_LEADER_UNREADABLE:'+ident);continue
                    edges=[((box[0],box[1]),(box[0]+box[2],box[1])),((box[0]+box[2],box[1]),(box[0]+box[2],box[1]+box[3])),((box[0]+box[2],box[1]+box[3]),(box[0],box[1]+box[3])),((box[0],box[1]+box[3]),(box[0],box[1]))]
                    if tie.get('data-owner')!=ident or math.dist(start,dot(ident))>float(circles[ident].get('r') or 0)+OV_LEADER_TOLERANCE_PX:errors.append('OVERLAY_COORDINATES_LEADER_NOT_ON_OWNER:'+ident)
                    if min(_ov_point_segment_distance(end,a,b) for a,b in edges)>OV_LEADER_TOLERANCE_PX:errors.append('OVERLAY_COORDINATES_LEADER_NOT_ON_LABEL:'+ident)
                    continue
                own_distance=_ov_point_box_distance(dot(ident),box)
                if own_distance>OV_COORDINATE_LABEL_OWN_MAX_PX or any(_ov_point_box_distance(dot(other),box)<own_distance+OV_COORDINATE_LABEL_MARGIN_PX for other in expected['points'] if other!=ident and other in circles):errors.append('OVERLAY_COORDINATES_LABEL_AMBIGUOUS_OWNER:'+ident)
            # length:true segments: the exact length (an integer or p*sqrt(q)), owned by its segment (strictly nearest, or a leader).
            for segment in expected['segments']:
                if 'lengthCodes' not in segment:continue
                label_id='overlay-segment-'+str(segment['id'])+'-length';claimed.add(label_id);node=groups.get(label_id)
                if node is None:errors.append('OVERLAY_SEGMENT_LENGTH_LABEL_MISSING:'+str(segment['id']));continue
                if node.get('data-owner')!='overlay-segment-'+str(segment['id']):errors.append('OVERLAY_SEGMENT_LENGTH_LABEL_OWNER_MISMATCH:'+str(segment['id']));continue
                codes=_ov_glyph_codes(node)
                if codes!=segment['lengthCodes']:errors.append('OVERLAY_SEGMENT_LENGTH_LABEL_TEXT_MISMATCH:'+str(segment['id'])+':got='+' '.join(codes)+':want='+' '.join(segment['lengthCodes']));continue
                others=[px for other in expected['segments'] if other is not segment for px in [px_segment('overlay-segment-'+str(other['id']))] if px is not None]
                others+=[px for other in expected['lines'] for px in [px_segment('overlay-line-'+str(other['id']))] if px is not None]
                label_belongs(label_id,'overlay-segment-'+str(segment['id']),'OVERLAY_SEGMENT_LENGTH',True,others)
            # callouts (G12-1): the label stands on a leader that starts ON its own dot (at the point the observer computed) and ends on the label box;
            # the leader crosses no other stroke and the box sits on none, so the leader alone names the owner.
            if expected['callouts']:
                stroke_px=[px for kind,rows in (('segment',expected['segments']),('line',expected['lines'])) for other in rows for px in [px_segment('overlay-'+kind+'-'+str(other['id']))] if px is not None]
                for node in root.iter():
                    if node.tag.split('}')[-1]!='polyline' or not (node.get('id') or '').startswith('overlay-polygon-') and node.get('data-role')!='curve':continue
                    if (node.get('id') or '').endswith('-fill'):continue
                    try:values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
                    except ValueError:values=[]
                    stroke_px+=[((values[i],values[i+1]),(values[i+2],values[i+3])) for i in range(0,len(values)-3,2)]
                def cross_point(a,b,c,d):
                    r=(b[0]-a[0],b[1]-a[1]);q=(d[0]-c[0],d[1]-c[1]);den=r[0]*q[1]-r[1]*q[0]
                    if abs(den)<1e-12:return None
                    t=((c[0]-a[0])*q[1]-(c[1]-a[1])*q[0])/den;u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/den
                    return (a[0]+t*r[0],a[1]+t*r[1]) if 0<=t<=1 and 0<=u<=1 else None
                for callout in expected['callouts']:
                    ident=str(callout['id']);label_id='overlay-callout-'+ident;claimed.add(label_id);claimed.add(label_id+'-owner-leader')
                    node=groups.get(label_id)
                    if node is None:errors.append('OVERLAY_CALLOUT_LABEL_MISSING:'+ident);continue
                    if node.get('data-owner')!=callout['dot']:errors.append('OVERLAY_CALLOUT_OWNER_MISMATCH:'+ident);continue
                    if callout['labelKind']=='MATH':
                        if not _ov_math_callout_matches(node,callout['text']):errors.append('OVERLAY_CALLOUT_TEXT_MISMATCH:'+ident);continue
                    elif node.get('data-text')!=callout['text'] or node.get('data-tex') is not None or _ov_glyph_codes(node):errors.append('OVERLAY_CALLOUT_TEXT_MISMATCH:'+ident);continue
                    box=_region_label_box(groups,label_id);leader=leaders.get(label_id);dot_node=circles.get(callout['dot'])
                    if box is None or leader is None or dot_node is None:errors.append('OVERLAY_CALLOUT_LEADER_MISSING:'+ident);continue
                    try:
                        start=(float(leader.get('x1')),float(leader.get('y1')));end=(float(leader.get('x2')),float(leader.get('y2')))
                        centre=(float(dot_node.get('cx')),float(dot_node.get('cy')));radius=float(dot_node.get('r') or 0)
                    except (TypeError,ValueError):errors.append('OVERLAY_CALLOUT_LEADER_UNREADABLE:'+ident);continue
                    want_centre=(ox+callout['at'][0]*sx,oy-callout['at'][1]*sy)
                    if math.dist(centre,want_centre)>max(.35,.35*transform['displayScale']):errors.append('OVERLAY_CALLOUT_POINT_MISMATCH:'+ident);continue
                    if leader.get('data-owner')!=callout['dot'] or math.dist(start,centre)>radius+OV_LEADER_TOLERANCE_PX:errors.append('OVERLAY_CALLOUT_LEADER_NOT_ON_OWNER:'+ident)
                    edges=[((box[0],box[1]),(box[0]+box[2],box[1])),((box[0]+box[2],box[1]),(box[0]+box[2],box[1]+box[3])),((box[0]+box[2],box[1]+box[3]),(box[0],box[1]+box[3])),((box[0],box[1]+box[3]),(box[0],box[1]))]
                    if min(_ov_point_segment_distance(end,a,b) for a,b in edges)>OV_LEADER_TOLERANCE_PX:errors.append('OVERLAY_CALLOUT_LEADER_NOT_ON_LABEL:'+ident)
                    if math.dist(start,end)<OV_CALLOUT_LEADER_MIN_PX:errors.append('OVERLAY_CALLOUT_LEADER_TOO_SHORT:'+ident)
                    if any((hit:=cross_point(start,end,a,b)) is not None and math.dist(hit,centre)>radius+OV_CALLOUT_START_SLACK_PX for a,b in stroke_px):errors.append('OVERLAY_CALLOUT_LEADER_CROSSES_STROKE:'+ident)
                    if any(_ov_segment_hits_box(a,b,box) for a,b in stroke_px):errors.append('OVERLAY_CALLOUT_LABEL_ON_STROKE:'+ident)
            # names: a plain-text label (its text on the group, no math glyphs) that belongs to the segment or line it names (strictly nearest, or a
            # leader), or stands beside the drawn curve near its anchor point, nearer the curve than any overlay segment or line.
            curve_segments=[]
            for node in root.iter():
                if node.tag.split('}')[-1]=='polyline' and node.get('data-role')=='curve' and not (node.get('id') or '').startswith('overlay-'):
                    try:values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
                    except ValueError:values=[]
                    curve_segments+=[((values[i],values[i+1]),(values[i+2],values[i+3])) for i in range(0,len(values)-3,2)]
            for name in expected['names']:
                label_id='overlay-name-'+str(name['id']);claimed.add(label_id);node=groups.get(label_id)
                if node is None:errors.append('OVERLAY_NAME_LABEL_MISSING:'+str(name['id']));continue
                if name['labelKind']=='MATH':
                    # an equation of the drawn curve (E31): typeset math whose glyphs are the text's; for a single straight piece the text is read exactly and must be that line
                    want=_ov_label_codes(name['text']);got=_ov_glyph_codes(node)
                    if node.get('data-text') is not None or len(got)!=len(want) or any(code not in allowed for code,allowed in zip(got,want)):errors.append('OVERLAY_NAME_LABEL_TEXT_MISMATCH:'+str(name['id']));continue
                    problem=_ov_math_name_problem(plan,name)
                    if problem:errors.append(problem+':'+str(name['id']))
                elif node.get('data-text')!=name['text'] or node.get('data-tex') is not None or _ov_glyph_codes(node) or not any(child.tag.split('}')[-1] in {'path','text'} for child in node.iter()):errors.append('OVERLAY_NAME_LABEL_TEXT_MISMATCH:'+str(name['id']));continue
                overlay_px=[px for kind,rows in (('segment',expected['segments']),('line',expected['lines'])) for other in rows for px in [px_segment('overlay-'+kind+'-'+str(other['id']))] if px is not None]
                if name['form']!='curveX':
                    owner='overlay-'+name['form']+'-'+str(name['ref'])
                    if node.get('data-owner')!=owner:errors.append('OVERLAY_NAME_LABEL_OWNER_MISMATCH:'+str(name['id']));continue
                    others=[px for px in overlay_px if px!=px_segment(owner)]+curve_segments
                    label_belongs(label_id,owner,'OVERLAY_NAME',True,others)
                    continue
                box=_region_label_box(groups,label_id)
                if box is None or not curve_segments:errors.append('OVERLAY_NAME_LABEL_BOX_UNREADABLE:'+str(name['id']));continue
                anchor=(ox+name['at'][0]*sx,oy-name['at'][1]*sy)
                if _ov_point_box_distance(anchor,box)>OV_NAME_CURVE_ANCHOR_MAX_PX:errors.append('OVERLAY_NAME_LABEL_NOT_AT_CURVE:'+str(name['id']));continue
                own_distance=min(_ov_box_segment_distance(box,*piece) for piece in curve_segments)
                if own_distance>OV_NAME_CURVE_OWN_MAX_PX:errors.append('OVERLAY_NAME_LABEL_NOT_NEAR_CURVE:'+str(name['id']))
                elif any(_ov_box_segment_distance(box,*other)<own_distance+OV_NAME_CURVE_MARGIN_PX for other in overlay_px):errors.append('OVERLAY_NAME_LABEL_AMBIGUOUS_OWNER:'+str(name['id']))
            # quadrants (E31): the tinted rectangle between the origin and the end of the drawn axes on that side, under every stroke, and the plain-text name inside it.
            if expected['quadrants']:
                by_id={node.get('id'):node for node in root.iter() if node.get('id')}
                axis_px={name:px_segment(name) for name in ('x-axis','y-axis')}
                if any(value is None for value in axis_px.values()):errors.append('OVERLAY_QUADRANT_AXES_MISSING')
                else:
                    xs=sorted(point[0] for point in axis_px['x-axis']);ys=sorted(point[1] for point in axis_px['y-axis'])
                    document={id(node):index for index,node in enumerate(root.iter())}
                    for quadrant in expected['quadrants']:
                        ident='overlay-quadrant-'+quadrant['id'];claimed.add(ident+'-fill');claimed.add(ident+'-label')
                        number=quadrant['quadrant'];edge_x=xs[1] if number in (1,4) else xs[0];edge_y=ys[0] if number in (1,2) else ys[1]
                        rect=[(ox,oy),(edge_x,oy),(edge_x,edge_y),(ox,edge_y)]
                        within=lambda point:min(ox,edge_x)-.5<=point[0]<=max(ox,edge_x)+.5 and min(oy,edge_y)-.5<=point[1]<=max(oy,edge_y)+.5
                        fill=by_id.get(ident+'-fill')
                        if quadrant['fill'] is not None:
                            if fill is None or fill.tag.split('}')[-1]!='polygon':errors.append('OVERLAY_QUADRANT_FILL_MISSING:'+quadrant['id'])
                            else:
                                points=[tuple(float(value) for value in pair.split(',')) for pair in (fill.get('points') or '').split()]
                                if len(points)!=4 or any(not any(math.hypot(a[0]-b[0],a[1]-b[1])<=.05 for b in points) for a in rect):errors.append('OVERLAY_QUADRANT_FILL_MISMATCH:'+quadrant['id'])
                                if (fill.get('fill') or '').lower()!={'LIGHT':'#e4e7ec','MEDIUM':'#c7ccd5'}[quadrant['fill']]:errors.append('OVERLAY_QUADRANT_FILL_TONE_MISMATCH:'+quadrant['id'])
                                if any(document[id(node)]<document[id(fill)] and node.tag.split('}')[-1] in {'line','polyline','polygon','circle','path'} and node.get('stroke') not in (None,'none') for node in root.iter()):errors.append('OVERLAY_QUADRANT_FILL_COVERS_STROKE:'+quadrant['id'])
                        elif fill is not None:errors.append('OVERLAY_QUADRANT_FILL_UNDECLARED:'+quadrant['id'])
                        label_node=groups.get(ident+'-label')
                        if quadrant['label'] is not None:
                            if label_node is None:errors.append('OVERLAY_QUADRANT_LABEL_MISSING:'+quadrant['id'])
                            else:
                                if label_node.get('data-text')!=quadrant['label'] or label_node.get('data-tex') is not None or _ov_glyph_codes(label_node):errors.append('OVERLAY_QUADRANT_LABEL_TEXT_MISMATCH:'+quadrant['id'])
                                box=_region_label_box(groups,ident+'-label')
                                if box is None or not all(within(point) for point in ((box[0],box[1]),(box[0]+box[2],box[1]),(box[0],box[1]+box[3]),(box[0]+box[2],box[1]+box[3]))):errors.append('OVERLAY_QUADRANT_LABEL_OUTSIDE:'+quadrant['id'])
                        elif label_node is not None:errors.append('OVERLAY_QUADRANT_LABEL_UNDECLARED:'+quadrant['id'])
            # latticePoints counts:true: one label per column, its digits the column's count, owned by (nearest to) that column's dots.
            lattice=expected.get('lattice')
            if lattice is not None and lattice['counts']:
                dots=[(float(lx),float(ly)) for (lx,ly) in lattice['points']]
                for column,(count,top) in lattice['columns'].items():
                    label_id='overlay-lattice-count-x'+('n'+str(-column) if column<0 else str(column));claimed.add(label_id);node=groups.get(label_id)
                    if node is None:errors.append('OVERLAY_LATTICE_COUNT_LABEL_MISSING:'+str(column));continue
                    codes=_ov_glyph_codes(node);want=OV_DIGIT(count)
                    if codes!=want:errors.append('OVERLAY_LATTICE_COUNT_LABEL_TEXT_MISMATCH:'+str(column)+':got='+' '.join(codes)+':want='+' '.join(want));continue
                    box=_region_label_box(groups,label_id)
                    if box is None:errors.append('OVERLAY_LATTICE_COUNT_LABEL_BOX_UNREADABLE:'+str(column));continue
                    centre=to_data(box[0]+box[2]/2,box[1]+box[3]/2)
                    if abs(centre[0]-column)>.5:errors.append('OVERLAY_LATTICE_COUNT_LABEL_NOT_IN_COLUMN:'+str(column))
                    nearest=min(dots,key=lambda dot:_ov_point_box_distance((ox+dot[0]*sx,oy-dot[1]*sy),box))
                    if abs(nearest[0]-column)>1e-9:errors.append('OVERLAY_LATTICE_COUNT_LABEL_AMBIGUOUS_OWNER:'+str(column))
            # A polygon's own label belongs to that polygon and stands wholly inside it (centre and all four corners of the label box).
            for polygon in expected['polygons']:
                if polygon['label'] is None:continue
                label_id='overlay-polygon-'+str(polygon['id'])+'-label';node=groups.get(label_id)
                if node is None:errors.append('OVERLAY_POLYGON_LABEL_MISSING:'+str(polygon['id']));continue
                if node.get('data-owner')!='overlay-polygon-'+str(polygon['id']):errors.append('OVERLAY_POLYGON_LABEL_OWNER_MISMATCH:'+str(polygon['id']));continue
                if not any(child.tag.split('}')[-1] in {'path','text'} for child in node.iter()):errors.append('OVERLAY_POLYGON_LABEL_EMPTY:'+str(polygon['id']));continue
                box=_region_label_box(groups,label_id)
                if box is None:errors.append('OVERLAY_POLYGON_LABEL_BOX_UNREADABLE:'+str(polygon['id']));continue
                bx,by,bw,bh=box
                shape=[(float(S.N(x,30)),float(S.N(y,30))) for x,y in polygon['points']]
                corners=[to_data(bx,by),to_data(bx+bw,by),to_data(bx,by+bh),to_data(bx+bw,by+bh),to_data(bx+bw/2,by+bh/2)]
                if not all(_region_inside(shape,corner) for corner in corners):errors.append('OVERLAY_POLYGON_LABEL_OUTSIDE:'+str(polygon['id']))
        # No undeclared overlay element may sneak into the figure.
        for node in root.iter():
            ident=node.get('id') or ''
            if not ident.startswith('overlay-'):continue
            if ident.endswith('-fill') or ident.endswith('-equation'):continue
            if ident not in claimed:errors.append('OVERLAY_UNDECLARED:'+ident)
        status='FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors)),'points':len(expected['points']),'lines':len(expected['lines']),'segments':len(expected['segments']),'guides':len(expected['guides']),'polygons':len(expected['polygons']),'mathMethod':'INDEPENDENT_EXACT_OVERLAY_RECOMPUTATION_AND_FINAL_SVG_READBACK'}
    except (ValueError,KeyError,TypeError,IndexError,ZeroDivisionError,ET.ParseError) as error:
        return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'OVERLAY_SOURCE_SCHEMA_INVALID']}

# ---- general trigonometric parameters (v2): independent recomputation from the source fields ----------------
TRIG_V2_MAX_PERIODS=12

def _trig_v2_spec(plan):
    function=plan.get('function')
    if function not in {'SIN','COS','TAN'}:raise ValueError('UNSUPPORTED_TRIGONOMETRIC_FUNCTION')
    coefficients=plan.get('coefficients');rate_field=plan.get('ratePi')
    if rate_field is not None:
        rate=_piecewise_rational(rate_field,'INVALID_TRIGONOMETRIC_RATE')
        if not isinstance(coefficients,list) or len(coefficients)!=2:raise ValueError('TRIG_GRAMMAR_UNSUPPORTED')
        a,c=(_piecewise_rational(value,'TRIGONOMETRIC_COEFFICIENT_INVALID') for value in coefficients)
        rate_has_pi=True
    else:
        if not isinstance(coefficients,list) or len(coefficients)!=3:raise ValueError('TRIG_GRAMMAR_UNSUPPORTED')
        a,rate,c=(_piecewise_rational(value,'TRIGONOMETRIC_COEFFICIENT_INVALID') for value in coefficients)
        rate_has_pi=False
    phase_pi=plan.get('phasePi');phase_plain=plan.get('phase')
    if (phase_pi is None)==(phase_plain is None):raise ValueError('INVALID_TRIGONOMETRIC_PHASE')
    if phase_pi is not None:phase=_piecewise_rational(phase_pi,'INVALID_TRIGONOMETRIC_PHASE');phase_has_pi=True
    else:phase=_piecewise_rational(phase_plain,'INVALID_TRIGONOMETRIC_PHASE');phase_has_pi=False
    if a==0 or rate==0:raise ValueError('TRIGONOMETRIC_NONZERO_SCALE_AND_RATE_REQUIRED')
    absolute=plan.get('absolute')
    if absolute is not None and not isinstance(absolute,bool):raise ValueError('INVALID_TRIG_ABSOLUTE_FLAG')
    return {'function':function,'a':a,'c':c,'rate':rate,'rateHasPi':rate_has_pi,'phase':phase,'phaseHasPi':phase_has_pi,'absolute':absolute is True}

def _trig_v2_period(spec):
    if spec['function'] in {'SIN','COS'} and not spec.get('absolute'):return Fraction(2,1)/abs(spec['rate'])
    return Fraction(1,1)/abs(spec['rate'])   # tan, and the folded |sin| / |cos|

def _trig_v2_cusp_rows(spec,lo,hi):
    # a*|F|+c is cornered where F=0: sin and tan at integer t=rate*x+phase (pi units), cos at half-integers
    if not spec.get('absolute'):return []
    if not spec['phaseHasPi']:raise ValueError('TRIG_ABSOLUTE_REQUIRES_PI_PHASE')
    rate=spec['rate'];phase=spec['phase'];shift=Fraction(1,2) if spec['function']=='COS' else Fraction(0)
    zeros=[]
    for n in range(math.floor(float(min(rate*lo,rate*hi)+phase-shift))-1,math.ceil(float(max(rate*lo,rate*hi)+phase-shift))+2):
        x=(Fraction(n)+shift-phase)/rate
        if lo<x<hi:zeros.append(x)
    return [{'id':'cusp-'+str(index+1),'x':str(x)} for index,x in enumerate(sorted(zeros))]

def _trig_v2_interval_source(plan):
    source=plan.get('sourceDomain')
    if not isinstance(source,dict) or source.get('kind') not in {'INTERVAL','INTERVAL_PI'}:raise ValueError('TRIGONOMETRIC_SOURCE_DOMAIN_UNSUPPORTED')
    kind=source['kind'];key='range' if kind=='INTERVAL' else 'rangePi'
    if set(source)-{'kind',key,'states'} or not isinstance(source.get(key),list) or len(source[key])!=2:raise ValueError('TRIGONOMETRIC_SOURCE_DOMAIN_UNSUPPORTED')
    lo,hi=(_piecewise_rational(value,'INVALID_TRIG_INTERVAL') for value in source[key])
    states=source.get('states',['CLOSED','CLOSED'])
    if not lo<hi or not isinstance(states,list) or len(states)!=2 or any(state not in INTERVAL_STATE_FILLS for state in states):raise ValueError('INVALID_TRIG_INTERVAL')
    return kind,lo,hi,list(states)

def _trig_v2_key_rows(spec,lo,hi,states):
    if spec['function'] not in {'SIN','COS'}:raise ValueError('TRIG_KEY_POINTS_REQUIRE_SIN_COS')
    if not spec['phaseHasPi']:raise ValueError('TRIG_KEY_POINTS_REQUIRE_RATIONAL_PHASE')
    function=spec['function'];rate=spec['rate'];phase=spec['phase'];a=spec['a'];c=spec['c']
    first=math.ceil(float((rate*lo+phase)*2)-1e-12);last=math.floor(float((rate*hi+phase)*2)+1e-12)
    rows=[]
    for m in range(first,last+1):
        x=(Fraction(m,2)-phase)/rate
        if not lo<x<hi:continue
        if function=='SIN':factor=Fraction(0) if m%2==0 else (Fraction(1) if m%4==1 else Fraction(-1))
        else:factor=(Fraction(1) if m%4==0 else Fraction(-1)) if m%2==0 else Fraction(0)
        if spec.get('absolute'):
            if factor==0:kind='CUSP';y=c
            else:y=a+c;kind='MAXIMUM' if a>0 else 'MINIMUM'
        else:
            y=a*factor+c
            if factor==0:kind='X_INTERCEPT' if y==0 else 'MIDLINE_CROSSING'
            else:kind='MAXIMUM' if y>c else 'MINIMUM'
        rows.append({'id':'key-'+str(m),'kind':kind,'x':str(x),'y':str(y)})
    return rows

def _trig_v2_pole_rows(spec,lo,hi,states):
    if not spec['phaseHasPi']:raise ValueError('TRIG_TAN_REQUIRES_PI_PHASE')
    rate=spec['rate'];phase=spec['phase']
    # In the doubled phase coordinate a pole is exactly an odd integer.
    limits=[2*(rate*x+phase) for x in (lo,hi)]
    first=math.ceil(min(limits))
    rows=[]
    for odd in range(first if first%2 else first+1,math.floor(max(limits))+1,2):
        point=(Fraction(odd,2)-phase)/rate
        boundary='START' if point==lo else 'END' if point==hi else None
        if boundary and states[0 if boundary=='START' else 1]=='CLOSED':
            raise ValueError('TRIG_TAN_POLE_AT_INTERVAL_END')
        row={'x':str(point),'side':'LEFT' if rate>0 else 'RIGHT'}
        if boundary:row['boundary']=boundary
        rows.append((point,row))
    if not any(lo<point<hi for point,_ in rows):raise ValueError('TRIG_TAN_INTERVAL_NO_POLE')
    return [{'id':'pole-'+str(index),**row} for index,(_,row) in enumerate(sorted(rows),1)]

TRIG_V2_PLOT_WIDTH_PX=546       # this observer's own copy of the framing's plot width and label gaps (tests tie the pair)
TRIG_V2_PI_TICK_MIN_GAP_PX=58
TRIG_V2_PI_TICK_END_CLEAR=1.0

def _trig_v2_tick_multiples(plan,kind,x0,x1):
    flag=plan.get('axisTickPi');step_text=plan.get('axisTickPiStep')
    if flag is None or flag is False:
        if step_text is not None:raise ValueError('TRIG_TICK_PI_REQUIRES_PI_AXIS')
        return []
    if flag is not True:raise ValueError('INVALID_TRIG_TICK_PI_FLAG')
    if kind!='INTERVAL_PI':raise ValueError('TRIG_TICK_PI_REQUIRES_PI_AXIS')
    values=plan.get('axisTickValues')
    if not isinstance(values,dict) or set(values)!={'x','y'} or not isinstance(values.get('x'),list) or not isinstance(values.get('y'),list):raise ValueError('INVALID_TRIG_AXIS_TICK_VALUES')
    listed=plan.get('axisTickPiRequired') if step_text is not None else values['x']
    if not isinstance(listed,list):raise ValueError('INVALID_TRIG_AXIS_TICK_VALUES')
    multiples=[]
    for value in listed:
        multiple=_piecewise_rational(value,'TRIG_PI_TICK_VALUE_INVALID')
        if multiple==0:raise ValueError('TRIG_PI_TICK_VALUE_INVALID')
        if not x0<float(multiple)*math.pi<x1:raise ValueError('TRIG_PI_TICK_OUTSIDE_VIEW')
        multiples.append(multiple)
    if step_text is None:return multiples
    step=_piecewise_rational(step_text,'TRIG_PI_TICK_STEP_INVALID')
    if step<=0:raise ValueError('TRIG_PI_TICK_STEP_INVALID')
    span=(x1-x0)+2*max(.04*(x1-x0),.3);gap=TRIG_V2_PI_TICK_MIN_GAP_PX*span/TRIG_V2_PLOT_WIDTH_PX
    m=1
    while float(step*m)*math.pi<gap-1e-12:m+=1
    source=plan['sourceDomain']['rangePi'];ends=[end for end,text in ((x0,source[0]),(x1,source[1])) if text!='0']
    regular=[]
    k=math.floor(x0/(math.pi*float(step)))+1
    while k*float(step)*math.pi<x1:
        value=k*step;position=float(value)*math.pi
        if k!=0 and k%m==0 and x0<position<x1 and not any(abs(position-float(req)*math.pi)<gap for req in multiples) and not any(abs(position-end)<gap*TRIG_V2_PI_TICK_END_CLEAR for end in ends):regular.append(value)
        k+=1
    expected=sorted(set(multiples)|set(regular))
    if sorted(_piecewise_rational(value,'TRIG_PI_TICK_VALUE_INVALID') for value in values['x'])!=expected:raise ValueError('TRIG_PI_TICK_INVENTORY_MISMATCH')
    return expected

def _trig_pi_tick_text(value):
    multiple=Fraction(value);sign='−' if multiple<0 else '';multiple=abs(multiple)
    numerator,denominator=multiple.numerator,multiple.denominator
    head='π' if numerator==1 else f'{numerator}π'
    return sign+(head if denominator==1 else head+f'/{denominator}')

def _trig_v2_interval_expected(plan):
    spec=_trig_v2_spec(plan);function=spec['function'];a=spec['a'];rate=spec['rate'];c=spec['c']
    kind,lo,hi,states=_trig_v2_interval_source(plan)
    if kind=='INTERVAL' and not spec['rateHasPi']:raise ValueError('TRIG_INTERVAL_REQUIRES_RATE_PI')
    if kind=='INTERVAL_PI' and spec['rateHasPi']:raise ValueError('TRIG_RATE_PI_REQUIRES_PLAIN_INTERVAL')
    if kind=='INTERVAL_PI' and not spec['phaseHasPi']:raise ValueError('TRIG_INTERVAL_PI_PHASE_MUST_BE_PI')
    axis_unit='PI' if kind=='INTERVAL_PI' else 'ONE'
    period=_trig_v2_period(spec);periods=(hi-lo)/period
    if periods<Fraction(1,4) or periods>TRIG_V2_MAX_PERIODS:raise ValueError('TRIG_INTERVAL_PERIOD_COUNT_UNSUPPORTED')
    rate_eff=float(rate)*(math.pi if spec['rateHasPi'] else 1.0);phase_eff=float(spec['phase'])*(math.pi if spec['phaseHasPi'] else 1.0)
    x0=float(lo)*(math.pi if axis_unit=='PI' else 1.0);x1=float(hi)*(math.pi if axis_unit=='PI' else 1.0)
    import mpmath
    trig={'SIN':S.sin,'COS':S.cos,'TAN':S.tan}[function]
    rat=lambda value:S.Rational(value.numerator,value.denominator) if isinstance(value,Fraction) else S.sympify(value)
    core=trig(rat(rate)*(S.pi if spec['rateHasPi'] else 1)*x+rat(spec['phase'])*(S.pi if spec['phaseHasPi'] else 1))
    expression=rat(a)*(S.Abs(core) if spec['absolute'] else core)+rat(c)
    mpmath.mp.dps=40
    lines=[]
    if function!='TAN':
        lo_f,hi_f=mpmath.mpf(repr(x0)),mpmath.mpf(repr(x1))
        period_radians=2*math.pi/abs(rate_eff)
        steps=max(4000,int(1600*max(1e-9,(x1-x0)/period_radians)))
        for row in plan.get('referenceLines') or []:
            if not isinstance(row,dict) or not isinstance(row.get('id'),str):raise ValueError('TRIG_REFERENCE_LINES_INVALID')
            marker=row.get('intersectionMarker')
            if 'intersectionMarker' in row and marker!='OPEN':raise ValueError('TRIG_LINE_INTERSECTION_MARKER_INVALID:'+row['id'])
            color=row.get('color')
            if color is not None and color not in GRAPH_COLOR_LINES:raise ValueError('TRIG_LINE_COLOR_INVALID:'+row['id'])
            if 'x' in row:   # x=c: the one place the curve meets it, when c is inside the interval
                at=_piecewise_rational(row['x'],'TRIG_LINE_COEFFICIENT_INVALID:'+row['id']);xr=float(at)*(math.pi if axis_unit=='PI' else 1.0)
                inside=(xr>x0+1e-12 if states[0]=='OPEN' else xr>=x0-1e-12) and (xr<x1-1e-12 if states[1]=='OPEN' else xr<=x1+1e-12)
                lines.append({'id':row['id'],'kind':'VERTICAL','at':at,'slope':None,'intercept':None,'claim':row.get('intersectionCount'),'x':[xr] if inside else [],'color':color,'intersectionMarker':marker,'endCrossing':row.get('endCrossing') is True})
                continue
            if 'y' in row:slope=Fraction(0);intercept=_trig_v2_level(row['y'],'TRIG_LINE_COEFFICIENT_INVALID:'+row['id'])
            else:slope=_piecewise_rational(row.get('slope'),'TRIG_LINE_COEFFICIENT_INVALID:'+row['id']);intercept=_piecewise_rational(row.get('intercept'),'TRIG_LINE_COEFFICIENT_INVALID:'+row['id'])
            per_pi=row.get('perPi') is True
            gap=expression-(rat(slope)/(S.pi if per_pi else 1)*x+rat(intercept))
            g=S.lambdify(x,gap,'mpmath');dg=S.lambdify(x,S.diff(gap,x),'mpmath')
            grid=[lo_f+(hi_f-lo_f)*i/steps for i in range(steps+1)]
            values=[g(t) for t in grid];slopes=[dg(t) for t in grid];roots=[]
            for i in range(steps):
                if values[i]==0:roots.append(grid[i])
                elif values[i]*values[i+1]<0:roots.append(_trig_v2_refine(g,grid[i],grid[i+1]))
            if values[-1]==0:roots.append(grid[-1])
            for i in range(steps):
                if slopes[i]*slopes[i+1]<0:
                    critical=_trig_v2_refine(dg,grid[i],grid[i+1])
                    if abs(g(critical))<mpmath.mpf(10)**-25:roots.append(critical)
            unique=[]
            for r in sorted(roots):
                if not unique or abs(r-unique[-1])>mpmath.mpf(10)**-12:unique.append(r)
            eps=mpmath.mpf(10)**-12
            kept=[r for r in unique if (r>lo_f+eps if states[0]=='OPEN' else r>=lo_f-eps) and (r<hi_f-eps if states[1]=='OPEN' else r<=hi_f+eps)]
            if row.get('endCrossing') is not True and any((states[0]=='CLOSED' and abs(r-lo_f)<=eps) or (states[1]=='CLOSED' and abs(r-hi_f)<=eps) for r in kept):raise ValueError('TRIG_LINE_THROUGH_INTERVAL_END:'+row['id'])
            lines.append({'id':row['id'],'kind':'HORIZONTAL' if 'y' in row else 'SLANTED','at':None,'slope':slope,'perPi':per_pi,'intercept':intercept,'claim':row.get('intersectionCount'),'x':[float(r) for r in kept],'color':color,'intersectionMarker':marker,'endCrossing':row.get('endCrossing') is True})
    if plan.get('keyPoints') is not None and not isinstance(plan.get('keyPoints'),bool):raise ValueError('INVALID_TRIG_KEY_POINTS')
    if plan.get('keyPoints') is True and function not in {'SIN','COS'}:raise ValueError('TRIG_KEY_POINTS_REQUIRE_SIN_COS')
    key_rows=_trig_v2_key_rows(spec,lo,hi,states) if plan.get('keyPoints') is True else []
    pole_rows=_trig_v2_pole_rows(spec,lo,hi,states) if function=='TAN' else []
    ticks=_trig_v2_tick_multiples(plan,kind,x0,x1)
    f=S.lambdify(x,expression,'mpmath')
    features={'schemaVersion':'TRIGONOMETRIC_INTERVAL_FEATURES_v2','function':function,'rate':str(rate),'rateHasPi':spec['rateHasPi'],'phase':str(spec['phase']),'phaseHasPi':spec['phaseHasPi'],'period':str(period),'axisUnit':axis_unit,'amplitude':str(a),'midline':str(c),'sourceInterval':{'kind':kind,'lo':str(lo),'hi':str(hi),'states':states},'lines':[({'id':row['id'],'kind':row['kind'],'x':str(row['at']),'intersections':[{'x':point,'y':float(f(mpmath.mpf(point)))} for point in row['x']]} if row['kind']=='VERTICAL' else {'id':row['id'],'kind':row['kind'],'slope':str(row['slope']),'intercept':str(row['intercept']),'intersections':[{'x':point,'y':float(row['slope'])/(math.pi if row['perPi'] else 1)*point+float(row['intercept'])} for point in row['x']]}) for row in lines],'keyPoints':key_rows,'poles':pole_rows}
    for feature,line in zip(features['lines'],lines):
        if line['intersectionMarker']=='OPEN':feature['intersectionMarker']='OPEN'
    if spec['absolute']:features['absolute']=True;features['cusps']=_trig_v2_cusp_rows(spec,lo,hi)
    policy={'schemaVersion':'TRIGONOMETRIC_INTERVAL_POLICY_v2','markerRadiusIntrinsicPx':3.2,'minimumFeatureSeparationCssPx':2,'minimumPeriodSpanCssPx':40,'minimumAmplitudeCssPx':20,'minimumPoleApproachGapCssPx':2}
    pole_boundaries={pole['boundary'] for pole in pole_rows if 'boundary' in pole}
    end_y=[None if side in pole_boundaries else float(f(mpmath.mpf(repr(value)))) for side,value in zip(('START','END'),(x0,x1))]
    return {'spec':spec,'function':function,'a':a,'rate':rate,'c':c,'kind':kind,'lo':lo,'hi':hi,'states':states,'axisUnit':axis_unit,'period':period,'x0':x0,'x1':x1,'rateEff':rate_eff,'phaseEff':phase_eff,'f':f,'lines':lines,'keyPoints':key_rows,'poles':pole_rows,'cusps':features.get('cusps',[]),'ticks':ticks,'features':features,'policy':policy,'endY':end_y}

def _trig_v2_level(value,code):
    # a horizontal level: a rational string, or p+q*sqrt(r) read by this observer's own exact-value parser
    if isinstance(value,str) and re.fullmatch(r'(?:0|-?[1-9]\d*)(?:/[1-9]\d*)?',value):return _piecewise_rational(value,code)
    if isinstance(value,str) and 'sqrt' in value:
        try:number=_pp_exact(value)
        except (ValueError,TypeError):raise ValueError(code) from None
        if number.is_Rational:raise ValueError(code)
        return number
    raise ValueError(code)

def _trig_v2_refine(fn,left,right):
    fl=fn(left)
    for _ in range(140):
        mid=(left+right)/2;fm=fn(mid)
        if fl*fm<=0:right=mid
        else:left,fl=mid,fm
    return (left+right)/2

def _observed_curve_branch_list(root,transform):
    sx,sy=transform['sx'],transform['sy']
    branches=[]
    for node in root.iter():
        if node.tag.split('}')[-1]!='polyline' or node.get('data-role')!='curve':continue
        values=[float(value) for value in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
        if len(values)<4 or len(values)%2 or not all(math.isfinite(value) for value in values):return [],['GRAPH_CURVE_POINTS_INVALID']
        branches.append([((values[i]-transform['originX'])/sx,(transform['originY']-values[i+1])/sy) for i in range(0,len(values),2)])
    return branches,[ ]

def _trig_v2_tick_audit(plan,root,transform,expected):
    errors=[]
    axes=[node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('data-role')=='axis' and node.get('data-axis')=='x']
    if not axes:return errors
    labels=[node for node in root.iter() if node.tag.split('}')[-1] in {'text','g'} and node.get('data-label-kind')=='TICK_LABEL' and node.get('data-tick-axis')=='x']   # a stacked fraction is a group of paths
    pi_labels=[node for node in labels if node.get('data-tick-pi-value') is not None]
    got=[]
    for node in pi_labels:
        try:got.append(Fraction(node.get('data-tick-pi-value')))
        except (ValueError,ZeroDivisionError):errors.append('TRIG_PI_TICK_VALUE_INVALID');continue
    if sorted(got)!=sorted(expected):errors.append('TRIG_PI_TICK_INVENTORY_MISMATCH')
    for multiple in expected:
        node=next((item for item in pi_labels if Fraction(item.get('data-tick-pi-value'))==multiple),None)
        if node is None:errors.append('TRIG_PI_TICK_LABEL_MISSING:'+str(multiple));continue
        text=(node.get('data-tick-display-value') or ''.join(node.itertext())).strip()   # a stacked fraction is drawn from paths: its plain text rides on the group
        if text!=_trig_pi_tick_text(multiple):errors.append('TRIG_PI_TICK_LABEL_TEXT_MISMATCH:'+str(multiple))
        try:source_x=float(node.get('data-tick-source-x'))
        except (TypeError,ValueError):errors.append('TRIG_PI_TICK_SOURCE_INVALID:'+str(multiple));continue
        want=transform['originX']+transform['sx']*float(multiple)*math.pi
        if abs(source_x-want)*transform['displayScale']>.35:errors.append('TRIG_PI_TICK_POSITION_MISMATCH:'+str(multiple))
        ticks=[line for line in root.iter() if line.tag.split('}')[-1]=='line' and line.get('data-role')=='tick' and line.get('data-axis')=='x']
        if not any(abs(float(line.get('data-value'))-float(multiple)*math.pi)<1e-9 for line in ticks if line.get('data-value') is not None):errors.append('TRIG_PI_TICK_PRIMITIVE_MISSING:'+str(multiple))
    return errors

def _trig_pair_guides(root, transform, guides, ticks, low, high):
    nodes=[node for node in root.iter() if node.get('data-role')=='guide']
    if sorted(node.get('id','') for node in nodes)!=[f'trig-pair-guide-{i}' for i in range(len(guides))]:
        return ['TRIG_AXIS_CROSSING_PAIR_GUIDE_INVENTORY']
    span=high-low
    errors=[]
    for i,value in enumerate(guides):
        node=next(node for node in nodes if node.get('id')==f'trig-pair-guide-{i}')
        x=transform['originX']+transform['sx']*float(value)*math.pi
        from_y=0 if value in ticks else low-.08*span
        expected=(x,transform['originY']-transform['sy']*from_y,
                  x,transform['originY']-transform['sy']*(high+.05*span))
        coordinates=(float(node.get(key,'inf')) for key in ('x1','y1','x2','y2'))
        if (node.tag.split('}')[-1]!='line' or node.get('stroke-dasharray')!='2 4'
            or node.get('stroke')!='#8a8a8a' or
            any(not abs(got-want)*transform['displayScale']<=.35 for got,want in zip(coordinates,expected))):
            errors.append('TRIG_AXIS_CROSSING_PAIR_GUIDE_MISMATCH:'+str(value))
    return errors

def _trig_pair_labels(root,transform,ticks):
    errors=_trig_v2_tick_audit({},root,transform,ticks)
    all_ticks=[node for node in root.iter() if node.get('data-role')=='tick']
    all_labels=[node for node in root.iter() if node.get('data-label-kind')]
    tick_labels=[node for node in all_labels if node.get('data-label-kind')=='TICK_LABEL']
    if (len(all_ticks)!=len(ticks) or len(tick_labels)!=len(ticks)
        or any(node.get('data-axis')!='x' for node in all_ticks)):
        errors.append('TRIG_AXIS_CROSSING_PAIR_TICK_INVENTORY')
    for tick in all_ticks:
        owners=[label for label in tick_labels if label.get('data-tick-owner')==tick.get('id')]
        if len(owners)!=1 or owners[0].get('id')!=tick.get('data-required-label-id'):
            errors.append('TRIG_AXIS_CROSSING_PAIR_TICK_OWNER')
            continue
        label=owners[0]
        expected=transform['originX']+transform['sx']*float(Fraction(label.get('data-tick-pi-value')))*math.pi
        if (any(not abs(float(tick.get(key,'inf'))-expected)*transform['displayScale']<=.35 for key in ('x1','x2'))
            or not abs(float(tick.get('y1','inf'))-transform['originY'])*transform['displayScale']<=.35):
            errors.append('TRIG_AXIS_CROSSING_PAIR_TICK_GEOMETRY')
        text=label.get('data-tick-display-value','')
        glyphs=_ov_glyph_codes(label)
        expected_codes=_ov_label_codes(text)
        if len(glyphs)!=len(expected_codes) or any(code not in allowed for code,allowed in zip(glyphs,expected_codes)):
            errors.append('TRIG_AXIS_CROSSING_PAIR_TICK_GLYPH')
    named=[node for node in all_labels if node.get('data-label-kind')!='TICK_LABEL']
    if sorted(node.get('id','') for node in named)!=['axis-x','axis-y']:
        errors.append('TRIG_AXIS_CROSSING_PAIR_LABEL_INVENTORY')
    for node in named:
        ident=node.get('id','')
        if ident in ('axis-x','axis-y'):
            glyphs=_ov_glyph_codes(node)
            if len(glyphs)!=1 or glyphs[0] not in _ov_label_codes(ident[-1])[0]:
                errors.append('TRIG_AXIS_CROSSING_PAIR_AXIS_TITLE')
    for node in root:
        if node.tag.split('}')[-1] in ('title','desc'):
            text=''.join(node.itertext())
            for label in sorted(map(_trig_pi_tick_text,ticks),key=len,reverse=True):
                text=text.replace(label,' ')
            if any(char.isnumeric() for char in text) or re.search(r'[=√]|\bsqrt\b',text,re.IGNORECASE):
                errors.append('TRIG_AXIS_CROSSING_PAIR_ACCESSIBLE_ANSWER')
    return errors

def trig_axis_crossing_pair_audit(plan,svg,transform,model):
    """Recover both functions from the shared zero and inspect their actual SVG paths."""
    try:
        if plan['sourceDomain']!={'kind':'ALL_REALS'} or plan['axisTickPi'] is not True:
            raise ValueError('TRIG_AXIS_CROSSING_PAIR_SOURCE_INVALID')
        request=plan['pairedAxisCrossing']
        crossing=_piecewise_rational(request['xPi'],'TRIG_AXIS_CROSSING_PAIR_PI_INVALID')
        lo,hi=(_piecewise_rational(value,'TRIG_AXIS_CROSSING_PAIR_PI_INVALID') for value in request['windowPi'])
        ticks=[_piecewise_rational(value,'TRIG_AXIS_CROSSING_PAIR_TICKS_INVALID') for value in plan['axisTickValues']['x']]
        guides=[_piecewise_rational(value,'TRIG_AXIS_CROSSING_PAIR_GUIDES_INVALID') for value in request.get('guidesPi',[])]
        if (not -2<=lo<0<hi<=4 or not lo<crossing<hi or not Fraction(1,2)<=hi-lo<=3
            or not crossing-2<lo<hi<crossing+2 or max(v.denominator for v in (lo,hi,crossing,*ticks,*guides))>120):
            raise ValueError('TRIG_AXIS_CROSSING_PAIR_WINDOW_INVALID')
        if (plan['axisTickValues']['y']!=[] or not 1<=len(ticks)<=6 or crossing not in ticks or
            len(set(ticks))!=len(ticks) or any(not (value and lo<value<hi) for value in ticks)):
            raise ValueError('TRIG_AXIS_CROSSING_PAIR_TICKS_INVALID')
        if len(guides)>8 or len(set(guides))!=len(guides) or any(not (value and lo<value<hi) for value in guides):
            raise ValueError('TRIG_AXIS_CROSSING_PAIR_GUIDES_INVALID')
        angle=S.pi*S.Rational(crossing.numerator,crossing.denominator)
        exact_sin,exact_cos=S.sin(angle),S.cos(angle)
        if exact_sin==0 or exact_cos==0 or S.simplify(exact_sin-exact_cos)==0:
            raise ValueError('TRIG_AXIS_CROSSING_PAIR_NOT_TRANSVERSE')

        offsets=(-float(exact_sin),float(exact_cos))
        low,high=min(offsets)-1,max(offsets)+1
        x0,x1=float(lo)*math.pi,float(hi)*math.pi
        span=high-low
        expected_view=[x0-.035*(x1-x0),x1+.035*(x1-x0),low-.27*span,high+.15*span]
        if (plan['domain']!=[x0,x1] or any(abs(got-want)>1e-9 for got,want in zip(plan['viewport'],expected_view))
            or len(plan['viewport'])!=4):
            raise ValueError('TRIG_AXIS_CROSSING_PAIR_FRAME_MISMATCH')
        if (set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(v) for v in transform.values())
            or min(transform['sx'],transform['sy'],transform['displayScale'])<=0):
            raise ValueError('INVALID_OBSERVED_TRANSFORM')
        root=ET.fromstring(svg)
        curve_nodes=[node for node in root.iter() if node.get('data-role')=='curve']
        keys=['REF_SIN','REF_NEGCOS']
        if sorted(node.get('data-branch','') for node in curve_nodes)!=sorted(keys):
            return {'status':'FAIL','errors':['TRIG_AXIS_CROSSING_PAIR_CURVE_INVENTORY']}
        scale=transform['displayScale']
        sx,sy=transform['sx']*scale,transform['sy']*scale
        proposed_x=float(angle)
        errors=[]
        counts=[]
        for index,(key,offset,fn) in enumerate(zip(keys,offsets,(math.sin,lambda x:-math.cos(x)))):
            node=next(node for node in curve_nodes if node.get('data-branch')==key)
            paths,parse_errors=_observed_curve_branch_list(node,transform)
            errors.extend(parse_errors)
            if len(paths)!=1:
                errors.append('TRIG_AXIS_CROSSING_PAIR_CURVE_INVALID:'+key)
                continue
            points=paths[0]
            counts.append(len(points))
            if not model:
                expected=(('#111','3.2',None),('#111','1.7','6 4'))[index]
                if tuple(node.get(attr) for attr in ('stroke','stroke-width','stroke-dasharray'))!=expected:
                    errors.append('TRIG_AXIS_CROSSING_PAIR_CURVE_STYLE:'+key)
            if max(abs(points[0][0]-x0),abs(points[-1][0]-x1))*sx>.35:
                errors.append('TRIG_AXIS_CROSSING_PAIR_CURVE_RANGE:'+key)
            if any(abs(y-(fn(x)+offset))*sy>.35 for x,y in points):
                errors.append('TRIG_AXIS_CROSSING_PAIR_CURVE_VALUE:'+key)
            if any(b[0]<=a[0] or (b[0]-a[0])**2*sy/8>.7 or
                   abs((a[1]+b[1])/2-(fn((a[0]+b[0])/2)+offset))*sy>.35 for a,b in zip(points,points[1:])):
                errors.append('TRIG_AXIS_CROSSING_PAIR_CURVE_CHORD:'+key)
            at=min(range(len(points)),key=lambda i:abs(points[i][0]-proposed_x))
            actual_x,actual_y=points[at]
            if (max(abs(actual_x-proposed_x)*sx,abs(actual_y)*sy)>.35 or
                not 0<at<len(points)-1 or points[at-1][1]*points[at+1][1]>=0):
                errors.append('TRIG_AXIS_CROSSING_PAIR_ZERO_NOT_DRAWN:'+key)

        if any(node.tag.split('}')[-1] in ('text','circle') or
               node.get('data-role') not in (None,'curve','axis','tick','guide','leader') for node in root.iter()):
            errors.append('TRIG_AXIS_CROSSING_PAIR_EXTRA_MARKUP')
        if not model:
            axes=[node for node in root.iter() if node.get('data-role')=='axis']
            if sorted(node.get('data-axis','') for node in axes)!=['x','y']:
                errors.append('TRIG_AXIS_CROSSING_PAIR_AXES')
            for node in axes:
                attr='y' if node.get('data-axis')=='x' else 'x'
                target=transform['originY' if attr=='y' else 'originX']
                if any(not abs(float(node.get(attr+end,'inf'))-target)*scale<=.35 for end in ('1','2')):
                    errors.append('TRIG_AXIS_CROSSING_PAIR_AXES')
            errors.extend(_trig_pair_guides(root,transform,guides,ticks,low,high))
            errors.extend(_trig_pair_labels(root,transform,ticks))
        return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors)),
                'axisCrossingPi':str(crossing),'curvePoints':counts}
    except (KeyError,TypeError,ValueError,ZeroDivisionError,OverflowError,ET.ParseError) as error:
        return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'TRIG_AXIS_CROSSING_PAIR_SOURCE_INVALID']}
def _trig_display_window_ticks(root, transform, x_values, y_values, pi_ticks=True):
    nodes=[node for node in root.iter() if node.get('data-role')=='tick']
    labels=[node for node in root.iter() if node.get('data-label-kind')=='TICK_LABEL']
    if len(nodes)!=len(x_values)+len(y_values) or len(labels)!=len(nodes):
        return ['TRIG_DISPLAY_TICK_INVENTORY_MISMATCH']
    errors=[]
    for axis, values in (('x',x_values),('y',y_values)):
        for value in values:
            as_pi=axis=='x' and pi_ticks
            target=float(value)*(math.pi if as_pi else 1)
            expected_text=_trig_pi_tick_text(value) if as_pi else str(value).replace('-','−')
            painted_text=_ov_label_codes(expected_text.replace('−','-'))
            sign=1 if axis=='x' else -1
            pos=transform['originX' if axis=='x' else 'originY']+sign*target*transform['s'+axis]
            matches=[node for node in nodes if node.get('data-axis')==axis and abs(float(node.get('data-value','inf'))-target)<1e-9]
            if len(matches)!=1:
                errors.append('TRIG_DISPLAY_TICK_MISSING:'+axis+':'+str(value))
                continue
            tick=matches[0]
            matches=[label for label in labels if label.get('data-tick-axis')==axis and label.get('data-tick-owner')==tick.get('id')]
            x,y=(pos,transform['originY']) if axis=='x' else (transform['originX'],pos)
            endpoints=[(float(tick.get('x'+i,'inf')),float(tick.get('y'+i,'inf'))) for i in ('1','2')]
            distances=[math.hypot(px-x,py-y) for px,py in endpoints]
            if not min(distances)*transform['displayScale']<=.35:
                errors.append('TRIG_DISPLAY_TICK_POSITION_MISMATCH:'+axis+':'+str(value))
            if len(matches)!=1:
                errors.append('TRIG_DISPLAY_TICK_OWNER_MISMATCH:'+axis+':'+str(value))
                continue
            codes=_ov_glyph_codes(matches[0])
            if (matches[0].get('data-tick-display-value')!=expected_text or len(codes)!=len(painted_text)
                or any(code not in allowed for code,allowed in zip(codes,painted_text))):
                errors.append('TRIG_DISPLAY_TICK_TEXT_MISMATCH:'+axis+':'+str(value))
    return errors

def trig_display_window_audit(plan, svg, transform, model):
    """Read one display-only sine/cosine crop; no source interval endpoint is introduced."""
    errors=[]
    try:
        spec=_trig_v2_spec(plan)
        plain=plan.get('overviewPolicy')=='TRIGONOMETRIC_DISPLAY_WINDOW_X_v1'
        if (plan.get('sourceDomain')!={'kind':'ALL_REALS'} or spec['function'] not in ('SIN','COS')
            or spec['rateHasPi']!=plain or not spec['phaseHasPi']
            or any(key in plan for key in ('phase','absolute','axisTickPiStep','referenceLines','keyPoints','overlays','axisTitles'))
            or (plain and 'displayWindowPi' in plan)):
            raise ValueError('TRIG_DISPLAY_WINDOW_SOURCE_INVALID')
        if 'showOriginLabel' in plan and plan['showOriginLabel'] is not True:raise ValueError('TRIG_DISPLAY_ORIGIN_LABEL_INVALID')
        window=plan['displayWindowX' if plain else 'displayWindowPi']
        code='TRIG_DISPLAY_WINDOW_X_INVALID' if plain else 'TRIG_DISPLAY_WINDOW_PI_INVALID'
        if not isinstance(window,list) or len(window)!=2:raise ValueError(code)
        lo,hi=(_piecewise_rational(value,code) for value in window)
        if not lo<0<hi or max(abs(lo),abs(hi))>100 or not Fraction(1,4)<=(hi-lo)/_trig_v2_period(spec)<=TRIG_V2_MAX_PERIODS:
            raise ValueError(code)
        if (plain and plan.get('axisTickPi') is not None and plan.get('axisTickPi') is not False) or (not plain and plan.get('axisTickPi') is not True):
            raise ValueError('TRIG_TICK_PI_REQUIRES_PI_AXIS')
        factor=1 if plain else math.pi
        x0,x1=float(lo)*factor,float(hi)*factor
        if plain:
            values=plan.get('axisTickValues')
            if not isinstance(values,dict) or set(values)!={'x','y'} or not all(isinstance(values[axis],list) for axis in values):
                raise ValueError('INVALID_TRIG_AXIS_TICK_VALUES')
            x_ticks=[_piecewise_rational(value,'INVALID_TRIG_AXIS_TICK_VALUES') for value in values['x']]
            if any(not value or not lo<value<hi for value in x_ticks):raise ValueError('INVALID_TRIG_AXIS_TICK_VALUES')
        else:
            x_ticks=_trig_v2_tick_multiples(plan,'INTERVAL_PI',x0,x1)
        ys=[_piecewise_rational(value,'INVALID_TRIG_AXIS_TICK_VALUES') for value in plan['axisTickValues']['y']]
        a,c,rate,phase=(spec[key] for key in ('a','c','rate','phase'))
        low,high=min(0.0,float(c-abs(a))),max(0.0,float(c+abs(a)))
        span=max(1.,high-low)
        ypad=(.16 if plain else .42)*span
        xpad=max(.1*(x1-x0),.5)
        left=max(xpad,max(1.0,abs(x0)))
        expected_window=[x0-left,x1+xpad,low-ypad,high+ypad]
        if (len(x_ticks)!=len(set(x_ticks)) or len(ys)!=len(set(ys))
            or any(not value or not low-ypad<float(value)<high+ypad for value in ys)):
            raise ValueError('INVALID_TRIG_AXIS_TICK_VALUES')
        if plan.get('domain')!=[x0,x1] or plan.get('viewport')!=expected_window:
            errors.append('TRIG_DISPLAY_WINDOW_MISMATCH')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(v) for v in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:
            raise ValueError('INVALID_OBSERVED_TRANSFORM')
        scale_x=transform['sx']*transform['displayScale'];scale_y=transform['sy']*transform['displayScale']
        root=ET.fromstring(svg)
        paths,parse_errors=_observed_curve_branch_list(root,transform)
        errors.extend(parse_errors)
        if len(paths)!=1:return {'status':'FAIL','errors':['TRIG_DISPLAY_CURVE_INVENTORY_MISMATCH',*errors]}
        points=paths[0]
        if abs(points[0][0]-x0)*scale_x>.35 or abs(points[-1][0]-x1)*scale_x>.35:
            errors.append('TRIG_DISPLAY_CURVE_RANGE_MISMATCH')
        f=math.sin if spec['function']=='SIN' else math.cos
        angular_rate=float(rate)*(math.pi if plain else 1)
        def exact_curve(x):
            return float(a)*f(angular_rate*x+float(phase)*math.pi)+float(c)
        if any(abs(y-exact_curve(x))*scale_y>.35 for x,y in points):
            errors.append('TRIG_WRONG_FUNCTION_CURVE')
        for (ax,ay),(bx,by) in zip(points,points[1:]):
            step=bx-ax
            if step<=0 or abs(float(a)*angular_rate**2)*step**2*scale_y/8>.7:
                errors.append('TRIG_DISPLAY_CURVE_SAMPLING_MISMATCH')
                break
            if abs((ay+by)/2-exact_curve((ax+bx)/2))*scale_y>.35:
                errors.append('TRIG_DISPLAY_CURVE_CHORD_ERROR')
                break
        # Critical endpoints of the derivative are independent of the sampler's inventory.
        angular=sorted((rate*lo+phase,rate*hi+phase))
        shift=Fraction(1,2) if spec['function']=='SIN' else Fraction(0)
        extrema={}
        for k in range(math.ceil(angular[0]-shift),math.floor(angular[1]-shift)+1):
            t=(k+shift-phase)/rate
            if lo<t<hi:extrema[t]=c+a*(-1 if k%2 else 1)
        for value,y in extrema.items():
            if not any(abs(x-float(value)*factor)*scale_x<=.35 and abs(h-float(y))*scale_y<=.35 for x,h in points):
                errors.append('TRIG_DISPLAY_EXTREMUM_NOT_SAMPLED:'+str(value))
        if any(node.get('data-role') in ('interval-endpoint','trig-key-point','point') or
               (node.get('id') or '').startswith(('interval-','period-label','formula')) for node in root.iter()):
            errors.append('TRIG_DISPLAY_EXTRA_MARKUP')
        guides=plan.get('displayGuides',{})
        if not isinstance(guides,dict) or set(guides)-{'x','y'}:
            raise ValueError('TRIG_DISPLAY_GUIDES_INVALID')
        expected_guides=[]
        for axis, ticks in (('x',x_ticks),('y',ys)):
            raw=guides.get(axis,[])
            if not isinstance(raw,list):raise ValueError('TRIG_DISPLAY_GUIDES_INVALID')
            values=[_piecewise_rational(value,'TRIG_DISPLAY_GUIDES_INVALID') for value in raw]
            if len(values)!=len(set(values)):raise ValueError('TRIG_DISPLAY_GUIDES_INVALID')
            for value in values:
                level=extrema.get(value) if axis=='x' else value if value in (c-abs(a),c+abs(a)) else None
                if value not in ticks or not level:raise ValueError('TRIG_DISPLAY_GUIDE_NOT_AT_EXTREMUM')
                x=float(value)*factor;y=float(level)
                expected_guides.append(((x,0.),(x,y)) if axis=='x' else ((0.,y),(x1,y)))
        strokes=[node for node in root.iter() if (node.get('id') or '').startswith('trig-window-guide-')]
        if model:
            if strokes:errors.append('TRIG_DISPLAY_EXTRA_MARKUP')
        else:
            axes=[node for node in root.iter() if node.get('data-role')=='axis']
            if sorted(node.get('data-axis','') for node in axes)!=['x','y']:errors.append('TRIG_DISPLAY_AXES_MISMATCH')
            for axis in axes:
                horizontal=axis.get('data-axis')=='x'
                attr,position=('y',transform['originY']) if horizontal else ('x',transform['originX'])
                if any(abs(float(axis.get(attr+i,'inf'))-position)*transform['displayScale']>.35 for i in ('1','2')):
                    errors.append('TRIG_DISPLAY_AXES_MISMATCH')
            errors.extend(_trig_display_window_ticks(root,transform,x_ticks,ys,pi_ticks=not plain))
            if len(strokes)!=len(expected_guides):errors.append('TRIG_DISPLAY_GUIDE_INVENTORY_MISMATCH')
            for i, expected in enumerate(expected_guides):
                one=[node for node in strokes if node.get('id')=='trig-window-guide-'+str(i)]
                if len(one)!=1 or one[0].get('data-role')!='guide' or not one[0].get('stroke-dasharray'):
                    errors.append('TRIG_DISPLAY_GUIDE_MISMATCH:'+str(i))
                    continue
                for j,(x,y) in enumerate(expected,1):
                    ex=transform['originX']+x*transform['sx'];ey=transform['originY']-y*transform['sy']
                    dx=float(one[0].get('x'+str(j),'inf'))-ex;dy=float(one[0].get('y'+str(j),'inf'))-ey
                    if not math.hypot(dx,dy)*transform['displayScale']<=.35:
                        errors.append('TRIG_DISPLAY_GUIDE_MISMATCH:'+str(i))
            named={node.get('id',''):node for node in root.iter() if node.get('data-label-kind') not in (None,'TICK_LABEL')}
            want_names={'axis-x':'x','axis-y':'y'}
            if plan.get('showOriginLabel') is True:want_names['trig-window-origin']='O'
            if set(named)!=set(want_names):errors.append('TRIG_DISPLAY_EXTRA_MARKUP')
            for key,text in want_names.items():
                node=named.get(key)
                if node is None:continue
                glyphs=_ov_glyph_codes(node);wanted=_ov_label_codes(text)
                if len(glyphs)!=len(wanted) or any(code not in allowed for code,allowed in zip(glyphs,wanted)):
                    errors.append('TRIG_DISPLAY_LABEL_TEXT_MISMATCH:'+key)
            if 'trig-window-origin' in named:
                box=_region_label_box(named,'trig-window-origin')
                ox,oy=transform['originX'],transform['originY']
                if box is None or not (0<=ox-box[0]-box[2]<=50 and 0<=box[1]-oy<=50):
                    errors.append('TRIG_DISPLAY_ORIGIN_LABEL_MOVED')
        return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors)),
                'windowX' if plain else 'windowPi':window,'sourceDomain':'ALL_REALS','curvePoints':len(points)}
    except (KeyError,TypeError,ValueError,ZeroDivisionError,OverflowError,ET.ParseError) as error:
        return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'TRIG_DISPLAY_SOURCE_INVALID']}

def trigonometric_interval_v2_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        import mpmath
        want=_trig_v2_interval_expected(plan);features=plan.get('trigIntervalFeatures');policy=plan.get('trigIntervalPolicy')
        if plan.get('overviewPolicy')!='TRIGONOMETRIC_INTERVAL_OVERVIEW_v2':errors.append('TRIG_OVERVIEW_POLICY_REQUIRED')
        if not isinstance(features,dict) or features.get('schemaVersion')!='TRIGONOMETRIC_INTERVAL_FEATURES_v2' or not isinstance(policy,dict) or policy.get('schemaVersion')!='TRIGONOMETRIC_INTERVAL_POLICY_v2':raise ValueError('TRIG_FEATURE_INVENTORY_REQUIRED')
        if {key:value for key,value in features.items() if key!='lines'}!={key:value for key,value in want['features'].items() if key!='lines'}:errors.append('TRIG_FEATURE_INVENTORY_MISMATCH')
        if policy!=want['policy']:errors.append('TRIG_FEATURE_POLICY_MISMATCH')
        domain=plan.get('domain')
        if not isinstance(domain,list) or len(domain)!=2 or any(abs(actual-expected)>1e-9*max(1.0,abs(expected)) for actual,expected in zip(domain,[want['x0'],want['x1']])):errors.append('TRIG_DRAW_WINDOW_MISMATCH')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root=ET.fromstring(svg);branches,point_errors=_observed_curve_branch_list(root,transform);errors.extend(point_errors)
        points=[point for branch in branches for point in branch]
        if not points:return {'status':'FAIL','errors':sorted(set(errors+['TRIG_FINAL_CURVE_MISSING']))}
        xscale=transform['sx']*transform['displayScale'];yscale=transform['sy']*transform['displayScale'];x_tol=.35/max(1e-12,xscale)
        points=sorted(points,key=lambda point:point[0])
        factor=math.pi if want['axisUnit']=='PI' else 1.0
        poles=[float(Fraction(pole['x']))*factor for pole in want['poles']]
        has_boundary_pole=None in want['endY']
        for point,end_x,end_y in zip((points[0],points[-1]),(want['x0'],want['x1']),want['endY']):
            if end_y is not None and abs(point[0]-end_x)>x_tol:errors.append('TRIG_DRAW_DOMAIN_COVERAGE_FAIL')
        if has_boundary_pole:
            # Each interior pole partitions the source. Check every drawn branch is on its own side.
            interior=[value for value,pole in zip(poles,want['poles']) if 'boundary' not in pole]
            cuts=[want['x0'],*interior,want['x1']]
            ordered=sorted(branches,key=lambda branch:branch[0][0])
            if len(ordered)!=len(cuts)-1 or any(
                not left-x_tol<=branch[0][0]<=branch[-1][0]<=right+x_tol
                or any(branch[0][0]<=pole<=branch[-1][0] for pole in poles)
                for branch,left,right in zip(ordered,cuts,cuts[1:])
            ):errors.append('TRIG_TAN_BRANCH_COVERAGE_FAIL')
            # At each pole, the adjacent branches meet the viewport edge fixed by
            # their one-sided limits, including the single approach at a source boundary.
            pole_ids={value:pole for value,pole in zip(poles,want['poles'])}
            for branch,left,right in zip(ordered,cuts,cuts[1:]):
                for is_right,point,cut in ((False,branch[0],left),(True,branch[-1],right)):
                    pole=pole_ids.get(cut)
                    if pole is None:continue
                    toward_positive=want['a']>0 if want['spec']['absolute'] else (want['a']*want['rate']>0)==is_right
                    edge=plan['viewport'][3 if toward_positive else 2]
                    if abs(point[1]-edge)*yscale>.35:
                        code='TRIG_TAN_BOUNDARY_APPROACH_FAIL:'+pole['boundary'].lower() if 'boundary' in pole else 'TRIG_TAN_POLE_APPROACH_FAIL:'+pole['id']
                        errors.append(code)
        in_view=plan['viewport'][2]-1e-9<=0<=plan['viewport'][3]+1e-9
        for branch in branches:
            if any(right[0]<left[0]-1e-12 for left,right in zip(branch,branch[1:])):errors.append('TRIG_CURVE_NOT_MONOTONE_IN_X');break
        for px,py in points:
            if not want['x0']-x_tol<=px<=want['x1']+x_tol:errors.append('TRIG_CURVE_OUTSIDE_INTERVAL');break
            if any(abs(px-pole)<1e-7 for pole in poles):
                errors.append('TRIG_TAN_CURVE_AT_POLE');break
            expected=float(want['f'](mpmath.mpf(px)))
            if want['function']=='TAN':
                span_y=(plan['viewport'][3]-plan['viewport'][2])*2
                if not has_boundary_pole and (expected<plan['viewport'][2]-span_y or expected>plan['viewport'][3]+span_y):continue
            if not math.isfinite(expected) or abs(py-expected)*yscale>.35:errors.append('TRIG_WRONG_FUNCTION_CURVE');break
        span=(want['x1']-want['x0'])*xscale
        if span<want['policy']['minimumPeriodSpanCssPx']:unsupported.append('TRIG_PERIOD_BELOW_PROFILE_FLOOR')
        if want['function']!='TAN':
            amplitude=abs(float(want['a']))*yscale
            if amplitude<want['policy']['minimumAmplitudeCssPx']:unsupported.append('TRIG_AMPLITUDE_BELOW_PROFILE_FLOOR')
        circles={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle'};line_nodes={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='line'}
        def read_circle(node_id):
            node=circles.get(node_id)
            if node is None:return None
            try:return ((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy'],node)
            except (TypeError,ValueError):return None
        for side,(wx,wy),state in zip(('start','end'),((want['x0'],want['endY'][0]),(want['x1'],want['endY'][1])),want['states']):
            got=read_circle('interval-endpoint-'+side)
            if wy is None:
                if 'interval-endpoint-'+side in circles:errors.append('TRIG_TAN_BOUNDARY_MARKER_PRESENT:'+side)
            elif got is None or abs(got[0]-wx)*xscale>.35 or abs(got[1]-wy)*yscale>.35 or got[2].get('fill') not in INTERVAL_STATE_FILLS[state]:errors.append('TRIG_INTERVAL_END_MARKER_MISMATCH:'+side)
        if has_boundary_pole:
            marker_ids=[node.get('id') for node in root.iter() if node.get('data-role')=='interval-endpoint']
            expected_ids=['interval-endpoint-'+side for side,y in zip(('start','end'),want['endY']) if y is not None]
            if sorted(marker_ids,key=str)!=sorted(expected_ids):errors.append('TRIG_TAN_INTERVAL_MARKER_INVENTORY_MISMATCH')
        if 'hideIntervalEndLabels' in plan:
            hidden=plan['hideIntervalEndLabels']
            if (not isinstance(hidden,list) or not 1<=len(hidden)<=2
                or any(side not in ('START','END') for side in hidden) or len(set(hidden))!=len(hidden)):
                raise ValueError('TRIG_HIDE_INTERVAL_END_LABELS_INVALID')
            for side in hidden:
                if any(node.get('id')=='interval-'+side.lower()+'-label' for node in root.iter()):
                    errors.append('TRIG_HIDDEN_INTERVAL_END_LABEL_PRESENT:'+side.lower())
        frozen=features.get('lines');frozen_ids=[row.get('id') for row in frozen] if isinstance(frozen,list) else None
        if frozen_ids!=[row['id'] for row in want['lines']]:errors.append('TRIG_LINE_INVENTORY_MISMATCH')
        detail=[];all_marks=[]
        for index,row in enumerate(want['lines']):
            xs=row['x'];count=len(xs)
            if row['claim']!=count:errors.append('TRIG_LINE_INTERSECTION_COUNT_MISMATCH:'+row['id']+':observer finds '+str(count)+' intersection(s)')
            vertical=row['kind']=='VERTICAL'
            slope,intercept=(None,None) if vertical else (float(row['slope'])/(math.pi if row['perPi'] else 1),float(row['intercept']))
            ys=[float(want['f'](mpmath.mpf(t))) for t in xs] if vertical else [slope*t+intercept for t in xs]
            line_x=float(row['at'])*(math.pi if want['axisUnit']=='PI' else 1.0) if vertical else None
            if isinstance(frozen,list) and index<len(frozen) and frozen[index].get('id')==row['id']:
                got=frozen[index].get('intersections')
                if not isinstance(got,list) or len(got)!=count or any(abs(g['x']-t)>1e-6*max(1.0,abs(t)) or abs(g['y']-v)>1e-6*max(1.0,abs(v)) for g,t,v in zip(got,xs,ys)):errors.append('TRIG_LINE_INTERSECTION_INVENTORY_MISMATCH:'+row['id'])
                if vertical:
                    if frozen[index].get('x')!=str(row['at']) or frozen[index].get('kind')!=row['kind']:errors.append('TRIG_LINE_INVENTORY_MISMATCH')
                else:
                    try:level_same=str(row['intercept'])==frozen[index].get('intercept') or abs(float(_pp_exact(frozen[index].get('intercept')))-intercept)<1e-12
                    except (ValueError,TypeError):level_same=False
                    if frozen[index].get('slope')!=str(row['slope']) or not level_same or frozen[index].get('kind')!=row['kind'] or (frozen[index].get('perPi') is True)!=row['perPi']:errors.append('TRIG_LINE_INVENTORY_MISMATCH')
                if frozen[index].get('color')!=row['color']:errors.append('TRIG_LINE_INVENTORY_MISMATCH')
                if frozen[index].get('intersectionMarker')!=row['intersectionMarker']:errors.append('TRIG_INTERSECTION_MARKER_INVENTORY_MISMATCH:'+row['id'])
            node=line_nodes.get('line-'+row['id'])
            if node is None:errors.append('TRIG_LINE_MISSING:'+row['id'])
            else:
                try:
                    p1=((float(node.get('x1'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y1')))/transform['sy']);p2=((float(node.get('x2'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('y2')))/transform['sy'])
                    if vertical:
                        if any(abs(p[0]-line_x)*xscale>.35 for p in (p1,p2)):errors.append('TRIG_LINE_POSITION_MISMATCH:'+row['id'])
                        if ys and not (min(p1[1],p2[1])<=min(ys)+.35/yscale and max(p1[1],p2[1])>=max(ys)-.35/yscale):errors.append('TRIG_LINE_DOES_NOT_SPAN_CROSSINGS:'+row['id'])
                    else:
                        if any(abs(p[1]-(slope*p[0]+intercept))*yscale>.35 for p in (p1,p2)):errors.append('TRIG_LINE_POSITION_MISMATCH:'+row['id'])
                        if xs and not (min(p1[0],p2[0])<=min(xs)+x_tol and max(p1[0],p2[0])>=max(xs)-x_tol):errors.append('TRIG_LINE_DOES_NOT_SPAN_CROSSINGS:'+row['id'])
                    errors.extend(_ov_color_errors(node,row['color'],'TRIG_LINE_COLOR_MISMATCH:'+row['id']))
                except (TypeError,ValueError):errors.append('TRIG_LINE_INVALID:'+row['id'])
            dots=[node for node in root.iter() if node.tag.split('}')[-1]=='circle' and (node.get('id') or '').startswith('intersection-'+row['id']+'-')]
            if len(dots)!=count:errors.append('TRIG_INTERSECTION_DOT_COUNT_MISMATCH:'+row['id'])
            for k,(tx,ty) in enumerate(zip(xs,ys),1):
                ident=row['id']+'-'+str(k)
                got=read_circle('intersection-'+ident)
                if got is None or not all(map(math.isfinite,got[:2])) or abs(got[0]-tx)*xscale>.35 or abs(got[1]-ty)*yscale>.35:
                    errors.append('TRIG_INTERSECTION_DOT_MISSING:'+ident)
                    continue
                dot=got[2];opened=row['intersectionMarker']=='OPEN'
                code=('TRIG_INTERSECTION_DOT_MARKER_MISMATCH:' if opened or row['color'] is None else 'TRIG_INTERSECTION_DOT_COLOR_MISMATCH:')+ident
                errors.extend(_ov_dot_look_errors(dot,opened,row['color'],code))
                if opened:
                    radius=float(dot.get('r','nan'))
                    if (not math.isfinite(radius) or abs(radius-want['policy']['markerRadiusIntrinsicPx'])>1e-6
                        or dot.get('data-role')!='point' or any(dot.get(attr) is not None for attr in
                        ('display','visibility','opacity','fill-opacity','stroke-opacity','style','transform','clip-path','mask'))):
                        errors.append(code)
                    elif 2*radius*transform['displayScale']<3:
                        unsupported.append('TRIG_INTERSECTION_OPEN_MARKER_BELOW_PROFILE_FLOOR:'+ident)
            all_marks.extend(zip(xs,ys));detail.append({'id':row['id'],'kind':row['kind'],'crossings':count,'x':xs})
        for row in want['cusps']:
            xc=float(Fraction(row['x']))*(math.pi if want['axisUnit']=='PI' else 1.0)
            near=[point for point in points if abs(point[0]-xc)<=x_tol*1.5]
            if not near:errors.append('TRIG_CUSP_NOT_SAMPLED:'+row['id'])
            else:
                corner=min(near,key=lambda point:abs(point[0]-xc))
                if abs(corner[1]-float(want['f'](mpmath.mpf(xc))))*yscale>.35:errors.append('TRIG_CUSP_NOT_AT_CORNER:'+row['id'])
        for row in want['keyPoints']:
            node_id='trig-'+row['id'];got=read_circle(node_id);sx=float(Fraction(row['x']))*(math.pi if want['axisUnit']=='PI' else 1.0);sy=float(Fraction(row['y']))
            if got is None or abs(got[0]-sx)*xscale>.35 or abs(got[1]-sy)*yscale>.35:errors.append('TRIG_KEY_POINT_MISMATCH:'+row['id'])
            elif got[2].get('data-feature-kind')!=row['kind']:errors.append('TRIG_KEY_POINT_KIND_MISMATCH:'+row['id'])
            all_marks.append((sx,sy))
        if has_boundary_pole:
            pole_ids=[node.get('id') for node in root.iter() if node.get('data-role')=='trig-pole']
            if sorted(pole_ids,key=str)!=sorted('trig-'+pole['id'] for pole in want['poles']):
                errors.append('TRIG_POLE_CUE_INVENTORY_MISMATCH')
            axis=line_nodes.get('y-axis')
            if axis is not None and any(pole.get('boundary') and pole['x']=='0' for pole in want['poles']) and axis.get('stroke-dasharray') not in {'5 4','5,4'}:
                errors.append('TRIG_TAN_BOUNDARY_POLE_HIDDEN_BY_AXIS')
        for pole in want['poles']:
            node=line_nodes.get('trig-'+pole['id'])
            if node is None:errors.append('TRIG_POLE_CUE_MISSING_OR_DUPLICATED:'+pole['id']);continue
            pole_x=float(Fraction(pole['x']))*(math.pi if want['axisUnit']=='PI' else 1.0)
            try:
                x1=(float(node.get('x1'))-transform['originX'])/transform['sx'];x2=(float(node.get('x2'))-transform['originX'])/transform['sx'];y1=(transform['originY']-float(node.get('y1')))/transform['sy'];y2=(transform['originY']-float(node.get('y2')))/transform['sy']
            except (TypeError,ValueError):errors.append('TRIG_POLE_CUE_INVALID:'+pole['id']);continue
            if abs(x1-pole_x)*xscale>.35 or abs(x2-pole_x)*xscale>.35 or node.get('stroke-dasharray') not in {'5 4','5,4'}:errors.append('TRIG_POLE_CUE_POSITION_OR_STYLE_FAIL:'+pole['id'])
            if has_boundary_pole and (abs(min(y1,y2)-plan['viewport'][2])*yscale>.35 or abs(max(y1,y2)-plan['viewport'][3])*yscale>.35):
                errors.append('TRIG_POLE_CUE_SPAN_FAIL:'+pole['id'])
        errors.extend(_trig_v2_tick_audit(plan,root,transform,want['ticks']))
        if any(0.05<=math.hypot((p[0]-q[0])*xscale,(p[1]-q[1])*yscale)<want['policy']['minimumFeatureSeparationCssPx'] for i,p in enumerate(all_marks) for q in all_marks[i+1:]):unsupported.append('TRIG_INTERSECTIONS_BELOW_PROFILE_FLOOR')   # two lines through one point (the origin) share that dot
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':want['features'],'lines':detail,'keyPoints':want['keyPoints'],'poles':want['poles'],'curveBranches':len(branches),'curvePoints':len(points),'mathMethod':'EXACT_RATIONAL_PARAMETERS_AND_MPMATH_40_DIGIT_ROOT_SCAN'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError,ET.ParseError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'TRIGONOMETRIC_SOURCE_SCHEMA_INVALID']}

def _trig_v2_period_expected(plan):
    spec=_trig_v2_spec(plan);function=spec['function'];a=spec['a'];rate=spec['rate'];c=spec['c']
    expected={'kind':'ALL_REALS'} if function in {'SIN','COS'} else {'kind':'ALL_REALS_WITH_TAN_POLES'}
    if plan.get('sourceDomain')!=expected:raise ValueError('TRIGONOMETRIC_SOURCE_DOMAIN_UNSUPPORTED')
    if not spec['phaseHasPi']:raise ValueError('TRIG_PHASE_RATIONAL_REQUIRES_INTERVAL')
    rate_eff=float(rate)*(math.pi if spec['rateHasPi'] else 1.0);phase_eff=float(spec['phase'])*(math.pi if spec['phaseHasPi'] else 1.0)
    center=-phase_eff/rate_eff;radius=math.pi/abs(rate_eff);period=_trig_v2_period(spec)
    if function in {'SIN','COS'}:
        lo,hi=center-radius,center+radius;rows=[]
        for index in range(-2,3):
            x_pi=(Fraction(index,2)-spec['phase'])/rate
            if function=='SIN':factor=Fraction(0) if index%2==0 else (Fraction(1) if index%4==1 else Fraction(-1))
            else:factor=(Fraction(1) if index%4==0 else Fraction(-1)) if index%2==0 else Fraction(0)
            y=a*factor+c
            if factor==0:kind='X_INTERCEPT' if y==0 else 'MIDLINE_CROSSING'
            else:kind='EXTREMUM'
            row={'id':f'phase-{index+2}','kind':kind,'index':index,'x':str(x_pi),'y':str(y)}
            if kind=='EXTREMUM':row['extreme']='MAXIMUM' if y>c else 'MINIMUM'
            rows.append(row)
        features={'schemaVersion':'TRIGONOMETRIC_FEATURES_v2','function':function,'rate':str(rate),'rateHasPi':spec['rateHasPi'],'phase':str(spec['phase']),'phaseHasPi':spec['phaseHasPi'],'period':str(period),'amplitude':str(a),'midline':str(c),'centerBehavior':('INCREASING' if a*rate>0 else 'DECREASING') if function=='SIN' else ('MAXIMUM' if a>0 else 'MINIMUM'),'phasePoints':rows}
        policy={'schemaVersion':'TRIGONOMETRIC_FEATURE_POLICY_v2','function':function,'sourceDomain':'ALL_REALS','displayWindow':'ONE_FULL_PERIOD','markerRadiusIntrinsicPx':3.5,'minimumMarkerDiameterCssPx':2.5,'minimumFeatureSeparationCssPx':2,'minimumPeriodSpanCssPx':80,'minimumAmplitudeCssPx':20}
        domain=[lo,hi]
    else:
        epsilon=float(Fraction(3,25)/abs(rate));first_pole=(-spec['phase']-Fraction(1,2))/rate;second_pole=(-spec['phase']+Fraction(1,2))/rate
        left_pole,right_pole=sorted((first_pole,second_pole));lo=float(left_pole)+epsilon;hi=float(right_pole)-epsilon
        features={'schemaVersion':'TRIGONOMETRIC_FEATURES_v2','function':'TAN','rate':str(rate),'rateHasPi':spec['rateHasPi'],'phase':str(spec['phase']),'phaseHasPi':spec['phaseHasPi'],'period':str(period),'amplitude':str(a),'midline':str(c),'centerBehavior':'INCREASING' if a*rate>0 else 'DECREASING','referencePoint':{'x':str(-spec['phase']/rate),'y':str(c)},'poles':[{'id':'pole-left','x':str(left_pole)},{'id':'pole-right','x':str(right_pole)}],'sampleBoundaryDistance':'3/25'}
        policy={'schemaVersion':'TRIGONOMETRIC_FEATURE_POLICY_v2','function':'TAN','sourceDomain':'ALL_REALS_WITH_TAN_POLES','displayWindow':'ONE_COMPLETE_POLE_TO_POLE_BRANCH','markerRadiusIntrinsicPx':3.5,'minimumMarkerDiameterCssPx':2.5,'minimumBoundaryApproachGapCssPx':2,'minimumBranchSpanCssPx':80}
        domain=[lo,hi]
    return {'spec':spec,'function':function,'features':features,'policy':policy,'domain':domain,'f':S.lambdify(x,S.Rational(a.numerator,a.denominator)*{'SIN':S.sin,'COS':S.cos,'TAN':S.tan}[function](S.Rational(rate.numerator,rate.denominator)*(S.pi if spec['rateHasPi'] else 1)*x+S.Rational(spec['phase'].numerator,spec['phase'].denominator)*(S.pi if spec['phaseHasPi'] else 1))+S.Rational(c.numerator,c.denominator),'math')}

def trigonometric_period_v2_audit(plan,svg,transform):
    errors=[];unsupported=[]
    try:
        import mpmath
        want=_trig_v2_period_expected(plan);features=plan.get('trigFeatures');policy=plan.get('trigFeaturePolicy')
        if plan.get('overviewPolicy')!='TRIGONOMETRIC_PERIODIC_OVERVIEW_v2':errors.append('TRIG_OVERVIEW_POLICY_REQUIRED')
        if not isinstance(features,dict) or features.get('schemaVersion')!='TRIGONOMETRIC_FEATURES_v2' or not isinstance(policy,dict) or policy.get('schemaVersion')!='TRIGONOMETRIC_FEATURE_POLICY_v2':raise ValueError('TRIG_FEATURE_INVENTORY_REQUIRED')
        if features!=want['features']:errors.append('TRIG_FEATURE_INVENTORY_MISMATCH')
        if policy!=want['policy']:errors.append('TRIG_FEATURE_POLICY_MISMATCH')
        domain=plan.get('domain')
        if not isinstance(domain,list) or len(domain)!=2 or any(abs(actual-expected)>1e-9*max(1.0,abs(expected)) for actual,expected in zip(domain,want['domain'])):errors.append('TRIG_DRAW_WINDOW_MISMATCH')
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        root=ET.fromstring(svg);branches,point_errors=_observed_curve_branch_list(root,transform);errors.extend(point_errors)
        points=[point for branch in branches for point in branch]
        if not points:return {'status':'FAIL','errors':sorted(set(errors+['TRIG_FINAL_CURVE_MISSING']))}
        points=sorted(points,key=lambda point:point[0]);xscale=transform['sx']*transform['displayScale'];yscale=transform['sy']*transform['displayScale'];x_tol=.35/max(1e-12,xscale)
        if abs(points[0][0]-want['domain'][0])>x_tol or abs(points[-1][0]-want['domain'][1])>x_tol:errors.append('TRIG_DRAW_DOMAIN_COVERAGE_FAIL')
        for px,py in points:
            expected=float(want['f'](mpmath.mpf(px)))
            if not math.isfinite(expected) or abs(py-expected)*yscale>.35:errors.append('TRIG_WRONG_FUNCTION_CURVE');break
        span=(want['domain'][1]-want['domain'][0])*xscale
        if want['function'] in {'SIN','COS'}:
            amplitude=abs(float(want['spec']['a']))*yscale
            if span<policy['minimumPeriodSpanCssPx']:unsupported.append('TRIG_PERIOD_BELOW_PROFILE_FLOOR')
            if amplitude<policy['minimumAmplitudeCssPx']:unsupported.append('TRIG_AMPLITUDE_BELOW_PROFILE_FLOOR')
            circles={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle'}
            for row in features['phasePoints']:
                node=circles.get('trig-'+row['id'])
                if node is None:errors.append('TRIG_FEATURE_MARKER_MISSING:'+row['id']);continue
                try:observed=((float(node.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(node.get('cy')))/transform['sy'])
                except (TypeError,ValueError):errors.append('TRIG_FEATURE_MARKER_INVALID:'+row['id']);continue
                wanted=(float(Fraction(row['x'])),float(Fraction(row['y'])))
                if node.get('data-feature-kind')!=row['kind'] or abs(observed[0]-wanted[0])*xscale>.35 or abs(observed[1]-wanted[1])*yscale>.35:errors.append('TRIG_FEATURE_MARKER_POSITION_OR_KIND_MISMATCH:'+row['id'])
        else:
            line_nodes={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='line'}
            for pole in features['poles']:
                node=line_nodes.get('trig-'+pole['id'])
                if node is None:errors.append('TRIG_POLE_CUE_MISSING_OR_DUPLICATED:'+pole['id']);continue
                expected_x=float(Fraction(pole['x']))
                try:x1=(float(node.get('x1'))-transform['originX'])/transform['sx'];x2=(float(node.get('x2'))-transform['originX'])/transform['sx']
                except (TypeError,ValueError):errors.append('TRIG_POLE_CUE_INVALID:'+pole['id']);continue
                if abs(x1-expected_x)*xscale>.35 or abs(x2-expected_x)*xscale>.35 or node.get('stroke-dasharray') not in {'5 4','5,4'}:errors.append('TRIG_POLE_CUE_POSITION_OR_STYLE_FAIL:'+pole['id'])
            circles={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle'}
            reference=features['referencePoint']
            if 'trig-reference-point' not in circles:errors.append('TRIG_REFERENCE_MARKER_MISSING')
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'features':features,'curvePoints':len(points),'mathMethod':'EXACT_RATIONAL_PARAMETERS_AND_INDEPENDENT_EVALUATION'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError,OverflowError) as error:return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'TRIGONOMETRIC_SOURCE_SCHEMA_INVALID']}

MC_FREE_KINDS=('LINE','RATIONAL','SQRT','EXPONENTIAL','LOGARITHMIC','ABSOLUTE_VALUE','EXPRESSION')
# (EXT-20261129) an EXPRESSION curve is read again here with sympy (not the engine's own grammar): only x, integers, pi, e, + - * / ^ and
# sqrt sin cos tan ln log exp abs are accepted; the observer's own float function is compared with the drawn points.
MC_EXPRESSION_TEXT=r'[0-9a-z+*/^() -]{1,160}'
MC_EXPRESSION_WORDS=('x','pi','e','sqrt','sin','cos','tan','ln','log','exp','abs')

def _mc_obs_expression(text,code,allow_x=True):
    if not isinstance(text,str) or not re.fullmatch(MC_EXPRESSION_TEXT,text.strip()):raise ValueError(code)
    words=re.findall(r'[a-z]+',text)
    if any(word not in MC_EXPRESSION_WORDS for word in words) or (not allow_x and 'x' in words):raise ValueError(code)
    if re.search(r'\d\s*[a-z(]|\)\s*[a-z0-9(]|\bx\s*[a-z0-9(]',text):raise ValueError(code)   # implicit products (2x, (x+1)(x-1), x(x+1)) are written with *
    x=S.Symbol('x',real=True)
    names={'x':x,'pi':S.pi,'e':S.E,'sqrt':S.sqrt,'sin':S.sin,'cos':S.cos,'tan':S.tan,'ln':S.log,'log':S.log,'exp':S.exp,'abs':S.Abs}
    try:expression=S.sympify(text.replace('^','**'),locals=names,rational=True)
    except (S.SympifyError,SyntaxError,TypeError,ValueError):raise ValueError(code) from None
    if expression.free_symbols-{x}:raise ValueError(code)
    return expression,S.lambdify(x,expression,'math')

def _mc_obs_expression_domain(text, interval, ident):
    """Independently check original Python syntax subexpressions before simplification."""
    import ast
    from sympy.calculus.util import continuous_domain
    x=S.Symbol('x',real=True)
    bounds=S.Interval(*(S.Rational(v.numerator,v.denominator) for v in interval))
    names={'x':x,'pi':S.pi,'e':S.E,'sqrt':S.sqrt,'sin':S.sin,'cos':S.cos,
           'tan':S.tan,'ln':S.log,'log':S.log,'exp':S.exp,'abs':S.Abs}
    undefined='MULTI_CURVE_EXPRESSION_UNDEFINED:'+ident
    unknown='MULTI_CURVE_EXPRESSION_DOMAIN_UNPROVEN:'+ident
    try:tree=ast.parse(text.replace('^','**'),mode='eval')
    except SyntaxError:raise ValueError(unknown) from None
    for node in ast.walk(tree):
        if not isinstance(node,(ast.BinOp,ast.UnaryOp,ast.Call)):continue
        try:
            expression=S.sympify(ast.unparse(node),locals=names,rational=True,evaluate=False)
            missing=bounds-continuous_domain(expression,x,bounds)
            if missing==S.EmptySet:continue
            if missing.is_empty is False:raise ValueError(undefined)
            raise ValueError(unknown)
        except (NotImplementedError,TypeError,AttributeError,ZeroDivisionError,S.SympifyError):
            raise ValueError(unknown) from None

def _mc_obs_expression_value(function,x_value):
    try:value=function(float(x_value))
    except (ValueError,ZeroDivisionError,OverflowError,TypeError):return None
    if isinstance(value,complex):return None
    value=float(value)
    return value if math.isfinite(value) else None

def _mc_obs_expression_end(value,code):
    try:return _mc_obs_fraction(value,code)
    except ValueError:pass
    expression,_=_mc_obs_expression(value,code,False)
    end=float(S.N(expression))
    if not math.isfinite(end):raise ValueError(code)
    return Fraction(end).limit_denominator(10**6)
MC_EXACT_PATTERN=r'-?\d+(?:/\d+)?'

def _mc_obs_fraction(value,code):
    if isinstance(value,bool):raise ValueError(code)
    if isinstance(value,int):return Fraction(value)
    if not isinstance(value,str) or not re.fullmatch(MC_EXACT_PATTERN,value) or len(value)>64:raise ValueError(code)
    return Fraction(value)

def _mc_obs_pair(entry,key,code):
    raw=entry.get(key)
    if not isinstance(raw,list) or len(raw)!=2:raise ValueError(code)
    return [_mc_obs_fraction(value,code) for value in raw]

def _mc_obs_numerator(entry,code):
    """A rational's numerator: linear [c0,c1] or quadratic [c0,c1,c2] (c2 != 0; an oblique asymptote)."""
    raw=entry.get('numerator')
    if not isinstance(raw,list) or len(raw) not in (2,3):raise ValueError(code)
    values=[_mc_obs_fraction(value,code) for value in raw]
    if len(values)==3 and (values[2]==0 or entry.get('abs') is True):raise ValueError(code)
    return values

def _mc_obs_free(entry,ident):
    """The exact definition of a LINE / RATIONAL / SQRT entry, read again from the plan (never from the frozen rows)."""
    kind=entry.get('kind');curve={'id':ident,'kind':kind,'inverseOf':entry.get('inverseOf')}
    code='MULTI_CURVE_COEFFICIENT_INVALID:'+ident
    if kind=='LINE':curve['c']=_mc_obs_pair(entry,'coefficients',code)
    elif kind=='RATIONAL':
        curve['n']=_mc_obs_numerator(entry,code);curve['d']=_mc_obs_pair(entry,'denominator',code)
        if curve['d'][1]==0:raise ValueError('MULTI_CURVE_RATIONAL_DEGENERATE:'+ident)
        pole=-curve['d'][0]/curve['d'][1]
        if sum(coefficient*pole**power for power,coefficient in enumerate(curve['n']))==0:raise ValueError('MULTI_CURVE_RATIONAL_DEGENERATE:'+ident)
    elif kind in ('EXPONENTIAL','LOGARITHMIC'):
        raw_base=entry.get('base')
        base_code='MULTI_CURVE_'+kind+'_BASE_INVALID:'+ident
        if not isinstance(raw_base,str) or not re.fullmatch(r'[1-9]\d{0,3}(?:/[1-9]\d{0,3})?',raw_base):
            raise ValueError(base_code)
        base=Fraction(raw_base)
        if str(base)!=raw_base or base==1 or max(base.numerator,base.denominator)>1000:
            raise ValueError(base_code)
        raw=entry.get('coefficients')
        if not isinstance(raw,list) or len(raw)!=(3 if kind=='EXPONENTIAL' else 4):raise ValueError(code)
        coefficients=[_mc_obs_fraction(value,code) for value in raw]
        if not coefficients[0] or not coefficients[1]:raise ValueError(code)
        curve.update({'base':base,'c':coefficients})
        if kind=='EXPONENTIAL':
            curve['shiftX']=_mc_obs_fraction(entry.get('shiftX','0'),code)
        elif any(key in entry for key in ('shiftX','domainStates','abs')):
            raise ValueError('MULTI_CURVE_CURVE_INVALID:'+ident)
    elif kind=='ABSOLUTE_VALUE':
        raw=entry.get('coefficients')
        if not isinstance(raw,list) or len(raw)!=4:raise ValueError(code)
        curve['c']=[_mc_obs_fraction(value,code) for value in raw]
        if curve['c'][1]==0 or curve['c'][2]==0:raise ValueError(code)
    elif kind=='EXPRESSION':
        if 'abs' in entry:raise ValueError('MULTI_CURVE_CURVE_INVALID:'+ident)
        curve['text']=entry.get('expression').strip() if isinstance(entry.get('expression'),str) else None
        _,curve['fn']=_mc_obs_expression(curve['text'],'MULTI_CURVE_EXPRESSION_INVALID:'+ident)
    else:
        curve['r']=_mc_obs_pair(entry,'radicand',code)
        if curve['r'][1]==0:raise ValueError(code)
        curve['a']=_mc_obs_fraction(entry.get('amplitude','1'),code);curve['o']=_mc_obs_fraction(entry.get('offset','0'),code)
        if curve['a']==0:raise ValueError(code)
    curve['abs']=_mc_obs_abs(entry,ident)
    return curve

def _mc_obs_domain(entry,ident):
    """An exact draw interval and its optional source endpoint ownership, reconstructed independently from the curve plan."""
    domain=entry.get('domain')
    if isinstance(domain,dict):
        if not {'from','to'}<=set(domain) or set(domain)-{'from','to','fromState','toState'}:raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
        states=[domain.get('fromState','NONE'),domain.get('toState','NONE')]
        domain=[domain['from'],domain['to']]
    else:
        states=entry.get('domainStates',['NONE','NONE'])
    if not isinstance(states,list) or len(states)!=2 or any(state not in ('NONE','OPEN','CLOSED') for state in states):raise ValueError('MULTI_CURVE_DOMAIN_STATE_INVALID:'+ident)
    if not isinstance(domain,list) or len(domain)!=2:raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
    read=_mc_obs_expression_end if entry.get('kind')=='EXPRESSION' and entry.get('inverseOf') is None else _mc_obs_fraction
    lo,hi=(read(value,'MULTI_CURVE_DOMAIN_INVALID:'+ident) for value in domain)
    if not lo<hi:raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
    return (lo,hi),tuple(states)

def _mc_obs_abs(entry,ident):
    """(G18c) abs:true on a curve entry: the figure draws y=|f(x)| (read again from the plan, never from the frozen row)."""
    if 'abs' not in entry:return False
    if entry['abs'] is not True and entry['abs'] is not False:raise ValueError('MULTI_CURVE_ABS_INVALID:'+ident)
    return entry['abs']

def _mc_obs_y(curve,x_value):
    """y of a LINE / RATIONAL / SQRT / quadratic-Y_OF_X curve at x as a float, or None where it is undefined; |f(x)| for an abs curve."""
    value=_mc_obs_y_plain(curve,x_value)
    return abs(value) if value is not None and curve.get('abs') else value

def _mc_obs_y_plain(curve,x_value):
    kind=curve['kind']
    if kind=='LINE':return float(curve['c'][0]+curve['c'][1]*x_value)
    if kind=='RATIONAL':
        den=curve['d'][0]+curve['d'][1]*x_value
        return None if den==0 else float(sum(coefficient*x_value**power for power,coefficient in enumerate(curve['n']))/den)
    if kind=='SQRT':
        radicand=curve['r'][0]+curve['r'][1]*x_value
        return None if radicand<0 else float(curve['o'])+float(curve['a'])*math.sqrt(float(radicand))
    if kind=='EXPONENTIAL':
        a,k,c=curve['c']
        return float(c)+float(a)*math.exp(math.log(curve['base'])*float(k*(x_value-curve['shiftX'])))
    if kind=='LOGARITHMIC':
        a,k,b,c=curve['c']
        argument=k*x_value+b
        return float(c)+float(a)*math.log(argument,curve['base']) if argument>0 else None
    if kind=='ABSOLUTE_VALUE':
        b,k,a,c=curve['c']
        return float(c)+float(a)*abs(float(k*x_value+b))
    if kind=='EXPRESSION':return _mc_obs_expression_value(curve['fn'],x_value)
    f0,f1,f2=curve['f']
    return f0+f1*x_value+f2*x_value*x_value

def _mc_obs_exact(value,ident):
    """A quadratic's sympy coefficient or end as a Fraction (an inverse needs rational numbers)."""
    if isinstance(value,Fraction):return value
    if not getattr(value,'is_Rational',False):raise ValueError('MULTI_CURVE_INVERSE_UNSUPPORTED:'+ident)
    return Fraction(int(value.p),int(value.q))

def _mc_obs_inverse_definition(source,ident):
    """What the inverse of `source` is, as a free-kind definition (own derivation; compared with the frozen row and with the drawn points)."""
    kind=source['kind']
    if kind=='RATIONAL':
        if len(source['n'])!=2:raise ValueError('MULTI_CURVE_INVERSE_UNSUPPORTED:'+ident)   # the inverse of an oblique rational is not a rational
        a0,a1=source['n'];d0,d1=source['d']
        return {'kind':'RATIONAL','n':[a0,-d0],'d':[-a1,d1]}
    if kind=='LINE':
        c0,c1=source['c']
        if c1==0:raise ValueError('MULTI_CURVE_INVERSE_UNSUPPORTED:'+ident)
        return {'kind':'LINE','c':[-c0/c1,1/c1]}
    if kind=='SQRT':
        (c0,c1),a,o=source['r'],source['a'],source['o'];q2=1/(a*a*c1)
        return {'kind':'Y_OF_X','coefficients':[o*o*q2-c0/c1,-2*o*q2,q2]}
    return None

MC_REGION_FIELDS={'id','between','under','from','to','halfPlane','and','fill','label','integerColumns'}

def _mc_region_expected(plan,entry,by_id,viewport):
    """(G18c) One declared region rebuilt from the plan's own fields: ('BETWEEN',names,start,end,[upper,lower]) with the upper / lower fixed by this observer's own
    evaluation, or ('HALF_PLANE',box)."""
    region_id=entry.get('id')
    if set(entry)-MC_REGION_FIELDS:raise ValueError('GRAPH_REGION_FIELD_UNKNOWN:'+str(region_id))
    shapes=[key for key in ('between','under','halfPlane') if key in entry]
    if len(shapes)!=1:raise ValueError('GRAPH_REGION_FIELD_INVALID:'+str(region_id))
    if shapes[0]=='halfPlane':
        x0,x1,y0,y1=(float(value) for value in viewport)
        sides=[entry['halfPlane']]+([entry['and']] if 'and' in entry else [])
        seen=set()
        for side in sides:
            axis=[key for key in side if key in ('x','y')] if isinstance(side,dict) else []
            if len(axis)!=1 or len(side)!=2 or axis[0] in seen or side[axis[0]] not in ('<','<=','>','>='):raise ValueError('GRAPH_REGION_FIELD_INVALID:'+str(region_id))
            seen.add(axis[0]);value=float(_mc_obs_fraction(side['value'],'GRAPH_REGION_FIELD_INVALID:'+str(region_id)))
            less=side[axis[0]] in ('<','<=')
            if axis[0]=='x':
                if not x0<value<x1:raise ValueError('GRAPH_REGION_EMPTY:'+str(region_id))
                x1,x0=(value,x0) if less else (x1,value)
            else:
                if not y0<value<y1:raise ValueError('GRAPH_REGION_EMPTY:'+str(region_id))
                y1,y0=(value,y0) if less else (y1,value)
        return ('HALF_PLANE',[x0,x1,y0,y1])
    names=[entry['under'],'axis'] if shapes[0]=='under' else entry['between']
    if not isinstance(names,list) or len(names)!=2 or names[0]==names[1] or any(not isinstance(name,str) for name in names):raise ValueError('GRAPH_REGION_FIELD_INVALID:'+str(region_id))
    start=_mc_obs_expression_end(entry.get('from'),'GRAPH_REGION_DOMAIN_INVALID:'+str(region_id));end=_mc_obs_expression_end(entry.get('to'),'GRAPH_REGION_DOMAIN_INVALID:'+str(region_id))
    if not start<end:raise ValueError('GRAPH_REGION_DOMAIN_INVALID:'+str(region_id))
    boundaries=[]
    for name in names:
        curve='axis' if name=='axis' else by_id.get(name)
        if curve is None or (curve!='axis' and curve.get('kind') in ('X_OF_Y','LOGARITHMIC')):raise ValueError('GRAPH_REGION_BOUNDARY_UNKNOWN:'+str(region_id)+':'+name)
        if curve!='axis':
            lo,hi=curve['interval']
            if float(start)<float(lo)-1e-9 or float(end)>float(hi)+1e-9:raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED:'+str(region_id)+':'+name)
            if curve['kind']=='RATIONAL' and start<=-curve['d'][0]/curve['d'][1]<=end:raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED:'+str(region_id)+':'+name)
        boundaries.append(curve)
    def value(curve,x_value):
        if curve=='axis':return 0.0
        return _mc_obs_y(curve,Fraction(x_value).limit_denominator(10**9) if curve['kind'] in MC_FREE_KINDS else float(x_value))
    signs=set()
    for index in range(1,41):
        x_value=start+(end-start)*Fraction(index,41);a=value(boundaries[0],x_value);b=value(boundaries[1],x_value)
        if a is None or b is None:raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED:'+str(region_id))
        if abs(a-b)>1e-9:signs.add(a>b)
    if not signs:raise ValueError('GRAPH_REGION_EMPTY:'+str(region_id))
    if len(signs)>1:raise ValueError('GRAPH_REGION_BOUNDARIES_CROSS:'+str(region_id))
    order=[0,1] if signs=={True} else [1,0]
    return ('BETWEEN',[names[order[0]],names[order[1]]],start,end,[lambda x_value,c=boundaries[order[0]]:value(c,x_value),lambda x_value,c=boundaries[order[1]]:value(c,x_value)])

def _mc_obs_integer_columns(region_id,curves,left,right):
    error='GRAPH_REGION_INTEGER_COLUMNS_INVALID:'+region_id
    if (any(not curve or curve['kind']!='EXPONENTIAL' or curve['base'].denominator!=1 for curve in curves)
        or len({(curve['base'],curve['c'][1]) for curve in curves})!=1
        or left.denominator!=1 or right.denominator!=1 or not 2<=right-left+1<=8):
        raise ValueError(error)
    rows=[]
    for x in range(int(left),int(right)+1):
        values=[]
        for curve in curves:
            a,k,c=(S.Rational(term.numerator,term.denominator) for term in curve['c'])
            shift=curve['shiftX']
            exponent=k*(x-S.Rational(shift.numerator,shift.denominator))
            if not exponent.is_Integer:raise ValueError(error)
            values.append(c+a*S.Integer(curve['base'])**exponent)
        low,high=values
        if low>=high:raise ValueError('GRAPH_REGION_BOUNDARIES_CROSS:'+region_id)
        count=int(S.floor(high)-S.ceiling(low)+1)
        if not 1<=count<=9999:raise ValueError(error)
        rows.append({'x':x,'lower':str(low),'upper':str(high),'count':count})
    return rows

def _mc_integer_column_artwork(region_id,root,transform,columns,model):
    errors=[];ox,oy,sx,sy,scale=(transform[key] for key in ('originX','originY','sx','sy','displayScale'))
    prefix='region-'+region_id+'-guide-'
    nodes=[node for node in root.iter() if (node.get('id') or '').startswith(prefix)]
    expected_ids=[]
    by_id={node.get('id'):node for node in nodes}
    def line_matches(node,style,target):
        if node is None or node.tag.split('}')[-1]!='line':return False
        if tuple(node.get(key) for key in ('data-role','stroke','stroke-dasharray'))!=style:return False
        actual=[float(node.get(key,'inf')) for key in ('x1','y1','x2','y2')]
        return all(abs(a-b)*scale<=.35 for a,b in zip(actual,target))
    for index,row in enumerate(columns):
        x=row['x'];guide_id=prefix+str(x)
        low,high=map(Fraction,(row['lower'],row['upper']))
        want_x=ox+sx*x;want_low=oy-sy*float(low);want_high=oy-sy*float(high)
        interior=0<index<len(columns)-1
        style=('guide','#8a8a8a','2 4') if interior else ('line','#111',None)
        halves=[(guide_id,want_low,want_high)]
        if interior and low<0<high:
            halves=[(guide_id,want_low,oy),(guide_id+'-upper',oy,want_high)]
        for ident,start_y,end_y in halves:
            expected_ids.append(ident)
            if not line_matches(by_id.get(ident),style,(want_x,start_y,want_x,end_y)):
                errors.append('GRAPH_REGION_INTEGER_COLUMN_GEOMETRY:'+ident)
        label_id=guide_id+'-count';label=by_id.get(label_id);text=str(row['count'])
        expected_ids.append(label_id)
        if label is None:continue
        box=_region_label_box(by_id,label_id)
        if model:
            shown=label.tag.split('}')[-1]=='text' and ''.join(label.itertext()).strip()==text
        else:
            glyphs=_ov_glyph_codes(label);codes=_ov_label_codes(text)
            shown=len(glyphs)==len(codes) and all(glyph in allowed for glyph,allowed in zip(glyphs,codes))
        if not shown:errors.append('GRAPH_REGION_INTEGER_COLUMN_COUNT:'+guide_id)
        if box is None or abs(box[0]+box[2]/2-want_x)>.4*sx or box[1]+box[3]>=want_high:
            errors.append('GRAPH_REGION_INTEGER_COLUMN_OWNER:'+guide_id)
    if sorted(node.get('id') for node in nodes)!=sorted(expected_ids):
        errors.append('GRAPH_REGION_INTEGER_COLUMN_INVENTORY:'+region_id)
    if not model:
        axes=[node for node in root.iter() if node.get('data-role')=='axis' and node.get('data-axis')=='x']
        if len(axes)!=1 or any(not abs(float(axes[0].get(key,'inf'))-oy)*scale<=.35 for key in ('y1','y2')):
            errors.append('GRAPH_REGION_INTEGER_COLUMN_X_AXIS:'+region_id)
    return errors

def multi_curve_region_errors(plan,transform,root,by_id,features,model=False):
    """(G18c) Independent check of graphPlan.regions on a multi-curve figure: each region is rebuilt from the plan's own fields; the fill path in the FINAL SVG must follow
    both boundary curves between from and to (or fill exactly the frame piece of a half-plane), be painted beneath every stroke, carry the declared fill, hold its label
    inside, and no undeclared fill may be drawn. The frozen rows must say the same."""
    errors=[]
    declared=plan.get('regions') or []
    frozen=(features or {}).get('regions') or []
    if not isinstance(declared,list) or not isinstance(frozen,list):return ['GRAPH_REGION_INVENTORY_REQUIRED']
    frozen_by={row.get('id'):row for row in frozen if isinstance(row,dict)}
    if sorted(frozen_by,key=str)!=sorted((row.get('id') for row in declared if isinstance(row,dict)),key=str):errors.append('GRAPH_REGION_INVENTORY_MISMATCH')
    elements={node.get('id'):node for node in root.iter() if node.get('id')}
    order={id(node):index for index,node in enumerate(root.iter())}
    paths={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='path' and node.get('data-mark')=='graph-region'}
    sx,sy,display=transform['sx'],transform['sy'],transform['displayScale']
    xtol=GRAPH_REGION_BOUNDARY_TOLERANCE/max(1e-12,sx*display);ytol=GRAPH_REGION_BOUNDARY_TOLERANCE/max(1e-12,sy*display)
    to_model=lambda px,py:((px-transform['originX'])/sx,(transform['originY']-py)/sy)
    polygons=[];declared_ids=set();label_leaders=[]
    for entry in declared:
        if not isinstance(entry,dict):errors.append('GRAPH_REGION_INVENTORY_MISMATCH');continue
        region_id=entry.get('id')
        if not isinstance(region_id,str):errors.append('GRAPH_REGION_INVENTORY_MISMATCH');continue
        declared_ids.add(region_id)
        try:
            expected=_mc_region_expected(plan,entry,by_id,plan['viewport'])
            columns=None
            if 'integerColumns' in entry:
                if (entry['integerColumns'] is not True or 'between' not in entry or expected[0]!='BETWEEN'
                    or entry.get('label') is not None):
                    raise ValueError('GRAPH_REGION_INTEGER_COLUMNS_INVALID:'+region_id)
                upper,lower=expected[1]
                columns=_mc_obs_integer_columns(region_id,[by_id.get(lower),by_id.get(upper)],expected[2],expected[3])
        except (ValueError,KeyError,TypeError,ZeroDivisionError) as error:
            errors.append(str(error) if isinstance(error,ValueError) and str(error).startswith('GRAPH_REGION') else 'GRAPH_REGION_INVENTORY_MISMATCH:'+region_id);continue
        fill=entry.get('fill','LIGHT')
        if fill not in GRAPH_REGION_FILLS:errors.append('GRAPH_REGION_FILL_UNSUPPORTED:'+region_id)
        row=frozen_by.get(region_id)
        if row is None:errors.append('GRAPH_REGION_INVENTORY_MISMATCH:'+region_id)
        else:
            same=(row.get('fill')==fill and row.get('label')==entry.get('label')
                  and row.get('kind')==expected[0] and row.get('integerColumns')==columns)
            try:
                if expected[0]=='BETWEEN':
                    same=same and row.get('upper')==expected[1][0] and row.get('lower')==expected[1][1] and _pp_same(_pp_exact(row.get('from')),expected[2]) and _pp_same(_pp_exact(row.get('to')),expected[3])
                else:same=same and isinstance(row.get('box'),list) and len(row['box'])==4 and all(abs(float(a)-float(b))<=1e-9*max(1,abs(float(b))) for a,b in zip(row['box'],expected[1]))
            except (ValueError,TypeError):same=False
            if not same:errors.append('GRAPH_REGION_INVENTORY_MISMATCH:'+region_id)
        node=paths.get('region-'+region_id)
        if node is None:errors.append('GRAPH_REGION_MISSING:'+region_id);continue
        if node.get('fill')!=GRAPH_REGION_FILLS.get(fill) or (None if node.get('fill-opacity') is None else round(float(node.get('fill-opacity')),6))!=GRAPH_REGION_OPACITY.get(fill):errors.append('GRAPH_REGION_FILL_MISMATCH:'+region_id)
        if node.get('fill-rule')!='evenodd':errors.append('GRAPH_REGION_FILL_RULE_MISMATCH:'+region_id)
        if node.get('stroke') not in {None,'none'}:errors.append('GRAPH_REGION_STROKE_PRESENT:'+region_id)
        try:polygon=[to_model(px,py) for px,py in _region_polygon(node)]
        except ValueError as error:errors.append(str(error)+':'+region_id);continue
        polygons.append((region_id,polygon))
        if expected[0]=='HALF_PLANE':
            x0,x1,y0,y1=expected[1]
            if any(x<x0-xtol or x>x1+xtol or y<y0-ytol or y>y1+ytol for x,y in polygon):errors.append('GRAPH_REGION_OUTSIDE_INTERVAL:'+region_id)
            if (abs(min(x for x,_ in polygon)-x0)>xtol or abs(max(x for x,_ in polygon)-x1)>xtol or abs(min(y for _,y in polygon)-y0)>ytol or abs(max(y for _,y in polygon)-y1)>ytol):errors.append('GRAPH_REGION_BOUNDARY_MISMATCH:'+region_id)
            if not _region_inside(polygon,((x0+x1)/2,(y0+y1)/2)):errors.append('GRAPH_REGION_INTERIOR_MISSING:'+region_id)
            area=abs(0.5*sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(polygon,polygon[1:]+polygon[:1])))
            if abs(area-(x1-x0)*(y1-y0))>1e-3*(x1-x0)*(y1-y0):errors.append('GRAPH_REGION_BOUNDARY_MISMATCH:'+region_id)
        else:
            from_x,to_x=float(expected[2]),float(expected[3])
            if abs(min(x for x,_ in polygon)-from_x)>xtol or abs(max(x for x,_ in polygon)-to_x)>xtol or any(x<from_x-xtol or x>to_x+xtol for x,_ in polygon):errors.append('GRAPH_REGION_OUTSIDE_INTERVAL:'+region_id)
            for index in range(1,10):
                x=from_x+(to_x-from_x)*index/10
                yu=expected[4][0](x);yl=expected[4][1](x)
                if yu is None or yl is None:errors.append('GRAPH_REGION_BOUNDARY_UNDEFINED:'+region_id);break
                if yu<=yl:errors.append('GRAPH_REGION_BOUNDARIES_CROSS:'+region_id);break
                crossings=_region_crossings(polygon,x)
                if len(crossings)!=2:
                    crossings=_region_crossings(polygon,x+1e-7*max(1,abs(x)))
                    if len(crossings)!=2:errors.append('GRAPH_REGION_BOUNDARY_MISMATCH:'+region_id);continue
                if abs(crossings[-1]-yu)>ytol or abs(crossings[0]-yl)>ytol:errors.append('GRAPH_REGION_BOUNDARY_MISMATCH:'+region_id)
                band=max(abs(yu-yl),1e-9)
                if not _region_inside(polygon,(x,(yu+yl)/2)):errors.append('GRAPH_REGION_INTERIOR_MISSING:'+region_id)
                if _region_inside(polygon,(x,yu+max(4*ytol,GRAPH_REGION_OUTSIDE*band))) or _region_inside(polygon,(x,yl-max(4*ytol,GRAPH_REGION_OUTSIDE*band))):errors.append('GRAPH_REGION_OUTSIDE_BOUNDARY:'+region_id)
        if columns is not None:
            errors.extend(_mc_integer_column_artwork(region_id,root,transform,columns,model))
        mine=order[id(node)]
        if any(order[id(other)]<mine and (other.tag.split('}')[-1] in {'line','circle','polyline','polygon'} or (other.tag.split('}')[-1]=='path' and other.get('data-mark')!='graph-region')) for other in root.iter()):
            errors.append('GRAPH_REGION_NOT_BENEATH_STROKES:'+region_id)
        if entry.get('label') is not None:
            box=_region_label_box(elements,'region-'+region_id+'-label')
            if box is None:errors.append('GRAPH_REGION_LABEL_MISSING:'+region_id)
            else:
                x,y,w,h=box
                corners=[to_model(x,y),to_model(x+w,y),to_model(x,y+h),to_model(x+w,y+h)]
                if not _region_inside(polygon,to_model(x+w/2,y+h/2)) or any(not _region_inside(polygon,corner) for corner in corners):label_leaders.append((region_id,box))
    for path_id in paths:
        if path_id not in {'region-'+region_id for region_id in declared_ids}:errors.append('GRAPH_REGION_UNDECLARED:'+str(path_id))
    errors.extend(_graph_region_leader_labels(label_leaders,polygons,transform,root))
    for index,(left_id,left) in enumerate(polygons):
        for right_id,right in polygons[index+1:]:
            xs=sorted({point[0] for point in left});ys=sorted({point[1] for point in left});found=False
            for i in range(1,10):
                for j in range(1,10):
                    point=(xs[0]+(xs[-1]-xs[0])*i/10,ys[0]+(ys[-1]-ys[0])*j/10)
                    if _region_inside(left,point) and _region_inside(right,point):errors.append('GRAPH_REGION_OVERLAP:'+left_id+':'+right_id);found=True;break
                if found:break
    return sorted(set(errors))

RATIONAL_REGION_FIELDS={'id','under','from','to','fill','label'}
RATIONAL_REGION_GRID=60          # the shape check classifies a (GRID+1) x (GRID+1) grid of points over the plot window
RATIONAL_REGION_MARGIN_PX=2.0    # a grid point within this many px (any direction) of the region's edge or of the curve is not judged (the fill boundary is a sampled polyline)

def rational_region_errors(plan,transform,root):
    """Independent check of graphPlan.regions of an inverse proportion (y=k/(d0+d1*x), rational-spike-v1) on the model or the FINAL SVG. Each region is rebuilt from the plan's own
    exact fields: the area between the curve and the x-axis over [from,to], cut by the plot window. The drawn fill path must have no vertex outside the window or outside [from,to],
    must cover exactly that area (a grid of points over the window is classified inside / outside by this observer's own evaluation of the curve, and every point that is clear of the
    boundary by a margin must be classified the same way by the path: an empty wedge beside the asymptote or a fill leaking past the curve, the axis or the window fails), carry
    the declared fill, be painted beneath every stroke, hold its label inside, and no undeclared fill may exist. The frozen inventory must say the same."""
    errors=[]
    declared=plan.get('regions') or []
    frozen=(plan.get('graphRegionFeatures') or {}).get('regions')
    if not isinstance(declared,list) or not isinstance(frozen,list):return ['GRAPH_REGION_INVENTORY_REQUIRED']
    frozen_by={row.get('id'):row for row in frozen if isinstance(row,dict)}
    if sorted(frozen_by,key=str)!=sorted((row.get('id') for row in declared if isinstance(row,dict)),key=str):errors.append('GRAPH_REGION_INVENTORY_MISMATCH')
    elements={node.get('id'):node for node in root.iter() if node.get('id')}
    order={id(node):index for index,node in enumerate(root.iter())}
    paths={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='path' and node.get('data-mark')=='graph-region'}
    sx,sy,display=transform['sx'],transform['sy'],transform['displayScale']
    to_model=lambda px,py:((px-transform['originX'])/sx,(transform['originY']-py)/sy)
    xtol=GRAPH_REGION_BOUNDARY_TOLERANCE/max(1e-12,sx*display);ytol=GRAPH_REGION_BOUNDARY_TOLERANCE/max(1e-12,sy*display)
    dx=RATIONAL_REGION_MARGIN_PX/max(1e-12,sx*display);dy=RATIONAL_REGION_MARGIN_PX/max(1e-12,sy*display)
    x0,x1,y0,y1=(float(value) for value in plan['viewport'])
    numerator=[Fraction(value) for value in plan['numerator']];denominator=[Fraction(value) for value in plan['denominator']]
    k=numerator[0];pole=-denominator[0]/denominator[1];c=k/denominator[1]
    curve=lambda x:float(c)/(x-float(pole))
    polygons=[];declared_ids=set();label_leaders=[]
    for entry in declared:
        if not isinstance(entry,dict):errors.append('GRAPH_REGION_INVENTORY_MISMATCH');continue
        region_id=entry.get('id')
        if not isinstance(region_id,str):errors.append('GRAPH_REGION_INVENTORY_MISMATCH');continue
        declared_ids.add(region_id)
        try:
            if set(entry)-RATIONAL_REGION_FIELDS:raise ValueError('GRAPH_REGION_FIELD_UNKNOWN:'+region_id)
            if entry.get('under')!='f':raise ValueError('GRAPH_REGION_BOUNDARY_UNKNOWN:'+region_id+':'+str(entry.get('under')))
            start=_mc_obs_fraction(entry.get('from'),'GRAPH_REGION_DOMAIN_INVALID:'+region_id);end=_mc_obs_fraction(entry.get('to'),'GRAPH_REGION_DOMAIN_INVALID:'+region_id)
            if not start<end or float(start)<x0-1e-9 or float(end)>x1+1e-9:raise ValueError('GRAPH_REGION_DOMAIN_INVALID:'+region_id)
            if start<pole<end:raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED:'+region_id+':f')
        except (ValueError,KeyError,TypeError) as error:
            errors.append(str(error) if isinstance(error,ValueError) and str(error).startswith('GRAPH_REGION') else 'GRAPH_REGION_INVENTORY_MISMATCH:'+region_id);continue
        left,right=float(start),float(end)
        fill=entry.get('fill','LIGHT')
        if fill not in GRAPH_REGION_FILLS:errors.append('GRAPH_REGION_FILL_UNSUPPORTED:'+region_id)
        row=frozen_by.get(region_id)
        if row is None:errors.append('GRAPH_REGION_INVENTORY_MISMATCH:'+region_id)
        else:
            try:same=row.get('fill')==fill and row.get('label')==entry.get('label') and row.get('kind')=='UNDER' and _pp_same(_pp_exact(row.get('from')),start) and _pp_same(_pp_exact(row.get('to')),end)
            except (ValueError,TypeError):same=False
            if not same:errors.append('GRAPH_REGION_INVENTORY_MISMATCH:'+region_id)
        node=paths.get('region-'+region_id)
        if node is None:errors.append('GRAPH_REGION_MISSING:'+region_id);continue
        if node.get('fill')!=GRAPH_REGION_FILLS.get(fill) or (None if node.get('fill-opacity') is None else round(float(node.get('fill-opacity')),6))!=GRAPH_REGION_OPACITY.get(fill):errors.append('GRAPH_REGION_FILL_MISMATCH:'+region_id)
        if node.get('fill-rule')!='evenodd':errors.append('GRAPH_REGION_FILL_RULE_MISMATCH:'+region_id)
        if node.get('stroke') not in {None,'none'}:errors.append('GRAPH_REGION_STROKE_PRESENT:'+region_id)
        try:polygon=[to_model(px,py) for px,py in _region_polygon(node)]
        except ValueError as error:errors.append(str(error)+':'+region_id);continue
        polygons.append((region_id,polygon))
        # The fill stays inside the plot window and inside [from,to]: no vertex in the frame margin, none beyond the region's own sides.
        if any(x<x0-xtol or x>x1+xtol or y<y0-ytol or y>y1+ytol for x,y in polygon):errors.append('GRAPH_REGION_OUTSIDE_WINDOW:'+region_id)
        if any(x<left-xtol or x>right+xtol for x,_ in polygon) or abs(min(x for x,_ in polygon)-left)>xtol or abs(max(x for x,_ in polygon)-right)>xtol:errors.append('GRAPH_REGION_OUTSIDE_INTERVAL:'+region_id)
        def truth(x,y):
            if not (max(left,x0)<=x<=min(right,x1) and y0<=y<=y1):return False
            if abs(x-float(pole))<1e-12:return y>=0 if c>0 else y<=0   # on the asymptote itself: the side the curve runs to
            value=curve(x)
            return 0<=y<=value if value>0 else value<=y<=0
        bad_inside=bad_outside=False
        for i in range(RATIONAL_REGION_GRID+1):
            for j in range(RATIONAL_REGION_GRID+1):
                x=x0+(x1-x0)*i/RATIONAL_REGION_GRID;y=y0+(y1-y0)*j/RATIONAL_REGION_GRID
                around={truth(x+a*dx,y+b*dy) for a in (-1,0,1) for b in (-1,0,1)}
                if len(around)!=1:continue   # within the margin of an edge or of the curve: not judged
                if around=={True}:
                    if not _region_inside(polygon,(x,y)):bad_inside=True
                elif _region_inside(polygon,(x,y)):bad_outside=True
        if bad_inside:errors.append('GRAPH_REGION_INTERIOR_MISSING:'+region_id)
        if bad_outside:errors.append('GRAPH_REGION_OUTSIDE_BOUNDARY:'+region_id)
        mine=order[id(node)]
        if any(order[id(other)]<mine and (other.tag.split('}')[-1] in {'line','circle','polyline','polygon'} or (other.tag.split('}')[-1]=='path' and other.get('data-mark')!='graph-region')) for other in root.iter()):
            errors.append('GRAPH_REGION_NOT_BENEATH_STROKES:'+region_id)
        if entry.get('label') is not None:
            box=_region_label_box(elements,'region-'+region_id+'-label')
            if box is None:errors.append('GRAPH_REGION_LABEL_MISSING:'+region_id)
            else:
                x,y,w,h=box
                corners=[to_model(x,y),to_model(x+w,y),to_model(x,y+h),to_model(x+w,y+h)]
                if not _region_inside(polygon,to_model(x+w/2,y+h/2)) or any(not _region_inside(polygon,corner) for corner in corners):label_leaders.append((region_id,box))
    for path_id in paths:
        if path_id not in {'region-'+region_id for region_id in declared_ids}:errors.append('GRAPH_REGION_UNDECLARED:'+str(path_id))
    errors.extend(_graph_region_leader_labels(label_leaders,polygons,transform,root))
    for index,(left_id,left_polygon) in enumerate(polygons):
        for right_id,right_polygon in polygons[index+1:]:
            xs=sorted({point[0] for point in left_polygon});ys=sorted({point[1] for point in left_polygon});found=False
            for i in range(1,10):
                for j in range(1,10):
                    point=(xs[0]+(xs[-1]-xs[0])*i/10,ys[0]+(ys[-1]-ys[0])*j/10)
                    if _region_inside(left_polygon,point) and _region_inside(right_polygon,point):errors.append('GRAPH_REGION_OVERLAP:'+left_id+':'+right_id);found=True;break
                if found:break
    return sorted(set(errors))

def multi_curve_audit(plan,svg,transform,model=False):
    """Independent multi-curve audit: every curve and branch is rebuilt from the plan's exact definitions, the frozen
    inventory is compared, and every final SVG polyline tagged CURVE_<id>[_POS|_NEG|_L|_R] is checked against the recomputed
    curve, its draw interval, its branch side, its endpoints and each segment midpoint. The frozen sampling expression is
    never trusted. G18a: a curve may also be a LINE, a RATIONAL (two sides of its pole, dashed asymptotes) or a SQRT (start
    dot), may wear a colour, a dash and a heavy weight, and may be the inverse of another curve (every drawn point is
    reflected across y=x and must lie on the source curve)."""
    errors=[];unsupported=[]
    try:
        raw=plan.get('curves')
        minimum=1   # the observer's own reading of the rule: one to six curves (not shared with the framer's constant)
        if not isinstance(raw,list) or not minimum<=len(raw)<=6:raise ValueError('MULTI_CURVE_COUNT_INVALID')
        normalized=[]
        for entry in raw:
            domain=entry.get('domain') if isinstance(entry,dict) else None
            if isinstance(domain,dict):
                if not {'from','to'}<=set(domain) or set(domain)-{'from','to','fromState','toState'}:raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+str(entry.get('id','')))
                states=[domain.get('fromState','NONE'),domain.get('toState','NONE')]
                entry={**entry,'domain':[domain['from'],domain['to']]}
                if states!=['NONE','NONE']:entry['domainStates']=states
            normalized.append(entry)
        raw=normalized
        curves=[];ids=set();by_id={}
        for entry in raw:
            if not isinstance(entry,dict):raise ValueError('MULTI_CURVE_CURVE_INVALID')
            ident=entry.get('id')
            if not isinstance(ident,str) or ident in ids:raise ValueError('MULTI_CURVE_ID_INVALID')
            ids.add(ident);kind=entry.get('kind')
            look={key:entry[key] for key in ('color','weight','style') if key in entry}
            if entry.get('inverseOf') is not None:
                source=by_id.get(entry['inverseOf'])
                if source is None or source.get('inverse') or source.get('abs'):raise ValueError('MULTI_CURVE_INVERSE_UNSUPPORTED:'+ident)
                if kind in ('EXPONENTIAL','LOGARITHMIC','ABSOLUTE_VALUE','EXPRESSION') or source['kind']=='EXPRESSION':raise ValueError('MULTI_CURVE_INVERSE_UNSUPPORTED:'+ident)
                definition=_mc_obs_inverse_definition(source,ident) if source['kind'] in MC_FREE_KINDS else None
                if definition is None:
                    # a quadratic half: its inverse is a square root (own derivation, exact)
                    if source['kind']!='Y_OF_X':raise ValueError('MULTI_CURVE_INVERSE_UNSUPPORTED:'+ident)
                    f0,f1,f2=(_mc_obs_exact(value,ident) for value in source['c']);lo,hi=(_mc_obs_exact(value,ident) for value in source['interval']);vertex=-f1/(2*f2)
                    if lo<vertex<hi:raise ValueError('MULTI_CURVE_INVERSE_UNSUPPORTED:'+ident)
                    k=f0+f1*vertex+f2*vertex*vertex
                    definition={'kind':'SQRT','r':[-k/f2,1/f2],'a':Fraction(1 if lo>=vertex else -1),'o':vertex}
                if 'domainStates' in entry:raise ValueError('MULTI_CURVE_DOMAIN_STATE_UNSUPPORTED:'+ident)
                (lo,hi),_=_mc_obs_domain(entry,ident)
                curve={'id':ident,'kind':definition['kind'],'inverse':True,'source':source,'interval':(lo,hi),'look':look,'entry':entry,**{key:value for key,value in definition.items() if key!='kind'}}
                if definition['kind']=='Y_OF_X':curve['f']=tuple(float(value) for value in definition['coefficients'])
                # an image-derived domain (square root <-> quadratic half, line) must be the image of the source's draw interval
                if source['kind'] in ('SQRT','LINE') or definition['kind']=='SQRT':
                    ends=[_mc_obs_y(source,source['interval'][0] if source['kind'] in MC_FREE_KINDS else float(source['interval'][0])),_mc_obs_y(source,source['interval'][1] if source['kind'] in MC_FREE_KINDS else float(source['interval'][1]))]
                    if None in ends or abs(min(ends)-float(lo))>1e-7*max(1,abs(float(lo))) or abs(max(ends)-float(hi))>1e-7*max(1,abs(float(hi))):errors.append('MULTI_CURVE_INVERSE_DOMAIN_MISMATCH:'+ident)
                curve['branches']=[{'side':'FUNCTION','xInterval':(lo,hi),'yInterval':None}]
                if definition['kind']=='RATIONAL':
                    pole=-definition['d'][0]/definition['d'][1]
                    if lo<pole<hi:curve['branches']=[{'side':'LEFT','xInterval':(lo,pole),'yInterval':None},{'side':'RIGHT','xInterval':(pole,hi),'yInterval':None}]
                curves.append(curve);by_id[ident]=curve
                continue
            if kind in MC_FREE_KINDS:
                curve=_mc_obs_free(entry,ident);curve['look']=look;curve['inverse']=False;curve['entry']=entry
                (lo,hi),curve['domainStates']=_mc_obs_domain(entry,ident)
                curve['interval']=(lo,hi);branches=[{'side':'FUNCTION','xInterval':(lo,hi),'yInterval':None}]
                if kind=='EXPONENTIAL':
                    if any(abs(x)>10**6 or abs(curve['c'][1]*(x-curve['shiftX']))>64 for x in (lo,hi)):
                        raise ValueError('MULTI_CURVE_EXPONENTIAL_NUMERIC_SCOPE:'+ident)
                    if any(abs(_mc_obs_y_plain(curve,x))>10**8 for x in (lo,hi)):
                        raise ValueError('MULTI_CURVE_EXPONENTIAL_NUMERIC_SCOPE:'+ident)
                if kind=='EXPRESSION':
                    _mc_obs_expression_domain(curve['text'],(lo,hi),ident)
                    for index in range(401):
                        value=_mc_obs_y_plain(curve,float(lo)+(float(hi)-float(lo))*index/400)
                        if value is None or abs(value)>10**6:raise ValueError('MULTI_CURVE_EXPRESSION_UNDEFINED:'+ident)
                if kind=='LOGARITHMIC':
                    _,k,b,_=curve['c']
                    if any(k*x+b<=0 for x in (lo,hi)):raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
                    if (any(abs(x)>10**6 or float(k)*float(x)+float(b)<=0 for x in (lo,hi)) or float(lo)>=float(hi)
                        or any(abs(_mc_obs_y_plain(curve,x))>10**8 for x in (lo,hi))):
                        raise ValueError('MULTI_CURVE_LOGARITHMIC_NUMERIC_SCOPE:'+ident)
                if kind=='RATIONAL':
                    pole=-curve['d'][0]/curve['d'][1]
                    if lo<pole<hi:branches=[{'side':'LEFT','xInterval':(lo,pole),'yInterval':None},{'side':'RIGHT','xInterval':(pole,hi),'yInterval':None}]
                    elif pole==lo:
                        if curve['domainStates'][0]!='OPEN':raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
                        branches=[{'side':'RIGHT','xInterval':(lo,hi),'yInterval':None}]
                    elif pole==hi:
                        if curve['domainStates'][1]!='OPEN':raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
                        branches=[{'side':'LEFT','xInterval':(lo,hi),'yInterval':None}]
                if kind=='SQRT':
                    boundary=-curve['r'][0]/curve['r'][1]
                    if (curve['r'][1]>0 and lo<boundary) or (curve['r'][1]<0 and hi>boundary):raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
                    start_index=0 if curve['r'][1]>0 else 1
                    if curve['domainStates'][start_index]=='OPEN' and curve['interval'][start_index]==boundary:raise ValueError('MULTI_CURVE_DOMAIN_STATE_INVALID:'+ident)
                curve['branches']=branches;curves.append(curve);by_id[ident]=curve
                continue
            coefficients=entry.get('coefficients')
            if 'domainStates' in entry:raise ValueError('MULTI_CURVE_DOMAIN_STATE_UNSUPPORTED:'+ident)
            if not isinstance(coefficients,list) or len(coefficients)!=3:raise ValueError('MULTI_CURVE_COEFFICIENT_INVALID:'+ident)
            c0,c1,c2=(_pp_coeff(value) for value in coefficients)
            if c2==0:raise ValueError('MULTI_CURVE_NOT_QUADRATIC:'+ident)
            interval=entry.get('domain')
            if not isinstance(interval,list) or len(interval)!=2:raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
            lo,hi=(_pp_coeff(value) for value in interval)
            if not lo<hi:raise ValueError('MULTI_CURVE_DOMAIN_INVALID:'+ident)
            branches=[];branch_name=None
            if kind=='Y_OF_X':
                if 'branch' in entry:raise ValueError('MULTI_CURVE_BRANCH_INVALID:'+ident)
                branches=[{'side':'FUNCTION','xInterval':(lo,hi),'yInterval':None}]
            elif kind=='X_OF_Y':
                branch_name=entry.get('branch','BOTH')
                if branch_name not in ('BOTH','POSITIVE','NEGATIVE'):raise ValueError('MULTI_CURVE_BRANCH_INVALID:'+ident)
                yv=-c1/(2*c2);xv=c0+c1*yv+c2*yv*yv
                if branch_name in ('BOTH','POSITIVE') and hi>yv:
                    xe=c0+c1*hi+c2*hi*hi
                    branches.append({'side':'POSITIVE','xInterval':(min(xv,xe),max(xv,xe)),'yInterval':(yv,hi),'sign':1,'vertex':(xv,yv)})
                if branch_name in ('BOTH','NEGATIVE') and lo<yv:
                    xe=c0+c1*lo+c2*lo*lo
                    branches.append({'side':'NEGATIVE','xInterval':(min(xv,xe),max(xv,xe)),'yInterval':(lo,yv),'sign':-1,'vertex':(xv,yv)})
                if not branches:raise ValueError('MULTI_CURVE_BRANCH_EMPTY:'+ident)
            else:raise ValueError('MULTI_CURVE_KIND_INVALID:'+ident)
            curve={'id':ident,'kind':kind,'branch':branch_name,'c':(c0,c1,c2),'interval':(lo,hi),'branches':branches,'look':look,'inverse':False,'entry':entry,'abs':_mc_obs_abs(entry,ident)}
            if kind=='Y_OF_X':curve['f']=(float(c0),float(c1),float(c2))
            curves.append(curve);by_id[ident]=curve
        features=plan.get('multiCurveFeatures')
        if not isinstance(features,dict) or features.get('schemaVersion')!='MULTI_CURVE_FEATURES_v1' or not isinstance(features.get('curves'),list):
            return {'status':'FAIL','errors':['MULTI_CURVE_FEATURE_INVENTORY_REQUIRED'],'mathMethod':'INDEPENDENT_EXACT_COEFFICIENTS'}
        frozen={row.get('id'):row for row in features['curves'] if isinstance(row,dict)}
        if len(frozen)!=len(curves) or sorted(frozen)!=sorted(curve['id'] for curve in curves):errors.append('MULTI_CURVE_INVENTORY_MISMATCH')
        def pair_same(row,key,left,right):
            values=row.get(key)
            try:return isinstance(values,list) and len(values)==2 and _pp_same(_pp_exact(values[0]),left) and _pp_same(_pp_exact(values[1]),right)
            except (ValueError,TypeError,IndexError):return False
        def list_same(values,wanted):
            try:return isinstance(values,list) and len(values)==len(wanted) and all(_pp_same(_pp_exact(value),want) for value,want in zip(values,wanted))
            except (ValueError,TypeError):return False
        for curve in curves:
            row=frozen.get(curve['id'])
            if not isinstance(row,dict):errors.append('MULTI_CURVE_INVENTORY_MISMATCH');continue
            kind=curve['kind'];same=True
            if row.get('kind')!=kind or not pair_same(row,'interval',*curve['interval']):same=False
            if kind=='Y_OF_X' or kind=='X_OF_Y':
                wanted=curve['c'] if 'c' in curve else tuple(curve['coefficients'])
                if not list_same(row.get('coefficients'),wanted):same=False
            elif kind in ('LINE','ABSOLUTE_VALUE'):
                if not list_same(row.get('coefficients'),curve['c']):same=False
            elif kind=='EXPRESSION':
                if row.get('expression')!=curve['text']:same=False
            elif kind=='RATIONAL':
                if not list_same(row.get('numerator'),curve['n']) or not list_same(row.get('denominator'),curve['d']):same=False
            elif kind=='EXPONENTIAL':
                if (row.get('base')!=str(curve['base']) or not list_same(row.get('coefficients'),curve['c'])
                    or not list_same([row.get('shiftX')],[curve['shiftX']])):same=False
            elif kind=='LOGARITHMIC':
                _,k,b,_=curve['c']
                if (row.get('base')!=str(curve['base']) or not list_same(row.get('coefficients'),curve['c'])
                    or row.get('naturalDomainBoundaryX')!=str(-b/k)):same=False
            elif kind=='SQRT':
                if not list_same(row.get('radicand'),curve['r']) or not list_same([row.get('amplitude','1')],[curve['a']]) or not list_same([row.get('offset','0')],[curve['o']]):same=False
            if kind=='X_OF_Y' and row.get('branch','BOTH')!=curve['branch']:same=False
            for key in ('color','weight','style'):
                if row.get(key)!=curve['look'].get(key):same=False
            if (row.get('inverseOf') or None)!=(curve['entry'].get('inverseOf') or None):same=False
            if bool(row.get('abs'))!=bool(curve.get('abs')):same=False
            if curve['kind'] in MC_FREE_KINDS:
                states=curve.get('domainStates',('NONE','NONE'))
                if states!=('NONE','NONE') and row.get('domainStates')!=list(states):same=False
                if states==('NONE','NONE') and 'domainStates' in row:same=False
            if not same:errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+curve['id'])
            rows=row.get('branches')
            if not isinstance(rows,list) or len(rows)!=len(curve['branches']):errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+curve['id']);continue
            for got,want in zip(rows,curve['branches']):
                if not isinstance(got,dict) or got.get('side')!=want['side'] or not pair_same(got,'xInterval',*want['xInterval']):errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+curve['id'])
                if want['yInterval'] is None:
                    if 'yInterval' in got:errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+curve['id'])
                elif not pair_same(got,'yInterval',*want['yInterval']):errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+curve['id'])
        if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not isinstance(value,(int,float)) or not math.isfinite(value) for value in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0:
            return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
        if plan.get('equalUnits') is not True:errors.append('EQUAL_UNIT_DECLARATION_MISSING')
        errors.extend(axis_ratio_errors(plan,transform))
        sx,sy,display=transform['sx'],transform['sy'],transform['displayScale'];x_tol=.35/(sx*display);y_tol=.35/(sy*display)
        xmin,xmax,ymin,ymax=plan['viewport']
        root=ET.fromstring(svg);nodes={}
        for node in root.iter():
            if node.tag.split('}')[-1]=='polyline' and node.get('data-role')=='curve':
                branch=node.get('data-branch') or ''
                if branch.startswith('CURVE_'):nodes.setdefault(branch,[]).append(node)
        def tag_of(curve,branch):
            if branch['side']=='FUNCTION':return 'CURVE_'+curve['id']
            return 'CURVE_'+curve['id']+'_'+{'POSITIVE':'POS','NEGATIVE':'NEG','LEFT':'L','RIGHT':'R'}[branch['side']]
        expected={tag_of(curve,branch) for curve in curves for branch in curve['branches']}
        if set(nodes)!=expected or any(len(rows)!=1 for rows in nodes.values()):errors.append('MULTI_CURVE_PRIMITIVE_INVENTORY_MISMATCH')
        widths={}
        for curve in curves:
            kind=curve['kind'];look=curve['look']
            if kind=='X_OF_Y':f0,f1,f2=float(curve['c'][0]),float(curve['c'][1]),float(curve['c'][2])
            else:f0=f1=f2=0.0
            for branch in curve['branches']:
                tag=tag_of(curve,branch);found=nodes.get(tag) or []
                if len(found)!=1:continue
                node=found[0]
                values=[float(value) for value in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
                if len(values)<4 or len(values)%2 or not all(math.isfinite(value) for value in values):errors.append('MULTI_CURVE_CURVE_POINTS_INVALID:'+tag);continue
                points=[((values[i]-transform['originX'])/sx,(transform['originY']-values[i+1])/sy) for i in range(0,len(values),2)]
                start,end=float(branch['xInterval'][0]),float(branch['xInterval'][1])
                # the look of the polyline: palette colour, dash, weight
                stroke=node.get('stroke');dash=node.get('stroke-dasharray');width=node.get('stroke-width')
                if look.get('color') is not None:
                    if stroke!=GRAPH_COLOR_LINES.get(look['color']):errors.append('MULTI_CURVE_COLOR_MISMATCH:'+tag)
                elif stroke in GRAPH_COLOR_LINES.values():errors.append('MULTI_CURVE_COLOR_MISMATCH:'+tag)
                if (look.get('style')=='DASHED')!=bool(dash):errors.append('MULTI_CURVE_STYLE_MISMATCH:'+tag)
                try:width_value=float(width) if width is not None else None
                except ValueError:width_value=None
                if look.get('weight')=='BOLD':
                    if width_value is None or width_value<3.0:errors.append('MULTI_CURVE_WEIGHT_MISMATCH:'+tag)
                elif width_value is not None and width_value>2.5:errors.append('MULTI_CURVE_WEIGHT_MISMATCH:'+tag)
                widths[tag]=(width_value if width_value is not None else 0.0,look.get('weight')=='BOLD')
                if any(right[0]<=left[0] for left,right in zip(points,points[1:])):errors.append('MULTI_CURVE_CURVE_NOT_INCREASING_X:'+tag)
                if any(px<start-x_tol or px>end+x_tol for px,_ in points):errors.append('MULTI_CURVE_CURVE_CROSSES_INTERVAL:'+tag)
                clipped_ok=kind in ('LINE','RATIONAL','SQRT','ABSOLUTE_VALUE','EXPRESSION') or curve.get('inverse')   # a LINE, RATIONAL, SQRT, ABSOLUTE_VALUE or an inverse may be cut off by the frame; a quadratic arc never is
                # coverage: each end is at the interval end, or (a free curve) where the frame cuts it off
                for end_point,want in ((points[0],start),(points[-1],end)):
                    at_end=abs(end_point[0]-want)<=x_tol
                    if kind=='LOGARITHMIC':
                        # A small x gap next to the boundary can hide a large vertical piece.
                        exact_x=branch['xInterval'][0] if want==start else branch['xInterval'][1]
                        at_end=at_end and abs(end_point[1]-_mc_obs_y_plain(curve,exact_x))<=y_tol
                    at_frame=clipped_ok and (abs(end_point[1]-ymax)<=y_tol or abs(end_point[1]-ymin)<=y_tol)
                    if not at_end and not at_frame:errors.append('MULTI_CURVE_COVERAGE_FAIL:'+tag);break
                if kind=='X_OF_Y':
                    yv=float(branch['vertex'][1]);vertex_x=float(branch['vertex'][0]);sign=1 if branch['sign']>0 else -1
                    def expected_y(x_value,vertex_x=vertex_x,sign=sign,yv=yv):
                        ratio=(x_value-vertex_x)/f2
                        return yv+sign*math.sqrt(max(0.0,ratio))
                else:
                    expected_y=lambda x_value,curve=curve:_mc_obs_y(curve,x_value if kind not in MC_FREE_KINDS else Fraction(x_value).limit_denominator(10**9))
                for px,py in points:
                    if not (xmin-x_tol<=px<=xmax+x_tol and ymin-y_tol<=py<=ymax+y_tol):errors.append('MULTI_CURVE_CURVE_OUTSIDE_VIEW:'+tag);break
                    if kind=='X_OF_Y':
                        residual=px-(f0+f1*py+f2*py*py)
                        if abs(residual)*sx*display>.35:errors.append('MULTI_CURVE_WRONG_CURVE:'+tag);break
                        if branch['side']=='POSITIVE' and py<yv-y_tol or branch['side']=='NEGATIVE' and py>yv+y_tol:errors.append('MULTI_CURVE_WRONG_BRANCH:'+tag);break
                        low_y,high_y=float(branch['yInterval'][0]),float(branch['yInterval'][1])
                        if py<low_y-y_tol or py>high_y+y_tol:errors.append('MULTI_CURVE_OUTSIDE_BRANCH_INTERVAL:'+tag);break
                    else:
                        want_y=expected_y(px)
                        if want_y is None or abs(py-want_y)*sy*display>.35:errors.append('MULTI_CURVE_WRONG_CURVE:'+tag);break
                        if curve.get('inverse'):
                            # the inverse really is the mirror image: reflected across y=x, every drawn point lies on the source curve inside the source's own draw interval
                            source=curve['source'];src_x=_mc_obs_y(source,Fraction(py).limit_denominator(10**9) if source['kind'] in MC_FREE_KINDS else py)
                            src_lo,src_hi=float(source['interval'][0]),float(source['interval'][1])
                            bounded=source['kind'] in ('SQRT','Y_OF_X')   # a rational or a line is the whole function, so only a square root or a quadratic half has a draw interval the mirror must stay inside
                            if src_x is None or abs(src_x-px)*sx*display>.35 or (bounded and (py<src_lo-y_tol or py>src_hi+y_tol)):errors.append('MULTI_CURVE_INVERSE_MISMATCH:'+tag);break
                else:
                    if kind!='X_OF_Y':
                        pole=float(-curve['d'][0]/curve['d'][1]) if kind=='RATIONAL' else None
                        for (ax,ay),(bx,by) in zip(points,points[1:]):
                            midpoint=(ax+bx)/2;want_y=expected_y(midpoint)
                            if want_y is None or abs((ay+by)/2-want_y)*sy*display>.35:errors.append('MULTI_CURVE_INTERIOR_BOUND_FAIL:'+tag);break
                        # a visible part of the exact curve that the drawing leaves out (beyond either end of the polyline, inside the frame and the branch interval)
                        left_x,right_x=points[0][0],points[-1][0]
                        for step in range(1,200):
                            x_value=start+(end-start)*step/200
                            if left_x-x_tol<=x_value<=right_x+x_tol:continue
                            if pole is not None and abs(x_value-pole)<(end-start)*1e-3:continue
                            want_y=expected_y(x_value)
                            if want_y is not None and ymin+2*y_tol<want_y<ymax-2*y_tol and xmin<x_value<xmax:errors.append('MULTI_CURVE_COVERAGE_FAIL:'+tag);break
                    else:
                        for (ax,ay),(bx,by) in zip(points,points[1:]):
                            midpoint=(ax+bx)/2
                            if abs((ay+by)/2-expected_y(midpoint))*sy*display>.35:errors.append('MULTI_CURVE_INTERIOR_BOUND_FAIL:'+tag);break
        # G18a-4: the emphasised stretches (a heavier coloured polyline tagged EMPH_<id>_<n> and the open / closed end dots), each rebuilt from the plan
        emph_nodes={}
        for node in root.iter():
            if node.tag.split('}')[-1]=='polyline' and node.get('data-role')=='curve' and str(node.get('data-branch') or '').startswith('EMPH_'):emph_nodes.setdefault(node.get('data-branch'),[]).append(node)
        wanted_emph={};wanted_dots_emph={}
        for curve in curves:
            raw_emphasis=curve['entry'].get('emphasis');ident=curve['id']
            row=frozen.get(ident) or {}
            if raw_emphasis is None:
                if row.get('emphasis'):errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+ident)
                continue
            if curve['kind'] in ('X_OF_Y','LOGARITHMIC') or not isinstance(raw_emphasis,list) or not 1<=len(raw_emphasis)<=3:raise ValueError('MULTI_CURVE_EMPHASIS_INVALID:'+ident)
            lo,hi=curve['interval'];previous=None;frozen_rows=row.get('emphasis') if isinstance(row.get('emphasis'),list) else []
            if len(frozen_rows)!=len(raw_emphasis):errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+ident)
            for number,item in enumerate(raw_emphasis,1):
                if not isinstance(item,dict) or set(item)-{'from','to','color','fromState','toState'}:raise ValueError('MULTI_CURVE_EMPHASIS_INVALID:'+ident)
                start=lo if item.get('from') is None else _mc_obs_fraction(item['from'],'MULTI_CURVE_EMPHASIS_INVALID:'+ident)
                end=hi if item.get('to') is None else _mc_obs_fraction(item['to'],'MULTI_CURVE_EMPHASIS_INVALID:'+ident)
                if not (lo<=start<end<=hi) or (previous is not None and start<previous):raise ValueError('MULTI_CURVE_EMPHASIS_INVALID:'+ident)
                previous=end;color=item.get('color','WARM');states=(item.get('fromState','NONE'),item.get('toState','NONE'))
                if color not in GRAPH_COLOR_LINES or any(state not in ('NONE','OPEN','CLOSED') for state in states):raise ValueError('MULTI_CURVE_EMPHASIS_INVALID:'+ident)
                if curve['kind']=='RATIONAL' and start<-curve['d'][0]/curve['d'][1]<end:raise ValueError('MULTI_CURVE_EMPHASIS_INVALID:'+ident)
                if number<=len(frozen_rows):
                    got=frozen_rows[number-1]
                    try:same=isinstance(got,dict) and _pp_same(_pp_exact(got['from']),start) and _pp_same(_pp_exact(got['to']),end) and got.get('color')==color and (got.get('fromState'),got.get('toState'))==states
                    except (KeyError,ValueError,TypeError):same=False
                    if not same:errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+ident)
                tag='EMPH_'+ident+'_'+str(number);wanted_emph[tag]=(curve,float(start),float(end),color)
                for which,state,value in (('from',states[0],float(start)),('to',states[1],float(end))):
                    if state!='NONE':wanted_dots_emph['emphasis-'+ident+'-'+str(number)+'-'+which]=(curve,value,state)
        if set(emph_nodes)!=set(wanted_emph) or any(len(rows)!=1 for rows in emph_nodes.values()):errors.append('MULTI_CURVE_EMPHASIS_INVENTORY_MISMATCH')
        def curve_y(curve,x_value):return _mc_obs_y(curve,Fraction(x_value).limit_denominator(10**9) if curve['kind'] in MC_FREE_KINDS else x_value)
        for tag,(curve,start,end,color) in wanted_emph.items():
            found=emph_nodes.get(tag) or []
            if len(found)!=1:continue
            node=found[0]
            values=[float(value) for value in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
            if len(values)<4 or len(values)%2 or not all(math.isfinite(value) for value in values):errors.append('MULTI_CURVE_EMPHASIS_POINTS_INVALID:'+tag);continue
            points=[((values[i]-transform['originX'])/sx,(transform['originY']-values[i+1])/sy) for i in range(0,len(values),2)]
            if node.get('stroke')!=GRAPH_COLOR_LINES[color]:errors.append('MULTI_CURVE_EMPHASIS_LOOK_MISMATCH:'+tag)
            try:heavy=float(node.get('stroke-width'))>=3.0
            except (TypeError,ValueError):heavy=False
            if not heavy or node.get('stroke-dasharray'):errors.append('MULTI_CURVE_EMPHASIS_LOOK_MISMATCH:'+tag)
            if any(right[0]<=left[0] for left,right in zip(points,points[1:])) or any(px<start-x_tol or px>end+x_tol for px,_ in points):errors.append('MULTI_CURVE_EMPHASIS_OUTSIDE_STRETCH:'+tag);continue
            for end_point,want in ((points[0],start),(points[-1],end)):
                if abs(end_point[0]-want)>x_tol and not (abs(end_point[1]-ymax)<=y_tol or abs(end_point[1]-ymin)<=y_tol):errors.append('MULTI_CURVE_EMPHASIS_COVERAGE_FAIL:'+tag);break
            for px,py in points:
                want_y=curve_y(curve,px)
                if want_y is None or abs(py-want_y)*sy*display>.35:errors.append('MULTI_CURVE_EMPHASIS_WRONG_CURVE:'+tag);break
        dots_emph={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle' and str(node.get('id') or '').startswith('emphasis-')}
        if set(dots_emph)!=set(wanted_dots_emph):errors.append('MULTI_CURVE_EMPHASIS_DOT_INVENTORY_MISMATCH')
        for ident,(curve,value,state) in wanted_dots_emph.items():
            node=dots_emph.get(ident)
            if node is None:continue
            want_y=curve_y(curve,value)
            try:got=((float(node.get('cx'))-transform['originX'])/sx,(transform['originY']-float(node.get('cy')))/sy)
            except (TypeError,ValueError):errors.append('MULTI_CURVE_EMPHASIS_DOT_MISMATCH:'+ident);continue
            filled=node.get('fill') not in ('#fff','#ffffff','white')
            if want_y is None or abs(got[0]-value)*sx*display>.35 or abs(got[1]-want_y)*sy*display>.35 or node.get('data-state')!=state or filled!=(state=='CLOSED'):errors.append('MULTI_CURVE_EMPHASIS_DOT_MISMATCH:'+ident)
        # a bold curve is heavier than every plain one
        bold=[w for w,is_bold in widths.values() if is_bold];plain=[w for w,is_bold in widths.values() if not is_bold]
        if bold and plain and min(bold)<=max(plain):errors.append('MULTI_CURVE_WEIGHT_MISMATCH')
        # dashed asymptotes of the rational curves and the start dot of the square roots
        lines={}
        for node in root.iter():
            if node.tag.split('}')[-1]=='line' and node.get('data-role')=='asymptote' and str(node.get('data-branch') or '').startswith('ASYM_'):lines.setdefault(node.get('data-branch'),[]).append(node)
        wanted_lines={}
        px_tol=.5/(sx*display);py_tol=.5/(sy*display)
        for curve in curves:
            if curve['kind']!='RATIONAL':continue
            lo,hi=curve['interval'];pole=-curve['d'][0]/curve['d'][1];horizontal=Fraction(0) if len(curve['n'])==3 else curve['n'][1]/curve['d'][1]   # an oblique rational has no horizontal asymptote
            if curve.get('abs'):horizontal=abs(horizontal)
            if lo<=pole<=hi and pole!=0:wanted_lines['ASYM_'+curve['id']+'_V']=('V',float(pole))
            if horizontal!=0:wanted_lines['ASYM_'+curve['id']+'_H']=('H',float(horizontal))
            row=frozen.get(curve['id']) or {}
            drawn_v=bool((row.get('asymptotes') or {}).get('vertical',{}).get('drawn'));drawn_h=bool((row.get('asymptotes') or {}).get('horizontal',{}).get('drawn'))
            if drawn_v!=('ASYM_'+curve['id']+'_V' in wanted_lines) or drawn_h!=('ASYM_'+curve['id']+'_H' in wanted_lines):errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+curve['id'])
        if set(lines)!=set(wanted_lines) or any(len(rows)!=1 for rows in lines.values()):errors.append('MULTI_CURVE_ASYMPTOTE_INVENTORY_MISMATCH')
        for tag,(axis,value) in wanted_lines.items():
            rows=lines.get(tag) or []
            if len(rows)!=1:continue
            try:x1,y1,x2,y2=(float(rows[0].get(key)) for key in ('x1','y1','x2','y2'))
            except (TypeError,ValueError):errors.append('MULTI_CURVE_ASYMPTOTE_GEOMETRY_MISMATCH:'+tag);continue
            ax,bx=(x1-transform['originX'])/sx,(x2-transform['originX'])/sx;ay,by=(transform['originY']-y1)/sy,(transform['originY']-y2)/sy
            if not rows[0].get('stroke-dasharray'):errors.append('MULTI_CURVE_ASYMPTOTE_MUST_BE_DASHED:'+tag)
            if axis=='V':ok=abs(ax-value)<=px_tol and abs(bx-value)<=px_tol and abs(min(ay,by)-ymin)<=py_tol and abs(max(ay,by)-ymax)<=py_tol
            else:ok=abs(ay-value)<=py_tol and abs(by-value)<=py_tol and abs(min(ax,bx)-xmin)<=px_tol and abs(max(ax,bx)-xmax)<=px_tol
            if not ok:errors.append('MULTI_CURVE_ASYMPTOTE_GEOMETRY_MISMATCH:'+tag)
        dots={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle' and str(node.get('id') or '').startswith('curve-') and str(node.get('id')).endswith('-start')}
        wanted_dots={}
        for curve in curves:
            if curve['kind']!='SQRT':continue
            boundary=-curve['r'][0]/curve['r'][1];lo,hi=curve['interval']
            if (lo if curve['r'][1]>0 else hi)==boundary:wanted_dots['curve-'+curve['id']+'-start']=(float(boundary),abs(float(curve['o'])) if curve.get('abs') else float(curve['o']))
            row=frozen.get(curve['id']) or {}
            if bool((row.get('start') or {}).get('drawn'))!=('curve-'+curve['id']+'-start' in wanted_dots):errors.append('MULTI_CURVE_INVENTORY_MISMATCH:'+curve['id'])
        if set(dots)!=set(wanted_dots):errors.append('MULTI_CURVE_START_DOT_INVENTORY_MISMATCH')
        for ident,(want_x,want_y) in wanted_dots.items():
            node=dots.get(ident)
            if node is None:continue
            try:got=((float(node.get('cx'))-transform['originX'])/sx,(transform['originY']-float(node.get('cy')))/sy)
            except (TypeError,ValueError):errors.append('MULTI_CURVE_START_DOT_MISMATCH:'+ident);continue
            try:radius=float(node.get('r'))
            except (TypeError,ValueError):radius=0.0
            if abs(got[0]-want_x)*sx*display>.35 or abs(got[1]-want_y)*sy*display>.35 or node.get('fill')!='#111' or not 0<radius<=5:errors.append('MULTI_CURVE_START_DOT_MISMATCH:'+ident)
        wanted_domain_dots={}
        for curve in curves:
            states=curve.get('domainStates',('NONE','NONE'))
            if curve['kind'] not in MC_FREE_KINDS:continue
            for which,state,value in (('from',states[0],curve['interval'][0]),('to',states[1],curve['interval'][1])):
                if state in ('OPEN','CLOSED'):
                    if curve['kind']=='RATIONAL' and value==-curve['d'][0]/curve['d'][1]:continue
                    y_value=_mc_obs_y(curve,value)
                    if y_value is None:errors.append('MULTI_CURVE_DOMAIN_ENDPOINT_UNDEFINED:'+curve['id']);continue
                    wanted_domain_dots['domain-endpoint-'+curve['id']+'-'+which]=(curve['id'],which,state,float(value),float(y_value))
        domain_dot_rows={}
        for node in root.iter():
            if node.tag.split('}')[-1]=='circle' and node.get('data-role')=='source-domain-endpoint':domain_dot_rows.setdefault(node.get('id'),[]).append(node)
        if set(domain_dot_rows)!=set(wanted_domain_dots) or any(len(rows)!=1 for rows in domain_dot_rows.values()):errors.append('MULTI_CURVE_DOMAIN_ENDPOINT_INVENTORY_MISMATCH')
        for ident,(curve_id,which,state,want_x,want_y) in wanted_domain_dots.items():
            rows=domain_dot_rows.get(ident) or []
            if len(rows)!=1:continue
            node=rows[0]
            try:got=((float(node.get('cx'))-transform['originX'])/sx,(transform['originY']-float(node.get('cy')))/sy)
            except (TypeError,ValueError):errors.append('MULTI_CURVE_DOMAIN_ENDPOINT_MISMATCH:'+ident);continue
            try:radius=float(node.get('r'));stroke_width=float(node.get('stroke-width'))
            except (TypeError,ValueError):radius=stroke_width=0.0
            if (node.get('data-curve')!=curve_id or node.get('data-endpoint')!=which or node.get('data-state')!=state
                or node.get('fill')!=('#111' if state=='CLOSED' else '#fff') or node.get('stroke')!='black' or abs(radius-4)>1e-6 or abs(stroke_width-1)>1e-6
                or abs(got[0]-want_x)*sx*display>.35 or abs(got[1]-want_y)*sy*display>.35):errors.append('MULTI_CURVE_DOMAIN_ENDPOINT_MISMATCH:'+ident)
        errors.extend(multi_curve_region_errors(plan,transform,root,by_id,features,model))   # (G18c) shaded regions
        status='UNSUPPORTED' if unsupported else 'FAIL' if errors else 'PASS'
        return {'status':status,'errors':sorted(set(errors+unsupported)),'curveCount':len(curves),'branchCount':sum(len(curve['branches']) for curve in curves),'mathMethod':'INDEPENDENT_EXACT_COEFFICIENTS_AND_FINAL_SVG_POLYLINES'}
    except (ValueError,KeyError,TypeError,ZeroDivisionError) as error:
        return {'status':'UNSUPPORTED','errors':[str(error) if isinstance(error,ValueError) else 'MULTI_CURVE_SOURCE_SCHEMA_INVALID']}

SHARED_ACCENT_STROKE='#c0392b'

def _pd_shared_errors(plan,shared,svg):
    """Two functions on one pair of axes: one common frame, the second curve really drawn in its stated line style (different from f's), and the dots both
    curves share drawn at different sizes, all recomputed from the two plans and read from the final SVG."""
    errors=[]
    root=ET.fromstring(svg)
    if any(plan.get(key)!=shared.get(key) for key in ('viewport','equalUnits','axisRatio','plotCanvas')):errors.append('PAIR_SHARED_FRAME_MISMATCH')
    style=shared.get('style')
    if style not in ('DASHED','ACCENT'):return errors+['PAIR_SHARED_CURVES_INDISTINCT']
    def looks(prefix):
        tag='G_PIECE_' if prefix else 'PIECE_'
        return {(node.get('stroke'),node.get('stroke-dasharray')) for node in root.iter() if node.get('data-role')=='curve' and str(node.get('data-branch','')).startswith(tag)}
    first_look,second_look=looks(''),looks('g-')
    if len(first_look)!=1 or len(second_look)!=1 or first_look==second_look:errors.append('PAIR_SHARED_CURVES_INDISTINCT')
    elif style=='DASHED' and (not all(dash for _,dash in second_look) or any(dash for _,dash in first_look)):errors.append('PAIR_SHARED_CURVES_INDISTINCT')
    elif style=='ACCENT' and (any(stroke!=SHARED_ACCENT_STROKE for stroke,_ in second_look) or any(stroke==SHARED_ACCENT_STROKE for stroke,_ in first_look)):errors.append('PAIR_SHARED_CURVES_INDISTINCT')
    # Dots at one point on both curves: recomputed from the plans, each pair must differ in drawn size (the second curve's dot is the smaller).
    try:
        first_pieces=_pd_pieces(plan);second_pieces=_pd_pieces(shared)
        first_markers=_pd_markers(first_pieces,_pd_jumps(plan,first_pieces));second_markers=_pd_markers(second_pieces,_pd_jumps(shared,second_pieces))
    except ValueError:
        return errors+['PAIR_SHARED_SOURCE_INVALID']
    circles={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='circle'}
    found=0
    for index,(ax,ay,_) in enumerate(first_markers,1):
        for other,(bx,by,_) in enumerate(second_markers,1):
            if abs(float(ax)-float(bx))>1e-9*max(1,abs(float(ax))) or abs(float(ay)-float(by))>1e-9*max(1,abs(float(ay))):continue
            found+=1
            a=circles.get('discontinuous-endpoint-'+str(index));b=circles.get('discontinuous-g-endpoint-'+str(other))
            try:
                if a is None or b is None or not float(b.get('r'))<float(a.get('r'))*0.8:errors.append('PAIR_SHARED_MARKER_INDISTINCT')
            except (TypeError,ValueError):errors.append('PAIR_SHARED_MARKER_INDISTINCT')
    frozen=plan.get('sharedFeatures',{}) if isinstance(plan.get('sharedFeatures'),dict) else {}
    if len(frozen.get('coincidentMarkers',[]))!=found:errors.append('PAIR_SHARED_COINCIDENT_INVENTORY_MISMATCH')
    return errors

PD_NAME_LEADER_ON_CURVE_PX=1.0
PD_NAME_LEADER_AMBIGUOUS_PX=3.0

def _pd_curve_y(pieces,value):
    for piece in pieces:
        if _pd_defines(piece,value):return float(S.N(_pd_value(piece,value),30))
    return None

def _pd_name_label_errors(plan,shared,svg,transform):
    """G7c sharedCurve.nameLabel LEADER, read from the final SVG with the observer's own exact pieces: the leader starts ON g (at anchorX when declared),
    clearly farther from f than from g (never at a crossing), and ends on the label box of the name."""
    raw=shared.get('nameLabel')
    if raw is None or 'data-label-kind' not in svg:return []
    if not isinstance(raw,dict) or raw.get('placement')!='LEADER':return ['CURVE_NAME_LABEL_INVALID']
    try:
        ox,oy,sx,sy=[transform[key] for key in ('originX','originY','sx','sy')]
        root=ET.fromstring(svg)
        leader=next((node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('data-role')=='leader' and node.get('data-owner-label')=='g-curve-name'),None)
        groups={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id')}
        box=_region_label_box(groups,'g-curve-name')
        if leader is None or box is None:return ['CURVE_NAME_LEADER_MISSING']
        start=(float(leader.get('x1')),float(leader.get('y1')));end=(float(leader.get('x2')),float(leader.get('y2')))
        data_x=(start[0]-ox)/sx;data_y=(oy-start[1])/sy
        g_pieces=_pd_pieces(shared);expected=_pd_curve_y(g_pieces,S.Float(data_x,40))
        errors=[]
        if expected is None or abs(expected-data_y)*sy>PD_NAME_LEADER_ON_CURVE_PX:errors.append('CURVE_NAME_LEADER_NOT_ON_OWNER')
        if 'anchorX' in raw and abs(data_x-float(S.N(_pp_coeff(str(raw['anchorX'])),30)))*sx>PD_NAME_LEADER_ON_CURVE_PX:errors.append('CURVE_NAME_LEADER_NOT_ON_OWNER')
        f_pieces=_pd_pieces({key:value for key,value in plan.items() if key not in ('sharedCurve','sharedFeatures','overlays')})
        low,high=plan['viewport'][0],plan['viewport'][1];nearest=math.inf
        for step in range(401):
            at=S.Float(low+(high-low)*step/400,40);y_f=_pd_curve_y(f_pieces,at)
            if y_f is not None:nearest=min(nearest,math.hypot((float(at)-data_x)*sx,(y_f-data_y)*sy))
        if nearest<PD_NAME_LEADER_AMBIGUOUS_PX:errors.append('CURVE_NAME_LEADER_AMBIGUOUS_OWNER')
        edges=[((box[0],box[1]),(box[0]+box[2],box[1])),((box[0]+box[2],box[1]),(box[0]+box[2],box[1]+box[3])),((box[0]+box[2],box[1]+box[3]),(box[0],box[1]+box[3])),((box[0],box[1]+box[3]),(box[0],box[1]))]
        if min(_ov_point_segment_distance(end,a,b) for a,b in edges)>OV_LEADER_TOLERANCE_PX:errors.append('CURVE_NAME_LEADER_NOT_ON_LABEL')
        return errors
    except (TypeError,ValueError,KeyError,ET.ParseError):
        return ['CURVE_NAME_LEADER_UNREADABLE']

def piecewise_discontinuous_audit(plan,svg,transform):
    shared=plan.get('sharedCurve')
    if shared is None:return _pd_audit_curve(plan,svg,transform)
    if not isinstance(shared,dict):return {'status':'UNSUPPORTED','errors':['PAIR_SHARED_SOURCE_INVALID']}
    first=_pd_audit_curve({key:value for key,value in plan.items() if key not in ('sharedCurve','sharedFeatures')},svg,transform,'',True)
    second=_pd_audit_curve(shared,svg,transform,'g-',True)
    errors=[*first.get('errors',[]),*second.get('errors',[])]
    try:extra=_pd_shared_errors(plan,shared,svg)
    except (ET.ParseError,KeyError,TypeError,ValueError):extra=['PAIR_SHARED_SOURCE_INVALID']
    extra=[*extra,*_pd_name_label_errors(plan,shared,svg,transform)]
    errors+=extra
    statuses={first.get('status'),second.get('status')}
    status='UNSUPPORTED' if 'UNSUPPORTED' in statuses else 'FAIL' if ('FAIL' in statuses or extra) else 'PASS'
    return {**first,'status':status,'errors':sorted(set(errors)),'sharedCurve':{key:value for key,value in second.items() if key not in ('status','errors')}}

def _audit_family(plan,svg,transform,model=False):
    if plan.get('family')=='piecewise-polynomial':
        return piecewise_polynomial_audit(plan,svg,transform)
    if plan.get('family')=='piecewise-discontinuous':
        return piecewise_discontinuous_audit(plan,svg,transform)
    if plan.get('family')=='multi-curve':
        return multi_curve_audit(plan,svg,transform,model)
    if plan.get('family')=='piecewise-affine' and plan.get('shapeIntent')=='OVERVIEW':
        return piecewise_affine_overview_audit(plan,svg,transform)
    if plan.get('family')=='exponential-affine' and plan.get('shapeIntent')=='OVERVIEW':
        if plan.get('overviewPolicy')=='EXPONENTIAL_BASE_OVERVIEW_v1':return exponential_base_overview_audit(plan,svg,transform)
        return exponential_affine_overview_audit(plan,svg,transform)
    if plan.get('family')=='logarithmic-affine' and plan.get('shapeIntent')=='OVERVIEW':
        if plan.get('overviewPolicy')=='LOGARITHMIC_BASE_OVERVIEW_v1':return logarithmic_base_overview_audit(plan,svg,transform)
        return logarithmic_affine_overview_audit(plan,svg,transform)
    if plan.get('family')=='exp-log-pair' and plan.get('shapeIntent')=='OVERVIEW':
        return exp_log_pair_overview_audit(plan,svg,transform,model)
    if plan.get('family')=='trigonometric' and plan.get('shapeIntent')=='OVERVIEW':
        if plan.get('overviewPolicy')=='TRIGONOMETRIC_AXIS_CROSSING_PAIR_v1':
            return trig_axis_crossing_pair_audit(plan,svg,transform,model)
        if plan.get('overviewPolicy') in ('TRIGONOMETRIC_DISPLAY_WINDOW_PI_v1','TRIGONOMETRIC_DISPLAY_WINDOW_X_v1'):
            return trig_display_window_audit(plan,svg,transform,model)
        if plan.get('overviewPolicy')=='TRIGONOMETRIC_INTERVAL_OVERVIEW_v1':return trigonometric_interval_audit(plan,svg,transform)
        if plan.get('overviewPolicy')=='TRIGONOMETRIC_INTERVAL_OVERVIEW_v2':return trigonometric_interval_v2_audit(plan,svg,transform)
        if plan.get('overviewPolicy')=='TRIGONOMETRIC_PERIODIC_OVERVIEW_v2':return trigonometric_period_v2_audit(plan,svg,transform)
        return trigonometric_overview_audit(plan,svg,transform)
    try:f,den,poly,evaluate,topology=resolve(plan)
    except (ValueError,KeyError,TypeError) as error:return {'status':'UNSUPPORTED','errors':[str(error)]}
    if set(transform)!={'originX','originY','sx','sy','displayScale'} or any(not math.isfinite(v) for v in transform.values()) or min(transform['sx'],transform['sy'],transform['displayScale'])<=0: return {'status':'FAIL','errors':['INVALID_OBSERVED_TRANSFORM']}
    tolerance=.35;scale=transform['sy']*transform['displayScale'];errors=[];rows=[];intervals=[];markers=[];observed_roots=[];actual_points=[]
    corner_x_tolerance=.35/max(1e-12,transform['sx']*transform['displayScale'])
    required_roots=[r for r,_ in topology['roots'] if plan['viewport'][0]<=r<=plan['viewport'][1] and not any(abs(r-h)<1e-9 for h in topology['holes']+topology['poles'])] if plan['viewport'][2]<=0<=plan['viewport'][3] else []
    if any((b-a)*transform['sx']*transform['displayScale']<1 for a,b in zip(required_roots,required_roots[1:])):return {'status':'UNSUPPORTED','errors':['GRAPH_ROOT_FEATURE_BELOW_DISPLAY_RESOLUTION'],'topology':topology}
    root=ET.fromstring(svg)
    paths=[n for n in root.iter() if n.tag.split('}')[-1]=='polyline' and n.get('data-role')=='curve']
    if not paths:return {'status':'FAIL','errors':['NO_CURVE_PRIMITIVE']}
    if len(paths)>32 or sum(len(n.get('points','')) for n in paths)>500000:return {'status':'UNSUPPORTED','errors':['OBSERVER_BUDGET_EXCEEDED']}
    second=S.together(S.diff(f,x,2));second_num,second_den=second.as_numer_denom()
    for n in root.iter():
        if n.tag.split('}')[-1]=='circle' and n.get('data-role')=='hole' and n.get('fill') in {'white','#fff','#ffffff'}:
            markers.append(((float(n.get('cx'))-transform['originX'])/transform['sx'],(transform['originY']-float(n.get('cy')))/transform['sy']))
    for path in paths:
        values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',path.get('points',''))]
        if len(values)<4 or len(values)%2 or not all(math.isfinite(v) for v in values):errors.append('INVALID_CURVE_POINTS');continue
        points=[((values[i]-transform['originX'])/transform['sx'],(transform['originY']-values[i+1])/transform['sy']) for i in range(0,len(values),2)]
        actual_points.extend(points)
        for (a,ya),(b,yb) in zip(points,points[1:]):
            if a==b and ya==yb:continue  # identical SVG-quantized vertex, no segment
            if not a<b: errors.append('NONMONOTONE_SEGMENT');continue
            if any(a<r<b for r in topology['holes']+topology['poles']):errors.append('DOMAIN_CROSSING');continue
            # A sqrt branch can END exactly on its radicand boundary: the SVG-quantized last vertex may sit a hair beyond it,
            # so the boundary check uses the same sub-pixel tolerance as the corner check (the family audit still verifies
            # independently that no point lies beyond the boundary).
            if any(a<r-corner_x_tolerance and b>r+corner_x_tolerance for r in topology['boundary']):errors.append('DOMAIN_CROSSING');continue
            if any(a<r-corner_x_tolerance and b>r+corner_x_tolerance for r in topology.get('corners',[])):errors.append('DOMAIN_CROSSING');continue
            if abs(ya)<1e-9:observed_roots.append(a)
            if abs(yb)<1e-9:observed_roots.append(b)
            if ya*yb<0:observed_roots.append(a+(b-a)*(-ya)/(yb-ya))
            try:
                # A sqrt branch endpoint sits exactly on its radicand boundary; the SVG-quantized vertex can land a
                # floating-point hair outside it, which would make the exact evaluation sqrt(negative). Clamp only that
                # sub-pixel overshoot (the family audit independently rejects any real point beyond the boundary).
                evaluate_a,evaluate_b=a,b
                if plan['family']=='sqrt-affine' and plan.get('overviewPolicy')==SQRT_AFFINE_GENERAL_POLICY:
                    _,g_slope,_,_,_,_,g_root=_sqrt_general_fields(plan)
                    root_float=float(g_root)
                    if g_slope>0:evaluate_a,evaluate_b=max(a,root_float),max(b,root_float)
                    else:evaluate_a,evaluate_b=min(a,root_float),min(b,root_float)
                fa,fb=float(evaluate(evaluate_a)),float(evaluate(evaluate_b));vertex=max(abs(ya-fa),abs(yb-fb))*scale
                if plan['family']=='sqrt-affine':
                    if plan.get('overviewPolicy')==SQRT_AFFINE_GENERAL_POLICY:
                        g_constant,g_slope,g_amplitude,g_sign,g_offset,g_scale,g_root=_sqrt_general_fields(plan)
                        c_float,b_float,scale_float=float(g_constant),float(g_slope),float(g_scale)
                    else:c_float,b_float,scale_float=float(poly.nth(0)),float(poly.nth(1)),1.0
                    m=(fb-fa)/(evaluate_b-evaluate_a);t=(scale_float*b_float/(2*m))**2 if m and b_float else 0
                    at=(t-c_float)/b_float if b_float else evaluate_a;at=max(evaluate_a,min(evaluate_b,at))
                    bound=abs(float(evaluate(at))-(fa+m*(at-evaluate_a)))*scale
                elif plan['family']=='absolute-value':
                    bound=0.0
                else:
                    upper=poly_abs_upper(S.Poly(second_num,x),a,b)
                    lower=denominator_lower(S.Poly(second_den,x),a,b)
                    if lower<=0:
                        errors.append('CURVE_INTERIOR_BOUND_UNVERIFIED')
                        rows.append({'interval':[a,b],'vertexErrorPx':vertex,'interiorBoundPx':None,'totalBoundPx':None})
                        continue
                    bound=upper/lower*(b-a)**2/8*scale
                error_bound=vertex+bound
                rows.append({'interval':[a,b],'vertexErrorPx':vertex,'interiorBoundPx':bound,'totalBoundPx':error_bound})
                if error_bound>tolerance:errors.append('CURVE_INTERIOR_BOUND_FAIL')
                xmin,xmax,ymin,ymax=plan['viewport']
                if any(not (xmin-1e-7<=xx<=xmax+1e-7 and ymin-1e-7<=yy<=ymax+1e-7) for xx,yy in [(a,ya),(b,yb)]):errors.append('UNCLIPPED_CURVE')
                intervals.append([a,b])
            except (ValueError,ZeroDivisionError,TypeError):errors.append('NONREAL_CURVE')
    # Coverage comes from source/viewport intersection, never producer branchCount.
    x_tol=.35/(transform['sx']*transform['displayScale'])
    for r in required_roots:
        if any(abs(r-o)<=x_tol for o in observed_roots):continue
        # A repeated (tangent) root never changes sign, so it is observed as the curve touching the axis at that x, not as a crossing.
        near=min(actual_points,key=lambda point:abs(point[0]-r)) if actual_points else None
        if near is not None and abs(near[0]-r)<=x_tol and abs(near[1])*scale<=tolerance:continue
        errors.append('REQUIRED_ROOT_FEATURE_MISSING')
    merged=[]
    for a,b in sorted(intervals):
        if merged and a<=merged[-1][1]+1e-9:merged[-1][1]=max(b,merged[-1][1])
        else:merged.append([a,b])
    for a,b in topology['visibleIntervals']:
        cursor=a
        for c,d in merged:
            if d<a or c>b:continue
            if c>cursor+x_tol:errors.append('VISIBLE_COVERAGE_GAP')
            cursor=max(cursor,d)
        if cursor<b-x_tol:errors.append('VISIBLE_COVERAGE_GAP')
    for hole in topology['holes']:
        lim=float(S.limit(f,x,S.Rational(str(hole))))
        if plan['viewport'][2]<=lim<=plan['viewport'][3] and not any(abs(mx-hole)<1e-7 and abs(my-lim)*scale<=tolerance for mx,my in markers):errors.append('REMOVABLE_HOLE_MARKER_MISSING')
    if plan.get('family')=='rational' and plan.get('shapeIntent')=='OVERVIEW':overview=rational_overview_audit(plan,poly,actual_points,transform,topology,root,model=model)
    elif plan.get('family')=='sqrt-affine' and plan.get('shapeIntent')=='OVERVIEW':overview=sqrt_affine_general_overview_audit(plan,actual_points,transform,topology,root) if plan.get('overviewPolicy')==SQRT_AFFINE_GENERAL_POLICY else sqrt_affine_overview_audit(plan,poly,actual_points,transform,topology,root)
    elif plan.get('family')=='absolute-value' and plan.get('shapeIntent')=='OVERVIEW':overview=absolute_value_overview_audit(plan,poly,actual_points,transform,topology,root)
    elif plan.get('family')=='polynomial' and isinstance(plan.get('sourceDomain'),dict) and plan['sourceDomain'].get('kind')=='INTERVAL':overview=polynomial_interval_audit(plan,poly,actual_points,transform,root)
    else:overview=overview_audit(plan,poly,actual_points,transform,root) if plan.get('shapeIntent')=='OVERVIEW' else {'status':'NOT_REQUESTED'}
    if overview['status'] in ('FAIL','UNSUPPORTED'):errors.extend(overview['errors'])
    region_observations=[]
    if plan.get('family')=='polynomial':
        region_features=plan.get('graphRegionFeatures');declared_regions=plan.get('regions') or []
        frozen_regions=region_features.get('regions') if isinstance(region_features,dict) else None
        frozen_ids=[row.get('id') for row in frozen_regions if isinstance(row,dict)] if isinstance(frozen_regions,list) else []
        declared_ids=[row.get('id') for row in declared_regions if isinstance(row,dict)]
        if declared_regions and (not isinstance(frozen_regions,list) or not frozen_regions or any(region_id not in frozen_ids for region_id in declared_ids)):errors.append('GRAPH_REGION_INVENTORY_REQUIRED')
        elif 'graphRegionFeatures' in plan and not isinstance(region_features,dict):errors.append('GRAPH_REGION_INVENTORY_REQUIRED')
        else:
            region_errors,region_observations=graph_region_audit(plan,svg,transform,[poly],[(None,None)],[],region_features if isinstance(region_features,dict) else {},root)
            errors.extend(region_errors)
    if plan.get('family')=='rational' and (plan.get('regions') is not None or 'graphRegionFeatures' in plan):
        if (plan.get('numerator') or [None,None])[1] not in ('0',0):errors.append('GRAPH_REGION_REQUIRES_INVERSE_PROPORTION')
        else:errors.extend(rational_region_errors(plan,transform,root))
    status='UNSUPPORTED' if overview['status']=='UNSUPPORTED' else 'FAIL' if errors else 'PASS'
    result={'status':status,'errors':sorted(set(errors)),'topology':topology,'segments':rows,'overview':overview,'maxChordErrorPx':tolerance,'verificationMethod':'INDEPENDENT_SOURCE_INTERVAL_AND_SECOND_DERIVATIVE_BOUND'}
    if plan.get('regions') or (plan.get('family')=='polynomial' and getattr(poly.domain,'is_AlgebraicField',False)):result['regions']=region_observations
    return result

def axis_fold_positions(plan):
    """(x of the y axis, y of the x axis) in model units: the origin lines, or the window edge for an axis the plan folded (plan['axisFold'], AXIS_FOLD_v1)."""
    fold=plan.get('axisFold')
    if not isinstance(fold,dict):return 0.0,0.0
    return float((fold.get('y') or {}).get('at',0.0)),float((fold.get('x') or {}).get('at',0.0))

AXIS_TITLE_OBSERVER_PATTERN=r'[가-힣A-Za-z0-9 ()·/.,%-]{1,10}'
AXIS_TITLE_MAX_DISTANCE_PX=60.0

AXIS_TITLE_MATH_OBSERVER_PATTERN=r'[A-Za-z0-9 ()/.,-]{1,10}'
AXIS_TITLE_UNIT_OBSERVER_PATTERN=r'(.*?)\s*\((km/h|m/s|km|cm|mm|kg|min|mL|m|g|s|h|L)\)'
def _axis_title_is_math(text):
    """(EXT-20261109-b) a title without Korean letters is typeset as math like every other letter and number of the figure; one with Korean letters stays plain text."""
    return re.search('[가-힣]',text) is None and re.fullmatch(AXIS_TITLE_MATH_OBSERVER_PATTERN,text) is not None
AXIS_TITLE_MIXED_OBSERVER_PATTERN=r'([A-Za-z][A-Za-z0-9]{0,2})\s*([(\[]?[가-힣][가-힣 ()·%]*)'
def _axis_title_mixed_head(text):
    """(EXT-20261109-d) the variable of a title that is a variable followed by Korean (x(분)): drawn in the math face, the Korean part stays plain text; None otherwise."""
    hit=re.fullmatch(AXIS_TITLE_MIXED_OBSERVER_PATTERN,text)
    return hit.group(1) if hit else None
def _axis_title_codes(text):
    """The glyph codes of a math axis title: the letters, digits and brackets of its text (upright for a unit in brackets, whose / is a drawn glyph)."""
    unit=re.fullmatch(AXIS_TITLE_UNIT_OBSERVER_PATTERN,text)
    if unit is not None and unit.group(1):return _ov_label_codes(unit.group(1))+[{'28'}]+[{format(ord(ch),'X')} for ch in unit.group(2)]+[{'29'}]
    return _ov_label_codes(text)

def axis_titles_audit(plan,svg,transform):
    """graphPlan.axisTitles: the plan's own check of the titles, then (in a composed figure) each title is a plain-text label of the axis it names,
    its text read from the group, standing at the end of that axis."""
    titles=plan.get('axisTitles')
    if titles is None:return None
    if not isinstance(titles,dict) or not titles or set(titles)-{'x','y'}:return {'status':'UNSUPPORTED','errors':['AXIS_TITLES_INVALID']}
    for axis,text in titles.items():
        if not isinstance(text,str) or text!=text.strip() or not re.fullmatch(AXIS_TITLE_OBSERVER_PATTERN,text):return {'status':'UNSUPPORTED','errors':['AXIS_TITLE_INVALID:'+axis]}
    if 'data-label-kind' not in svg:return {'status':'PASS','errors':[],'titles':len(titles)}
    errors=[]
    try:
        ox,oy,sx,sy=[transform[key] for key in ('originX','originY','sx','sy')];xmin,xmax,ymin,ymax=plan['viewport']
        root=ET.fromstring(svg);groups={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id')}
        for axis,text in titles.items():
            label_id='axis-'+axis;node=groups.get(label_id)
            if node is None:errors.append('AXIS_TITLE_MISSING:'+axis);continue
            # a plain-text label: the text on its group, no math glyph codes, no TeX
            if _axis_title_is_math(text):
                want=_axis_title_codes(text);got=_ov_glyph_codes(node)
                if node.get('data-label-kind')!='GRAPH_ANNOTATION' or node.get('data-text') is not None or len(got)!=len(want) or any(code not in allowed for code,allowed in zip(got,want)):errors.append('AXIS_TITLE_TEXT_MISMATCH:'+axis);continue
            elif _axis_title_mixed_head(text) is not None:
                want=_ov_label_codes(_axis_title_mixed_head(text));got=_ov_glyph_codes(node)
                if node.get('data-label-kind')!='GRAPH_ANNOTATION' or node.get('data-text')!=text or node.get('data-tex') is not None or len(got)!=len(want) or any(code not in allowed for code,allowed in zip(got,want)):errors.append('AXIS_TITLE_TEXT_MISMATCH:'+axis);continue
            elif node.get('data-label-kind')!='GRAPH_ANNOTATION' or node.get('data-text')!=text or node.get('data-tex') is not None or _ov_glyph_codes(node):errors.append('AXIS_TITLE_TEXT_MISMATCH:'+axis);continue
            box=_region_label_box(groups,label_id)
            if box is None:errors.append('AXIS_TITLE_BOX_UNREADABLE:'+axis);continue
            fold_x,fold_y=axis_fold_positions(plan)   # a folded axis stands on the window edge, so its title stands at the end of that edge line
            end=(ox+xmax*sx,oy-fold_y*sy) if axis=='x' else (ox+fold_x*sx,oy-ymax*sy)
            if _ov_point_box_distance(end,box)>AXIS_TITLE_MAX_DISTANCE_PX:errors.append('AXIS_TITLE_NOT_AT_AXIS_END:'+axis)
    except (KeyError,TypeError,ValueError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['AXIS_TITLE_SOURCE_INVALID']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors)),'titles':len(titles)}

AXIS_TICK_SYMBOL_OBSERVER_PATTERN='[A-Za-zαβγδθ]'
def axis_tick_labels_audit(plan,svg,transform):
    """graphPlan.axisTickLabels {axis:{value:symbol}}: the plan's own check, then (in a composed figure) every named tick is read back from the final SVG: a tick mark of that axis stands at
    the value, its label is owned by that tick, carries the symbol (data-tick-symbol and display value) and draws exactly that letter, and no numeric tick label stands at the value."""
    labels=plan.get('axisTickLabels')
    if labels is None:return None
    if not isinstance(labels,dict) or not labels or set(labels)-{'x','y'}:return {'status':'UNSUPPORTED','errors':['AXIS_TICK_LABELS_INVALID']}
    wanted=[]
    for axis,rows in labels.items():
        if not isinstance(rows,dict) or not rows:return {'status':'UNSUPPORTED','errors':['AXIS_TICK_LABELS_INVALID:'+axis]}
        for raw_value,symbol in rows.items():
            try:value=Fraction(str(raw_value))
            except (TypeError,ValueError,ZeroDivisionError):return {'status':'UNSUPPORTED','errors':['AXIS_TICK_LABEL_VALUE_INVALID:'+axis]}
            if value==0 or not isinstance(symbol,str) or re.fullmatch(AXIS_TICK_SYMBOL_OBSERVER_PATTERN,symbol) is None:return {'status':'UNSUPPORTED','errors':['AXIS_TICK_LABEL_SYMBOL_INVALID:'+axis]}
            wanted.append((axis,float(value),symbol))
    if len({(axis,value) for axis,value,_ in wanted})!=len(wanted) or len({(axis,symbol) for axis,_,symbol in wanted})!=len(wanted):return {'status':'UNSUPPORTED','errors':['AXIS_TICK_LABELS_DUPLICATE']}
    if 'data-label-kind' not in svg:return {'status':'PASS','errors':[],'ticks':len(wanted)}
    errors=[]
    try:
        ox,oy,sx,sy=[transform[key] for key in ('originX','originY','sx','sy')]
        root=ET.fromstring(svg)
        ticks=[node for node in root.iter() if node.tag.split('}')[-1]=='line' and node.get('data-role')=='tick']
        tick_labels=[node for node in root.iter() if node.tag.split('}')[-1] in ('text','g') and node.get('data-label-kind')=='TICK_LABEL']
        for axis,value,symbol in wanted:
            mine=[node for node in ticks if node.get('data-axis')==axis and node.get('data-value') is not None and abs(float(node.get('data-value'))-value)<=1e-9]
            if len(mine)!=1:errors.append('AXIS_TICK_LABEL_TICK_MISSING:'+axis+':'+symbol);continue
            tick=mine[0]
            ends=[(float(tick.get('x'+i,'inf')),float(tick.get('y'+i,'inf'))) for i in ('1','2')]
            want=(ox+value*sx,oy) if axis=='x' else (ox,oy-value*sy)
            if min(math.hypot(ex-want[0],ey-want[1]) for ex,ey in ends)*transform['displayScale']>.35:errors.append('AXIS_TICK_LABEL_TICK_POSITION:'+axis+':'+symbol)
            owners=[node for node in tick_labels if node.get('data-tick-owner')==tick.get('id')]
            if len(owners)!=1:errors.append('AXIS_TICK_LABEL_OWNER:'+axis+':'+symbol);continue
            label=owners[0]
            if label.get('data-tick-symbol')!=symbol or label.get('data-tick-display-value')!=symbol or label.get('data-tick-pi-value') is not None:errors.append('AXIS_TICK_LABEL_TEXT_MISMATCH:'+axis+':'+symbol);continue
            want_codes=_ov_label_codes(symbol);got=_ov_glyph_codes(label)
            if label.tag.split('}')[-1]=='g' and (len(got)!=len(want_codes) or any(code not in allowed for code,allowed in zip(got,want_codes))):errors.append('AXIS_TICK_LABEL_GLYPH_MISMATCH:'+axis+':'+symbol)
    except (KeyError,TypeError,ValueError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['AXIS_TICK_LABEL_SOURCE_INVALID']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors)),'ticks':len(wanted)}

def _observed_curve_polylines(root):
    """(branch, [(x,y) px ...]) of every drawn curve polyline that names its branch."""
    rows=[]
    for node in root.iter():
        if node.tag.split('}')[-1]=='polyline' and node.get('data-role')=='curve' and node.get('data-branch'):
            try:values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
            except ValueError:continue
            rows.append((node,str(node.get('data-branch')),[(values[i],values[i+1]) for i in range(0,len(values)-1,2)]))
    return rows

def curve_color_audit(plan,svg,transform):
    """(G12-2) graphPlan.curveColor, referenceCurves[].color and sharedCurve.color, read from the final SVG: every branch of a coloured curve is stroked in the palette's line
    colour, every branch of a plain curve in no palette colour. The branch tags say which curve a polyline is (PIECE_n = f, REF_<id>[_n] = a reference curve, G_PIECE_n = g)."""
    if 'data-label-kind' not in svg:return None
    errors=[]
    try:
        for key,value in (('curveColor',plan.get('curveColor')),):
            if value is not None and value not in GRAPH_COLOR_LINES:return {'status':'UNSUPPORTED','errors':['OVERLAY_COLOR_INVALID:'+key]}
        refs={str(row.get('id')):row.get('color') for row in plan.get('referenceCurves',[]) or [] if isinstance(row,dict)}
        shared=plan.get('sharedCurve') if isinstance(plan.get('sharedCurve'),dict) else {}
        for value in (*refs.values(),shared.get('color')):
            if value is not None and value not in GRAPH_COLOR_LINES:return {'status':'UNSUPPORTED','errors':['OVERLAY_COLOR_INVALID:curve']}
        root=ET.fromstring(svg)
        for node,branch,_points in _observed_curve_polylines(root):
            if branch.startswith('G_PIECE_'):want=shared.get('color')
            elif branch.startswith('REF_'):
                ident=branch[4:];want=refs.get(ident,refs.get(ident.rsplit('_',1)[0]))
            elif branch.startswith('PIECE_'):want=plan.get('curveColor')
            else:continue
            stroke=node.get('stroke')
            if want is None:
                if stroke in GRAPH_COLOR_LINES.values():errors.append('OVERLAY_COLOR_MISMATCH:'+branch)
            elif stroke!=GRAPH_COLOR_LINES[want]:errors.append('OVERLAY_COLOR_MISMATCH:'+branch)
    except (KeyError,TypeError,ValueError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['OVERLAY_COLOR_SOURCE_INVALID']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

def _letter_codes(text):
    """Glyph codes of a short math text of letters and brackets (f(m)): each letter is its math-italic code."""
    out=[]
    for ch in text:
        if 'a'<=ch<='z':out.append(format(0x210E if ch=='h' else 0x1D44E+ord(ch)-97,'X'))
        elif 'A'<=ch<='Z':out.append(format(0x1D434+ord(ch)-65,'X'))
        else:out.append(format(ord(ch),'X'))
    return out

def curve_name_audit(plan,svg,transform):
    """(G12-4) graphPlan.axisVariable and graphPlan.nameLabel of a discontinuous function, read from the final SVG: the horizontal axis is named with the letter, f's name is
    f(letter), g's name (when it has no text of its own) is g(letter), and f's name stands where nameLabel says (along its curve, on its side of it)."""
    variable=plan.get('axisVariable');place=plan.get('nameLabel')
    name_variable=plan.get('nameVariable')
    if name_variable is not None and plan.get('family')=='piecewise-polynomial' and variable is None and place is None:
        # (EXT-20261109-b) the function's name beside its curve (and in its header) is written with the plan's letter: g(y)
        if not isinstance(name_variable,str) or not re.fullmatch(r'[a-z]',name_variable) or plan.get('functionName') in (None,name_variable):return {'status':'UNSUPPORTED','errors':['PIECEWISE_POLY_NAME_VARIABLE_INVALID']}
        if 'data-label-kind' not in svg or plan.get('formula') is not None:return None
        try:
            root=ET.fromstring(svg);node=next((n for n in root.iter() if n.tag.split('}')[-1]=='g' and n.get('id')=='main-curve-name'),None)
        except ET.ParseError:return {'status':'UNSUPPORTED','errors':['CURVE_NAME_SOURCE_INVALID']}
        if node is None or _ov_glyph_codes(node)!=_letter_codes(plan['functionName']+'('+name_variable+')'):return {'status':'FAIL','errors':['NAME_VARIABLE_NAME_MISMATCH:'+str(plan['functionName'])]}
        return {'status':'PASS','errors':[]}
    if (variable is None and place is None) or 'data-label-kind' not in svg:return None
    errors=[]
    try:
        root=ET.fromstring(svg);groups={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id')}
        if variable is not None:
            if not isinstance(variable,str) or not re.fullmatch(r'[A-XZa-xz]' if plan.get('applicationAxes') is True else r'[a-xz]',variable):return {'status':'UNSUPPORTED','errors':['INVALID_AXIS_VARIABLE']}   # the same alphabet as the framer: an application axis may be named with a capital (P, S)
            node=groups.get('axis-x')
            if node is None or _ov_glyph_codes(node)!=_letter_codes(variable):errors.append('AXIS_VARIABLE_LABEL_MISMATCH')
            name=plan.get('functionName')
            if name is not None:
                node=groups.get('main-curve-name')
                if node is None or _ov_glyph_codes(node)!=_letter_codes(name+'('+variable+')'):errors.append('AXIS_VARIABLE_NAME_MISMATCH:'+str(name))
            shared=plan.get('sharedCurve') if isinstance(plan.get('sharedCurve'),dict) else None
            if shared is not None and not (isinstance(shared.get('nameLabel'),dict) and 'text' in shared['nameLabel']):
                node=groups.get('g-curve-name');text=str(shared.get('name') or shared.get('id'))+'('+variable+')'
                if node is None or _ov_glyph_codes(node)!=_letter_codes(text):errors.append('AXIS_VARIABLE_NAME_MISMATCH:'+str(shared.get('id')))
        if place is not None:
            if not isinstance(place,dict) or place.get('at') not in ('START','MID','END') or place.get('side','BELOW') not in ('BELOW','ABOVE') or plan.get('functionName') is None:return {'status':'UNSUPPORTED','errors':['CURVE_NAME_LABEL_INVALID']}
            box=_region_label_box(groups,'main-curve-name')
            points=[point for _node,branch,pts in _observed_curve_polylines(root) if branch.startswith('PIECE_') for point in pts]
            if box is None or len(points)<2:errors.append('CURVE_NAME_LABEL_BOX_UNREADABLE')
            else:
                x0=min(point[0] for point in points);x1=max(point[0] for point in points);cx=box[0]+box[2]/2;cy=box[1]+box[3]/2
                fraction=(cx-x0)/max(1e-9,x1-x0)
                wanted={'START':fraction<=.35,'MID':.3<=fraction<=.7,'END':fraction>=.65}[place['at']]
                near=min(points,key=lambda point:abs(point[0]-cx))
                below=cy>near[1]
                if not wanted or below!=(place.get('side','BELOW')=='BELOW'):errors.append('CURVE_NAME_LABEL_NOT_AT_PLACE:main-curve-name')
                if min(_ov_point_box_distance(point,box) for point in points)>OV_CURVE_NAME_FAR_PX:errors.append('CURVE_NAME_LABEL_NOT_NEAR_CURVE:main-curve-name')
    except (KeyError,TypeError,ValueError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['CURVE_NAME_SOURCE_INVALID']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

OV_CURVE_NAME_FAR_PX=80.0   # a curve's name stands within this many px of its curve
OV_ASYMPTOTE_LABEL_END_PX=90.0     # asymptoteLabelAt: the label stands within this many px (along the line) of the end it names
OV_ASYMPTOTE_LABEL_LINE_PX=45.0    # ... and within this many px of the dashed line itself
OV_ASYMPTOTE_LABEL_CURVE_PX=4.0    # ... and keeps at least this many px from every curve branch

def asymptote_label_audit(plan,svg,transform):
    """(G12-5) graphPlan.asymptoteLabelAt START|END of a rational graph, read from the final SVG: the label of the horizontal asymptote stands near that end of the dashed line,
    close to the line, on the side the curve is not (the observer recomputes the curve value at that end from the plan's own coefficients) and touches no curve branch."""
    place=plan.get('asymptoteLabelAt')
    if place is None or 'data-label-kind' not in svg:return None
    try:
        if place not in ('START','END') or plan.get('family')!='rational':return {'status':'UNSUPPORTED','errors':['ASYMPTOTE_LABEL_AT_INVALID']}
        n=[float(S.N(_ov_reader(v),30)) for v in plan['numerator']];d=[float(S.N(_ov_reader(v),30)) for v in plan['denominator']]
        if len(n)!=2 or len(d)!=2 or d[1]==0 or n[1]==0:return {'status':'UNSUPPORTED','errors':['ASYMPTOTE_LABEL_AT_UNSUPPORTED']}
        asymptote=n[1]/d[1];x_end=plan['viewport'][1] if place=='END' else plan['viewport'][0]
        curve=(n[0]+n[1]*x_end)/(d[0]+d[1]*x_end)
        ox,oy,sx,sy=[transform[key] for key in ('originX','originY','sx','sy')]
        root=ET.fromstring(svg);groups={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id')}
        box=_region_label_box(groups,'horizontal-asymptote-label')
        if box is None:return {'status':'FAIL','errors':['ASYMPTOTE_LABEL_BOX_UNREADABLE']}
        errors=[];line_y=oy-asymptote*sy;end_x=ox+x_end*sx;cx=box[0]+box[2]/2;cy=box[1]+box[3]/2
        if abs(cx-end_x)>OV_ASYMPTOTE_LABEL_END_PX or _ov_point_box_distance((cx,line_y),box)>OV_ASYMPTOTE_LABEL_LINE_PX:errors.append('ASYMPTOTE_LABEL_NOT_AT_END')
        if (cy>line_y)!=(curve>asymptote):errors.append('ASYMPTOTE_LABEL_ON_CURVE_SIDE')
        for _node,_branch,points in [row for row in _observed_curve_polylines_all(root)]:
            if any(_ov_box_segment_distance(box,a,b)<OV_ASYMPTOTE_LABEL_CURVE_PX for a,b in zip(points,points[1:])):errors.append('ASYMPTOTE_LABEL_TOUCHES_CURVE');break
    except (KeyError,TypeError,ValueError,ZeroDivisionError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['ASYMPTOTE_LABEL_SOURCE_INVALID']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

OV_VASYM_LABEL_LINE_PX=40.0   # verticalAsymptoteLabelAt: the label stands within this many px (across) of the dashed line
OV_VASYM_LABEL_CURVE_PX=3.0   # ... and keeps at least this many px from every curve branch and axis line

def vertical_asymptote_label_audit(plan,svg,transform):
    """(G13a) graphPlan.verticalAsymptoteLabelAt of a rational graph, read from the final SVG. Some label that reads x=p must exist (NONE: the author wrote it, for example as a callout).
    With a place the automatic label stands beside the dashed asymptote on the named side and at the named end (top or bottom half), nearer the asymptote than the y-axis, and touches
    no curve branch and no axis line (VERTICAL_ASYMPTOTE_LABEL_NO_ROOM otherwise)."""
    place=plan.get('verticalAsymptoteLabelAt')
    if place is None or 'data-label-kind' not in svg:return None
    try:
        if place not in ('TOP_LEFT','TOP_RIGHT','BOTTOM_LEFT','BOTTOM_RIGHT','NONE') or plan.get('family')!='rational':return {'status':'UNSUPPORTED','errors':['VERTICAL_ASYMPTOTE_LABEL_AT_INVALID']}
        n=[_ov_reader(v) for v in plan['numerator']];d=[_ov_reader(v) for v in plan['denominator']]
        if len(d)!=2 or d[1]==0 or len(n)>2:return {'status':'UNSUPPORTED','errors':['VERTICAL_ASYMPTOTE_LABEL_AT_UNSUPPORTED']}
        pole=-d[0]/d[1]
        if len(n)==2 and n[0]+n[1]*pole==0:return {'status':'UNSUPPORTED','errors':['VERTICAL_ASYMPTOTE_LABEL_AT_UNSUPPORTED']}
        text='x='+(str(int(pole.p)) if pole.q==1 else str(int(pole.p))+'/'+str(int(pole.q)))
        ox,oy,sx,sy=[transform[key] for key in ('originX','originY','sx','sy')]
        root=ET.fromstring(svg);groups={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id')}
        want=_ov_label_codes(text);errors=[]
        def reads(node):
            got=_ov_glyph_codes(node);return len(got)==len(want) and all(code in allowed for code,allowed in zip(got,want))
        if not any(node.get('data-label-kind') and reads(node) for node in groups.values()):return {'status':'FAIL','errors':['VERTICAL_ASYMPTOTE_LABEL_MISSING']}
        if place=='NONE':return {'status':'PASS','errors':[]}
        node=groups.get('vertical-asymptote-label')
        if node is None or not reads(node):return {'status':'FAIL','errors':['VERTICAL_ASYMPTOTE_LABEL_MISSING']}
        box=_region_label_box(groups,'vertical-asymptote-label')
        if box is None:return {'status':'FAIL','errors':['VERTICAL_ASYMPTOTE_LABEL_BOX_UNREADABLE']}
        line_x=ox+float(S.N(pole,30))*sx;cx=box[0]+box[2]/2;cy=box[1]+box[3]/2
        gap=max(box[0]-line_x,line_x-(box[0]+box[2]),0.0)
        if gap>OV_VASYM_LABEL_LINE_PX:errors.append('VERTICAL_ASYMPTOTE_LABEL_NOT_AT_LINE')
        if (cx<line_x)!=place.endswith('LEFT'):errors.append('VERTICAL_ASYMPTOTE_LABEL_WRONG_SIDE')
        top=oy-plan['viewport'][3]*sy;bottom=oy-plan['viewport'][2]*sy
        if (cy<(top+bottom)/2)!=place.startswith('TOP'):errors.append('VERTICAL_ASYMPTOTE_LABEL_WRONG_END')
        if plan['viewport'][0]<0<plan['viewport'][1] and abs(line_x-ox)>1e-6:
            axis_gap=max(box[0]-ox,ox-(box[0]+box[2]),0.0)
            if axis_gap<=gap:errors.append('VERTICAL_ASYMPTOTE_LABEL_NEAR_Y_AXIS')
        strokes=[(a,b) for _node,_branch,points in _observed_curve_polylines_all(root) for a,b in zip(points,points[1:])]
        for node_id in ('x-axis','y-axis'):
            axis=next((item for item in root.iter() if item.tag.split('}')[-1]=='line' and item.get('id')==node_id),None)
            if axis is not None:strokes.append(((float(axis.get('x1')),float(axis.get('y1'))),(float(axis.get('x2')),float(axis.get('y2')))))
        # the layout moved the label away from the chosen place (the curve or an axis holds it) or it touches a stroke: that place has no room
        if errors or any(_ov_box_segment_distance(box,a,b)<OV_VASYM_LABEL_CURVE_PX for a,b in strokes):errors.append('VERTICAL_ASYMPTOTE_LABEL_NO_ROOM')
    except (KeyError,TypeError,ValueError,ZeroDivisionError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['VERTICAL_ASYMPTOTE_LABEL_SOURCE_INVALID']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

def _observed_curve_polylines_all(root):
    """Every drawn curve polyline (with or without a branch tag): (node, branch, [(x,y) px ...])."""
    rows=[]
    for node in root.iter():
        if node.tag.split('}')[-1]=='polyline' and node.get('data-role')=='curve':
            try:values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
            except ValueError:continue
            rows.append((node,str(node.get('data-branch') or ''),[(values[i],values[i+1]) for i in range(0,len(values)-1,2)]))
    return rows


SINGLE_CURVE_HIDEABLE_OBSERVED={'rational':('formula','asymptotes'),'sqrt-affine':('formula','start')}
HIDDEN_LABEL_GROUPS={'formula':('formula',),'asymptotes':('horizontal-asymptote-label','vertical-asymptote-label'),'start':('sqrt-source-end-label','sqrt-domain-label','sqrt-range-label')}

def _formula_ascii(text):
    """(G18a) The ASCII formula of a simple-TeX formula (own conversion: \\frac{a}{b}, \\sqrt{a}, \\cdot, optional leading y= / f(x)=)."""
    if not isinstance(text,str) or not text.strip() or len(text)>80:raise ValueError('FORMULA_TEX_INVALID')
    value=text.strip()
    def wrap(part):return part if re.fullmatch(r'[A-Za-z0-9.]+',part) else '('+part+')'
    for _ in range(8):
        changed=re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}',lambda m:wrap(m.group(1))+'/'+wrap(m.group(2)),value)
        changed=re.sub(r'\\sqrt\{([^{}]*)\}',lambda m:'sqrt('+m.group(1)+')',changed)
        if changed==value:break
        value=changed
    value=value.replace('\\cdot','*').replace('\\left','').replace('\\right','')
    value=re.sub(r'^(?:y|f\(x\))\s*=\s*','',value)
    if not value or not re.fullmatch(r'[0-9A-Za-z=+\-*/().^ ]{1,40}',value):raise ValueError('FORMULA_TEX_INVALID')
    return value.replace(' ','')

def _formula_value(text,x_value):
    """The value of an ASCII formula at x by a precedence-climbing reader (implicit products allowed); None where it is undefined."""
    tokens=re.findall(r'sqrt|\d+(?:\.\d+)?|x|[-+*/^()]',text)
    if ''.join(tokens)!=text:raise ValueError('FORMULA_TEX_INVALID')
    index=[0]
    def look():return tokens[index[0]] if index[0]<len(tokens) else None
    def eat():
        token=look();index[0]+=1;return token
    def begins_factor(token):return token is not None and (token in ('x','sqrt','(') or token[0].isdigit())
    def add_sub():
        left=mul_div()
        while look() in ('+','-'):
            sign=eat();right=mul_div()
            left=None if left is None or right is None else left+right if sign=='+' else left-right
        return left
    def mul_div():
        left=sign_part()
        while look() in ('*','/') or begins_factor(look()):
            operator=eat() if look() in ('*','/') else '*';right=sign_part()
            if left is None or right is None:left=None
            elif operator=='*':left=left*right
            else:left=None if right==0 else left/right
        return left
    def sign_part():
        if look()=='-':
            eat();inner=sign_part();return None if inner is None else -inner
        if look()=='+':eat();return sign_part()
        base=primary()
        if look()=='^':
            eat();exponent=sign_part()
            if base is None or exponent is None:return None
            try:return base**exponent
            except (ZeroDivisionError,OverflowError,ValueError):return None
        return base
    def primary():
        token=eat()
        if token is None:raise ValueError('FORMULA_TEX_INVALID')
        if token=='x':return x_value
        if token[0].isdigit():return float(token)
        if token=='(':
            inner=add_sub()
            if eat()!=')':raise ValueError('FORMULA_TEX_INVALID')
            return inner
        if token=='sqrt':
            if eat()!='(':raise ValueError('FORMULA_TEX_INVALID')
            inner=add_sub()
            if eat()!=')':raise ValueError('FORMULA_TEX_INVALID')
            return None if inner is None or inner<0 else math.sqrt(inner)
        raise ValueError('FORMULA_TEX_INVALID')
    result=add_sub()
    if index[0]!=len(tokens):raise ValueError('FORMULA_TEX_INVALID')
    return result

def _single_curve_y(plan):
    """x -> y of the plan's own rational or square-root function from its exact fields (never from the label)."""
    if plan.get('family')=='rational':
        n=[float(_pp_coeff(v)) for v in plan['numerator']];d=[float(_pp_coeff(v)) for v in plan['denominator']]
        return lambda x_value:None if abs(d[0]+d[1]*x_value)<1e-12 else (n[0]+n[1]*x_value)/(d[0]+d[1]*x_value)
    r=[float(_pp_coeff(v)) for v in plan['radicand']];a=float(_pp_coeff(plan.get('amplitude','1')));sign=plan.get('sign',1);o=float(_pp_coeff(plan.get('offset','0')))
    return lambda x_value:None if r[0]+r[1]*x_value<0 else o+sign*a*math.sqrt(r[0]+r[1]*x_value)

def single_curve_label_audit(plan,svg,transform):
    """(G18a) graphPlan.hideLabels and graphPlan.formulaTex of a rational or square-root curve. The formula in the author's form is the plan's function (compared at forty
    points with the observer's own reading of the formula, never trusting the framed formulaAscii), and in the final SVG a hidden text is not there while a shown one is."""
    hide=plan.get('hideLabels');tex=plan.get('formulaTex')
    if plan.get('family') not in SINGLE_CURVE_HIDEABLE_OBSERVED or (hide is None and tex is None):return None
    errors=[]
    try:
        allowed=SINGLE_CURVE_HIDEABLE_OBSERVED[plan['family']]
        if hide is not None and (not isinstance(hide,list) or not hide or len(set(hide))!=len(hide) or any(item not in allowed for item in hide)):return {'status':'UNSUPPORTED','errors':['HIDE_LABELS_INVALID']}
        hidden=set(hide or [])
        if tex is not None:
            ascii_text=_formula_ascii(tex)
            if plan.get('formulaAscii')!=ascii_text:errors.append('FORMULA_TEX_ASCII_MISMATCH')
            function=_single_curve_y(plan);compared=0
            for step in range(-40,41):
                x_value=step*0.37+0.0123;want=function(x_value);got=_formula_value(ascii_text,x_value)
                if want is None and got is None:continue
                if want is None or got is None or abs(want-got)>1e-9*max(1.0,abs(want)):errors.append('FORMULA_TEX_NOT_THE_FUNCTION');break
                compared+=1
            if compared<5:errors.append('FORMULA_TEX_NOT_THE_FUNCTION')
        if 'data-label-kind' in svg:
            root=ET.fromstring(svg)
            groups={node.get('id') for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id') and node.get('data-label-kind')}
            for name in allowed:
                if name in hidden:
                    if any(identifier in groups for identifier in HIDDEN_LABEL_GROUPS[name]):errors.append('HIDDEN_LABEL_SHOWN:'+name)
            if 'formula' not in hidden and 'formula' not in groups:errors.append('FORMULA_LABEL_MISSING')
    except (KeyError,TypeError,ValueError,ZeroDivisionError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['FORMULA_TEX_INVALID']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

OV_MC_LABEL_OWN_MAX_PX=24.0       # (G18b) a multi-curve figure's curve label stands within this many px of its own curve ...
OV_MC_LABEL_OTHER_MARGIN_PX=2.0   # ... and every other curve is farther from it than its own, by at least this much
OV_MC_ASYMPTOTE_LABEL_MAX_PX=12.5
OV_MC_NO_ROOM_CURVE_MAX_PX=64.0   # a label the engine marked data-near-room=NONE (no free spot beside its stroke: a tall fraction in a small window) is judged by ownership and this wider reach
OV_MC_NO_ROOM_ASYMPTOTE_MAX_PX=40.0 # an asymptote value stands within this many px of its own dashed line, which is the nearest dashed line

def _mc_leader_crosses_stroke(start,end,segments):
    """Test the part of the leader beyond its attachment against the actual stroke, including vertex hits and collinear overlap."""
    length=math.dist(start,end)
    ux,uy=(end[0]-start[0])/length,(end[1]-start[1])/length
    def along_leader(point):
        dx,dy=point[0]-start[0],point[1]-start[1]
        return (dx*ux+dy*uy,dy*ux-dx*uy)
    corridor=(OV_LEADER_TOLERANCE_PX,-1e-6,length-OV_LEADER_TOLERANCE_PX,2e-6)
    return any(_ov_segment_hits_box(along_leader(a),along_leader(b),corridor) for a,b in segments)

def multi_curve_label_audit(plan,svg,transform):
    """Read curve and asymptote label ownership from the final SVG, including any leader's attachment and clearance."""
    if plan.get('family')!='multi-curve' or not isinstance(plan.get('curves'),list):return None
    errors=[]
    try:root=ET.fromstring(svg)
    except ET.ParseError:return None
    groups={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id')}
    source={entry['id']:entry for entry in plan['curves'] if isinstance(entry,dict) and isinstance(entry.get('id'),str)}
    ids=list(source)
    for entry in source.values():
        # An exponential curve without its own label wears the engine's formula: read it against the glyphs its exact numbers need.
        if entry.get('kind')!='EXPONENTIAL' or entry.get('label') is not None or entry.get('abs') or not isinstance(entry.get('coefficients'),list) or len(entry['coefficients'])!=3:continue
        try:
            a,k,c=(_piecewise_rational(value,'INVALID_EXPONENTIAL_COEFFICIENT') for value in entry['coefficients'])
            exp_base=_exp_log_observer_base(entry.get('base'),'EXPONENTIAL');shift=_piecewise_rational(entry.get('shiftX','0'),'INVALID_EXPONENTIAL_SHIFT')
        except (ValueError,TypeError,KeyError):continue
        errors.extend(_exp_formula_label_errors(root,'curve-'+entry['id']+'-equation',a,k,c,exp_base,shift))
    inventory=plan.get('multiCurveFeatures')
    rows=[row for row in (inventory.get('curves') if isinstance(inventory,dict) else None) or []
          if isinstance(row,dict) and isinstance(row.get('id'),str)]
    all_vertical_parabolas=len(rows)>1 and all(row.get('kind')=='Y_OF_X' for row in rows)
    owned={row.get('id') for row in rows if all_vertical_parabolas or row.get('kind') in MC_FREE_KINDS}
    suffixes={'FUNCTION':('',''),'LEFT':('_L','-left'),'RIGHT':('_R','-right'),
              'POSITIVE':('_POS','-positive'),'NEGATIVE':('_NEG','-negative')}
    branch_owners={}
    for row in rows:
        ident=row.get('id')
        if ident not in source:continue
        branches=row.get('branches',[{'side':'FUNCTION'}])
        if not isinstance(branches,list):continue
        for branch in branches:
            side=branch.get('side') if isinstance(branch,dict) else None
            if not isinstance(side,str) or side not in suffixes:continue
            branch_suffix,object_suffix=suffixes[side]
            branch_owners.setdefault('CURVE_'+ident+branch_suffix,[]).append((ident,'f-'+ident+object_suffix))
    strokes={ident:[] for ident in ids};dashed={};leaders={}
    def points_of(node):
        try:values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
        except ValueError:return []
        return [(values[i],values[i+1]) for i in range(0,len(values)-1,2)]
    for node in root.iter():
        tag=node.tag.split('}')[-1];branch=node.get('data-branch') or ''
        if tag=='polyline' and node.get('data-role')=='curve':
            if branch.startswith('CURVE_'):
                candidates=branch_owners.get(branch,[])
                if len(candidates)>1:
                    # CURVE_f_L can be the LEFT branch of f or the entire curve f_L.
                    primitive=re.sub(r'-branch-\d+$','',node.get('id') or '')
                    candidates=[(ident,object_id) for ident,object_id in candidates if object_id==primitive]
                ident=candidates[0][0] if len(candidates)==1 else None
            elif branch.startswith('EMPH_'):ident=branch[5:].rsplit('_',1)[0]
            else:continue
            if ident in strokes:
                points=points_of(node)
                strokes[ident].extend(zip(points,points[1:]))
        elif tag=='line' and node.get('data-role')=='asymptote' and branch.startswith('ASYM_'):
            try:dashed[branch]=((float(node.get('x1')),float(node.get('y1'))),(float(node.get('x2')),float(node.get('y2'))))
            except (TypeError,ValueError):pass
        elif tag=='line' and node.get('data-role')=='leader' and node.get('data-owner-label'):
            leaders.setdefault(node.get('data-owner-label'),[]).append(node)
    def label_distance(box,segments):
        return min((_ov_box_segment_distance(box,a,b) for a,b in segments),default=math.inf)
    def leader_ok(nodes,box,ident):
        if len(nodes)!=1:return False
        node=nodes[0]
        try:start=(float(node.get('x1')),float(node.get('y1')));end=(float(node.get('x2')),float(node.get('y2')))
        except (TypeError,ValueError):return False
        if not all(math.isfinite(value) for value in (*start,*end)) or math.dist(start,end)<=OV_LEADER_TOLERANCE_PX:return False
        if node.get('data-owner')!=ident or not any(_ov_point_segment_distance(start,a,b)<=OV_LEADER_TOLERANCE_PX for a,b in strokes[ident]):return False
        if any(_ov_point_segment_distance(start,a,b)<OV_MC_LABEL_OTHER_MARGIN_PX for other in ids if other!=ident for a,b in strokes[other]):return False
        edges=[((box[0],box[1]),(box[0]+box[2],box[1])),((box[0]+box[2],box[1]),(box[0]+box[2],box[1]+box[3])),((box[0]+box[2],box[1]+box[3]),(box[0],box[1]+box[3])),((box[0],box[1]+box[3]),(box[0],box[1]))]
        on_label=min(_ov_point_segment_distance(end,a,b) for a,b in edges)<=OV_LEADER_TOLERANCE_PX
        return on_label and not any(_mc_leader_crosses_stroke(start,end,segments) for segments in strokes.values())
    for ident in ids:
        label_id='curve-'+ident+'-equation'
        if ident in owned:
            box=_region_label_box(groups,label_id)
            attached=leaders.get(label_id)
            required=all_vertical_parabolas and 'label' in source[ident] and root.get('data-publication-profile') is not None
            if box is None:
                if required or label_id in groups or attached:errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id)
            elif attached:
                if not leader_ok(attached,box,ident):errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id)
            else:
                own=label_distance(box,strokes[ident])
                closer=any(label_distance(box,strokes[other])<own+OV_MC_LABEL_OTHER_MARGIN_PX for other in ids if other!=ident)
                reach=OV_MC_NO_ROOM_CURVE_MAX_PX if not all_vertical_parabolas and groups[label_id].get('data-near-room')=='NONE' else OV_MC_LABEL_OWN_MAX_PX
                if own>reach or closer:errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id)
        for suffix,axis in (('x','V'),('y','H')):
            label_id='curve-'+ident+'-asymptote-'+suffix;box=_region_label_box(groups,label_id) if label_id in groups else None
            if box is None:continue
            own_line=dashed.get('ASYM_'+ident+'_'+axis)
            if own_line is None:errors.append('ASYMPTOTE_LABEL_DETACHED:'+label_id);continue
            own=_ov_box_segment_distance(box,*own_line)
            closer=[key for key,line in dashed.items() if key!='ASYM_'+ident+'_'+axis and _ov_box_segment_distance(box,*line)<own+OV_MC_LABEL_OTHER_MARGIN_PX]
            reach=OV_MC_NO_ROOM_ASYMPTOTE_MAX_PX if groups[label_id].get('data-near-room')=='NONE' else OV_MC_ASYMPTOTE_LABEL_MAX_PX
            if own>reach or closer:errors.append('ASYMPTOTE_LABEL_DETACHED:'+label_id)
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

def _own_slopes(plan):
    """Independent copy of the slope inventory: every straight line or linear piece the plan draws (a number, nan when unreadable, None for a vertical overlay line)."""
    out=[]
    def add(text):
        try:out.append(float(_pp_coeff(str(text))))
        except Exception:out.append(math.nan)
    for row in plan.get('referenceLines') or []:
        if isinstance(row,dict):add(row['slope']) if 'slope' in row else out.append(0.0)
    for row in plan.get('lines') or []:
        if isinstance(row,dict) and 'slope' in row:add(row['slope'])
    overlays=plan.get('overlays')
    for row in (overlays.get('lines') if isinstance(overlays,dict) else None) or []:
        if isinstance(row,dict):out.append(None) if 'x' in row else add(row.get('slope','nan'))
    def pieces_of(rows):
        for row in rows or []:
            values=row.get('coefficients') if isinstance(row,dict) else None
            if not isinstance(values,list) or not values:continue
            degree=max([index for index,value in enumerate(values) if str(value) not in ('0','-0','0.0')] or [0])
            if degree==0:out.append(0.0)
            elif degree==1:add(values[1])
    pieces_of(plan.get('pieces'))
    for curve in plan.get('referenceCurves') or []:
        if isinstance(curve,dict):pieces_of(curve.get('pieces'))
    return out

def axis_squeeze_audit(plan,svg,transform):
    """An automatic squeeze (plan['axisRatioReason']=='TALL': a figure taller than 1:1.2 drawn at y/x 2/3 or 1/2) is refused when the figure only reads right at one scale: a slope of
    +-1, two perpendicular slanted lines, an authored equalUnits, circles, angles or polygons. The slopes are re-read from the plan's own fields. None without the field."""
    reason=plan.get('axisRatioReason')
    if reason is None:return None
    ratio=plan.get('axisRatio')
    if reason not in ('TALL','FAILURE_SQUEEZE') or isinstance(ratio,bool) or not isinstance(ratio,(int,float)) or not .5-1e-12<=ratio<1:return {'status':'FAIL','errors':['AXIS_SQUEEZE_REASON_INVALID']}
    if reason!='TALL':return {'status':'PASS','errors':[]}
    errors=[]
    overlays=plan.get('overlays')
    if isinstance(overlays,dict) and set(overlays)&{'circles','circleRegions','rightAngles','angles','equalAngles','polygons'}:errors.append('AXIS_SQUEEZE_FORBIDDEN:ROUND_OR_ANGLE')
    if plan.get('axisScale') is not None or plan.get('applicationAxes') is True:errors.append('AXIS_SQUEEZE_FORBIDDEN:OWN_SCALE')
    slanted=[m for m in _own_slopes(plan) if m is not None and (math.isnan(m) or abs(m)>1e-12)]
    if any(not math.isnan(m) and abs(abs(m)-1)<1e-9 for m in slanted):errors.append('AXIS_SQUEEZE_FORBIDDEN:SLOPE_ONE')
    if any(not math.isnan(a) and not math.isnan(b) and abs(a*b+1)<1e-9 for index,a in enumerate(slanted) for b in slanted[index+1:]):errors.append('AXIS_SQUEEZE_FORBIDDEN:PERPENDICULAR')
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

AXIS_FOLD_MIN_GAP_PX=12.0
AXIS_FOLD_AXIS_GAP_MIN_PX=10.0   # the other axis stops 10 to 14 px (the engine draws 12) short of a folded axis
AXIS_FOLD_AXIS_GAP_MAX_PX=14.0

def axis_fold_audit(plan,svg,transform):
    """A folded axis (plan['axisFold'], AXIS_FOLD_v1) is read back from the final SVG on its own: the fold is allowed for this figure, the axis stands on the window edge
    that does not hold the origin, nothing drawn comes within 12 px of it (or lies beyond it), the tick marks left are real values inside the window and the folded
    side carries no tick number and no O. A plan without axisFold is not touched (None)."""
    fold=plan.get('axisFold')
    if fold is None or fold is False:return None   # False is the author's own 'keep the origin'
    errors=[]
    try:
        if not isinstance(fold,dict) or fold.get('schemaVersion')!='AXIS_FOLD_v1' or set(fold)-{'schemaVersion','x','y'} or not ({'x','y'}&set(fold)):return {'status':'FAIL','errors':['AXIS_FOLD_INVALID']}
        xmin,xmax,ymin,ymax=plan['viewport']
        # A figure whose axes carry meaning is never folded: the plan's own fields decide, not the producer's say-so.
        if plan.get('axisScale') is not None or plan.get('applicationAxes') is True:errors.append('AXIS_FOLD_FORBIDDEN:SCALE')
        if plan.get('regions'):errors.append('AXIS_FOLD_FORBIDDEN:REGIONS')
        if any(isinstance(line,dict) and 'slope' in line for line in plan.get('referenceLines') or []):errors.append('AXIS_FOLD_FORBIDDEN:SLANTED_LINE')
        if any(m is not None and (math.isnan(m) or abs(m)>1e-12) for m in _own_slopes({'referenceCurves':plan.get('referenceCurves')})):errors.append('AXIS_FOLD_FORBIDDEN:SLANTED_LINE')   # a slanted piece of a reference curve is a slanted line
        overlays=plan.get('overlays')
        if overlays:
            if not isinstance(overlays,dict) or set(overlays)-{'points','lines','names'}:errors.append('AXIS_FOLD_FORBIDDEN:OVERLAYS')
            else:
                for entry in overlays.get('lines') or []:
                    if not isinstance(entry,dict) or 'x' in entry:errors.append('AXIS_FOLD_FORBIDDEN:VERTICAL_LINE')   # nothing frames a vertical line but the origin
                    elif str(entry.get('slope')) not in ('0','0.0'):errors.append('AXIS_FOLD_FORBIDDEN:SLANTED_LINE')
        ox,oy,sx,sy=[transform[key] for key in ('originX','originY','sx','sy')]
        edges={'x':{'BOTTOM':ymin,'TOP':ymax},'y':{'LEFT':xmin,'RIGHT':xmax}}
        # where each axis stands (model units); an unfolded axis keeps the origin line, which the window must then hold
        at={'x':0.0,'y':0.0}
        for axis in ('x','y'):
            row=fold.get(axis)
            if row is None:
                low,high=(ymin,ymax) if axis=='x' else (xmin,xmax)
                if not low<0<high:errors.append('AXIS_FOLD_ORIGIN_LINE_OUTSIDE:'+axis)   # an axis that is not folded must still be inside the window
                continue
            if not isinstance(row,dict) or set(row)!={'edge','at'} or row['edge'] not in edges[axis] or isinstance(row['at'],bool) or not isinstance(row['at'],(int,float)):errors.append('AXIS_FOLD_INVALID');continue
            edge_value=edges[axis][row['edge']]
            if abs(row['at']-edge_value)>1e-6*max(1,abs(edge_value)):errors.append('AXIS_FOLD_NOT_ON_WINDOW_EDGE:'+axis);continue
            # the folded axis is folded because the window does not reach it: 0 lies beyond the edge it stands on
            if (row['edge'] in ('BOTTOM','LEFT') and not edge_value>0) or (row['edge'] in ('TOP','RIGHT') and not edge_value<0):errors.append('AXIS_FOLD_NOT_NEEDED:'+axis);continue
            at[axis]=edge_value
        if errors:return {'status':'FAIL','errors':sorted(set(errors))}
        left,right,top,bottom=ox+xmin*sx,ox+xmax*sx,oy-ymax*sy,oy-ymin*sy
        folded_px={'x':oy-at['x']*sy,'y':ox+at['y']*sx}   # pixel row of the x axis, pixel column of the y axis
        root=ET.fromstring(svg);tol=.6
        def folded_gap(point):
            """signed pixels from a drawn point to each folded axis: negative when it lies beyond it (in the folded part)."""
            gaps=[]
            if 'x' in fold:gaps.append(('x',(folded_px['x']-point[1]) if fold['x']['edge']=='BOTTOM' else (point[1]-folded_px['x'])))
            if 'y' in fold:gaps.append(('y',(point[0]-folded_px['y']) if fold['y']['edge']=='LEFT' else (folded_px['y']-point[0])))
            return gaps
        for node in root.iter():
            tag=node.tag.split('}')[-1];role=node.get('data-role');ident=node.get('id') or ''
            if role=='axis':
                try:a=(float(node.get('x1')),float(node.get('y1')));b=(float(node.get('x2')),float(node.get('y2')))
                except (TypeError,ValueError):errors.append('AXIS_FOLD_AXIS_MISPLACED:'+str(node.get('data-axis')));continue
                axis=node.get('data-axis')
                # the other axis ends AXIS_FOLD_AXIS_GAP_MIN_PX..MAX short of a folded axis (never touching it: the corner would read as the origin); its far end is the window edge
                if axis=='x':
                    near_edge=fold.get('y',{}).get('edge');xs=sorted((a[0],b[0]));want_low,want_high=left,right
                    if abs(a[1]-folded_px['x'])>tol or abs(b[1]-folded_px['x'])>tol:errors.append('AXIS_FOLD_AXIS_MISPLACED:x')
                    elif near_edge in ('LEFT','RIGHT'):
                        gap=(xs[0]-folded_px['y']) if near_edge=='LEFT' else (folded_px['y']-xs[1]);far=abs(xs[1]-right) if near_edge=='LEFT' else abs(xs[0]-left)
                        if gap<AXIS_FOLD_AXIS_GAP_MIN_PX:errors.append('AXIS_FOLD_AXES_TOUCH')
                        elif gap>AXIS_FOLD_AXIS_GAP_MAX_PX or far>tol:errors.append('AXIS_FOLD_AXIS_MISPLACED:x')
                    elif abs(xs[0]-left)>tol or abs(xs[1]-right)>tol:errors.append('AXIS_FOLD_AXIS_MISPLACED:x')
                elif axis=='y':
                    near_edge=fold.get('x',{}).get('edge');ys=sorted((a[1],b[1]))
                    if abs(a[0]-folded_px['y'])>tol or abs(b[0]-folded_px['y'])>tol:errors.append('AXIS_FOLD_AXIS_MISPLACED:y')
                    elif near_edge in ('BOTTOM','TOP'):
                        gap=(folded_px['x']-ys[1]) if near_edge=='BOTTOM' else (ys[0]-folded_px['x']);far=abs(ys[0]-top) if near_edge=='BOTTOM' else abs(ys[1]-bottom)
                        if gap<AXIS_FOLD_AXIS_GAP_MIN_PX:errors.append('AXIS_FOLD_AXES_TOUCH')
                        elif gap>AXIS_FOLD_AXIS_GAP_MAX_PX or far>tol:errors.append('AXIS_FOLD_AXIS_MISPLACED:y')
                    elif abs(ys[0]-top)>tol or abs(ys[1]-bottom)>tol:errors.append('AXIS_FOLD_AXIS_MISPLACED:y')
                continue
            if role=='tick':
                # a tick mark stands on its axis line (the window edge for a folded axis) at a real value inside the window
                try:value=float(node.get('data-value'));axis=node.get('data-axis');a=(float(node.get('x1')),float(node.get('y1')))
                except (TypeError,ValueError):errors.append('AXIS_FOLD_TICK_MISPLACED');continue
                low,high=(xmin,xmax) if axis=='x' else (ymin,ymax)
                want=(ox+value*sx,folded_px['x']) if axis=='x' else (folded_px['y'],oy-value*sy)
                if not low<=value<=high or abs(a[0]-want[0])>tol or abs(a[1]-want[1])>tol:errors.append('AXIS_FOLD_TICK_MISPLACED:'+str(node.get('id')))
                continue
            points=[]
            if tag=='polyline':
                try:values=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',node.get('points',''))]
                except ValueError:continue
                points=[(values[i],values[i+1],0.0) for i in range(0,len(values)-1,2)]
            elif tag=='line':
                try:points=[(float(node.get('x1')),float(node.get('y1')),0.0),(float(node.get('x2')),float(node.get('y2')),0.0)]
                except (TypeError,ValueError):continue
            elif tag=='circle':
                try:points=[(float(node.get('cx')),float(node.get('cy')),float(node.get('r')))]
                except (TypeError,ValueError):continue
            for px,py,radius in points:
                for axis,gap in folded_gap((px,py)):
                    if gap-radius<AXIS_FOLD_MIN_GAP_PX:errors.append(('AXIS_FOLD_ELEMENT_IN_FOLD:' if gap<0 else 'AXIS_FOLD_TOO_CLOSE:')+(ident or tag));break
        # labels: a box lies wholly on the feature side and 12 px clear of a folded axis; the title and tick numbers of that axis itself stand outside by design
        if 'data-label-kind' in svg:
            groups={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id') and node.get('data-label-kind')}
            own={'x':('axis-x','tick-x-'),'y':('axis-y','tick-y-')}
            for ident,node in groups.items():
                box=_region_label_box(groups,ident)
                if box is None:continue
                if re.fullmatch(r'(origin|O)(-name|-label)?',ident) or node.get('data-text')=='O':errors.append('AXIS_FOLD_ORIGIN_LABEL:'+ident)
                corners=[(box[0],box[1]),(box[0]+box[2],box[1]),(box[0],box[1]+box[3]),(box[0]+box[2],box[1]+box[3])]
                for axis in ('x','y'):
                    if axis not in fold or ident==own[axis][0] or ident.startswith(own[axis][1]):continue
                    worst=min((gap for corner in corners for name,gap in folded_gap(corner) if name==axis),default=math.inf)
                    if worst<AXIS_FOLD_MIN_GAP_PX:errors.append(('AXIS_FOLD_ELEMENT_IN_FOLD:' if worst<0 else 'AXIS_FOLD_TOO_CLOSE:')+ident)
    except (KeyError,TypeError,ValueError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['AXIS_FOLD_SOURCE_INVALID']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

OV_CL_OWN_MAX_PX=24.0           # (2c) the label of a curve of a single-curve family stands within this many px of its own stroke ...
OV_CL_OTHER_MARGIN_PX=2.0        # ... and every other curve of the figure is farther from it than its own, by at least this much
OV_CL_NO_ROOM_MAX_PX=64.0        # a label the engine marked data-near-room=NONE (no free spot beside its stroke) is judged by this wider reach

def curve_label_owner_audit(plan,svg,transform):
    """(2c, 2026-11-23) A curve's name or value must stand beside ITS curve: a piecewise-affine branch equation by its own branch, an exponential or logarithmic formula and reference
    value by the curve, each curve formula of an exp-log pair by its own curve. The observer reads the owner of each label from the plan (not from the engine) and measures the
    label box against the drawn strokes of the final SVG: within OV_CL_OWN_MAX_PX of its own stroke and not nearer to another curve, or tied to its own curve by a leader that starts
    on that stroke and ends on the label box. Violations: LABEL_NEAREST_CURVE_MISMATCH:<label>."""
    family=plan.get('family')
    if family not in ('piecewise-affine','exponential-affine','logarithmic-affine','exp-log-pair') or 'data-label-kind' not in svg:return None
    try:
        root=ET.fromstring(svg)
        if family=='piecewise-affine':owners=[('left-branch-equation','left',('f-left-branch-',)),('right-branch-equation','right',('f-right-branch-',))]
        elif family=='exp-log-pair':
            ids=[row.get('id') for row in plan.get('curves',[]) if isinstance(row,dict) and isinstance(row.get('id'),str)]
            owners=[('formula-'+ident,ident,('curve-'+ident+'-branch-','f-'+ident+'-branch-')) for ident in ids]
        else:owners=[('formula','f',('f-branch-',)),('reference-value','f',('f-branch-',))]
        groups={node.get('id'):node for node in root.iter() if node.tag.split('}')[-1]=='g' and node.get('id') and node.get('data-label-kind')}
        leaders={}
        strokes={}
        for node in root.iter():
            tag=node.tag.split('}')[-1]
            if tag=='line' and node.get('data-role')=='leader' and node.get('data-owner-label'):leaders.setdefault(node.get('data-owner-label'),[]).append(node)
            elif tag=='polyline' and node.get('data-role')=='curve' and node.get('points') and node.get('id'):
                nums=[float(value) for value in re.split(r'[\s,]+',node.get('points').strip()) if value]
                points=list(zip(nums[0::2],nums[1::2]));strokes[node.get('id')]=list(zip(points,points[1:]))
        errors=[]
        def distance(box,segments):
            return min((_ov_box_segment_distance(box,a,b) for a,b in segments),default=math.inf)
        for label_id,ident,prefixes in owners:
            group=groups.get(label_id)
            if group is None:continue
            box=_region_label_box(groups,label_id)
            if box is None:errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id);continue
            if label_id=='reference-value' and family in ('exponential-affine','logarithmic-affine') and not leaders.get(label_id):
                # a value label f(a)=b belongs to the point (a,f(a)) (the reference marker the family audit checks), not to the curve as a whole: within reach of that dot, and no other dot nearer
                # (a label the engine marked data-near-room=NONE had no free place beside the dot and keeps its ordinary place)
                if group.get('data-near-room')=='NONE':continue
                dots={node.get('id'):(float(node.get('cx')),float(node.get('cy'))) for node in root.iter() if node.tag.split('}')[-1]=='circle' and node.get('data-role') in ('exponential-reference','logarithmic-reference','point') and node.get('cx') and node.get('cy')}
                mine=[point for ident_,point in dots.items() if ident_ in ('exponential-reference-point','logarithmic-reference-point')]
                if not mine:errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id);continue
                near_dot=min(_ov_box_segment_distance(box,mine[0],mine[0]),math.inf)
                others_d=[_ov_box_segment_distance(box,point,point) for ident_,point in dots.items() if ident_ not in ('exponential-reference-point','logarithmic-reference-point') and math.dist(point,mine[0])>1.0]
                if near_dot>OV_CL_OWN_MAX_PX or any(other<near_dot+OV_CL_OTHER_MARGIN_PX for other in others_d):errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id)
                continue
            own=[seg for sid,segs in strokes.items() if sid.startswith(prefixes) for seg in segs]
            others=[seg for sid,segs in strokes.items() if not sid.startswith(prefixes) for seg in segs]
            attached=leaders.get(label_id)
            if attached:
                node=attached[0]
                try:start=(float(node.get('x1')),float(node.get('y1')));end=(float(node.get('x2')),float(node.get('y2')))
                except (TypeError,ValueError):errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id);continue
                edges=[((box[0],box[1]),(box[0]+box[2],box[1])),((box[0]+box[2],box[1]),(box[0]+box[2],box[1]+box[3])),((box[0]+box[2],box[1]+box[3]),(box[0],box[1]+box[3])),((box[0],box[1]+box[3]),(box[0],box[1]))]
                on_own=min((_ov_point_segment_distance(start,a,b) for a,b in own),default=math.inf)<=OV_LEADER_TOLERANCE_PX
                on_label=min(_ov_point_segment_distance(end,a,b) for a,b in edges)<=OV_LEADER_TOLERANCE_PX
                if len(attached)!=1 or node.get('data-owner')!=ident or not on_own or not on_label:errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id)
                continue
            reach=OV_CL_NO_ROOM_MAX_PX if group.get('data-near-room')=='NONE' else OV_CL_OWN_MAX_PX
            near=distance(box,own)
            if near>reach or distance(box,others)<near+OV_CL_OTHER_MARGIN_PX:errors.append('LABEL_NEAREST_CURVE_MISMATCH:'+label_id)
    except (KeyError,TypeError,ValueError,ET.ParseError):return {'status':'UNSUPPORTED','errors':['CURVE_LABEL_OWNER_UNREADABLE']}
    return {'status':'FAIL' if errors else 'PASS','errors':sorted(set(errors))}

def audit(plan,svg,transform,*,model=False):
    """The family audit plus the optional graph overlays and axis titles: the observer re-derives every overlay element from the raw overlays
    field and reads the same element ids back from the model and the final SVG."""
    result=_audit_family(plan,svg,transform,model=model)
    parts=[part for part in (overlays_audit(plan,svg,transform) if plan.get('overlays') is not None else None,axis_titles_audit(plan,svg,transform),axis_tick_labels_audit(plan,svg,transform),axis_fold_audit(plan,svg,transform),axis_squeeze_audit(plan,svg,transform),curve_color_audit(plan,svg,transform),curve_name_audit(plan,svg,transform),asymptote_label_audit(plan,svg,transform),vertical_asymptote_label_audit(plan,svg,transform),single_curve_label_audit(plan,svg,transform),multi_curve_label_audit(plan,svg,transform),curve_label_owner_audit(plan,svg,transform)) if part is not None]
    if not parts:return result
    errors=sorted(set([*(result.get('errors') or []),*(error for part in parts for error in (part.get('errors') or []))]))
    if result.get('status')=='UNSUPPORTED' or any(part.get('status')=='UNSUPPORTED' for part in parts):status='UNSUPPORTED'
    elif result.get('status')=='FAIL' or any(part.get('status')=='FAIL' for part in parts) or errors:status='FAIL'
    else:status='PASS'
    merged={**result,'status':status,'errors':errors}
    if plan.get('overlays') is not None and parts:merged['overlays']=parts[0]
    return merged
