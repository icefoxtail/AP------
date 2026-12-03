"""Independent readback of a bounded shared tangent/sine graph."""
import copy
import math
import re
from xml.etree import ElementTree as ET
from graph_observer import audit
NS='http://www.w3.org/2000/svg'
def _tag(name):return '{'+NS+'}'+name

def _tan_branch_errors(rows,frame,transform):
    # Independent geometric check for both sides of the internal pi/2 pole.
    # Compare the emitted, clipped branch ends against the actual viewport edge.
    try:
        sx,sy=transform['sx'],transform['sy'];ox,oy=transform['originX'],transform['originY']
        scale=transform['displayScale'];pole=math.pi/2;branches=[]
        for row in rows:
            vals=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',row.get('points',''))]
            if len(vals)<4 or len(vals)%2 or not all(math.isfinite(v) for v in vals):raise ValueError()
            branches.append([((x-ox)/sx,(oy-y)/sy) for x,y in zip(vals[::2],vals[1::2])])
        branches.sort(key=lambda b:b[0][0])
        if len(branches)!=2:return ['TRIG_SHARED_TAN_BRANCH_INVENTORY']
        left,right=branches
        if any(x>=pole for x,y in left) or any(x<=pole for x,y in right):return ['TRIG_SHARED_TAN_BRANCH_CROSSES_POLE']
        x_tol=.35/(sx*scale);y_tol=.35/(sy*scale)
        if abs(left[0][0])>x_tol or abs(right[-1][0]-math.pi)>x_tol:return ['TRIG_SHARED_TAN_DOMAIN_COVERAGE']
        if abs(left[-1][1]-frame['viewport'][3])>y_tol or abs(right[0][1]-frame['viewport'][2])>y_tol:return ['TRIG_SHARED_TAN_POLE_APPROACH']
        return []
    except (TypeError,ValueError,KeyError,ZeroDivisionError):return ['TRIG_SHARED_TAN_BRANCH_UNREADABLE']

def observe_shared(frames,svg,transform):
    """Audit actual combined primitives via the existing independent single-curve observers."""
    try:
        root=ET.fromstring(svg)
        if root.tag!=_tag('svg') or len(root)!=2:return {'status':'FAIL','errors':['TRIG_SHARED_GROUP_INVENTORY']}
        results=[]
        for index,(group,frame) in enumerate(zip(root,frames)):
            prefix='trig-shared-'+str(index)+'-'
            if group.tag!=_tag('g') or group.attrib!={'id':prefix+'group'}:return {'status':'FAIL','errors':['TRIG_SHARED_GROUP_INVENTORY']}
            seen=set()
            for node in group:
                ident=node.get('id');role=node.get('data-role')
                if not ident or ident in seen or role not in ('curve','trig-pole','interval-endpoint'):
                    return {'status':'FAIL','errors':['TRIG_SHARED_PRIMITIVE_INVENTORY']}
                seen.add(ident)
            curves=[node for node in group.iter() if node.get('data-role')=='curve']
            if not curves or any((node.get('stroke-dasharray')=='6 4') != (frame['function']=='SIN') for node in curves):return {'status':'FAIL','errors':['TRIG_SHARED_CURVE_STYLE']}
            isolated=ET.Element(_tag('svg'),dict(root.attrib))
            for child in group:
                child=copy.deepcopy(child)
                for node in child.iter():
                    ident=node.get('id')
                    if ident is not None:
                        if not ident.startswith(prefix):return {'status':'FAIL','errors':['TRIG_SHARED_ID_SCOPE']}
                        node.set('id',ident[len(prefix):])
                isolated.append(child)
            if frame['function']=='TAN':
                branch_errors=_tan_branch_errors(curves,frame,transform)
                if branch_errors:return {'status':'FAIL','errors':branch_errors}
            results.append(audit(frame,ET.tostring(isolated,encoding='unicode'),transform))
        errors=[str(index)+':'+str(error) for index,result in enumerate(results) for error in result.get('errors',[])]
        if any(result.get('status')!='PASS' for result in results) and not errors:errors=['TRIG_SHARED_CHILD_NOT_PASS']
        return {'status':'FAIL' if errors else 'PASS','errors':errors}
    except (ValueError,TypeError,KeyError,ET.ParseError):return {'status':'FAIL','errors':['TRIG_SHARED_UNREADABLE']}


