"""Pure STANDARD builder and candidate-only CLI orchestration."""
import argparse
import hashlib
import html
import re
import json
import math
import xml.etree.ElementTree as ET
from fractions import Fraction
from pathlib import Path
from . import ENGINE_VERSION
from .palette import PALETTE,COLORED_SEGMENT_WIDTH
from .semantic_model import validate
from .geometry_model import Circle,CircularArc,Line,clip_line,finite
from .math_expression import parse as _parse_expression,evaluate as _evaluate_expression,parse_list as _parse_list
OPEN_POINT_STROKE_WIDTH=1.8   # a hollow overlay point (markerState OPEN): the ring is heavier than a filled dot's 0.8 outline so it reads as a circle on a phone

AXIS_FOLD_AXIS_GAP_PX=12.0   # a folded axis and the other axis never touch: the other one ends this far short (observer: axis_fold_audit)

def _exact_float(text):
    """The float of an exact value string: a rational 'a/b' or an expression with sqrt (the surd endpoint of a quadratic's source interval)."""
    try:return float(Fraction(text))
    except (ValueError,ZeroDivisionError):return float(_evaluate_expression(_parse_expression(text),{}))
from .viewport import for_spec
from .function_sampling import sample
from .math_expression import Expr,parse,serialize,evaluate,exact_coordinate
from .label_layout import Box,layout,apply_label_hints,approximate_size,DIRECTIONS,point_segment_distance,segment_segment_distance,measured_tick_ink
from .svg_composer import compose,num as _num
from .style_tokens import load
from .config import resolve_output

ROOT=Path(__file__).resolve().parents[4]

def canonical(value):return json.dumps(value,ensure_ascii=False,sort_keys=True,separators=(',',':'),allow_nan=False)
def sha(value):return hashlib.sha256(value.encode('utf-8')).hexdigest()

def weighted(label,obj):
    """labelWeight MATH (E32): a plain-text mark label is drawn in the weight of a math label (the typesetter strokes its outline); every other label is left as it is."""
    if obj.get('labelWeight')=='MATH' and label.get('math') is False:label['weight']='MATH'
    return label

AXIS_TITLE_MATH_PATTERN=re.compile(r"[A-Za-z0-9 ()/.,-]{1,10}")
AXIS_TITLE_UNIT_PATTERN=re.compile(r"(.*?)\s*\((km/h|m/s|km|cm|mm|kg|min|mL|m|g|s|h|L)\)")
def axis_title_tex(title):
    """(EXT-20261109-b) One font for everything read as math: an axis title without Korean letters (y, g(y), v(t), y(km)) is typeset as math like the ticks,
    coordinates and curve names beside it; a title with Korean letters stays plain text. A unit in brackets stands upright. None = plain text."""
    if re.search('[가-힣]',title) or AXIS_TITLE_MATH_PATTERN.fullmatch(title) is None:return None
    from .math_expression import parse,serialize
    unit=AXIS_TITLE_UNIT_PATTERN.fullmatch(title)
    if unit is not None and unit.group(1):return serialize(parse(unit.group(1)),'tex')+'(\\mathrm{'+unit.group(2)+'})'
    return serialize(parse(title),'tex')

AXIS_TITLE_MIXED_PATTERN=re.compile(r"([A-Za-z][A-Za-z0-9]{0,2})\s*([(\[]?[가-힣][가-힣 ()·%]*)")
def axis_title_parts(title):
    """(EXT-20261109-d) An axis title that is a variable followed by Korean (x(분), t(초), x축) is one label of two parts on one baseline: the variable in the math face,
    the Korean in the text face. None = not that shape (a pure Korean title stays text, a pure Latin one is math)."""
    hit=AXIS_TITLE_MIXED_PATTERN.fullmatch(title)
    if hit is None:return None
    return [{'kind':'MATH','tex':hit.group(1)},{'kind':'TEXT','text':hit.group(2)}]

def mark_label(label_id,target,text,label_kind,at,extra,unit=None):
    """A label for a mark: 'DEGREE' = the expression followed by the degree sign (40 -> 40°, x -> x°), 'NAME' = the angle written by its letters (ABC -> ∠ABC), 'MATH' = the expression as it stands (a symbol such as theta names the angle;
    with `unit` the unit follows it: 3cm, x cm), 'TEXT' = plain Korean text in the text font, never parsed as math (a name such as ㉠ or 호 AB)."""
    tokens=load()
    if unit is not None and label_kind!='MATH':raise ValueError('MARK_UNIT_REQUIRES_MATH_LABEL')
    if label_kind=='TEXT':
        return {'id':label_id,'kind':'EQUATION_LABEL','target':target,'text':text,'layoutText':text,'math':False,'bindText':True,'font':tokens['mathLabel'],'priority':0,'at':list(at),'allowSuppress':False,**extra}
    if label_kind=='NAME':
        # One capital letter (the angle A written as the letter alone) or up to four letters/digits (ABC -> the angle ABC).
        if not re.fullmatch(r'[A-Z][A-Z0-9]{0,3}',text):raise ValueError('ANGLE_LABEL_NAME_INVALID')
        plain='∠'+text;markup=html.escape(plain);tex='\\angle '+text
    elif label_kind in ('DEGREE','MATH'):
        tree=Expr('degree','',(parse(text),)) if label_kind=='DEGREE' else parse(text)
        if unit is not None:tree=Expr('quantity',unit,(tree,))
        plain=serialize(tree,'plain');markup=serialize(tree,'svg');tex=serialize(tree,'tex')
    else:raise ValueError('ANGLE_LABEL_KIND_INVALID')
    label={'id':label_id,'kind':'EQUATION_LABEL','target':target,'text':plain,'markup':markup,'tex':tex,'math':True,'sourceMath':text,'font':tokens['mathLabel'],'priority':0,'at':list(at),'allowSuppress':False,**extra}
    if unit is not None:label['bindText']=True
    label['layoutText']=''.join(ET.fromstring('<text>'+markup+'</text>').itertext())
    return label

def _sample_graph_boundary(rows,vp):
    """Screen points of one region boundary: each exact row is sampled on its own interval (the same sampler the curve is drawn with), and the
    rows are joined left to right. A boundary that leaves its declared rows is refused, never silently bridged."""
    points=[]
    for row in rows:
        result=sample(row['expression'],row['domain'],vp,critical_x=list(row.get('criticalX') or []))   # (G18c) a row may name the x values a curve bends at (a square root's start, an |f| corner)
        if len(result['branches'])!=1 or not result['branches'][0]:raise ValueError('GRAPH_REGION_BOUNDARY_SAMPLING_FAILED')
        pts=[vp.screen(value) for value in result['branches'][0]]
        if points and pts and abs(points[-1][0]-pts[0][0])<=1e-9:pts=pts[1:]
        points.extend(pts)
    return points

def _close_boundary_at_window(points,left_x,right_x,edge_ys,tolerance=1e-6):
    """A sampled region boundary whose first / last point stops short of the region's own side (left_x / right_x, screen px) because the curve left the window must stop ON the
    window's top or bottom edge (edge_ys); the corner (side x, that edge) is added so the fill follows the edge. Anything else is a sampling failure, never bridged."""
    closed=list(points)
    if closed[0][0]>left_x+tolerance:
        if not any(abs(closed[0][1]-edge)<=tolerance for edge in edge_ys):raise ValueError('GRAPH_REGION_BOUNDARY_SAMPLING_FAILED')
        closed.insert(0,(left_x,closed[0][1]))
    if closed[-1][0]<right_x-tolerance:
        if not any(abs(closed[-1][1]-edge)<=tolerance for edge in edge_ys):raise ValueError('GRAPH_REGION_BOUNDARY_SAMPLING_FAILED')
        closed.append((right_x,closed[-1][1]))
    return closed

REGION_FILLS={'LIGHT':'#e4e7ec','MEDIUM':'#c7ccd5'}
def region_paint(name):
    """The fill fields of a region primitive: the opaque gray of LIGHT / MEDIUM (unchanged), or a palette colour (C1) as its tint colour plus fill-opacity."""
    if name in PALETTE:return {'fill':PALETTE[name]['fill'],'fillOpacity':PALETTE[name]['opacity']}
    return {'fill':REGION_FILLS[name]}
# A light neutral grey, clearly apart from the cooler region fills above, so an angle sector stays distinguishable from a shaded area.
SECTOR_FILL='#d9d9d9'
STRAIGHT_SIDE_VECTORS={'ABOVE':(0,-1),'BELOW':(0,1),'LEFT':(-1,0),'RIGHT':(1,0)}   # screen directions (y points down) a straight angle's semicircle may face
FREE_LABEL_RINGS=(6,12,18)   # px: how far a centred free text label may slide from its stated place (the observer's slack is the largest ring)
FREE_LABEL_GAPS=(8,12,18,26) # px: the gaps a free text label beside a point or in a named direction tries
LINE_AT_NAMED={'START':.08,'END':.92}   # lineAt names: a line label near the left (lower) end / the right (upper) end of the drawn line
LINE_AT_BAND=.25            # the wide search of a lineAt label stays within this fraction of the line round the stated place
BOLD_CURVE_WIDTH=3.2           # curveWeight BOLD on a FUNCTION_GRAPH (G18a): the heavy curve of a figure with several (axisOverlapShape width)
ACCENT_STROKE='#c0392b'      # emphasis ACCENT on a plane figure's segment (the same red as a solid figure's accent edge)
GUIDE_STROKE='#8a8a8a'      # a callout's guide line from the main figure to the pulled-out copy: light grey, dotted (E37)
ANGLE_EMPHASIS_STROKES={1:'#c0392b',2:'#1f5fa8',3:'#2e7d32'}   # emphasisGroup of an angle mark: red, blue, green arcs
# A source that says 빗금친 (hatched) is drawn with real diagonal strokes clipped to the region, not with a second grey:
# up-right diagonals as in the textbook, about 9 px apart, at the thin indicator width.
HATCH_ANGLE=math.radians(-45.0)
HATCH_GAP=9.0
HATCH_MIN_LENGTH=3.0
HATCH_MAX_LINES=400

def _region_hatch_spans(polygons):
    """Straight hatch strokes (screen px) clipped exactly to the even-odd area of the region's own sampled loops.
    The same dense polygons that the fill path uses are intersected with each diagonal, so no clip path is needed and
    the strokes cannot leave the coloured area."""
    if not polygons:return []
    dx,dy=math.cos(HATCH_ANGLE),math.sin(HATCH_ANGLE)
    nx,ny=-dy,dx
    points=[p for poly in polygons for p in poly]
    offsets=[nx*x+ny*y for x,y in points]
    low,high=min(offsets),max(offsets)
    edges=[(poly[i],poly[(i+1)%len(poly)]) for poly in polygons for i in range(len(poly))]
    spans=[]
    first=math.ceil((low+1e-9)/HATCH_GAP)*HATCH_GAP
    offset=first
    while offset<=high-1e-9:
        bx,by=nx*offset,ny*offset
        hits=[]
        for (p,q) in edges:
            ex,ey=q[0]-p[0],q[1]-p[1]
            det=-dx*ey+ex*dy
            if abs(det)<=1e-12:continue
            px,py=p[0]-bx,p[1]-by
            t=(px*(-ey)-(-ex)*py)/det
            s=(dx*py-dy*px)/det
            if -1e-9<=s<=1+1e-9:hits.append(t)
        if len(hits)>=2:
            hits.sort()
            unique=[]
            for value in hits:
                if not unique or abs(value-unique[-1])>1e-6:unique.append(value)
            for start,end in zip(unique[0::2],unique[1::2]):
                length=end-start
                if length<HATCH_MIN_LENGTH:continue
                spans.append(((bx+dx*start,by+dy*start),(bx+dx*end,by+dy*end)))
                if len(spans)>HATCH_MAX_LINES:raise ValueError('REGION_HATCH_TOO_DENSE')
        offset+=HATCH_GAP
    return spans

def _region_label_centres(polygons,obstacles,step=3.0,limit=900,near=None):
    """Interior points of an even-odd region (screen px), widest clearance first (from its boundary and from every stroke inside it): where a label has the most room."""
    edges=[(a,b) for poly in polygons for a,b in zip(poly,poly[1:]+poly[:1])]
    strokes=[]
    for o in obstacles:
        g=o.get('geometry')
        if o.get('kind') in {'point','circle'}:strokes.append(('disc' if o['kind']=='point' else 'ring',g))
        elif g and len(g)>=2 and all(isinstance(p,(list,tuple)) for p in g):strokes.extend(('seg',(a,b)) for a,b in zip(g,g[1:]))
    xs=[p[0] for poly in polygons for p in poly];ys=[p[1] for poly in polygons for p in poly]
    # A long sampled band (a graph region carries one edge per boundary sample) is ranked on a coarse copy of the same closed loops and a
    # grid of at most 4000 points; every centre that survives is then re-checked against the full edge set, so the returned points are interior
    # with their exact clearance and the cost stays bounded.
    coarse=[[poly[0]]+[point for index,point in enumerate(poly) if index%max(1,math.ceil(len(poly)/60))==0]+[poly[-1]] if len(poly)>60 else poly for poly in polygons]
    rank_edges=[(a,b) for poly in coarse for a,b in zip(poly,poly[1:]+poly[:1])]
    def inside(x,y,edge_rows):
        hit=False
        for (ax,ay),(bx,by) in edge_rows:
            if (ay>y)!=(by>y) and x<(bx-ax)*(y-ay)/(by-ay)+ax:hit=not hit
        return hit
    def seg_distance(x,y,a,b):
        (ax,ay),(bx,by)=a,b;dx,dy=bx-ax,by-ay;n=dx*dx+dy*dy
        t=0.0 if n==0 else max(0.0,min(1.0,((x-ax)*dx+(y-ay)*dy)/n))
        return math.hypot(x-ax-t*dx,y-ay-t*dy)
    def clearance(x,y,edge_rows):
        best=min(seg_distance(x,y,a,b) for a,b in edge_rows)
        for kind,g in strokes:
            if kind=='seg':best=min(best,seg_distance(x,y,*g))
            elif kind=='ring':best=min(best,abs(math.hypot(x-g[0],y-g[1])-g[2]))
            else:best=min(best,math.hypot(x-g[0],y-g[1])-g[2])
        return best
    step=max(step,math.sqrt(max((max(xs)-min(xs))*(max(ys)-min(ys)),1.0)/4000))
    def grid(edge_rows):
        found=[]
        x=min(xs)
        while x<=max(xs):
            y=min(ys)
            while y<=max(ys):
                if inside(x,y,edge_rows):found.append((clearance(x,y,edge_rows),x,y))
                y+=step
            x+=step
        return found
    found=grid(rank_edges)
    if not found:found=grid(edges)  # a band thinner than the coarse loop: rank on every edge once
    # near=(x,y,radius): only the interior points within that radius of a stated place, the nearest first (planeMarks.regions[].labelAt)
    if near is not None:found=[row for row in found if math.hypot(row[1]-near[0],row[2]-near[1])<=near[2]]
    found.sort(key=lambda row:-row[0])
    refined=[]
    for _,x,y in (found[:max(limit,120)] if near is None else found):
        if inside(x,y,edges):refined.append((clearance(x,y,edges),x,y))
    refined.sort(key=(lambda row:-row[0]) if near is None else (lambda row:math.hypot(row[1]-near[0],row[2]-near[1])));chosen=[]
    for c,x,y in refined:
        if c<3.0:
            if near is None:break
            continue
        if all(math.hypot(x-px,y-py)>=4.0 for px,py in chosen):chosen.append((x,y))
        if len(chosen)>=limit:break
    return [list(p) for p in chosen]

# ---- region labels on a leader (E32) ------------------------------------------------------------------------------------------------------------------
# planeMarks.regions[].labelPlacement LEADER writes the region's label OUTSIDE the region, tied by a leader that starts on the region's outer boundary (one of the strokes
# that bound it) and runs away from the region. The anchors are boundary points whose outward side (a few px beyond) is not inside the region while the inward side is, spaced
# along every edge and kept off the point dots and the corners; the best anchor is the one with the most free run outward.
REGION_LEADER_SAMPLE_PX=10.0
REGION_LEADER_CORNER_PX=14.0
REGION_LEADER_MARK_PX=14.0      # a leader does not start within this of an equal tick or a parallel arrow (it would read as part of that mark)
REGION_LEADER_PROBE_PX=7.0
REGION_LEADER_GAPS=(20,28,40,56,72,96)
REGION_LEADER_RUN_CAP_PX=140.0
REGION_LABEL_AT_RADIUS_PX=24.0    # labelAt: the label's centre stands within this distance of the stated place

def _inside_even_odd(point,polygons):
    inside=False
    for poly in polygons:
        for (ax,ay),(bx,by) in zip(poly,poly[1:]+poly[:1]):
            if (ay>point[1])!=(by>point[1]) and point[0]<(bx-ax)*(point[1]-ay)/(by-ay)+ax:inside=not inside
    return inside

