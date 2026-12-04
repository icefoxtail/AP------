"""Independent observer of plane-figure marks on the FINAL SVG: no producer geometry or layout imports.
Every fact is recomputed from the Cindy peer's points (not the engine's) and from the drawn primitives; a mark is only as true as that."""
import hashlib
import json
import math
import re
import sys
import xml.etree.ElementTree as ET
from worker import read_request,VERSION
from dimension_exterior_observer import exterior_violations
from plane_regions_observer import audit_regions,PALETTE_FILLS,drawn_fill

ANGLE_TOLERANCE=0.5          # degrees: a drawn angle against its stated value
RAY_TOLERANCE=0.05           # degrees: an arc end against the ray it should start on
PERP_TOLERANCE=1.0           # degrees: a tick against its segment's normal, a tangent against its radius' normal
LENGTH_RELATIVE=1e-6
TICK_LENGTH_PX=11.0
LABEL_CLEARANCE=1.0          # px between a label box and any drawn line or mark
SECTOR_FILL='#d9d9d9'        # style SECTOR: the light wedge; must never be one of the region fills
SECTOR_TOLERANCE=0.02        # px: a sector vertex/radius against the vertex and the outermost arc stroke
EMPHASIS_WIDTH=3.0           # px: an emphasized segment's stroke (the default segment stroke is 1.6)
DEFAULT_STROKE='#111'
ACCENT_STROKE='#c0392b'      # emphasis ACCENT: the red of a singled-out segment
ANGLE_GROUP_STROKES={1:'#c0392b',2:'#1f5fa8',3:'#2e7d32'}   # emphasisGroup of an angle: the colour of every arc of the group (red, blue, green)

# colour groups (C1): this observer's own copy of the line colours (the tints come from plane_regions_observer.PALETTE_FILLS); tests/test_palette_c1.py ties both to the engine's table
PALETTE_LINES={'BLUE':'#1f5fa8','WARM':'#b85c00','GREEN':'#2e7d32','ROSE':'#b8325f','VIOLET':'#6b46b3'}
ARC_FILL_MIN_CONTRAST=3.0    # an angle arc over its sector fill: the arc stays visible (WCAG large-graphics ratio)
def _full_hex(hex_colour):
    h=str(hex_colour).lower()
    return '#'+''.join(c*2 for c in h[1:4]) if len(h)==4 and h[0]=='#' else h
def _luminance(hex_colour):
    hex_colour=_full_hex(hex_colour)
    channels=[int(hex_colour[i:i+2],16)/255.0 for i in (1,3,5)]
    linear=[c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4 for c in channels]
    return 0.2126*linear[0]+0.7152*linear[1]+0.0722*linear[2]
def contrast_ratio(stroke_hex,fill_hex,opacity):
    try:
        fill_hex=_full_hex(fill_hex);mixed='#'+''.join('%02x'%round(int(fill_hex[i:i+2],16)*opacity+255*(1-opacity)) for i in (1,3,5))   # the tint over the white page
        a,b=_luminance(stroke_hex),_luminance(mixed)
    except (ValueError,TypeError):return 0.0
    return (max(a,b)+0.05)/(min(a,b)+0.05)
COLORED_SEGMENT_WIDTH=2.4    # px: a coloured segment's stroke (the default is 1.6, an emphasized one 3.0)

VECTOR_CALL=re.compile(r'(?<![A-Za-z])vec\(([^()]*)\)')              # (G3) a vector name written in a plan label
VECTOR_TEX=re.compile(r'\\vec\{[^{}]*\}|\\overrightarrow\{[^{}]*\}')   # (G3) the TeX commands a vector name becomes
def tag(node):return node.tag.split('}')[-1]
def path_extent_x(d):
    """This observer's own reading of a path's horizontal extent (every coordinate, control points included) in the path's units."""
    tokens=re.findall(r'[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?',d);xs=[];i=0;cmd='';cx=sx=0.0
    while i<len(tokens):
        if tokens[i].isalpha():cmd=tokens[i];i+=1
        rel=cmd.islower();c=cmd.upper();base=cx if rel else 0.0
        if c=='Z':cx=sx;continue
        if c=='H':cx=base+float(tokens[i]);i+=1;xs.append(cx);continue
        if c=='V':i+=1;continue
        pairs={'M':1,'L':1,'T':1,'Q':2,'S':2,'C':3}.get(c)
        if pairs is None:raise ValueError('UNSUPPORTED_PATH_COMMAND:'+cmd)
        last=cx
        for _ in range(pairs):last=base+float(tokens[i]);i+=2;xs.append(last)
        cx=last
        if c=='M':sx=cx;cmd='l' if rel else 'L'
    return min(xs),max(xs)

def vector_accent_clipped(label):
    """(G3) A label group's \\vec accent (data-c 20D7) must lie inside the label's own box: the group's inner svg width, with the accent's path placed by the group transforms."""
    box=next((c for c in label if tag(c)=='svg'),None)
    if box is None:return False
    try:width=float(box.get('width'))
    except (TypeError,ValueError):return False
    for g in box:
        m=re.fullmatch(r'translate\(([-\d.eE+]+)[ ,]([-\d.eE+]+)\)\s*scale\(([-\d.eE+]+)\)',(g.get('transform') or '').strip()) if tag(g)=='g' else None
        if not m:continue
        tx,scale=float(m.group(1)),float(m.group(3))
        for mo in g.iter():
            accent=next((c for c in mo if tag(c)=='path' and c.get('data-c')=='20D7'),None)
            if tag(mo)!='g' or accent is None:continue
            shift=sum(float(t) for t in re.findall(r'translate\(\s*(-?[\d.]+)[ ,]\s*-?[\d.]+\s*\)',mo.get('transform') or ''))
            lo,hi=path_extent_x(accent.get('d') or '')
            if tx+scale*(shift+lo)<-0.01 or tx+scale*(shift+hi)>width+0.01:return True
    return False

def sub(p,q):return (p[0]-q[0],p[1]-q[1])
def norm(v):return math.hypot(v[0],v[1])
def angle_between(a,v,c):
    u,w=sub(a,v),sub(c,v);nu,nw=norm(u),norm(w)
    if nu<=1e-12 or nw<=1e-12:return None
    return math.degrees(math.acos(max(-1.0,min(1.0,(u[0]*w[0]+u[1]*w[1])/(nu*nw)))))
def direction_degrees(v):return math.degrees(math.atan2(v[1],v[0]))
def wrap180(x):return (x+180.0)%360.0-180.0
TRACE_LABEL_AT_TOLERANCE=45.0       # degrees: a trace label's direction from the centre against the place its labelAt names
ANGLE_LABEL_MAX_DISTANCE_PX=90.0    # an angle label without a leader stands within this distance of its vertex (its nearest edge: the label reads as that arc's value)
ANGLE_LEADER_END_TOLERANCE=0.5      # degrees: a leader may start at an end of its arc, where the arc meets a ray
ANGLE_LEADER_MAX_CROSSINGS=2          # a last-resort angle leader (data-leader-crossing) crosses at most this many thin strokes
ARC_LEADER_SPAN_SLACK_DEGREES=0.8     # degrees: a leader of an arc label (labelPlacement LEADER) starts within the arc's own span, this much slack at the ends

# ---- free text labels (E30): this observer's own copy of the placement rules and of the glyph codes a MATH label shows
TEXT_LABEL_HANGUL=re.compile('[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]')
TEXT_LABEL_ANCHORS=('CENTER','N','NE','E','SE','S','SW','W','NW')
TEXT_LABEL_CENTER_SLACK_PX=18.5   # a centred label may sit this far from its stated place (the engine slides it at most 18 px to find room)
TEXT_LABEL_MAX_GAP_PX=28.0        # a label beside a point has its nearest edge within this distance of the point
def math_label_codes(text):
    """The glyph codes (a set of acceptable hex codes per glyph, in reading order) of a MATH label of letters, digits, spaces and ( ) , < > = + - . : a letter is itself or its
    italic math code, - is the minus sign, <= and >= the single relation glyphs; spaces draw nothing."""
    out=[];text=text.replace(' ','');i=0
    while i<len(text):
        ch=text[i]
        if ch in '<>' and text[i+1:i+2]=='=':out.append({'2264' if ch=='<' else '2265'});i+=2;continue
        if ch=='-':out.append({'2212','2D'})
        elif ch=='\u00b0':out.append({'2218'})
        elif 'a'<=ch<='z':out.append({format(ord(ch),'X'),format(0x210E if ch=='h' else 0x1D44E+ord(ch)-97,'X')})
        elif 'A'<=ch<='Z':out.append({format(ord(ch),'X'),format(0x1D434+ord(ch)-65,'X')})
        else:out.append({format(ord(ch),'X')})
        i+=1
    return out

def properly_cross(a,b,c,d):
    """True when the segments a-b and c-d cross at a point inside both (touching at an end does not count)."""
    u=(b[0]-a[0],b[1]-a[1]);v=(d[0]-c[0],d[1]-c[1]);w=(c[0]-a[0],c[1]-a[1])
    determinant=u[0]*v[1]-u[1]*v[0]
    if abs(determinant)<1e-9:return False
    t=(w[0]*v[1]-w[1]*v[0])/determinant;s=(w[0]*u[1]-w[1]*u[0])/determinant
    return 1e-6<t<1-1e-6 and 1e-6<s<1-1e-6
