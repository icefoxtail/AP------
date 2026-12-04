"""Validated semantic objects, independent of SVG and label coordinates."""
from __future__ import annotations
from copy import deepcopy
import math
import re
from .palette import PALETTE_NAMES
from .geometry_model import (Line,Circle,CircularArc,point,finite,line_intersection,
    parallel_check,perpendicular_check,point_on_line,tangent_check)

KINDS = {'POINT','POINT_NAME','COORDINATE_LABEL','LINE','SEGMENT','CIRCLE','CIRCULAR_ARC','TRACE_ARC',
    'FUNCTION_GRAPH','INTERSECTION','TANGENT','PARALLEL','PERPENDICULAR',
    'PERPENDICULAR_MARK','ANGLE_MARK','LENGTH_LABEL','EQUATION_LABEL','EQUAL_MARK','PARALLEL_MARK',
    'GRAPH_ANNOTATION','CONDITION_BOX','AUXILIARY_LINE','LEADER_LINE','FILL_REGION','POLYGON','GRAPH_REGION','DIMENSION_LINE','PATH_LABEL','QUADRANT'}
VISUAL_TYPES={'coordinate_geometry','line_circle_geometry','function_graph','calculus_graph','explanation_card'}
RELATIONS={'INTERSECTION','TANGENT','PARALLEL','PERPENDICULAR','PERPENDICULAR_MARK','ANGLE_MARK','LENGTH_LABEL','EQUAL_MARK','PARALLEL_MARK'}
FIELDS={'curveWeight','curveStyle','id','kind','at','from','to','center','radius','centerPoint','startPoint','endPoint','sweep','coefficients','expression','domain','text','target','refs','value','exact','priority','name','math','lines','breaks','criticalX','allowSuppress','sourceDecimalEvidence','branch','preferred','lineOwned','alternateAt','arcs','ring','outer','style','labelText','labelKind','highlight','dash','arrow','count','directions','gaps','leaderOwned','loops','fill','pattern','through','spanDeg','radiusPoint','radiusSegment','upper','lower','marker','unit','emphasis','emphasisGroup','markerRadius','lineFallback','collinearOwners','side','offset','labelPlacement','span','labelAt','segments','freeLabel','pointOwned','anchor','straight','straightSide','lineAt','lineBand','ringLeader','leaderOnly','lineBarrier','quadrant','arcScale','angleDimension','leader','labeledPieces','arrowInset','color','fillColor','windowClosed','asymptote'}
REQUIRED={'POINT':{'at'},'POINT_NAME':{'target','text'},'COORDINATE_LABEL':{'target','exact'},'LINE':{'coefficients'},'AUXILIARY_LINE':{'coefficients'},'SEGMENT':{'from','to'},'LEADER_LINE':{'from','to'},'CIRCLE':{'center','radius'},'CIRCULAR_ARC':{'centerPoint','startPoint','endPoint','sweep'},'TRACE_ARC':{'centerPoint','through'},'FUNCTION_GRAPH':{'expression','domain'},'INTERSECTION':{'refs','target'},'PARALLEL':{'refs'},'PERPENDICULAR':{'refs'},'PERPENDICULAR_MARK':{'refs','at'},'TANGENT':{'refs','at'},'ANGLE_MARK':{'refs','value'},'EQUAL_MARK':{'refs','count'},'PARALLEL_MARK':{'refs','count'},'LENGTH_LABEL':{'refs','value','at','text'},'EQUATION_LABEL':{'text','at'},'GRAPH_ANNOTATION':{'text','at'},'CONDITION_BOX':{'at','lines'},'FILL_REGION':{'loops','fill'},'POLYGON':{'refs'},'GRAPH_REGION':{'upper','lower','domain','fill'},'DIMENSION_LINE':{'refs','side'},'PATH_LABEL':{'labelText','refs'},'QUADRANT':{'quadrant'}}

FIELDS|={'labelWeight','extension','offsetPx','paths','pathMark','autoOffset','over','ownership','markStyle','closed'}   # E32 additions to the component fields (kept apart from the long set above)
FIELDS|={'squareSize'}   # G13a: the leg of a right-angle square (px) on a graph, bigger than the plane-figure token so it reads on a phone
FIELDS|={'clipRefine'}   # G18b: a FUNCTION_GRAPH whose frame-cut ends are refined to about a pixel (equalUnits on a rational or a square root)
FIELDS|={'nearCurve','nearLine','nearEnd','nearAtFirst','nearPoint'}   # G18b: a multi-curve label stands beside its own curve (nearCurve = curve id) or at the end of its own dashed asymptote (nearLine = asymptote primitive id)
FIELDS|={'pointRing'}   # opt-in ring around a filled POINT, not an open endpoint
FIELDS|={'markerState'}   # a graph overlay point drawn as a hollow circle (markerState:'OPEN'); with `color` (POINT) a coloured dot
FIELDS|={'guide','anchorAt'}   # E37: a light dotted guide line (a SEGMENT) from a point of the main figure to its pulled-out copy
FIELDS|={'axisValue','axisAt'}   # (AXV) a label that names a value on an axis: axisValue 'x'|'y' and axisAt, its point on that axis (the label must read as that axis's tick)

# (P-C) the units a plane mark label may carry; this file's own copy (the generator in plane-marks.mjs and the observers each keep theirs, a test feeds one table to all of them)
PLANE_LABEL_UNITS={'cm','m','mm','km','kg','g','mg','mL','L','dL','s','min','h','ha','km/h','m/s','cm/s','m/min','cm^2','m^2','mm^2','km^2','cm^3','m^3','mm^3'}

def parity(a,b):
    if isinstance(a,bool) or isinstance(b,bool): return a is b
    if isinstance(a,(int,float)) and isinstance(b,(int,float)):
        return math.isfinite(a) and math.isfinite(b) and abs(a-b)<=1e-9
    if isinstance(a,dict) and isinstance(b,dict):
        return a.keys()==b.keys() and all(parity(a[k],b[k]) for k in a)
    if isinstance(a,(list,tuple)) and isinstance(b,(list,tuple)):
        return len(a)==len(b) and all(parity(x,y) for x,y in zip(a,b))
    return type(a)==type(b) and a==b