def _shared_label_errors(root, groups):
    # Read the actual MathJax outline glyphs and locate each label against its
    # own drawn polyline, independently of the author's or producer's placement.
    from graph_observer import _region_label_box,_ov_glyph_codes,_ov_box_segment_distance
    errors=[]
    nodes={}
    for node in root.iter():
        ident=node.get('id')
        if ident in ('tan-label','sin-label'):nodes.setdefault(ident,[]).append(node)
    segments={}
    for name,rows in groups.items():
        segs=[]
        for row in rows:
            try:
                vals=[float(x) for x in re.findall(r'-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?',row.get('points',''))]
                if len(vals)<4 or len(vals)%2 or not all(math.isfinite(x) for x in vals):raise ValueError()
                pts=list(zip(vals[::2],vals[1::2]));segs.extend(zip(pts,pts[1:]))
            except ValueError:return ['TRIG_SHARED_CURVE_POINTS_INVALID']
        segments[name]=segs
    y={'1D466','79'};x={'1D465','78'}
    expected={'tan-label':[y,{'3D'},{'74'},{'61'},{'6E'},{'2061'},{'28'},x,{'29'}],
              'sin-label':[y,{'3D'},{'32'},{'73'},{'69'},{'6E'},{'2061'},{'28'},x,{'29'}]}
    for ident,name,other in [('tan-label','TAN','SIN'),('sin-label','SIN','TAN')]:
        rows=nodes.get(ident,[])
        if len(rows)!=1:errors.append('TRIG_SHARED_LABEL_MISSING:'+name);continue
        node=rows[0];got=_ov_glyph_codes(node);want=expected[ident]
        if len(got)!=len(want) or any(value not in allowed for value,allowed in zip(got,want)):
            errors.append('TRIG_SHARED_LABEL_GLYPHS:'+name)
        box=_region_label_box({ident:node},ident)
        if box is None:errors.append('TRIG_SHARED_LABEL_POSITION:'+name);continue
        own=min((_ov_box_segment_distance(box,a,b) for a,b in segments[name]),default=math.inf)
        rival=min((_ov_box_segment_distance(box,a,b) for a,b in segments[other]),default=math.inf)
        if own>24 or rival<own+2:errors.append('TRIG_SHARED_LABEL_OWNER:'+name)
    return errors

def _pole_marker_errors(root,transform):
    # The pole is not a finite point of tan. This bounded contract does not
    # request any other point at x=pi/2, so a filled or hollow marker there
    # would falsely assert an endpoint or intersection.
    try:
        pole=transform['originX']+math.pi/2*transform['sx']
        for node in root.iter():
            if node.tag.split('}')[-1]=='circle' and node.get('data-role') in ('point','interval-endpoint'):
                if abs(float(node.get('cx'))-pole)*transform['displayScale']<=.35:
                    return ['TRIG_SHARED_POLE_MARKER_FORBIDDEN']
        return []
    except (TypeError,ValueError,KeyError):return ['TRIG_SHARED_POLE_MARKER_UNREADABLE']