def point_segment_distance(p,a,b):
    d=sub(b,a);length2=d[0]*d[0]+d[1]*d[1]
    if length2<=1e-18:return norm(sub(p,a))
    t=max(0.0,min(1.0,((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/length2))
    return norm(sub(p,(a[0]+t*d[0],a[1]+t*d[1])))
def segment_box_hit(a,b,box,pad):
    x0,y0,x1,y1=box[0]-pad,box[1]-pad,box[0]+box[2]+pad,box[1]+box[3]+pad
    dx,dy=b[0]-a[0],b[1]-a[1];low,high=0.0,1.0
    for p,q in ((-dx,a[0]-x0),(dx,x1-a[0]),(-dy,a[1]-y0),(dy,y1-a[1])):
        if p==0:
            if q<0:return False
        else:
            t=q/p
            if p<0:low=max(low,t)
            else:high=min(high,t)
            if low>high:return False
    return True

# ---- dimension lines (E7): this observer's own copy of the drawing rules, in svg px; it never imports the engine's constants ------------------------
DIM_SIDE_VECTORS={'BELOW':(0.0,1.0),'ABOVE':(0.0,-1.0),'LEFT':(-1.0,0.0),'RIGHT':(1.0,0.0)}
DIM_SIDE_MIN_DOT=0.2           # the chosen perpendicular points at least this much (cosine) along the named screen side
DIM_FIRST_PX=24.0              # the dimension line's distance from its two points; each further offset level adds DIM_STEP_PX
DIM_STEP_PX=44.0
DIM_EXT_START_PX=4.0           # an extension line starts this far from its point
DIM_BAR_TICK_HALF_PX=4.5       # a BAR tick is 9 px long, centred on the line's end
DIM_ARROW_PAST_PX=3.0          # an ARROW's extension line runs this far past the line
DIM_ARROW_LENGTH_PX=10.0
DIM_ARROW_HALF_WIDTH_PX=3.6
DIM_BRACE_RADIUS_PX=6.0        # a brace: quarter circles of this radius, two ends, a run, a tip twice the radius from the ends
DIM_BRACE_SAMPLES=10
DIM_POSITION_TOLERANCE_PX=0.05
DIM_LABEL_MAX_SLIDE=0.3        # the label's centre lies within this fraction of the dimension's length from the middle of the line
DIM_LABEL_MAX_GAP_PX=30.0      # and its nearest edge within this distance beyond the line (or the brace's tip)
DIM_INLINE_TIP_INSET_PX=5.0    # style INLINE: no line of its own; the arrowheads' tips stand this far inside the two points
DIM_OFFSET_PX_RANGE=(8.0,120.0)
DIM_MAX_TIER=3
DIM_CURVE_MIN_RATIO=0.12       # style CURVE (length curve): the arc bulges by the tier distance, but at least this and at most DIM_CURVE_MAX_RATIO of the length
DIM_CURVE_MAX_RATIO=0.3
DIM_CURVE_TOLERANCE_PX=0.5     # the arc is a sampled polyline written with rounded coordinates
DIM_CURVE_GAP_RANGE=(2.0,9.0)  # each end of the arc stops this far short of its point (clear of the dot, still reading as reaching it)

def resolve_dimension_tiers(rows,peer_point):
    """{id: tier} of every dimension row: a number is kept, "AUTO" is the lowest tier whose rows on the same line and side do not overlap it (shorter spans first). Own copy of the rule."""
    items=[]
    for row in rows:
        try:a=peer_point(row['from']);b=peer_point(row['to'])
        except (KeyError,ValueError,TypeError):continue
        length=norm(sub(b,a))
        if length>1e-12 and row.get('side') in DIM_SIDE_VECTORS:items.append({'row':row,'a':a,'b':b,'length':length})
    scale=max([1e-9]+[item['length'] for item in items])
    def same_line(p,q):
        d=((p['b'][0]-p['a'][0])/p['length'],(p['b'][1]-p['a'][1])/p['length'])
        if abs(d[0]*(q['b'][1]-q['a'][1])-d[1]*(q['b'][0]-q['a'][0]))>1e-6*q['length']:return False
        return all(abs(d[0]*(pt[1]-p['a'][1])-d[1]*(pt[0]-p['a'][0]))<=1e-6*scale for pt in (q['a'],q['b']))
    groups=[]
    for item in items:
        group=next((g for g in groups if g[0]['row']['side']==item['row']['side'] and same_line(g[0],item)),None)
        if group is None:groups.append([item])
        else:group.append(item)
    out={}
    for group in groups:
        base=group[0];d=((base['b'][0]-base['a'][0])/base['length'],(base['b'][1]-base['a'][1])/base['length'])
        def span(item):
            t=[(pt[0]-base['a'][0])*d[0]+(pt[1]-base['a'][1])*d[1] for pt in (item['a'],item['b'])];return (min(t),max(t))
        taken=[(item['row']['offset'],span(item)) for item in group if isinstance(item['row'].get('offset'),int) and not isinstance(item['row'].get('offset'),bool)]
        for item in sorted([i for i in group if i['row'].get('offset')=='AUTO'],key=lambda i:(i['length'],str(i['row'].get('id')))):
            lo,hi=span(item);tier=1
            while any(t==tier and hi>other[0]+1e-6*scale and other[1]>lo+1e-6*scale for t,other in taken):tier+=1
            out[item['row']['id']]=tier;taken.append((tier,(lo,hi)))
    for item in items:
        o=item['row'].get('offset')
        if isinstance(o,int) and not isinstance(o,bool):out[item['row']['id']]=o
    return out

def dimension_distance(row,style,offset):
    """The px distance of a dimension's line from its two points: none for INLINE, else the first tier (24 px, or offsetPx) plus 44 px per further tier."""
    if style=='INLINE':return 0.0
    first=row.get('offsetPx');first=DIM_FIRST_PX if first is None else float(first)
    return first+DIM_STEP_PX*(offset-1)

def dimension_curve_sagitta(dist,length):
    """A length curve's bulge: the tier distance, kept between 0.12 and 0.3 of the length. Own copy of the rule."""
    return min(max(dist,DIM_CURVE_MIN_RATIO*length),DIM_CURVE_MAX_RATIO*length)

def dimension_label_parts(row):
    """(label, unit) of a dimension: a trailing thin-space unit written in the label ("24\\,cm") is the unit, as in the plan's own reading of it."""
    label,unit=row.get('label'),row.get('unit')
    if isinstance(label,str):
        m=re.fullmatch(r'(.*?)\s*\\,\s*(km/h|m/s|cm/s|m/min|(?:mm|cm|km|m)\^[23]|mm|cm|km|mg|kg|dL|mL|ha|min|m|g|s|h|L)',label)   # (P-C) this observer's own list of the units a dimension label may carry
        if m and m.group(1)!='' and unit in (None,m.group(2)):label,unit=m.group(1),m.group(2)
    return label,unit

def brace_expected(length,dist):
    """The brace's (along, across) samples from the end at the first point to the end at the second: ends dist-2r from the points' line (vertical tangent),
    a run at dist-r, the tip at dist in the middle. Written here from the declared rule, not read from the engine."""
    r=DIM_BRACE_RADIUS_PX;start=dist-2*r;half=[]
    for k in range(DIM_BRACE_SAMPLES+1):
        a=math.pi/2*k/DIM_BRACE_SAMPLES;half.append((r-r*math.cos(a),start+r*math.sin(a)))
    for k in range(DIM_BRACE_SAMPLES+1):
        a=-math.pi/2+math.pi/2*k/DIM_BRACE_SAMPLES;half.append((length/2-r+r*math.cos(a),start+2*r+r*math.sin(a)))
    return half+[(length-u,v) for u,v in reversed(half)][1:]

EQUAL_PATH_CLEAR_PX=8.0   # the mark of a whole path stands at least this far (svg px) from every inner joint
TEXT_WEIGHT_STROKE_EM=0.06   # labelWeight MATH on a plain-text label: the outline stroke, in em (this observer's own copy)
EQUAL_CIRCLE_RADIUS_PX=3.6   # markStyle CIRCLE: the radius of an equal-length circle (this observer's own copy)
NEAREST_OWNER_MARGIN_PX=3.0   # ownership NEAREST: a segment label's own segment is nearer than every other one by at least this (svg px)
EQUAL_PATH_MIDDLE_TOLERANCE_PX=0.6   # the centre of the marks of a whole path stands at its middle, this far at most (svg px)
EQUAL_BRACKET_OFFSET_PX=12.0        # the bracket of a path: this far beside it, 8 px end caps (this observer's own copy of the rule)
EQUAL_BRACKET_CAP_HALF_PX=4.0
EQUAL_BRACKET_STRAIGHT_PX=0.6
EQUAL_BRACKET_POSITION_TOLERANCE_PX=0.05

def path_chain(pieces):
    """The polyline of drawn segments (model point pairs) joined end to end, or None when they do not chain: the first piece starts at the end the second does not share."""
    def same(p,q):return norm(sub(p,q))<=1e-6
    first,second=pieces[0],pieces[1]
    shared=next((pt for pt in first if any(same(pt,other) for other in second)),None)
    if shared is None:return None
    chain=[first[1] if same(first[0],shared) else first[0],shared]
    for piece in pieces[1:]:
        tail=chain[-1]
        if same(piece[0],tail):chain.append(piece[1])
        elif same(piece[1],tail):chain.append(piece[0])
        else:return None
    return chain

def box_polyline_distance(box,points):
    """Smallest distance from a label box (0 inside) to a polyline, sampled along every segment."""
    best=math.inf
    for a,b in zip(points,points[1:]):
        for i in range(33):
            x=a[0]+(b[0]-a[0])*i/32;y=a[1]+(b[1]-a[1])*i/32
            best=min(best,math.hypot(max(box[0]-x,0,x-(box[0]+box[2])),max(box[1]-y,0,y-(box[1]+box[3]))))
    return best

# ---- path label anchor and side (E37): this observer's own copy of the rules
PATH_LABEL_ANCHORS={'START':0.15,'END':0.85}   # START / END: near the first / last point of the path (a fraction of its length)
PATH_LABEL_ANCHOR_TOLERANCE=0.1                # the engine slides a named anchor at most 0.09 of the path along it
PATH_LABEL_FALLBACK_ANCHOR_TOLERANCE=0.26      # (G11) the engine's second round slides the anchor at most 0.25 of the path from the plan's
PATH_LABEL_FALLBACK_SIDE_MIN_COS=0.1           # (G11) and takes directions up to about 75 degrees off the side's normal (cosine 0.26): the box centre, seen from the leader's start, leans at least this far
PATH_LABEL_SIDE_MIN_COS=0.3                    # the label box's centre, seen from the leader's start, leans at least this far to the declared side (cosine with that side's normal)
def path_anchor_fraction(anchor):
    if isinstance(anchor,str):return PATH_LABEL_ANCHORS.get(anchor)
    if isinstance(anchor,(int,float)) and not isinstance(anchor,bool) and 0<anchor<1:return float(anchor)
    return None
def nearest_on_path(q,pts):
    """(fraction of the path's length at the point of the polyline nearest q, unit direction of the piece it lies on)."""
    total=sum(norm(sub(b,a)) for a,b in zip(pts,pts[1:]));best=None;run=0.0
    for a,b in zip(pts,pts[1:]):
        d=sub(b,a);length=norm(d)
        t=max(0.0,min(1.0,((q[0]-a[0])*d[0]+(q[1]-a[1])*d[1])/(length*length)))
        spot=(a[0]+d[0]*t,a[1]+d[1]*t);distance=norm(sub(q,spot))
        if best is None or distance<best[0]:best=(distance,(run+length*t)/total,(d[0]/length,d[1]/length))
        run+=length
    return best[1],best[2]

# ---- callouts (E37): this observer's own copy of the callout rules. A callout draws a path of the main figure again beside it (points named `<callout id>__<point id>`,
# pieces `<callout id>__s<n>`, guide lines `<callout id>__g<n>`); its marks are ordinary marks on those copies. The copies are read back from the FINAL SVG and held against the
# main figure's own (peer) points; the marks are then expanded onto the observed copies and checked by the ordinary mark audits below.
CALLOUT_SEP='__'
CALLOUT_RELATIVE=1e-6        # relative tolerance of a copy's lengths against the main path's (the SVG keeps full precision)
CALLOUT_POINT_TOLERANCE=1e-8 # model units: a piece or a guide line's end against the point it joins
CALLOUT_ANGLE_TOLERANCE=0.001   # degrees: a pulled-out ray's direction, and the angle between two rays, against the main figure's own
GUIDE_STROKE='#8a8a8a'
GUIDE_DASH='2 4'
def expand_callouts(p,elements,inverse,errors,observations):
    """Returns (points, marks, segments) with the callouts' observed copies, their pieces and their marks added; findings go to `errors`."""
    marks=dict(p.get('marks') or {});points=dict(p['points']);segments=list(p.get('segments') or [])
    rows=marks.get('callouts') or []
    if not rows:return points,marks,segments
    def codes(node):return [n.get('data-c','').upper() for n in node.iter() if tag(n)=='path' and n.get('data-c')]
    ids=[r for s in segments for r in (s.get('refs') or []) if r in points] or list(points)
    main=[points[r] for r in ids];box=(min(q[0] for q in main),max(q[0] for q in main),min(q[1] for q in main),max(q[1] for q in main))
    dims=list(marks.get('dimensions') or []);equal=list(marks.get('equalLengths') or []);labels=list(marks.get('expressionLabels') or []);angles=list(marks.get('angles') or [])
    expected_guides=set();taken=set()
    for row in rows:
        cid=str(row.get('id'));prefix=cid+CALLOUT_SEP;kind=row.get('kind')
        if cid in taken:errors.append('CALLOUT_ID_DUPLICATE:'+cid);continue
        taken.add(cid)
        if kind not in ('SEGMENT','ANGLE'):errors.append('CALLOUT_KIND_INVALID:'+cid);continue
        if kind=='SEGMENT' and row.get('arcScale') is not None:errors.append('CALLOUT_ARC_SCALE_INVALID:'+cid)
        if kind=='SEGMENT' and row.get('angleDimension') is not None:errors.append('CALLOUT_ANGLE_DIMENSION_INVALID:'+cid)
        # the points the copies stand for, and the pieces drawn between them (a path's consecutive pairs, or the rays from the vertex)
        if kind=='SEGMENT':
            path=list(row.get('path') or []);piece_pairs=[(path[i],path[i+1]) for i in range(len(path)-1)];piece_prefix='s'
        else:
            path=[row.get('vertex')]+list(row.get('rays') or []);piece_pairs=[(path[0],ray) for ray in path[1:]];piece_prefix='r'
        if len(path)<2 or len(set(path))!=len(path) or any((not isinstance(r,str)) or r not in p['points'] for r in path):errors.append('CALLOUT_PATH_INVALID:'+cid);continue
        unnamed=row.get('nameMode')=='HIDDEN'
        source_names=row.get('nameMode')=='SOURCE'
        if 'nameMode' in row and (row.get('nameMode') not in ('HIDDEN','SOURCE') or kind!='SEGMENT'):errors.append('CALLOUT_NAME_MODE_INVALID:'+cid)
        if (unnamed or source_names) and row.get('link')!='ENDS':errors.append('CALLOUT_UNNAMED_NEEDS_LINK:'+cid)
        seen={};complete=True
        for pid in path:
            node=elements.get(prefix+pid)
            if node is None or tag(node)!='circle' or node.get('data-role')!='point':errors.append('CALLOUT_POINT_MISSING:'+cid+':'+pid);complete=False;continue
            seen[pid]=inverse(float(node.get('cx')),float(node.get('cy')))
            copy_label=elements.get(prefix+pid+'-name');main_label=elements.get(pid+'-name')
            # the copy carries the same name as the point it copies (the same glyphs as that point's own name label)
            if unnamed or (source_names and pid in p.get('hiddenPointNames',[])):
                if pid not in p.get('hiddenPointNames',[]):errors.append('CALLOUT_UNNAMED_POINT_HAS_NAME:'+cid+':'+pid)
                if copy_label is not None or main_label is not None:errors.append('CALLOUT_UNNAMED_NAME_SHOWN:'+cid+':'+pid)
                owner=elements.get(pid)
                if pid in p.get('unmarkedPoints',[]) or owner is None or tag(owner)!='circle' or owner.get('data-role')!='point':errors.append('CALLOUT_SOURCE_POINT_UNDRAWN:'+cid+':'+pid)
                elif norm(sub(inverse(float(owner.get('cx')),float(owner.get('cy'))),p['points'][pid]))>1e-6:errors.append('CALLOUT_SOURCE_POINT_MISMATCH:'+cid+':'+pid)
            elif copy_label is None or main_label is None or not codes(copy_label) or codes(copy_label)!=codes(main_label):errors.append('CALLOUT_NAME_MISMATCH:'+cid+':'+pid)
        if not complete:continue
        P={r:tuple(p['points'][r]) for r in path};Q=seen;scale=None
        if kind=='SEGMENT':
            d=[norm(sub(P[b],P[a])) for a,b in piece_pairs];e=[norm(sub(Q[b],Q[a])) for a,b in piece_pairs]
            if min(d)<=1e-9 or min(e)<=1e-9:errors.append('CALLOUT_PATH_DEGENERATE:'+cid);continue
            scale=e[0]/d[0]
            # the lengths are enlarged by one factor and nothing else changes: every piece is `scale` times the main piece, in a straight line
            if any(abs(ei-scale*di)>CALLOUT_RELATIVE*max(1.0,ei) for di,ei in zip(d,e)):errors.append('CALLOUT_RATIO_MISMATCH:'+cid)
            if row.get('scale') is not None and abs(scale-float(row['scale']))>CALLOUT_RELATIVE*max(1.0,scale):errors.append('CALLOUT_SCALE_MISMATCH:'+cid+':declared=%s:drawn=%.6f'%(row['scale'],scale))
            total=norm(sub(Q[path[-1]],Q[path[0]]))
            if abs(total-sum(e))>CALLOUT_RELATIVE*max(1.0,total):errors.append('CALLOUT_NOT_STRAIGHT:'+cid)
            orientation=row.get('orientation','HORIZONTAL')
            if orientation not in ('HORIZONTAL','VERTICAL'):errors.append('CALLOUT_ORIENTATION_INVALID:'+cid)
            else:
                axis=1 if orientation=='HORIZONTAL' else 0
                if any(abs(Q[r][axis]-Q[path[0]][axis])>CALLOUT_RELATIVE*max(1.0,total) for r in path):errors.append('CALLOUT_ORIENTATION_MISMATCH:'+cid)
                chord=sub(P[path[-1]],P[path[0]]);run=sub(Q[path[-1]],Q[path[0]])
                # it runs the way the path runs on the page: left to right when the main path goes rightwards, downwards when it goes down
                want=(1 if chord[0]>=0 else -1) if orientation=='HORIZONTAL' else (-1 if chord[1]<=0 else 1)
                if run[1-axis]*want<=0:errors.append('CALLOUT_DIRECTION_MISMATCH:'+cid)
        else:
            # the fan: every ray the same length (radius), every direction the main figure's own (nothing turned), so every angle between two rays is the original's
            vertex=path[0];rays=path[1:];lengths=[norm(sub(Q[r],Q[vertex])) for r in rays]
            if min(norm(sub(P[r],P[vertex])) for r in rays)<=1e-9 or min(lengths)<=1e-9:errors.append('CALLOUT_RAY_DEGENERATE:'+cid);continue
            if max(lengths)-min(lengths)>CALLOUT_RELATIVE*max(1.0,max(lengths)):errors.append('CALLOUT_RAY_LENGTH_MISMATCH:'+cid)
            if row.get('radius') is not None and abs(lengths[0]-float(row['radius']))>CALLOUT_RELATIVE*max(1.0,lengths[0]):errors.append('CALLOUT_RADIUS_MISMATCH:'+cid+':declared=%s:drawn=%.6f'%(row['radius'],lengths[0]))
            for r in rays:
                turned=wrap180(direction_degrees(sub(Q[r],Q[vertex]))-direction_degrees(sub(P[r],P[vertex])))
                if abs(turned)>CALLOUT_ANGLE_TOLERANCE:errors.append('CALLOUT_ANGLE_MISMATCH:'+cid+':'+r)
            for i,a in enumerate(rays):
                for b in rays[i+1:]:
                    if abs(angle_between(Q[a],Q[vertex],Q[b])-angle_between(P[a],P[vertex],P[b]))>CALLOUT_ANGLE_TOLERANCE:errors.append('CALLOUT_ANGLE_MISMATCH:'+cid+':'+a+b)
        qbox=(min(Q[r][0] for r in path),max(Q[r][0] for r in path),min(Q[r][1] for r in path),max(Q[r][1] for r in path))
        at=row.get('at','RIGHT')
        side={'RIGHT':qbox[0]>box[1],'LEFT':qbox[1]<box[0],'ABOVE':qbox[2]>box[3],'BELOW':qbox[3]<box[2]}.get(at)
        if side is None:errors.append('CALLOUT_AT_INVALID:'+cid)
        elif not side:errors.append('CALLOUT_SIDE_MISMATCH:'+cid+':'+str(at))
        # the pieces are drawn between the copies
        for i,(a,b) in enumerate(piece_pairs):
            sid=prefix+piece_prefix+str(i+1);node=elements.get(sid)
            if node is None or tag(node)!='line':errors.append('CALLOUT_SEGMENT_MISSING:'+cid+':'+sid);continue
            ends=[inverse(float(node.get('x1')),float(node.get('y1'))),inverse(float(node.get('x2')),float(node.get('y2')))]
            if any(norm(sub(x,y))>CALLOUT_POINT_TOLERANCE for x,y in zip(ends,[Q[a],Q[b]])):errors.append('CALLOUT_SEGMENT_MISMATCH:'+cid+':'+sid)
            segments.append({'id':sid,'refs':[prefix+a,prefix+b]})
        for pid in path:points[prefix+pid]=seen[pid]
        # guide lines: exactly the declared ones, light grey and dotted, each joining a main point to its copy
        link=row.get('link','NONE')
        if link not in ('NONE','ENDS' if kind=='SEGMENT' else 'VERTEX'):errors.append('CALLOUT_LINK_INVALID:'+cid)
        wanted=[('g1',path[0]),('g2',path[-1])] if (link=='ENDS' and kind=='SEGMENT') else [('g1',path[0])] if (link=='VERTEX' and kind=='ANGLE') else []
        for gid,pid in wanted:
            node=elements.get(prefix+gid);expected_guides.add(prefix+gid)
            if node is None or tag(node)!='line' or node.get('data-role')!='guide':errors.append('CALLOUT_GUIDE_MISSING:'+cid+':'+gid);continue
            ends=[inverse(float(node.get('x1')),float(node.get('y1'))),inverse(float(node.get('x2')),float(node.get('y2')))]
            here,copy=P[pid],seen[pid]
            if not ((norm(sub(ends[0],here))<=CALLOUT_POINT_TOLERANCE and norm(sub(ends[1],copy))<=CALLOUT_POINT_TOLERANCE) or (norm(sub(ends[1],here))<=CALLOUT_POINT_TOLERANCE and norm(sub(ends[0],copy))<=CALLOUT_POINT_TOLERANCE)):errors.append('CALLOUT_GUIDE_NOT_ON_POINTS:'+cid+':'+gid)
            if str(node.get('stroke') or '').lower()!=GUIDE_STROKE or node.get('stroke-dasharray')!=GUIDE_DASH:errors.append('CALLOUT_GUIDE_STYLE_MISMATCH:'+cid+':'+gid)
        # the marks: ordinary marks on the observed copies
        if kind=='SEGMENT':
            # a declared dimension value is the length on the main figure's own path (the copy is `scale` times as long)
            for dim in row.get('dimensions') or []:
                if dim.get('from') not in path or dim.get('to') not in path or dim.get('from')==dim.get('to'):errors.append('CALLOUT_TARGET_UNKNOWN:'+cid+':'+str(dim.get('id')));continue
                out={**dim,'id':prefix+dim['id'],'from':prefix+dim['from'],'to':prefix+dim['to']}
                if dim.get('value') is not None:
                    i,j=sorted((path.index(dim['from']),path.index(dim['to'])));declared=float(dim['value']);along=sum(d[i:j])
                    if abs(declared-along)>CALLOUT_RELATIVE*max(1.0,declared):errors.append('CALLOUT_DIMENSION_FACT_MISMATCH:'+cid+'.'+str(dim['id'])+':declared=%s:main=%.6f'%(dim['value'],along))
                    out['value']=declared*scale
                dims.append(out)
        else:
            for angle in row.get('angles') or []:
                refs=angle.get('refs') or []
                if len(refs)!=3 or refs[1]!=path[0] or refs[0] not in path[1:] or refs[2] not in path[1:] or refs[0]==refs[2]:errors.append('CALLOUT_ANGLE_REFS_INVALID:'+cid+':'+str(angle.get('id')));continue
                out={**angle,'id':prefix+angle['id'],'refs':[prefix+r for r in refs]}
                if row.get('arcScale') is not None:out['arcScale']=row['arcScale']     # (G11) the callout's arcs follow its drawn rays
                if angle.get('equalGroup') is not None:out['equalGroup']=cid+':'+str(angle['equalGroup'])      # an equal group is the callout's own, never the main figure's
                if angle.get('over'):out['over']=[prefix+r for r in angle['over']]
                angles.append(out)
            # (G11) arcScale / angleDimension: this observer's own reading of the two fields (they belong to an ANGLE callout only)
            if row.get('arcScale') not in (None,'PROPORTIONAL'):errors.append('CALLOUT_ARC_SCALE_INVALID:'+cid)
            dim=row.get('angleDimension')
            if dim is not None:
                bad_dim=not isinstance(dim,dict) or set(dim)-{'text','radiusFactor','refs','factRole'} or not isinstance(dim.get('text'),str) or not dim['text'].strip()
                factor=dim.get('radiusFactor',1.15) if isinstance(dim,dict) else None
                if bad_dim or isinstance(factor,bool) or not isinstance(factor,(int,float)) or not 0.6<=factor<=1.5:errors.append('CALLOUT_ANGLE_DIMENSION_INVALID:'+cid)
                else:
                    pair=dim.get('refs') if dim.get('refs') is not None else (path[1:] if len(path)==3 else None)
                    if not isinstance(pair,list) or len(pair)!=2 or pair[0]==pair[1] or any(r not in path[1:] for r in pair):errors.append('CALLOUT_ANGLE_DIMENSION_INVALID:'+cid)
                    else:
                        degrees=re.fullmatch(r'\s*(\d+(?:\.\d+)?)\s*\u00b0\s*',dim['text'])
                        angles.append({'id':prefix+'angDim','refs':[prefix+pair[0],prefix+path[0],prefix+pair[1]],'style':'ARC','arcs':1,'angleDimension':{'radiusFactor':float(factor)},
                                       **({'value':float(degrees.group(1)),'label':degrees.group(1),'labelKind':'DEGREE'} if degrees else {'label':dim['text'].strip(),'labelKind':'MATH'})})
        def piece_of(pair,piece_pairs=piece_pairs,prefix=prefix,piece_prefix=piece_prefix):
            for i,(a,b) in enumerate(piece_pairs):
                if [a,b]==list(pair) or [b,a]==list(pair):return prefix+piece_prefix+str(i+1)
            return None
        extra=row.get('marks') or {}
        for mark in extra.get('equalLengths') or []:
            pieces=[piece_of(pair) for pair in mark.get('segments') or []]
            if any(piece is None for piece in pieces):errors.append('CALLOUT_SEGMENT_UNKNOWN:'+cid+':'+str(mark.get('id')));continue
            equal.append({**mark,'id':prefix+mark['id'],'segments':pieces})
        for mark in extra.get('expressionLabels') or []:
            piece=piece_of(mark.get('segment') or [])
            if piece is None:errors.append('CALLOUT_SEGMENT_UNKNOWN:'+cid+':'+str(mark.get('id')));continue
            labels.append({**{k:v for k,v in mark.items() if k!='segment'},'id':prefix+mark['id'],'ownerSegment':piece})
        observations.append({'id':cid,'type':'CALLOUT','kind':kind,'path':list(path),'at':at,**({'scale':scale} if scale is not None else {})})
    for node_id,node in elements.items():
        if tag(node)=='line' and node.get('data-role')=='guide' and node_id not in expected_guides:errors.append('CALLOUT_GUIDE_UNDECLARED:'+str(node_id))
    marks['dimensions']=dims;marks['equalLengths']=equal;marks['expressionLabels']=labels;marks['angles']=angles
    return points,marks,segments

def marker_visible(node,root):
    parents={child:parent for parent in root.iter() for child in parent}
    while node is not None:
        style={}
        for declaration in (node.get('style') or '').split(';'):
            if ':' in declaration:
                key,value=declaration.split(':',1);style[key.strip().lower()]=value.strip().lower()
        # Inline styling of geometry is not emitted by the engine; refuse it
        # when it can override the inspected presentation attributes.
        if any(key in style for key in ('fill','stroke','stroke-width','opacity','fill-opacity','stroke-opacity','display','visibility','clip-path','mask','transform')):return False
        if node.get('transform') or any(node.get(key) not in (None,'','none') for key in ('clip-path','mask')):return False
        if (node.get('display') or '').strip().lower()=='none' or (node.get('visibility') or '').strip().lower() in ('hidden','collapse'):return False
        for key in ('opacity','fill-opacity','stroke-opacity'):
            value=node.get(key)
            if value is not None:
                try:
                    if not math.isfinite(float(value)) or float(value)<1:return False
                except ValueError:return False
        node=parents.get(node)
    return True

def audit_arc_open_ends(row,root,elements,peer_point,forward,errors):
    for end in row.get('openEnds',[]):
        pid=row[end]; node=elements.get(pid); expected=forward(peer_point(pid))
        try:
            good=(node is not None and tag(node)=='circle' and node.get('data-role')=='point' and node.get('data-state')=='OPEN'
                  and node.get('fill') in ('#fff','#ffffff','white') and node.get('stroke') in ('#111','#000','#000000','black')
                      and math.isfinite(float(node.get('stroke-width') or 0)) and float(node.get('stroke-width') or 0)>=1.8
                      and math.isfinite(float(node.get('r') or 0)) and float(node.get('r') or 0)>=3.2 and marker_visible(node,root)
                  and math.dist((float(node.get('cx')),float(node.get('cy'))),expected)<=0.5)
        except (TypeError,ValueError):good=False
        if not good:errors.append('ARC_OPEN_END_MARKER_MISMATCH:'+str(pid))
        for other in root.iter():
            if other is node or tag(other)!='circle' or other.get('data-role')!='point':continue
            try:overlaps=math.dist((float(other.get('cx')),float(other.get('cy'))),expected)<=0.5
            except (TypeError,ValueError):overlaps=False
            if overlaps:errors.append('ARC_OPEN_END_SHARED_MARKER:'+str(pid))

def audit_point_rings(marks,root,peer_point,forward,errors,viewport=None):
    group=marks.get('pointRings') or {}; expected=group.get('points') or []
    rings=[n for n in root.iter() if n.get('data-role')=='point-ring']
    bounds=None
    if expected or rings:
        try:
            values=[float(x) for x in (root.get('viewBox') or '').replace(',',' ').split()]
            width,height=float(viewport['width']),float(viewport['height'])
            good=(len(values)==4 and all(math.isfinite(x) for x in values+[width,height]) and width>0 and height>0
                  and all(abs(a-b)<=1e-6 for a,b in zip(values,[0,0,width,height]))
                  and abs(float(root.get('width'))-width)<=1e-6 and abs(float(root.get('height'))-height)<=1e-6
                  and root.get('preserveAspectRatio')=='xMidYMid meet')
            if good:bounds=(width,height)
        except (TypeError,ValueError,KeyError):good=False
        if not good:errors.append('POINT_RING_VIEWPORT_INVALID')
    for pid in expected:
        point_nodes=[n for n in root.iter() if n.get('id')==pid and n.get('data-role')=='point']
        found=[n for n in rings if n.get('data-owner')==pid]; at=forward(peer_point(pid))
        if len(found)!=1:errors.append('POINT_RING_COUNT:'+str(pid));continue
        n=found[0];dot=None
        try:
            dot=point_nodes[0];cx,cy,r,sw=[float(n.get(k) or 0) for k in ('cx','cy','r','stroke-width')]
            dx,dy,dr=[float(dot.get(k) or 0) for k in ('cx','cy','r')]
            good=(len(point_nodes)==1 and tag(n)=='circle' and all(math.isfinite(v) for v in (cx,cy,r,sw,dx,dy,dr))
                  and bounds is not None and min(cx,cy,bounds[0]-cx,bounds[1]-cy)>=r+sw/2
                  and math.dist((cx,cy),at)<=0.5 and math.dist((dx,dy),at)<=0.5 and abs(r-7)<=0.1 and abs(sw-2)<=0.1
                  and dr>=3.2 and dot.get('data-state')!='OPEN' and (dot.get('fill') or '').lower() in ('#111','#000','#000000','black')
                  and (n.get('fill') or '').lower()=='none' and (n.get('stroke') or '').lower() in ('#111','#000','#000000','black')
                  and marker_visible(n,root) and marker_visible(dot,root))
        except (IndexError,TypeError,ValueError):good=False
        if not good:errors.append('POINT_RING_LOOK:'+str(pid))
        for other in root.iter():
            if other is dot or other.get('data-role')!='point':continue
            try:
                distance=math.dist((float(other.get('cx')),float(other.get('cy'))),at)
                other_radius=7 if other.get('id') in expected else float(other.get('r') or 0)
            except (TypeError,ValueError):continue
            if distance<7+other_radius+2:errors.append('POINT_RING_NEIGHBOR_TOO_CLOSE:'+str(pid)+':'+str(other.get('id')))
    for n in rings:
        if n.get('data-owner') not in expected:errors.append('POINT_RING_UNDECLARED:'+str(n.get('data-owner')))

def audit(p):
    root=ET.fromstring(p['svg']);errors=[];observations=[]
    violation_degrees={}   # score gate: how far past its limit a finding was (output only; no check reads it)
    model=p['transform'];ox,oy,sx,sy=[model[k] for k in ('originX','originY','sx','sy')]
    if not all(math.isfinite(v) for v in (ox,oy,sx,sy)) or min(sx,sy)<=0:raise ValueError('INVALID_FRAME')
    if abs(sx-sy)>1e-9:errors.append('UNEQUAL_GEOMETRY_UNITS')
    inverse=lambda x,y:((x-ox)/sx,(oy-y)/sy)
    forward=lambda q:(ox+q[0]*sx,oy-q[1]*sy)   # model -> svg
    elements={n.get('id'):n for n in root.iter() if n.get('id')}
    peer,marks,expanded=expand_callouts(p,elements,inverse,errors,observations)   # E37: callouts' observed copies, pieces and marks join the main figure's
    p={**p,'segments':expanded}
    def peer_point(pid):
        if pid not in peer:raise ValueError('MARK_TARGET_UNKNOWN:'+pid)
        return tuple(peer[pid])
    def poly_model(node):
        raw=[float(v) for part in node.get('points','').split() for v in part.split(',')]
        return [inverse(raw[i],raw[i+1]) for i in range(0,len(raw)-1,2)]
    def line_model(node):return [inverse(float(node.get('x1')),float(node.get('y1'))),inverse(float(node.get('x2')),float(node.get('y2')))]
    def drawn_segment(sid):
        n=elements.get(sid)
        if n is None or tag(n)!='line':errors.append('SEGMENT_MISSING:'+sid);return None
        return line_model(n)
    audit_point_rings(marks,root,peer_point,forward,errors,p.get('ringViewport'))
    by_mark={}
    for n in root.iter():
        if n.get('data-mark'):by_mark.setdefault((n.get('data-mark'),n.get('data-mark-id')),[]).append(n)
    declared={('angle',r['id']) for r in marks.get('angles',[])}|{('equal',r['id']) for r in marks.get('equalLengths',[])}|{('parallel',r['id']) for r in marks.get('parallels',[])}|{('arc',r['id']) for r in marks.get('arcs',[]) if r.get('highlight',True)}
    declared|={('trace',r['id']) for r in marks.get('traces',[])}
    declared|={('angle-dimension',r['id']) for r in marks.get('angles',[]) if isinstance(r,dict) and r.get('angleDimension') is not None}      # (G11)
    declared|={('dimension',r['id']) for r in marks.get('dimensions',[])}
    declared|={('arrow',s['id']) for s in p.get('segments',[]) if s.get('arrow')}
    declared|={('region',r['id']) for r in marks.get('regions',[])}
    declared|={('equal-bracket',r['id']) for r in marks.get('equalLengths',[]) if any(isinstance(entry,dict) for entry in r.get('segments',[]))}
    declared|={('region-hatch',r['id']) for r in marks.get('regions',[]) if r.get('pattern')=='HATCH'}
    declared|={('quadrant',r['id']) for r in marks.get('quadrants',[]) if isinstance(r,dict) and r.get('fill')}
    for key in by_mark:
        if key not in declared:errors.append('UNDECLARED_MARK:'+key[0]+':'+str(key[1]))
    label_boxes={}   # label id -> (x,y,w,h) in svg px
    for n in root.iter():
        if tag(n)=='g' and n.get('data-fragment-sha') and n.get('transform'):
            m=re.fullmatch(r'translate\(([-\d.eE+]+)[ ,]([-\d.eE+]+)\)',n.get('transform'))
            inner=next((c for c in n if tag(c)=='svg'),None)
            if m and inner is not None:label_boxes[n.get('id')]=(float(m.group(1)),float(m.group(2)),float(inner.get('width')),float(inner.get('height')))
    # (G11) callouts beside a coordinate figure: no axis line, tick, tick number or axis name may touch a copy, and the axes stay on the main frame
    callout_rows=[r for r in (marks.get('callouts') or []) if isinstance(r,dict) and isinstance(r.get('id'),str)]
    if callout_rows:
        def svg_points(n):
            t=tag(n)
            if t=='line' and n.get('x1') is not None:return [(float(n.get('x1')),float(n.get('y1'))),(float(n.get('x2')),float(n.get('y2')))]
            if t in ('polyline','polygon') and n.get('points'):
                raw=[float(v) for part in n.get('points','').split() for v in part.split(',')];return [(raw[i],raw[i+1]) for i in range(0,len(raw)-1,2)]
            if t=='circle' and n.get('cx') is not None:
                cx,cy,r=float(n.get('cx')),float(n.get('cy')),float(n.get('r') or 0);return [(cx-r,cy-r),(cx+r,cy+r)]
            return []
        copy_boxes=[]
        for row in callout_rows:
            prefix=str(row['id'])+CALLOUT_SEP;pts=[]
            for node_id,node in elements.items():
                if str(node_id).startswith(prefix) and node_id not in label_boxes:pts+=svg_points(node)
            boxes=[b for label_id,b in label_boxes.items() if str(label_id).startswith(prefix)]
            if not pts and not boxes:continue
            x0=min([q[0] for q in pts]+[b[0] for b in boxes]);x1=max([q[0] for q in pts]+[b[0]+b[2] for b in boxes])
            y0=min([q[1] for q in pts]+[b[1] for b in boxes]);y1=max([q[1] for q in pts]+[b[1]+b[3] for b in boxes])
            copy_boxes.append((str(row['id']),(x0,y0,x1-x0,y1-y0)))
        axis_lines=[(i,n) for i,n in elements.items() if tag(n)=='line' and n.get('data-role') in ('axis','tick') and not str(i).startswith(tuple(str(r['id'])+CALLOUT_SEP for r in callout_rows))]
        axis_labels=[(i,b) for i,b in label_boxes.items() if str(i).startswith(('tick-','axis-','model-')) or str(i).endswith('-coordinate-panel')]
        for cid,box in copy_boxes:
            for i,n in axis_lines:
                a,b=svg_points(n)
                if segment_box_hit(a,b,box,0.5):errors.append('CALLOUT_OVERLAPS_AXES:'+cid+':'+str(i))
            for i,lb in axis_labels:
                if box[0]<lb[0]+lb[2] and lb[0]<box[0]+box[2] and box[1]<lb[1]+lb[3] and lb[1]<box[1]+box[3]:
                    errors.append(('CALLOUT_OVERLAPS_COORDINATE_BAND:' if str(i).endswith('-coordinate-panel') else 'CALLOUT_OVERLAPS_AXES:')+cid+':'+str(i))
        axis_frame=p.get('axisBounds')
        drawn_axes=[(i,n) for i,n in axis_lines if n.get('data-role')=='axis']
        if drawn_axes:
            if not (isinstance(axis_frame,list) and len(axis_frame)==4):errors.append('CALLOUT_AXIS_EXTENT_MISMATCH:main frame missing')
            else:
                for i,n in drawn_axes:
                    for q in svg_points(n):
                        mx,my=inverse(q[0],q[1])
                        if mx<axis_frame[0]-1e-6 or mx>axis_frame[1]+1e-6 or my<axis_frame[2]-1e-6 or my>axis_frame[3]+1e-6:errors.append('CALLOUT_AXIS_EXTENT_MISMATCH:'+str(i))
    leaders={n.get('data-owner-label'):n for n in root.iter() if tag(n) in ('line','polyline') and n.get('data-role')=='leader' and n.get('data-owner-label')}
    # every drawn stroke a label must keep clear of (svg px): lines, polylines, polygons, circle outlines (sampled), point disks
    strokes=[]
    for n in root.iter():
        role=n.get('data-role');t=tag(n)
        if t=='line' and role in {'line','indicator'}:strokes.append((n.get('id'),[(float(n.get('x1')),float(n.get('y1'))),(float(n.get('x2')),float(n.get('y2')))]))
        elif t in {'polyline','polygon'} and role in {'indicator','circularArc','curve'}:
            raw=[float(v) for part in n.get('points','').split() for v in part.split(',')]
            pts=[(raw[i],raw[i+1]) for i in range(0,len(raw)-1,2)]
            strokes.append((n.get('id'),pts+([pts[0]] if t=='polygon' else [])))
        elif t=='circle' and role=='circle':
            cx,cy,r=float(n.get('cx')),float(n.get('cy')),float(n.get('r'))
            strokes.append((n.get('id'),[(cx+r*math.cos(k*math.pi/36),cy+r*math.sin(k*math.pi/36)) for k in range(73)]))
        elif t=='circle' and role=='point':
            cx,cy,r=float(n.get('cx')),float(n.get('cy')),float(n.get('r'))
            strokes.append((n.get('id'),[(cx-r,cy-r),(cx+r,cy-r),(cx+r,cy+r),(cx-r,cy+r),(cx-r,cy-r)]))
    def label_clear(label_id,own=()):
        box=label_boxes.get(label_id)
        if box is None:errors.append('MARK_LABEL_MISSING:'+label_id);return None
        for sid,pts in strokes:
            if sid in own:continue
            if any(segment_box_hit(a,b,box,LABEL_CLEARANCE) for a,b in zip(pts,pts[1:])):errors.append('MARK_LABEL_OVERLAPS:'+label_id+':'+str(sid))
        for other,obox in label_boxes.items():
            if other!=label_id and box[0]<obox[0]+obox[2] and obox[0]<box[0]+box[2] and box[1]<obox[1]+obox[3] and obox[1]<box[1]+box[3]:errors.append('MARK_LABEL_OVERLAPS_LABEL:'+label_id+':'+other)
        return box
    def leader_endpoints(node):
        if tag(node)=='polyline':
            points=[tuple(map(float,pair.split(','))) for pair in node.get('points','').split()]
            return points[0],points[-1]
        return (float(node.get('x1')),float(node.get('y1'))),(float(node.get('x2')),float(node.get('y2')))

    def leader_ok(label_id,box,anchor_ok):
        """A leader (when the label has one) starts where anchor_ok says (svg px point -> bool) and ends on the label box."""
        node=leaders.get(label_id)
        if node is None:return False
        a,b=leader_endpoints(node)
        if not anchor_ok(a):errors.append('MARK_LEADER_NOT_ON_OWNER:'+label_id)
        near=point_segment_distance(b,(box[0],box[1]),(box[0]+box[2],box[1]))
        edges=[((box[0],box[1]),(box[0]+box[2],box[1])),((box[0]+box[2],box[1]),(box[0]+box[2],box[1]+box[3])),((box[0]+box[2],box[1]+box[3]),(box[0],box[1]+box[3])),((box[0],box[1]+box[3]),(box[0],box[1]))]
        if min(point_segment_distance(b,e0,e1) for e0,e1 in edges)>1.5:errors.append('MARK_LEADER_NOT_ON_LABEL:'+label_id)
        return True

    def glyph_codes(node):
        """The MathJax glyph codes (data-c, upper-case hex) of a typeset math label, in reading order; empty for plain text outlines."""
        return [n.get('data-c','').upper() for n in node.iter() if tag(n)=='path' and n.get('data-c')]
    def code_variants(ch):
        """A character's own code and, for a Latin letter, the italic math code MathJax uses for a variable."""
        out={format(ord(ch),'X')}
        if 'a'<=ch<='z':out.add(format(0x210E if ch=='h' else 0x1D44E+ord(ch)-97,'X'))
        if 'A'<=ch<='Z':out.add(format(0x1D434+ord(ch)-65,'X'))
        return out
    def vector_label_check(label_id,node,text):
        """(G3) A label that names vectors, vec(a) or vec(AB): this observer's own reading of the plan text gives the TeX commands the label must carry, in reading order
        (\\vec{a}, \\overrightarrow{AB}); the label group's data-tex must carry exactly those, and a capital-letter name must be two different points of the figure."""
        if not re.search(r'(?<![A-Za-z])vec\s*\(',text):return
        names=VECTOR_CALL.findall(text)
        if len(names)!=len(re.findall(r'(?<![A-Za-z])vec\s*\(',text)) or any(not re.fullmatch(r'[a-z]|[A-Z]{2}',name) for name in names):errors.append('VECTOR_LABEL_INVALID:'+label_id);return
        known=p.get('points') or {}
        if any(len(name)==2 and (name[0]==name[1] or any(ch not in known for ch in name)) for name in names):errors.append('VECTOR_LABEL_UNKNOWN_POINT:'+label_id);return
        expected=[('\\vec{'+name+'}') if len(name)==1 else ('\\overrightarrow{'+name+'}') for name in names]
        if VECTOR_TEX.findall(node.get('data-tex') or '')!=expected:errors.append('VECTOR_LABEL_TEX_MISMATCH:'+label_id)
        if vector_accent_clipped(node):errors.append('VECTOR_LABEL_ACCENT_CLIPPED:'+label_id)
    def label_content(label_id,kind,text,unit,weight=None):
        """What a plain-text (labelKind TEXT) or unit-bearing label of the plan says, read back from the final SVG. A TEXT label is plain outlines (no math glyphs)
        whose text the typesetting step left on its group as data-text; a unit label is checked glyph by glyph (the unit letters last, a plain number's digits first)
        and, for a simple expression, against the exact TeX spacing: a number takes the unit attached (3cm), a letter one thin space (x cm)."""
        node=elements.get(label_id)
        if node is None:return
        codes=glyph_codes(node)
        if kind=='TEXT':
            if codes or node.get('data-tex') is not None:errors.append('LABEL_KIND_MISMATCH:'+label_id)
            if node.get('data-text')!=str(text):errors.append('LABEL_TEXT_MISMATCH:'+label_id)
            # labelWeight MATH (E32): the outline carries the weight stroke of a math label; without the field it carries none (the old thin face)
            try:font=float(node.get('data-font-px'))
            except (TypeError,ValueError):font=None
            outlines=[n for n in node.iter() if tag(n)=='path']
            if font is not None and outlines:
                stroked=[n for n in outlines if str(n.get('stroke','none')).lower() not in ('none','')]
                if weight=='MATH' and (len(stroked)!=len(outlines) or any(abs(float(n.get('stroke-width','0'))-font*TEXT_WEIGHT_STROKE_EM)>0.01 for n in stroked)):errors.append('LABEL_WEIGHT_MISMATCH:'+label_id)
                if weight!='MATH' and stroked:errors.append('LABEL_WEIGHT_UNDECLARED:'+label_id)
            return
        if node.get('data-text') is not None:errors.append('LABEL_KIND_MISMATCH:'+label_id)
        vector_label_check(label_id,node,str(text))
        # (P-B) This observer's own reading of the plan text: a digit written after a space that follows a letter or a closing bracket (x 3, (x+1) 2) is drawn glued to it, so the figure shows another
        # number than the plan says it may mean; the engine refuses such a text (NUMBER_JUXTAPOSITION_UNCLEAR) and a drawing made from one fails here.
        if re.search(r'[A-Za-z)]\s+[0-9]',str(text)):errors.append('LABEL_DIGIT_AFTER_SPACE:'+label_id)
        # (EXT-20261122) Two numbers written as a product (3*2^x) are drawn with a dot between them, never side by side as one number (32^x): this observer's own reading of the plan
        # text counts the products, and the glyphs drawn must carry at least as many dot operators (MathJax code 22C5).
        written_products=len(re.findall(r'\d\s*\*\s*\d',str(text)))     # a product is written with *; digits only separated by a space are refused by the engine (NUMBER_JUXTAPOSITION_UNCLEAR), never read as a product
        if written_products and codes.count('22C5')<written_products:errors.append('LABEL_PRODUCT_SIGN_MISSING:'+label_id)
        # (EXT-20261122) The digits drawn are the digits the plan wrote, in the order it wrote them, with two readings of this observer's own that change the run:
        # (1) a coefficient 1 before a letter is left out ((1)x, (-1)x, 1*x, -1*x draw x, -x) but never before a unit word (1cm stays 1cm: a length of 1);
        # (2) a fraction times one letter or function, written (a/b)*f, is drawn stacked with f over b ((8/5)*sqrt(10) is 8 sqrt10 over 5, (1/2)*sqrt(3) is sqrt3 over 2), so the run reads
        #     a (left out when it is 1), the digits of f, then b. Anything else (a digit lost, numerator and denominator swapped, a coefficient other than 1 gone) is a mismatch.
        flat_text=re.sub(r'\s+','',str(text))
        if not unit and codes and re.fullmatch(r"[0-9A-Za-z+\-*/^()=,.<>≈]+",flat_text):
            unit_words={'mm','cm','m','km','mg','g','kg','mL','L','dL','s','min','h','ha'}
            def one_left_out(hit):
                after=flat_text[hit.end():];word=re.match(r'[A-Za-z]+',after)
                called=word is not None and word.group(0) in {'g','h'} and after[word.end():word.end()+1]=='('     # g(x), h(x) are functions, not grams or hours
                return hit.group(0) if word and word.group(0) in unit_words and not called else '\x00'
            digits_of=lambda value:''.join(re.findall(r'[0-9]',value))
            def stacked_run(source):
                calls={'sqrt','sin','cos','tan','log','ln','exp','abs','f','g','h','p','q','logb'};out='';last=0
                for hit in re.finditer(r'\((-?)([0-9.]+)/([0-9.]+)\)\*([A-Za-z]+)',source):
                    before=source[:hit.start()]
                    if before and (before[-1] in '0123456789.)*/^' or before[-1].isalpha()):continue          # the fraction is the right-hand factor of something else, not a left operand
                    if before.endswith('-') and (len(before)==1 or before[-2] in '(=,<>+-*/^'):continue        # a leading minus belongs to the whole product, which then stays as written
                    end=hit.end()
                    if hit.group(4) in calls and source[end:end+1]=='(':
                        depth=0
                        for index in range(end,len(source)):
                            depth+=(source[index]=='(')-(source[index]==')')
                            if depth==0:break
                        end=index+1
                    if source[end:end+1] in ('^','_',"'"):continue                                           # x^2, x_1: the factor is not a bare letter or function
                    out+=digits_of(source[last:hit.start()])+('' if hit.group(2)=='1' else digits_of(hit.group(2)))+digits_of(source[hit.end()-len(hit.group(4)):end])+digits_of(hit.group(3));last=end
                return out+digits_of(source[last:])
            drawn_digits=''.join(chr(int(code,16)) for code in codes if re.fullmatch(r'3[0-9]',code))
            written_text=flat_text
            ones_gone=re.sub(r'\(-?1\)\*?(?=[A-Za-z])|(?<![0-9A-Za-z.)])1\*(?=[A-Za-z])',one_left_out,flat_text)
            if drawn_digits not in {digits_of(written_text),digits_of(ones_gone),stacked_run(written_text),stacked_run(ones_gone)}:errors.append('LABEL_TEXT_MISMATCH:'+label_id)
        if unit:
            # (P-B) This observer's own reading: the plan text must not already end in a unit word (6cm with unit cm is drawn 6cm cm); a letter value like m or s stays a variable.
            written=re.sub(r'\s+','',str(text));base=re.match(r'[A-Za-z]+',unit)
            if re.search(r'[0-9.)](?:mm|cm|km|mg|kg|dL|mL|ha|min|m|g|s|h|L)$',written) or (base is not None and len(base.group(0))>=2 and re.search(r'(?:^|[^A-Za-z])'+base.group(0)+r'$',str(text).strip())):errors.append('LABEL_UNIT_WRITTEN_TWICE:'+label_id)
        if not unit:return
        # (EXT-20261122) A unit is letters (cm), a ratio of letters (km/h) or letters with a power (cm^2): the glyphs drawn are the letters and the slash, then the power digit.
        unit_hit=re.fullmatch(r'([A-Za-z]+(?:/[A-Za-z]+)?)(?:\^([23]))?',unit)
        tail=[format(ord(ch),'X') for ch in unit.replace('^','')]
        if len(codes)<len(tail)+1 or codes[-len(tail):]!=tail:errors.append('LABEL_UNIT_MISMATCH:'+label_id)
        value=str(text)
        unit_tex=(r'\mathrm{'+unit_hit.group(1)+'}'+('^{'+unit_hit.group(2)+'}' if unit_hit.group(2) else '')) if unit_hit else r'\mathrm{'+unit+'}'
        if re.fullmatch(r'[0-9]+(?:\.[0-9]+)?',value):
            if codes!=[format(ord(ch),'X') for ch in value]+tail:errors.append('LABEL_TEXT_MISMATCH:'+label_id)
        elif re.fullmatch(r'[A-Za-z]',value):
            if len(codes)!=1+len(tail) or codes[0] not in code_variants(value):errors.append('LABEL_TEXT_MISMATCH:'+label_id)
        else:
            # (EXT-20261122) A sum or difference with the unit after it ("4+x" cm) is one length: this observer's own reading of the plan text says the unit follows a bracketed sum, so the
            # drawn glyphs must open with "(" and close with ")" right before the unit (a sum already bracketed by the plan is not asked again; a variable spelled like the unit does not change that).
            flat=re.sub(r'\s+','',value);depth=0;bare_sum=False
            for index,ch in enumerate(flat):
                if ch=='(':depth+=1
                elif ch==')':depth-=1
                elif depth==0 and index>0 and ch in '+-±' and flat[index-1] not in '(+-±*/^=<>':bare_sum=True
            if bare_sum and not re.search(r'[=<>,]',flat):
                if len(codes)<len(tail)+2 or codes[0]!='28' or codes[-len(tail)-1]!='29':errors.append('LABEL_UNIT_SUM_NOT_BRACKETED:'+label_id)
            return          # any other expression: the unit glyphs above are all this observer can read back
        if node.get('data-tex')!=value+(r'\,' if value[-1].isalpha() else '')+unit_tex:errors.append('LABEL_UNIT_SPACING_MISMATCH:'+label_id)
    def degree_label_check(label_id,text):
        """(EXT-20261122) A degree label (labelKind DEGREE, the default) is read back from the drawn glyphs by this observer's own reading: the degree circle (MathJax code 2218) stands exactly
        once, as the last glyph, and a pi glyph (1D70B, or 3C0) never stands in it (a radian value with a degree sign is another number)."""
        node=elements.get(label_id)
        if node is None:return
        codes=glyph_codes(node)
        if not codes:return
        if codes.count('2218')!=1 or codes[-1]!='2218':errors.append('LABEL_DEGREE_SIGN_MISMATCH:'+label_id)
        if '1D70B' in codes or '3C0' in codes:errors.append('LABEL_DEGREE_OF_RADIAN_VALUE:'+label_id)

    # ---- angle marks: 1-3 stroke arcs and, for style SECTOR (the default), the filled wedge beneath them
    drawn_angles={};angle_geometry={}   # id -> (vertex, first ray direction, signed sweep, outermost arc radius) in model units
    document=list(root.iter());order={id(n):i for i,n in enumerate(document)}
    def stroke_before(node):
        """True when some drawn stroke, point or label comes before the node in the document (a fill would cover it)."""
        mine=order[id(node)]
        for n in document:
            if order[id(n)]>=mine:continue
            t=tag(n)
            if t in {'line','polyline','polygon','circle','path'} and n.get('stroke') not in (None,'none'):return True
            if t=='g' and n.get('data-fragment-sha'):return True
        return False
    # colour groups of angles (C1): angles[].color and the groups of equalAngles, resolved from the plan alone; angles of one colour must be drawn the same size
    # fillColor: the sector fill colour is a second role next to the arc colour (angles[].color / equalAngles[].color); the equal-size rule holds inside each role
    angle_colors={};angle_fills={};angle_ids={r.get('id') for r in marks.get('angles',[]) if isinstance(r,dict)}
    uses_fill=any(isinstance(r,dict) and r.get('fillColor') is not None for r in marks.get('angles',[])) or any(isinstance(g,dict) and g.get('fillColor') is not None for g in marks.get('equalAngles') or [])
    for index,group in enumerate(marks.get('equalAngles') or []):
        if (not isinstance(group,dict) or not isinstance(group.get('angles'),list) or len(group['angles'])<2 or (group.get('color') is None and group.get('fillColor') is None)
                or (group.get('color') is not None and group['color'] not in PALETTE_LINES) or (group.get('fillColor') is not None and group['fillColor'] not in PALETTE_LINES)):errors.append('ANGLE_COLOR_INVALID:equalAngles.'+str(index));continue
        for aid in group['angles']:
            if aid not in angle_ids:errors.append('ANGLE_COLOR_INVALID:'+str(aid));continue
            if group.get('color') is not None:
                if aid in angle_colors:errors.append('ANGLE_COLOR_GROUP_MISMATCH:'+aid)
                else:angle_colors[aid]=group['color']
            if group.get('fillColor') is not None:
                if aid in angle_fills:errors.append('ANGLE_COLOR_GROUP_MISMATCH:'+aid)
                else:angle_fills[aid]=group['fillColor']
    for row in marks.get('angles',[]):
        if row.get('color') is not None:
            if row['color'] not in PALETTE_LINES:errors.append('ANGLE_COLOR_INVALID:'+row['id'])
            elif angle_colors.get(row['id'],row['color'])!=row['color']:errors.append('ANGLE_COLOR_INVALID:'+row['id'])
            else:angle_colors[row['id']]=row['color']
        if row.get('fillColor') is not None:
            if row['fillColor'] not in PALETTE_LINES:errors.append('ANGLE_COLOR_INVALID:'+row['id'])
            elif angle_fills.get(row['id'],row['fillColor'])!=row['fillColor']:errors.append('ANGLE_COLOR_INVALID:'+row['id'])
            else:angle_fills[row['id']]=row['fillColor']
    sector_fill_names={}
    if uses_fill and set(angle_colors.values())&set(angle_fills.values()):errors.append('ANGLE_COLOR_ROLE_CLASH:'+','.join(sorted(set(angle_colors.values())&set(angle_fills.values()))))   # one colour name is one role
    for row in marks.get('angles',[]):
        oid=row['id'];nodes=by_mark.get(('angle',oid),[])
        arcs=sorted((n for n in nodes if tag(n)=='polyline'),key=lambda n:int(n.get('data-mark-index','0')))
        sectors=[n for n in nodes if tag(n)=='polygon']
        style=row.get('style','ARC' if row.get('over') else 'SECTOR')
        if style=='SECTOR' and len(sectors)!=1:errors.append('ANGLE_SECTOR_MISSING:'+oid)
        elif style!='SECTOR' and sectors:errors.append('ANGLE_SECTOR_UNEXPECTED:'+oid)
        a,v,c=[peer_point(r) for r in row['refs']];inner=angle_between(a,v,c)
        if inner is None:errors.append('ANGLE_MARK_DEGENERATE:'+oid);continue
        straight=row.get('straight') is True
        if straight and abs(inner-180)>ANGLE_TOLERANCE:errors.append('ANGLE_STRAIGHT_NOT_STRAIGHT:'+oid);continue
        outer=row.get('side','INNER')=='OUTER' and not straight;expected=180.0 if straight else 360-inner if outer else inner
        if len(arcs)!=row.get('arcs',1):errors.append('ANGLE_MARK_MISSING:'+oid);continue
        radii=[];sweeps=[];signed=0.0
        for n in arcs:
            pts=poly_model(n)
            if len(pts)<8:errors.append('ANGLE_MARK_MISSING:'+oid);continue
            distances=[norm(sub(q,v)) for q in pts];mean=sum(distances)/len(distances)
            if max(distances)-min(distances)>1e-6*max(1.0,mean):errors.append('ANGLE_ARC_NOT_AT_VERTEX:'+oid)
            first=wrap180(direction_degrees(sub(pts[0],v))-direction_degrees(sub(a,v)));last=wrap180(direction_degrees(sub(pts[-1],v))-direction_degrees(sub(c,v)))
            if abs(first)>RAY_TOLERANCE or abs(last)>RAY_TOLERANCE:errors.append('ANGLE_ARC_RAY_MISMATCH:'+oid)
            total=0.0
            for q0,q1 in zip(pts,pts[1:]):total+=wrap180(direction_degrees(sub(q1,v))-direction_degrees(sub(q0,v)))
            radii.append(mean);sweeps.append(abs(total));signed=total
        if not sweeps:continue
        drawn=sweeps[0]
        angle_geometry[oid]=(v,direction_degrees(sub(a,v)),signed,max(radii))
        # (G11) arcScale PROPORTIONAL: the arcs' radii (px) are those of the shorter drawn ray, with no 28 px cap
        ray_px=min(norm(sub(a,v)),norm(sub(c,v)))*sx
        if row.get('arcScale')=='PROPORTIONAL':
            gap_px=max(4.5,0.04*ray_px);rings=[row['ring']] if isinstance(row.get('ring'),int) else [1,2,3]
            def proportional_ok(ring):
                first_px=min(max(0.30*ray_px,16.0),0.55*ray_px)+2*gap_px*(ring-1)
                return all(abs(r*sx-(first_px+gap_px*k))<=0.5 for k,r in enumerate(radii))
            if not any(proportional_ok(ring) for ring in rings):errors.append('CALLOUT_ARC_SCALE_MISMATCH:'+oid+':rayPx=%.2f:radiusPx=%.2f'%(ray_px,radii[0]*sx))
        # (G11) angleDimension: one arc at radiusFactor times the shorter ray, an arrowhead at each end, the rays prolonged to the arc when it stands beyond them
        if row.get('angleDimension') is not None:
            factor=float(row['angleDimension'].get('radiusFactor',1.15));want_px=factor*ray_px
            def dim_error(why):errors.append('CALLOUT_ANGLE_DIMENSION_GEOMETRY_MISMATCH:'+oid+':'+why)
            if len(arcs)!=1 or sectors:dim_error('arc')
            elif abs(radii[0]*sx-want_px)>0.5:dim_error('radius=%.2f:want=%.2f'%(radii[0]*sx,want_px))
            heads={n.get('data-mark-part'):n for n in by_mark.get(('angle-dimension',oid),[]) if tag(n)=='polygon'}
            if set(heads)!={'arrow-from','arrow-to'}:dim_error('arrowheads')
            else:
                arc_pts=poly_model(arcs[0])
                for part,end in (('arrow-from',arc_pts[0]),('arrow-to',arc_pts[-1])):
                    tip=poly_model(heads[part])[0]
                    if norm(sub(tip,end))*sx>1.0:dim_error(part+' tip')
            prolonged={n.get('data-mark-part'):n for n in by_mark.get(('angle-dimension',oid),[]) if tag(n)=='line'}
            for part,ray_end in (('ext-from',a),('ext-to',c)):
                need=want_px>norm(sub(ray_end,v))*sx+4.0+2.0
                if need!=(part in prolonged):dim_error(part+(' missing' if need else ' unexpected'))
                elif need:
                    e0,e1=line_model(prolonged[part]);direction=sub(ray_end,v)
                    if abs(wrap180(direction_degrees(sub(e1,e0))-direction_degrees(direction)))>0.5 or norm(sub(e0,v))<norm(direction)-1e-9:dim_error(part+' off the ray')
        # (short sides) a pulled angle arc stands beyond its short ray: that ray is prolonged to the arc by a thin dashed line along the ray (no other ray has one)
        if row.get('angleDimension') is None:
            outer_px=max(radii)*sx;extensions={n.get('data-mark-part'):n for n in nodes if tag(n)=='line'}
            if set(extensions)-{'ext-from','ext-to'}:errors.append('ANGLE_EXTENSION_UNDECLARED:'+oid)
            for part,ray_end in (('ext-from',a),('ext-to',c)):
                need=outer_px>norm(sub(ray_end,v))*sx+2.0
                if need!=(part in extensions):errors.append('ANGLE_EXTENSION_'+('MISSING' if need else 'UNEXPECTED')+':'+oid+':'+part)
                elif need:
                    e0,e1=line_model(extensions[part]);direction=sub(ray_end,v)
                    if abs(wrap180(direction_degrees(sub(e1,e0))-direction_degrees(direction)))>0.5 or norm(sub(e0,v))<norm(direction)-1e-9 or abs(norm(sub(e1,v))*sx-outer_px)>4.0:errors.append('ANGLE_EXTENSION_OFF_RAY:'+oid+':'+part)
        if straight:
            # the semicircle faces the screen side the plan names: the middle of its first arc, seen from the vertex in svg px, points that way
            want_side=DIM_SIDE_VECTORS.get(row.get('side'))
            if want_side is None:errors.append('ANGLE_STRAIGHT_SIDE_REQUIRED:'+oid)
            else:
                first_arc=poly_model(arcs[0]);middle=forward(first_arc[len(first_arc)//2]);vertex_px=forward(v);toward=(middle[0]-vertex_px[0],middle[1]-vertex_px[1])
                if norm(toward)<=1e-9 or (toward[0]*want_side[0]+toward[1]*want_side[1])/norm(toward)<DIM_SIDE_MIN_DOT:errors.append('ANGLE_STRAIGHT_SIDE_MISMATCH:'+oid)
        if any(abs(s-drawn)>1e-6 for s in sweeps):errors.append('ANGLE_ARC_SWEEPS_DIFFER:'+oid)
        if abs(drawn-expected)>ANGLE_TOLERANCE:errors.append('ANGLE_MARK_FACT_MISMATCH:'+oid+':drawn=%.3f:points=%.3f'%(drawn,expected))
        if row.get('value') is not None and abs(drawn-float(row['value']))>ANGLE_TOLERANCE:errors.append('ANGLE_MARK_FACT_MISMATCH:'+oid+':drawn=%.3f:declared=%s'%(drawn,row['value']))
        if len(radii)>1 and any(r1-r0<=1e-9 for r0,r1 in zip(radii,radii[1:])):errors.append('ANGLE_ARCS_NOT_CONCENTRIC_INCREASING:'+oid)
        # emphasisGroup: every arc of the angle is drawn in its group's colour; an angle without a group keeps the default stroke
        group=row.get('emphasisGroup');color=angle_colors.get(oid)
        if color is not None:
            if group is not None:errors.append('ANGLE_COLOR_INVALID:'+oid)
            for n in arcs:
                if str(n.get('stroke') or '').lower()!=PALETTE_LINES[color]:errors.append('ANGLE_COLOR_MISMATCH:'+oid);break
        elif group is not None and group not in ANGLE_GROUP_STROKES:errors.append('ANGLE_EMPHASIS_GROUP_INVALID:'+oid)
        else:
            want=ANGLE_GROUP_STROKES[group] if group is not None else DEFAULT_STROKE
            for n in arcs:
                if str(n.get('stroke') or '').lower()!=want:errors.append(('ANGLE_EMPHASIS_COLOR_MISMATCH:' if group is not None else 'ANGLE_EMPHASIS_UNDECLARED:')+oid);break
        if sectors:
            node=sectors[0]
            if node.get('stroke') not in (None,'none'):errors.append('ANGLE_SECTOR_STROKE_PRESENT:'+oid)
            fill_name=angle_fills.get(oid) or color
            if fill_name is not None:
                sector_fill_names[oid]=fill_name
                if drawn_fill(node)!=PALETTE_FILLS[fill_name]:errors.append('ANGLE_COLOR_MISMATCH:'+oid+':sector')
            elif str(node.get('fill','')).lower()!=SECTOR_FILL or node.get('fill-opacity') is not None:errors.append('ANGLE_SECTOR_FILL_MISMATCH:'+oid)
            # the arc is drawn over the fill: its stroke must stand out from the tint (WCAG contrast of the stroke against the fill over white, at least 3)
            stroke_hex=next((str(n.get('stroke') or '').lower() for n in arcs if n.get('stroke')),DEFAULT_STROKE)
            tint_hex,tint_opacity=(PALETTE_FILLS[fill_name] if fill_name is not None else (SECTOR_FILL,1.0))
            if contrast_ratio(stroke_hex,tint_hex,tint_opacity)<ARC_FILL_MIN_CONTRAST:errors.append('ANGLE_ARC_LOW_CONTRAST:'+oid)
            wedge=poly_model(node)
            if len(wedge)<3:errors.append('ANGLE_SECTOR_MISSING:'+oid)
            else:
                if norm(sub(wedge[0],v))*sx>SECTOR_TOLERANCE:errors.append('ANGLE_SECTOR_NOT_AT_VERTEX:'+oid)
                distances=[norm(sub(q,v)) for q in wedge[1:]];mean=sum(distances)/len(distances)
                if max(distances)-min(distances)>SECTOR_TOLERANCE/sx:errors.append('ANGLE_SECTOR_NOT_AT_VERTEX:'+oid)
                if abs(mean-max(radii))*sx>SECTOR_TOLERANCE:errors.append('ANGLE_SECTOR_RADIUS_MISMATCH:'+oid)
                first=wrap180(direction_degrees(sub(wedge[1],v))-direction_degrees(sub(a,v)));last=wrap180(direction_degrees(sub(wedge[-1],v))-direction_degrees(sub(c,v)))
                if abs(first)>RAY_TOLERANCE or abs(last)>RAY_TOLERANCE:errors.append('ANGLE_SECTOR_RAY_MISMATCH:'+oid)
                total=sum(wrap180(direction_degrees(sub(q1,v))-direction_degrees(sub(q0,v))) for q0,q1 in zip(wedge[1:],wedge[2:]))
                if abs(abs(total)-expected)>ANGLE_TOLERANCE:errors.append('ANGLE_SECTOR_SWEEP_MISMATCH:'+oid+':drawn=%.3f:points=%.3f'%(abs(total),expected))
                if signed!=0 and total*signed<=0:errors.append('ANGLE_SECTOR_SIDE_MISMATCH:'+oid)
                if stroke_before(node):errors.append('ANGLE_SECTOR_NOT_BENEATH_STROKES:'+oid)
                observations.append({'id':oid+'-sector','type':'ANGLE_SECTOR','drawnDegrees':abs(total),'radius':mean,'atVertex':bool(norm(sub(wedge[0],v))*sx<=SECTOR_TOLERANCE)})
        drawn_angles[oid]=drawn
        if uses_fill and oid in sector_fill_names:
            earlier=[(other,drawn_angles[other]) for other in drawn_angles if other!=oid and sector_fill_names.get(other)==sector_fill_names[oid]]
            if earlier and abs(earlier[0][1]-drawn)>ANGLE_TOLERANCE:errors.append('ANGLE_COLOR_GROUP_MISMATCH:'+earlier[0][0]+'&'+oid+':'+sector_fill_names[oid]+':fill:%.3f!=%.3f'%(earlier[0][1],drawn))
        if color is not None:
            # the same colour means the same size: against the first angle of this colour, drawn and from the peer points
            earlier=[(other,drawn_angles[other]) for other in drawn_angles if other!=oid and angle_colors.get(other)==color]
            if earlier and abs(earlier[0][1]-drawn)>ANGLE_TOLERANCE:errors.append('ANGLE_COLOR_GROUP_MISMATCH:'+earlier[0][0]+'&'+oid+':'+color+':%.3f!=%.3f'%(earlier[0][1],drawn))
        observations.append({'id':oid,'type':'ANGLE','drawnDegrees':drawn,'pointsDegrees':expected,'arcs':len(arcs),'style':style})
        if row.get('noLabel') is not True and row.get('label') is not None and row.get('labelKind','DEGREE')=='DEGREE' and not row.get('unit'):degree_label_check(oid+'-label',str(row['label']))
        # (P-B) This observer's own reading: a MATH label that is exactly the letters of the angle's three points (every point under its own single capital, no display name) is the angle's name, so the
        # angle sign (MathJax 2220) must be the first glyph drawn: ABC without it reads as a segment or a triangle, not an angle.
        if row.get('noLabel') is not True and row.get('labelKind')=='MATH' and not row.get('unit') and isinstance(row.get('label'),str) and isinstance(row.get('refs'),list) and len(row['refs'])==3:
            shown=p.get('pointNames') or {}
            letters=[str(r) for r in row['refs']]
            if all(re.fullmatch('[A-Z]',r) and r not in shown for r in letters) and row['label'].strip() in (''.join(letters),''.join(reversed(letters))):
                name_codes=glyph_codes(elements[oid+'-label']) if elements.get(oid+'-label') is not None else []
                if not name_codes or name_codes[0]!='2220':errors.append('ANGLE_NAME_SIGN_MISSING:'+oid)
        if row.get('noLabel') is not True and (row.get('label') is not None or row.get('value') is not None):
            box=label_clear(oid+'-label')
            if box is not None:
                centre_model=inverse(box[0]+box[2]/2,box[1]+box[3]/2)
                # inside the angle: seen from the vertex, the label centre lies within the swept wedge, counted from the first ray in the sweep's direction
                offset=((direction_degrees(sub(centre_model,v))-direction_degrees(sub(a,v)))*(1 if signed>0 else -1))%360.0
                inside=0.0<offset<abs(signed)
                def on_arc(q):
                    # the leader starts ON one of the angle's own arcs: at an arc's radius AND within its sweep (an end of the arc, where it meets a ray, counts)
                    d=sub(inverse(*q),v)
                    if not any(abs(norm(d)-r)*sx<=1.5 for r in radii):return False
                    along=((direction_degrees(d)-direction_degrees(sub(a,v)))*(1 if signed>0 else -1))%360.0
                    if along>360.0-ANGLE_LEADER_END_TOLERANCE:along-=360.0
                    return -ANGLE_LEADER_END_TOLERANCE<=along<=abs(signed)+ANGLE_LEADER_END_TOLERANCE
                if row.get('angleDimension') is not None:
                    # (G11) the label says what the plan's text says (read back glyph by glyph)
                    node=elements.get(oid+'-label');codes_here=glyph_codes(node) if node is not None else []
                    label_text=str(row.get('label',''));expect=None
                    if row.get('labelKind','DEGREE')=='DEGREE':expect=[{format(ord(ch),'X')} for ch in label_text]+[{'2218'}]
                    elif re.fullmatch(r'[A-Za-z0-9 ()+=<>.-]+',label_text):expect=math_label_codes(label_text)
                    if not codes_here or (expect is not None and (len(codes_here)!=len(expect) or any(code not in allowed for code,allowed in zip(codes_here,expect)))):errors.append('CALLOUT_ANGLE_DIMENSION_LABEL_MISMATCH:'+oid)
                has_leader=oid+'-label' in leaders
                if has_leader:
                    leader_ok(oid+'-label',box,on_arc)
                    # a leader never crosses a drawn stroke (its own arcs excepted, and a ray it starts on)
                    leader=leaders[oid+'-label'];la=(float(leader.get('x1')),float(leader.get('y1')));lb=(float(leader.get('x2')),float(leader.get('y2')))
                    own_arcs={n.get('id') for n in arcs}
                    crossed=[sid for sid,pts in strokes if sid not in own_arcs and any(properly_cross(la,lb,p,q) for p,q in zip(pts,pts[1:]))]
                    # (FC) the engine's last resort (data-leader-crossing="1") may cross at most ANGLE_LEADER_MAX_CROSSINGS thin strokes, never one of the angle's own two rays; every other leader crosses nothing
                    if leader.get('data-leader-crossing')=='1' and len(crossed)<=ANGLE_LEADER_MAX_CROSSINGS:
                        vx,vy=forward(v);ray_angles=[direction_degrees((forward(q)[0]-vx,forward(q)[1]-vy)) for q in (a,c)]
                        def own_ray(pts):
                            if len(pts)!=2:return False
                            ends=[(p,q) for p,q in (pts,pts[::-1]) if math.hypot(p[0]-vx,p[1]-vy)<=1.5]
                            return bool(ends) and any(abs(wrap180(direction_degrees((ends[0][1][0]-vx,ends[0][1][1]-vy))-angle))<=1.0 for angle in ray_angles)
                        crossed=[sid for sid in crossed if own_ray(dict(strokes)[sid])]
                    errors.extend('ANGLE_LABEL_LEADER_CROSSES:'+oid+':'+str(sid) for sid in crossed)
                if row.get('labelPlacement')=='LEADER':
                    # labelPlacement LEADER: a visible leader from the angle's own arc, and the whole label outside the wedge the angle sweeps
                    if not has_leader:errors.append('ANGLE_LABEL_LEADER_MISSING:'+oid)
                    def in_wedge(q):
                        d=sub(inverse(*q),v)
                        if norm(d)<=1e-12:return True
                        along=((direction_degrees(d)-direction_degrees(sub(a,v)))*(1 if signed>0 else -1))%360.0
                        return along<=abs(signed)+ANGLE_LEADER_END_TOLERANCE or along>=360.0-ANGLE_LEADER_END_TOLERANCE
                    if any(in_wedge(q) for q in ((box[0]+box[2]/2,box[1]+box[3]/2),(box[0],box[1]),(box[0]+box[2],box[1]),(box[0],box[1]+box[3]),(box[0]+box[2],box[1]+box[3]))):errors.append('ANGLE_LABEL_NOT_OUTSIDE_ANGLE:'+oid)
                elif not inside and not has_leader:errors.append('ANGLE_LABEL_NOT_IN_ANGLE:'+oid)
                elif inside and not has_leader and norm(sub(centre_model,v))*sx<=max(radii)*sx-1:errors.append('ANGLE_LABEL_INSIDE_ARC:'+oid)
                elif inside and not has_leader:
                    vx,vy=forward(v)   # the vertex in svg px; the distance to the label box's nearest point
                    far=math.hypot(max(box[0]-vx,0,vx-(box[0]+box[2])),max(box[1]-vy,0,vy-(box[1]+box[3])))
                    if far>ANGLE_LABEL_MAX_DISTANCE_PX+0.5:
                        errors.append('ANGLE_LABEL_TOO_FAR:'+oid);violation_degrees['ANGLE_LABEL_TOO_FAR:'+oid]={'kind':'distance','d':(far-ANGLE_LABEL_MAX_DISTANCE_PX)/max(1.0,box[3]),'distancePx':far,'limitPx':ANGLE_LABEL_MAX_DISTANCE_PX}
    # angles[].over (E32): the whole angle encloses each listed angle at the same vertex (rays inside its wedge, a smaller angle) and its outermost arc lies outside theirs
    over_of={row['id']:set(row.get('over') or ()) for row in marks.get('angles',[]) if isinstance(row,dict) and row.get('over')}
    for row in marks.get('angles',[]):
        if not row.get('over') or row['id'] not in angle_geometry:continue
        oid=row['id'];refs=row['refs'];va=peer_point(refs[1]);mine_first=direction_degrees(sub(peer_point(refs[0]),va))
        mine_sweep=((direction_degrees(sub(peer_point(refs[2]),va))-mine_first+180.0)%360.0)-180.0
        def offset_of(q):return ((direction_degrees(sub(q,va))-mine_first)*(1 if mine_sweep>0 else -1))%360.0
        for child_id in row['over']:
            child=next((r for r in marks.get('angles',[]) if r.get('id')==child_id),None)
            if child is None or child['refs'][1]!=refs[1] or child_id not in angle_geometry:errors.append('ANGLE_OVER_NOT_ENCLOSED:'+oid+':'+str(child_id));continue
            rays=[offset_of(peer_point(child['refs'][0])),offset_of(peer_point(child['refs'][2]))]
            tol=ANGLE_TOLERANCE
            if not all(r<=abs(mine_sweep)+tol or r>=360.0-tol for r in rays) or angle_between(peer_point(child['refs'][0]),va,peer_point(child['refs'][2]))>=angle_between(peer_point(refs[0]),va,peer_point(refs[2]))-1e-6:errors.append('ANGLE_OVER_NOT_ENCLOSED:'+oid+':'+child_id)
            if angle_geometry[oid][3]*sx<=angle_geometry[child_id][3]*sx+2.0:errors.append('ANGLE_OVER_RING_MISMATCH:'+oid+':'+child_id)
    # a label never stands inside another angle mark's sector (the wedge up to that mark's outermost arc): it would read as that angle's value
    for row in marks.get('angles',[]):
        oid=row['id'];box=label_boxes.get(oid+'-label')
        if oid not in angle_geometry or box is None or row.get('noLabel') is True:continue
        centre=inverse(box[0]+box[2]/2,box[1]+box[3]/2)
        for other,(vo,first_o,sweep_o,radius_o) in angle_geometry.items():
            if other==oid:continue
            if oid in over_of.get(other,()):continue       # an angle enclosed by that angle (a half under its whole) may stand inside it
            d=sub(centre,vo)
            if norm(d)*sx>radius_o*sx+2.0 or sweep_o==0:continue
            along=((direction_degrees(d)-first_o)*(1 if sweep_o>0 else -1))%360.0
            if along<=abs(sweep_o):errors.append('ANGLE_LABEL_IN_OTHER_ANGLE:'+oid+':'+other)
    groups={}
    for row in marks.get('angles',[]):
        if row.get('equalGroup') is not None and row['id'] in drawn_angles:groups.setdefault(row['equalGroup'],[]).append(row)
    for group,rows in groups.items():
        values=[drawn_angles[r['id']] for r in rows]
        if max(values)-min(values)>ANGLE_TOLERANCE:errors.append('ANGLE_EQUAL_MARK_MISMATCH:group'+str(group))
        if len({r.get('arcs',1) for r in rows})!=1:errors.append('ANGLE_EQUAL_MARK_ARC_COUNT:group'+str(group))

    def audit_equal_bracket(oid,sid,chain,bracket_nodes,ticks):
        """The bracket of a straight path (E32): a line beside the path, two perpendicular end caps, and the equal ticks centred on the bracket's middle; it crosses no stroke."""
        px=[forward(point) for point in chain];a,b=px[0],px[-1];length=norm(sub(b,a))
        if length<=1e-9:return
        d=((b[0]-a[0])/length,(b[1]-a[1])/length)
        if any(abs((q[0]-a[0])*d[1]-(q[1]-a[1])*d[0])>EQUAL_BRACKET_STRAIGHT_PX+0.05 for q in px):errors.append('EQUAL_MARK_BRACKET_NOT_STRAIGHT:'+oid+':'+sid);return
        parts={}
        for node in bracket_nodes:parts.setdefault(node.get('data-mark-part'),[]).append(node)
        if sorted(parts)!=['cap-from','cap-to','line'] or any(len(v)!=1 for v in parts.values()):errors.append('EQUAL_MARK_BRACKET_PARTS:'+oid+':'+sid);return
        def ends_of(node):return [(float(node.get('x1')),float(node.get('y1'))),(float(node.get('x2')),float(node.get('y2')))]
        def same(p,q):return norm(sub(p,q))<=EQUAL_BRACKET_POSITION_TOLERANCE_PX
        line=ends_of(parts['line'][0]);found=None
        for n in ((-d[1],d[0]),(d[1],-d[0])):
            pa=(a[0]+n[0]*EQUAL_BRACKET_OFFSET_PX,a[1]+n[1]*EQUAL_BRACKET_OFFSET_PX);pb=(b[0]+n[0]*EQUAL_BRACKET_OFFSET_PX,b[1]+n[1]*EQUAL_BRACKET_OFFSET_PX)
            if same(line[0],pa) and same(line[1],pb):found=(n,pa,pb);break
        if found is None:errors.append('EQUAL_MARK_BRACKET_MISMATCH:'+oid+':'+sid+':line');return
        n,pa,pb=found
        for part,base_point in (('cap-from',pa),('cap-to',pb)):
            cap=ends_of(parts[part][0]);want=[(base_point[0]-n[0]*EQUAL_BRACKET_CAP_HALF_PX,base_point[1]-n[1]*EQUAL_BRACKET_CAP_HALF_PX),(base_point[0]+n[0]*EQUAL_BRACKET_CAP_HALF_PX,base_point[1]+n[1]*EQUAL_BRACKET_CAP_HALF_PX)]
            if not ((same(cap[0],want[0]) and same(cap[1],want[1])) or (same(cap[0],want[1]) and same(cap[1],want[0]))):errors.append('EQUAL_MARK_BRACKET_MISMATCH:'+oid+':'+sid+':'+part)
        middle=((pa[0]+pb[0])/2,(pa[1]+pb[1])/2);centres=[]
        for tick in ticks:
            t0=(float(tick.get('x1')),float(tick.get('y1')));t1=(float(tick.get('x2')),float(tick.get('y2')));centre=((t0[0]+t1[0])/2,(t0[1]+t1[1])/2);vec=sub(t1,t0)
            if abs(norm(vec)-TICK_LENGTH_PX)>0.05:errors.append('EQUAL_MARK_TICK_SIZE:'+oid+':'+sid)
            if abs(abs(d[0]*vec[0]+d[1]*vec[1])/norm(vec))>math.sin(math.radians(PERP_TOLERANCE)):errors.append('EQUAL_MARK_NOT_PERPENDICULAR:'+oid+':'+sid)
            if point_segment_distance(centre,pa,pb)>EQUAL_BRACKET_POSITION_TOLERANCE_PX:errors.append('EQUAL_MARK_NOT_ON_SEGMENT:'+oid+':'+sid)
            centres.append(centre)
        if centres and norm(sub((sum(c[0] for c in centres)/len(centres),sum(c[1] for c in centres)/len(centres)),middle))>EQUAL_PATH_MIDDLE_TOLERANCE_PX:errors.append('EQUAL_MARK_PATH_NOT_AT_MIDDLE:'+oid+':'+sid)
        mine_ids={node.get('id') for node in [*bracket_nodes,*ticks]}
        for other_id,pts in strokes:
            if other_id in mine_ids:continue
            for c0,c1 in ((pa,pb),*[ends_of(parts[part][0]) for part in ('cap-from','cap-to')]):
                if any(properly_cross(c0,c1,q0,q1) for q0,q1 in zip(pts,pts[1:])):errors.append('EQUAL_MARK_BRACKET_CROSSES:'+oid+':'+str(other_id));break

    # ---- equal-length ticks and parallel arrows
    for field,kind in (('equalLengths','equal'),('parallels','parallel')):
        for row in marks.get(field,[]):
            oid=row['id'];items=by_mark.get((kind,oid),[]);drawn=[];path_lengths={}
            for entry in (row.get('segments') if row.get('segments') is not None else row.get('lines',[])):
                if isinstance(entry,dict):
                    # E32: one mark for a whole path {"path":[ids]}: the pieces drawn end to end; the ticks stand on the path (on the piece they fall on), clear of its inner joints
                    path_ids=entry.get('path') or [];sid=path_ids[0] if path_ids else '?'
                    pieces=[drawn_segment(pid) for pid in path_ids]
                    if not path_ids or any(piece is None for piece in pieces):continue
                    chain=path_chain(pieces)
                    if chain is None:errors.append('EQUAL_MARK_PATH_NOT_CONNECTED:'+oid+':'+sid);continue
                    path_lengths[sid]=sum(norm(sub(b,a)) for a,b in zip(chain,chain[1:]))
                    mine=[n for n in items if n.get('data-mark-segment')==sid]
                    if len(mine)!=row['count']:errors.append('EQUAL_MARK_MISSING:'+oid+':'+sid);continue
                    brackets=[n for n in by_mark.get(('equal-bracket',oid),[]) if n.get('data-mark-segment')==sid]
                    path_mark=row.get('pathMark','AUTO')
                    if path_mark not in ('AUTO','TICK','BRACKET'):errors.append('EQUAL_MARK_PATH_MARK_INVALID:'+oid);continue
                    if brackets and path_mark=='TICK':errors.append('EQUAL_MARK_PATH_BRACKET_UNEXPECTED:'+oid+':'+sid);continue
                    if not brackets and path_mark=='BRACKET':errors.append('EQUAL_MARK_PATH_NEEDS_BRACKET:'+oid+':'+sid);continue
                    if brackets:
                        # the middle of the path is near an inner joint, so the whole path wears a thin bracket (a straight path only) with the ticks at the bracket's middle
                        audit_equal_bracket(oid,sid,chain,brackets,mine)
                        continue
                    positions=[]
                    for n in mine:
                        t0,t1=line_model(n);centre=((t0[0]+t1[0])/2,(t0[1]+t1[1])/2);vec=sub(t1,t0)
                        if abs(norm(vec)*sx-TICK_LENGTH_PX)>0.05:errors.append('EQUAL_MARK_TICK_SIZE:'+oid+':'+sid)
                        nearest=min(zip(chain,chain[1:]),key=lambda pair:point_segment_distance(centre,*pair))
                        if point_segment_distance(centre,*nearest)*sx>0.01:errors.append('EQUAL_MARK_NOT_ON_SEGMENT:'+oid+':'+sid);continue
                        direction=sub(nearest[1],nearest[0])
                        if abs(abs(direction[0]*vec[0]+direction[1]*vec[1])/(norm(direction)*norm(vec)))>math.sin(math.radians(PERP_TOLERANCE)):errors.append('EQUAL_MARK_NOT_PERPENDICULAR:'+oid+':'+sid)
                        # clear of every inner joint (the point E of B-E-D) by the path-mark clearance
                        along_path=0.0
                        for a0,b0 in zip(chain,chain[1:]):
                            if (a0,b0)==nearest:along_path+=norm(sub(centre,a0));break
                            along_path+=norm(sub(b0,a0))
                        positions.append(along_path)
                        if not 0.15*path_lengths[sid]<=along_path<=0.85*path_lengths[sid]:errors.append('EQUAL_MARK_NOT_ON_SEGMENT:'+oid+':'+sid)
                        if any(norm(sub(centre,joint))*sx<EQUAL_PATH_CLEAR_PX-0.01 for joint in chain[1:-1]):errors.append('EQUAL_MARK_PATH_ON_JOINT:'+oid+':'+sid)
                    # the marks of a whole path stand at its middle (by length): the group's centre is half way along
                    if path_mark=='AUTO' and positions and abs(sum(positions)/len(positions)-0.5*path_lengths[sid])*sx>EQUAL_PATH_MIDDLE_TOLERANCE_PX:errors.append('EQUAL_MARK_PATH_NOT_AT_MIDDLE:'+oid+':'+sid)
                    continue
                sid=entry
                seg=drawn_segment(sid)
                if seg is None:continue
                drawn.append(seg);a,b=seg;length=norm(sub(b,a))
                mine=[n for n in items if n.get('data-mark-segment')==sid]
                if len(mine)!=row['count']:errors.append(('EQUAL_MARK_MISSING:' if kind=='equal' else 'PARALLEL_MARK_MISSING:')+oid+':'+sid);continue
                unit=((b[0]-a[0])/length,(b[1]-a[1])/length)
                for n in mine:
                    if kind=='equal' and row.get('markStyle')=='CIRCLE':
                        # markStyle CIRCLE (E32): open circles of 3.6 px radius centred on the segment, 9 px apart, centred on the segment's chosen spot
                        if tag(n)!='circle':errors.append('EQUAL_MARK_STYLE_MISMATCH:'+oid+':'+sid);continue
                        centre=inverse(float(n.get('cx')),float(n.get('cy')))
                        if abs(float(n.get('r'))-EQUAL_CIRCLE_RADIUS_PX)>0.05 or str(n.get('fill','none')).lower() not in ('none',''):errors.append('EQUAL_MARK_TICK_SIZE:'+oid+':'+sid)
                        across=abs((centre[0]-a[0])*unit[1]-(centre[1]-a[1])*unit[0]);along=(centre[0]-a[0])*unit[0]+(centre[1]-a[1])*unit[1]
                        if across*sx>0.01 or not 0.15*length<=along<=0.85*length:errors.append('EQUAL_MARK_NOT_ON_SEGMENT:'+oid+':'+sid)
                    elif kind=='equal':
                        if tag(n)!='line':errors.append('EQUAL_MARK_STYLE_MISMATCH:'+oid+':'+sid);continue
                        t0,t1=line_model(n);centre=((t0[0]+t1[0])/2,(t0[1]+t1[1])/2);vec=sub(t1,t0)
                        if abs(norm(vec)*sx-TICK_LENGTH_PX)>0.05:errors.append('EQUAL_MARK_TICK_SIZE:'+oid+':'+sid)
                        across=abs((centre[0]-a[0])*unit[1]-(centre[1]-a[1])*unit[0]);along=(centre[0]-a[0])*unit[0]+(centre[1]-a[1])*unit[1]
                        if across*sx>0.01 or not 0.15*length<=along<=0.85*length:errors.append('EQUAL_MARK_NOT_ON_SEGMENT:'+oid+':'+sid)
                        if abs(abs(unit[0]*vec[0]+unit[1]*vec[1])/norm(vec))>math.sin(math.radians(PERP_TOLERANCE)):errors.append('EQUAL_MARK_NOT_PERPENDICULAR:'+oid+':'+sid)
                    else:
                        pts=poly_model(n)
                        if len(pts)!=3:errors.append('PARALLEL_MARK_SHAPE:'+oid+':'+sid);continue
                        tip=pts[1];base=((pts[0][0]+pts[2][0])/2,(pts[0][1]+pts[2][1])/2);axis=sub(tip,base)
                        across=abs((tip[0]-a[0])*unit[1]-(tip[1]-a[1])*unit[0]);along=(tip[0]-a[0])*unit[0]+(tip[1]-a[1])*unit[1]
                        if across*sx>0.01 or not 0.15*length<=along<=0.85*length:errors.append('PARALLEL_MARK_NOT_ON_SEGMENT:'+oid+':'+sid)
                        if norm(axis)<=1e-12 or abs(axis[0]*unit[1]-axis[1]*unit[0])/norm(axis)>math.sin(math.radians(PERP_TOLERANCE)):errors.append('PARALLEL_MARK_ARROW_NOT_ALONG_SEGMENT:'+oid+':'+sid)
            if kind=='equal':
                lengths=[norm(sub(b,a)) for a,b in drawn]+list(path_lengths.values())
                peer_lengths=[]
                for entry in row['segments']:
                    ids=entry.get('path') if isinstance(entry,dict) else [entry]
                    total=0.0;complete=bool(ids)
                    for sid in ids or []:
                        seg=next((s for s in p.get('segments',[]) if s['id']==sid),None)
                        if seg:total+=norm(sub(peer_point(seg['refs'][1]),peer_point(seg['refs'][0])))
                        else:complete=False
                    if complete:peer_lengths.append(total)
                for group in (lengths,peer_lengths):
                    if group and any(abs(l-group[0])>LENGTH_RELATIVE*max(1.0,group[0]) for l in group):errors.append('EQUAL_MARK_LENGTH_MISMATCH:'+oid);break
                observations.append({'id':oid,'type':'EQUAL','lengths':lengths})
            else:
                units=[((b[0]-a[0])/norm(sub(b,a)),(b[1]-a[1])/norm(sub(b,a))) for a,b in drawn]
                if any(abs(u[0]*units[0][1]-u[1]*units[0][0])>math.sin(math.radians(ANGLE_TOLERANCE)) for u in units):errors.append('PARALLEL_MARK_NOT_PARALLEL:'+oid)
                observations.append({'id':oid,'type':'PARALLEL','segments':row.get('segments') if row.get('segments') is not None else row.get('lines')})

    # ---- segment expression labels
    segment_lines={sid:drawn_segment(sid) for sid in {s['id'] for s in p.get('segments',[])}}
    common_rows=[{'id':r['id'],'ownerSegment':r.get('segment'),'text':r.get('text','공통'),'labelKind':'TEXT','labelAt':r.get('labelAt'),'labelWeight':r.get('labelWeight')} for r in marks.get('commonSides',[]) if isinstance(r,dict)]
    for row in [*marks.get('expressionLabels',[]),*common_rows]:
        oid=row['id'];box=label_clear(oid)
        own=segment_lines.get(row['ownerSegment'])
        if box is None or own is None:continue
        centre=(box[0]+box[2]/2,box[1]+box[3]/2);centre_model=inverse(*centre)
        def distance_to(sid):
            seg=segment_lines.get(sid);return point_segment_distance(centre_model,*seg) if seg else math.inf
        mine=distance_to(row['ownerSegment'])
        def anchored(q):
            qm=inverse(*q);return point_segment_distance(qm,*own)*sx<=1.0
        if leader_ok(oid,box,anchored):pass
        elif any(distance_to(sid)+1e-9<mine+(NEAREST_OWNER_MARGIN_PX/sx if row.get('ownership')=='NEAREST' else 0.0) for sid in segment_lines if sid!=row['ownerSegment']):errors.append('SEGMENT_LABEL_AMBIGUOUS_OWNER:'+oid)
        label_content(oid,row.get('labelKind','MATH'),row['text'],row.get('unit'),row.get('labelWeight'))
        if row.get('labelAt') is not None:
            # labelAt START / END: the label stands nearer the first / second end of its segment than the other end (its projection on the segment, 0 = first end, 1 = second)
            at=row['labelAt']
            if not (at in ('START','MID','END') or (isinstance(at,(int,float)) and not isinstance(at,bool) and 0<=at<=1)):errors.append('SEGMENT_LABEL_AT_INVALID:'+oid)
            else:
                label_site=inverse(*leader_endpoints(leaders[oid])[0]) if oid in leaders and leaders[oid].get('data-routed-label')=='1' else centre_model
                a,b=own;d=sub(b,a);fraction=((label_site[0]-a[0])*d[0]+(label_site[1]-a[1])*d[1])/(norm(d)**2)
                # a number 0..1 (E31): the label's centre stands within 0.4 of the segment's length from the stated fraction
                if (at=='START' and fraction>0.3) or (at=='END' and fraction<0.7) or (isinstance(at,(int,float)) and abs(fraction-at)>0.4):errors.append('SEGMENT_LABEL_NOT_AT_END:'+oid)
        observations.append({'id':oid,'type':'EXPRESSION_LABEL','ownerSegment':row['ownerSegment'],'distancePx':mine*sx,**({'labelKind':row['labelKind']} if row.get('labelKind') else {}),**({'unit':row['unit']} if row.get('unit') else {})})

    # ---- angle sums (E30): the equation of two angle marks at one vertex, re-derived here from the plan's own angle rows (values, vertex) and checked as a free math label
    angle_rows={r['id']:r for r in marks.get('angles',[]) if isinstance(r,dict) and 'id' in r}
    sum_rows=[]
    for row in marks.get('angleSums',[]):
        oid=row.get('id');ids=row.get('angles')
        if not (isinstance(ids,list) and len(ids)==2 and ids[0]!=ids[1] and all(i in angle_rows for i in ids)):errors.append('ANGLE_SUM_ANGLES_INVALID:'+str(oid));continue
        first,second=angle_rows[ids[0]],angle_rows[ids[1]]
        if first['refs'][1]!=second['refs'][1]:errors.append('ANGLE_SUM_VERTEX_MISMATCH:'+oid);continue
        if first.get('value') is None or second.get('value') is None:errors.append('ANGLE_SUM_NEEDS_VALUES:'+oid);continue
        total=float(first['value'])+float(second['value'])
        if row.get('label') is not None:
            try:stated=float(str(row['label']).rstrip('\u00b0'))
            except ValueError:stated=None
            if stated is None or abs(stated-total)>ANGLE_TOLERANCE:errors.append('ANGLE_SUM_MISMATCH:'+oid);continue
        number=lambda x:('%.6f'%x).rstrip('0').rstrip('.')
        sum_rows.append({'id':oid,'at':row.get('at',first['refs'][1]),'text':number(float(first['value']))+'\u00b0+'+number(float(second['value']))+'\u00b0='+number(total)+'\u00b0','labelKind':'MATH','anchor':row.get('anchor')})
    # ---- right angle expression labels (E30): beside the square mark inside the right angle, or on a leader from the square
    for row in p.get('rightAngles') or []:
        if row.get('label') is None:continue
        oid=row['id'];lid=oid+'-label';box=label_clear(lid)
        if box is None:continue
        a,v,c=[peer_point(r) for r in row['refs']];node=elements.get(lid)
        want=math_label_codes(str(row['label']));codes=glyph_codes(node) if node is not None else []
        if node is not None and node.get('data-text') is not None:errors.append('LABEL_KIND_MISMATCH:'+lid)
        elif len(codes)!=len(want) or any(code not in allowed for code,allowed in zip(codes,want)):errors.append('LABEL_TEXT_MISMATCH:'+lid)
        centre=inverse(box[0]+box[2]/2,box[1]+box[3]/2);ray_a=direction_degrees(sub(a,v));ray_c=direction_degrees(sub(c,v))
        spread=wrap180(ray_c-ray_a);offset=wrap180(direction_degrees(sub(centre,v))-ray_a)
        inside=(0<offset<spread) if spread>0 else (spread<offset<0)
        square=elements.get(oid)
        if square is not None and tag(square)=='polyline':
            raw=[float(x) for part in square.get('points','').split() for x in part.split(',')];outline=[(raw[i],raw[i+1]) for i in range(0,len(raw)-1,2)]
        else:outline=[]
        if lid in leaders:
            leader_ok(lid,box,lambda q:bool(outline) and min(point_segment_distance(q,s0,s1) for s0,s1 in zip(outline,outline[1:]))<=1.5)
        elif not inside:errors.append('RIGHT_ANGLE_LABEL_NOT_IN_ANGLE:'+oid)
        else:
            vx,vy=forward(v)
            far=math.hypot(max(box[0]-vx,0,vx-(box[0]+box[2])),max(box[1]-vy,0,vy-(box[1]+box[3])))
            if far>ANGLE_LABEL_MAX_DISTANCE_PX+0.5:
                errors.append('RIGHT_ANGLE_LABEL_TOO_FAR:'+oid);violation_degrees['RIGHT_ANGLE_LABEL_TOO_FAR:'+oid]={'kind':'distance','d':(far-ANGLE_LABEL_MAX_DISTANCE_PX)/max(1.0,box[3]),'distancePx':far,'limitPx':ANGLE_LABEL_MAX_DISTANCE_PX}
        observations.append({'id':oid,'type':'RIGHT_ANGLE_LABEL','label':row['label']})

    # ---- free text labels (E30): a plain Korean or math label at a stated source coordinate, or beside a point on a stated side
    for row in [*marks.get('textLabels',[]),*sum_rows]:
        oid=row.get('id');box=label_clear(oid)
        if box is None:continue
        at=row.get('at');text=str(row.get('text',''))
        if isinstance(at,str):target=forward(peer_point(at))
        elif isinstance(at,list) and len(at)==2 and all(isinstance(v,(int,float)) and not isinstance(v,bool) for v in at):target=forward((float(at[0]),float(at[1])))
        else:errors.append('TEXT_LABEL_AT_INVALID:'+oid);continue
        kind=row.get('labelKind') or ('TEXT' if TEXT_LABEL_HANGUL.search(text) else 'MATH')
        anchor=row.get('anchor') if row.get('anchor') is not None else ('CENTER' if not isinstance(at,str) else None)
        if anchor is not None and anchor not in TEXT_LABEL_ANCHORS:errors.append('TEXT_LABEL_ANCHOR_INVALID:'+oid);continue
        label_content(oid,kind,text,None,row.get('labelWeight'))
        node=elements.get(oid)
        if kind=='MATH' and node is not None and 'vec(' not in text:   # a vector name draws arrow accents: label_content has read its TeX back instead
            want=math_label_codes(text);codes=glyph_codes(node)
            if len(codes)!=len(want) or any(code not in allowed for code,allowed in zip(codes,want)):errors.append('LABEL_TEXT_MISMATCH:'+oid)
        cx,cy=box[0]+box[2]/2,box[1]+box[3]/2;ax,ay=target
        if isinstance(at,str) and leader_ok(oid,box,lambda q:math.dist(q,target)<=1.0):
            if leaders[oid].get('data-owner')!=at:errors.append('MARK_LEADER_NOT_ON_OWNER:'+oid)
        elif anchor=='CENTER':
            if math.hypot(cx-ax,cy-ay)>TEXT_LABEL_CENTER_SLACK_PX:errors.append('TEXT_LABEL_NOT_AT_PLACE:'+oid)
        else:
            gap=math.hypot(max(box[0]-ax,0,ax-(box[0]+box[2])),max(box[1]-ay,0,ay-(box[1]+box[3])))
            if gap>TEXT_LABEL_MAX_GAP_PX:errors.append('TEXT_LABEL_TOO_FAR:'+oid)
            if anchor is not None:
                dx=1 if 'E' in anchor else -1 if 'W' in anchor else 0;dy=1 if 'S' in anchor else -1 if 'N' in anchor else 0
                if (dx>0 and box[0]<ax-0.5) or (dx<0 and box[0]+box[2]>ax+0.5) or (dy>0 and box[1]<ay-0.5) or (dy<0 and box[1]+box[3]>ay+0.5):errors.append('TEXT_LABEL_NOT_ON_SIDE:'+oid)
                if (dx==0 and abs(cx-ax)>1.0) or (dy==0 and abs(cy-ay)>1.0):errors.append('TEXT_LABEL_NOT_ON_SIDE:'+oid)
        observations.append({'id':oid,'type':'TEXT_LABEL','labelKind':kind,'anchor':anchor,'distancePx':math.hypot(cx-ax,cy-ay)})

    # ---- quadrants (E31): the tinted rectangle of a coordinate quadrant and its Korean name, read back from the final XML. The window edge a quadrant reaches is the end of the drawn
    # axis on that side (the axes are drawn across the whole window), the origin the transform's own; the name is plain text, inside its quadrant and clear of every stroke.
    quadrant_rows=[row for row in marks.get('quadrants',[]) if isinstance(row,dict)]
    if quadrant_rows:
        axis_ends={}
        for axis_id in ('x-axis','y-axis'):
            n=elements.get(axis_id)
            if n is not None and tag(n)=='line':axis_ends[axis_id]=((float(n.get('x1')),float(n.get('y1'))),(float(n.get('x2')),float(n.get('y2'))))
        QUADRANT_TONES={'LIGHT':'#e4e7ec','MEDIUM':'#c7ccd5'}
        for row in quadrant_rows:
            oid=row.get('id');number=row.get('quadrant')
            if number not in (1,2,3,4):errors.append('QUADRANT_INVALID:'+str(oid));continue
            if len(axis_ends)!=2:errors.append('QUADRANT_AXES_MISSING:'+str(oid));continue
            xs=sorted(p[0] for p in axis_ends['x-axis']);ys=sorted(p[1] for p in axis_ends['y-axis'])
            edge_x=xs[1] if number in (1,4) else xs[0];edge_y=ys[0] if number in (1,2) else ys[1]
            rect=[(ox,oy),(edge_x,oy),(edge_x,edge_y),(ox,edge_y)]
            inside=lambda q:min(ox,edge_x)-0.5<=q[0]<=max(ox,edge_x)+0.5 and min(oy,edge_y)-0.5<=q[1]<=max(oy,edge_y)+0.5
            fill=elements.get(oid+'-fill') if row.get('fill') else None
            if row.get('fill'):
                if fill is None or tag(fill)!='polygon':errors.append('QUADRANT_FILL_MISSING:'+str(oid))
                else:
                    pts=[tuple(float(v) for v in pair.split(',')) for pair in fill.get('points','').split()]
                    if len(pts)!=4 or any(not any(math.hypot(a[0]-b[0],a[1]-b[1])<=0.05 for b in pts) for a in rect):errors.append('QUADRANT_FILL_MISMATCH:'+str(oid))
                    if str(fill.get('fill','')).lower()!=QUADRANT_TONES.get(row['fill']):errors.append('QUADRANT_FILL_TONE_MISMATCH:'+str(oid))
                    if fill.get('data-role')!='region':errors.append('QUADRANT_FILL_NOT_A_REGION:'+str(oid))
                    if stroke_before(fill):errors.append('QUADRANT_FILL_COVERS_STROKE:'+str(oid))
            elif elements.get(str(oid)+'-fill') is not None:errors.append('QUADRANT_FILL_UNDECLARED:'+str(oid))
            if row.get('label') is not None:
                lid=str(oid)+'-label';box=label_clear(lid)
                if box is not None:
                    label_content(lid,'TEXT',row['label'],None)
                    if not all(inside(q) for q in ((box[0],box[1]),(box[0]+box[2],box[1]),(box[0],box[1]+box[3]),(box[0]+box[2],box[1]+box[3]))):errors.append('QUADRANT_LABEL_OUTSIDE:'+str(oid))
                    observations.append({'id':lid,'type':'QUADRANT_LABEL','quadrant':number})
            elif elements.get(str(oid)+'-label') is not None:errors.append('QUADRANT_LABEL_UNDECLARED:'+str(oid))
            observations.append({'id':oid,'type':'QUADRANT','quadrant':number,'fill':row.get('fill')})

    # ---- dimension lines: the bar, arrows or brace between two displayed points, every part recomputed from the peer points, the label on the outer side
    dimension_lines={}   # id -> the dimension's main polyline in svg px (its line, or the brace) for the label-ownership test
    dimension_rows=[row for row in marks.get('dimensions',[]) if isinstance(row,dict)]
    dimension_tiers=resolve_dimension_tiers(dimension_rows,peer_point)
    dimension_inline=set()
    split_curves={}       # actual disjoint polylines; never bridge the label for ownership/crossing checks
    requested_gaps={}     # id -> effective placement for the observation and label audit
    arc_stroke_ids={n.get('id') for n in root.iter() if n.get('data-role') in ('circularArc','circle') and n.get('id')}
    for row in dimension_rows:
        oid=row['id'];tol=DIM_POSITION_TOLERANCE_PX
        a=forward(peer_point(row['from']));b=forward(peer_point(row['to']));length=norm(sub(b,a))
        if length<=1e-9:errors.append('DIMENSION_POINTS_COINCIDE:'+oid);continue
        side=row.get('side')
        if side not in DIM_SIDE_VECTORS:errors.append('DIMENSION_SIDE_INVALID:'+oid);continue
        d=((b[0]-a[0])/length,(b[1]-a[1])/length);want=DIM_SIDE_VECTORS[side]
        n=max(((-d[1],d[0]),(d[1],-d[0])),key=lambda v:v[0]*want[0]+v[1]*want[1])
        if n[0]*want[0]+n[1]*want[1]<DIM_SIDE_MIN_DOT:errors.append('DIMENSION_SIDE_AMBIGUOUS:'+oid);continue
        style=row.get('style','BAR');offset=dimension_tiers.get(oid) if row.get('offset')=='AUTO' else row.get('offset',1)
        if isinstance(offset,bool) or not isinstance(offset,int) or not 1<=offset<=DIM_MAX_TIER:errors.append('DIMENSION_OFFSET_INVALID:'+oid);continue
        if style not in ('BAR','ARROW','BRACE','INLINE','CURVE'):errors.append('DIMENSION_STYLE_INVALID:'+oid);continue
        extension=row.get('extension','FULL')
        if extension not in ('FULL','NONE'):errors.append('DIMENSION_EXTENSION_INVALID:'+oid);continue
        if row.get('offsetPx') is not None and not DIM_OFFSET_PX_RANGE[0]<=float(row['offsetPx'])<=DIM_OFFSET_PX_RANGE[1]:errors.append('DIMENSION_OFFSET_PX_INVALID:'+oid);continue
        if row.get('value') is not None:
            drawn_length=norm(sub(peer_point(row['to']),peer_point(row['from'])))
            if abs(drawn_length-float(row['value']))>1e-6*max(1.0,float(row['value'])):errors.append('DIMENSION_FACT_MISMATCH:'+oid+':declared=%s:drawn=%.6f'%(row['value'],drawn_length))
        dist=dimension_distance(row,style,offset)
        if style=='CURVE':dist=dimension_curve_sagitta(dist,length)
        frame=lambda q:((q[0]-a[0])*d[0]+(q[1]-a[1])*d[1],(q[0]-a[0])*n[0]+(q[1]-a[1])*n[1])   # (along p->q, across toward the declared side) of an svg point
        parts={}
        for node in by_mark.get(('dimension',oid),[]):parts.setdefault(node.get('data-mark-part'),[]).append(node)
        placement=row.get('labelPlacement','OUTSIDE')
        if 'labelPlacement' in row and (style!='CURVE' or placement not in ('CENTER_GAP','OUTSIDE')):
            errors.append('DIMENSION_LABEL_PLACEMENT_INVALID:'+oid);continue
        split=False
        if placement=='CENTER_GAP':
            label_box=label_boxes.get(oid+'-label')
            if label_box is None:
                errors.append('MARK_LABEL_MISSING:'+oid+'-label');continue
            if elements[oid+'-label'].get('data-owner')!=oid:errors.append('DIMENSION_LABEL_OWNER_MISMATCH:'+oid)
            # The curved indicator ends 5 screen units before each chord end along the circle.
            # Compute available space independently from the peer endpoints, not from observed marks.
            radius=(length*length/4+dist*dist)/(2*dist)
            half_angle=2*math.atan2(2*dist,length)
            half_reach=radius*math.sin(half_angle-min(5/radius,half_angle/2))
            half_gap=(abs(d[0])*label_box[2]+abs(d[1])*label_box[3])/2+10.0
            split=half_reach-half_gap>=10.0-1e-7
            requested_gaps[oid]='CENTER_GAP' if split else 'OUTSIDE_SHORT'
        wanted=['curve-from','curve-to'] if split else ['curve'] if style=='CURVE' else ['brace'] if style=='BRACE' else ['arrow-from','arrow-to'] if style=='INLINE' else (['ext-from','ext-to'] if extension!='NONE' else [])+['line']+(['tick-from','tick-to'] if style=='BAR' else ['arrow-from','arrow-to'])
        missing=[part for part in wanted if len(parts.get(part,[]))!=1]
        for part in missing:errors.append('DIMENSION_PART_MISSING:'+oid+':'+part)
        for part in parts:
            if part not in wanted:errors.append('DIMENSION_PART_UNEXPECTED:'+oid+':'+str(part))
        if missing:continue
        def line_ends(part):
            node=parts[part][0]
            if tag(node)!='line':errors.append('DIMENSION_PART_SHAPE:'+oid+':'+part);return None
            return [frame((float(node.get('x1')),float(node.get('y1')))),frame((float(node.get('x2')),float(node.get('y2'))))]
        def polygon_points(part):
            node=parts[part][0]
            if tag(node) not in ('polygon','polyline'):errors.append('DIMENSION_PART_SHAPE:'+oid+':'+part);return None
            raw=[float(v) for chunk in node.get('points','').split() for v in chunk.split(',')]
            return [(raw[i],raw[i+1]) for i in range(0,len(raw)-1,2)]
        def near(x,y):return abs(x-y)<=tol
        if style=='BRACE':
            points=polygon_points('brace')
            if points is not None:
                expected=brace_expected(length,dist);observed=[frame(q) for q in points]
                if any(across<-tol for _a,across in observed):errors.append('DIMENSION_SIDE_MISMATCH:'+oid)
                elif len(observed)!=len(expected) or any(not near(o[0],e[0]) or not near(o[1],e[1]) for o,e in zip(observed,expected)):errors.append('DIMENSION_BRACE_MISMATCH:'+oid)
                dimension_lines[oid]=points
        elif style=='CURVE':
            # a length curve: every sample on the declared side, its top at the bulge over the middle, all on the one circle through the two points
            # with that bulge, both ends a little short of the points, the stroke dashed
            if split:
                arms=[polygon_points(part) for part in wanted]
                if any(arm is None or len(arm)<2 for arm in arms):
                    errors.append('DIMENSION_GAP_ARM_MISSING:'+oid);continue
                observed_arms=[[frame(q) for q in arm] for arm in arms]
                first,last=observed_arms
                mid=length/2
                if abs(first[-1][0]-(mid-half_gap))>0.5 or abs(last[0][0]-(mid+half_gap))>0.5:
                    errors.append('DIMENSION_GAP_WIDTH_MISMATCH:'+oid)
                for part,arm in zip(wanted,observed_arms):
                    node=parts[part][0]
                    if (tag(node)!='polyline' or node.get('stroke-dasharray')!='5 4'
                        or node.get('fill')!='none' or node.get('mask') is not None):
                        errors.append('DIMENSION_GAP_ARM_STYLE:'+oid+':'+part)
                    if any(x[0]>=y[0] for x,y in zip(arm,arm[1:])):
                        errors.append('DIMENSION_GAP_ARM_ORDER:'+oid+':'+part)
                    if arm[-1][0]-arm[0][0]<9.99:errors.append('DIMENSION_GAP_ARM_TOO_SHORT:'+oid+':'+part)
                    if any(y<0 or abs(math.hypot(x-mid,y-dist+radius)-radius)>DIM_CURVE_TOLERANCE_PX for x,y in arm):
                        errors.append('DIMENSION_CURVE_MISMATCH:'+oid)
                if not all(DIM_CURVE_GAP_RANGE[0]<=g<=DIM_CURVE_GAP_RANGE[1] for g in (math.hypot(*first[0]),math.hypot(last[-1][0]-length,last[-1][1]))):
                    errors.append('DIMENSION_END_MISMATCH:'+oid)
                split_curves[oid]=arms
                dimension_lines[oid]=arms[0]
                points=None
            else:
                points=polygon_points('curve')
            if points is not None:
                observed=[frame(q) for q in points];radius=(length*length/4+dist*dist)/(2*dist);centre=(length/2,dist-radius);ctol=DIM_CURVE_TOLERANCE_PX
                if len(observed)<3 or any(across<-ctol for _a,across in observed):errors.append('DIMENSION_SIDE_MISMATCH:'+oid)
                elif abs(max(across for _a,across in observed)-dist)>ctol:errors.append('DIMENSION_OFFSET_MISMATCH:'+oid)
                elif any(abs(math.hypot(u-centre[0],v-centre[1])-radius)>ctol for u,v in observed):errors.append('DIMENSION_CURVE_MISMATCH:'+oid)
                elif not all(DIM_CURVE_GAP_RANGE[0]<=gap<=DIM_CURVE_GAP_RANGE[1] for gap in (math.hypot(observed[0][0],observed[0][1]),math.hypot(observed[-1][0]-length,observed[-1][1]))):errors.append('DIMENSION_END_MISMATCH:'+oid)
                if not parts['curve'][0].get('stroke-dasharray'):errors.append('DIMENSION_CURVE_NOT_DASHED:'+oid)
                dimension_lines[oid]=points
        elif style=='INLINE':
            # arrowheads inside the two points, tips on the segment, no line of its own: the segment itself stands for the dimension line
            dimension_inline.add(oid);dimension_lines[oid]=[a,b]
            for part,along,out in (('arrow-from',DIM_INLINE_TIP_INSET_PX,-1.0),('arrow-to',length-DIM_INLINE_TIP_INSET_PX,1.0)):
                points=polygon_points(part)
                if points is None:continue
                if len(points)!=3:errors.append('DIMENSION_ARROW_MISMATCH:'+oid+':'+part);continue
                tip,left,right=[frame(q) for q in points]
                ok=near(tip[0],along) and near(tip[1],0.0)
                ok=ok and near(left[0],along-out*DIM_ARROW_LENGTH_PX) and near(right[0],along-out*DIM_ARROW_LENGTH_PX)
                ok=ok and near(abs(left[1]-right[1]),2*DIM_ARROW_HALF_WIDTH_PX) and near((left[1]+right[1])/2,0.0)
                if not ok:errors.append('DIMENSION_ARROW_MISMATCH:'+oid+':'+part)
        else:
            ends=line_ends('line')
            if ends is not None:
                if any(across<-tol for _a,across in ends):errors.append('DIMENSION_SIDE_MISMATCH:'+oid)
                elif any(not near(across,dist) for _a,across in ends):errors.append('DIMENSION_OFFSET_MISMATCH:'+oid)
                elif not (near(ends[0][0],0.0) and near(ends[1][0],length)):errors.append('DIMENSION_END_MISMATCH:'+oid)
                node=parts['line'][0];dimension_lines[oid]=[(float(node.get('x1')),float(node.get('y1'))),(float(node.get('x2')),float(node.get('y2')))]
            reach=dist-DIM_BAR_TICK_HALF_PX if style=='BAR' else dist+DIM_ARROW_PAST_PX
            for part,along in (('ext-from',0.0),('ext-to',length)):
                if extension=='NONE':continue
                ext=line_ends(part)
                if ext is not None and not (near(ext[0][0],along) and near(ext[1][0],along) and near(ext[0][1],DIM_EXT_START_PX) and near(ext[1][1],reach)):errors.append('DIMENSION_EXTENSION_MISMATCH:'+oid+':'+part)
            if style=='BAR':
                for part,along in (('tick-from',0.0),('tick-to',length)):
                    tick=line_ends(part)
                    if tick is None:continue
                    low,high=sorted(t[1] for t in tick)
                    if not (near(tick[0][0],along) and near(tick[1][0],along) and near(low,dist-DIM_BAR_TICK_HALF_PX) and near(high,dist+DIM_BAR_TICK_HALF_PX)):errors.append('DIMENSION_TICK_MISMATCH:'+oid+':'+part)
            else:
                for part,along,out in (('arrow-from',0.0,-1.0),('arrow-to',length,1.0)):
                    points=polygon_points(part)
                    if points is None:continue
                    if len(points)!=3:errors.append('DIMENSION_ARROW_MISMATCH:'+oid+':'+part);continue
                    tip,left,right=[frame(q) for q in points]
                    ok=near(tip[0],along) and near(tip[1],dist)
                    ok=ok and near(left[0],along-out*DIM_ARROW_LENGTH_PX) and near(right[0],along-out*DIM_ARROW_LENGTH_PX)
                    ok=ok and near(abs(left[1]-right[1]),2*DIM_ARROW_HALF_WIDTH_PX) and near((left[1]+right[1])/2,dist)
                    if not ok:errors.append('DIMENSION_ARROW_MISMATCH:'+oid+':'+part)
        observations.append({'id':oid,'type':'DIMENSION','style':style,'side':side,'offset':offset,'lengthPx':length,'distancePx':dist,**({'labelPlacement':requested_gaps[oid]} if oid in requested_gaps else {})})
    for row in dimension_rows:
        oid=row['id']
        if oid not in dimension_lines:continue
        a=forward(peer_point(row['from']));b=forward(peer_point(row['to']));length=norm(sub(b,a));d=((b[0]-a[0])/length,(b[1]-a[1])/length)
        want=DIM_SIDE_VECTORS[row['side']];n=max(((-d[1],d[0]),(d[1],-d[0])),key=lambda v:v[0]*want[0]+v[1]*want[1])
        dist=dimension_distance(row,row.get('style','BAR'),dimension_tiers.get(oid) if row.get('offset')=='AUTO' else row.get('offset',1))
        if row.get('style')=='CURVE':dist=dimension_curve_sagitta(dist,length)
        frame=lambda q:((q[0]-a[0])*d[0]+(q[1]-a[1])*d[1],(q[0]-a[0])*n[0]+(q[1]-a[1])*n[1])
        box=label_clear(oid+'-label')
        if box is not None:
            corners=[(box[0],box[1]),(box[0]+box[2],box[1]),(box[0],box[1]+box[3]),(box[0]+box[2],box[1]+box[3])]
            along,_across=frame((box[0]+box[2]/2,box[1]+box[3]/2));near_edge=min(frame(q)[1] for q in corners)
            if oid in split_curves:
                if abs(along-length/2)>0.5 or abs(_across-dist)>0.5:errors.append('DIMENSION_LABEL_NOT_IN_GAP:'+oid)
            elif near_edge<dist-0.5:errors.append('DIMENSION_LABEL_NOT_OUTSIDE:'+oid)
            elif near_edge-dist>DIM_LABEL_MAX_GAP_PX:errors.append('DIMENSION_LABEL_TOO_FAR:'+oid)
            if abs(along-length/2)>DIM_LABEL_MAX_SLIDE*length:errors.append('DIMENSION_LABEL_OFF_CENTER:'+oid)
            mine=min(box_polyline_distance(box,part) for part in split_curves.get(oid,[dimension_lines[oid]]))
            for other,line in dimension_lines.items():
                if other!=oid and min(box_polyline_distance(box,part) for part in split_curves.get(other,[line]))+1e-9<mine:errors.append('DIMENSION_LABEL_AMBIGUOUS_OWNER:'+oid+':'+other)
        if 'boundaryLoop' in row:
            polygon=[forward(peer_point(pid)) for pid in row['boundaryLoop']]
            # Read each visible part, including extensions and tips. A split arc has no stroke through its label gap.
            paths=[]
            for node in by_mark.get(('dimension',oid),[]):
                if tag(node)=='line':
                    paths.append([(float(node.get('x1')),float(node.get('y1'))),(float(node.get('x2')),float(node.get('y2')))])
                elif tag(node) in ('polyline','polygon'):
                    path=[tuple(map(float,point.split(','))) for point in node.get('points','').split()]
                    paths.append(path+path[:1] if tag(node)=='polygon' else path)
            for code in exterior_violations(polygon,paths,box):errors.append(code+':'+oid)
        label,unit=dimension_label_parts(row)
        label_content(oid+'-label',row.get('labelKind','MATH'),label,unit,row.get('labelWeight'))
        # the dimension line itself (or the brace) never crosses a drawn stroke: its own parts and another dimension's extension lines excepted
        visible_parts=split_curves.get(oid,[dimension_lines[oid]])
        if oid in dimension_inline:continue      # an inline dimension has no line of its own: the segment it stands on is drawn anyway
        for sid,pts in strokes:
            sid=str(sid)
            if sid.startswith(oid+'-') or re.fullmatch(r'.+-ext-(?:from|to)',sid):continue
            if row.get('crossArcs') is True and sid in arc_stroke_ids:continue      # crossArcs: the dimension line may cross circular arcs
            if any(properly_cross(c,e,q0,q1) for line in visible_parts for c,e in zip(line,line[1:]) for q0,q1 in zip(pts,pts[1:])):errors.append('DIMENSION_CROSSES_STROKE:'+oid+':'+sid)

    # ---- path total-length labels: one label for a bent path (consecutive drawn segments), tied to the path by a visible leader that starts on it
    for row in marks.get('pathLabels',[]):
        oid=row['id'];ids=row.get('points') or []
        if len(ids)<3 or len(set(ids))!=len(ids):errors.append('PATH_LABEL_POINTS_INVALID:'+oid);continue
        if row.get('closed') is not None and row.get('closed') is not True:errors.append('PATH_LABEL_CLOSED_INVALID:'+oid)
        closed=row.get('closed') is True;ring_ids=ids+ids[:1] if closed else ids      # closed: a perimeter, the last point joins back to the first
        path=[forward(peer_point(pid)) for pid in ring_ids];owned=[]
        for a_id,b_id in zip(ring_ids,ring_ids[1:]):
            hit=next((s for s in p.get('segments',[]) if set(s.get('refs') or [])=={a_id,b_id}),None)
            if hit is None or drawn_segment(hit['id']) is None:errors.append('PATH_LABEL_SEGMENT_NOT_DRAWN:'+oid+':'+a_id+'-'+b_id)
            else:owned.append(hit['id'])
        total=sum(norm(sub(peer_point(b_id),peer_point(a_id))) for a_id,b_id in zip(ring_ids,ring_ids[1:]))
        if row.get('value') is not None and abs(total-float(row['value']))>1e-6*max(1.0,float(row['value'])):errors.append('PATH_LABEL_FACT_MISMATCH:'+oid+':declared=%s:drawn=%.6f'%(row['value'],total))
        box=label_clear(oid+'-label')
        if box is not None:
            node=leaders.get(oid+'-label')
            if node is None:errors.append('PATH_LABEL_LEADER_MISSING:'+oid)
            else:
                leader_ok(oid+'-label',box,lambda q:min(point_segment_distance(q,c,d) for c,d in zip(path,path[1:]))<=1.0)
                la=(float(node.get('x1')),float(node.get('y1')));lb=(float(node.get('x2')),float(node.get('y2')))
                # (G11) a leader of the engine's second round (every place of the first round failed) says so: the anchor may lie up to 0.26 of the path from the plan's, the side leans less
                fallback=node.get('data-path-label-fallback')=='1'
                if node.get('data-path-label-fallback') not in (None,'1'):errors.append('PATH_LABEL_FALLBACK_INVALID:'+oid)
                if fallback and (row.get('leader')=='NEVER' or closed):errors.append('PATH_LABEL_NO_ROOM:'+oid)
                anchor_tolerance=PATH_LABEL_FALLBACK_ANCHOR_TOLERANCE if fallback else PATH_LABEL_ANCHOR_TOLERANCE
                if fallback and not closed:
                    # (G11) a second-round leader never starts on a piece that already carries another length (a dimension between its ends, a segment label on it, another path label over it)
                    def pair_key(a,b):return tuple(sorted((a,b)))
                    pieces=[pair_key(a_id,b_id) for a_id,b_id in zip(ids,ids[1:])]
                    taken=set()
                    for d in marks.get('dimensions') or []:
                        if pair_key(d.get('from'),d.get('to')) in pieces:taken.add(pieces.index(pair_key(d.get('from'),d.get('to'))))
                    for e in marks.get('expressionLabels') or []:
                        for i,(a_id,b_id) in enumerate(zip(ids,ids[1:])):
                            seg=next((sg for sg in expanded if sg.get('id')==e.get('ownerSegment')),None)
                            if seg and pair_key(*seg['refs'])==pair_key(a_id,b_id):taken.add(i)
                    for other in marks.get('pathLabels') or []:
                        if other is row or other.get('id')==row.get('id'):continue
                        for a_id,b_id in zip(other.get('points') or [],(other.get('points') or [])[1:]):
                            if pair_key(a_id,b_id) in pieces:taken.add(pieces.index(pair_key(a_id,b_id)))
                    start_piece=min(range(len(path)-1),key=lambda i:point_segment_distance(la,path[i],path[i+1]))
                    if start_piece in taken:errors.append('PATH_LABEL_LEADER_ON_LABELED_PIECE:'+oid)
                side_min_cos=PATH_LABEL_FALLBACK_SIDE_MIN_COS if fallback else PATH_LABEL_SIDE_MIN_COS
                # anchor / side (E37): where along the path the leader starts, and on which side of the path (walking first point to last, as the page shows it: y down) the label stands
                if row.get('anchor') is not None:
                    wanted=path_anchor_fraction(row['anchor'])
                    if wanted is None or closed:errors.append('PATH_LABEL_ANCHOR_INVALID:'+oid)
                    else:
                        drawn,_=nearest_on_path(la,path)
                        if abs(drawn-wanted)>anchor_tolerance:errors.append('PATH_LABEL_ANCHOR_MISMATCH:'+oid+':wanted=%.3f:drawn=%.3f'%(wanted,drawn))
                if row.get('side') is not None:
                    if row['side'] not in ('LEFT','RIGHT') or closed:errors.append('PATH_LABEL_SIDE_INVALID:'+oid)
                    else:
                        _,(dx,dy)=nearest_on_path(la,path);normal=(dy,-dx) if row['side']=='LEFT' else (-dy,dx)
                        centre=(box[0]+box[2]/2-la[0],box[1]+box[3]/2-la[1])
                        if norm(centre)<=1e-9 or (centre[0]*normal[0]+centre[1]*normal[1])/norm(centre)<side_min_cos:errors.append('PATH_LABEL_SIDE_MISMATCH:'+oid)
                for sid,pts in strokes:
                    if closed and sid in ids:continue      # a perimeter leader may leave from a corner: that corner's own dot is where it starts
                    if any(properly_cross(la,lb,q0,q1) for q0,q1 in zip(pts,pts[1:])):errors.append(('PATH_LABEL_LEADER_CROSSES_SEGMENT:' if fallback else 'PATH_LABEL_LEADER_CROSSES:')+oid+':'+str(sid))
                if closed:
                    # a perimeter label stands outside the figure, its leader never enters it
                    ring=path[:-1]
                    def inside(q):
                        hit=False
                        for (ax,ay),(bx,by) in zip(ring,ring[1:]+ring[:1]):
                            if (ay>q[1])!=(by>q[1]) and q[0]<(bx-ax)*(q[1]-ay)/(by-ay)+ax:hit=not hit
                        return hit
                    if any(inside((box[0]+box[2]*i/4,box[1]+box[3]*j/2)) for i in range(5) for j in range(3)):errors.append('PATH_LABEL_NOT_OUTSIDE:'+oid)
                    span=norm(sub(lb,la))
                    if span>1e-9:
                        steps=max(2,int(span//4))
                        if any(inside((la[0]+(lb[0]-la[0])*k/steps,la[1]+(lb[1]-la[1])*k/steps)) for k in range(steps+1) if span*k/steps>=3.0):errors.append('PATH_LABEL_LEADER_ENTERS:'+oid)
        label,unit=dimension_label_parts(row)
        label_content(oid+'-label',row.get('labelKind','MATH'),label,unit,row.get('labelWeight'))
        observations.append({'id':oid,'type':'PATH_LABEL','points':ids,'lengthModel':total,'segments':owned,**({'closed':True} if closed else {})})

    # ---- highlighted circle arcs
    def arc_span(row):
        """(centre, radius, start direction in degrees, signed sweep in degrees) of a declared arc, from the peer points and the declared side only."""
        center=peer_point(row['center']);start=peer_point(row['from']);end=peer_point(row['to'])
        ccw=(direction_degrees(sub(end,center))-direction_degrees(sub(start,center)))%360.0
        side=row.get('side')
        counter=side=='CCW' or (side not in ('CW',) and (ccw<180.0)==((side or 'MINOR')=='MINOR'))
        return center,norm(sub(start,center)),direction_degrees(sub(start,center)),ccw if counter else -(360.0-ccw)
    def arc_gap(row,angle):
        """Degrees from a direction (seen from the arc's centre) to the arc's span: 0 inside it."""
        _c,_r,first,sweep=arc_span(row)
        offset=((angle-first)*(1 if sweep>0 else -1))%360.0
        return 0.0 if offset<=abs(sweep) else min(offset-abs(sweep),360.0-offset)
    def audit_arc_label(row):
        oid=row['id'];center,radius,_first,_sweep=arc_span(row)
        box=label_clear(oid+'-label')
        if box is None:return
        c=inverse(box[0]+box[2]/2,box[1]+box[3]/2)
        if row.get('labelPlacement')=='LEADER':
            # labelPlacement LEADER (E32): anywhere free (inside or outside the circle) on a leader that starts ON this arc (within its span), crossing no other stroke
            node=leaders.get(oid+'-label')
            if node is None:errors.append('ARC_LABEL_LEADER_MISSING:'+oid)
            else:
                def on_own_arc(q):
                    point=inverse(*q)
                    return abs(norm(sub(point,center))-radius)*sx<=1.5 and arc_gap(row,direction_degrees(sub(point,center)))<=ARC_LEADER_SPAN_SLACK_DEGREES
                leader_ok(oid+'-label',box,on_own_arc)
                la=(float(node.get('x1')),float(node.get('y1')));lb=(float(node.get('x2')),float(node.get('y2')))
                own={oid}|{n.get('id') for n in root.iter() if tag(n)=='circle' and n.get('data-role')=='circle' and abs(float(n.get('r'))-radius*sx)<=0.6 and norm(sub(inverse(float(n.get('cx')),float(n.get('cy'))),center))*sx<=0.6}
                for sid,pts in strokes:
                    if sid in own:continue
                    if any(properly_cross(la,lb,q0,q1) for q0,q1 in zip(pts,pts[1:])):errors.append('ARC_LABEL_LEADER_CROSSES:'+oid+':'+str(sid))
        else:
            if norm(sub(c,center))<=radius:errors.append('ARC_LABEL_INSIDE_CIRCLE:'+oid)
            if not leader_ok(oid+'-label',box,lambda q:abs(norm(sub(inverse(*q),center))-radius)*sx<=1.5):
                # no leader: the label must be nearer its own arc than another arc of the same circle
                angle=direction_degrees(sub(c,center));mine=arc_gap(row,angle)
                if any(other is not row and other.get('circle')==row.get('circle') and other.get('center')==row.get('center') and arc_gap(other,angle)+1e-9<mine for other in marks.get('arcs',[])):errors.append('ARC_LABEL_AMBIGUOUS_OWNER:'+oid)
        kind=row.get('labelKind','MATH' if row.get('unit') else 'DEGREE')
        if kind=='TEXT' or row.get('unit'):label_content(oid+'-label',kind,row['label'],row.get('unit'),row.get('labelWeight'))
        if kind=='DEGREE' and row.get('label') is not None:degree_label_check(oid+'-label',str(row['label']))
    arc_color_lengths={}     # (G13c) palette colour -> (arc id, arc length in model units): arcs of one colour are one relation and have one length
    for row in marks.get('arcs',[]):
        audit_arc_open_ends(row,root,elements,peer_point,forward,errors)
        oid=row['id'];nodes=by_mark.get(('arc',oid),[])
        if row.get('color') is not None and (row['color'] not in PALETTE_LINES or row.get('highlight',True) is False):errors.append('ARC_COLOR_INVALID:'+oid)
        if row.get('highlight',True) is not True and row.get('highlight') is not None:continue
        if len(nodes)!=1:errors.append('ARC_MARK_MISSING:'+oid);continue
        expected_dash='6 4' if row.get('dashed') is True else None
        if nodes[0].get('stroke-dasharray')!=expected_dash:errors.append('ARC_DASH_MISMATCH:'+oid)
        center=peer_point(row['center']);start=peer_point(row['from']);end=peer_point(row['to']);radius=norm(sub(start,center))
        if abs(norm(sub(end,center))-radius)>1e-6*max(1.0,radius):errors.append('ARC_ENDPOINT_NOT_ON_CIRCLE:'+row['to'])
        pts=poly_model(nodes[0])
        distances=[norm(sub(q,center)) for q in pts]
        if max(abs(d-radius) for d in distances)>1e-6*max(1.0,radius):errors.append('ARC_NOT_ON_CIRCLE:'+oid)
        first=wrap180(direction_degrees(sub(pts[0],center))-direction_degrees(sub(start,center)));last=wrap180(direction_degrees(sub(pts[-1],center))-direction_degrees(sub(end,center)))
        if abs(first)>RAY_TOLERANCE or abs(last)>RAY_TOLERANCE:errors.append('ARC_ENDPOINT_MISMATCH:'+oid)
        total=sum(wrap180(direction_degrees(sub(q1,center))-direction_degrees(sub(q0,center))) for q0,q1 in zip(pts,pts[1:]))
        ccw=(direction_degrees(sub(end,center))-direction_degrees(sub(start,center)))%360.0
        want={'CCW':ccw,'CW':360.0-ccw}.get(row.get('side'),None)
        if want is None:want=min(ccw,360.0-ccw) if row.get('side','MINOR')=='MINOR' else max(ccw,360.0-ccw)
        if abs(abs(total)-want)>ANGLE_TOLERANCE:errors.append('ARC_SIDE_MISMATCH:'+oid+':drawn=%.3f:expected=%.3f'%(abs(total),want))
        observations.append({'id':oid,'type':'ARC','drawnDegrees':abs(total),'radius':radius})
        # color (G13c): the arc is stroked in the palette line colour the plan names, and arcs of one colour have the same length
        if row.get('color') in PALETTE_LINES:
            if str(nodes[0].get('stroke') or '').lower()!=PALETTE_LINES[row['color']]:errors.append('ARC_COLOR_MISMATCH:'+oid)
            length=radius*math.radians(want)
            earlier=arc_color_lengths.setdefault(row['color'],(oid,length))
            if abs(earlier[1]-length)>LENGTH_RELATIVE*max(1.0,earlier[1]):errors.append('ARC_COLOR_GROUP_MISMATCH:'+earlier[0]+'&'+oid+':'+row['color'])
        if row.get('label') is not None:audit_arc_label(row)
    # a label on an arc that is only part of the drawn circle (highlight false) still stands beside its own arc
    for row in marks.get('arcs',[]):
        if row.get('highlight',True) is False and row.get('label') is not None:audit_arc_label(row)

    # ---- construction traces: thin solid compass arcs around the declared intersections
    for row in marks.get('traces',[]):
        oid=row['id'];nodes=by_mark.get(('trace',oid),[])
        center=peer_point(row['center'])
        radius_spec=row.get('radius') or {}
        if 'point' in radius_spec:
            radius=norm(sub(peer_point(radius_spec['point']),center))
        else:
            sid=radius_spec.get('segment');seg=next((s for s in p.get('segments',[]) if s['id']==sid),None)
            if seg is None:errors.append('TRACE_RADIUS_MISSING:'+oid);continue
            radius=norm(sub(peer_point(seg['refs'][1]),peer_point(seg['refs'][0])))
        through=list(row.get('through') or [])
        span=float(row.get('spanDeg',24))
        join=row.get('span')=='JOIN' and len(through)>1
        if row.get('span') not in (None,'JOIN'):errors.append('TRACE_SPAN_INVALID:'+oid);continue
        if not nodes:errors.append('TRACE_ARC_MISSING:'+oid);continue
        if len(nodes)!=(1 if join else len(through)):errors.append('TRACE_ARC_COUNT_MISMATCH:'+oid);continue
        arcs=sorted(nodes,key=lambda n:int(n.get('data-mark-index','0')))
        if join:
            # span JOIN: one continuous arc, counter-clockwise, from spanDeg/2 before the first stated intersection to spanDeg/2 past the last one; the smallest arc that holds them all
            points=poly_model(arcs[0])
            if len(points)<8:errors.append('TRACE_ARC_MISSING:'+oid);continue
            if max(abs(norm(sub(q,center))-radius) for q in points)>1e-6*max(1.0,radius):errors.append('TRACE_ARC_RADIUS_MISMATCH:'+oid)
            targets=sorted(direction_degrees(sub(peer_point(pid),center))%360.0 for pid in through)
            gaps=[(targets[(i+1)%len(targets)]-targets[i])%360.0 or 360.0 for i in range(len(targets))]
            largest=max(range(len(gaps)),key=lambda i:gaps[i])
            want_start=targets[(largest+1)%len(targets)]-span/2;want_sweep=360.0-gaps[largest]+span
            drawn_start=direction_degrees(sub(points[0],center))
            drawn_sweep=sum(wrap180(direction_degrees(sub(q1,center))-direction_degrees(sub(q0,center))) for q0,q1 in zip(points,points[1:]))
            if abs(wrap180(drawn_start-want_start))>1.0 or abs(drawn_sweep-want_sweep)>1.0:errors.append('TRACE_JOIN_SPAN_MISMATCH:'+oid+':drawn=%.2f+%.2f:expected=%.2f+%.2f'%(drawn_start,drawn_sweep,want_start,want_sweep))
            for pid in through:
                offset=(direction_degrees(sub(peer_point(pid),center))-drawn_start)%360.0
                if drawn_sweep<=0 or offset>drawn_sweep+RAY_TOLERANCE:errors.append('TRACE_ARC_DOES_NOT_PASS_THROUGH:'+oid+':'+pid)
            if arcs[0].get('stroke-dasharray'):errors.append('TRACE_ARC_DASHED:'+oid+':'+through[0])
            try:width=float(arcs[0].get('stroke-width'))
            except (TypeError,ValueError):width=math.inf
            if width>1.2:errors.append('TRACE_ARC_TOO_THICK:'+oid+':'+through[0])
            if str(arcs[0].get('fill','none')).lower() not in ('none',''):errors.append('TRACE_ARC_HAS_FILL:'+oid+':'+through[0])
            arcs_to_check=[]
        else:arcs_to_check=list(zip(arcs,through))
        for arc,pid in arcs_to_check:
            points=poly_model(arc)
            if len(points)<8:errors.append('TRACE_ARC_MISSING:'+oid);continue
            distances=[norm(sub(q,center)) for q in points]
            if max(abs(d-radius) for d in distances)>1e-6*max(1.0,radius):errors.append('TRACE_ARC_RADIUS_MISMATCH:'+oid+':'+pid)
            target=peer_point(pid)
            if abs(norm(sub(target,center))-radius)>1e-6*max(1.0,radius):errors.append('TRACE_TARGET_NOT_ON_ARC:'+pid)
            theta=direction_degrees(sub(target,center))
            offsets=[wrap180(direction_degrees(sub(q,center))-theta) for q in points]
            if min(offsets)>RAY_TOLERANCE or max(offsets)<-RAY_TOLERANCE:errors.append('TRACE_ARC_DOES_NOT_PASS_THROUGH:'+oid+':'+pid)
            drawn_span=max(offsets)-min(offsets)
            if abs(drawn_span-span)>1.0:errors.append('TRACE_ARC_SPAN_MISMATCH:'+oid+':'+pid)
            if arc.get('stroke-dasharray'):errors.append('TRACE_ARC_DASHED:'+oid+':'+pid)
            try:width=float(arc.get('stroke-width'))
            except (TypeError,ValueError):width=math.inf
            if width>1.2:errors.append('TRACE_ARC_TOO_THICK:'+oid+':'+pid)
            if str(arc.get('fill','none')).lower() not in ('none',''):errors.append('TRACE_ARC_HAS_FILL:'+oid+':'+pid)
        observations.append({'id':oid,'type':'TRACE','center':row['center'],'radius':radius,'arcs':len(arcs),'through':through,'spanDeg':span,**({'span':'JOIN'} if join else {})})
        if row.get('label') is not None:
            box=label_clear(oid+'-label')
            if box is not None:
                middle=inverse(box[0]+box[2]/2,box[1]+box[3]/2)
                if norm(sub(middle,center))<radius:errors.append('TRACE_LABEL_INSIDE_CIRCLE:'+oid)
                if row.get('labelAt') is not None:
                    # labelAt: the label's direction from the centre is near the declared place round the circle (the start / middle / end of the DRAWN first arc, or the stated direction)
                    pts=poly_model(arcs[0]);first=direction_degrees(sub(pts[0],center))
                    sweep=sum(wrap180(direction_degrees(sub(q1,center))-direction_degrees(sub(q0,center))) for q0,q1 in zip(pts,pts[1:]))
                    at=row['labelAt'];anchor=first if at=='START' else first+sweep if at=='END' else first+sweep/2 if at=='MID' else float(at)
                    if abs(wrap180(direction_degrees(sub(middle,center))-anchor))>TRACE_LABEL_AT_TOLERANCE:errors.append('TRACE_LABEL_NOT_AT_ANCHOR:'+oid)
                leader_ok(oid+'-label',box,lambda q:abs(norm(sub(inverse(*q),center))-radius)*sx<=1.5)
            if row.get('labelKind')=='TEXT' or row.get('unit'):label_content(oid+'-label',row.get('labelKind','MATH'),row['label'],row.get('unit'),row.get('labelWeight'))
            else:
                node=elements.get(oid+'-label')
                codes=[] if node is None else glyph_codes(node)
                want=[format(ord(ch),'X') for ch in str(row['label'])]
                if codes and codes!=want:errors.append('TRACE_LABEL_MISMATCH:'+oid)

    # ---- filled regions (plane_regions_observer.py)
    audit_regions(root,marks,peer_point,forward,by_mark,label_clear,errors,observations,label_boxes,leaders=leaders,leader_ok=leader_ok,strokes=strokes)

    # ---- facts read from the drawn primitives only
    for row in marks.get('facts',[]):
        if row['kind']=='ON_CIRCLE':
            node=elements.get(row['circle'])
            if node is None or tag(node)!='circle':errors.append('FACT_TARGET_NOT_DRAWN:'+row['circle']);continue
            centre=inverse(float(node.get('cx')),float(node.get('cy')));radius=float(node.get('r'))/sx
            for pid in row['points']:
                dot=elements.get(pid)
                if dot is None or tag(dot)!='circle':errors.append('FACT_TARGET_NOT_DRAWN:'+pid);continue
                if abs(norm(sub(inverse(float(dot.get('cx')),float(dot.get('cy'))),centre))-radius)>1e-6*max(1.0,radius):errors.append('POINT_NOT_ON_CIRCLE:'+pid)
            observations.append({'type':'ON_CIRCLE','circle':row['circle'],'points':row['points']})
        elif row['kind']=='TANGENT_PERPENDICULAR':
            node=elements.get(row['tangent']);dots={}
            for pid in (row['center'],row['contact']):
                dot=elements.get(pid)
                if dot is None or tag(dot)!='circle':errors.append('FACT_TARGET_NOT_DRAWN:'+pid)
                else:dots[pid]=inverse(float(dot.get('cx')),float(dot.get('cy')))
            if node is None or tag(node)!='line' or len(dots)!=2:errors.append('FACT_TARGET_NOT_DRAWN:'+str(row['tangent']));continue
            a,b=line_model(node);radial=sub(dots[row['contact']],dots[row['center']]);d=sub(b,a)
            if point_segment_distance(dots[row['contact']],a,b)*sx>0.01 and abs((dots[row['contact']][0]-a[0])*d[1]-(dots[row['contact']][1]-a[1])*d[0])/norm(d)*sx>0.01:errors.append('TANGENT_NOT_THROUGH_CONTACT:'+row['tangent'])
            if abs(radial[0]*d[0]+radial[1]*d[1])/(norm(radial)*norm(d))>math.sin(math.radians(0.1)):errors.append('TANGENT_NOT_PERPENDICULAR_TO_RADIUS:'+row['tangent'])
            observations.append({'type':'TANGENT_PERPENDICULAR','tangent':row['tangent']})

    # ---- segment emphasis: exactly the declared segments are heavy (BOLD) or heavy and red (ACCENT); every other segment keeps the default style
    segment_ids={s['id'] for s in p.get('segments',[])}
    drawn_lines=[]   # (a, b) in svg px of every axis and every drawn line that is not one of the plan's segments: a segment lying on one is painted heavier by the engine
    for n in root.iter():
        if tag(n)=='line' and (n.get('data-role')=='axis' or (n.get('data-role')=='line' and n.get('id') not in segment_ids)):
            drawn_lines.append(((float(n.get('x1')),float(n.get('y1'))),(float(n.get('x2')),float(n.get('y2')))))
    def lies_on_drawn_line(node):
        ends=[(float(node.get('x1')),float(node.get('y1'))),(float(node.get('x2')),float(node.get('y2')))]
        for a,b in drawn_lines:
            d=sub(b,a)
            if norm(d)>1e-9 and all(abs((q[0]-a[0])*d[1]-(q[1]-a[1])*d[0])/norm(d)<=0.5 for q in ends):return True
        return False
    # colour groups of segments (C1): segmentColors rows and the `color` of equalLengths / parallels rows, resolved from the plan alone
    segment_colors={};color_owner={};peer_segments={sg['id']:sg for sg in p.get('segments',[])}
    def claim_color(color,source):
        if color not in PALETTE_LINES:errors.append('SEGMENT_COLOR_INVALID:'+source);return False
        if color_owner.setdefault(color,source)!=source:errors.append('SEGMENT_COLOR_GROUP_MISMATCH:'+color+':'+color_owner[color]+'&'+source);return False
        return True
    def claim_segment(sid,color):
        if sid not in peer_segments:errors.append('SEGMENT_COLOR_UNKNOWN_SEGMENT:'+str(sid))
        elif sid in segment_colors:errors.append('SEGMENT_COLOR_DUPLICATE:'+sid)
        else:segment_colors[sid]=color
    for index,row in enumerate(marks.get('segmentColors') or []):
        if not isinstance(row,dict) or not isinstance(row.get('segments'),list):errors.append('SEGMENT_COLOR_INVALID:segmentColors.'+str(index));continue
        if claim_color(row.get('color'),'segmentColors.'+str(index)):
            for sid in row['segments']:claim_segment(sid,row['color'])
    for field,kind in (('equalLengths','equal'),('parallels','parallel')):
        for row in marks.get(field,[]):
            if row.get('color') is None:continue
            if not isinstance(row.get('segments'),list) or not claim_color(row['color'],field+'.'+row['id']):errors.append('SEGMENT_COLOR_INVALID:'+row['id']);continue
            entries=[[entry] if isinstance(entry,str) else list(entry.get('path') or []) for entry in row['segments']]
            for ids in entries:
                for sid in ids:claim_segment(sid,row['color'])
            # the segments (or paths) of one colour group are really equal in length / parallel, recomputed from the peer points
            try:
                if kind=='equal':
                    totals=[sum(norm(sub(peer_point(peer_segments[sid]['refs'][1]),peer_point(peer_segments[sid]['refs'][0]))) for sid in ids) for ids in entries]
                    if any(abs(t-totals[0])>LENGTH_RELATIVE*max(1.0,totals[0]) for t in totals):errors.append('SEGMENT_COLOR_GROUP_MISMATCH:'+row['id']+':lengths')
                else:
                    dirs=[]
                    for ids in entries:
                        a0,b0=peer_point(peer_segments[ids[0]]['refs'][0]),peer_point(peer_segments[ids[0]]['refs'][1]);d=sub(b0,a0);dirs.append((d[0]/norm(d),d[1]/norm(d)))
                    if any(abs(u[0]*dirs[0][1]-u[1]*dirs[0][0])>math.sin(math.radians(ANGLE_TOLERANCE)) for u in dirs):errors.append('SEGMENT_COLOR_GROUP_MISMATCH:'+row['id']+':directions')
            except (KeyError,IndexError,ZeroDivisionError):pass   # an unknown segment is reported above
            # the ticks / arrows of the group wear the group's line colour; those of a group without a colour never wear a palette colour
        for row in marks.get(field,[]):
            nodes=by_mark.get((kind,row['id']),[])+by_mark.get(('equal-bracket',row['id']),[])
            want=PALETTE_LINES.get(row.get('color')) if row.get('color') is not None else None
            for n in nodes:
                stroke=str(n.get('stroke') or '').lower()
                if want is not None and stroke!=want:errors.append('SEGMENT_COLOR_MISMATCH:'+row['id']+':mark');break
                if want is None and stroke in PALETTE_LINES.values():errors.append('SEGMENT_COLOR_MISMATCH:'+row['id']+':mark undeclared');break
    for s in p.get('segments',[]):
        node=elements.get(s['id'])
        if node is None:continue
        try:width=float(node.get('stroke-width'))
        except (TypeError,ValueError):width=0.0
        stroke=str(node.get('stroke') or '').lower();emphasis=s.get('emphasis')
        wanted=segment_colors.get(s['id'])
        if wanted is not None:
            # a coloured segment: the palette's line colour, a little heavier than a plain one, and none of the other segment styles
            if emphasis is not None or s.get('dashed') or s.get('arrow'):errors.append('SEGMENT_COLOR_INVALID:'+s['id'])
            if stroke!=PALETTE_LINES[wanted] or width<COLORED_SEGMENT_WIDTH-0.05:errors.append('SEGMENT_COLOR_MISMATCH:'+s['id'])
            observations.append({'id':s['id'],'type':'SEGMENT_COLOR','color':wanted,'strokeWidth':width,'stroke':stroke})
        elif emphasis in ('BOLD','ACCENT'):
            if width<EMPHASIS_WIDTH:errors.append('SEGMENT_EMPHASIS_MISSING:'+s['id'])
            if stroke!=(ACCENT_STROKE if emphasis=='ACCENT' else DEFAULT_STROKE):errors.append('SEGMENT_EMPHASIS_COLOR_MISMATCH:'+s['id'])
            observations.append({'id':s['id'],'type':'SEGMENT_EMPHASIS','emphasis':emphasis,'strokeWidth':width,'stroke':stroke})
        elif emphasis is not None:errors.append('SEGMENT_EMPHASIS_INVALID:'+s['id'])
        elif stroke!=DEFAULT_STROKE or (width>=EMPHASIS_WIDTH and not lies_on_drawn_line(node)):errors.append(('SEGMENT_COLOR_UNDECLARED:' if stroke in PALETTE_LINES.values() else 'SEGMENT_EMPHASIS_UNDECLARED:')+s['id'])

    # colours of displayed lines (K): each line of a lineColors row is drawn in its palette line colour (read from the SVG, resolved from the plan alone)
    for index,row in enumerate(marks.get('lineColors') or []):
        if not isinstance(row,dict) or row.get('color') not in PALETTE_LINES or not isinstance(row.get('lines'),list):errors.append('LINE_COLOR_INVALID:lineColors.'+str(index));continue
        for lid in row['lines']:
            node=elements.get(lid)
            if node is None:errors.append('LINE_COLOR_MISSING:'+str(lid));continue
            stroke=str(node.get('stroke') or '').lower()
            if stroke!=PALETTE_LINES[row['color']]:errors.append('LINE_COLOR_MISMATCH:'+str(lid))
            observations.append({'id':lid,'type':'LINE_COLOR','color':row['color'],'stroke':stroke})

    vector_rows=[r for r in (marks.get('vectors') or []) if isinstance(r,dict)];op_rows=[r for r in (marks.get('vectorOps') or []) if isinstance(r,dict)]
    by_vector={};arrows=[]
    if vector_rows or op_rows:
        by_vector.update({r.get('id'):r for r in vector_rows})
        def op_point(op):return op['point'] if isinstance(op.get('point'),str) else 'v'+re.sub('[^A-Za-z0-9]','',str(op.get('id')))[:20]+'P'
        arrows.extend((r['id'],r['from'],r['to']) for r in vector_rows)
        for op in op_rows:
            ends=[by_vector.get(i) for i in (op.get('of') or [])]
            if op.get('op')=='SUM' and len(ends)==2 and all(ends):
                arrows.append((op['id'],ends[0]['from'],op_point(op)))
                if op.get('guides')=='TRIANGLE':arrows.append((op['id']+'-g1',ends[0]['to'],op_point(op)))
            elif op.get('op')=='DIFF' and len(ends)==2 and all(ends):arrows.append((op['id'],ends[1]['to'],ends[0]['to']))
            elif op.get('op')=='SCALE' and len(ends)==1 and all(ends):arrows.append((op['id'],ends[0]['from'],op_point(op)))
    vec_tails={a[1] for a in arrows}
    vec_dots=[(float(n.get('cx')),float(n.get('cy')),float(n.get('r') or 0)) for n in root.iter() if tag(n)=='circle' and n.get('data-role')=='point' and n.get('cx') is not None]
    # ---- segment styles: dashes and arrowheads
    for s in p.get('segments',[]):
        node=elements.get(s['id'])
        if node is None:continue
        if s.get('dashed') and not node.get('stroke-dasharray'):errors.append('SEGMENT_DASH_MISSING:'+s['id'])
        if not s.get('dashed') and node.get('stroke-dasharray'):errors.append('SEGMENT_DASH_UNDECLARED:'+s['id'])
        if s.get('arrow'):
            a,b=line_model(node);length=norm(sub(b,a));unit=((b[0]-a[0])/length,(b[1]-a[1])/length)
            wanted=[('start',a,(-unit[0],-unit[1])),('end',b,unit)] if s['arrow']=='BOTH' else [('start',a,(-unit[0],-unit[1]))] if s['arrow']=='START' else [('end',b,unit)]
            heads=[n for n in by_mark.get(('arrow',s['id']),[])]
            if len(heads)!=len(wanted):errors.append('SEGMENT_ARROW_MISSING:'+s['id'])
            for end,tip_expected,out in wanted:
                head=elements.get(s['id']+'-arrow-'+end)
                if head is None or tag(head)!='polygon':errors.append('SEGMENT_ARROW_MISSING:'+s['id']);continue
                pts=poly_model(head);tip=pts[0];base=((pts[1][0]+pts[2][0])/2,(pts[1][1]+pts[2][1])/2);axis=sub(tip,base)
                # (G3) a vector arrow that ends on a point which starts another arrow: where that point draws its dot the head stops on the dot's edge (radius +-0.5 px), else on the point itself
                inset_dot=None
                if any(a[0]==s['id'] and a[2] in vec_tails for a in arrows):
                    where=forward(peer_point(next(a[2] for a in arrows if a[0]==s['id'])));inset_dot=next((d for d in vec_dots if math.dist(where,d[:2])<=1.5),None)
                if inset_dot is not None:
                    if abs(norm(sub(tip,tip_expected))*sx-inset_dot[2])>0.5:errors.append('SEGMENT_ARROW_TIP_OFF_END:'+s['id'])
                elif norm(sub(tip,tip_expected))*sx>1e-3:errors.append('SEGMENT_ARROW_TIP_OFF_END:'+s['id'])
                if axis[0]*out[0]+axis[1]*out[1]<=0 or abs(axis[0]*unit[1]-axis[1]*unit[0])/norm(axis)>math.sin(math.radians(0.1)):errors.append('SEGMENT_ARROW_NOT_ALONG_SEGMENT:'+s['id'])
    # ---- vectors (G3): planeMarks.vectors / vectorOps, every fact recomputed here from the peer points. This copy of the rules lists the arrows the rows stand for on its own.
    if vector_rows or op_rows:
        VECTOR_POINT_PX=1.0          # px: an arrow's tail and head against the points it joins
        def px_gap(q,r):return math.dist(q,r)*sx
        dots=[(float(n.get('cx')),float(n.get('cy'))) for n in root.iter() if tag(n)=='circle' and n.get('data-role')=='point' and n.get('cx') is not None]
        def has_dot(pid):
            where=forward(peer_point(pid));return any(math.dist(where,d)<=1.5 for d in dots)
        for sid,start,end in arrows:
            n=elements.get(sid)
            if n is None or tag(n)!='line':continue
            a,b=line_model(n);ps,pe=peer_point(start),peer_point(end)
            head=elements.get(sid+'-arrow-end')
            if px_gap(a,ps)>VECTOR_POINT_PX or px_gap(b,pe)>VECTOR_POINT_PX:errors.append('VECTOR_DIRECTION_MISMATCH:'+sid)
            elif head is None or tag(head)!='polygon' or elements.get(sid+'-arrow-start') is not None:errors.append('VECTOR_DIRECTION_MISMATCH:'+sid)
            else:
                tip_at=poly_model(head)[0];dot=next((d for d in vec_dots if math.dist(forward(pe),d[:2])<=1.5),None) if end in vec_tails else None
                gap=px_gap(tip_at,pe)
                if (dot is None and gap>VECTOR_POINT_PX) or (dot is not None and abs(gap-dot[2])>0.5):errors.append('VECTOR_DIRECTION_MISMATCH:'+sid)
            observations.append({'id':sid,'type':'VECTOR_ARROW','from':start,'to':end})
        tails={a[1] for a in arrows}
        for tip in sorted({a[2] for a in arrows}-tails):
            if has_dot(tip):errors.append('VECTOR_TIP_DOT_PRESENT:'+tip)
        for row in vector_rows:
            if row.get('components') is not True:continue
            tip=peer_point(row['to']);cid=row['id']
            for key,foot_ok,want_foot in (('cx',lambda q:abs(q[1])*sx<=VECTOR_POINT_PX,(tip[0],0.0)),('cy',lambda q:abs(q[0])*sx<=VECTOR_POINT_PX,(0.0,tip[1]))):
                seg=drawn_segment(cid+'-'+key)
                if seg is None:continue
                a,b=seg
                if px_gap(a,tip)>VECTOR_POINT_PX:a,b=b,a
                axis_unit=(0.0,1.0) if key=='cx' else (1.0,0.0)           # the perpendicular to the x axis is vertical, to the y axis horizontal
                d=sub(b,a);length=norm(d)
                if px_gap(a,tip)>VECTOR_POINT_PX or not foot_ok(b) or px_gap(b,want_foot)>VECTOR_POINT_PX or length<=1e-12 or abs(d[0]*axis_unit[1]-d[1]*axis_unit[0])/length>math.sin(math.radians(ANGLE_TOLERANCE)):errors.append('VECTOR_COMPONENT_MISMATCH:'+cid+':'+key)
                elif any(math.dist(forward(want_foot),dot)<=1.5 for dot in dots):errors.append('VECTOR_COMPONENT_MISMATCH:'+cid+':'+key+':foot_dot')
                observations.append({'id':cid+'-'+key,'type':'VECTOR_COMPONENT','foot':want_foot})
        def drawn_arrow(sid):
            n=elements.get(sid)
            return line_model(n) if n is not None and tag(n)=='line' else None
        def parallel(u,v):
            nu,nv=norm(u),norm(v)
            return nu>1e-12 and nv>1e-12 and abs(u[0]*v[1]-u[1]*v[0])/(nu*nv)<=math.sin(math.radians(ANGLE_TOLERANCE))
        for op in op_rows:
            ends=[by_vector.get(i) for i in (op.get('of') or [])];oid=op.get('id')
            if not ends or not all(ends):continue
            if op.get('op')=='SUM' and len(ends)==2:
                A,B,C=[peer_point(i) for i in (ends[0]['from'],ends[0]['to'],ends[1]['to'])];D=(B[0]+C[0]-A[0],B[1]+C[1]-A[1])
                if px_gap(peer_point(op_point(op)),D)>VECTOR_POINT_PX:errors.append('VECTOR_SUM_POINT_MISMATCH:'+oid)
                result=drawn_arrow(oid)
                if result is not None and (px_gap(result[0],A)>VECTOR_POINT_PX or px_gap(result[1],D)>VECTOR_POINT_PX):errors.append('VECTOR_SUM_POINT_MISMATCH:'+oid)
                if op.get('guides')=='PARALLELOGRAM':
                    for suffix,start_point,opposite in (('-g1',B,sub(C,A)),('-g2',C,sub(B,A))):
                        guide=drawn_arrow(oid+suffix)
                        if guide is None:errors.append('SEGMENT_MISSING:'+oid+suffix);continue
                        if min(px_gap(guide[0],start_point),px_gap(guide[1],start_point))>VECTOR_POINT_PX or min(px_gap(guide[0],D),px_gap(guide[1],D))>VECTOR_POINT_PX or not parallel(sub(guide[1],guide[0]),opposite):errors.append('VECTOR_SUM_GUIDE_NOT_PARALLEL:'+oid+suffix)
                elif op.get('guides')=='TRIANGLE':
                    guide=drawn_arrow(oid+'-g1');second=sub(C,A)
                    if guide is None:errors.append('SEGMENT_MISSING:'+oid+'-g1')
                    else:
                        g=sub(guide[1],guide[0])
                        if px_gap(guide[0],B)>VECTOR_POINT_PX or px_gap(guide[1],D)>VECTOR_POINT_PX or not parallel(g,second) or g[0]*second[0]+g[1]*second[1]<=0 or abs(norm(g)-norm(second))*sx>VECTOR_POINT_PX:errors.append('VECTOR_SUM_GUIDE_NOT_PARALLEL:'+oid+'-g1')
            elif op.get('op')=='DIFF' and len(ends)==2:
                B,C=peer_point(ends[0]['to']),peer_point(ends[1]['to']);result=drawn_arrow(oid)
                if result is None or px_gap(result[0],C)>VECTOR_POINT_PX or px_gap(result[1],B)>VECTOR_POINT_PX:errors.append('VECTOR_DIFF_MISMATCH:'+oid)
            elif op.get('op')=='SCALE' and len(ends)==1:
                A,B,P=peer_point(ends[0]['from']),peer_point(ends[0]['to']),peer_point(op_point(op))
                try:
                    num,_,den=str(op.get('k')).partition('/');k=float(num)/float(den or 1)
                except ValueError:errors.append('VECTOR_SCALE_MISMATCH:'+oid);continue
                d=sub(B,A);t=((P[0]-A[0])*d[0]+(P[1]-A[1])*d[1])/(norm(d)**2) if norm(d)>1e-12 else math.nan
                if not math.isfinite(t) or abs(t-k)>0.01 or abs((P[0]-A[0])*d[1]-(P[1]-A[1])*d[0])/norm(d)*sx>VECTOR_POINT_PX:errors.append('VECTOR_SCALE_MISMATCH:'+oid)
                result=drawn_arrow(oid)
                if result is None or px_gap(result[0],A)>VECTOR_POINT_PX or px_gap(result[1],P)>VECTOR_POINT_PX:errors.append('VECTOR_SCALE_MISMATCH:'+oid)
    return {'status':'FAIL' if errors else 'PASS','errors':errors,'observations':observations,'finalSvgSha256':'sha256:'+hashlib.sha256(p['svg'].encode('utf-8')).hexdigest(),'strategy':'FINAL_XML_PLANE_MARKS_FROM_PEER_POINTS',**({'violationDegrees':violation_degrees} if errors and violation_degrees else {})}

if __name__=='__main__':
    input_hash,payload=read_request(sys.stdin.buffer.read(4000001))
    try:result,status=audit(payload),'OK'
    except (ValueError,KeyError,TypeError,ET.ParseError,IndexError,ZeroDivisionError) as error:result,status={'code':str(error)},'ERROR'
    print(json.dumps({'wireVersion':VERSION,'inputObjectSha256':input_hash,'status':status,'result':result},ensure_ascii=False,allow_nan=False))