def validate(spec):
    if isinstance(spec, dict) and "publication" in spec:
        from .publication import normalize, validate_annotations
        core, config = normalize(spec)
        result = validate(core)
        result["publication"] = validate_annotations(config, core, result["geometry"])
        return result
    allowed={'id','visualType','viewport','sourceFacts','derivedFacts','displayFacts','objects','axes','title','description'}
    if not isinstance(spec,dict) or set(spec)-allowed:
        raise ValueError('UNKNOWN_SPEC_FIELD')
    if not {'id','visualType','viewport','objects','sourceFacts','derivedFacts','displayFacts'} <= spec.keys():
        raise ValueError('MISSING_SPEC_FIELD')
    if 'description' in spec:
        description = spec['description']
        if not isinstance(description,str) or not description.strip() or len(description)>500 or '\r' in description or '\n' in description:
            raise ValueError('INVALID_ACCESSIBILITY_DESCRIPTION')
    axes=spec.get('axes',True)
    if not isinstance(axes,bool) and (not isinstance(axes,dict) or set(axes)!={'x','y'} or any(not isinstance(value,bool) for value in axes.values())):
        raise ValueError('INVALID_AXIS_POLICY')
    if not isinstance(spec['id'],str) or not spec['id'] or spec['visualType'] not in VISUAL_TYPES:
        raise ValueError('INVALID_VISUAL_TYPE_OR_ID')
    for key in ('sourceFacts','derivedFacts','displayFacts'):
        if not isinstance(spec[key],dict): raise ValueError('FACT_MAP_REQUIRED')
    for key in spec['sourceFacts'].keys() & spec['derivedFacts'].keys():
        if not parity(spec['sourceFacts'][key],spec['derivedFacts'][key]):
            raise ValueError('SOURCE_DERIVED_PARITY_FAIL:'+key)
    vp=spec['viewport']
    bounds=tuple(finite(vp[k]) for k in ('xMin','xMax','yMin','yMax'))
    if bounds[0]>=bounds[1] or bounds[2]>=bounds[3]: raise ValueError('INVALID_VIEWPORT')
    if not isinstance(spec['objects'],list): raise ValueError('OBJECT_ARRAY_REQUIRED')
    objects={}; geometry={}; relations=[]
    for obj in spec['objects']:
        if not isinstance(obj,dict) or obj.get('kind') not in KINDS: raise ValueError('UNKNOWN_COMPONENT')
        if set(obj)-FIELDS or not REQUIRED[obj['kind']]<=obj.keys():raise ValueError('UNKNOWN_OR_MISSING_COMPONENT_FIELD')
        # marker:'NONE' is a nameless POINT that draws no dot at all (a plane figure's hiddenPointStyle NONE); nothing else carries a marker.
        # marker:'NO_DOT' (G3) is a named point that draws no dot, only its name: the end of a vector arrow, where the dot would cover the arrow head.
        if 'marker' in obj and (obj['kind']!='POINT' or obj['marker'] not in {'NONE','NO_DOT'} or (obj['marker']=='NONE' and ('name' not in obj or obj['name'] is not None))):raise ValueError('INVALID_POINT_MARKER')
        # markerState:'OPEN' is a POINT drawn as a hollow circle (stroke in its colour, the figure background inside); a dot that draws nothing (marker) cannot be hollow
        if 'markerState' in obj and (obj['kind']!='POINT' or obj['markerState']!='OPEN' or 'marker' in obj):raise ValueError('INVALID_POINT_MARKER_STATE:'+str(obj.get('id')))
        if 'pointRing' in obj and (obj['kind']!='POINT' or obj['pointRing'] is not True or 'marker' in obj or obj.get('markerState')=='OPEN'):raise ValueError('INVALID_POINT_RING:'+str(obj.get('id')))
        # A fill pattern belongs to a plane region only; no other object carries one.
        if 'pattern' in obj and obj['kind']!='FILL_REGION':raise ValueError('UNKNOWN_OR_MISSING_COMPONENT_FIELD')
        # arrowInset (G3): the head of a vector arrow stops at the dot of its end point; only an arrow segment carries it.
        if 'arrowInset' in obj and (obj['kind']!='SEGMENT' or obj['arrowInset'] is not True or obj.get('arrow') not in {'END','BOTH'}):raise ValueError('INVALID_ARROW_INSET:'+str(obj.get('id')))
        # emphasis (BOLD, ACCENT) singles out one drawn segment; nothing else carries it.
        if 'emphasis' in obj and (obj['kind']!='SEGMENT' or obj['emphasis'] not in {'BOLD','ACCENT'}):raise ValueError('INVALID_SEGMENT_EMPHASIS')
        # anchorAt / side (E37): a path label's leader starts at a fraction of its path (0 < t < 1) and the label stands on the LEFT or RIGHT of the path; nothing else carries anchorAt
        if 'anchorAt' in obj and (obj['kind']!='PATH_LABEL' or isinstance(obj['anchorAt'],bool) or not isinstance(obj['anchorAt'],(int,float)) or not 0<obj['anchorAt']<1 or obj.get('closed') is True):raise ValueError('PATH_LABEL_ANCHOR_INVALID:'+str(obj.get('id')))
        # leader NEVER (G11): this path label takes no second-round place on a long leader; nothing else carries `leader`
        if 'leader' in obj and (obj['kind']!='PATH_LABEL' or obj['leader']!='NEVER'):raise ValueError('PATH_LABEL_LEADER_INVALID:'+str(obj.get('id')))
        if 'labeledPieces' in obj and (obj['kind']!='PATH_LABEL' or not isinstance(obj['labeledPieces'],list) or any(isinstance(v,bool) or not isinstance(v,int) or v<0 for v in obj['labeledPieces'])):raise ValueError('PATH_LABEL_LABELED_PIECES_INVALID:'+str(obj.get('id')))
        if obj['kind']=='PATH_LABEL' and 'side' in obj and (obj['side'] not in {'LEFT','RIGHT'} or obj.get('closed') is True):raise ValueError('PATH_LABEL_SIDE_INVALID:'+str(obj.get('id')))
        # guide (E37): a plane figure's callout guide line; only a SEGMENT carries it, with none of the segment styles
        if 'guide' in obj and (obj['kind']!='SEGMENT' or obj['guide'] is not True or any(key in obj for key in ('dash','arrow','emphasis'))):raise ValueError('INVALID_SEGMENT_GUIDE:'+str(obj.get('id')))
        # emphasisGroup (1..3) colours the arcs of one angle mark; nothing else carries it.
        if 'emphasisGroup' in obj and (obj['kind']!='ANGLE_MARK' or isinstance(obj['emphasisGroup'],bool) or obj['emphasisGroup'] not in {1,2,3}):raise ValueError('INVALID_ANGLE_EMPHASIS_GROUP')
        # color (C1): a palette colour of a segment, an angle mark or an equal / parallel mark group; an angle mark takes either a colour or an emphasisGroup, a guide / emphasised / dashed / arrow segment none
        if 'color' in obj:
            # (G12-2) a graph's overlay line or drawn curve wears a palette colour too (a curve keeps its own line style DASHED, but not the red ACCENT)
            if obj['kind'] not in {'SEGMENT','ANGLE_MARK','EQUAL_MARK','PARALLEL_MARK','LINE','FUNCTION_GRAPH','CIRCULAR_ARC','POINT'} or obj['color'] not in PALETTE_NAMES:raise ValueError('INVALID_COLOR:'+str(obj.get('id')))
            if obj['kind']=='FUNCTION_GRAPH' and obj.get('curveStyle')=='ACCENT':raise ValueError('INVALID_COLOR:'+str(obj.get('id')))
            if obj['kind']=='ANGLE_MARK' and 'emphasisGroup' in obj:raise ValueError('INVALID_COLOR:'+str(obj.get('id')))
            if obj['kind']=='SEGMENT' and any(key in obj for key in ('guide','dash','arrow','emphasis')):raise ValueError('INVALID_COLOR:'+str(obj.get('id')))
        # fillColor: the sector fill colour of an angle mark, a role of its own next to `color` (the arc colour); a palette name, and only a SECTOR style angle has a sector to fill
        if 'fillColor' in obj:
            if obj['kind']!='ANGLE_MARK' or obj['fillColor'] not in PALETTE_NAMES or obj.get('style','SECTOR')!='SECTOR' or 'emphasisGroup' in obj or obj.get('straight'):raise ValueError('INVALID_COLOR:'+str(obj.get('id')))
        # curveWeight (G18a): BOLD draws a graph's curve heavier than the others (a function the question singles out); only a FUNCTION_GRAPH carries it
        if 'curveWeight' in obj and (obj['kind']!='FUNCTION_GRAPH' or obj['curveWeight']!='BOLD'):raise ValueError('INVALID_CURVE_WEIGHT:'+str(obj.get('id')))
        # A plane mark label is plain TEXT or math; a unit (cm, m, mm) follows a math label of an expression label, a circular arc or a trace only.
        if 'unit' in obj:
            if obj['kind'] not in {'EQUATION_LABEL','CIRCULAR_ARC','TRACE_ARC','DIMENSION_LINE','PATH_LABEL'}:raise ValueError('UNKNOWN_OR_MISSING_COMPONENT_FIELD')
            if obj['unit'] not in PLANE_LABEL_UNITS:raise ValueError('MARK_UNIT_INVALID:'+str(obj.get('id')))
            if obj['kind']!='EQUATION_LABEL' and obj.get('labelText') is None:raise ValueError('MARK_UNIT_REQUIRES_LABEL:'+str(obj.get('id')))
            if obj.get('labelKind','DEGREE' if obj['kind']=='CIRCULAR_ARC' else 'MATH')!='MATH':raise ValueError('MARK_UNIT_REQUIRES_MATH_LABEL:'+str(obj.get('id')))
        if 'labelKind' in obj and obj['kind'] in {'EQUATION_LABEL','CIRCULAR_ARC','TRACE_ARC','DIMENSION_LINE','PATH_LABEL'}:
            if obj['labelKind'] not in ({'MATH','TEXT'} if obj['kind']!='CIRCULAR_ARC' else {'DEGREE','NAME','MATH','TEXT'}):raise ValueError('MARK_LABEL_KIND_INVALID:'+str(obj.get('id')))
        # A straight angle (angles[].straight) is the half turn between the two rays of a straight line; its semicircle faces one screen side.
        if 'straight' in obj and (obj['kind']!='ANGLE_MARK' or obj['straight'] is not True or obj.get('straightSide') not in {'ABOVE','BELOW','LEFT','RIGHT'} or obj.get('outer')):raise ValueError('INVALID_STRAIGHT_ANGLE')
        if 'straightSide' in obj and obj.get('straight') is not True:raise ValueError('INVALID_STRAIGHT_ANGLE')
        # A free text label (planeMarks.textLabels) is an EQUATION_LABEL that no line owns: freeLabel, and the side or centre `anchor` it stands at.
        if 'freeLabel' in obj and (obj['kind']!='EQUATION_LABEL' or obj['freeLabel'] is not True):raise ValueError('INVALID_FREE_LABEL')
        if 'pointOwned' in obj and (obj.get('freeLabel') is not True or obj['pointOwned'] is not True):raise ValueError('INVALID_FREE_LABEL_POINT_OWNER')
        if 'anchor' in obj and ('freeLabel' not in obj or obj['anchor'] not in {'CENTER','N','NE','E','SE','S','SW','W','NW'}):raise ValueError('INVALID_FREE_LABEL_ANCHOR')
        # lineAt (E31) places a line-owned equation label along the line it names: START, END or a fraction 0..1 from its left (lower) end.
        if 'lineAt' in obj:
            wanted=obj['lineAt']
            if obj['kind']!='EQUATION_LABEL' or obj.get('lineOwned') is not True or isinstance(wanted,bool) or not (wanted in {'START','END'} or (isinstance(wanted,(int,float)) and 0<=wanted<=1)):raise ValueError('INVALID_LINE_LABEL_AT:'+str(obj.get('id')))
        # dash on a LINE (E31, a dashed overlay line) is a flag; on a SEGMENT it keeps its own meaning.
        if 'dash' in obj and obj['kind']=='LINE' and obj['dash'] is not True:raise ValueError('INVALID_LINE_DASH:'+str(obj.get('id')))
        # asymptote on a LINE: a line drawn as an asymptote (thin and dashed like the engine's own asymptote lines); only a dashed line, never with a colour
        if 'asymptote' in obj and (obj['kind']!='LINE' or obj['asymptote'] is not True or obj.get('dash') is not True or 'color' in obj):raise ValueError('INVALID_LINE_ASYMPTOTE:'+str(obj.get('id')))
        if 'dash' in obj and obj['kind']=='CIRCULAR_ARC' and (obj['dash'] is not True or obj.get('highlight') is not True):raise ValueError('INVALID_ARC_DASH:'+str(obj.get('id')))
        # quadrant (E31): the coordinate quadrant 1..4 a QUADRANT object tints and names.
        if 'quadrant' in obj and (obj['kind']!='QUADRANT' or isinstance(obj['quadrant'],bool) or obj['quadrant'] not in {1,2,3,4}):raise ValueError('INVALID_QUADRANT:'+str(obj.get('id')))
        # ringLeader (E31): an unnamed point's coordinate label may take the nearest free sector on a leader from its point as the last resort.
        if 'ringLeader' in obj and ((obj['kind']!='COORDINATE_LABEL' and not (obj['kind']=='EQUATION_LABEL' and isinstance(obj.get('target'),str))) or obj['ringLeader'] is not True):raise ValueError('INVALID_RING_LEADER')
        # leaderOnly (G7c): a curve's name (EQUATION_LABEL tied to a hidden point on the curve) always stands on a visible leader from that point, never beside it.
        if 'leaderOnly' in obj and (obj['kind']!='EQUATION_LABEL' or obj['leaderOnly'] is not True or obj.get('ringLeader') is not True):raise ValueError('INVALID_LEADER_ONLY:'+str(obj.get('id')))
        # lineBarrier (E31): the hidden point's coordinates must not sit beyond a line the point is not on (the label reads as that line's).
        if 'lineBarrier' in obj and (obj['kind']!='COORDINATE_LABEL' or obj['lineBarrier'] is not True or obj.get('ringLeader') is not True):raise ValueError('INVALID_LINE_BARRIER')
        # lineBand (E31): the part [lo,hi] (fractions of the drawn segment, from its first point) a segment's expression label may stand in.
        if 'lineBand' in obj:
            band=obj['lineBand']
            if obj['kind']!='EQUATION_LABEL' or obj.get('lineOwned') is not True or not isinstance(band,list) or len(band)!=2 or any(isinstance(v,bool) or not isinstance(v,(int,float)) for v in band) or not 0<=band[0]<band[1]<=1:raise ValueError('INVALID_LINE_LABEL_BAND:'+str(obj.get('id')))
        # labelPlacement LEADER puts an angle mark's label outside its angle on a leader from its own arc; nothing else carries it.
        if obj['kind']=='DIMENSION_LINE' and 'labelPlacement' in obj and (obj.get('style')!='CURVE' or obj['labelPlacement'] not in ('OUTSIDE','CENTER_GAP')):
            raise ValueError('DIMENSION_LABEL_PLACEMENT_INVALID:'+obj['id'])
        if 'labelPlacement' in obj and obj['kind']!='DIMENSION_LINE' and not ((obj['kind'] in {'ANGLE_MARK','CIRCULAR_ARC'} and obj['labelPlacement']=='LEADER') or (obj['kind']=='FILL_REGION' and obj['labelPlacement'] in {'LEADER','AUTO_LEADER'})):raise ValueError('INVALID_ANGLE_LABEL_PLACEMENT')
        if 'paths' in obj and obj['kind']!='EQUAL_MARK':raise ValueError('UNKNOWN_OR_MISSING_COMPONENT_FIELD')
        if 'markStyle' in obj and (obj['kind']!='EQUAL_MARK' or obj['markStyle']!='CIRCLE' or obj.get('count') not in {1,2} or 'paths' in obj):raise ValueError('EQUAL_MARK_STYLE_INVALID:'+str(obj.get('id')))
        if 'ownership' in obj and (obj['kind']!='EQUATION_LABEL' or obj['ownership']!='NEAREST' or not obj.get('lineOwned')):raise ValueError('SEGMENT_LABEL_OWNERSHIP_INVALID:'+str(obj.get('id')))
        if 'squareSize' in obj and (obj['kind']!='ANGLE_MARK' or isinstance(obj['squareSize'],bool) or not isinstance(obj['squareSize'],(int,float)) or not 8<=obj['squareSize']<=40):raise ValueError('INVALID_SQUARE_SIZE:'+str(obj.get('id')))
        # (G11) arcScale PROPORTIONAL: the arcs of an angle mark grow with the drawn ray length; angleDimension {radiusFactor}: the angle as a dimension arc with an arrowhead at each end
        if 'arcScale' in obj and (obj['kind']!='ANGLE_MARK' or obj['arcScale']!='PROPORTIONAL'):raise ValueError('INVALID_ANGLE_ARC_SCALE:'+str(obj.get('id')))
        if 'angleDimension' in obj:
            dim=obj['angleDimension']
            if (obj['kind']!='ANGLE_MARK' or not isinstance(dim,dict) or set(dim)-{'radiusFactor'} or obj.get('straight') or obj.get('outer')
                or ('radiusFactor' in dim and (isinstance(dim['radiusFactor'],bool) or not isinstance(dim['radiusFactor'],(int,float)) or not 0.6<=dim['radiusFactor']<=1.5))):raise ValueError('INVALID_ANGLE_DIMENSION:'+str(obj.get('id')))
        if 'over' in obj and (obj['kind']!='ANGLE_MARK' or not isinstance(obj['over'],list) or not obj['over'] or any(not isinstance(v,str) for v in obj['over'])):raise ValueError('ANGLE_OVER_INVALID:'+str(obj.get('id')))
        if 'pathMark' in obj and (obj['kind']!='EQUAL_MARK' or obj['pathMark'] not in {'TICK','BRACKET'} or 'paths' not in obj):raise ValueError('EQUAL_MARK_PATH_MARK_INVALID:'+str(obj.get('id')))
        # labelWeight MATH (E32) draws a plain-text label in the weight of a math label; labelAt places a region's label at a source coordinate.
        if 'labelWeight' in obj and (obj['labelWeight']!='MATH' or obj.get('labelKind')!='TEXT' or obj['kind'] not in {'FILL_REGION','EQUATION_LABEL','CIRCULAR_ARC','DIMENSION_LINE','PATH_LABEL','TRACE_ARC'}):raise ValueError('INVALID_LABEL_WEIGHT:'+str(obj.get('id')))
        if obj['kind']=='FILL_REGION' and 'labelAt' in obj and (not isinstance(obj['labelAt'],list) or len(obj['labelAt'])!=2 or any(isinstance(v,bool) or not isinstance(v,(int,float)) or not math.isfinite(v) for v in obj['labelAt'])):raise ValueError('REGION_LABEL_AT_INVALID:'+str(obj.get('id')))
        # A first layout direction for a label at its point (the layout still tries the other directions).
        if 'preferred' in obj and ((obj['kind'] not in {'POINT_NAME','COORDINATE_LABEL'} and not (obj['kind']=='EQUATION_LABEL' and obj.get('lineOwned') is True)) or obj['preferred'] not in {'N','NE','E','SE','S','SW','W','NW'}):raise ValueError('INVALID_LABEL_PREFERRED_DIRECTION')
        if 'priority' in obj and (isinstance(obj['priority'],bool) or not isinstance(obj['priority'],int) or not 0<=obj['priority']<=4):raise ValueError('INVALID_PRIORITY')
        if 'refs' in obj and (not isinstance(obj['refs'],list) or not all(isinstance(v,str) for v in obj['refs'])):raise ValueError('INVALID_REFS')
        for key in ('math','allowSuppress'):
            if key in obj and not isinstance(obj[key],bool):raise ValueError('INVALID_COMPONENT_FLAG')
        oid=obj.get('id'); kind=obj['kind']
        if not isinstance(oid,str) or not oid or not all(c.isalnum() or c in '_-' for c in oid):
            raise ValueError('INVALID_OBJECT_ID')
        if oid in objects: raise ValueError('DUPLICATE_OBJECT_ID:'+oid)
        objects[oid]=obj
        if kind=='POINT': geometry[oid]=point(obj['at'])
        elif kind in {'LINE','AUXILIARY_LINE'}: geometry[oid]=Line(*obj['coefficients'])
        elif kind=='CIRCLE': geometry[oid]=Circle(obj['center'],obj['radius'])
        elif kind in {'SEGMENT','LEADER_LINE'}:
            p,q=point(obj['from']),point(obj['to'])
            if p==q: raise ValueError('DEGENERATE_SEGMENT')
            geometry[oid]=(p,q)
        elif kind=='FUNCTION_GRAPH':
            if not isinstance(obj.get('expression'),str): raise ValueError('EXPRESSION_REQUIRED')
            lo,hi=point(obj['domain'])
            if lo>=hi: raise ValueError('INVALID_DOMAIN')
            if 'branch' in obj and obj['branch'] not in {'LEFT','RIGHT'} and not re.fullmatch(r'(?:G_)?PIECE_(?:[1-9]|1[0-2])',str(obj['branch'])) and not re.fullmatch(r'REF_[A-Za-z][A-Za-z0-9]{0,7}(?:_[1-4])?',str(obj['branch'])):raise ValueError('INVALID_GRAPH_BRANCH_TAG')
        elif kind in {'EQUATION_LABEL','GRAPH_ANNOTATION','CONDITION_BOX'}:
            point(obj['at'])
            if kind=='CONDITION_BOX':
                if not obj.get('lines') or not all(isinstance(v,str) or (isinstance(v,dict) and isinstance(v.get('text'),str) and isinstance(v.get('math',False),bool) and not set(v)-{'text','math'}) for v in obj['lines']):
                    raise ValueError('CONDITION_LINES_REQUIRED')
            elif not isinstance(obj.get('text'),str): raise ValueError('LABEL_TEXT_REQUIRED')
    for obj in spec['objects']:
        if obj['kind'] != 'TRACE_ARC': continue
        # A construction trace: thin compass arcs of one radius around the intersections the plan says they produce.
        center_id=obj['centerPoint']
        if objects.get(center_id,{}).get('kind')!='POINT':raise ValueError('TRACE_ARC_POINT_REFS_REQUIRED:'+obj['id'])
        has_point='radiusPoint' in obj;has_segment='radiusSegment' in obj
        if has_point==has_segment:raise ValueError('TRACE_ARC_RADIUS_REQUIRED:'+obj['id'])
        through=obj.get('through')
        if not isinstance(through,list) or not 1<=len(through)<=8 or any(objects.get(pid,{}).get('kind')!='POINT' for pid in through):
            raise ValueError('TRACE_ARC_POINT_REFS_REQUIRED:'+obj['id'])
        if len(set(through))!=len(through) or center_id in through:raise ValueError('TRACE_TARGETS_DEGENERATE:'+obj['id'])
        center=geometry[center_id]
        if has_point:
            pid=obj['radiusPoint']
            if objects.get(pid,{}).get('kind')!='POINT' or pid==center_id:raise ValueError('TRACE_ARC_RADIUS_REQUIRED:'+obj['id'])
            radius=math.dist(center,geometry[pid])
        else:
            sid=obj['radiusSegment']
            if objects.get(sid,{}).get('kind')!='SEGMENT':raise ValueError('TRACE_ARC_RADIUS_REQUIRED:'+obj['id'])
            radius=math.dist(*geometry[sid])
        if radius<=0:raise ValueError('TRACE_ARC_RADIUS_REQUIRED:'+obj['id'])
        span=obj.get('spanDeg',24)
        if isinstance(span,bool) or not isinstance(span,(int,float)) or not math.isfinite(span) or not 2<=span<=120:
            raise ValueError('TRACE_SPAN_INVALID:'+obj['id'])
        rows=[]
        for pid in through:
            target=geometry[pid];distance=math.dist(center,target)
            if abs(distance-radius)>1e-6*max(1,radius):raise ValueError('TRACE_TARGET_NOT_ON_ARC:'+pid)
            rows.append((pid,target,math.atan2(target[1]-center[1],target[0]-center[0])))
        # span JOIN: one continuous arc covering every stated intersection (the smallest arc of the circle that holds them) with spanDeg/2 past each end.
        join=None
        if obj.get('span') not in (None,'JOIN'):raise ValueError('TRACE_SPAN_INVALID:'+obj['id'])
        if obj.get('span')=='JOIN' and len(rows)>1:
            angles=sorted(angle%(2*math.pi) for _pid,_target,angle in rows)
            gaps=[(angles[(i+1)%len(angles)]-angles[i])%(2*math.pi) or 2*math.pi for i in range(len(angles))]
            largest=max(range(len(gaps)),key=lambda i:gaps[i])
            pad=math.radians(span)/2
            sweep=2*math.pi-gaps[largest]+2*pad
            if math.degrees(sweep)>300.0:raise ValueError('TRACE_JOIN_TOO_WIDE:'+obj['id'])
            join={'start':angles[(largest+1)%len(angles)]-pad,'sweep':sweep}
        label_at=obj.get('labelAt')
        if label_at is not None:
            if not (label_at in {'START','MID','END'} or (isinstance(label_at,(int,float)) and not isinstance(label_at,bool) and math.isfinite(label_at))):raise ValueError('TRACE_LABEL_AT_INVALID:'+obj['id'])
            if obj.get('labelText') is None:raise ValueError('TRACE_LABEL_AT_NEEDS_LABEL:'+obj['id'])
        geometry[obj['id']]={'center':center,'radius':radius,'through':rows,'spanDeg':float(span),'join':join}
        relations.append({'id':obj['id'],'kind':'TRACE_ARC','status':'PASS','observed':radius})
    for obj in spec['objects']:
        if obj['kind'] != 'DIMENSION_LINE': continue
        # A dimension line: a length written between two displayed points on a line parallel to them, on one side, with a bar/arrow/brace style.
        refs=obj['refs']
        if len(refs)!=2 or len(set(refs))!=2 or any(objects.get(ref,{}).get('kind')!='POINT' for ref in refs):raise ValueError('DIMENSION_POINT_REFS_REQUIRED:'+obj['id'])
        if obj['side'] not in {'ABOVE','BELOW','LEFT','RIGHT'}:raise ValueError('DIMENSION_SIDE_INVALID:'+obj['id'])
        if obj.get('style','BAR') not in {'BAR','ARROW','BRACE','INLINE','CURVE'}:raise ValueError('DIMENSION_STYLE_INVALID:'+obj['id'])
        if obj.get('style')=='CURVE' and 'extension' in obj:raise ValueError('DIMENSION_CURVE_FIELD_INVALID:'+obj['id'])
        offset=obj.get('offset',1)
        if isinstance(offset,bool) or not isinstance(offset,int) or not 1<=offset<=3:raise ValueError('DIMENSION_OFFSET_INVALID:'+obj['id'])
        # E32: extension NONE draws no extension lines; offsetPx (8..120) is the distance of the first tier; style INLINE stands on the segment itself and takes neither
        if obj.get('extension','FULL') not in {'FULL','NONE'}:raise ValueError('DIMENSION_EXTENSION_INVALID:'+obj['id'])
        if 'autoOffset' in obj and obj['autoOffset'] is not True:raise ValueError('DIMENSION_OFFSET_INVALID:'+obj['id'])
        if 'offsetPx' in obj and (isinstance(obj['offsetPx'],bool) or not isinstance(obj['offsetPx'],(int,float)) or not 8<=obj['offsetPx']<=120):raise ValueError('DIMENSION_OFFSET_PX_INVALID:'+obj['id'])
        if obj.get('style')=='INLINE' and ('offsetPx' in obj or 'extension' in obj or offset!=1):raise ValueError('DIMENSION_INLINE_FIELD_INVALID:'+obj['id'])
        text=obj.get('labelText')
        if not isinstance(text,str) or not text.strip() or len(text)>40:raise ValueError('DIMENSION_LABEL_REQUIRED:'+obj['id'])
        p,q=geometry[refs[0]],geometry[refs[1]]
        if math.dist(p,q)<=1e-9:raise ValueError('DIMENSION_POINTS_COINCIDE:'+obj['id'])
        geometry[obj['id']]={'from':p,'to':q}
        relations.append({'id':obj['id'],'kind':'DIMENSION_LINE','status':'PASS','observed':math.dist(p,q)})
    for obj in spec['objects']:
        if obj['kind'] != 'PATH_LABEL': continue
        # A path total-length label: three or more displayed points joined by drawn segments (one per consecutive pair), one label for the whole length.
        refs=obj['refs'];sids=obj.get('segments')
        if 'closed' in obj and obj['closed'] is not True:raise ValueError('PATH_LABEL_CLOSED_INVALID:'+obj['id'])
        closed=obj.get('closed') is True;ring=refs+refs[:1] if closed else refs      # closed: the perimeter, the last point joins back to the first
        if not 3<=len(refs)<=8 or len(set(refs))!=len(refs) or any(objects.get(ref,{}).get('kind')!='POINT' for ref in refs):raise ValueError('PATH_LABEL_POINTS_INVALID:'+obj['id'])
        if not isinstance(sids,list) or len(sids)!=len(ring)-1 or any(objects.get(sid,{}).get('kind')!='SEGMENT' for sid in sids):raise ValueError('PATH_LABEL_SEGMENT_NOT_DRAWN:'+obj['id'])
        for a,b,sid in zip(ring,ring[1:],sids):
            ends=geometry[sid]
            if not ({tuple(ends[0]),tuple(ends[1])}=={tuple(geometry[a]),tuple(geometry[b])}):raise ValueError('PATH_LABEL_SEGMENT_NOT_DRAWN:'+obj['id']+':'+a+'-'+b)
        text=obj.get('labelText')
        if not isinstance(text,str) or not text.strip() or len(text)>40:raise ValueError('PATH_LABEL_LABEL_REQUIRED:'+obj['id'])
        geometry[obj['id']]={'points':[geometry[ref] for ref in ring]}
        relations.append({'id':obj['id'],'kind':'PATH_LABEL','status':'PASS','observed':sum(math.dist(geometry[a],geometry[b]) for a,b in zip(ring,ring[1:]))})
    for obj in spec['objects']:
        if obj['kind'] != 'CIRCULAR_ARC': continue
        refs=(obj['centerPoint'],obj['startPoint'],obj['endPoint'])
        if len(set(refs)) != 3 or any(objects.get(ref,{}).get('kind') != 'POINT' for ref in refs):
            raise ValueError('CIRCULAR_ARC_POINT_REFS_REQUIRED:'+obj['id'])
        arc=CircularArc(geometry[refs[0]],geometry[refs[1]],geometry[refs[2]],obj['sweep'])
        geometry[obj['id']]=arc
        relations.append({'id':obj['id'],'kind':'CIRCULAR_ARC','status':'PASS','observed':arc.degrees})
    for obj in spec['objects']:
        if obj['kind'] != 'FILL_REGION': continue
        # A region is closed chains of straight edges and circular arcs between displayed points (even-odd fill: shapes minus holes).
        loops=obj['loops']
        if obj['fill'] not in {'LIGHT','MEDIUM',*PALETTE_NAMES}: raise ValueError('REGION_FILL_UNSUPPORTED:'+obj['id'])
        # pattern HATCH paints real diagonal strokes clipped to this even-odd area: the source says 빗금친.
        if obj.get('pattern') not in (None,'HATCH'): raise ValueError('REGION_PATTERN_UNSUPPORTED:'+obj['id'])
        if obj.get('labelKind','MATH') not in {'MATH','TEXT'}: raise ValueError('REGION_FIELD_INVALID:labelKind:'+obj['id'])
        if 'labelKind' in obj and 'labelText' not in obj: raise ValueError('REGION_FIELD_INVALID:labelKind:'+obj['id'])
        if not isinstance(loops,list) or not loops: raise ValueError('REGION_BOUNDARY_UNKNOWN:'+obj['id'])
        for loop in loops:
            if not isinstance(loop,dict) or set(loop)!={'start','steps'} or not isinstance(loop['steps'],list) or len(loop['steps'])<1:
                raise ValueError('REGION_BOUNDARY_UNKNOWN:'+obj['id'])
            names=[loop['start']]+[step.get('to') for step in loop['steps']]
            if any(objects.get(name,{}).get('kind')!='POINT' for name in names): raise ValueError('REGION_BOUNDARY_UNKNOWN:'+obj['id'])
            if names[-1]!=names[0]: raise ValueError('REGION_NOT_CLOSED:'+obj['id'])
            for before,step in zip(names,loop['steps']):
                if set(step)-{'to','arc','via'}: raise ValueError('REGION_BOUNDARY_UNKNOWN:'+obj['id'])
                if 'via' in step:
                    via=step['via']
                    if step.get('arc') is not None or not isinstance(via,list) or not via or len(via)>400 or any(not isinstance(v,list) or len(v)!=2 or any(isinstance(c,bool) or not isinstance(c,(int,float)) or not math.isfinite(c) for c in v) for v in via):raise ValueError('REGION_BOUNDARY_UNKNOWN:'+obj['id'])
                arc=step.get('arc')
                full=isinstance(arc,dict) and arc.get('full') is True
                if before==step['to'] and not full: raise ValueError('REGION_DEGENERATE_EDGE:'+obj['id'])
                if arc is None: continue
                if set(arc)-{'center','sweep','full'} or not {'center','sweep'}<=set(arc) or arc['sweep'] not in {'CCW','CW'} or objects.get(arc['center'],{}).get('kind')!='POINT' or (full and before!=step['to']):
                    raise ValueError('REGION_BOUNDARY_UNKNOWN:'+obj['id'])
                c=geometry[arc['center']];r=math.dist(geometry[before],c)
                if r<=0 or abs(math.dist(geometry[step['to']],c)-r)>1e-6*max(1,r): raise ValueError('REGION_ARC_ENDPOINT_NOT_ON_CIRCLE:'+obj['id'])
        geometry[obj['id']]={'loops':loops}
        relations.append({'id':obj['id'],'kind':'FILL_REGION','status':'PASS','observed':len(loops)})
    for obj in spec['objects']:
        if obj['kind'] != 'POLYGON': continue
        # A simple closed polygon of displayed points (a triangle OAB, a trapezoid of two chords): its own outline, optionally filled.
        refs=obj['refs']
        if len(refs)<3 or len(set(refs))!=len(refs) or any(objects.get(ref,{}).get('kind')!='POINT' for ref in refs): raise ValueError('POLYGON_POINT_REFS_REQUIRED:'+obj['id'])
        if 'fill' in obj and obj['fill'] not in {'LIGHT','MEDIUM','NONE',*PALETTE_NAMES}: raise ValueError('REGION_FILL_UNSUPPORTED:'+obj['id'])   # (G12-2) a palette colour too
        geometry[obj['id']]=[geometry[ref] for ref in refs]
        relations.append({'id':obj['id'],'kind':'POLYGON','status':'PASS','observed':len(refs)})
    for obj in spec['objects']:
        if obj['kind'] != 'GRAPH_REGION': continue
        # A graph region is a band between two sampled function boundaries over [lo,hi]: each side is rows of {expression, domain} that
        # exactly cover the interval in order (the engine samples those expressions; the boundary is the drawn curve itself).
        if obj['fill'] not in {'LIGHT','MEDIUM',*PALETTE_NAMES}: raise ValueError('GRAPH_REGION_FILL_UNSUPPORTED:'+obj['id'])
        lo,hi=point(obj['domain'])
        if not lo<hi: raise ValueError('GRAPH_REGION_DOMAIN_INVALID:'+obj['id'])
        if 'windowClosed' in obj and obj['windowClosed'] is not True: raise ValueError('GRAPH_REGION_FIELD_INVALID:'+obj['id'])   # windowClosed: the fill is closed along the window edge where a boundary leaves the window (engine.py)
        for side in ('upper','lower'):
            rows=obj[side]
            if not isinstance(rows,list) or not rows: raise ValueError('GRAPH_REGION_BOUNDARY_UNKNOWN:'+obj['id'])
            cursor=lo
            for row in rows:
                if not isinstance(row,dict) or not {'expression','domain'}<=set(row)<={'expression','domain','criticalX'} or not isinstance(row.get('expression'),str) or not row['expression'].strip() or not isinstance(row.get('criticalX',[]),list):
                    raise ValueError('GRAPH_REGION_BOUNDARY_UNKNOWN:'+obj['id'])
                a,b=point(row['domain'])
                if not a<b or a>cursor+1e-9 or b>hi+1e-9: raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED:'+obj['id'])
                cursor=b
            if cursor<hi-1e-9: raise ValueError('GRAPH_REGION_BOUNDARY_UNDEFINED:'+obj['id'])
        if obj.get('labelText') is not None and (not isinstance(obj['labelText'],str) or not obj['labelText'].strip() or len(obj['labelText'])>40):
            raise ValueError('GRAPH_REGION_LABEL_INVALID:'+obj['id'])
        geometry[obj['id']]={'upper':obj['upper'],'lower':obj['lower'],'domain':list(obj['domain'])}
        relations.append({'id':obj['id'],'kind':'GRAPH_REGION','status':'PASS','observed':len(obj['upper'])+len(obj['lower'])})
    for obj in spec['objects']:
        kind=obj['kind']; refs=obj.get('refs',[])
        if any(ref not in objects for ref in refs): raise ValueError('UNKNOWN_REF')
        if kind == 'CIRCULAR_ARC': continue
        if kind in {'POINT_NAME','COORDINATE_LABEL'}:
            if obj.get('target') not in geometry or objects[obj['target']]['kind']!='POINT': raise ValueError('POINT_TARGET_REQUIRED')
            if kind=='POINT_NAME' and not isinstance(obj.get('text'),str): raise ValueError('POINT_NAME_REQUIRED')
            if kind=='COORDINATE_LABEL' and ('exact' not in obj or len(obj['exact'])!=2): raise ValueError('EXACT_COORDINATES_REQUIRED')
        if kind not in RELATIONS: continue
        ok=False; observed=None
        try:
            if kind in {'PARALLEL','PERPENDICULAR','PERPENDICULAR_MARK'}:
                if len(refs)!=2 or not all(isinstance(geometry.get(r),Line) for r in refs): raise ValueError('LINE_REFS_REQUIRED')
                l,m=(geometry[r] for r in refs)
                ok=(parallel_check if kind=='PARALLEL' else perpendicular_check)(l,m)
                if kind=='PERPENDICULAR_MARK':
                    observed=line_intersection(l,m)
                    ok=ok and parity(point(obj['at']),observed)
            elif kind=='INTERSECTION':
                if len(refs)!=2 or not all(isinstance(geometry.get(r),Line) for r in refs): raise ValueError('LINE_REFS_REQUIRED')
                observed=line_intersection(*(geometry[r] for r in refs))
                ok=objects.get(obj.get('target'),{}).get('kind')=='POINT' and parity(observed,geometry[obj['target']])
            elif kind=='TANGENT':
                if len(refs)!=2: raise ValueError('TANGENT_REFS_REQUIRED')
                l,c=(geometry.get(r) for r in refs)
                if not isinstance(l,Line): raise ValueError('LINE_TANGENT_REF_REQUIRED')
                observed=point(obj['at'])
                if isinstance(c,Circle):ok=tangent_check(c,l,observed)
                elif objects[refs[1]]['kind']=='FUNCTION_GRAPH':
                    from .math_expression import parse
                    from .differential import value_derivative
                    graph=objects[refs[1]];y,d=value_derivative(parse(graph['expression']),observed[0])
                    ok=math.isfinite(y) and math.isfinite(d) and graph['domain'][0]<=observed[0]<=graph['domain'][1] and parity(y,observed[1]) and point_on_line(observed,l) and abs(l.a+l.b*d)<=1e-9
                else:raise ValueError('UNSUPPORTED_TANGENCY')
            elif kind=='LENGTH_LABEL':
                if len(refs)!=1 or objects[refs[0]]['kind']!='SEGMENT': raise ValueError('SEGMENT_REF_REQUIRED')
                observed=math.dist(*geometry[refs[0]])
                ok=parity(observed,finite(obj['value']))
                point(obj['at'])
            elif kind=='ANGLE_MARK':
                if len(refs)!=3 or any(objects[r]['kind']!='POINT' for r in refs): raise ValueError('ANGLE_POINT_REFS_REQUIRED')
                a,v,b=(geometry[r] for r in refs)
                u=(a[0]-v[0],a[1]-v[1]); w=(b[0]-v[0],b[1]-v[1])
                if math.hypot(*u)==0 or math.hypot(*w)==0: raise ValueError('DEGENERATE_ANGLE')
                observed=math.degrees(math.acos(max(-1,min(1,(u[0]*w[0]+u[1]*w[1])/(math.hypot(*u)*math.hypot(*w))))))
                if obj.get('outer') is True:observed=360-observed
                ok=(abs(observed-180)<=0.5 and parity(180.0,finite(obj['value']))) if obj.get('straight') is True else parity(observed,finite(obj['value']))
            elif kind in {'EQUAL_MARK','PARALLEL_MARK'}:
                # parallel marks may stand on displayed lines (E31: parallels[].lines) instead of segments, never on a mix; equal marks need segments
                allowed={'SEGMENT'} if kind=='EQUAL_MARK' else {'SEGMENT'} if all(objects[r]['kind']=='SEGMENT' for r in refs) else {'LINE'}
                if len(refs)<2 or len(set(refs))!=len(refs) or any(objects[r]['kind'] not in allowed for r in refs):raise ValueError('SEGMENT_REFS_REQUIRED')
                if isinstance(obj.get('count'),bool) or not isinstance(obj.get('count'),int) or not 1<=obj['count']<=(3 if kind=='EQUAL_MARK' else 2):raise ValueError('MARK_COUNT_INVALID')
                if kind=='EQUAL_MARK':
                    # E32: an entry may stand for a whole path of drawn segments (paths[ref] = the piece ids, first = ref): its length is the pieces' total
                    paths=obj.get('paths',{})
                    if not isinstance(paths,dict) or any(key not in refs or not isinstance(value,list) or len(value)<2 or value[0]!=key or len(set(value))!=len(value) or any(objects.get(s,{}).get('kind')!='SEGMENT' for s in value) for key,value in paths.items()):raise ValueError('EQUAL_MARK_PATH_INVALID:'+obj['id'])
                    lengths=[sum(math.dist(*geometry[s]) for s in paths.get(r,[r])) for r in refs];observed=lengths
                    ok=all(abs(length-lengths[0])<=1e-6*max(1,lengths[0]) for length in lengths)
                    if not ok:raise ValueError('EQUAL_MARK_LENGTH_MISMATCH:'+obj['id'])
                else:
                    def unit(r):
                        if objects[r]['kind']=='LINE':
                            line=geometry[r];n=math.hypot(line.a,line.b);return (line.b/n,-line.a/n)
                        p,q=geometry[r];n=math.dist(p,q);return ((q[0]-p[0])/n,(q[1]-p[1])/n)
                    units=[unit(r) for r in refs];observed=[abs(u[0]*units[0][1]-u[1]*units[0][0]) for u in units]
                    ok=all(value<=math.sin(math.radians(0.5)) for value in observed)
                    if not ok:raise ValueError('PARALLEL_MARK_NOT_PARALLEL:'+obj['id'])
        except (KeyError,TypeError,ValueError) as exc:
            if str(exc).startswith(('EQUAL_MARK_LENGTH_MISMATCH','PARALLEL_MARK_NOT_PARALLEL','EQUAL_MARK_PATH_INVALID')):raise
            raise ValueError('UNVERIFIED_SEMANTIC_MARK:'+obj['id']) from exc
        if not ok: raise ValueError('UNVERIFIED_SEMANTIC_MARK:'+obj['id'])
        relations.append({'id':obj['id'],'kind':kind,'status':'PASS','observed':observed})
    return {'spec':deepcopy(spec),'geometry':geometry,'relations':relations,'semanticStatus':'PASS'}