def _intersection_errors(root,transform):
    # Exact solution intersection: tan(pi/3)=2*sin(pi/3)=sqrt(3).
    from graph_observer import _ov_glyph_codes,_region_label_box,_ov_point_box_distance
    points=[n for n in root.iter() if n.get('id')=='trig-shared-intersection']
    labels=[n for n in root.iter() if n.get('id')=='trig-shared-intersection-coordinates']
    if len(points)!=1:return ['TRIG_SHARED_INTERSECTION_MISSING']
    try:
        dot=points[0];x=float(dot.get('cx'));y=float(dot.get('cy'))
        wantx=transform['originX']+math.pi/3*transform['sx']
        wanty=transform['originY']-math.sqrt(3)*transform['sy']
        if dot.tag.split('}')[-1]!='circle' or dot.get('data-role')!='point' or dot.get('fill') not in ('#111','black','#000') or float(dot.get('r'))<2 or dot.get('visibility')=='hidden' or math.hypot(x-wantx,y-wanty)*transform['displayScale']>.35:
            return ['TRIG_SHARED_INTERSECTION_MISMATCH']
    except (TypeError,ValueError,KeyError):return ['TRIG_SHARED_INTERSECTION_MISMATCH']
    if len(labels)!=1:return ['TRIG_SHARED_INTERSECTION_LABEL_MISSING']
    label=labels[0];codes=_ov_glyph_codes(label)
    wanted=[{'28'},{'1D70B','3C0'},{'33'},{'2C'},{'33'},{'221A'},{'29'}]
    frac=[n for n in label.iter() if n.get('data-mml-node')=='mfrac']
    radical=[n for n in label.iter() if n.get('data-mml-node')=='msqrt']
    if label.get('data-owner')!='trig-shared-intersection' or len(codes)!=len(wanted) or any(c not in w for c,w in zip(codes,wanted)) or len(frac)!=1 or len(radical)!=1 or _ov_glyph_codes(frac[0]) not in (['1D70B','33'],['3C0','33']) or _ov_glyph_codes(radical[0])!=['33','221A']:
        return ['TRIG_SHARED_INTERSECTION_LABEL_MISMATCH']
    box=_region_label_box({'label':label},'label')
    if box is None or _ov_point_box_distance((x,y),box)>60:return ['TRIG_SHARED_INTERSECTION_LABEL_POSITION']
    return []

def observe_shared_final(frames,svg,transform):
    """Inspect a composed flat SVG. Curves must carry REF_TAN/REF_SIN ownership.

    Each isolated copy is read by the existing independent single-curve observer,
    so its exact source interval, tangent pole, coverage and endpoint checks remain
    in force. This does not validate placement/meaning of formula labels.
    """
    try:
        if len(frames)!=2 or {row.get('function') for row in frames}!={'TAN','SIN'}:
            return {'status':'FAIL','errors':['TRIG_SHARED_INPUT_INVALID']}
        root=ET.fromstring(svg)
        curves=[n for n in root.iter() if n.get('data-role')=='curve']
        groups={name:[n for n in curves if n.get('data-branch')=='REF_'+name] for name in ('TAN','SIN')}
        if not groups['TAN'] or not groups['SIN'] or sum(map(len,groups.values()))!=len(curves):
            return {'status':'FAIL','errors':['TRIG_SHARED_CURVE_INVENTORY']}
        for name,rows in groups.items():
            if any((node.get('stroke-dasharray')=='6 4')!=(name=='SIN') for node in rows):
                return {'status':'FAIL','errors':['TRIG_SHARED_CURVE_STYLE']}
        tan=next(row for row in frames if row['function']=='TAN')
        errors=_intersection_errors(root,transform)+_pole_marker_errors(root,transform)+_tan_branch_errors(groups['TAN'],tan,transform)+_shared_label_errors(root,groups)
        for frame in frames:
            name=frame['function'];isolated=copy.deepcopy(root)
            for parent in isolated.iter():
                for node in list(parent):
                    if node.get('data-role')=='curve' and node.get('data-branch')!='REF_'+name:
                        parent.remove(node)
                    elif name=='SIN' and node.get('data-role')=='trig-pole':
                        parent.remove(node)
            result=audit(frame,ET.tostring(isolated,encoding='unicode'),transform)
            errors.extend(name+':'+str(error) for error in result.get('errors',[]))
            if result.get('status')!='PASS' and not result.get('errors'):errors.append(name+':TRIG_SHARED_CHILD_NOT_PASS')
        return {'status':'FAIL' if errors else 'PASS','errors':errors}
    except (ValueError,TypeError,KeyError,ET.ParseError):return {'status':'FAIL','errors':['TRIG_SHARED_UNREADABLE']}