def _region_leader_anchors(polygons,obstacles,corners,straight_edges=(),avoid=(),limit=60):
    """[{at, normal, run}] boundary points of an even-odd region (screen px) where a leader can leave the region outward, the freest run first."""
    discs=[tuple(o['geometry']) for o in obstacles if o.get('kind')=='point' and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=3]
    strokes=[(a,b) for o in obstacles if o.get('kind') in {'line','curve','auxiliary','axis'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
             for a,b in zip(o['geometry'],o['geometry'][1:])]
    rows=[]
    for poly in polygons:
        count=len(poly)
        for i in range(count):
            a,b=poly[i],poly[(i+1)%count];length=math.dist(a,b)
            if length<1e-6:continue
            tx,ty=(b[0]-a[0])/length,(b[1]-a[1])/length
            steps=max(1,int(length//REGION_LEADER_SAMPLE_PX))
            for k in range(steps):
                t=(k+0.5)/steps;at=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
                normal=None
                for n in ((-ty,tx),(ty,-tx)):
                    probe=(at[0]+n[0]*REGION_LEADER_PROBE_PX,at[1]+n[1]*REGION_LEADER_PROBE_PX)
                    back=(at[0]-n[0]*REGION_LEADER_PROBE_PX,at[1]-n[1]*REGION_LEADER_PROBE_PX)
                    if not _inside_even_odd(probe,polygons) and _inside_even_odd(back,polygons):normal=n;break
                if normal is None:continue
                if any(math.dist(at,(x,y))<r+8.0 for x,y,r in discs) or any(math.dist(at,spot)<REGION_LEADER_MARK_PX for spot in avoid):continue
                # an anchor on a drawn circle stands exactly on it (the chords of the region's dense outline lie a hair inside), leaving along the radius
                for o in obstacles:
                    if o.get('kind')!='circle':continue
                    cx,cy,cr=o['geometry']
                    if abs(math.dist(at,(cx,cy))-cr)<=0.5 and cr>1e-9:
                        radial=((at[0]-cx)/math.dist(at,(cx,cy)),(at[1]-cy)/math.dist(at,(cx,cy)))
                        at=(cx+radial[0]*cr,cy+radial[1]*cr)
                        normal=radial if radial[0]*normal[0]+radial[1]*normal[1]>=0 else (-radial[0],-radial[1])
                        break
                # near a corner of the shape the leader would read as that corner's mark
                if any(math.dist(at,v)<REGION_LEADER_CORNER_PX for v in corners):continue
                run=REGION_LEADER_RUN_CAP_PX
                end=(at[0]+normal[0]*REGION_LEADER_RUN_CAP_PX,at[1]+normal[1]*REGION_LEADER_RUN_CAP_PX)
                for c,d in strokes:
                    if point_segment_distance(at,c,d)<=1e-3:continue
                    ex,ey=end[0]-at[0],end[1]-at[1];sx,sy=d[0]-c[0],d[1]-c[1];den=ex*sy-ey*sx
                    if abs(den)<1e-12:continue
                    u=((c[0]-at[0])*sy-(c[1]-at[1])*sx)/den;w=((c[0]-at[0])*ey-(c[1]-at[1])*ex)/den
                    if 0<u<=1 and 0<=w<=1:run=min(run,u*REGION_LEADER_RUN_CAP_PX)
                rows.append({'at':[at[0],at[1]],'normal':[normal[0],normal[1]],'run':run,'corner':min([math.dist(at,v) for v in corners]+[REGION_LEADER_RUN_CAP_PX]),
                             'straight':any(point_segment_distance(at,c,d)<=0.5 for c,d in straight_edges)})
    # a long free run outward first, and the middle of an edge (far from every corner) before a spot near a vertex, where the leader would read as that vertex's mark
    # (a leader on a straight edge, a radius or a side, reads as the shape's own mark; one on an arc may read as the part of the shape that arc bounds)
    rows.sort(key=lambda row:(-round(min(row['run'],100.0)+0.6*min(row['corner'],100.0)+(60.0 if row['straight'] else 0.0),1),row['at'][1],row['at'][0]))
    chosen=[]
    for row in rows:
        if all(math.dist(row['at'],other['at'])>=REGION_LEADER_SAMPLE_PX for other in chosen):chosen.append(row)
        if len(chosen)>=limit:break
    return chosen

# ---- the dot a region value's leader starts on (a value stands outside its region on a leader that starts INSIDE it) -------------------------------------
# A leader that starts on the boundary of a region reads as the length of the side or radius it touches (40pi on a radius, 24 on a side). The leader of a region value therefore starts on a
# small dot placed well inside the region: far from its boundary and from every stroke or point, and in no other filled region (the layout checks the other regions, it knows them all).
REGION_INNER_CLEAR_PX=9.0       # least distance from the dot to the region's own boundary and to any other filled region's boundary
REGION_INNER_STROKE_PX=7.0      # least distance from the dot to a drawn line, curve or circle
REGION_INNER_POINT_PX=8.0       # least distance from the dot's edge to a drawn point
REGION_INNER_GRID_PX=4.0
REGION_INNER_SPACING_PX=12.0
REGION_INNER_FIRST=30            # the roomiest spots tried first
NEAR_POINT_STRETCH_PX=14.0     # a value label f(a)=b keeps to the stretch of its curve within this many px of the point (a,f(a))
REGION_INNER_MORE=300            # further spots (same order, still 12 px apart) tried only when none of the first ones lets the leader out: a piece of a region cut by strokes has no spot among the roomiest

REGION_CIRCLE_TOUCH_PX=1.5      # a circle touching the region's boundary (an incircle) still lies inside it; a region whose boundary follows the circle all round IS that circle

def _circles_inside_region(polygons,obstacles):
    """[(cx,cy,r)] drawn circles that lie wholly inside this region (even-odd, screen px) and are not the region itself: a value standing inside such a circle reads as the circle's area
    (the incircle of a triangle whose area is the value), so no value or dot of the region goes there."""
    edges=[(poly[i],poly[(i+1)%len(poly)]) for poly in polygons for i in range(len(poly))]
    if not edges:return []
    found=[]
    for o in obstacles:
        g=o.get('geometry')
        if o.get('kind')!='circle' or not isinstance(g,(list,tuple)) or len(g)<3:continue
        cx,cy,r=g[:3]
        if r<=0 or not _inside_even_odd((cx,cy),polygons):continue
        if min(point_segment_distance((cx,cy),a,b) for a,b in edges)<r-REGION_CIRCLE_TOUCH_PX:continue
        ring=[(cx+r*math.cos(k*math.pi/18),cy+r*math.sin(k*math.pi/18)) for k in range(36)]
        if sum(1 for q in ring if min(point_segment_distance(q,a,b) for a,b in edges)<=REGION_CIRCLE_TOUCH_PX)>=0.9*len(ring):continue   # the region's own circle
        found.append((cx,cy,r))
    return found

def _value_names_its_quantity(obj):
    """True when a region's label is written with its name (부채꼴 AOB=8) or an area / volume unit (8cm²): the letters say it is the region's value, so it may stand beside a boundary (a bare number
    beside an arc reads as the arc's length, one with a length unit as a length). A plain-text name/unit label is weighted MATH and carries '=' after the name (the value never has one)."""
    text=obj.get('labelText')
    if not (obj.get('labelKind')=='TEXT' and obj.get('labelWeight')=='MATH' and isinstance(text,str) and text):return False
    if text[-1:] in ('\u00b2','\u00b3'):return True                  # an area / volume unit says it is not a length
    if '=' not in text:return False
    if re.search(r'[0-9π)]\s?(?:mm|cm|km|m)$',text):return False   # (P-D) S=6cm: a length unit says it is a length, whatever the name before it
    name=text.split('=',1)[0].strip()
    return re.fullmatch(r'[A-Z]{2}|[a-z]',name) is None            # AB=6\u03c0 (a segment or arc) and l=6 (a length letter) read as lengths; 부채꼴 AOB, \u25b3ABC, S do not

def _region_inner_points(polygons,obstacles,avoid=(),limit=REGION_INNER_FIRST+REGION_INNER_MORE,exclude=()):
    """[{at, clear}] spots inside an even-odd region (screen px), the roomiest first, each at least REGION_INNER_CLEAR_PX from the boundary, REGION_INNER_STROKE_PX from every other stroke."""
    edges=[(poly[i],poly[(i+1)%len(poly)]) for poly in polygons for i in range(len(poly))]
    if not edges:return []
    xs=[p[0] for poly in polygons for p in poly];ys=[p[1] for poly in polygons for p in poly]
    strokes=[(a,b) for o in obstacles if o.get('kind') in {'line','axis','auxiliary'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2 for a,b in zip(o['geometry'],o['geometry'][1:])]
    circles=[tuple(o['geometry']) for o in obstacles if o.get('kind')=='circle' and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=3]
    discs=[tuple(o['geometry']) for o in obstacles if o.get('kind')=='point' and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=3]
    rows=[]
    y=min(ys)+REGION_INNER_GRID_PX/2
    while y<max(ys):
        x=min(xs)+REGION_INNER_GRID_PX/2
        while x<max(xs):
            at=(x,y)
            if _inside_even_odd(at,polygons):
                clear=min(point_segment_distance(at,a,b) for a,b in edges)
                if (clear>=REGION_INNER_CLEAR_PX
                        and all(point_segment_distance(at,a,b)>=REGION_INNER_STROKE_PX for a,b in strokes)
                        and all(abs(math.dist(at,(cx,cy))-r)>=REGION_INNER_STROKE_PX for cx,cy,r in circles)
                        and all(math.dist(at,(px,py))>=pr+REGION_INNER_POINT_PX for px,py,pr in discs)
                        and all(math.dist(at,spot)>=REGION_LEADER_MARK_PX for spot in avoid)
                        and all(math.dist(at,(cx,cy))>=r for cx,cy,r in exclude)):
                    rows.append({'at':[at[0],at[1]],'clear':clear})
            x+=REGION_INNER_GRID_PX
        y+=REGION_INNER_GRID_PX
    rows.sort(key=lambda row:(-round(row['clear'],1),row['at'][1],row['at'][0]))
    chosen=[]
    for row in rows:
        if all(math.dist(row['at'],other['at'])>=REGION_INNER_SPACING_PX for other in chosen):chosen.append(row)
        if len(chosen)>=limit:break
    return chosen

# ---- one equal-length mark for a path of pieces (E32) -------------------------------------------------------------------------------------------------
EQUAL_PATH_CLEAR_PX=8.0   # the mark of a whole path (B-E-D) stands at least this far from every inner joint and displayed point
EQUAL_CIRCLE_RADIUS_PX=3.6   # markStyle CIRCLE: the circle's radius and the distance between two circles' centres
EQUAL_CIRCLE_PITCH_PX=9.0
EQUAL_BRACKET_OFFSET_PX=12.0   # the bracket of a path stands this far beside it (its ticks centred on it)
EQUAL_BRACKET_CAP_HALF_PX=4.0  # its two end caps are 8 px long, perpendicular to it and centred on its ends
EQUAL_BRACKET_CLEAR_PX=3.0     # no stroke or point comes nearer than this to any part of it
EQUAL_BRACKET_STRAIGHT_PX=0.6  # a path may be bracketed when every one of its points lies within this of the line through its two ends

def _equal_path_bracket(chain,obstacles):
    """(normal, bracket start, bracket end, [cap, cap]) for a straight path in screen px, on the side whose bracket, caps and middle ticks touch no other stroke, or None."""
    a,b=chain[0],chain[-1];length=math.dist(a,b)
    if length<1e-6:return None
    d=((b[0]-a[0])/length,(b[1]-a[1])/length)
    if any(abs((p[0]-a[0])*d[1]-(p[1]-a[1])*d[0])>EQUAL_BRACKET_STRAIGHT_PX for p in chain):return None
    strokes=[(c,e) for o in obstacles if o.get('kind') in {'line','curve','auxiliary','axis'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2 for c,e in zip(o['geometry'],o['geometry'][1:])]
    discs=[tuple(o['geometry']) for o in obstacles if o.get('kind')=='point' and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=3]
    for n in ((-d[1],d[0]),(d[1],-d[0])):
        pa=(a[0]+n[0]*EQUAL_BRACKET_OFFSET_PX,a[1]+n[1]*EQUAL_BRACKET_OFFSET_PX);pb=(b[0]+n[0]*EQUAL_BRACKET_OFFSET_PX,b[1]+n[1]*EQUAL_BRACKET_OFFSET_PX)
        caps=[((p[0]-n[0]*EQUAL_BRACKET_CAP_HALF_PX,p[1]-n[1]*EQUAL_BRACKET_CAP_HALF_PX),(p[0]+n[0]*EQUAL_BRACKET_CAP_HALF_PX,p[1]+n[1]*EQUAL_BRACKET_CAP_HALF_PX)) for p in (pa,pb)]
        parts=[(pa,pb),*caps]
        if all(segment_segment_distance(p0,p1,c,e)>EQUAL_BRACKET_CLEAR_PX for p0,p1 in parts for c,e in strokes) and all(point_segment_distance((x,y),p0,p1)>r+EQUAL_BRACKET_CLEAR_PX for p0,p1 in parts for x,y,r in discs):
            return n,pa,pb,caps
    return None

def _segment_chain(segments,vp):
    """The screen polyline of segments joined end to end (model segments as (p, q) pairs in path order): the first piece starts at its end the second piece does not share."""
    first,second=segments[0],segments[1]
    shared=next(pt for pt in first if pt in second)
    chain=[first[1] if first[0]==shared else first[0],shared]
    for seg in segments[1:]:
        tail=chain[-1];chain.append(seg[1] if seg[0]==tail else seg[0])
    return [vp.screen(pt) for pt in chain]

# ---- arc labels on a leader (E32) ----------------------------------------------------------------------------------------------------------------------
# planeMarks.arcs[].labelPlacement LEADER: the label stands anywhere free (outside or inside the circle) on a straight leader that starts on its own arc. The anchors are
# points of the arc (screen px) with the radial direction there; the middle of the arc first.
ARC_LEADER_GAPS=(20,28,40,56,72,96)
ARC_LEADER_FRACTIONS=(0.5,0.35,0.65,0.2,0.8,0.1,0.9)

def _arc_leader_anchors(arc,vp):
    rows=[]
    for fraction in ARC_LEADER_FRACTIONS:
        angle=arc.start_angle+arc.sweep_radians*fraction
        at=vp.screen((arc.center[0]+arc.radius*math.cos(angle),arc.center[1]+arc.radius*math.sin(angle)))
        centre=vp.screen(arc.center);d=math.dist(at,centre) or 1.0
        rows.append({'at':[at[0],at[1]],'normal':[(at[0]-centre[0])/d,(at[1]-centre[1])/d]})
    return rows

# ---- dimension lines (E7): a length written between two points on a line parallel to them, on one side of the figure ----------------------------------
# The dimension line stands DIM_FIRST_PX from the two points (further levels DIM_STEP_PX apart, so a label fits between two levels). Its ends are the feet of
# the perpendiculars from the two points. BAR: thin extension lines from the points and a short perpendicular tick at each end; ARROW: the same with an
# arrowhead at each end instead of a tick; BRACE: a curly brace whose two ends stand just off the points and whose tip, DIM_FIRST_PX away, points outward.
# Short sides (H1 batch: the foot of a perpendicular a quarter unit from its point, a sliver triangle's short leg). The normal marks need a 24 px ray (angle arc) or a 30+6n px
# segment (ticks); below that the engine draws the COMPACT form instead of refusing: a small arc (ray >= ANGLE_COMPACT_MIN_RAY_PX), ticks on a segment of COMPACT_TICK_BASE_PX+pitch*(n-1)
# or more, and for a ray too short even for the small arc a PULLED arc: a full-size first arc ANGLE_PULLED_RADIUS_PX out, the short ray prolonged to it by a thin extension line.
ANGLE_SHORTEST_RAY_PX=8.0
ANGLE_COMPACT_MIN_RAY_PX=14.0
ANGLE_COMPACT_GAP_PX=3.0
ANGLE_COMPACT_MIN_RADIUS_PX=6.0
ANGLE_PULLED_MIN_RAY_PX=9.0
ANGLE_PULLED_RADIUS_PX=16.0
ANGLE_PULLED_EXT_BEYOND_PX=2.0   # an arc standing more than this beyond a ray's end gets the ray prolonged to it (an observer reads the same number)
COMPACT_TICK_BASE_PX=14.0
DIM_FIRST_PX=24.0
DIM_STEP_PX=44.0
DIM_EXT_GAP_PX=4.0               # an extension line starts this far from its point (clear of the point's dot)
DIM_TICK_HALF_PX=4.5             # a BAR tick is 9 px long, centred on the dimension line's end
DIM_ARROW_OVERSHOOT_PX=3.0       # an ARROW's extension line runs this far past the dimension line
DIM_ARROW_LENGTH_PX=10.0
DIM_ARROW_HALF_WIDTH_PX=3.6
DIM_BRACE_RADIUS_PX=6.0          # the brace is built of quarter circles of this radius: its depth from the two ends to the tip is twice it
DIM_BRACE_SAMPLES=10             # points per quarter circle
DIM_MIN_LENGTH_PX=40.0
DIM_SIDE_VECTORS={'BELOW':(0.0,1.0),'ABOVE':(0.0,-1.0),'LEFT':(-1.0,0.0),'RIGHT':(1.0,0.0)}
DIM_SIDE_MIN_DOT=0.2             # the chosen side must point at least this much (cosine) along the named screen direction
DIM_LABEL_GAPS=(8,12,18,26)
DIM_LABEL_SLIDES=(0.0,0.12,-0.12,0.24,-0.24)   # fractions of the dimension's length a label may slide along it when the middle is taken

PATH_LABEL_ANCHOR_FRACTIONS=(0.5,0.4,0.6,0.3,0.7,0.2,0.8)   # where along the path (by length) the leader may start, the middle first
PATH_LABEL_GAPS=(24,32,44,60)                                  # distance from the anchor to the label box: always far enough to need a visible leader
PATH_LABEL_CORNER_CLEAR_PX=12.0                                 # closed path: a leader starts at least this far from a corner
PATH_LABEL_ANCHOR_SLIDES=(0.0,0.03,-0.03,0.06,-0.06,0.09,-0.09)   # E37: an anchor the author names (anchorAt) may slide this fraction of the path along it to find room
PATH_LABEL_FALLBACK_SLIDES=(0.06,0.12,0.18,0.25)                  # (G11) second round, only after every place above failed: the anchor slides this far (away from the nearer end of the path first)
PATH_LABEL_FALLBACK_GAPS=(80,100,120)                          # (G11) second round: farther boxes on a longer leader
PATH_LABEL_FALLBACK_FAR_GAPS=(150,190,230)                     # (G11) last resort: a box out beyond the figure on a long leader that crosses no other segment
PATH_LABEL_CLEAR_PX=28.0                                       # an anchor farther than this from every other stroke is as good as any

DIM_INLINE_TIP_INSET_PX=5.0        # style INLINE: the arrowheads' tips stand this far inside the two points (clear of their dots)
DIM_INLINE_LABEL_GAPS=(6,10,16,24)  # style INLINE: the label's nearest edge stands this far beside the segment
DIM_AUTO_LABEL_GAPS=(8,12,18,26,9,10,11,14,16,22)   # offset AUTO: dimensions stacked in tiers leave a label only the 44 px between two lines, so finer gaps are tried after the usual ones
DIM_CURVE_MIN_RATIO=0.12           # style CURVE (length curve): the bulge is the tier distance, but at least this fraction of the length
DIM_CURVE_MAX_RATIO=0.3            # and at most this fraction (a short side never becomes a half circle)
DIM_CURVE_END_GAP_PX=5.0           # the arc stops this far (along it) short of each point, clear of the point's dot
DIM_CURVE_SAMPLES=48               # an even count: the middle sample is the apex
DIM_CURVE_DASH='5 4'

def dimension_curve_sagitta(dist,length):
    return min(max(dist,DIM_CURVE_MIN_RATIO*length),DIM_CURVE_MAX_RATIO*length)

def dimension_curve_points(p,q,n,h,trim=DIM_CURVE_END_GAP_PX,samples=DIM_CURVE_SAMPLES):
    """The length curve from p to q: a circular arc bulging along the unit normal n by the sagitta h (its apex over the middle of p-q), trimmed by `trim` px
    of arc at both ends, as samples+1 points from the p end to the q end."""
    length=math.dist(p,q);R=(length*length/4+h*h)/(2*h);mid=((p[0]+q[0])/2,(p[1]+q[1])/2);c=(mid[0]-n[0]*(R-h),mid[1]-n[1]*(R-h))
    wrap=lambda x:math.atan2(math.sin(x),math.cos(x))
    t0=math.atan2(p[1]-c[1],p[0]-c[0]);apex=math.atan2(mid[1]+n[1]*h-c[1],mid[0]+n[0]*h-c[0])
    sweep=wrap(math.atan2(q[1]-c[1],q[0]-c[0])-t0)
    if abs(wrap(t0+sweep/2-apex))>1e-6:sweep-=math.copysign(2*math.pi,sweep)
    cut=math.copysign(min(trim/R,abs(sweep)/4),sweep);start=t0+cut;span=sweep-2*cut
    return [(c[0]+R*math.cos(start+span*i/samples),c[1]+R*math.sin(start+span*i/samples)) for i in range(samples+1)]

DIM_CURVE_LABEL_PAD_PX=10.0       # room on either side of the measured upright fragment
DIM_CURVE_MIN_ARM_PX=10.0        # at least one complete dash and gap at each end

def center_gap_curve_parts(points, tangent, label_size):
    """Cut a sampled arc at two planes perpendicular to its chord, leaving the upright label clear.
    The label occupies a measured screen rectangle. Its support along the chord uses both
    dimensions, including the unit in the same typeset fragment. The two tips stay in place."""
    if not isinstance(label_size,(list,tuple)) or len(label_size)!=2 or not all(
        isinstance(v,(int,float)) and not isinstance(v,bool) and math.isfinite(v) and v>0 for v in label_size
    ):
        raise ValueError('INVALID_DIMENSION_LABEL_MEASUREMENT')
    width,height=label_size
    apex=points[len(points)//2]
    def along(p):return (p[0]-apex[0])*tangent[0]+(p[1]-apex[1])*tangent[1]
    half_gap=(abs(tangent[0])*width+abs(tangent[1])*height)/2+DIM_CURVE_LABEL_PAD_PX
    if min(-along(points[0]),along(points[-1]))-half_gap<DIM_CURVE_MIN_ARM_PX:
        return None
    def arm(vertices,sign):
        result=[vertices[0]]
        for a,b in zip(vertices,vertices[1:]):
            u,v=sign*along(a),sign*along(b)
            if v>half_gap:
                result.append(b)
                continue
            fraction=(u-half_gap)/(u-v)
            result.append((a[0]+fraction*(b[0]-a[0]),a[1]+fraction*(b[1]-a[1])))
            break
        return result
    return arm(points,-1),arm(points[::-1],1)[::-1]

def dimension_frame(p,q,side,offset,oid,first=DIM_FIRST_PX,inline=False):
    """(length, unit direction p->q, outward unit normal, distance of the dimension line from p-q) in screen px. The normal is the one of the two
    perpendiculars that points more along the named screen side; a segment (nearly) perpendicular to that side is ambiguous."""
    length=math.dist(p,q);d=((q[0]-p[0])/length,(q[1]-p[1])/length)
    want=DIM_SIDE_VECTORS[side]
    n=max(((-d[1],d[0]),(d[1],-d[0])),key=lambda v:v[0]*want[0]+v[1]*want[1])
    if n[0]*want[0]+n[1]*want[1]<DIM_SIDE_MIN_DOT:raise ValueError('DIMENSION_SIDE_AMBIGUOUS:'+oid)
    return length,d,n,0.0 if inline else first+DIM_STEP_PX*(offset-1)

def outward_direction_order(anchor,centre):
    """The eight compass directions (screen: N is up), the one that points most away from `centre` first, for a label hung outside a circle at `anchor`."""
    ox,oy=anchor[0]-centre[0],anchor[1]-centre[1];norm=math.hypot(ox,oy) or 1.0
    def alignment(direction):
        dx=1 if 'E' in direction else -1 if 'W' in direction else 0;dy=1 if 'S' in direction else -1 if 'N' in direction else 0
        return -(dx*ox+dy*oy)/(norm*math.hypot(dx,dy))
    return tuple(sorted(DIRECTIONS,key=alignment))

def brace_points(length,start,tip):
    """A curly brace along u in [0,length]: its two ends at v=start (vertical tangent), a horizontal run at start+r, and the tip at v=tip in the middle (both
    halves arrive vertically), as (u,v) pairs from the left end to the right end. The depth tip-start must be twice the radius."""
    r=DIM_BRACE_RADIUS_PX;half=[]
    for k in range(DIM_BRACE_SAMPLES+1):
        a=math.pi/2*k/DIM_BRACE_SAMPLES;half.append((r-r*math.cos(a),start+r*math.sin(a)))                   # end hook: (0,start) -> (r,start+r)
    for k in range(DIM_BRACE_SAMPLES+1):
        a=-math.pi/2+math.pi/2*k/DIM_BRACE_SAMPLES;half.append((length/2-r+r*math.cos(a),start+2*r+r*math.sin(a)))   # towards the tip: (L/2-r,start+r) -> (L/2,start+2r)
    left=half;right=[(length-u,v) for u,v in reversed(half)]
    return left+right[1:]

# An angle label whose nearest edge is farther than this (px) from its vertex is no longer read as its arc's value: it takes a leader to the arc instead
# (the golden figures keep every label within 71 px, so they are unchanged). The plane-marks observer checks the same distance on the final SVG (ANGLE_LABEL_TOO_FAR).
ANGLE_LABEL_FAR_DISTANCE_PX=90.0

def prepare(spec,dimension_label_sizes=None):
    semantic=validate(spec);spec=semantic['spec'];geometry=semantic['geometry'];tokens=load();critical=[]
    axis_option=spec.get('axes',True)
    show_x=axis_option if isinstance(axis_option,bool) else axis_option['x']
    show_y=axis_option if isinstance(axis_option,bool) else axis_option['y']
    symbols={name:evaluate(parse(expression)) for name,expression in spec['displayFacts'].get('symbolDefinitions',{}).items()}
    for name,value in symbols.items():
        if not name.isalpha() or isinstance(value,(bool,tuple,complex)) or not math.isfinite(float(value)):raise ValueError('INVALID_EXACT_SYMBOL_DEFINITION')
    for value in geometry.values():
        if isinstance(value,Circle):
            x,y=value.center;r=value.radius;critical.extend([(x-r,y-r),(x+r,y+r)])
        elif isinstance(value,CircularArc):critical.extend(value.critical_points())
        elif isinstance(value,tuple) and len(value)==2 and isinstance(value[0],float):critical.append(value)
        elif isinstance(value,tuple):critical.extend(value)
    piecewise_features=spec['displayFacts'].get('piecewiseFeatures')
    if piecewise_features is not None:
        if piecewise_features.get('schemaVersion')!='PIECEWISE_AFFINE_FEATURES_v1':raise ValueError('PIECEWISE_MARKER_INVENTORY_REQUIRED')
        for marker in piecewise_features.get('markers',[]):critical.append((float(Fraction(marker['x'])),float(Fraction(marker['y']))))
    interval_features=spec['displayFacts'].get('intervalFeatures')
    if interval_features is not None:
        if interval_features.get('schemaVersion')!='POLYNOMIAL_INTERVAL_FEATURES_v1':raise ValueError('POLYNOMIAL_INTERVAL_INVENTORY_REQUIRED')
        for endpoint in interval_features.get('endpoints',[]):critical.append((_exact_float(endpoint['x']),_exact_float(endpoint['y'])))
    discontinuous_endpoint_features=spec['displayFacts'].get('discontinuousEndpointFeatures')
    if discontinuous_endpoint_features is not None:
        if discontinuous_endpoint_features.get('schemaVersion')!='PIECEWISE_DISCONTINUOUS_ENDPOINTS_v1':raise ValueError('PIECEWISE_DISCONTINUOUS_ENDPOINT_INVENTORY_REQUIRED')
        for marker in discontinuous_endpoint_features.get('markers',[]):critical.append((_exact_float(marker['x']),_exact_float(marker['y'])))
    reference_interval_features=spec['displayFacts'].get('referenceIntervalFeatures')
    if reference_interval_features is not None:
        if not isinstance(reference_interval_features,list):raise ValueError('REFERENCE_INTERVAL_INVENTORY_REQUIRED')
        for row in reference_interval_features:
            critical.append((_exact_float(row['lo']),_exact_float(row['startY'])))
            critical.append((_exact_float(row['hi']),_exact_float(row['endY'])))
    exponential_features=spec['displayFacts'].get('exponentialFeatures')
    if exponential_features is not None:
        if exponential_features.get('schemaVersion') not in {'EXPONENTIAL_AFFINE_FEATURES_v1','EXPONENTIAL_BASE_FEATURES_v1'}:raise ValueError('EXPONENTIAL_FEATURE_INVENTORY_REQUIRED')
        reference=exponential_features['referencePoint'];critical.append((float(Fraction(reference['x'])),float(Fraction(reference['y']))))
    logarithmic_features=spec['displayFacts'].get('logarithmicFeatures')
    if logarithmic_features is not None:
        if logarithmic_features.get('schemaVersion') not in {'LOGARITHMIC_AFFINE_FEATURES_v1','LOGARITHMIC_BASE_FEATURES_v1'}:raise ValueError('LOGARITHMIC_FEATURE_INVENTORY_REQUIRED')
        reference=logarithmic_features['referencePoint'];critical.append((float(Fraction(reference['x'])),float(Fraction(reference['y']))))
    trig_features=spec['displayFacts'].get('trigFeatures')
    if trig_features is not None:
        if trig_features.get('schemaVersion') not in {'TRIGONOMETRIC_FEATURES_v1','TRIGONOMETRIC_FEATURES_v2'}:raise ValueError('TRIG_FEATURE_INVENTORY_REQUIRED')
        general=trig_features.get('schemaVersion')=='TRIGONOMETRIC_FEATURES_v2'
        if trig_features.get('function') in {'SIN','COS'}:
            critical.extend(((float(Fraction(row['x'])),float(Fraction(row['y']))) if general else (float(Fraction(row['xPiMultiple']))*math.pi,float(Fraction(row['y'])))) for row in trig_features.get('phasePoints',[]))
        elif trig_features.get('referencePoint'):
            reference=trig_features['referencePoint'];critical.append((float(Fraction(reference['x'] if general else reference['xPiMultiple']))*(1 if general else math.pi),float(Fraction(reference['y']))))
    trig_interval_features=spec['displayFacts'].get('trigIntervalFeatures')
    if trig_interval_features is not None:
        if trig_interval_features.get('schemaVersion')!='TRIGONOMETRIC_INTERVAL_FEATURES_v2':raise ValueError('TRIG_FEATURE_INVENTORY_REQUIRED')
        factor=math.pi if trig_interval_features.get('axisUnit')=='PI' else 1.0
        critical.extend((float(Fraction(row['x']))*factor,float(Fraction(row['y']))) for row in trig_interval_features.get('keyPoints',[]))
    pair_features=spec['displayFacts'].get('expLogPairFeatures')
    if pair_features is not None:
        if pair_features.get('schemaVersion')!='EXP_LOG_PAIR_FEATURES_v1':raise ValueError('EXP_LOG_PAIR_FEATURE_INVENTORY_REQUIRED')
        for row in pair_features.get('curves',[]):critical.append((float(Fraction(row['referencePoint']['x'])),float(Fraction(row['referencePoint']['y']))))
    if isinstance(axis_option,bool) and axis_option:critical.extend([(0,0)] if spec['viewport'].get('declaredScale') is True else [(0,0),(1,0),(0,1)])   # (G18c) an author-declared axisScale frame keeps its proportion: no 8 % widening for the unit points (0,1) / (1,0) that the window may not reach
    vp=for_spec(spec,critical)
    if not vp.equal and any(isinstance(v,(Circle,CircularArc)) for v in geometry.values()):raise ValueError('CIRCLE_REQUIRES_EQUAL_UNITS')
    # Rings must remain distinct from every other visible point and inside the canvas.
    ring_points=[o for o in spec['objects'] if o['kind']=='POINT' and o.get('pointRing') is True]
    visible_points=[o for o in spec['objects'] if o['kind']=='POINT' and o.get('marker') not in ('NONE','NO_DOT')]
    for ring in ring_points:
        x,y=vp.screen(geometry[ring['id']])
        if min(x,y,vp.width-x,vp.height-y)<8:raise ValueError('POINT_RING_OUT_OF_BOUNDS:'+ring['id'])
        for other in visible_points:
            if other['id']==ring['id']:continue
            distance=math.dist((x,y),vp.screen(geometry[other['id']]))
            other_radius=7 if other.get('pointRing') else other.get('markerRadius',tokens['criticalPoint'] if other.get('priority')==0 else tokens['point'])
            min_distance=7+float(other_radius)+2
            if distance<min_distance:raise ValueError('POINT_RING_NEIGHBOR_TOO_CLOSE:'+ring['id']+':'+other['id'])
    primitives=[];labels=[];obstacles=[];sampling=[]
    def primitive(p,obstacle=None):
        primitives.append(p)
        if obstacle:obstacles.append({'id':p['id'],'kind':obstacle,'role':p.get('role'),'axis':p.get('axis'),'value':p.get('value'),'geometry':p.get('points', [p.get('from'),p.get('to')]) if obstacle not in {'point','circle'} else (*p['at'],p['radius'])})
    if show_x or show_y:
        xmin,xmax,ymin,ymax=vp.bounds
        # (G11) a coordinate figure with callouts keeps its axes, ticks and axis names on the main frame (the frame before any callout was placed): no axis line crosses a copy
        axis_bounds=spec['displayFacts'].get('axisBounds')
        if axis_bounds is not None:
            if not isinstance(axis_bounds,list) or len(axis_bounds)!=4 or any(isinstance(v,bool) or not isinstance(v,(int,float)) or not math.isfinite(v) for v in axis_bounds):raise ValueError('INVALID_AXIS_BOUNDS')
            xmin,xmax,ymin,ymax=max(xmin,axis_bounds[0]),min(xmax,axis_bounds[1]),max(ymin,axis_bounds[2]),min(ymax,axis_bounds[3])
        # (axis fold) an axis far from every feature stands on the window edge (displayFacts.axisFold, set by graph_framing), never through the empty gap to the origin
        axis_fold=spec['displayFacts'].get('axisFold')
        axis_at={'x':0,'y':0}
        if axis_fold is not None:
            if not isinstance(axis_fold,dict) or axis_fold.get('schemaVersion')!='AXIS_FOLD_v1' or set(axis_fold)-{'schemaVersion','x','y'}:raise ValueError('INVALID_AXIS_FOLD')
            for axis,edges in (('x',('BOTTOM','TOP')),('y',('LEFT','RIGHT'))):
                row=axis_fold.get(axis)
                if row is None:continue
                if not isinstance(row,dict) or set(row)!={'edge','at'} or row['edge'] not in edges or isinstance(row['at'],bool) or not isinstance(row['at'],(int,float)) or not math.isfinite(row['at']):raise ValueError('INVALID_AXIS_FOLD')
                edge_value={'BOTTOM':ymin,'TOP':ymax,'LEFT':xmin,'RIGHT':xmax}[row['edge']]
                if abs(row['at']-edge_value)>1e-6*max(1,abs(edge_value)):raise ValueError('AXIS_FOLD_NOT_ON_WINDOW_EDGE')
                axis_at[axis]=edge_value
        # The other axis stops AXIS_FOLD_AXIS_GAP_PX short of a folded axis, so their corner is not read as the origin (0,0).
        x_from,x_to,y_from,y_to=xmin,xmax,ymin,ymax
        if axis_fold is not None:
            if 'x' in axis_fold:
                if axis_fold['x']['edge']=='BOTTOM':y_from=ymin+AXIS_FOLD_AXIS_GAP_PX/vp.sy
                else:y_to=ymax-AXIS_FOLD_AXIS_GAP_PX/vp.sy
            if 'y' in axis_fold:
                if axis_fold['y']['edge']=='LEFT':x_from=xmin+AXIS_FOLD_AXIS_GAP_PX/vp.sx
                else:x_to=xmax-AXIS_FOLD_AXIS_GAP_PX/vp.sx
        axes=[]
        if show_x:axes.append(('x-axis',(x_from,axis_at['x']),(x_to,axis_at['x'])))
        if show_y:axes.append(('y-axis',(axis_at['y'],y_from),(axis_at['y'],y_to)))
        zero_pole=any(pole.get('boundary') and pole['x']=='0' for pole in (trig_interval_features or {}).get('poles',[]))
        for oid,a,b in axes:
            # An excluded tangent pole on x=0 shares the y-axis; the axis must leave its dashes visible.
            dash={'dash':'5 4'} if oid=='y-axis' and zero_pole else {}
            primitive({'id':oid,'kind':'line','from':vp.screen(a),'to':vp.screen(b),'token':'axis','layer':30,'role':'axis','axis':oid[0],**dash},'axis')
        axis_tick_values=spec['displayFacts'].get('axisTickValues')
        # (axisTickLabels) a tick at a value of the axis whose label is a letter (a, b, c, alpha) instead of its number: the symbols join the numeric ticks, and a numeric tick at the same value gives way
        tick_symbols={}
        raw_symbols=spec['displayFacts'].get('axisTickLabels')
        if raw_symbols is not None:
            if not isinstance(raw_symbols,dict) or not raw_symbols or set(raw_symbols)-{'x','y'}:raise ValueError('INVALID_AXIS_TICK_LABELS')
            if axis_tick_values is not None and not isinstance(axis_tick_values,dict):raise ValueError('INVALID_AXIS_TICK_VALUES')
            merged={'x':[],'y':[]}
            for axis in ('x','y'):
                rows=raw_symbols.get(axis,{})
                if not isinstance(rows,dict):raise ValueError('INVALID_AXIS_TICK_LABELS:'+axis)
                if rows and not (show_x if axis=='x' else show_y):raise ValueError('INVALID_AXIS_TICK_LABELS:'+axis)
                for raw_value,symbol in rows.items():
                    try:value=float(Fraction(str(raw_value)))
                    except (TypeError,ValueError,ZeroDivisionError):raise ValueError('INVALID_AXIS_TICK_LABEL_VALUE:'+axis) from None
                    if not isinstance(symbol,str) or re.fullmatch('[A-Za-zαβγδθ]',symbol) is None or (axis,value) in tick_symbols:raise ValueError('INVALID_AXIS_TICK_LABEL_SYMBOL:'+axis)
                    tick_symbols[(axis,value)]=symbol
                base=(axis_tick_values or {}).get(axis,[])
                if not isinstance(base,list):raise ValueError('INVALID_AXIS_TICK_VALUES:'+axis)
                kept=[]
                for raw_value in base:
                    try:keep=(axis,float(Fraction(str(raw_value)))) not in tick_symbols
                    except (TypeError,ValueError,ZeroDivisionError):raise ValueError('INVALID_AXIS_TICK_VALUE:'+axis) from None
                    if keep:kept.append(raw_value)
                merged[axis]=kept+[str(raw_value) for raw_value in rows]
            axis_tick_values=merged
        if axis_tick_values is not None:
            if not isinstance(axis_tick_values,dict):raise ValueError('INVALID_AXIS_TICK_VALUES')
            for axis in ('x','y'):
                values=axis_tick_values.get(axis,[])
                if not isinstance(values,list) or len(values)!=len(set(map(str,values))):raise ValueError('INVALID_AXIS_TICK_VALUES:'+axis)
                for raw_value in values:
                    try:value=float(Fraction(str(raw_value)))
                    except (TypeError,ValueError,ZeroDivisionError):raise ValueError('INVALID_AXIS_TICK_VALUE:'+axis) from None
                    if not math.isfinite(value) or abs(value)<=1e-12:raise ValueError('INVALID_AXIS_TICK_VALUE:'+axis)
                    if not (xmin<=value<=xmax if axis=='x' else ymin<=value<=ymax):raise ValueError('AXIS_TICK_VALUE_OUT_OF_VIEW:'+axis)
        tick_pi_labels=spec['displayFacts'].get('tickPiLabels')
        if tick_pi_labels is not None:
            if not isinstance(tick_pi_labels,list):raise ValueError('INVALID_TICK_PI_LABELS')
            for row in tick_pi_labels:
                if (not isinstance(row,dict) or set(row)!={'value','text','multiple'} or not isinstance(row['text'],str)
                    or not isinstance(row['multiple'],str)):raise ValueError('INVALID_TICK_PI_LABELS')
                try:level=float(row['value'])
                except (TypeError,ValueError):raise ValueError('INVALID_TICK_PI_LABELS') from None
                if not math.isfinite(level) or abs(level)<=1e-12:raise ValueError('INVALID_TICK_PI_LABELS')
        raw_tick_callouts=spec['displayFacts'].get('tickLabelCallouts',[])
        if not isinstance(raw_tick_callouts,list):raise ValueError('INVALID_TICK_LABEL_CALLOUTS')
        tick_callouts={}
        for callout in raw_tick_callouts:
            if (not isinstance(callout,dict) or set(callout)!={'axis','value','offsetUser'} or callout.get('axis')!='x'
                or callout.get('value')!='-6' or callout.get('offsetUser')!=[28,-22]):
                raise ValueError('INVALID_TICK_LABEL_CALLOUTS')
            key=(callout['axis'],float(Fraction(callout['value'])))
            if key in tick_callouts:raise ValueError('DUPLICATE_TICK_LABEL_CALLOUT')
            tick_callouts[key]=callout
        unit_ticks=[];used_pi=set()
        if axis_tick_values is None:
            if show_x and xmin<=1<=xmax:unit_ticks.append(('model-x-unit','x',1,(1,0),(0,4)))
            if show_y and ymin<=1<=ymax:unit_ticks.append(('model-y-unit','y',1,(0,1),(-4,0)))
        for oid,axis,value,at,delta in unit_ticks:
            p=vp.screen(at);primitive({'id':oid,'kind':'line','from':p,'to':(p[0]+delta[0],p[1]+delta[1]),'token':'indicator','layer':30,'role':'tick','axis':axis,'value':value},'line')
        axis_labels=[]
        axis_titles=spec['displayFacts'].get('axisTitles',{})
        if not isinstance(axis_titles,dict) or set(axis_titles)-{'x','y'} or any(not isinstance(v,str) or not v for v in axis_titles.values()):raise ValueError('INVALID_AXIS_TITLES')
        if show_x:axis_labels.append(('axis-x',(xmax,axis_at['x']),spec['displayFacts'].get('axisVariable','x'),axis_titles.get('x')))
        if show_y:axis_labels.append(('axis-y',(axis_at['y'],ymax),'y',axis_titles.get('y')))
        for oid,at,text,title in axis_labels:
            # A plain Korean title (a name with its unit) is a text label that must find room (never suppressed); the letter is a math label.
            if title is not None and axis_title_tex(title) is not None:labels.append({'id':oid,'kind':'GRAPH_ANNOTATION','at':vp.screen(at),'text':title,'tex':axis_title_tex(title),'font':13,'priority':4,'allowSuppress':False,'math':True,'bindText':True})
            elif title is not None and axis_title_parts(title) is not None:labels.append({'id':oid,'kind':'GRAPH_ANNOTATION','at':vp.screen(at),'text':title,'layoutText':title,'parts':axis_title_parts(title),'font':13,'priority':4,'allowSuppress':False,'math':False,'bindText':True})
            elif title is not None:labels.append({'id':oid,'kind':'GRAPH_ANNOTATION','at':vp.screen(at),'text':title,'layoutText':title,'font':13,'priority':4,'allowSuppress':False,'math':False,'bindText':True})
            else:labels.append({'id':oid,'kind':'GRAPH_ANNOTATION','at':vp.screen(at),'text':text,'font':13,'priority':4,'allowSuppress':True,'math':True})
        for label in labels:
            # the x axis name stands below the end of its axis (right and below first): above it, it would sit beside the labels of lines and curves ending there and read as part of them (y=3 and x read as y=3x)
            if label['id']=='axis-x':label['directions']=('SE','S','E','NE','N','SW','W','NW')
        visible_axes=[];fraction_text={}
        if show_x:visible_axes.append(('x',xmin,xmax))
        if show_y:visible_axes.append(('y',ymin,ymax))
        for axis,lo,hi in visible_axes:
            if axis_tick_values is None:
                raw=(hi-lo)/5;power=10**math.floor(math.log10(raw));step=next(v*power for v in (1,2,5,10) if v*power>=raw)
                values=[(index*step,index) for index in range(math.ceil(lo/step),math.floor(hi/step)+1)]
            else:
                values=[(float(Fraction(str(raw_value))),None) for raw_value in axis_tick_values.get(axis,[])]
                # (G18c) a tick written as a fraction string ('2/9') is shown as that fraction, not as the decimal 0.2222222222
                fraction_text.update({(axis,float(Fraction(str(raw_value)))):str(Fraction(str(raw_value))) for raw_value in axis_tick_values.get(axis,[]) if isinstance(raw_value,str) and '/' in raw_value and Fraction(str(raw_value)).denominator!=1})
            reference_positions=[]
            for feature in (exponential_features,logarithmic_features):
                if isinstance(feature,dict) and isinstance(feature.get('referencePoint'),dict):
                    try:reference_positions.append(float(Fraction(feature['referencePoint']['x'])))
                    except (TypeError,ValueError,ZeroDivisionError):pass
            if isinstance(pair_features,dict):
                for row in pair_features.get('curves',[]):
                    try:reference_positions.append(float(Fraction(row['referencePoint']['x'])))
                    except (TypeError,KeyError,ValueError,ZeroDivisionError):pass
            for value,index in values:
                if abs(value)<1e-12:continue
                # A tick number exactly at a drawn graph reference point would repeat that point's x on the axis and collide with its label/marker:
                # the reference point already carries the value, so the redundant tick is omitted.
                if axis=='x' and (axis,value) not in tick_symbols and any(abs(value-item)<=1e-12 for item in reference_positions):continue
                at=(value,axis_at['x']) if axis=='x' else (axis_at['y'],value);p=vp.screen(at);delta=(0,4) if axis=='x' else (-4,0)
                display_token=str(int(value)) if float(value).is_integer() else f'{value:.10g}'
                id_token=str(index) if index is not None else display_token
                oid=f'tick-{axis}-{id_token}'
                if abs(value-1)<=1e-12:
                    oid='model-x-unit' if axis=='x' else 'model-y-unit'
                    if axis_tick_values is not None and not any(item['id']==oid for item in primitives):primitive({'id':oid,'kind':'line','from':p,'to':(p[0]+delta[0],p[1]+delta[1]),'token':'indicator','layer':30,'role':'tick','axis':axis,'value':value},'line')
                else:primitive({'id':oid,'kind':'line','from':p,'to':(p[0]+delta[0],p[1]+delta[1]),'token':'indicator','layer':30,'role':'tick','axis':axis,'value':value},'line')
                text=fraction_text.get((axis,value),display_token).replace('-','−');tick_pi=None
                tick_symbol=tick_symbols.get((axis,value))
                if tick_symbol is not None:text=tick_symbol   # (axisTickLabels) the author's letter stands where the number would
                if tick_pi_labels is not None and axis=='x':   # the pi labels belong to the x axis; y ticks beside them keep their plain / fraction text
                    matches=[row for row in tick_pi_labels if abs(float(row['value'])-value)<=1e-9]
                    if len(matches)!=1:raise ValueError('TICK_PI_LABEL_MISMATCH')
                    tick_pi=matches[0];text=tick_pi['text'];used_pi.add(id(tick_pi))
                tick_id=('model-x-unit' if axis=='x' else 'model-y-unit') if abs(value-1)<=1e-12 else oid
                # (EXT-20261109) a tick written as a fraction is a stacked fraction (frac), never the slash form 2/5; the plain text stays the parity value
                tick_fraction=re.fullmatch(r'([-−]?)(\d+)/(\d+)',text) if tick_pi is None else None
                tick_fraction_tex=(('-' if tick_fraction.group(1) else '')+'{\\displaystyle\\frac{'+tick_fraction.group(2)+'}{'+tick_fraction.group(3)+'}}') if tick_fraction else None
                # a pi multiple with a denominator (π/6, 2π/3, −π/2) is a stacked fraction too; the plain text 2π/3 stays the parity value (data-tick-display-value)
                pi_fraction=re.fullmatch(r'([-−]?)(\d*)π/(\d+)',text) if tick_pi is not None else None
                if pi_fraction:tick_fraction_tex=('-' if pi_fraction.group(1) else '')+'{\\displaystyle\\frac{'+pi_fraction.group(2)+'\\pi}{'+pi_fraction.group(3)+'}}'
                label_id=f'tick-{axis}-{id_token}-label'
                tick_primitive=next((item for item in primitives if item['id']==tick_id),None)
                if tick_primitive is None:raise ValueError('TICK_LABEL_REQUIRED_PRIMITIVE_MISSING:'+label_id)
                tick_primitive['requiredLabelId']=label_id
                label={'id':label_id,'kind':'TICK_LABEL','tickId':tick_id,'target':tick_id,'owner':tick_id,'tickAxis':axis,'tickValue':value,'tickDisplayValue':text,'at':p,'text':text,'font':tokens['tickLabel'],'priority':0,'allowSuppress':False,'preferred':'S' if axis=='x' else 'W','directions':('S','N') if axis=='x' else ('W','E'),'gaps':(8,12),'centered':True,'math':True,**({'tex':tick_fraction_tex} if tick_fraction_tex else {}),**({'tickPiValue':tick_pi['multiple']} if tick_pi else {}),**({'tickSymbol':tick_symbol} if tick_symbol is not None else {}),**({'tickCalloutFallback':True} if spec['displayFacts'].get('tickLabelFallbackCallout') is True else {})}
                if spec['displayFacts'].get('preferTickSide') is True:label['preferTickSide']=True
                if axis=='x' and spec['displayFacts'].get('xTickLeaderUsesInk') is True:
                    label['tickLeaderUsesInk']=True
                if tick_pi is not None and axis=='x' and tick_pi['multiple']==spec['displayFacts'].get('sharedZeroTickPi'):
                    label['sharedZeroTick']=True
                callout=tick_callouts.pop((axis,value),None)
                if callout is not None:
                    label['tickLabelCallout']={'schemaVersion':'TICK_LABEL_OWNER_LEADER_v1','tickId':tick_id,'axis':axis,'value':value,'sourceAt':list(p),'offsetUser':list(callout['offsetUser'])}
                labels.append(label)
        if tick_callouts:raise ValueError('TICK_LABEL_CALLOUT_OWNER_NOT_FOUND')
        if tick_pi_labels is not None and len(used_pi)!=len(tick_pi_labels):raise ValueError('TICK_PI_LABEL_UNUSED')
    # (G18a) multi-curve-figure: the dashed asymptotes of its RATIONAL curves, one line per asymptote across the frame, named by curve (an asymptote on an axis is the axis and is not drawn).
    for mark in spec['displayFacts'].get('multiCurveMarks',[]):
        if isinstance(mark,dict) and mark.get('kind')=='SOURCE_ENDPOINT':
            # (G18a-5) source-domain ownership is independent from a branch's natural start dot. At a shared OPEN/CLOSED coordinate
            # both circles are retained: the closed POINT is layered above this four-pixel open outline.
            if (mark.get('state') not in ('OPEN','CLOSED') or not isinstance(mark.get('curve'),str) or not re.fullmatch(r'[A-Za-z][A-Za-z0-9_-]{0,15}',mark['curve'])
                or mark.get('which') not in ('from','to') or any(isinstance(mark.get(key),bool) or not isinstance(mark.get(key),(int,float)) or not math.isfinite(mark[key]) for key in ('x','y'))):
                raise ValueError('MULTI_CURVE_MARK_INVALID')
            primitive({'id':'domain-endpoint-'+mark['curve']+'-'+mark['which'],'kind':'circle','at':vp.screen((mark['x'],mark['y'])),'radius':4.0,'token':'indicator','layer':65,'role':'source-domain-endpoint','state':mark['state'],'curve':mark['curve'],'endpoint':mark['which'],'fill':'#fff' if mark['state']=='OPEN' else '#111','stroke':'black','strokeWidth':1.0},'circle')
            continue
        if isinstance(mark,dict) and mark.get('kind')=='ENDPOINT':
            # (G18a-4) the open (white) or closed (dark) dot at an end of an emphasised stretch
            if mark.get('state') not in ('OPEN','CLOSED') or not isinstance(mark.get('curve'),str) or not isinstance(mark.get('index'),int) or mark.get('which') not in ('from','to') or any(isinstance(mark.get(key),bool) or not isinstance(mark.get(key),(int,float)) for key in ('x','y')):raise ValueError('MULTI_CURVE_MARK_INVALID')
            primitive({'id':'emphasis-'+mark['curve']+'-'+str(mark['index'])+'-'+mark['which'],'kind':'circle','at':vp.screen((mark['x'],mark['y'])),'radius':4.0,'token':'indicator','layer':65,'role':'emphasis-endpoint','state':mark['state'],'fill':'#fff' if mark['state']=='OPEN' else '#111'},'circle')
            continue
        if not isinstance(mark,dict) or mark.get('kind')!='ASYMPTOTE' or mark.get('axis') not in ('vertical','horizontal') or not isinstance(mark.get('curve'),str) or isinstance(mark.get('value'),bool) or not isinstance(mark.get('value'),(int,float)):raise ValueError('MULTI_CURVE_MARK_INVALID')
        xmin,xmax,ymin,ymax=vp.bounds
        if mark['axis']=='vertical':a,b=vp.screen((mark['value'],ymin)),vp.screen((mark['value'],ymax))
        else:a,b=vp.screen((xmin,mark['value'])),vp.screen((xmax,mark['value']))
        primitive({'id':'asymptote-'+mark['curve']+('-v' if mark['axis']=='vertical' else '-h'),'kind':'line','from':a,'to':b,'token':'auxiliary','layer':25,'role':'asymptote','dash':'5 4','branch':'ASYM_'+mark['curve']+('_V' if mark['axis']=='vertical' else '_H')},'line')
    rational_features=spec['displayFacts'].get('rationalGraphFeatures')
    if rational_features is not None and rational_features.get('schemaVersion')=='RATIONAL_CONSTANT_OVER_LINEAR_FEATURES_v1':
        # Inverse proportion: an asymptote on a coordinate axis is the axis itself, so only an off-axis vertical asymptote is drawn (dashed).
        xmin,xmax,ymin,ymax=vp.bounds
        vertical=rational_features.get('asymptotes',{}).get('vertical')
        if not isinstance(vertical,dict) or not isinstance(vertical.get('drawn'),bool) or rational_features.get('asymptotes',{}).get('horizontal',{}).get('drawn') is not False:raise ValueError('RATIONAL_FEATURE_INVENTORY_REQUIRED')
        if vertical['drawn']:
            singular_x=float(Fraction(vertical['x']))
            a,b=vp.screen((singular_x,ymin)),vp.screen((singular_x,ymax))
            primitive({'id':'rational-asymptote-vertical','kind':'line','from':a,'to':b,'token':'auxiliary','layer':25,'role':'asymptote','dash':'5 4'},'line')
    elif rational_features is not None:
        if rational_features.get('schemaVersion')!='RATIONAL_LINEAR_OVER_LINEAR_FEATURES_v1':raise ValueError('RATIONAL_FEATURE_INVENTORY_REQUIRED')
        xmin,xmax,ymin,ymax=vp.bounds
        horizontal=float(Fraction(rational_features['horizontalAsymptoteY']))
        a,b=vp.screen((xmin,horizontal)),vp.screen((xmax,horizontal))
        primitive({'id':'rational-asymptote-horizontal','kind':'line','from':a,'to':b,'token':'auxiliary','layer':25,'role':'asymptote','dash':'5 4'},'line')
        singularity=rational_features['singularity'];singular_x=float(Fraction(singularity['x']))
        if singularity['kind']=='VERTICAL_POLE':
            a,b=vp.screen((singular_x,ymin)),vp.screen((singular_x,ymax))
            primitive({'id':'rational-asymptote-vertical','kind':'line','from':a,'to':b,'token':'auxiliary','layer':25,'role':'asymptote','dash':'5 4'},'line')
        elif singularity['kind']=='REMOVABLE_HOLE':
            at=vp.screen((singular_x,float(Fraction(singularity['y']))))
            rational_policy=spec['displayFacts'].get('rationalGraphPolicy',{})
            marker_radius=rational_policy.get('holeMarkerRadiusIntrinsicPx')
            if not isinstance(marker_radius,(int,float)) or isinstance(marker_radius,bool) or marker_radius<=0:raise ValueError('RATIONAL_HOLE_MARKER_POLICY_REQUIRED')
            primitive({'id':'rational-removable-hole','kind':'circle','at':at,'radius':marker_radius,'token':'indicator','layer':65,'role':'hole','fill':'#fff'},'circle')
        else:raise ValueError('INVALID_RATIONAL_SINGULARITY_KIND')
    sqrt_features=spec['displayFacts'].get('sqrtFeatures')
    if sqrt_features is not None:
        general=sqrt_features.get('schemaVersion')=='SQRT_AFFINE_GENERAL_FEATURES_v1'
        if not general and sqrt_features.get('schemaVersion')!='SQRT_AFFINE_FEATURES_v1':raise ValueError('SQRT_ENDPOINT_INVENTORY_REQUIRED')
        policy=spec['displayFacts'].get('sqrtFeaturePolicy',{});radius=policy.get('endpointMarkerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('SQRT_ENDPOINT_MARKER_POLICY_REQUIRED')
        for index,endpoint in enumerate(sqrt_features.get('sourceEndpoints',[])):
            if endpoint.get('state')!='CLOSED':raise ValueError('UNSUPPORTED_OPEN_SQRT_SOURCE_ENDPOINT')
            at=vp.screen((_exact_float(endpoint['x']) if general else float(Fraction(endpoint['x'])),float(endpoint['y'])))
            primitive({'id':'sqrt-domain-endpoint-'+str(index),'kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'domain-endpoint','fill':'#111'},'circle')
    absolute_features=spec['displayFacts'].get('absoluteFeatures')
    if absolute_features is not None:
        if absolute_features.get('schemaVersion')!='ABSOLUTE_VALUE_FEATURES_v1':raise ValueError('ABSOLUTE_VALUE_FEATURE_INVENTORY_REQUIRED')
        policy=spec['displayFacts'].get('absoluteFeaturePolicy',{});radius=policy.get('cornerMarkerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('ABSOLUTE_VALUE_CORNER_MARKER_POLICY_REQUIRED')
        corner=absolute_features.get('corner')
        if not isinstance(corner,dict) or corner.get('state')!='CLOSED':raise ValueError('UNSUPPORTED_ABSOLUTE_VALUE_CORNER_STATE')
        at=vp.screen((float(Fraction(corner['x'])),float(Fraction(corner['y']))))
        primitive({'id':'absolute-value-corner','kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'absolute-corner','fill':'#111'},'circle')
    piecewise_features=spec['displayFacts'].get('piecewiseFeatures')
    if piecewise_features is not None:
        if piecewise_features.get('schemaVersion')!='PIECEWISE_AFFINE_FEATURES_v1':raise ValueError('PIECEWISE_MARKER_INVENTORY_REQUIRED')
        policy=spec['displayFacts'].get('piecewiseFeaturePolicy',{});radius=policy.get('markerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('PIECEWISE_MARKER_POLICY_REQUIRED')
        for marker in piecewise_features.get('markers',[]):
            if marker.get('state') not in {'OPEN','CLOSED'} or marker.get('owner') not in {'LEFT','RIGHT'}:raise ValueError('INVALID_PIECEWISE_MARKER')
            at=vp.screen((float(Fraction(marker['x'])),float(Fraction(marker['y']))));fill='#fff' if marker['state']=='OPEN' else '#111'
            role='piecewise-source-endpoint' if marker.get('kind')=='SOURCE_ENDPOINT' else 'piecewise-breakpoint'
            primitive({'id':'piecewise-'+marker['id'],'kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':role,'fill':fill,'state':marker['state'],'owner':marker['owner']},'circle')
    if interval_features is not None:
        policy=spec['displayFacts'].get('intervalFeaturePolicy',{});radius=policy.get('markerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('POLYNOMIAL_INTERVAL_MARKER_POLICY_REQUIRED')
        for endpoint in interval_features.get('endpoints',[]):
            if endpoint.get('state') not in {'OPEN','CLOSED'} or endpoint.get('side') not in {'START','END'}:raise ValueError('INVALID_POLYNOMIAL_INTERVAL_ENDPOINT')
            # A closed end is a filled dot, an open end a hollow one, drawn over the curve end.
            at=vp.screen((_exact_float(endpoint['x']),_exact_float(endpoint['y'])))
            primitive({'id':'interval-endpoint-'+endpoint['side'].lower(),'kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'interval-endpoint','fill':'#fff' if endpoint['state']=='OPEN' else '#111','state':endpoint['state']},'circle')
    if discontinuous_endpoint_features is not None:
        policy=spec['displayFacts'].get('discontinuousEndpointFeaturePolicy',{});radius=policy.get('markerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('PIECEWISE_DISCONTINUOUS_ENDPOINT_POLICY_REQUIRED')
        for marker in discontinuous_endpoint_features.get('markers',[]):
            if marker.get('state') not in {'OPEN','CLOSED'} or not isinstance(marker.get('id'),str) or not marker['id']:raise ValueError('INVALID_PIECEWISE_DISCONTINUOUS_ENDPOINT')
            # A CLOSED end or a declared value is a filled dot; an OPEN end is hollow and the function is not defined there.
            at=vp.screen((_exact_float(marker['x']),_exact_float(marker['y'])))
            primitive({'id':'discontinuous-'+marker['id'],'kind':'circle','at':at,'radius':marker.get('radiusPx',radius),'token':'indicator','layer':65,'role':'discontinuous-endpoint','fill':'#fff' if marker['state']=='OPEN' else '#111','state':marker['state']},'circle')
    if reference_interval_features is not None:
        policy=spec['displayFacts'].get('referenceIntervalFeaturePolicy',{});radius=policy.get('markerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('REFERENCE_INTERVAL_MARKER_POLICY_REQUIRED')
        for row in reference_interval_features:
            for side,state,x_text,y_text in (('start',row['startState'],row['lo'],row['startY']),('end',row['endState'],row['hi'],row['endY'])):
                if state not in ('OPEN','CLOSED'):raise ValueError('INVALID_REFERENCE_INTERVAL_ENDPOINT')
                at=vp.screen((_exact_float(x_text),_exact_float(y_text)))
                primitive({'id':'ref-endpoint-'+row['id']+'-'+side,'kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'reference-endpoint','fill':'#fff' if state=='OPEN' else '#111','state':state},'circle')
    exponential_features=spec['displayFacts'].get('exponentialFeatures')
    if exponential_features is not None:
        if exponential_features.get('schemaVersion') not in {'EXPONENTIAL_AFFINE_FEATURES_v1','EXPONENTIAL_BASE_FEATURES_v1'}:raise ValueError('EXPONENTIAL_FEATURE_INVENTORY_REQUIRED')
        policy=spec['displayFacts'].get('exponentialFeaturePolicy',{});radius=policy.get('referenceMarkerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('EXPONENTIAL_REFERENCE_MARKER_POLICY_REQUIRED')
        y=float(Fraction(exponential_features['horizontalAsymptote']['y']));xmin,xmax,ymin,ymax=vp.bounds
        primitive({'id':'exponential-horizontal-asymptote','kind':'line','from':vp.screen((xmin,y)),'to':vp.screen((xmax,y)),'token':'auxiliary','layer':25,'role':'exponential-asymptote','dash':'5 4'},'line')
        reference=exponential_features['referencePoint'];at=vp.screen((float(Fraction(reference['x'])),float(Fraction(reference['y']))))
        primitive({'id':'exponential-reference-point','kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'exponential-reference','fill':'#111','state':'CLOSED'},'circle')
    logarithmic_features=spec['displayFacts'].get('logarithmicFeatures')
    if logarithmic_features is not None:
        if logarithmic_features.get('schemaVersion') not in {'LOGARITHMIC_AFFINE_FEATURES_v1','LOGARITHMIC_BASE_FEATURES_v1'}:raise ValueError('LOGARITHMIC_FEATURE_INVENTORY_REQUIRED')
        policy=spec['displayFacts'].get('logarithmicFeaturePolicy',{});radius=policy.get('referenceMarkerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('LOGARITHMIC_REFERENCE_MARKER_POLICY_REQUIRED')
        x=float(Fraction(logarithmic_features['naturalDomainBoundaryX']));xmin,xmax,ymin,ymax=vp.bounds
        primitive({'id':'logarithmic-domain-boundary','kind':'line','from':vp.screen((x,ymin)),'to':vp.screen((x,ymax)),'token':'auxiliary','layer':25,'role':'logarithmic-domain-boundary','dash':'5 4'},'line')
        reference=logarithmic_features['referencePoint'];at=vp.screen((float(Fraction(reference['x'])),float(Fraction(reference['y']))))
        primitive({'id':'logarithmic-reference-point','kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'logarithmic-reference','fill':'#111','state':'CLOSED'},'circle')
    pair_features=spec['displayFacts'].get('expLogPairFeatures')
    if pair_features is not None:
        if pair_features.get('schemaVersion')!='EXP_LOG_PAIR_FEATURES_v1':raise ValueError('EXP_LOG_PAIR_FEATURE_INVENTORY_REQUIRED')
        policy=spec['displayFacts'].get('expLogPairPolicy',{});radius=policy.get('referenceMarkerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('EXP_LOG_PAIR_MARKER_POLICY_REQUIRED')
        xmin,xmax,ymin,ymax=vp.bounds
        for row in pair_features.get('curves',[]):
            curve_id=str(row['id'])
            if row.get('family')=='exponential-affine':
                y=float(Fraction(row['horizontalAsymptote']['y']))
                primitive({'id':'asymptote-'+curve_id,'kind':'line','from':vp.screen((xmin,y)),'to':vp.screen((xmax,y)),'token':'auxiliary','layer':25,'role':'exponential-asymptote','dash':'5 4','branch':curve_id},'line')
                reference=row['referencePoint'];at=vp.screen((float(Fraction(reference['x'])),float(Fraction(reference['y']))))
                primitive({'id':'reference-'+curve_id,'kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'exponential-reference','fill':'#111','state':'CLOSED','branch':curve_id},'circle')
            else:
                x=float(Fraction(row['naturalDomainBoundaryX']))
                primitive({'id':'boundary-'+curve_id,'kind':'line','from':vp.screen((x,ymin)),'to':vp.screen((x,ymax)),'token':'auxiliary','layer':25,'role':'logarithmic-domain-boundary','dash':'5 4','branch':curve_id},'line')
                reference=row['referencePoint'];at=vp.screen((float(Fraction(reference['x'])),float(Fraction(reference['y']))))
                primitive({'id':'reference-'+curve_id,'kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'logarithmic-reference','fill':'#111','state':'CLOSED','branch':curve_id},'circle')
    trig_features=spec['displayFacts'].get('trigFeatures')
    if trig_features is not None:
        if trig_features.get('schemaVersion') not in {'TRIGONOMETRIC_FEATURES_v1','TRIGONOMETRIC_FEATURES_v2'}:raise ValueError('TRIG_FEATURE_INVENTORY_REQUIRED')
        policy=spec['displayFacts'].get('trigFeaturePolicy',{});radius=policy.get('markerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('TRIG_MARKER_POLICY_REQUIRED')
        general=trig_features.get('schemaVersion')=='TRIGONOMETRIC_FEATURES_v2'
        def trig_x(row):return float(Fraction(row['x'] if general else row['xPiMultiple']))*(1.0 if general else math.pi)
        if trig_features.get('function') in {'SIN','COS'}:
            for feature in trig_features.get('phasePoints',[]):
                at=vp.screen((trig_x(feature),float(Fraction(feature['y']))))
                primitive({'id':'trig-'+feature['id'],'kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'trig-feature','fill':'#111','owner':feature['id'],'featureKind':feature['kind']},'circle')
        elif trig_features.get('function')=='TAN':
            xmin,xmax,ymin,ymax=vp.bounds
            for pole in trig_features.get('poles',[]):
                x=trig_x(pole)
                primitive({'id':'trig-'+pole['id'],'kind':'line','from':vp.screen((x,ymin)),'to':vp.screen((x,ymax)),'token':'auxiliary','layer':25,'role':'trig-pole','dash':'5 4',**({'poleSide':pole['side']} if 'side' in pole else {})},'line')
            reference=trig_features['referencePoint'];at=vp.screen((trig_x(reference),float(Fraction(reference['y']))))
            primitive({'id':'trig-reference-point','kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'trig-reference','fill':'#111'},'circle')
    trig_interval_features=spec['displayFacts'].get('trigIntervalFeatures')
    if trig_interval_features is not None:
        if trig_interval_features.get('schemaVersion')!='TRIGONOMETRIC_INTERVAL_FEATURES_v2':raise ValueError('TRIG_FEATURE_INVENTORY_REQUIRED')
        policy=spec['displayFacts'].get('trigIntervalPolicy',{});radius=policy.get('markerRadiusIntrinsicPx')
        if not isinstance(radius,(int,float)) or isinstance(radius,bool) or radius<=0:raise ValueError('TRIG_MARKER_POLICY_REQUIRED')
        factor=math.pi if trig_interval_features.get('axisUnit')=='PI' else 1.0
        for feature in trig_interval_features.get('keyPoints',[]):
            at=vp.screen((float(Fraction(feature['x']))*factor,float(Fraction(feature['y']))))
            primitive({'id':'trig-'+feature['id'],'kind':'circle','at':at,'radius':radius,'token':'indicator','layer':65,'role':'trig-key-point','fill':'#111','owner':feature['id'],'featureKind':feature['kind']},'circle')
        xmin,xmax,ymin,ymax=vp.bounds
        for pole in trig_interval_features.get('poles',[]):
            x=float(Fraction(pole['x']))*factor
            primitive({'id':'trig-'+pole['id'],'kind':'line','from':vp.screen((x,ymin)),'to':vp.screen((x,ymax)),'token':'auxiliary','layer':25,'role':'trig-pole','dash':'5 4','poleSide':pole.get('side','RIGHT')},'line')
    # A POINT with marker 'NONE' (hiddenPointStyle NONE on a plane figure) stays in the geometry for marks and segments but draws no dot and no name.
    point_marks=[vp.screen(geometry[v['id']]) for v in spec['objects'] if v['kind']=='POINT' and v.get('marker')!='NONE']
    mark_spots=[]   # where equal ticks / parallel arrows already stand: a second mark on the same segment keeps clear of the first
    region_labels=[];region_areas=[]   # E32: labels of regions that may stand on a leader, and every filled region's screen polygons (a label outside one region must not stand in another)
    angle_over={}      # E32: angle mark id -> the angle ids its wedge encloses (a whole angle over its halves): their labels may stand inside it
    angle_sectors={}   # angle mark id -> (vertex, start direction, signed sweep, outermost arc radius) in screen px: the area a label must not stand in
    by_id={v['id']:v for v in spec['objects']}
    tangent_lines={v['refs'][0] for v in spec['objects'] if v['kind']=='TANGENT'}
    # Drawn lines ax+by+c=0, for SEGMENTs that lie on one (they would vanish under the heavier line stroke).
    drawn_lines=[(v['id'],[float(c) for c in v['coefficients']]) for v in spec['objects'] if v['kind']=='LINE']
    graph_index=0
    named={v.get('target') for v in spec['objects'] if v['kind'] in {'POINT_NAME','COORDINATE_LABEL'}}
    for obj in spec['objects']:
        oid=obj['id'];kind=obj['kind'];value=geometry.get(oid)
        if kind=='POINT' and obj.get('marker')=='NONE':pass   # an unmarked point: it draws neither a dot nor a name
        elif kind=='POINT' and obj.get('marker')=='NO_DOT':
            # the end of a vector arrow: no dot is drawn, but the name still stands clear of the place a dot would take (the point stays an obstacle and the owner of its name)
            obstacles.append({'id':oid,'kind':'point','role':'point','axis':None,'value':None,'geometry':(*vp.screen(value),tokens['criticalPoint'] if obj.get('priority')==0 else tokens['point'])})
            point_names=semantic.get('publication',{}).get('sourcePointLabels',{})
            point_name=point_names.get(oid,obj.get('name',oid))
            if oid not in named and point_name is not None:labels.append({'id':oid+'-name','kind':'POINT_NAME','target':oid,'text':point_name,'at':vp.screen(value),'font':tokens['pointName'],'priority':obj.get('priority',1)})
        elif kind=='POINT':
            # color (POINT): a dot in a palette group's line colour; markerState OPEN: a hollow circle, the same radius, stroked in that colour (black when none) with the figure's white inside
            dot_line=PALETTE[obj['color']]['line'] if obj.get('color') else None
            dot_look=({'fill':'#fff','stroke':dot_line or '#111','strokeWidth':OPEN_POINT_STROKE_WIDTH,'state':'OPEN'} if obj.get('markerState')=='OPEN' else {'fill':dot_line,'stroke':dot_line} if dot_line else {})
            primitive({'id':oid,'kind':'circle','at':vp.screen(value),'radius':obj['markerRadius'] if obj.get('markerRadius') is not None else tokens['criticalPoint'] if obj.get('priority')==0 else tokens['point'],'layer':70,'role':'point','token':'indicator',**dot_look},'point')
            if obj.get('pointRing') is True:primitive({'id':oid+'-ring','kind':'circle','at':vp.screen(value),'radius':7,'layer':71,'role':'point-ring','owner':oid,'stroke':'#111','strokeWidth':2,'fill':'none','token':'indicator'},'circle')
            point_names=semantic.get('publication',{}).get('sourcePointLabels',{})
            point_name=point_names.get(oid,obj.get('name',oid))
            if oid not in named and point_name is not None:labels.append({'id':oid+'-name','kind':'POINT_NAME','target':oid,'text':point_name,'at':vp.screen(value),'font':tokens['pointName'],'priority':obj.get('priority',1)})
        elif kind in {'LINE','AUXILIARY_LINE'}:
            hits=clip_line(value,vp.bounds)
            # color (G12-2): an overlay line of a colour group wears the palette's line colour at the colour width
            if len(hits)==2:primitive({'id':oid,'kind':'line','from':vp.screen(hits[0]),'to':vp.screen(hits[1]),'token':'auxiliary' if kind=='AUXILIARY_LINE' or obj.get('asymptote') else 'secondaryShape' if kind=='LINE' and obj.get('dash') else 'tangent' if oid in tangent_lines else 'mainShape','layer':20 if kind=='AUXILIARY_LINE' else 40,'role':'auxiliary' if kind=='AUXILIARY_LINE' else 'line','dash':'5 4' if obj.get('asymptote') else '4 3' if kind=='AUXILIARY_LINE' or (kind=='LINE' and obj.get('dash')) else '',**({'stroke':PALETTE[obj['color']]['line'],'strokeWidth':COLORED_SEGMENT_WIDTH} if kind=='LINE' and obj.get('color') else {})},'auxiliary' if kind=='AUXILIARY_LINE' else 'line')
        elif kind=='SEGMENT' and obj.get('guide') is True:
            # E37: a light dotted guide line from a point of the main figure to its pulled-out copy (planeMarks.callouts link); labels keep clear of it like any line
            primitive({'id':oid,'kind':'line','from':vp.screen(value[0]),'to':vp.screen(value[1]),'token':'leaderLine','layer':25,'role':'guide','stroke':GUIDE_STROKE,'dash':'2 4'},'line')
        elif kind in {'SEGMENT','LEADER_LINE'}:
            a,b=vp.screen(value[0]),vp.screen(value[1]);origin=vp.screen((0,0));overlap=None
            # A SEGMENT lying on a displayed axis (both ends within 0.5 screen px of it) is hidden under the thinner axis stroke: draw it heavier and above the axis.
            if kind=='SEGMENT':
                if show_x and abs(a[1]-origin[1])<=.5 and abs(b[1]-origin[1])<=.5:overlap='x'
                elif show_y and abs(a[0]-origin[0])<=.5 and abs(b[0]-origin[0])<=.5:overlap='y'
                # The same for a SEGMENT on a drawn line (both ends within 0.5 screen px of it): heavier and above the line.
                elif any(math.hypot(l[0],l[1])>0 and all(abs(l[0]*p[0]+l[1]*p[1]+l[2])/math.hypot(l[0],l[1])*vp.sx<=.5 for p in value) for _,l in drawn_lines):overlap='line'
            # emphasis BOLD / ACCENT (a plane figure's one singled-out segment): the heavy stroke above the other segments, ACCENT also in red.
            emphasis=obj.get('emphasis') if kind=='SEGMENT' else None
            # color (C1): a segment of a colour group is drawn in the palette's line colour, a little heavier than a plain one and above the plain segments
            colored=obj.get('color') if kind=='SEGMENT' else None
            primitive({'id':oid,'kind':'line','from':a,'to':b,'token':'leaderLine' if kind=='LEADER_LINE' else 'axisOverlapShape' if overlap or emphasis else 'secondaryShape','layer':80 if kind=='LEADER_LINE' else 45 if overlap=='line' else 38 if emphasis else 35 if overlap else 31 if colored else 30,'role':'leader' if kind=='LEADER_LINE' else 'line',**({'axisOverlap':overlap} if overlap else {}),**({'dash':'6 4'} if kind=='SEGMENT' and obj.get('dash') else {}),**({'stroke':ACCENT_STROKE} if emphasis=='ACCENT' else {}),**({'stroke':PALETTE[colored]['line'],**({} if overlap else {'strokeWidth':COLORED_SEGMENT_WIDTH})} if colored else {})},'leader' if kind=='LEADER_LINE' else 'line')
            if kind=='SEGMENT' and obj.get('arrow'):
                # A ray / extension: arrowheads whose tips stand exactly on the segment's end points (START = the first point, END = the second).
                if obj['arrow'] not in {'START','END','BOTH'}:raise ValueError('INVALID_SEGMENT_ARROW')
                length=math.dist(a,b)
                if length<=24:raise ValueError('MARK_SEGMENT_TOO_SHORT:'+oid)
                for end,(tip,back) in {'START':(a,b),'END':(b,a)}.items():
                    if obj['arrow']!='BOTH' and obj['arrow']!=end:continue
                    ux,uy=(tip[0]-back[0])/length,(tip[1]-back[1])/length
                    # arrowInset (G3, a vector whose end point keeps its dot): the head stops at the dot's edge instead of lying under the dot
                    if obj.get('arrowInset') is True:tip=(tip[0]-ux*tokens['point'],tip[1]-uy*tokens['point'])
                    base=(tip[0]-ux*10,tip[1]-uy*10)
                    primitive({'id':oid+'-arrow-'+end.lower(),'kind':'polygon','points':[tip,(base[0]-uy*3.6,base[1]+ux*3.6),(base[0]+uy*3.6,base[1]-ux*3.6)],'token':'indicator','layer':62,'role':'indicator','fill':ACCENT_STROKE if emphasis=='ACCENT' else '#111','mark':'arrow','markId':oid,'markEnd':end,**({'stroke':ACCENT_STROKE} if emphasis=='ACCENT' else {})},'curve')
        elif kind=='CIRCLE':
            if obj.get('fill') and obj['fill']!='NONE':
                # graph overlay circle with fill (G6b): the whole disk shaded under every stroke, then the circle's own outline
                primitive({'id':oid+'-fill','kind':'circle','at':vp.screen(value.center),'radius':value.radius*vp.sx,'token':'secondaryShape','layer':10,'role':'region','fill':REGION_FILLS.get(obj['fill'],REGION_FILLS['LIGHT']),'noStroke':True})
            primitive({'id':oid,'kind':'circle','at':vp.screen(value.center),'radius':value.radius*vp.sx,'token':'mainShape','layer':40,'role':'circle'},'circle')
        elif kind=='POLYGON':
            # A simple closed polygon of displayed points (graph overlays): a light fill under the strokes, then its own closed outline.
            vertices=[vp.screen(p) for p in value]
            if obj.get('fill') and obj['fill']!='NONE':
                primitive({'id':oid+'-fill','kind':'polygon','points':vertices,'token':'secondaryShape','layer':10,'role':'region',**(region_paint(obj['fill']) if obj['fill'] in PALETTE else {'fill':REGION_FILLS.get(obj['fill'],REGION_FILLS['LIGHT'])}),'noStroke':True},'curve')
            # a polygon of a colour group (G12-2) also draws its outline in that colour's line colour
            primitive({'id':oid,'kind':'polyline','points':vertices+[vertices[0]],'token':'secondaryShape','layer':35,'role':'overlayPolygon',**({'stroke':PALETTE[obj['fill']]['line'],'strokeWidth':COLORED_SEGMENT_WIDTH} if obj.get('fill') in PALETTE else {})},'line')
            if obj.get('labelText') is not None:
                # An optional label (a formula such as b, or plain Korean text) inside the polygon where it has the most room, like a region label.
                if obj.get('labelKind','MATH')=='TEXT':
                    label={'id':oid+'-label','kind':'EQUATION_LABEL','target':oid,'text':obj['labelText'],'layoutText':obj['labelText'],'math':False,
                           'font':tokens['mathLabel'],'priority':2,'allowSuppress':False,'ownerRegion':[vertices],'labelGap':14}
                else:
                    tree=parse(obj['labelText']);markup=serialize(tree,'svg')
                    label={'id':oid+'-label','kind':'EQUATION_LABEL','target':oid,'text':serialize(tree,'plain'),'markup':markup,'tex':serialize(tree,'tex'),'math':True,'sourceMath':obj['labelText'],
                           'font':tokens['mathLabel'],'priority':2,'allowSuppress':False,'ownerRegion':[vertices],'labelGap':14}
                    label['layoutText']=''.join(ET.fromstring('<text>'+markup+'</text>').itertext())
                label['candidateCenters']=_region_label_centres([vertices],obstacles);label['at']=list(label['candidateCenters'][0]) if label['candidateCenters'] else list(vertices[0])
                labels.append(label)
        elif kind=='QUADRANT':
            # A coordinate quadrant (E31): the rectangle between the origin and the drawn window's edge in that quadrant, tinted under every stroke, and its Korean name inside it
            # where it has the most room. The window is the one the axes are drawn to, so the fill ends where the axes end.
            if not (show_x and show_y):raise ValueError('QUADRANT_REQUIRES_AXES:'+oid)
            xmin,xmax,ymin,ymax=vp.bounds;quadrant=obj['quadrant']
            if not (xmin<0<xmax and ymin<0<ymax):raise ValueError('QUADRANT_ORIGIN_OUTSIDE_VIEW:'+oid)
            corner_x=xmax if quadrant in (1,4) else xmin;corner_y=ymax if quadrant in (1,2) else ymin
            rectangle=[vp.screen((0,0)),vp.screen((corner_x,0)),vp.screen((corner_x,corner_y)),vp.screen((0,corner_y))]
            if obj.get('fill') and obj['fill']!='NONE':
                if obj['fill'] not in REGION_FILLS:raise ValueError('QUADRANT_FILL_UNSUPPORTED:'+oid)
                primitive({'id':oid+'-fill','kind':'polygon','points':rectangle,'token':'secondaryShape','layer':9,'role':'region','fill':REGION_FILLS[obj['fill']],'noStroke':True,'mark':'quadrant','markId':oid})
            if obj.get('labelText') is not None:
                label={'id':oid+'-label','kind':'EQUATION_LABEL','target':oid,'text':obj['labelText'],'layoutText':obj['labelText'],'math':False,'bindText':True,
                       'font':tokens['mathLabel'],'priority':3,'allowSuppress':False,'ownerRegion':[rectangle],'labelGap':14}
                label['candidateCenters']=_region_label_centres([rectangle],obstacles);label['at']=list(label['candidateCenters'][0]) if label['candidateCenters'] else list(rectangle[2])
                labels.append(label)
        elif kind=='CIRCULAR_ARC':
            primitive({'id':oid,'kind':'polyline','points':[vp.screen(p) for p in value.sample_points()],
                       'token':'axisOverlapShape' if obj.get('highlight') else 'mainShape','layer':46 if obj.get('highlight') else 40,'role':'circularArc',
                       'ownerPoints':[obj['startPoint'],obj['endPoint']],
                       'centerPoint':obj['centerPoint'],'ownerRadius':value.radius,'sweep':value.sweep,
                       **({'mark':'arc','markId':oid} if obj.get('highlight') else {}),
                       **({'dash':'6 4'} if obj.get('dash') else {}),
                       **({'stroke':PALETTE[obj['color']]['line']} if obj.get('color') else {})},'curve')   # color (G13c, C1): the arc wears the palette line colour
            if obj.get('labelText') is not None:
                middle=value.start_angle+value.sweep_radians/2;outward=vp.screen((value.center[0]+value.radius*math.cos(middle),value.center[1]+value.radius*math.sin(middle)))
                centre=vp.screen(value.center);ox,oy=outward[0]-centre[0],outward[1]-centre[1];norm=math.hypot(ox,oy)
                # Only directions that point away from the circle's centre: the label names the arc from outside.
                def alignment(direction):
                    dx=1 if 'E' in direction else -1 if 'W' in direction else 0;dy=1 if 'S' in direction else -1 if 'N' in direction else 0
                    return -(dx*ox+dy*oy)/(norm*math.hypot(dx,dy))
                directions=sorted(DIRECTIONS,key=alignment)
                arc_label=weighted(mark_label(oid+'-label',oid,obj['labelText'],obj.get('labelKind','DEGREE'),outward,{'directions':tuple(directions[:5]),'gaps':(14,24,32,48),'leaderOwned':[oid]},obj.get('unit')),obj)
                if obj.get('labelPlacement')=='LEADER':
                    # E32: a thin arc (a lens, a quarter arc between two others) writes its label on a leader that starts ON this arc, on either side of it
                    arc_label['arcLeader']={'anchors':_arc_leader_anchors(value,vp),'gaps':list(ARC_LEADER_GAPS),'ownerIds':[oid]}
                    arc_label['priority']=3   # after the region values: a label on a leader can stand a little further, a region value needs its room
                labels.append(arc_label)
        elif kind=='TRACE_ARC':
            # Construction traces (compass arcs): a thin solid arc of the declared radius around each intersection the trace produces.
            if not vp.equal:raise ValueError('TRACE_ARC_REQUIRES_EQUAL_UNITS')
            centre=value['center'];radius=value['radius'];span_degrees=value['spanDeg'];span=math.radians(span_degrees)
            steps=max(8,math.ceil(span_degrees/3))
            join=value.get('join')
            if join:
                # span JOIN: one continuous arc round the centre, counter-clockwise from its start
                steps=max(8,math.ceil(math.degrees(join['sweep'])/3))
                points=[vp.screen((centre[0]+radius*math.cos(join['start']+join['sweep']*i/steps),centre[1]+radius*math.sin(join['start']+join['sweep']*i/steps))) for i in range(steps+1)]
                primitive({'id':oid+'-1','kind':'polyline','points':points,'token':'auxiliary','layer':48,'role':'traceArc',
                           'mark':'trace','markId':oid,'markIndex':1,'markCount':1,
                           'centerPoint':obj['centerPoint'],'ownerRadius':radius,'sweep':'CCW','ownerPoints':[obj['centerPoint']]},'curve')
            else:
              for index,(_pid,_target,angle) in enumerate(value['through'],1):
                points=[vp.screen((centre[0]+radius*math.cos(angle-span/2+span*i/steps),centre[1]+radius*math.sin(angle-span/2+span*i/steps))) for i in range(steps+1)]
                primitive({'id':oid+'-'+str(index),'kind':'polyline','points':points,'token':'auxiliary','layer':48,'role':'traceArc',
                           'mark':'trace','markId':oid,'markIndex':index,'markCount':len(value['through']),
                           'centerPoint':obj['centerPoint'],'ownerRadius':radius,'sweep':'CCW','ownerPoints':[obj['centerPoint']]},'curve')
            if obj.get('labelText') is not None:
                _pid,_target,angle=value['through'][0]
                gap=10.0
                # labelAt (E8b): the label stands at the start / middle / end of the drawn arc or in a stated direction; a joined arc defaults to its middle.
                label_at=obj.get('labelAt');anchored=label_at is not None or bool(join)
                if label_at is not None or join:
                    arc_start,arc_sweep=(join['start'],join['sweep']) if join else (angle-span/2,span)
                    angle={'START':arc_start,'END':arc_start+arc_sweep,'MID':arc_start+arc_sweep/2,None:arc_start+arc_sweep/2}[label_at] if label_at in {'START','END','MID',None} else math.radians(label_at)
                anchor=vp.screen((centre[0]+(radius+gap/vp.sx)*math.cos(angle),centre[1]+(radius+gap/vp.sy)*math.sin(angle)))
                directions=outward_direction_order(anchor,vp.screen(centre)) if anchored else ('E','NE','N','SE','S','NW','W','SW')
                if obj.get('labelKind')=='TEXT' or obj.get('unit') is not None:
                    # a plain Korean order sign such as ㉠, or a radius length with its unit (3cm): the same owner-bound label as an arc's
                    label=weighted(mark_label(oid+'-label',oid,obj['labelText'],obj.get('labelKind','MATH'),anchor,{'directions':directions,'gaps':(8,12,18,26)},obj.get('unit')),obj)
                    label['font']=tokens['tickLabel']
                    labels.append(label)
                else:
                    labels.append({'id':oid+'-label','kind':'EQUATION_LABEL','target':oid,'text':obj['labelText'],'tex':obj['labelText'],'math':True,'sourceMath':obj['labelText'],
                                   'font':tokens['tickLabel'],'priority':0,'at':list(anchor),'allowSuppress':False,
                                   'directions':directions,'gaps':(8,12,18,26)})
        elif kind=='FILL_REGION':
            # A filled region: one even-odd <path> (shapes minus holes) with exact SVG arcs, drawn beneath every stroke. The label is placed inside it.
            if not vp.equal:raise ValueError('REGION_REQUIRES_EQUAL_UNITS')
            d_parts=[];polygons=[];owners=[];straight_edges=[]
            for loop in obj['loops']:
                current=loop['start'];first=vp.screen(geometry[current]);d_parts.append('M'+_num(first[0])+' '+_num(first[1]));dense=[first];owners.append(current)
                for step in loop['steps']:
                    p0=geometry[current];p1=geometry[step['to']];end=vp.screen(p1);arc=step.get('arc')
                    if arc is None:
                        # via (G6c): vertices of a sampled curve piece between the two displayed points; each is one L and one (short) straight edge
                        chain=[vp.screen(p0)]
                        for vertex in step.get('via') or []:
                            shown=vp.screen(tuple(vertex));d_parts.append('L'+_num(shown[0])+' '+_num(shown[1]));dense.append(shown);chain.append(shown)
                        d_parts.append('L'+_num(end[0])+' '+_num(end[1]));dense.append(end);chain.append(end);straight_edges.extend(zip(chain,chain[1:]))
                    elif arc.get('full'):
                        # a whole circle: two half arcs through the antipode of its start point
                        centre=geometry[arc['center']];radius=math.dist(p0,centre);owners.append(arc['center'])
                        anti=(2*centre[0]-p0[0],2*centre[1]-p0[1]);anti_screen=vp.screen(anti);screen_radius=radius*vp.sx;flag='0' if arc['sweep']=='CCW' else '1'
                        a0=math.atan2(p0[1]-centre[1],p0[0]-centre[0]);direction=1 if arc['sweep']=='CCW' else -1
                        d_parts.append('A'+_num(screen_radius)+' '+_num(screen_radius)+' 0 0 '+flag+' '+_num(anti_screen[0])+' '+_num(anti_screen[1]))
                        d_parts.append('A'+_num(screen_radius)+' '+_num(screen_radius)+' 0 0 '+flag+' '+_num(end[0])+' '+_num(end[1]))
                        dense.extend(vp.screen((centre[0]+radius*math.cos(a0+direction*2*math.pi*i/180),centre[1]+radius*math.sin(a0+direction*2*math.pi*i/180))) for i in range(1,180))
                        dense.append(end)
                    else:
                        centre=geometry[arc['center']];radius=math.dist(p0,centre);owners.append(arc['center'])
                        a0=math.atan2(p0[1]-centre[1],p0[0]-centre[0]);ccw=(math.atan2(p1[1]-centre[1],p1[0]-centre[0])-a0)%(2*math.pi)
                        angle=ccw if arc['sweep']=='CCW' else 2*math.pi-ccw;direction=1 if arc['sweep']=='CCW' else -1
                        screen_radius=radius*vp.sx
                        d_parts.append('A'+_num(screen_radius)+' '+_num(screen_radius)+' 0 '+('1' if angle>math.pi+1e-9 else '0')+' '+('0' if arc['sweep']=='CCW' else '1')+' '+_num(end[0])+' '+_num(end[1]))
                        count=max(8,math.ceil(math.degrees(angle)/2))
                        dense.extend(vp.screen((centre[0]+radius*math.cos(a0+direction*angle*i/count),centre[1]+radius*math.sin(a0+direction*angle*i/count))) for i in range(1,count))
                        dense.append(end)
                    current=step['to'];owners.append(current)
                dense.pop();d_parts.append('Z');polygons.append(dense)
            primitive({'id':oid,'kind':'path','d':' '.join(d_parts),'token':'secondaryShape','layer':10,'role':'region',**region_paint(obj['fill']),'noStroke':True,'fillRule':'evenodd',
                       'mark':'region','markId':oid,'ownerPoints':sorted(set(owners)),'fillPolygons':polygons})
            region_areas.append({'id':oid,'polygons':polygons})
            if obj.get('pattern')=='HATCH':
                # Real hatch strokes over the fill, clipped to the same even-odd area (no clip path, no second grey). They are part of the
                # region's paint (role 'region', like the fill), so a label is allowed to stand on them; the region observer checks the clip.
                for index,(start,end) in enumerate(_region_hatch_spans(polygons),1):
                    primitive({'id':oid+'-hatch-'+str(index),'kind':'line','from':start,'to':end,'token':'indicator','layer':11,
                               'role':'region','mark':'region-hatch','markId':oid,'markIndex':index})
            if obj.get('labelText') is not None:
                if obj.get('labelKind','MATH')=='TEXT':
                    # A visible Korean region name such as (가): plain text through the Korean typesetter, never parsed as math.
                    label={'id':oid+'-label','kind':'EQUATION_LABEL','target':oid,'text':obj['labelText'],'layoutText':obj['labelText'],'math':False,
                           'font':tokens['mathLabel'],'priority':2,'allowSuppress':False,'ownerRegion':polygons,'labelGap':14}
                else:
                    tree=parse(obj['labelText']);markup=serialize(tree,'svg')
                    label={'id':oid+'-label','kind':'EQUATION_LABEL','target':oid,'text':serialize(tree,'plain'),'markup':markup,'tex':serialize(tree,'tex'),'math':True,'sourceMath':obj['labelText'],
                           'font':tokens['mathLabel'],'priority':2,'allowSuppress':False,'ownerRegion':polygons,'labelGap':14}
                    label['layoutText']=''.join(ET.fromstring('<text>'+markup+'</text>').itertext())
                # labelWeight MATH (E32): a name/value/unit label is plain text drawn in the weight of a math label; labelAt (E32): the label stands at that place
                if obj.get('labelWeight')=='MATH':label['weight']='MATH';label['bindText']=True
                placement=obj.get('labelPlacement','AUTO');place=vp.screen(obj['labelAt']) if obj.get('labelAt') is not None else None
                if placement!='LEADER':
                    label['candidateCenters']=_region_label_centres(polygons,obstacles,near=(place[0],place[1],REGION_LABEL_AT_RADIUS_PX) if place else None)
                    label['at']=list(label['candidateCenters'][0]) if label['candidateCenters'] else list(polygons[0][0])
                else:label['at']=list(place) if place else list(polygons[0][0])
                if placement!='AUTO':
                    # LEADER / AUTO_LEADER (E32): the label outside the region on a leader from its outer boundary; the layout also needs every region's area to keep the label out of
                    # the other regions (filled in after the last object)
                    corners=[vp.screen(geometry[name]) for name in owners]
                    label['regionLeader']={'anchors':[],'inner':[],'gaps':list(REGION_LEADER_GAPS),'polygons':polygons,'near':list(place) if place else None,'only':placement=='LEADER','sideExempt':_value_names_its_quantity(obj)}
                    # LEADER asks for no search inside; but when no place outside the region reads as its value (every one stands beside the middle of a side it would read as the length of),
                    # the value is written inside the region (AUTO_LEADER has already tried the inside first)
                    if placement=='LEADER':label['regionLeader']['insideCentres']=_region_label_centres(polygons,obstacles,near=(place[0],place[1],REGION_LABEL_AT_RADIUS_PX) if place else None)
                    region_labels.append(label)
                labels.append(label)
        elif kind=='GRAPH_REGION':
            # A shaded band between two drawn graph boundaries (graph_plan regions): sample the exact rows named by the plan, then one even-odd
            # path painted beneath every stroke. The independent graph observer recomputes the rows from the plan and reads this path back.
            if obj['fill'] not in REGION_FILLS and obj['fill'] not in PALETTE:raise ValueError('GRAPH_REGION_FILL_UNSUPPORTED:'+oid)
            upper=_sample_graph_boundary(obj['upper'],vp);lower=_sample_graph_boundary(obj['lower'],vp)
            if len(upper)<2 or len(lower)<2:raise ValueError('GRAPH_REGION_BOUNDARY_SAMPLING_FAILED')
            if obj.get('windowClosed') is True:
                # A boundary that leaves the window (the steep side of a pole) is cut where it crosses the top or bottom edge: the fill is closed along that edge, from the crossing to
                # the region's own side x, so it has no empty wedge and never leaves the plot window.
                region_lo,region_hi=float(obj['domain'][0]),float(obj['domain'][1]);left_x=vp.screen((region_lo,vp.yMin))[0];right_x=vp.screen((region_hi,vp.yMin))[0]
                edges=(vp.screen((region_lo,vp.yMax))[1],vp.screen((region_lo,vp.yMin))[1])
                upper=_close_boundary_at_window(upper,left_x,right_x,edges);lower=_close_boundary_at_window(lower,left_x,right_x,edges)
            polygon=upper+list(reversed(lower))
            if any(b[0]<a[0] for a,b in zip(upper,upper[1:])) or any(b[0]<a[0] for a,b in zip(lower,lower[1:])):raise ValueError('GRAPH_REGION_BOUNDARY_NOT_INCREASING')
            d='M'+_num(polygon[0][0])+' '+_num(polygon[0][1])+' '+' '.join('L'+_num(x)+' '+_num(y) for x,y in polygon[1:])+' Z'
            primitive({'id':oid,'kind':'path','d':d,'token':'secondaryShape','layer':10,'role':'region',**region_paint(obj['fill']),'noStroke':True,'fillRule':'evenodd',
                       'mark':'graph-region','markId':oid,'fillPolygons':[polygon]})
            region_areas.append({'id':oid,'polygons':[polygon]})
            if obj.get('labelText') is not None:
                tree=parse(obj['labelText']);markup=serialize(tree,'svg')
                label={'id':oid+'-label','kind':'EQUATION_LABEL','target':oid,'text':serialize(tree,'plain'),'markup':markup,'tex':serialize(tree,'tex'),'math':True,'sourceMath':obj['labelText'],
                       'font':tokens['mathLabel'],'priority':2,'allowSuppress':False,'ownerRegion':[polygon],'labelGap':14}
                label['layoutText']=''.join(ET.fromstring('<text>'+markup+'</text>').itertext())
                label['candidateCenters']=_region_label_centres([polygon],obstacles);label['at']=list(label['candidateCenters'][0]) if label['candidateCenters'] else list(polygon[0])
                # A band too thin or too crowded to hold its name: the label stands outside it on a leader from its outer boundary (the same E32 leader a plane region uses). The anchors are
                # found after the last object, when every curve is drawn (a leader never crosses another curve).
                label['regionLeader']={'anchors':[],'gaps':list(REGION_LEADER_GAPS),'polygons':[polygon],'near':None,'only':False,'graphRegion':True,'corners':[list(polygon[0]),list(polygon[len(upper)-1]),list(polygon[len(upper)]),list(polygon[-1])]}
                region_labels.append(label)
                labels.append(label)
        elif kind=='FUNCTION_GRAPH':
            result=sample(obj['expression'],obj['domain'],vp,critical_x=obj.get('criticalX',[]),breaks=obj.get('breaks',[]),clip_refine=obj.get('clipRefine') is True)
            sampling.append({'id':oid,**{k:v for k,v in result.items() if k!='branches'}})
            # The pieces of one piecewise function (branch PIECE_n) are all the main curve, not a first curve and secondary ones.
            main=graph_index==0 or str(obj.get('branch','')).startswith(('PIECE_','G_PIECE_'))
            curve_style=obj.get('curveStyle')
            for index,branch in enumerate(result['branches']):
                primitive({'id':oid+'-branch-'+str(index),'kind':'polyline','points':[vp.screen(p) for p in branch],'token':'mainCurve' if main else 'secondaryCurve','layer':41 if obj.get('curveWeight')=='BOLD' else 40 if main else 35,'role':'curve',**({'branch':obj['branch']} if 'branch' in obj else {}),**({'dash':'6 4'} if curve_style=='DASHED' else {'stroke':ACCENT_STROKE} if curve_style=='ACCENT' else {}),**({'stroke':PALETTE[obj['color']]['line']} if obj.get('color') else {}),**({'strokeWidth':BOLD_CURVE_WIDTH} if obj.get('curveWeight')=='BOLD' else {})},'curve')
            graph_index+=1
        elif kind=='PERPENDICULAR_MARK':
            at=vp.screen(obj['at']);vectors=[]
            for ref in obj['refs']:
                line=geometry[ref];dx,dy=line.b*vp.sx,line.a*vp.sy;norm=math.hypot(dx,dy)
                vectors.append((dx/norm*tokens['rightAngleSize'],dy/norm*tokens['rightAngleSize']))
            u,v=vectors
            pts=[(at[0]+u[0],at[1]+u[1]),(at[0]+u[0]+v[0],at[1]+u[1]+v[1]),(at[0]+v[0],at[1]+v[1])]
            primitive({'id':oid,'kind':'polyline','points':pts,'token':'indicator','layer':60,'role':'indicator'},'curve')
        elif kind=='ANGLE_MARK':
            if not vp.equal:raise ValueError('ANGLE_REQUIRES_EQUAL_UNITS')
            a,v,b=(vp.screen(geometry[r]) for r in obj['refs']);start=math.atan2(a[1]-v[1],a[0]-v[0]);end=math.atan2(b[1]-v[1],b[0]-v[0]);delta=(end-start+math.pi)%(2*math.pi)-math.pi
            if obj.get('straight') is True:
                # a straight angle is a half turn either way round: the one whose middle direction points to the named screen side
                want=STRAIGHT_SIDE_VECTORS[obj['straightSide']];turns=(math.pi,-math.pi)
                scores=[math.cos(start+turn/2)*want[0]+math.sin(start+turn/2)*want[1] for turn in turns]
                if max(scores)<0.2:raise ValueError('ANGLE_STRAIGHT_SIDE_AMBIGUOUS:'+oid)
                delta=turns[scores.index(max(scores))]
            if obj.get('outer') is True:delta=delta-2*math.pi if delta>0 else delta+2*math.pi
            pts=[(v[0]+tokens['angleArcRadius']*math.cos(start+delta*i/32),v[1]+tokens['angleArcRadius']*math.sin(start+delta*i/32)) for i in range(33)]
            square=oid in spec['displayFacts'].get('squareAngleIds',[])
            if square:
                if abs(obj['value']-90)>1e-9:raise ValueError('SQUARE_REQUIRES_RIGHT_ANGLE')
                size=obj.get('squareSize',tokens['rightAngleSize']);u=[(a[i]-v[i])/math.dist(a,v)*size for i in range(2)];w=[(b[i]-v[i])/math.dist(b,v)*size for i in range(2)]
                pts=[(v[0]+u[0],v[1]+u[1]),(v[0]+u[0]+w[0],v[1]+u[1]+w[1]),(v[0]+w[0],v[1]+w[1])]
                if obj.get('labelText') is not None:
                    # an expression beside the right angle mark (3x, 3x=90°): inside the right angle next to the square, or on a leader from the square's far corner
                    middle=start+delta/2;reach=size*math.sqrt(2);rays=min(math.dist(a,v),math.dist(b,v))
                    labels.append(mark_label(oid+'-label',oid,obj['labelText'],obj.get('labelKind','MATH'),(v[0]+reach*math.cos(middle),v[1]+reach*math.sin(middle)),{'wedgeSearch':{'vertex':list(v),'bisector':middle,'start':start,'delta':delta,'rMin':reach+4.0,'rMax':max(reach+12.0,min(reach+44.0,.9*rays)),'rFar':max(reach+12.0,.92*rays),'arcRadius':reach,'farDistance':ANGLE_LABEL_FAR_DISTANCE_PX},'gaps':(24,32,48,64),'leaderOwned':[oid]}))
            elif obj.get('arcs') is not None:
                # Textbook angle marks: 1-3 concentric arcs (equal angles share the count) around the vertex, from one ray to the other,
                # with a small light sector filling the wedge up to the outermost arc (style SECTOR, the default); style ARC keeps strokes only.
                count=obj['arcs'];rays=min(math.dist(a,v),math.dist(b,v))
                if isinstance(count,bool) or not isinstance(count,int) or not 1<=count<=3:raise ValueError('ANGLE_ARC_COUNT_INVALID')
                style=obj.get('style','SECTOR')
                if style not in {'SECTOR','ARC'}:raise ValueError('ANGLE_MARK_STYLE_INVALID')
                ring=obj.get('ring',1);first=min(28.0,max(16.0,.25*rays))+9.0*(ring-1);arc_gap=4.5
                if obj.get('arcScale')=='PROPORTIONAL':
                    # (G11) a pulled-out angle keeps its arcs in proportion to the drawn rays (the fixed 28 px cap does not apply): the first arc at 0.30 of the ray, clamped to [16 px, 0.55 of the ray]
                    arc_gap=max(4.5,.04*rays);first=min(max(.30*rays,16.0),.55*rays)+2*arc_gap*(ring-1)
                compact=False
                if rays<first+arc_gap*(count-1)+8:
                    if ring!=1 or obj.get('angleDimension') is not None or rays<ANGLE_SHORTEST_RAY_PX:
                        raise ValueError('MARK_SEGMENT_TOO_SHORT:'+oid)
                    if rays<ANGLE_PULLED_MIN_RAY_PX:
                        # (CL) Just below the pulled form's minimum, keep the arcs inside the short ray.
                        arc_gap=2.5
                        first=max(3.0,.55*rays-arc_gap*(count-1))
                        compact=True
                    else:
                        arc_gap=ANGLE_COMPACT_GAP_PX
                        first=max(ANGLE_COMPACT_MIN_RADIUS_PX,.6*rays-arc_gap*(count-1))
                        if rays<ANGLE_COMPACT_MIN_RAY_PX or first+arc_gap*(count-1)>rays-3:
                            first=ANGLE_PULLED_RADIUS_PX
                        else:
                            compact=True
                steps=max(16,math.ceil(abs(math.degrees(delta))/4));outer_radius=first+arc_gap*(count-1)
                if obj.get('angleDimension') is not None:
                    # (G11) the angle as a dimension: one arc at radiusFactor times the shorter ray (1.15 by default), an arrowhead at each end, and the rays prolonged to the arc when it stands beyond them
                    if count!=1 or style!='ARC':raise ValueError('ANGLE_DIMENSION_STYLE_INVALID:'+oid)
                    radius=obj['angleDimension'].get('radiusFactor',1.15)*rays;outer_radius=radius
                    if radius*abs(delta)<2*DIM_ARROW_LENGTH_PX+8:raise ValueError('ANGLE_DIMENSION_TOO_NARROW:'+oid)
                    sign=1.0 if delta>0 else -1.0
                    for part,theta,out_sign,end in (('arrow-from',start,-1.0,a),('arrow-to',start+delta,1.0,b)):
                        tip=(v[0]+radius*math.cos(theta),v[1]+radius*math.sin(theta));out=(-math.sin(theta)*sign*out_sign,math.cos(theta)*sign*out_sign)
                        base=(tip[0]-out[0]*DIM_ARROW_LENGTH_PX,tip[1]-out[1]*DIM_ARROW_LENGTH_PX)
                        primitive({'id':oid+'-'+part,'kind':'polygon','points':[tip,(base[0]-out[1]*DIM_ARROW_HALF_WIDTH_PX,base[1]+out[0]*DIM_ARROW_HALF_WIDTH_PX),(base[0]+out[1]*DIM_ARROW_HALF_WIDTH_PX,base[1]-out[0]*DIM_ARROW_HALF_WIDTH_PX)],'token':'indicator','layer':60,'role':'indicator','fill':'#111','mark':'angle-dimension','markId':oid,'markPart':part},'curve')
                        reach=math.dist(end,v)
                        if radius>reach+DIM_EXT_GAP_PX+2:
                            ray=((end[0]-v[0])/reach,(end[1]-v[1])/reach)
                            primitive({'id':oid+'-'+('ext-from' if part=='arrow-from' else 'ext-to'),'kind':'line','from':(v[0]+ray[0]*(reach+DIM_EXT_GAP_PX),v[1]+ray[1]*(reach+DIM_EXT_GAP_PX)),'to':(v[0]+ray[0]*(radius+DIM_ARROW_OVERSHOOT_PX),v[1]+ray[1]*(radius+DIM_ARROW_OVERSHOOT_PX)),'token':'indicator','layer':52,'role':'indicator','mark':'angle-dimension','markId':oid,'markPart':'ext-from' if part=='arrow-from' else 'ext-to'},'curve')
                angle_sectors[oid]=([v[0],v[1]],start,delta,outer_radius)
                if obj.get('over'):angle_over[oid]=set(obj['over'])
                if style=='SECTOR':
                    # The fill's boundary is the outermost arc, so the darkest edge of the wedge is a real stroke drawn over it.
                    wedge=[v]+[(v[0]+outer_radius*math.cos(start+delta*i/steps),v[1]+outer_radius*math.sin(start+delta*i/steps)) for i in range(steps+1)]
                    primitive({'id':oid+'-sector','kind':'polygon','points':wedge,'token':'secondaryShape','layer':12,'role':'angleSector','mark':'angle','markId':oid,'markIndex':0,'markCount':count,'markSide':'OUTER' if obj.get('outer') is True else 'INNER',**(region_paint(obj.get('fillColor') or obj['color']) if obj.get('fillColor') or obj.get('color') else {'fill':SECTOR_FILL}),'noStroke':True,'ownerPoints':obj['refs']})
                group_stroke=PALETTE[obj['color']]['line'] if obj.get('color') else ANGLE_EMPHASIS_STROKES.get(obj.get('emphasisGroup'))
                for k in range(count):
                    radius=outer_radius if obj.get('angleDimension') is not None else first+arc_gap*k
                    primitive({'id':oid+'-arc-'+str(k+1),'kind':'polyline','points':[(v[0]+radius*math.cos(start+delta*i/steps),v[1]+radius*math.sin(start+delta*i/steps)) for i in range(steps+1)],'token':'secondaryShape','layer':60,'role':'indicator','ownerPoints':obj['refs'],'mark':'angle','markId':oid,'markIndex':k+1,'markCount':count,'markSide':'OUTER' if obj.get('outer') is True else 'INNER',**({'stroke':group_stroke} if group_stroke else {})},'curve')
                if obj.get('angleDimension') is None:
                    # pulled arc: each ray the arc stands beyond is prolonged to it by a thin line (a ray that reaches the arc needs none)
                    for part,theta,end in (('ext-from',start,a),('ext-to',start+delta,b)):
                        reach=math.dist(end,v)
                        if outer_radius<=reach+ANGLE_PULLED_EXT_BEYOND_PX:continue
                        ray=(math.cos(theta),math.sin(theta))
                        primitive({'id':oid+'-'+part,'kind':'line','from':(v[0]+ray[0]*(reach+DIM_EXT_GAP_PX/2),v[1]+ray[1]*(reach+DIM_EXT_GAP_PX/2)),'to':(v[0]+ray[0]*(outer_radius+DIM_ARROW_OVERSHOOT_PX),v[1]+ray[1]*(outer_radius+DIM_ARROW_OVERSHOOT_PX)),'token':'indicator','layer':52,'role':'indicator','mark':'angle','markId':oid,'markPart':part,'dash':'3 3',**({'stroke':group_stroke} if group_stroke else {})},'curve')
                if obj.get('labelText') is not None:
                    middle=start+delta/2;anchor=(v[0]+outer_radius*math.cos(middle),v[1]+outer_radius*math.sin(middle))
                    label_reach=max(math.dist(a,v),math.dist(b,v)) if compact else rays   # (CL) a compact mark's label may stand as far out as the longer ray reaches
                    labels.append(mark_label(oid+'-label',oid,obj['labelText'],obj.get('labelKind','DEGREE'),anchor,{'wedgeSearch':{'vertex':list(v),'bisector':middle,'start':start,'delta':delta,'rMin':outer_radius+4.0,'rMax':max(outer_radius+12.0,min(outer_radius+44.0,.9*label_reach)),'rFar':max(outer_radius+12.0,.92*label_reach),'arcRadius':outer_radius,'farDistance':ANGLE_LABEL_FAR_DISTANCE_PX,**({'forceLeader':True} if obj.get('labelPlacement')=='LEADER' else {})},'gaps':(24,32,48,64),'leaderOwned':[oid+'-arc-'+str(k+1) for k in range(count)]}))
                continue
            primitive({'id':oid,'kind':'polyline','points':pts,'token':'secondaryShape' if 'squareSize' in obj else 'indicator','layer':60,'role':'indicator',
                       **({'coordinatePrecision':12} if square else {})},'curve')
        elif kind=='DIMENSION_LINE':
            if not vp.equal:raise ValueError('DIMENSION_REQUIRES_EQUAL_UNITS')
            p,q=vp.screen(value['from']),vp.screen(value['to']);style=obj.get('style','BAR')
            inline=style=='INLINE';extension=obj.get('extension','FULL')
            length,d,n,dist=dimension_frame(p,q,obj['side'],obj.get('offset',1),oid,obj.get('offsetPx',DIM_FIRST_PX),inline)
            if length<DIM_MIN_LENGTH_PX:raise ValueError('DIMENSION_TOO_SHORT:'+oid)
            if style=='CURVE':dist=dimension_curve_sagitta(dist,length)
            at=lambda base,u,v:(base[0]+d[0]*u+n[0]*v,base[1]+d[1]*u+n[1]*v)
            def dim_primitive(part,shape,token,**fields):
                primitive({'id':oid+'-'+part,'kind':shape,'token':token,'layer':52,'role':'indicator','mark':'dimension','markId':oid,'markPart':part,**fields},'curve')
            foot_from,foot_to=at(p,0,dist),at(q,0,dist)
            centered=False
            if inline:
                # E32: the length of a segment inside the figure, written on the segment itself: an arrowhead inside each of its two points pointing at the point, no line of its own
                for part,base,out in (('arrow-from',p,(-d[0],-d[1])),('arrow-to',q,d)):
                    tip=(base[0]-out[0]*DIM_INLINE_TIP_INSET_PX,base[1]-out[1]*DIM_INLINE_TIP_INSET_PX);back=(tip[0]-out[0]*DIM_ARROW_LENGTH_PX,tip[1]-out[1]*DIM_ARROW_LENGTH_PX)
                    dim_primitive(part,'polygon','indicator',points=[tip,(back[0]-out[1]*DIM_ARROW_HALF_WIDTH_PX,back[1]+out[0]*DIM_ARROW_HALF_WIDTH_PX),(back[0]+out[1]*DIM_ARROW_HALF_WIDTH_PX,back[1]-out[0]*DIM_ARROW_HALF_WIDTH_PX)],fill='#111')
            elif style=='CURVE':
                curve=dimension_curve_points(p,q,n,dist)
                size=(dimension_label_sizes or {}).get(oid+'-label')
                arms=center_gap_curve_parts(curve,d,size) if obj.get('labelPlacement')=='CENTER_GAP' and size is not None else None
                if arms is None:
                    dim_primitive('curve','polyline','auxiliary',points=curve,dash=DIM_CURVE_DASH)
                else:
                    centered=True
                    for part,arm in zip(('curve-from','curve-to'),arms):
                        dim_primitive(part,'polyline','auxiliary',points=arm,dash=DIM_CURVE_DASH)
            elif style=='BRACE':
                start=dist-2*DIM_BRACE_RADIUS_PX
                if start<DIM_EXT_GAP_PX+2:raise ValueError('DIMENSION_BRACE_TOO_NEAR:'+oid)
                if length<4*DIM_BRACE_RADIUS_PX+16:raise ValueError('DIMENSION_TOO_SHORT:'+oid)
                dim_primitive('brace','polyline','auxiliary',points=[at(p,u,v) for u,v in brace_points(length,start,dist)])
            else:
                end_pad=DIM_TICK_HALF_PX if style=='BAR' else -DIM_ARROW_OVERSHOOT_PX
                if extension!='NONE' and dist-end_pad<DIM_EXT_GAP_PX+2:raise ValueError('DIMENSION_OFFSET_TOO_NEAR:'+oid)
                for part,base in (('ext-from',p),('ext-to',q)):
                    if extension=='NONE':continue
                    dim_primitive(part,'line','indicator',**{'from':at(base,0,DIM_EXT_GAP_PX),'to':at(base,0,dist-end_pad)})
                dim_primitive('line','line','auxiliary',**{'from':foot_from,'to':foot_to})
                if style=='BAR':
                    for part,foot in (('tick-from',foot_from),('tick-to',foot_to)):
                        dim_primitive(part,'line','auxiliary',**{'from':(foot[0]-n[0]*DIM_TICK_HALF_PX,foot[1]-n[1]*DIM_TICK_HALF_PX),'to':(foot[0]+n[0]*DIM_TICK_HALF_PX,foot[1]+n[1]*DIM_TICK_HALF_PX)})
                else:
                    for part,tip,out in (('arrow-from',foot_from,(-d[0],-d[1])),('arrow-to',foot_to,d)):
                        base=(tip[0]-out[0]*DIM_ARROW_LENGTH_PX,tip[1]-out[1]*DIM_ARROW_LENGTH_PX)
                        dim_primitive(part,'polygon','indicator',points=[tip,(base[0]-out[1]*DIM_ARROW_HALF_WIDTH_PX,base[1]+out[0]*DIM_ARROW_HALF_WIDTH_PX),(base[0]+out[1]*DIM_ARROW_HALF_WIDTH_PX,base[1]-out[0]*DIM_ARROW_HALF_WIDTH_PX)],fill='#111')
            # The label stands on the outer side of the dimension line (of the brace's tip), centred on it; the layout slides it along the line when the middle is taken.
            anchor=at(p,length/2,dist)
            if centered:
                placement={'candidateCenters':[list(anchor)],'allowPanel':False}
            else:
                placement={'dimensionPlacement':{'anchor':list(anchor),'normal':list(n),'tangent':list(d),'length':length,'gaps':DIM_INLINE_LABEL_GAPS if inline else DIM_AUTO_LABEL_GAPS if obj.get('autoOffset') else DIM_LABEL_GAPS,'slides':DIM_LABEL_SLIDES}}
            labels.append(weighted(mark_label(oid+'-label',oid,obj['labelText'],obj.get('labelKind','MATH'),anchor,placement,obj.get('unit')),obj))
        elif kind=='PATH_LABEL':
            # One label for the whole length of a bent path: it stands off the path, tied to it by a visible leader that starts ON a drawn segment of the path.
            path=[vp.screen(p) for p in value['points']];lengths=[math.dist(a,b) for a,b in zip(path,path[1:])];total=sum(lengths)
            def along(distance):
                for (a,b),length in zip(zip(path,path[1:]),lengths):
                    if distance<=length+1e-9:t=distance/length;return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
                    distance-=length
                return path[-1]
            anchors=[]
            for fraction in PATH_LABEL_ANCHOR_FRACTIONS:
                anchor=along(total*fraction)
                if all(math.dist(anchor,other)>=1.0 for other in anchors):anchors.append(anchor)
            for (a,b),length in sorted(zip(zip(path,path[1:]),lengths),key=lambda row:-row[1]):          # then the middle of every segment, longest first
                anchor=((a[0]+b[0])/2,(a[1]+b[1])/2)
                if all(math.dist(anchor,other)>=1.0 for other in anchors):anchors.append(anchor)
            # A leader that starts where the path crosses or nears another stroke would read as that stroke's label: anchors that stand clear of every other stroke
            # (the segment the anchor is on excepted) come first; within that, the order above (the middle of the path first) stays.
            def clearance(anchor):
                nearest=PATH_LABEL_CLEAR_PX
                for o in obstacles:
                    geometry_o=o.get('geometry')
                    if o.get('kind') in {'line','curve','auxiliary','axis'} and isinstance(geometry_o,(list,tuple)):
                        for c,e in zip(geometry_o,geometry_o[1:]):
                            gap=point_segment_distance(anchor,c,e)
                            if gap>1e-6:nearest=min(nearest,gap)
                    elif o.get('kind')=='point' and isinstance(geometry_o,(list,tuple)) and len(geometry_o)>=3:nearest=min(nearest,math.dist(anchor,geometry_o[:2])-geometry_o[2])
                return nearest
            anchors.sort(key=lambda anchor:-clearance(anchor))
            if obj.get('anchorAt') is not None:
                # E37: the leader starts where the author says (a fraction of the path's length), sliding only a little along the path; the other places are not tried
                anchors=[]
                for slide in PATH_LABEL_ANCHOR_SLIDES:
                    t=obj['anchorAt']+slide
                    if 0.02<=t<=0.98:
                        spot=along(total*t)
                        if all(math.dist(spot,other)>=1.0 for other in anchors):anchors.append(spot)
            closed=obj.get('closed') is True
            if closed:
                # a perimeter label: the leader starts on a side, away from the corners, and the label stands outside the figure; the corners themselves
                # come last (where dimension lines cover every side, a leader leaving a corner diagonally is the one way out between them)
                clear_of_corners=[a for a in anchors if all(math.dist(a,v)>=PATH_LABEL_CORNER_CLEAR_PX for v in path)]
                anchors=clear_of_corners+[v for v in path[:-1] if all(math.dist(v,a)>=1.0 for a in clear_of_corners)]
            site={'ids':list(obj['segments'])+(list(obj['refs']) if closed else []),'anchors':[list(a) for a in anchors],'gaps':PATH_LABEL_GAPS,**({'outside':[list(p) for p in path[:-1]]} if closed else {})}
            def side_normal(anchor):
                a,b=min(zip(path,path[1:]),key=lambda pair:point_segment_distance(anchor,pair[0],pair[1]))
                length=math.dist(a,b);dx,dy=(b[0]-a[0])/length,(b[1]-a[1])/length
                return [dy,-dx] if obj['side']=='LEFT' else [-dy,dx]
            if obj.get('side') is not None:
                # E37: the label stands on the LEFT or RIGHT of the path (walking from its first point to its last, as the page shows it: y points down, so the left normal of (dx,dy) is (dy,-dx))
                site['sideNormals']=[side_normal(a) for a in anchors]
            if obj.get('leader')=='NEVER':site['leaderNever']=True
            elif not closed:
                # (G11) the second round (label_layout), tried only when no place above found room (a narrow vertex crowds the path's own surroundings): the anchor slides farther,
                # the box stands farther out on a longer leader, and the side may lean a little less. Nothing here is read when the first round succeeds.
                base=obj.get('anchorAt',0.5);more=[];away=(1,-1) if base<=0.5 else (-1,1)
                for sign in away:
                    for slide in PATH_LABEL_FALLBACK_SLIDES:
                        t=base+sign*slide
                        if 0.04<=t<=0.96:
                            spot=along(total*t)
                            if all(math.dist(spot,other)>=1.0 for other in anchors+more):more.append(spot)
                # PATH_LABEL_LEADER_ON_LABELED_PIECE: no second-round leader starts on a piece that already carries another length (labeledPieces)
                def piece_of(anchor):return min(range(len(path)-1),key=lambda i:point_segment_distance(anchor,path[i],path[i+1]))
                blocked=set(obj.get('labeledPieces',()))
                if blocked:
                    more=[a for a in more if piece_of(a) not in blocked]
                site['firstOk']=[piece_of(a) not in blocked for a in anchors]
                site['fallback']={'anchors':[list(a) for a in more],'gaps':PATH_LABEL_FALLBACK_GAPS,'farGaps':PATH_LABEL_FALLBACK_FAR_GAPS,
                                  **({'sideNormals':[side_normal(a) for a in more],'allNormals':[side_normal(a) for a in anchors+more]} if obj.get('side') is not None else {})}
            labels.append(weighted(mark_label(oid+'-label',oid,obj['labelText'],obj.get('labelKind','MATH'),anchors[0],{'pathOwned':site},obj.get('unit')),obj))
        elif kind in {'EQUAL_MARK','PARALLEL_MARK'}:
            # A ref is a segment, or (parallels[].lines, E31) a displayed line: its drawn chord inside the window, with the places where other lines and the axes cross it kept clear.
            ends=[];crossings=[]
            for r in obj['refs']:
                g=geometry[r]
                if isinstance(g,Line):
                    hits=clip_line(g,vp.bounds)
                    if len(hits)!=2:raise ValueError('MARK_LINE_NOT_IN_VIEW:'+r)
                    ends.append((vp.screen(hits[0]),vp.screen(hits[1])))
                    mine=[g.a,g.b,g.c]
                    others=[coefficients for line_id,coefficients in drawn_lines if line_id!=r]+([[0.,1.,0.]] if show_x else [])+([[1.,0.,0.]] if show_y else [])
                    here=[]
                    for a2,b2,c2 in others:
                        det=mine[0]*b2-a2*mine[1]
                        if abs(det)<=1e-12:continue
                        here.append(vp.screen(((mine[1]*c2-b2*mine[2])/det,(mine[2]*a2-c2*mine[0])/det)))
                    crossings.append(here)
                else:
                    ends.append((vp.screen(g[0]),vp.screen(g[1])));crossings.append([])
            count=obj['count']
            mark_stroke={'stroke':PALETTE[obj['color']]['line']} if obj.get('color') else {}   # color (C1): the ticks / arrows wear the group's line colour
            reference=(ends[0][1][0]-ends[0][0][0],ends[0][1][1]-ends[0][0][1])
            paths=obj.get('paths',{})
            for index,(ref,(p,q)) in enumerate(zip(obj['refs'],ends)):
                if ref in paths:
                    # E32: one mark for a whole path of pieces (B-E-D): at the path's middle (by length) or at the nearest of a few other places clear of every displayed point,
                    # the inner joints (E) above all; on whichever piece that place falls
                    chain=_segment_chain([geometry[s] for s in paths[ref]],vp);pieces=list(zip(chain,chain[1:]));piece_lengths=[math.dist(a,b) for a,b in pieces];total=sum(piece_lengths)
                    if total<30+6*count and total<COMPACT_TICK_BASE_PX+(9 if obj.get('markStyle')=='CIRCLE' else 5 if kind=='EQUAL_MARK' else 6)*(count-1):raise ValueError('MARK_SEGMENT_TOO_SHORT:'+ref)
                    def locate(t,pieces=pieces,piece_lengths=piece_lengths,total=total):
                        distance=t*total
                        for (a,b),piece in zip(pieces,piece_lengths):
                            if distance<=piece+1e-9:
                                f=distance/piece;return (a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f),((b[0]-a[0])/piece,(b[1]-a[1])/piece)
                            distance-=piece
                        a,b=pieces[-1];piece=piece_lengths[-1];return b,((b[0]-a[0])/piece,(b[1]-a[1])/piece)
                    ends_of_path=(chain[0],chain[-1])
                    room=lambda t,locate=locate,ends_of_path=ends_of_path:min([math.dist(locate(t)[0],at) for at in [*point_marks,*mark_spots] if math.dist(at,ends_of_path[0])>1e-6 and math.dist(at,ends_of_path[1])>1e-6]+[1e9])
                    path_mark=obj.get('pathMark','AUTO')
                    if path_mark=='TICK':
                        # the nearest clear place on the path (the middle first); the author accepts that the ticks stand on one piece
                        spots=[.5,.3,.7,.2,.8];spot=next((t for t in spots if room(t)>=10*count+12),max(spots,key=room))
                        if room(spot)<EQUAL_PATH_CLEAR_PX:raise ValueError('EQUAL_MARK_PATH_NO_ROOM:'+ref)
                        mid,d=locate(spot);n=(-d[1],d[0]);mark_spots.append(mid)
                    elif path_mark=='AUTO' and room(0.5)>=10*count+12:
                        mid,d=locate(0.5);n=(-d[1],d[0]);mark_spots.append(mid)
                    else:
                        # the middle of the path is too near an inner joint (E of B-E-D): a tick there would sit on one piece and read as that piece's length. The whole path gets a thin
                        # bracket beside it instead, with the ticks at the bracket's middle (a straight path only)
                        bracket=_equal_path_bracket(chain,[o for o in obstacles if o.get('id') not in paths[ref]])
                        if bracket is None:raise ValueError('EQUAL_MARK_PATH_NO_ROOM:'+ref)
                        n,pa,pb,caps=bracket;d=((pb[0]-pa[0])/math.dist(pa,pb),(pb[1]-pa[1])/math.dist(pa,pb));mid=((pa[0]+pb[0])/2,(pa[1]+pb[1])/2);mark_spots.append(mid)
                        for part,(c0,c1) in (('line',(pa,pb)),('cap-from',caps[0]),('cap-to',caps[1])):
                            primitive({'id':oid+'-'+ref+'-bracket-'+part,'kind':'line','from':c0,'to':c1,'token':'indicator','layer':55,'role':'indicator','mark':'equal-bracket','markId':oid,'markSegment':ref,'markPart':part,**mark_stroke},'curve')
                else:
                    length=math.dist(p,q)
                    if length<30+6*count and length<COMPACT_TICK_BASE_PX+(9 if obj.get('markStyle')=='CIRCLE' else 5 if kind=='EQUAL_MARK' else 6)*(count-1):raise ValueError('MARK_SEGMENT_TOO_SHORT:'+ref)
                    d=((q[0]-p[0])/length,(q[1]-p[1])/length);n=(-d[1],d[0])
                    # The marks sit at the middle of the segment, or at the nearest of a few other places that keeps clear of any displayed point (a midpoint M, a foot H).
                    spots=[.5,.3,.7,.2,.8] if not crossings[index] else [.5,.35,.65,.25,.75,.2,.8];room=lambda t:min([math.dist((p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t),at) for at in [*point_marks,*mark_spots,*crossings[index]] if math.dist(at,p)>1e-6 and math.dist(at,q)>1e-6]+[1e9])
                    spot=next((t for t in spots if room(t)>=10*count+12),max(spots,key=room))
                    mid=(p[0]+(q[0]-p[0])*spot,p[1]+(q[1]-p[1])*spot);mark_spots.append(mid)
                if kind=='PARALLEL_MARK' and d[0]*reference[0]+d[1]*reference[1]<0:d=(-d[0],-d[1]);n=(-d[1],d[0])
                for i in range(count):
                    shift=(i-(count-1)/2)*(5 if kind=='EQUAL_MARK' else 6);c=(mid[0]+d[0]*shift,mid[1]+d[1]*shift)
                    if kind=='EQUAL_MARK' and obj.get('markStyle')=='CIRCLE':
                        # E32: a small open circle on the segment instead of a tick (the fourth, fifth ... equal group); two circles stand 9 px apart
                        c=(mid[0]+d[0]*(i-(count-1)/2)*EQUAL_CIRCLE_PITCH_PX,mid[1]+d[1]*(i-(count-1)/2)*EQUAL_CIRCLE_PITCH_PX)
                        primitive({'id':oid+'-'+ref+'-'+str(i+1),'kind':'circle','at':c,'radius':EQUAL_CIRCLE_RADIUS_PX,'token':'secondaryShape','layer':55,'role':'indicator','mark':'equal','markId':oid,'markSegment':ref,'markIndex':i+1,'markCount':count,**mark_stroke},'circle')
                    elif kind=='EQUAL_MARK':
                        primitive({'id':oid+'-'+ref+'-'+str(i+1),'kind':'line','from':(c[0]-n[0]*5.5,c[1]-n[1]*5.5),'to':(c[0]+n[0]*5.5,c[1]+n[1]*5.5),'token':'secondaryShape','layer':55,'role':'indicator','mark':'equal','markId':oid,'markSegment':ref,'markIndex':i+1,'markCount':count,**mark_stroke},'curve')
                    else:
                        tip=(c[0]+d[0]*3.5,c[1]+d[1]*3.5);back=(c[0]-d[0]*3.5,c[1]-d[1]*3.5)
                        primitive({'id':oid+'-'+ref+'-'+str(i+1),'kind':'polyline','points':[(back[0]+n[0]*4.5,back[1]+n[1]*4.5),tip,(back[0]-n[0]*4.5,back[1]-n[1]*4.5)],'token':'secondaryShape','layer':55,'role':'indicator','mark':'parallel','markId':oid,'markSegment':ref,'markIndex':i+1,'markCount':count,**mark_stroke},'curve')
        elif kind in {'POINT_NAME','COORDINATE_LABEL','EQUATION_LABEL','GRAPH_ANNOTATION','CONDITION_BOX','LENGTH_LABEL'}:
            label={**obj,'font':tokens['pointName'] if kind=='POINT_NAME' else tokens['coordinateLabel'] if kind=='COORDINATE_LABEL' else tokens['conditionBox'] if kind=='CONDITION_BOX' else tokens['mathLabel'],'priority':obj.get('priority',1 if kind in {'POINT_NAME','CONDITION_BOX'} else 2)}
            label['at']=vp.screen(geometry[obj['target']]) if kind in {'POINT_NAME','COORDINATE_LABEL'} else vp.screen(obj['at'])
            if 'alternateAt' in obj:label['alternateAt']=[list(vp.screen(value)) for value in obj['alternateAt']]
            if kind=='EQUATION_LABEL' and obj.get('lineAt') is not None:
                # lineAt (E31): START / END / a fraction 0..1 of the drawn line, counted from its left end (its lower end for a vertical line). The anchor, its
                # neighbours and the band the wide search may use are taken from the line as it is drawn in the frame, so the author's place is the line's visible part.
                owner_line=next((v for v in primitives if v['id']==obj.get('target') and v.get('kind')=='line'),None)
                if owner_line is None or obj.get('lineOwned') is not True:raise ValueError('LINE_LABEL_AT_OWNER_NOT_DRAWN:'+oid)
                chord_a,chord_b=owner_line['from'],owner_line['to']
                if (chord_b[0],-chord_b[1])<(chord_a[0],-chord_a[1]):chord_a,chord_b=chord_b,chord_a
                wanted=obj['lineAt'];t0=LINE_AT_NAMED.get(wanted) if isinstance(wanted,str) else wanted
                if t0 is None or isinstance(wanted,bool) or not isinstance(t0,(int,float)) or not 0<=t0<=1:raise ValueError('LINE_LABEL_AT_INVALID:'+oid)
                spots=[t0]+[t for step in (.06,.12,.2) for t in (t0+step,t0-step)]
                spots=[min(.97,max(.03,t)) for t in spots];ordered=[]
                for t in spots:
                    if all(abs(t-other)>1e-9 for other in ordered):ordered.append(t)
                on_line=lambda t:[chord_a[0]+(chord_b[0]-chord_a[0])*t,chord_a[1]+(chord_b[1]-chord_a[1])*t]
                label['at']=on_line(ordered[0]);label['alternateAt']=[on_line(t) for t in ordered[1:]]
                label['wideRange']=[max(0.0,t0-LINE_AT_BAND),min(1.0,t0+LINE_AT_BAND)];label['wideLeftFirst']=True
            if kind=='EQUATION_LABEL' and obj.get('lineBand') is not None:label['wideRange']=[float(v) for v in obj['lineBand']]
            if obj.get('axisValue') is not None:
                # (AXV) a label that names a value on an axis (any kind of graph): its point on that axis is where it must read as the tick of its value
                if obj['axisValue'] not in ('x','y') or not isinstance(obj.get('axisAt'),(list,tuple)) or len(obj['axisAt'])!=2:raise ValueError('AXIS_VALUE_LABEL_BINDING_INVALID:'+oid)
                label['axisAnchor']=list(vp.screen(obj['axisAt']))
            if kind=='GRAPH_ANNOTATION' and obj.get('math') and obj.get('tex') is None and obj['id'] in {'interval-start-label','interval-end-label'}:
                # a pi fraction at an interval end is a stacked fraction with the sign in front (minus, then frac of 4 pi over 3), as on the tick numbers; never a sign inside the numerator or a slash
                pi_end=re.fullmatch(r'([-−]?)(\d*)π/(\d+)',obj['text'])
                if pi_end:label['tex']=('-' if pi_end.group(1) else '')+'{\\displaystyle\\frac{'+pi_end.group(2)+'\\pi}{'+pi_end.group(3)+'}}'
            if kind=='COORDINATE_LABEL':
                exact=[exact_coordinate(v,n,bool(obj.get('sourceDecimalEvidence')),symbols) for v,n in zip(obj['exact'],geometry[obj['target']])]
                label['text']='('+','.join(exact)+')';label['panelText']=obj['target']+': '+label['text']
                label['panelPrefix']=obj['target']+': '
                trees=[parse(v) for v in obj['exact']]
                trees=[parse(str(value)) if isinstance(value:=evaluate(tree,symbols),Fraction) else tree for tree in trees]
                label.update(markup='('+','.join(serialize(tree,'svg') for tree in trees)+')',tex='('+','.join(serialize(tree,'tex') for tree in trees)+')',math=True)
            elif kind=='CONDITION_BOX':
                rows=[{'text':row,'math':False} if isinstance(row,str) else row for row in obj['lines']]
                label['renderedLines']=[{**row,'markup':serialize(parse(row['text']),'svg') if row['math'] else None} for row in rows]
                label['lines']=[serialize(parse(row['text']),'plain') if row['math'] else row['text'] for row in rows]
                label['text']='\n'.join(label['lines']);label['hasMath']=any(v['math'] for v in rows)
            elif kind=='EQUATION_LABEL' and obj.get('labelKind')=='TEXT':
                # A plain Korean label on a plane figure (an order sign such as ㉠, a ray name): the text font, never parsed as math.
                if obj.get('unit') is not None:raise ValueError('MARK_UNIT_REQUIRES_MATH_LABEL:'+oid)
                label.update(text=obj['text'],layoutText=obj['text'],math=False,bindText=True);weighted(label,obj)
            elif kind in {'EQUATION_LABEL','LENGTH_LABEL'} or obj.get('math'):
                tree=_parse_list(obj['text']) if obj.get('freeLabel') else parse(obj['text']);notation=spec['displayFacts'].get('notationByLabel',{}).get(oid,{})
                entity=notation.get('entity')
                if entity and tree.kind=='binary' and tree.value=='=' and tree.args[0].kind=='symbol' and tree.args[0].value==entity:tree=Expr('binary','=',(Expr('entity',entity),tree.args[1]))
                if obj.get('unit') is not None:
                    # a plane-mark expression label with its own unit: attached after a number (3cm), one space after a letter (x cm)
                    if tree.kind=='binary' and tree.value=='=':tree=Expr('binary','=',(tree.args[0],Expr('quantity',obj['unit'],(tree.args[1],))))
                    else:tree=Expr('quantity',obj['unit'],(tree,))
                    label['bindText']=True
                elif notation.get('unit'):
                    if tree.kind=='binary' and tree.value=='=':tree=Expr('binary','=',(tree.args[0],Expr('unit',notation['unit'],(tree.args[1],))))
                    else:tree=Expr('unit',notation['unit'],(tree,))
                label.update(text=serialize(tree,'plain'),markup=serialize(tree,'svg'),tex=serialize(tree,'tex'),sourceMath=obj['text'],math=True)
                label['layoutText']=''.join(ET.fromstring('<text>'+label['markup']+'</text>').itertext())
                if 'vec(' in obj['text']:label['bindText']=True   # (G3) a vector name's TeX stays on the label group, so the observer can read it back
                if kind=='LENGTH_LABEL' and abs(float(evaluate(parse(obj['text'])))-obj['value'])>1e-9:raise ValueError('DISPLAY_LENGTH_PARITY_FAIL')
            if kind=='EQUATION_LABEL' and obj.get('freeLabel'):
                # A free text label (planeMarks.textLabels): centred on its place (the nearest free spot of a small ring round it) or beside it on the side `anchor`
                # names (every side when it names none); it never moves to the side panel and has no leader.
                ax,ay=label['at'];anchor=obj.get('anchor');label['allowPanel']=False
                if anchor=='CENTER':label['candidateCenters']=[[ax,ay]]+[[ax+r*math.cos(k*math.pi/4),ay+r*math.sin(k*math.pi/4)] for r in FREE_LABEL_RINGS for k in range(8)]
                else:
                    label['gaps']=FREE_LABEL_GAPS
                    if anchor in DIRECTIONS:label['directions']=(anchor,)
            labels.append(label)
    # An angle label never stands inside another angle mark's sector (it would read as that angle's value): each wedge search knows the other sectors.
    for label in region_labels:label['regionLeader']['regions']=[{'id':row['id'],'polygons':row['polygons']} for row in region_areas]
    for label in region_labels:
        site=label['regionLeader']
        if site.pop('graphRegion',False):
            # A graph region's name (S_1) stands outside it on a leader that starts on a dot INSIDE the band, as every region value does (a leader from the band's boundary reads as a tick
            # value or as the name of the curve it touches). The name of a region (it has a letter) may stand beside a boundary; a bare number may not.
            site.pop('corners',None)
            spots=_region_inner_points(site['polygons'],obstacles,mark_spots)
            site['inner']=spots[:REGION_INNER_FIRST];site['innerMore']=spots[REGION_INNER_FIRST:]
            site['sideExempt']=re.search('[A-Za-z]',str(label.get('sourceMath',''))) is not None
        else:
            # no dot and no inside value in a drawn circle that lies wholly inside the region (the incircle of a triangle): it would read as that circle's area, not the region's
            circles=_circles_inside_region(site['polygons'],obstacles)
            spots=_region_inner_points(site['polygons'],obstacles,mark_spots,exclude=circles)
            site['inner']=spots[:REGION_INNER_FIRST];site['innerMore']=spots[REGION_INNER_FIRST:]
            if circles:
                outside=lambda c:all(math.dist(c,(cx,cy))>=r for cx,cy,r in circles)
                if site.get('insideCentres'):site['insideCentres']=[c for c in site['insideCentres'] if outside(c)]
                if not site['only'] and label.get('candidateCenters'):label['candidateCenters']=[c for c in label['candidateCenters'] if outside(c)]
    for label in labels:
        if 'wedgeSearch' in label:label['wedgeSearch']['others']=[sector for other,sector in angle_sectors.items() if other!=label.get('target') and label.get('target') not in angle_over.get(other,())]
    # (G18b) multi-curve figure: a curve's formula (nearCurve) stands beside its own curve and an asymptote's value (nearLine) at the end of its own dashed line. Here, with every stroke drawn,
    # the label learns its own polyline(s) and the strokes it must stay clear of in screen px; label_layout places it by them once the label's size is known.
    near_labels=[label for label in labels if 'nearCurve' in label or 'nearLine' in label]
    if near_labels:
        # the curve rows carry their drawing object's id: f-<curve>[-left|-right|-positive|-negative]-branch-<n> (a curve), e-<curve>-<n>-branch-<k> (an emphasised stretch of it)
        curve_rows=[row for row in primitives if row.get('role')=='curve' and row.get('kind')=='polyline' and len(row['points'])>1]
        asymptote_rows=[row for row in primitives if row.get('role')=='asymptote' and row.get('kind')=='line']
        def thin(points):
            kept=[tuple(points[0])]
            for point in points[1:-1]:
                if math.dist(point,kept[-1])>=4.0:kept.append(tuple(point))
            kept.append(tuple(points[-1]));return kept   # about one vertex per 4 px: enough to place a label, far fewer distances to measure
        def owns(row_id,ident):return re.fullmatch(r'(?:(?:f|curve)-)?'+re.escape(ident)+r'(?:-left|-right|-positive|-negative)?-branch-\d+',row_id) is not None   # f-<id> (multi-curve, name-only pair), curve-<id> (exp-log pair)
        def emphasis(row_id):return re.fullmatch(r'e-.+-\d+-branch-\d+',row_id) is not None
        for label in near_labels:
            if 'nearCurve' in label:
                ident=label['nearCurve']
                if not isinstance(ident,str) or label['kind']!='EQUATION_LABEL':raise ValueError('INVALID_NEAR_CURVE:'+label['id'])
                own=[thin(row['points']) for row in curve_rows if owns(row['id'],ident)]
                if not own:raise ValueError('NEAR_CURVE_NOT_DRAWN:'+label['id'])
                others=[thin(row['points']) for row in curve_rows if not owns(row['id'],ident) and not emphasis(row['id'])]
                if 'nearPoint' in label:
                    # a value label f(a)=b belongs to the point (a,f(a)) of its curve, not to the whole curve: its own stroke is the short stretch of the curve around that point
                    anchor=vp.screen(tuple(label.pop('nearPoint')))
                    stretch=[]
                    for pts in own:
                        near_pts=[point for point in pts if math.dist(point,anchor)<=NEAR_POINT_STRETCH_PX]
                        if len(near_pts)>=2:stretch.append(near_pts)
                    if not stretch:stretch=[sorted(min(own,key=lambda pts:min(math.dist(point,anchor) for point in pts)),key=lambda point:math.dist(point,anchor))[:2]]
                    own=stretch
                label['nearCurve']={'own':own,'others':others,'end':label.get('nearEnd')=='END','id':ident}
            else:
                ident=label['nearLine']
                own=next((row for row in asymptote_rows if row['id']==ident),None)
                if not isinstance(ident,str) or own is None or label['kind'] not in {'GRAPH_ANNOTATION','EQUATION_LABEL'}:raise ValueError('NEAR_LINE_NOT_DRAWN:'+label['id'])
                others=[[tuple(row['from']),tuple(row['to'])] for row in asymptote_rows if row is not own]   # an asymptote value belongs to the nearest dashed line; the curves have the layout's own clearance
                label['nearLine']={'own':[tuple(own['from']),tuple(own['to'])],'others':others,'end':label.get('nearEnd','END')}
            label.pop('nearEnd',None)
    equation_centers=spec['displayFacts'].get('equationLabelCenters',{})
    if not isinstance(equation_centers,dict):raise ValueError('INVALID_EQUATION_LABEL_CENTERS')
    for label_id,center in equation_centers.items():
        matches=[label for label in labels if label['id']==label_id and label['kind']=='EQUATION_LABEL']
        if len(matches)!=1 or not isinstance(center,list) or len(center)!=2:raise ValueError('INVALID_EQUATION_LABEL_CENTER')
        matches[0]['candidateCenters']=[[finite(value) for value in center]]
    prepared = {'primitives':primitives,'title':spec.get('title','도형과 핵심 점'),'factHash':sha(canonical(spec['sourceFacts']))}
    if 'description' in spec:
        prepared['description'] = spec['description']
    if 'publication' in semantic:
        from .publication import decorate
        decorate(prepared, labels, obstacles, vp, semantic)
    return prepared,labels,obstacles,vp,semantic,sampling

def curve_equation_near_fallbacks(labels,primitives):
    """(NCF) The equation of a drawn curve (curve-<id>-equation) that carries no near rule of its own keeps its usual places; only when the layout finds none of them free
    does it get the near-own-stroke search of the labels that carry one (beside its own curve, then a short leader from it). The data is kept beside the labels, never on
    them, so a figure that resolved its first way is byte for byte the same."""
    rows=[row for row in primitives if row.get('role')=='curve' and row.get('kind')=='polyline' and len(row.get('points') or ())>1]
    def thin(points):
        kept=[tuple(points[0])]
        for point in points[1:-1]:
            if math.dist(point,kept[-1])>=4.0:kept.append(tuple(point))
        kept.append(tuple(points[-1]));return kept
    fallbacks={}
    for label in labels:
        match=re.fullmatch(r'curve-(.+)-equation',str(label.get('id','')))
        if match is None or label.get('kind')!='EQUATION_LABEL' or 'nearCurve' in label or 'nearLine' in label or label.get('target') is not None:continue
        pattern=re.compile(r'(?:(?:f|curve)-)?'+re.escape(match.group(1))+r'(?:-left|-right|-positive|-negative)?-branch-\d+')
        own=[thin(row['points']) for row in rows if pattern.fullmatch(row['id'])]
        if not own:continue
        others=[thin(row['points']) for row in rows if not pattern.fullmatch(row['id']) and re.fullmatch(r'e-.+-\d+-branch-\d+',row['id']) is None]
        fallbacks[label['id']]={'own':own,'others':others,'end':False,'id':match.group(1)}
    return fallbacks

def build(spec,measurements=None,fragments=None,strict_measured_fragments=False,last_resort=False,tick_leader_clearance=6.0):
    if not isinstance(tick_leader_clearance,(int,float)) or not math.isfinite(tick_leader_clearance) or tick_leader_clearance<6:
        raise ValueError('INVALID_TICK_LEADER_CLEARANCE')
    prepared,labels,obstacles,vp,semantic,sampling=prepare(spec,measurements)
    if strict_measured_fragments:
        if not isinstance(measurements,dict) or not isinstance(fragments,dict):raise ValueError('BROWSER_MEASURED_TYPOGRAPHY_REQUIRED')
        label_ids={label['id'] for label in labels}
        if set(fragments)!=label_ids:raise ValueError('FROZEN_FRAGMENT_INVENTORY_MISMATCH')
        if set(measurements)-label_ids:raise ValueError('BROWSER_MEASUREMENT_INVENTORY_MISMATCH')
        missing_measurements=sorted(label_ids-set(measurements))
        if missing_measurements:raise ValueError('BROWSER_LABEL_MEASUREMENT_REQUIRED:'+missing_measurements[0])
        for label_id,fragment in fragments.items():
            if not isinstance(fragment,dict):raise ValueError('INVALID_FROZEN_FRAGMENT:'+label_id)
            fragment_hash=fragment.get('fragmentSha256');intrinsic=fragment.get('intrinsic')
            if (fragment.get('labelId')!=label_id or not fragment.get('owner') or not fragment.get('factRole')
                or not isinstance(fragment.get('svg'),str) or '<svg' not in fragment['svg']
                or not isinstance(fragment_hash,str) or not fragment_hash.startswith('sha256:')
                or len(fragment_hash)!=71 or not all(c in '0123456789abcdef' for c in fragment_hash[7:])
                or not isinstance(intrinsic,dict)):
                raise ValueError('INVALID_FROZEN_FRAGMENT:'+label_id)
            if fragment_hash!='sha256:'+hashlib.sha256(fragment['svg'].encode('utf-8')).hexdigest():raise ValueError('FROZEN_FRAGMENT_HASH_MISMATCH:'+label_id)
            try:intrinsic_width=finite(intrinsic.get('width'));intrinsic_height=finite(intrinsic.get('height'))
            except ValueError:raise ValueError('INVALID_FROZEN_FRAGMENT:'+label_id) from None
            if intrinsic_width<=0 or intrinsic_height<=0:raise ValueError('INVALID_FROZEN_FRAGMENT:'+label_id)
        for label in labels:
            if label['kind'] in {'POINT_NAME','COORDINATE_LABEL'}:
                fragment=fragments[label['id']]
                if fragment['owner']!=label.get('target'):raise ValueError('FROZEN_FRAGMENT_OWNER_MISMATCH:'+label['id'])
                label['measuredFragmentSha256']=fragment['fragmentSha256']
                label['measuredFragmentOwner']=fragment['owner']
                label['measuredFactRole']=fragment['factRole']
            elif label['kind']=='TICK_LABEL' and fragments[label['id']]['owner']!=label['tickId']:
                raise ValueError('FROZEN_FRAGMENT_TICK_OWNER_MISMATCH:'+label['id'])
    if fragments is not None:
        prepared['fragmentProfile']='fragment-publication-spike-v1'
        for label in labels:
            label['allowSuppress']=False
            if label['kind']=='TICK_LABEL' or label.get('axisValue'):
                # The browser's own report of where the glyphs sit inside the frozen fragment (observedBBox: getBBox of the fragment root): the tick gap is judged on it.
                ink=measured_tick_ink(fragments.get(label['id']))
                if ink is not None:label['tickInk']=ink
                if label['kind']=='TICK_LABEL':label['tickLeaderClearance']=tick_leader_clearance
            if label['kind']=='GRAPH_ANNOTATION':
                label['gaps']=(12,20,32,48)
                if label['id'].startswith('tick-y-'):label['directions']=('W','E');label['priority']=0
                elif label['id'].startswith('tick-x-'):label['directions']=('S','N');label['priority']=0
    label_margin=12 if fragments is not None else vp.margin
    safe=Box(label_margin,label_margin,vp.width-2*label_margin,vp.height-2*label_margin)
    panel=Box(vp.width-vp.margin-vp.panel,vp.margin,vp.panel,vp.height-2*vp.margin)
    if spec['displayFacts'].get('labelHints') is not None:apply_label_hints(labels,spec['displayFacts']['labelHints'])
    result=layout(labels,obstacles,safe,panel,measurements,require_measurements=strict_measured_fragments,last_resort=last_resort,band_ids=tuple((spec['displayFacts'].get('equationLabelCenters') or {})),near_fallbacks=curve_equation_near_fallbacks(labels,prepared['primitives']))
    for row in result.get('labels',[])+result.get('suppressed',[]):
        if isinstance(row,dict):
            row.pop('tickLeaderClearance',None)
            row.pop('tickInk',None)   # a placement input only: the witness and the SVG carry what they carried before
    if fragments is not None:result['basis']='BROWSER_MEASURED_FROZEN_FRAGMENTS'
    for row in result.get('labels',[]):
        # (AXV) A label that names a value on an axis gets a short mark on the axis at that value, so the number has a position to point at (a number over bare axis names no place);
        # none where a dot, a tick or an earlier mark already stands on that point.
        if row.get('axisAnchor') is not None and row.get('axisValue') in ('x','y'):
            ax_x,ax_y=row['axisAnchor'];on_x=row['axisValue']=='x'
            if any(p.get('kind')=='circle' and math.dist(p['at'],(ax_x,ax_y))<=p.get('radius',0)+1.0 for p in prepared['primitives']):continue
            if any(p.get('role') in {'tick','axis-value-mark'} and p.get('kind')=='line' and abs((p['from'][0] if on_x else p['from'][1])-(ax_x if on_x else ax_y))<=1.0 and abs((p['to'][0] if on_x else p['to'][1])-(ax_x if on_x else ax_y))<=1.0 for p in prepared['primitives']):continue
            prepared['primitives'].append({'id':row['id']+'-axis-mark','kind':'line','from':(ax_x,ax_y-4) if on_x else (ax_x-4,ax_y),'to':(ax_x,ax_y+4) if on_x else (ax_x+4,ax_y),'token':'indicator','layer':30,'role':'axis-value-mark','axis':row['axisValue']})
    if 'publication' in semantic:
        from .publication import finalize
        finalize(prepared, result, obstacles)
    svg=compose(prepared,result,vp,fragments=fragments)
    from .tikz_adapter import draft
    tex=draft(prepared,result)
    witness={'engineVersion':ENGINE_VERSION,'authority':'BUILD_SIDE_ONLY','publicationAuthorized':False,
        'classification':'STANDARD','visualSpecSha256':sha(canonical(spec)),'normalizedSvgSha256':sha(svg),
        'texSha256':sha(tex),'coordinateModel':vp.model(),'relations':semantic['relations'],
        'layout':result,'sampling':sampling,'semanticStatus':'PASS',
        'status':'POLISH_REQUIRED' if result['unresolved'] or any(v['status']!='PASS' for v in sampling) else 'CANDIDATE_REQUIRES_QA'}
    if 'publication' in semantic:
        witness['publicationProfile'] = prepared['publicationProfile']
        witness['requiredGates'] = ['INDEPENDENT_PUBLICATION_AUDIT','RENDERED_LAYOUT','ARCHIVE_MODE_SOL_390','INDEPENDENT_VISUAL_REVIEW']
        witness['publicationSpecSha256'] = sha(canonical(spec['publication']))
        coordinate_evidence = spec['sourceFacts']['coordinateEvidence']
        witness['coordinateEvidenceMode'] = coordinate_evidence['mode']
        witness['coordinateEvidenceSha256'] = sha(canonical(coordinate_evidence))
        witness['texStatus'] = 'LEGACY_DRAFT_NOT_PUBLICATION_PARITY'
    witness['semanticWitnessSha256']=sha(canonical({'sourceFacts':spec['sourceFacts'],'derivedFacts':spec['derivedFacts'],'displayFacts':spec['displayFacts'],'objects':spec['objects'],'relations':semantic['relations']}))
    return {'svg':svg,'tex':tex,'witness':witness,'spec':spec}

def output_root(config):
    return resolve_output(config)

def write_candidate(spec,config,measurements=None):
    root=output_root(config);oid=spec['id']
    if not oid or not all(c.isalnum() or c in '_-' for c in oid):raise ValueError('INVALID_SPEC_ID')
    folder=(root/'candidate'/oid).resolve()
    if not folder.is_relative_to(root):raise ValueError('PRODUCTION_WRITE_FORBIDDEN')
    result=build(spec,measurements);folder.mkdir(parents=True,exist_ok=True)
    for name,value in [('visual.svg',result['svg']),('visual.tex',result['tex']),('witness.json',json.dumps(result['witness'],ensure_ascii=False,indent=2)+'\n'),('spec.json',json.dumps(spec,ensure_ascii=False,indent=2)+'\n')]:
        target=(folder/name).resolve()
        if not target.is_relative_to(root):raise ValueError('PRODUCTION_WRITE_FORBIDDEN')
        target.write_text(value,encoding='utf-8',newline='\n')
    return result

def cli():
    p=argparse.ArgumentParser();p.add_argument('--config',required=True);p.add_argument('--spec',required=True);p.add_argument('--measurements');a=p.parse_args()
    config=json.loads(Path(a.config).read_text(encoding='utf-8'));spec=json.loads(Path(a.spec).read_text(encoding='utf-8'))
    measurements=json.loads(Path(a.measurements).read_text(encoding='utf-8')) if a.measurements else None
    result=write_candidate(spec,config,measurements);print(json.dumps({'status':result['witness']['status'],'id':spec['id']}))

if __name__=='__main__':cli()
