"""Deterministic bounded label layout; approximate boxes cannot grant FINAL."""
from dataclasses import dataclass,asdict
import copy
import heapq
import math
import re
import html
from .geometry_model import finite

DIRECTIONS=('N','NE','E','SE','S','SW','W','NW')
PATH_LABEL_FALLBACK_SIDE_MIN_DOT=0.26   # (G11) the second round leans the side a little less: up to about 75 degrees either way
PATH_LABEL_SIDE_MIN_DOT=0.5   # E37: a direction counts as on a path's side when its cosine with that side's normal is at least this (45 degrees either way is 0.707)
OWNER_BOUND_POINT_LABELS={'POINT_NAME','COORDINATE_LABEL'}
POINT_OWNER_DISTANCE_TOLERANCE_PX2=1e-6
MEASURED_OWNER_REPAIR_GAPS=(64,80,96,128)
LEADER_ONLY_MIN_PX=14.0
TICK_ROOT_CURVE_PX=0.6 # (PN6) a curve passing within this of a tick point crosses the axis at that tick (the verifier's own tolerance is 1 css px)
SAFE_MARGIN_RELIEF_PX=4.0   # (PN3) how far the 12 px safe margin may be cut for a label that found no place inside it (the label stays at least 8 px inside the frame)
LEADER_MAY_CROSS_ASYMPTOTE=re.compile(r'(?:.*-)?asymptote(?:-|$)|rational-asymptote-')   # (EXT-20261109-e) a point callout's leader may cross a dashed asymptote like an axis, tick or guide (never a curve or a line)
RING_LABEL_OWN_REACH_PX=60.0   # the independent observer refuses a leaderless overlay coordinate label farther than this from its own dot
POINT_NAME_RING_NEAR_PX=18.0   # (CL) a point name set in the free ring without a leader stays this close to its own point (box to point); farther out it needs a leader to the point
POINT_NAME_RING_RADII=(12,16,20,26,32,40,48,56,64,72,80,96,112,128,144,160,180,210,240,270,300)
NEAR_RELOCATION_LEADER_MIN_GAP=20
# A wedge narrower than twice the 15-degree leader/line tolerance keeps its bisector leaders hidden under a ray (visible_owner_leader rejects them).
NARROW_WEDGE_MAX_DEGREES=30.0
TICK_LABEL_ALIGNMENT_TOLERANCE=4.0
TICK_LABEL_MAX_EDGE_GAP=16.0
TICK_LABEL_GAPS=(8,12,16)
TICK_CALLOUT_OFFSETS=([28,-22],[-28,-22],[28,22],[-28,22],[40,-26],[-40,-26],[40,26],[-40,26],[24,-40],[-24,-40],[24,40],[-24,40],[52,-18],[-52,-18],[52,18],[-52,18],
    [36,-40],[-36,-40],[36,40],[-36,40],[52,-40],[-52,-40],[52,40],[-52,40])   # the label-centre offsets a tick-label leader callout may use (the first is the authored x=-6 callout)
# The central opening at a shared x-axis crossing can be narrower than a diagonal leader.
SHARED_ZERO_TICK_CALLOUT_OFFSETS=([8,66],[-8,66],[0,66],[8,-66],[-8,-66],[0,-66])
TICK_LABEL_SLIDES=(-2.0,2.0,-3.5,3.5)   # px along its axis a tick label may move when no centred box is clear (inside TICK_LABEL_ALIGNMENT_TOLERANCE)
# Gaps tried from each alternate anchor of a lineFallback label (nearest first; from NEAR_RELOCATION_LEADER_MIN_GAP on, a visible leader is needed).
LINE_FALLBACK_GAPS=(8,6,10,20,32,48)
# The wide search of a line-owned label (E31): when no ordinary anchor found room, anchors are sampled over the whole drawn chord of the line.
WIDE_LINE_GAPS=(8,6,10,14,20,28,38,50,64)
WIDE_LINE_STEPS=24                 # anchors at t = 1/(steps+1) ... steps/(steps+1) along the drawn line, the ones nearest the preferred anchor first
LEADER_NEAR_START_MIN_PX=1.5       # a leader starting beside a parallel neighbour keeps at least this far from it (near_start leaders)

@dataclass(frozen=True)
class Box:
    x: float
    y: float
    width: float
    height: float
    def __post_init__(self):
        for v in (self.x,self.y,self.width,self.height):finite(v)
        if self.width<0 or self.height<0:raise ValueError('INVALID_BOX')
    @property
    def right(self):return self.x+self.width
    @property
    def bottom(self):return self.y+self.height
    def expand(self,pad):return Box(self.x-pad,self.y-pad,self.width+2*pad,self.height+2*pad)
    def overlaps(self,b,pad=0):
        a=self.expand(pad)
        return a.x<b.right and b.x<a.right and a.y<b.bottom and b.y<a.bottom
    def contains(self,b):return self.x<=b.x and b.right<=self.right and self.y<=b.y and b.bottom<=self.bottom

def segment_hits_box(p,q,box):
    # Liang-Barsky intersection in screen coordinates.
    dx,dy=q[0]-p[0],q[1]-p[1];low,high=0.,1.
    for a,b in ((-dx,p[0]-box.x),(dx,box.right-p[0]),(-dy,p[1]-box.y),(dy,box.bottom-p[1])):
        if a==0:
            if b<0:return False
        else:
            t=b/a
            if a<0:low=max(low,t)
            else:high=min(high,t)
            if low>high:return False
    return True

READING_ADJACENT_PX=14.0     # two labels on one text line closer than this read as one expression (the axis name x next to the label y=3 reads as y=3x)
READING_SAME_LINE_FRACTION=0.4   # their vertical extents overlap by at least this fraction of the shorter box

def reads_as_one(box,other,gap=READING_ADJACENT_PX):
    """True when the two label boxes stand side by side on one text line with less than `gap` px between them (a reader would join them into one expression)."""
    overlap=min(box.bottom,other.bottom)-max(box.y,other.y)
    if overlap<READING_SAME_LINE_FRACTION*min(box.height,other.height):return False
    between=max(other.x-box.right,box.x-other.right)
    return between<gap

def collision(box,obstacle,pad=6):
    return _expanded_collision(box.expand(pad),obstacle)

def _expanded_collision(a,obstacle,prepared=None):
    kind=obstacle['kind'];geometry=obstacle['geometry']
    if kind in {'label','conditionBox','tick','indicator','rectangle'}:return a.overlaps(geometry)
    if kind in {'point','circle'}:
        x,y,r=geometry
        nearest=math.hypot(max(a.x-x,0,x-a.right),max(a.y-y,0,y-a.bottom))
        if kind=='point':return nearest<=r
        farthest=max(math.hypot(cx-x,cy-y) for cx in (a.x,a.right) for cy in (a.y,a.bottom))
        return nearest<=r and farthest>=r
    if kind in {'line','axis','auxiliary','leader','curve'}:
        if prepared is not None:return _polyline_hits_box(a,prepared)
        return any(segment_hits_box(p,q,a) for p,q in zip(geometry,geometry[1:]))
    raise ValueError('UNKNOWN_COLLISION_OBSTACLE')

class StaticObstacles:
    """Coarse screen grid that only excludes obstacles with disjoint bounds."""
    cell_size=48

    def __init__(self,obstacles):
        self.obstacles=obstacles
        self.clear_memo={}
        self.cells={}
        self.large=[]
        self.strokes={}
        for i,o in enumerate(obstacles):
            kind,g=o['kind'],o['geometry']
            if kind in {'label','conditionBox','tick','indicator','rectangle'}:
                bounds=(g.x,g.right,g.y,g.bottom)
            elif kind in {'point','circle'}:
                x,y,r=g
                bounds=(x-r,x+r,y-r,y+r)
            elif kind in {'line','axis','auxiliary','leader','curve'} and g:
                xs,ys=zip(*g)
                bounds=(min(xs),max(xs),min(ys),max(ys))
                if len(g)>8:self.strokes[i]=_prep_polyline(g)
            else:
                self.large.append(i)
                continue
            xs,ys=self.cell_ranges(bounds)
            if len(xs)*len(ys)>1024:
                self.large.append(i)
                continue
            for x in xs:
                for y in ys:self.cells.setdefault((x,y),[]).append(i)

    def cell_ranges(self,bounds):
        x0,x1,y0,y1=bounds
        S=self.cell_size
        return range(math.floor(x0/S),math.floor(x1/S)+1),range(math.floor(y0/S),math.floor(y1/S)+1)

    def candidates(self,box):
        xs,ys=self.cell_ranges((box.x,box.right,box.y,box.bottom))
        if len(xs)*len(ys)>1024:return range(len(self.obstacles))
        indices=set(self.large)
        for x in xs:
            for y in ys:indices.update(self.cells.get((x,y),()))
        return sorted(indices)

    def clear(self,box,normal,adjusted,label_gap):
        key=(box,label_gap)
        cached=self.clear_memo.get(key)
        if cached is not None:return cached
        broad=adjusted if label_gap>6 else normal
        clear=not any(_expanded_collision(adjusted if self.obstacles[i]['kind']=='label' else normal,
                                          self.obstacles[i],self.strokes.get(i))
                      for i in self.candidates(broad))
        if len(self.clear_memo)<16384:self.clear_memo[key]=clear
        return clear

def _clear_box(box,occupied,static,label_gap):
    normal=box.expand(6)
    adjusted=normal if label_gap==6 else box.expand(label_gap)
    return static.clear(box,normal,adjusted,label_gap) and not any(
        _expanded_collision(adjusted if obstacle['kind']=='label' else normal,obstacle)
        for obstacle in occupied[len(static.obstacles):])

def approximate_size(text,font=13.25,lines=1):
    if '\n' in text:
        rows=text.split('\n')
        return max(approximate_size(row,font)[0] for row in rows),font*1.5*len(rows)
    width=sum(font*(1.0 if ord(c)>127 and c not in '−√≤≥′' else .66) for c in text)
    return max(font*.5,width),font*1.5*lines

def candidate(at,width,height,direction,gap):
    x,y=at
    dx=1 if 'E' in direction else -1 if 'W' in direction else 0
    dy=1 if 'S' in direction else -1 if 'N' in direction else 0
    return Box(x+gap if dx>0 else x-gap-width if dx<0 else x-width/2,
               y+gap if dy>0 else y-gap-height if dy<0 else y-height/2,width,height)

def owner_leader_endpoint(box,start,center):
    dx,dy=center[0]-start[0],center[1]-start[1]
    if math.hypot(dx,dy)<=1e-9:raise ValueError('TICK_LABEL_CALLOUT_ZERO_LENGTH')
    tx=math.inf if abs(dx)<=1e-12 else (box.width/2)/abs(dx)
    ty=math.inf if abs(dy)<=1e-12 else (box.height/2)/abs(dy)
    fraction=min(tx,ty)
    return [center[0]-dx*fraction,center[1]-dy*fraction]

def leader_along(start,end,c,d,max_degrees=15.0):
    """True when the leader start->end is within max_degrees of the direction of segment c-d (either way)."""
    u=(end[0]-start[0],end[1]-start[1]);v=(d[0]-c[0],d[1]-c[1]);nu=math.hypot(*u);nv=math.hypot(*v)
    if nu<=1e-9 or nv<=1e-9:return False
    return abs(u[0]*v[1]-u[1]*v[0])/(nu*nv)<=math.sin(math.radians(max_degrees))

def leader_hides_along(start,end,c,d,max_degrees=15.0):
    """True when the leader start->end runs within max_degrees along a part of segment c-d that leaves the point. A segment that ends at the point
    occupies one direction only, so a leader pointing away from it is not hidden."""
    u=(end[0]-start[0],end[1]-start[1]);nu=math.hypot(*u)
    if nu<=1e-9:return False
    for q in (c,d):
        v=(q[0]-start[0],q[1]-start[1]);nv=math.hypot(*v)
        if nv>1e-6 and u[0]*v[0]+u[1]*v[1]>0 and abs(u[0]*v[1]-u[1]*v[0])/(nu*nv)<=math.sin(math.radians(max_degrees)):return True
    return False

def point_segment_distance(point,start,end):
    dx,dy=end[0]-start[0],end[1]-start[1]
    length2=dx*dx+dy*dy
    if length2<=1e-18:return math.dist(point,start)
    t=max(0.0,min(1.0,((point[0]-start[0])*dx+(point[1]-start[1])*dy)/length2))
    return math.hypot(point[0]-(start[0]+t*dx),point[1]-(start[1]+t*dy))

def segment_segment_distance(a,b,c,d):
    if segment_hits_box(a,b,Box(min(c[0],d[0]),min(c[1],d[1]),abs(d[0]-c[0]),abs(d[1]-c[1]))):
        # The bounding-box test is only a fast filter; use orientations to
        # distinguish crossing segments from disjoint diagonals.
        cross=lambda u,v:u[0]*v[1]-u[1]*v[0]
        ab=(b[0]-a[0],b[1]-a[1]);cd=(d[0]-c[0],d[1]-c[1]);ac=(c[0]-a[0],c[1]-a[1]);ad=(d[0]-a[0],d[1]-a[1]);ca=(a[0]-c[0],a[1]-c[1]);cb=(b[0]-c[0],b[1]-c[1])
        if cross(ab,ac)*cross(ab,ad)<=1e-12 and cross(cd,ca)*cross(cd,cb)<=1e-12:return 0.0
    return min(point_segment_distance(a,c,d),point_segment_distance(b,c,d),point_segment_distance(c,a,b),point_segment_distance(d,a,b))

def leader_clear(start,end,obstacles,owner_ids,clearance=6.0,near_start=False,start_tolerance=1e-4,skip_ids=frozenset(),away_from_circles=False):
    """near_start (E31): a leader that starts on its own line right beside a parallel neighbour (closer than `clearance`) may leave it when it only moves
    away from that neighbour: the closest approach to the neighbour is its start, which keeps at least LEADER_NEAR_START_MIN_PX from it, and it never crosses it."""
    def intersection_points(a,b,c,d):
        cross=lambda u,v:u[0]*v[1]-u[1]*v[0]
        r=(b[0]-a[0],b[1]-a[1]);s=(d[0]-c[0],d[1]-c[1]);den=cross(r,s);q=(c[0]-a[0],c[1]-a[1])
        if abs(den)<=1e-12:return []
        t=cross(q,s)/den;u=cross(q,r)/den
        return [[a[0]+t*r[0],a[1]+t*r[1]]] if -1e-9<=t<=1+1e-9 and -1e-9<=u<=1+1e-9 else []
    # A stroke whose bounds miss the leader's clearance cannot fail the exact distance test.
    pad=clearance+1e-9
    x0,x1=min(start[0],end[0])-pad,max(start[0],end[0])+pad
    y0,y1=min(start[1],end[1])-pad,max(start[1],end[1])+pad
    for obstacle in obstacles:
        kind=obstacle.get('kind');geometry=obstacle.get('geometry');owner=obstacle.get('id') in owner_ids
        if obstacle.get('id') in skip_ids:continue
        if kind in {'label','conditionBox','rectangle'}:
            box=geometry if isinstance(geometry,Box) else Box(**geometry) if isinstance(geometry,dict) and {'x','y','width','height'}<=set(geometry) else None
            if box is not None and segment_hits_box(start,end,box.expand(clearance)):return False
            continue
        if kind in {'point','circle'}:
            x,y,radius=geometry;distance=point_segment_distance((x,y),start,end)
            if kind=='point' and owner and math.dist(start,(x,y))<=radius+1e-4:continue
            if kind=='point' and distance<=radius+clearance:return False
            if kind=='circle':
                start_radius=math.dist(start,(x,y));end_radius=math.dist(end,(x,y))
                starts_on_owner=owner and (abs(start_radius-radius)<=1e-4 or start_radius<radius)
                if starts_on_owner:
                    # A leader may leave its source circle at the exact owner
                    # point, but it may not exit through the circle again.
                    if end_radius>radius+clearance and distance<radius-clearance:return False
                elif start_radius<radius and end_radius<radius:
                    # A leader inside a circle must also clear the inner edge.
                    if radius-max(start_radius,end_radius)<=clearance:return False
                elif away_from_circles and start_radius>radius and end_radius>=start_radius-1e-6 and distance>=start_radius-1e-6:continue   # (CL) a point beside a circle (not on it): a leader that only moves away from it
                elif ((start_radius-radius)*(end_radius-radius)<=0 or
                      (start_radius>radius and end_radius>radius and distance<radius+clearance)):
                    return False
            continue
        if kind not in {'line','axis','auxiliary','leader','curve','tick','indicator'} or not isinstance(geometry,(list,tuple)) or len(geometry)<2:continue
        segments=zip(geometry,geometry[1:])
        if owner:
            points=[point for c,d in segments for point in intersection_points(start,end,c,d)]
            if any(math.dist(point,start)>start_tolerance for point in points):return False
            continue
        nearby=((c,d) for c,d in segments
                if min(c[0],d[0])<=x1 and max(c[0],d[0])>=x0 and min(c[1],d[1])<=y1 and max(c[1],d[1])>=y0)
        if near_start:
            for c,d in nearby:
                gap=segment_segment_distance(start,end,c,d)
                if gap>clearance:continue
                start_gap=point_segment_distance(start,c,d)
                if start_gap<LEADER_NEAR_START_MIN_PX or gap<start_gap-1e-6:return False
            continue
        if any(segment_segment_distance(start,end,c,d)<=clearance for c,d in nearby):return False
    return True


# ---- point name on a leader that crosses a thin stroke (CL) ---------------------------------------------------------------------------------------------
# The last resort of a point name that no free place beside its point, on any clear leader, can hold (a point inside a small triangle, the centre of a small circle with
# lines through it): the name goes to the nearest free box on a straight leader from the point that crosses at most CROSSING_LEADER_MAX_CROSSINGS thin strokes
# (a segment, a dashed line, an axis, a tick or a circle) at a clear angle and away from their corners. The leader never crosses a point, a label or another leader, and
# it is marked (crossFallback) so the rendered-layout check knows it. Only layout(last_resort=True) enables it (see render-plan.mjs): a figure that composes without it is never changed.
CROSSING_LEADER_MAX_CROSSINGS=2
CROSSING_LEADER_MIN_ANGLE_DEGREES=35.0
CROSSING_LEADER_CORNER_CLEARANCE_PX=4.0
CROSSING_LEADER_MAX_RADIUS=160
CROSSING_LEADER_COORDINATE_MAX_RADIUS=300   # a wide coordinate label (a stacked fraction pair) needs a farther free box than a point name
CROSSING_LEADER_ON_STROKE_PX=0.05

def leader_crossed_strokes(start,end,obstacles,owner_ids):
    """The ids of the thin strokes (segment, dashed line, curve, axis, tick, circle) the leader start->end properly crosses with their crossing count, or None when a crossing is not allowed:
    a shallow angle, a corner, or an own line through the start (a leader may touch those only at its start)."""
    crossed={};d=(end[0]-start[0],end[1]-start[1]);length=math.hypot(*d)
    if length<=1e-9:return None
    for obstacle in obstacles:
        kind=obstacle.get('kind');geometry=obstacle.get('geometry');ident=obstacle.get('id')
        if kind=='tick' or obstacle.get('role')=='tick':continue          # a 4 px tick stub is brushed, never counted
        if kind=='circle':
            cx,cy,radius=geometry;samples=max(8,int(length/2));previous=None;hits=0
            for k in range(samples+1):
                p=(start[0]+d[0]*k/samples,start[1]+d[1]*k/samples);value=math.hypot(p[0]-cx,p[1]-cy)-radius
                if previous is not None and previous*value<0:
                    hits+=1;radial=(p[0]-cx,p[1]-cy)
                    # the angle between the leader and the circle's tangent there (90 degrees minus its angle to the radius)
                    phi=math.degrees(math.acos(min(1.0,abs(d[0]*radial[0]+d[1]*radial[1])/(length*max(1e-9,math.hypot(*radial))))))
                    if 90-phi<CROSSING_LEADER_MIN_ANGLE_DEGREES:return None
                if abs(value)>1e-6:previous=value
            if hits:crossed[ident]=hits
            continue
        if kind not in {'line','auxiliary','curve','axis','tick'} or not isinstance(geometry,(list,tuple)) or len(geometry)<2:continue
        hits=0
        for c,e in zip(geometry,geometry[1:]):
            r=(e[0]-c[0],e[1]-c[1]);den=d[0]*r[1]-d[1]*r[0]
            if abs(den)<=1e-12:continue
            q=(c[0]-start[0],c[1]-start[1]);t=(q[0]*r[1]-q[1]*r[0])/den;u=(q[0]*d[1]-q[1]*d[0])/den
            if not (-1e-9<=t<=1+1e-9 and -1e-9<=u<=1+1e-9):continue
            if ident in owner_ids:
                if t*length<=CROSSING_LEADER_ON_STROKE_PX:continue   # a line through the start is touched at the start only
                return None
            point=(start[0]+t*d[0],start[1]+t*d[1]);seg=math.hypot(*r)
            if t*length<CROSSING_LEADER_CORNER_CLEARANCE_PX or (1-t)*length<CROSSING_LEADER_CORNER_CLEARANCE_PX:return None
            if u*seg<CROSSING_LEADER_CORNER_CLEARANCE_PX or (1-u)*seg<CROSSING_LEADER_CORNER_CLEARANCE_PX:return None
            if abs(den)/(length*seg)<math.sin(math.radians(CROSSING_LEADER_MIN_ANGLE_DEGREES)):return None
            hits+=1
        if hits:crossed[ident]=hits
    return crossed if sum(crossed.values())<=CROSSING_LEADER_MAX_CROSSINGS else None

def nearest_free_box(at,w,h,safe_area,acceptable,step=6.0):
    """The free box (acceptable) of size w x h inside safe_area whose centre is nearest `at`, scanned on a grid of `step` px, or None."""
    best=None
    nx=int((safe_area.width-w)//step)+1;ny=int((safe_area.height-h)//step)+1
    if nx<=0 or ny<=0:return None
    for i in range(nx):
        for j in range(ny):
            x=safe_area.x+i*step;y=safe_area.y+j*step
            distance=math.hypot(x+w/2-at[0],y+h/2-at[1])
            if best is not None and distance>=best[0]:continue
            box=Box(x,y,w,h)
            if acceptable(box):best=(distance,box)
    return best[1] if best else None

def routed_label_box(anchor,w,h,safe_area,occupied,incident,acceptable,allow_bend=True):
    # Reuse the collision-aware route for the closest unobstructed boxes.
    step=12.0
    reach=min(180.0,max(84.0,3.0*max(w,h)))
    locations=[]
    nx=int((safe_area.width-w)//step)+1
    ny=int((safe_area.height-h)//step)+1
    for i in range(nx):
        for j in range(ny):
            x=safe_area.x+i*step
            y=safe_area.y+j*step
            center=(x+w/2,y+h/2)
            distance=math.dist(anchor,center)
            if distance<=reach:
                locations.append((distance,x,y,center))
    blocked=[]
    for _,x,y,center in sorted(locations):
        box=Box(x,y,w,h)
        if not acceptable(box) or box.expand(12).contains(Box(*anchor,0,0)):
            continue
        end=owner_leader_endpoint(box,anchor,center)
        if leader_end_visible(anchor,end,occupied,incident):
            return box,[list(anchor),list(end)]
        if allow_bend and len(blocked)<6:
            blocked.append((box,center))
    for box,center in blocked:
        end=owner_leader_endpoint(box,anchor,center)
        route=find_clear_leader_path(anchor,end,occupied,incident,safe_area)
        if route is None or len(route)<3 or not leader_end_visible(anchor,route[1],occupied,incident):
            continue
        end=owner_leader_endpoint(box,route[-2],center)
        if (box.contains(Box(*route[-2],0,0))
            or any(segment_hits_box(a,b,box) for a,b in zip(route[:-2],route[1:-1]))
            or not leader_end_visible(route[-2],end,occupied,set())
            or sum(math.dist(a,b) for a,b in zip(route[:-1],route[1:-1]+[end]))>reach*1.4):
            continue
        return box,[*route[:-1],list(end)]
    return None

def crossing_leader_placement(at,w,h,occupied,acceptable,owner_ids,allow_zero=False,max_radius=None):
    """(box, leader end, number of crossings, compass direction) of the nearest free box for a point name reached by a leader that crosses the fewest thin strokes, or None.
    allow_zero (a segment or line label's last resort): a clear leader that crosses nothing counts too (the ordinary search of such a label stops at a short reach)."""
    best=None
    # A curve is a sampled polyline: a dot drawn exactly on it can lie a few thousandths of a pixel off the sampled segment. A stroke through the dot within CROSSING_LEADER_ON_STROKE_PX is the
    # dot's own ground (the leader leaves it at its start) and is never counted as one the leader crosses.
    owner_ids=set(owner_ids)|{o.get('id') for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
        and any(point_segment_distance(at,c,d)<=CROSSING_LEADER_ON_STROKE_PX for c,d in zip(o['geometry'],o['geometry'][1:]))}
    ticks=frozenset(o['id'] for o in occupied if (o.get('kind')=='tick' or o.get('role')=='tick') and isinstance(o.get('id'),str))   # a 4 px tick stub beside the point is brushed, not avoided
    limit=CROSSING_LEADER_MAX_RADIUS if max_radius is None else max_radius
    for radius in POINT_NAME_RING_RADII:
        if radius>limit:break
        for step in range(48):
            angle=math.radians(step*7.5)
            box=Box(at[0]+radius*math.cos(angle)-w/2,at[1]+radius*math.sin(angle)-h/2,w,h)
            if not acceptable(box,owner_check=False):continue
            end=owner_leader_endpoint(box,at,(box.x+box.width/2,box.y+box.height/2))
            crossed=leader_crossed_strokes(at,end,occupied,owner_ids)
            if crossed is None:continue
            if not crossed and not allow_zero:continue    # no crossing at all: the ordinary search already tried this place
            if not leader_clear(at,end,occupied,owner_ids,near_start=True,skip_ids=frozenset(crossed)|ticks,start_tolerance=CROSSING_LEADER_ON_STROKE_PX):continue
            key=(sum(crossed.values()),radius,step)
            if best is None or key<best[0]:best=(key,box,end,step)
        if best is not None and best[0][0]==1:break       # a one-crossing leader at this radius beats anything farther out
    if best is None:return None
    key,box,end,step=best
    return box,end,key[0],('E','SE','S','SW','W','NW','N','NE')[int(((step*7.5+22.5)%360)//45)]

def find_clear_leader_path(start,end,obstacles,owner_ids,safe_area,clearance=6.0):
    """Find a bounded polyline route around line and marker obstacles.

    The first segment may leave the exact source owner. Subsequent segments
    must clear all geometry, labels, and previously placed leaders.
    """
    start=(finite(start[0]),finite(start[1]));end=(finite(end[0]),finite(end[1]))
    owner_ids=set(owner_ids or ())

    def in_safe(point):
        return safe_area.x<=point[0]<=safe_area.right and safe_area.y<=point[1]<=safe_area.bottom

    def path_is_clear(points):
        for index,(a,b) in enumerate(zip(points,points[1:])):
            owners=owner_ids if index==0 else set()
            if not leader_clear(a,b,obstacles,owners,clearance):
                return False
        return True

    direct=[start,end]
    if path_is_clear(direct):
        return [list(start),list(end)]

    candidates=set()
    for elbow in ((start[0],end[1]),(end[0],start[1])):
        if in_safe(elbow):candidates.add(elbow)
    for obstacle in obstacles:
        kind=obstacle.get('kind');geometry=obstacle.get('geometry')
        vertices=[]
        offsets=(clearance+8,clearance+16)
        if kind in {'line','axis','auxiliary','leader','curve','tick','indicator'} and isinstance(geometry,(list,tuple)):
            vertices=[tuple(point) for point in geometry]
        elif kind=='point' and isinstance(geometry,(list,tuple)) and len(geometry)>=2:
            vertices=[(geometry[0],geometry[1])];offsets=(geometry[2]+clearance+2,geometry[2]+clearance+12)
        elif kind=='circle' and isinstance(geometry,(list,tuple)) and len(geometry)>=3:
            cx,cy,radius=geometry[:3]
            for radial in (max(0.0,radius-clearance-10),radius+clearance+10):
                for index in range(16):
                    angle=2*math.pi*index/16
                    candidate=(cx+radial*math.cos(angle),cy+radial*math.sin(angle))
                    if in_safe(candidate):candidates.add(candidate)
        elif kind in {'label','conditionBox','rectangle'}:
            box=geometry if isinstance(geometry,Box) else Box(**geometry) if isinstance(geometry,dict) and {'x','y','width','height'}<=set(geometry) else None
            if box is not None:
                vertices=[(box.x,box.y),(box.right,box.y),(box.right,box.bottom),(box.x,box.bottom)]
        for vertex in vertices:
            for distance in offsets:
                for index in range(8):
                    angle=index*math.pi/4
                    candidate=(vertex[0]+distance*math.cos(angle),vertex[1]+distance*math.sin(angle))
                    if in_safe(candidate):candidates.add(candidate)

    routes=[]
    for waypoint in candidates:
        route=[start,waypoint,end]
        if path_is_clear(route):
            routes.append(route)
    if routes:
        chosen=min(routes,key=lambda route:(sum(math.dist(a,b) for a,b in zip(route,route[1:])),route[1]))
        return [list(point) for point in chosen]

    # If a one-bend detour is not enough, try a small set of page-aligned
    # corridors. They keep the route deterministic and stay inside the view.
    step=max(12.0,clearance*2)
    corridor_y=[]
    y=safe_area.y+step
    while y<safe_area.bottom-step:
        corridor_y.append(y);y+=step
    corridor_x=[]
    x=safe_area.x+step
    while x<safe_area.right-step:
        corridor_x.append(x);x+=step
    for y in corridor_y:
        route=[start,(start[0],y),(end[0],y),end]
        if path_is_clear(route):routes.append(route)
    for x in corridor_x:
        route=[start,(x,start[1]),(x,end[1]),end]
        if path_is_clear(route):routes.append(route)
    if not routes:
        # A* on a bounded visibility grid handles multiple intersecting
        # segments where a single elbow or page-aligned corridor cannot pass.
        step=12.0
        origin_x=safe_area.x+step/2;origin_y=safe_area.y+step/2
        nx=max(0,int((safe_area.width-step)//step)+1)
        ny=max(0,int((safe_area.height-step)//step)+1)
        nodes={(ix,iy):(origin_x+ix*step,origin_y+iy*step) for ix in range(nx) for iy in range(ny)}
        starts=[];goals={}
        for key,point in nodes.items():
            distance=math.dist(start,point)
            if distance<=step*2 and leader_clear(start,point,obstacles,owner_ids,clearance):starts.append((key,distance))
            distance=math.dist(end,point)
            if distance<=step*2 and leader_clear(point,end,obstacles,set(),clearance):goals[key]=distance
        if not starts or not goals:return None
        cost_by_node={};previous={};queue=[]
        for key,cost in starts:
            if cost<cost_by_node.get(key,float('inf')):
                cost_by_node[key]=cost;previous[key]=None
                heapq.heappush(queue,(cost+math.dist(nodes[key],end),cost,key))
        found=None
        directions=((-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1))
        while queue:
            _,cost,key=heapq.heappop(queue)
            if cost>cost_by_node.get(key,float('inf'))+1e-9:continue
            if key in goals:
                found=key;break
            point=nodes[key]
            for dx,dy in directions:
                neighbor=(key[0]+dx,key[1]+dy)
                if neighbor not in nodes:continue
                target=nodes[neighbor]
                if not leader_clear(point,target,obstacles,set(),clearance):continue
                next_cost=cost+math.dist(point,target)
                if next_cost<cost_by_node.get(neighbor,float('inf'))-1e-9:
                    cost_by_node[neighbor]=next_cost;previous[neighbor]=key
                    heapq.heappush(queue,(next_cost+math.dist(target,end),next_cost,neighbor))
        if found is None:return None
        grid_path=[];cursor=found
        while cursor is not None:
            grid_path.append(nodes[cursor]);cursor=previous[cursor]
        grid_path.reverse();chosen=[start,*grid_path,end]
    else:
        chosen=min(routes,key=lambda route:(sum(math.dist(a,b) for a,b in zip(route,route[1:])),tuple(route[1])))
    # Remove redundant collinear waypoints after a safe route is selected.
    simplified=list(chosen)
    index=1
    while index<len(simplified)-1:
        previous,current,following=simplified[index-1:index+2]
        owners=owner_ids if index==1 else set()
        if leader_clear(previous,following,obstacles,owners,clearance):
            simplified.pop(index)
        else:index+=1
    return [list(point) for point in simplified]

def box_segment_distance(box,a,b,samples=32):
    """Smallest distance from the box (0 inside) to the segment a-b, sampled."""
    best=math.inf
    x0,x1,y0,y1=box.x,box.right,box.y,box.bottom
    dx,dy=b[0]-a[0],b[1]-a[1]
    for i in range(samples+1):
        x=a[0]+dx*i/samples;y=a[1]+dy*i/samples
        distance=math.hypot(max(x0-x,0,x-x1),max(y0-y,0,y-y1))
        if distance==0:return 0.0
        if distance<best:best=distance
    return best

LINE_LABEL_OWN_MAX=10.0
LINE_LABEL_OTHER_MARGIN=24.0

# ownership NEAREST (E32): a label in a crowded corner (the side of a small triangle among its other sides) names its line when that line is the nearest one by this much only
RELAXED_LINE_LABEL_OWN_MAX=14.0
RELAXED_LINE_LABEL_MARGIN=4.0

def line_label_unambiguous(box,own,others,own_max=LINE_LABEL_OWN_MAX,margin=LINE_LABEL_OTHER_MARGIN):
    """A label box names its line without a leader only when its own drawn line is the nearest by a clear margin."""
    def distances(obstacle,threshold):
        geometry=obstacle['geometry']
        for c,d in zip(geometry,geometry[1:]):
            bounds=(min(c[0],d[0]),max(c[0],d[0]),min(c[1],d[1]),max(c[1],d[1]))
            if _bounds_distance(box,bounds)<=threshold+1e-9:
                yield box_segment_distance(box,c,d)

    own_distance=min(distances(own,own_max),default=math.inf)
    if own_distance>own_max:return False
    threshold=own_distance+margin
    return all(distance>=threshold for obstacle in others for distance in distances(obstacle,threshold))

def segment_on_line(owner,c,d,tolerance=0.5):
    """True when the segment c-d lies on the (infinite) line through the drawn segment `owner`: a polygon edge or a segment drawn over the line it
    labels is the same line, not another line."""
    (ax,ay),(bx,by)=owner['geometry'][0],owner['geometry'][-1];length=math.hypot(bx-ax,by-ay)
    if length<=1e-9:return False
    return all(abs((bx-ax)*(ay-p[1])-(ax-p[0])*(by-ay))/length<=tolerance for p in (c,d))

def competing_lines(owner,obstacles):
    """The other drawn lines a label could be mistaken for, with the pieces drawn over the owner's own line left out (a polygon's other edges stay)."""
    rows=[]
    for o in obstacles:
        if o.get('kind')!='line' or o is owner or not isinstance(o.get('geometry'),(list,tuple)) or len(o['geometry'])<2:continue
        pieces=[[c,d] for c,d in zip(o['geometry'],o['geometry'][1:]) if not segment_on_line(owner,c,d)]
        rows.extend({**o,'geometry':piece} for piece in pieces)
    return rows

def owner_line_incident_ids(owner,start,occupied):
    """The line a label names and every other drawn line with a piece over it that passes through the anchor: a leader may touch these only there."""
    return {owner['id']}|{o.get('id') for o in occupied if o.get('kind') in {'line','curve'} and o is not owner and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
        and any(segment_on_line(owner,c,d) and point_segment_distance(start,c,d)<=1e-3 for c,d in zip(o['geometry'],o['geometry'][1:]))}

def owner_incident_ids(start,owner_marker,occupied):
    """The point itself and every line, curve, circle or other label's leader through it: a leader may touch these only at the point."""
    incident={owner_marker['id']}|{o.get('id') for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve','leader'}
        and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
        and not (o.get('kind')=='leader' and o.get('tickOwner'))
        and any(point_segment_distance(start,c,d)<=1e-3 for c,d in zip(o['geometry'],o['geometry'][1:]))}
    incident|={o.get('id') for o in occupied if o.get('kind')=='circle' and abs(math.dist(start,o['geometry'][:2])-o['geometry'][2])<=1e-3}
    # (G18b) another dot drawn on the very same place (the end dot of a square root under a declared overlay point, say) is part of the point: the leader starts inside it
    incident|={o.get('id') for o in occupied if o.get('kind') in {'point','circle'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=3 and math.dist(start,o['geometry'][:2])<=1e-3 and o['geometry'][2]<=12}
    return incident

def line_between(start,box,occupied,incident,kinds=('line','axis','auxiliary','curve')):
    """(E31 lineBarrier) True when a line, axis or curve that does not pass through the anchor crosses the straight way from the anchor to the box: the label would read as sitting beyond it."""
    center=(box.x+box.width/2,box.y+box.height/2)
    if math.hypot(center[0]-start[0],center[1]-start[1])<=1e-9:return False
    end=owner_leader_endpoint(box,start,center)
    return any(o.get('kind') in kinds and o.get('id') not in incident and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
               and any(segment_segment_distance(start,end,c,d)<=1.0 for c,d in zip(o['geometry'],o['geometry'][1:])) for o in occupied)

def visible_owner_leader(start,box,occupied,incident,near_start=False,start_tolerance=1e-4,skip_ids=frozenset(),away_from_circles=False):
    """End of a leader from the point to the label box, or None when it would touch other geometry or hide along a line through the point."""
    end=owner_leader_endpoint(box,start,(box.x+box.width/2,box.y+box.height/2))
    return end if leader_end_visible(start,end,occupied,incident,near_start=near_start,start_tolerance=start_tolerance,skip_ids=skip_ids,away_from_circles=away_from_circles) else None

def leader_end_visible(start,end,occupied,incident,near_start=False,start_tolerance=1e-4,skip_ids=frozenset(),away_from_circles=False):
    """True when the leader start->end touches no other geometry and does not hide along a line through the point (the two tests of visible_owner_leader)."""
    if not leader_clear(start,end,occupied,incident,near_start=near_start,start_tolerance=start_tolerance,skip_ids=skip_ids,away_from_circles=away_from_circles):return False
    # A leader running along a line through the point (within 15 degrees) hides under that line: not a visible leader.
    return not any(o.get('id') in incident and o.get('kind') in {'line','axis','auxiliary','curve','leader'} and isinstance(o.get('geometry'),(list,tuple))
           and any(point_segment_distance(start,c,d)<=1e-3 and leader_hides_along(start,end,c,d) for c,d in zip(o['geometry'],o['geometry'][1:]))
           for o in occupied)

# ---- a point callout whose label is wider than any free place on a straight line from its point (OBL) ---------------------------------------------------
# A wide label on a figure shown small (a tall figure: the plot is scaled to fit the screen, the text is not) has no free box inside the ring around its point,
# and the leader that aims at the box centre of a far free box runs along its own curve (a steep curve: the free band is straight above it). The leader needs
# not aim at the centre: it may end anywhere on the edge of the box that faces its point. This last resort scans every free place nearest first and, for each,
# the centre-aimed end first and then ends along the facing edges, least turned from the centre aim first. The same two leader tests apply (clear of every stroke,
# label and dot; never within 15 degrees along a curve or line through the point), so a leader that is hard to read is never taken; it runs only after every
# ordinary place and leader failed and the caller asked for the last resort (layout(last_resort=True)), so a callout that finds a place without it is never changed. A coarse map of the cells that are certainly covered by a stroke,
# a label or a dot answers most boxes and leaders in O(1); the exact tests (acceptable, leader_end_visible) decide everything the map lets through.
OBLIQUE_LEADER_BOX_STEP_PX=8.0
OBLIQUE_LEADER_END_FRACTIONS=(.5,.4,.6,.3,.7,.2,.8,.1,.9)
OBLIQUE_CELL_PX=4.0
OBLIQUE_CLEARANCE_PX=6.0      # the clearance collision() and leader_clear() keep from a stroke, a label and a dot
OBLIQUE_PIECE_PX=24.0         # a long stroke is marked piece by piece so that each piece's bounding rectangle stays small
OBLIQUE_SAMPLE_PX=2.0

class BlockedCells:
    """The cells of a grid that lie wholly inside a stroke, label or dot grown by the clearance. A box that covers one such cell, or a leader that passes through one,
    certainly touches that obstacle (the map never refuses what the exact tests would accept); a cell only partly covered is not marked."""
    def __init__(self,area,cell=OBLIQUE_CELL_PX):
        self.x0=area.x;self.y0=area.y;self.cell=cell
        self.nx=max(1,int(math.ceil(area.width/cell)));self.ny=max(1,int(math.ceil(area.height/cell)))
        self.core=bytearray(self.nx*self.ny);self.sat=None
    def mark(self,x0,y0,x1,y1,inside):
        c=self.cell
        i0=max(0,int((x0-self.x0)//c));i1=min(self.nx-1,int((x1-self.x0)//c));j0=max(0,int((y0-self.y0)//c));j1=min(self.ny-1,int((y1-self.y0)//c))
        for j in range(j0,j1+1):
            y=self.y0+j*c
            for i in range(i0,i1+1):
                x=self.x0+i*c
                if inside(x,y) and inside(x+c,y) and inside(x,y+c) and inside(x+c,y+c):self.core[j*self.nx+i]=1
    def add(self,obstacle,for_boxes):
        """for_boxes: the obstacle as collision() sees it from a label box; otherwise as leader_clear() sees it from a leader."""
        kind=obstacle.get('kind');geometry=obstacle.get('geometry');pad=OBLIQUE_CLEARANCE_PX
        box_kinds={'label','conditionBox','tick','indicator','rectangle'} if for_boxes else {'label','conditionBox','rectangle'}
        if kind in box_kinds:
            grown=geometry if isinstance(geometry,Box) else Box(**geometry) if isinstance(geometry,dict) and {'x','y','width','height'}<=set(geometry) else None
            if grown is None:return
            grown=grown.expand(pad)
            self.mark(grown.x,grown.y,grown.right,grown.bottom,lambda x,y:grown.x<=x<=grown.right and grown.y<=y<=grown.bottom)
        elif kind=='point':
            x,y,r=geometry;reach=r if for_boxes else r+pad
            self.mark(x-reach,y-reach,x+reach,y+reach,lambda px,py:math.hypot(px-x,py-y)<=reach)
        elif kind in {'line','axis','auxiliary','leader','curve'} or (kind in {'tick','indicator'} and not for_boxes):
            if not isinstance(geometry,(list,tuple)):return
            for p,q in zip(geometry,geometry[1:]):
                pieces=max(1,int(math.ceil(math.dist(p,q)/OBLIQUE_PIECE_PX)))
                for k in range(pieces):
                    a=(p[0]+(q[0]-p[0])*k/pieces,p[1]+(q[1]-p[1])*k/pieces);b=(p[0]+(q[0]-p[0])*(k+1)/pieces,p[1]+(q[1]-p[1])*(k+1)/pieces)
                    self.mark(min(a[0],b[0])-pad,min(a[1],b[1])-pad,max(a[0],b[0])+pad,max(a[1],b[1])+pad,lambda x,y,p=p,q=q:point_segment_distance((x,y),p,q)<=pad)
    def finish(self):
        nx,ny=self.nx,self.ny;sat=[0]*((nx+1)*(ny+1))
        for j in range(ny):
            run=0
            for i in range(nx):
                run+=self.core[j*nx+i];sat[(j+1)*(nx+1)+i+1]=sat[j*(nx+1)+i+1]+run
        self.sat=sat;return self
    def box_blocked(self,box):
        c=self.cell
        i0=max(0,int(math.ceil((box.x-self.x0)/c)));i1=min(self.nx,int(math.floor((box.right-self.x0)/c)))
        j0=max(0,int(math.ceil((box.y-self.y0)/c)));j1=min(self.ny,int(math.floor((box.bottom-self.y0)/c)))
        if i1<=i0 or j1<=j0:return False
        w=self.nx+1;s=self.sat
        return s[j1*w+i1]-s[j0*w+i1]-s[j1*w+i0]+s[j0*w+i0]>0
    def leader_blocked(self,start,end):
        length=math.dist(start,end)
        if length<=1e-9:return False
        c=self.cell
        for k in range(1,int(length/OBLIQUE_SAMPLE_PX)+1):
            t=k*OBLIQUE_SAMPLE_PX/length
            i=int((start[0]+(end[0]-start[0])*t-self.x0)//c);j=int((start[1]+(end[1]-start[1])*t-self.y0)//c)
            if 0<=i<self.nx and 0<=j<self.ny and self.core[j*self.nx+i]:return True
        return False

OBLIQUE_MAX_EXACT_LEADERS=600   # a scan that has put this many leaders through the exact test without a clear one gives up (the figure has no leader to find)

def oblique_start_blocked(start,occupied,incident,skip_ids):
    """True when a stroke, label or dot that is not the point's own lies within the clearance of the point itself: no leader from it can be clear (a leader starts there)."""
    pad=OBLIQUE_CLEARANCE_PX
    for o in occupied:
        if o.get('id') in incident or o.get('id') in skip_ids:continue
        kind=o.get('kind');geometry=o.get('geometry')
        if kind in {'label','conditionBox','rectangle'}:
            box=geometry if isinstance(geometry,Box) else Box(**geometry) if isinstance(geometry,dict) and {'x','y','width','height'}<=set(geometry) else None
            if box is not None and segment_hits_box(start,start,box.expand(pad)):return True
        elif kind=='point':
            if point_segment_distance((geometry[0],geometry[1]),start,start)<=geometry[2]+pad:return True
        elif kind in {'line','axis','auxiliary','leader','curve','tick','indicator'} and isinstance(geometry,(list,tuple)) and len(geometry)>=2:
            if any(point_segment_distance(start,c,d)<=pad for c,d in zip(geometry,geometry[1:])):return True
    return False

def oblique_leader_ends(box,start):
    """The ends a leader from `start` may take on the edges of `box` that face it: the centre-aimed end first, then the edge points least turned from it."""
    centre=(box.x+box.width/2,box.y+box.height/2);aim=owner_leader_endpoint(box,start,centre)
    turned=lambda end:abs(math.atan2((end[0]-start[0])*(centre[1]-start[1])-(end[1]-start[1])*(centre[0]-start[0]),(end[0]-start[0])*(centre[0]-start[0])+(end[1]-start[1])*(centre[1]-start[1])))
    ends=[]
    for fraction in OBLIQUE_LEADER_END_FRACTIONS:
        if start[1]<=box.y:ends.append([box.x+box.width*fraction,box.y])
        if start[1]>=box.bottom:ends.append([box.x+box.width*fraction,box.bottom])
        if start[0]<=box.x:ends.append([box.x,box.y+box.height*fraction])
        if start[0]>=box.right:ends.append([box.right,box.y+box.height*fraction])
    ends.sort(key=turned)
    return [aim]+ends

def oblique_leader_placement(start,w,h,safe_area,occupied,incident,skip_ids,acceptable,min_gap=LEADER_ONLY_MIN_PX,step=OBLIQUE_LEADER_BOX_STEP_PX):
    """(box,end) of the nearest free w x h box (acceptable) whose edge takes a leader from `start` that is clear and not hidden along a curve through the point, or None."""
    nx=int((safe_area.width-w)//step)+1;ny=int((safe_area.height-h)//step)+1
    if nx<=0 or ny<=0:return None
    if oblique_start_blocked(start,occupied,incident,skip_ids):return None
    box_map=BlockedCells(safe_area);leader_map=BlockedCells(safe_area)
    for obstacle in occupied:
        box_map.add(obstacle,True)
        if obstacle.get('id') not in incident and obstacle.get('id') not in skip_ids:leader_map.add(obstacle,False)
    box_map.finish();leader_map.finish()
    places=[]
    for i in range(nx):
        for j in range(ny):
            box=Box(safe_area.x+i*step,safe_area.y+j*step,w,h)
            if box_point_distance(box,start)<min_gap or box_map.box_blocked(box):continue
            places.append((math.hypot(box.x+w/2-start[0],box.y+h/2-start[1]),j,i,box))
    places.sort(key=lambda row:row[:3])
    exact=0
    for _distance,_j,_i,box in places:
        if not acceptable(box,owner_check=False):continue
        for end in oblique_leader_ends(box,start):
            if leader_map.leader_blocked(start,end):continue
            exact+=1
            if exact>OBLIQUE_MAX_EXACT_LEADERS:return None
            if leader_end_visible(start,end,occupied,incident,skip_ids=skip_ids):return box,end
    return None

NEAR_CURVE_GAPS=(8,10,12,15,18,21)        # (G18b) px between a curve label's box and its own curve, nearest first
NEAR_CURVE_FAR_GAPS=(28,38)        # tried only when none of the above is free (the observer then judges the result)
NEAR_LINE_GAPS=(6,8,10,12)           # px between an asymptote value's box and its own dashed line
NEAR_LINE_FAR_GAPS=(16,24,34)
NEAR_CURVE_ANCHORS=(.62,.5,.74,.38,.86,.26,.94,.14,.56,.68,.44,.8,.32,.2,.08,.98)
NEAR_CURVE_END_ANCHORS=(.9,.8,.7,.6,.5,.4,.3,.2,.1)
NEAR_OTHER_MARGIN_PX=6.0
NEAR_CURVE_REACH_PX=23.5   # just inside the observer's 24 px and 12.5 px reach: a box that only just fits still counts as beside its stroke
NEAR_LINE_REACH_PX=12.0
NEAR_SLIDES=(0.0,-.35,.35,-.7,.7)
NEAR_WIDE_SLIDES=(0.0,-.2,.2,-.5,.5,-.9,.9,-1.3,1.3)   # (G18c) the finer search used only when the usual one found no centre   # fractions of the box length a candidate is slid along the stroke

def near_box_segment_distance(box,p,q):
    """Distance from the box to the segment p-q (0 when they touch)."""
    if segment_hits_box(p,q,box):return 0.0
    corners=((box.x,box.y),(box.right,box.y),(box.right,box.bottom),(box.x,box.bottom))
    return min(min(box_point_distance(box,p),box_point_distance(box,q)),min(point_segment_distance(c,p,q) for c in corners))

def near_box_polyline_distance(box,points):
    return min((near_box_segment_distance(box,a,b) for a,b in zip(points,points[1:])),default=math.inf)

def _prep_polyline(points):
    """Group consecutive segments by bounds so distance tests can skip whole spans."""
    segments=[(a,b,min(a[0],b[0]),max(a[0],b[0]),min(a[1],b[1]),max(a[1],b[1])) for a,b in zip(points,points[1:])]
    if not segments:return None

    def group(lo,hi):
        if hi-lo<=8:
            rows=segments[lo:hi]
            bounds=(min(s[2] for s in rows),max(s[3] for s in rows),min(s[4] for s in rows),max(s[5] for s in rows))
            return bounds,rows,None
        mid=(lo+hi)//2
        left,right=group(lo,mid),group(mid,hi)
        a,b=left[0],right[0]
        return (min(a[0],b[0]),max(a[1],b[1]),min(a[2],b[2]),max(a[3],b[3])),left,right

    return group(0,len(segments))

def _polyline_hits_box(box,prep):
    """Keep the same segment intersection test, skipping disjoint bounds."""
    x0,x1,y0,y1=box.x,box.right,box.y,box.bottom

    def overlaps(bounds):
        a,b,c,d=bounds
        return a<=x1 and b>=x0 and c<=y1 and d>=y0

    def hit(node):
        bounds,left,right=node
        if not overlaps(bounds):return False
        if right is None:
            return any(overlaps(row[2:]) and segment_hits_box(row[0],row[1],box) for row in left)
        return hit(left) or hit(right)

    return hit(prep)

def _bounds_distance(box,bounds):
    x0,x1,y0,y1=bounds
    return math.hypot(max(box.x-x1,0.0,x0-box.right),max(box.y-y1,0.0,y0-box.bottom))

def _prepped_distance(box,prep,limit=math.inf,stop_at_first=False):
    """Exact minimum below limit, or the first qualifying distance for an existence test."""
    if prep is None or limit<=0:return limit

    def search(node,bound,best):
        # Projection and box-edge arithmetic can round on opposite sides of a touching bound.
        if best==0 or bound>best+1e-9:return best
        _,left,right=node
        if right is None:
            for a,b,x0,x1,y0,y1 in left:
                if _bounds_distance(box,(x0,x1,y0,y1))>best+1e-9:continue
                value=near_box_segment_distance(box,a,b)
                if value<best:
                    if stop_at_first or value==0:return value
                    best=value
            return best
        dl,dr=_bounds_distance(box,left[0]),_bounds_distance(box,right[0])
        if dr<dl:left,right,dl,dr=right,left,dr,dl
        found=search(left,dl,best)
        if stop_at_first and found<best:return found
        return search(right,dr,found)

    return search(prep,_bounds_distance(box,prep[0]),limit)

def _prepped_within(box,prep,limit):
    """True when some segment of the prepared polyline is nearer than limit."""
    return _prepped_distance(box,prep,limit,stop_at_first=True)<limit

def _polyline_at(points,fraction):
    """The point at the arc-length fraction of a polyline, and the unit tangent there."""
    lengths=[math.dist(a,b) for a,b in zip(points,points[1:])];total=sum(lengths)
    if total<=1e-9:return points[0],(1.0,0.0)
    target=fraction*total;run=0.0
    for (a,b),length in zip(zip(points,points[1:]),lengths):
        if run+length>=target-1e-9 and length>1e-9:
            t=(target-run)/length;return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t),((b[0]-a[0])/length,(b[1]-a[1])/length)
        run+=length
    a,b=points[-2],points[-1];length=math.dist(a,b) or 1.0
    return b,((b[0]-a[0])/length,(b[1]-a[1])/length)

def near_candidate_centers(label,w,h,safe=None):
    """(G18b) Ordered label centres beside the label's own curve (nearCurve) or at the end of its own dashed asymptote (nearLine): the nearest gap first, the preferred anchors first and
    the side with no other stroke first. A centre whose box would be as close to another stroke as to its own is left out of the near gaps; the far gaps keep a fallback."""
    near=label['nearCurve'] if 'nearCurve' in label else label['nearLine']
    others=near['others']
    if 'nearCurve' in label:
        polylines=sorted(near['own'],key=lambda pts:-sum(math.dist(a,b) for a,b in zip(pts,pts[1:])))
        base=[sorted(pts,key=lambda point:point[0]) for pts in polylines[:1]]
        anchors=NEAR_CURVE_END_ANCHORS if near['end'] else NEAR_CURVE_ANCHORS;gaps=NEAR_CURVE_GAPS;far_gaps=NEAR_CURVE_FAR_GAPS
    else:
        a,b=near['own']
        if a[0]>b[0] or (a[0]==b[0] and a[1]<b[1]):a,b=b,a   # a = left (lower) end, b = right (upper) end
        base=[[a,b]];anchors=(.97,.9,.8,.7,.6,.5,.4,.3,.2,.1) if near['end']!='START' else (.03,.1,.2,.3,.4,.5,.6,.7,.8,.9);gaps=NEAR_LINE_GAPS;far_gaps=NEAR_LINE_FAR_GAPS
    own_points=base[0]
    out=[];far=[]
    own_prep=[_prep_polyline(pts) for pts in (near['own'] if 'nearCurve' in label else [own_points])]
    others_prep=[_prep_polyline(pts) for pts in others]
    probe_cache={}
    strokes={fraction:_polyline_at(own_points,fraction) for fraction in anchors}
    seen=set()
    def own_distance(box):
        return min(_prepped_distance(box,prep) if prep else math.inf for prep in own_prep)
    for tier,tier_gaps in ((out,gaps),(far,far_gaps)):
        seen.clear()
        for gap in tier_gaps:
            for fraction in anchors:
                point,tangent=strokes[fraction]
                normal=(-tangent[1],tangent[0])
                if fraction not in probe_cache:probe_cache[fraction]=[(side,min((math.dist((point[0]+side*normal[0]*40,point[1]+side*normal[1]*40),q) for pts in others for q in pts),default=math.inf)) for side in (1,-1)]
                probes=probe_cache[fraction]
                for side,slide in [(side,slide) for side,_ in sorted(probes,key=lambda row:-row[1]) for slide in NEAR_SLIDES]:
                    extent=abs(normal[0])*w/2+abs(normal[1])*h/2
                    shift=slide*(abs(tangent[0])*w+abs(tangent[1])*h)   # slid along the stroke: the box stays beside it but not centred on the anchor
                    cx=point[0]+side*normal[0]*(gap+extent)+tangent[0]*shift;cy=point[1]+side*normal[1]*(gap+extent)+tangent[1]*shift
                    if safe is not None:   # a box at the end of a line is slid back inside the drawing area (still beside the same stroke)
                        cx=min(max(cx,safe.x+w/2+.5),safe.right-w/2-.5);cy=min(max(cy,safe.y+h/2+.5),safe.bottom-h/2-.5)
                    key=(cx,cy)
                    if key in seen:continue
                    seen.add(key)
                    if tier is out:
                        box=Box(cx-w/2,cy-h/2,w,h);mine=own_distance(box)
                        if any(_prepped_within(box,prep,mine+NEAR_OTHER_MARGIN_PX) for prep in others_prep):continue
                    tier.append([cx,cy])
    return out+far


def near_wide_centers(near,w,h,safe=None):
    """(G18c) The finer search for a curve label that found no free place on the usual anchors (a third curve crowded by two others): every branch of its own curve (longest first), anchors
    every 2 % of the branch, more slides along the stroke, the same ownership margin. Only asked for after every usual centre was refused, so labels that fit are untouched."""
    others_prep=[_prep_polyline(pts) for pts in near['others']]
    own_prep=[_prep_polyline(pts) for pts in near['own']]
    reach_limit=math.nextafter(NEAR_CURVE_REACH_PX,math.inf)
    def own_distance(box):return min(_prepped_distance(box,prep,reach_limit) for prep in own_prep)
    wide=[]
    for pts in sorted(near['own'],key=lambda row:-sum(math.dist(a,b) for a,b in zip(row,row[1:]))):
        line=sorted(pts,key=lambda point:point[0])
        if len(line)<2:continue
        strokes=[_polyline_at(line,step/50) for step in range(1,50)]
        seen=set()
        for gap in NEAR_CURVE_GAPS:
            for point,tangent in strokes:
                normal=(-tangent[1],tangent[0])
                for side in (1,-1):
                    for slide in NEAR_WIDE_SLIDES:
                        extent=abs(normal[0])*w/2+abs(normal[1])*h/2
                        shift=slide*(abs(tangent[0])*w+abs(tangent[1])*h)
                        cx=point[0]+side*normal[0]*(gap+extent)+tangent[0]*shift;cy=point[1]+side*normal[1]*(gap+extent)+tangent[1]*shift
                        if safe is not None:cx=min(max(cx,safe.x+w/2+.5),safe.right-w/2-.5);cy=min(max(cy,safe.y+h/2+.5),safe.bottom-h/2-.5)
                        key=(cx,cy)
                        if key in seen:continue
                        seen.add(key)
                        box=Box(cx-w/2,cy-h/2,w,h);mine=own_distance(box)
                        if mine>NEAR_CURVE_REACH_PX:continue
                        if any(_prepped_within(box,prep,mine+NEAR_OTHER_MARGIN_PX) for prep in others_prep):continue
                        wide.append([cx,cy])
        if wide:break
    return wide


NEAR_LEADER_GAPS=(30,40,52,64)
NEAR_LEADER_ANCHORS=(.5,.62,.38,.74,.26,.86,.14,.94,.06,1.0,0.0)

def near_leader_placement(near,w,h,occupied,acceptable,safe):
    """(G18c) A free box for a curve label that has no room beside its stroke, tied to a vertex of its own curve by a visible leader (never crossing another stroke or label).
    Returns (box,anchor,leader end,direction) or None. The anchor is a drawn vertex of the curve (an end of it too), so the leader starts exactly on it; the box stands out
    from the vertex in any of the eight directions, the ones along the curve's own normal first."""
    for pts in sorted(near['own'],key=lambda row:-sum(math.dist(a,b) for a,b in zip(row,row[1:]))):
        line=sorted(pts,key=lambda point:point[0])
        if len(line)<2:continue
        indices=[]
        for fraction in NEAR_LEADER_ANCHORS:
            index=min(len(line)-1,max(0,int(round(fraction*(len(line)-1)))))
            if index not in indices:indices.append(index)
        for gap in NEAR_LEADER_GAPS:
            for index in indices:
                anchor=tuple(line[index]);before,after=line[max(0,index-1)],line[min(len(line)-1,index+1)]
                if any(point_segment_distance(anchor,a,b)<NEAR_OTHER_MARGIN_PX for other in near['others'] for a,b in zip(other,other[1:])):continue
                length=math.dist(before,after) or 1.0;tangent=((after[0]-before[0])/length,(after[1]-before[1])/length);normal=(-tangent[1],tangent[0])
                incident={o.get('id') for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
                          and any(point_segment_distance(anchor,c,d)<=1e-3 for c,d in zip(o['geometry'],o['geometry'][1:]))}
                incident|={o.get('id') for o in occupied if o.get('kind') in {'point','circle'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=3 and math.dist(anchor,o['geometry'][:2])<=1e-3 and o['geometry'][2]<=12}   # a dot drawn on the vertex (a square root's start) is part of it
                compass=[(math.cos(math.radians(k*22.5)),math.sin(math.radians(k*22.5)),('E','SE','S','SW','W','NW','N','NE')[int(((k*22.5+22.5)%360)//45)]) for k in range(16)]
                compass.sort(key=lambda row:-abs(row[0]*normal[0]+row[1]*normal[1]))
                for dx,dy,name in compass:
                    extent=abs(dx)*w/2+abs(dy)*h/2
                    cx=anchor[0]+dx*(gap+extent);cy=anchor[1]+dy*(gap+extent)
                    box=Box(cx-w/2,cy-h/2,w,h)
                    if not acceptable(box,owner_check=False):continue
                    end=visible_owner_leader(anchor,box,occupied,incident)
                    if end is None:continue
                    return box,anchor,end,name
    return None

def point_box_has_unambiguous_owner(box,owner,competitors):
    """Require every measured box corner to stay inside its owner's Voronoi cell."""
    ox,oy=owner['geometry'][:2]
    for x,y in ((box.x,box.y),(box.right,box.y),(box.x,box.bottom),(box.right,box.bottom)):
        owner_distance2=(x-ox)**2+(y-oy)**2
        for marker in competitors:
            cx,cy=marker['geometry'][:2]
            if (cx-ox)**2+(cy-oy)**2<1e-6:continue   # a second marker on the very same place is no competitor (G6c: a hidden construction dot under a named point)
            competitor_distance2=(x-cx)**2+(y-cy)**2
            if owner_distance2+POINT_OWNER_DISTANCE_TOLERANCE_PX2>=competitor_distance2:return False
    return True

def measured_tick_ink(fragment):
    observed=(fragment or {}).get('observedBBox')
    try:
        ink=[finite(observed[key]) for key in ('x','y','width','height')] if isinstance(observed,dict) else None
    except (ValueError,TypeError):
        return None
    return ink if ink is not None and ink[2]>0 and ink[3]>0 else None

def tick_ink_box(box,ink):
    """The rectangle the glyphs of a measured label really cover. ink=[x,y,width,height] is the ink extent the browser reported for the label's frozen fragment,
    relative to the fragment's own top-left corner (the label box). A label without that report has its box as its ink."""
    if ink is None:return box
    return Box(box.x+ink[0],box.y+ink[1],ink[2],ink[3])

def tick_leader_endpoint(box,at,ink):
    # The leader ends on the measured glyph edge.
    target=tick_ink_box(box,ink)
    return owner_leader_endpoint(target,at,[target.x+target.width/2,target.y+target.height/2])

def tick_box_respects_owner(box,at,axis,ink=None):
    """Keep a tick label on an axis-normal side of its actual owner tick.

    The rendered-layout verifier measures alignment and the gap to the axis on the label's ink rectangle, not on the (wider) typesetter box, so with an
    ink report the same test is made here on that rectangle: a position this accepts is never refused after rendering (box edge 16 away from the axis
    is 17.5 away at ink for a one-digit label at font 20)."""
    x,y=at;box=tick_ink_box(box,ink)
    if axis=='x':
        aligned=abs((box.x+box.width/2)-x)<=TICK_LABEL_ALIGNMENT_TOLERANCE
        gaps=(y-box.bottom,box.y-y)
    elif axis=='y':
        aligned=abs((box.y+box.height/2)-y)<=TICK_LABEL_ALIGNMENT_TOLERANCE
        gaps=(x-box.right,box.x-x)
    else:return False
    return aligned and any(-.01<=gap<=TICK_LABEL_MAX_EDGE_GAP for gap in gaps)

def axis_value_box_ok(box,label):
    """(AXV) THE rule for a label that names a value on an axis (a tick number, an interval end such as -4π/3, a y intercept): it must read as THAT axis's tick of its own value.
    The box is centred on its own value along the axis and one text line from the axis (tick_box_respects_owner: the same measure as a tick number, on the measured ink). A place
    that fails it reads as the other axis's value, as another line's label or as the value of another tick. Axis x or y, any graph kind: a label carries axisValue ('x'|'y') and
    axisAnchor (its point on that axis); nothing here knows which family drew it."""
    return tick_box_respects_owner(box,label.get('axisAnchor',label['at']),label['axisValue'],label.get('tickInk'))

def axis_anchor_retry(label):
    """The way an axis value label is placed when its ordinary place (the author's anchor, the ordinary gaps) does not read as its tick: on the axis point itself, one text line
    to either side like a tick number. Only tried after the ordinary attempt failed, so a label that already reads as its tick is placed exactly as before."""
    on_x=label['axisValue']=='x'
    return {**label,'at':list(label['axisAnchor']),'directions':('S','N') if on_x else ('W','E'),'preferred':'S' if on_x else 'W','gaps':TICK_LABEL_GAPS,'centered':True,'_axisRetry':True}

def _segment_intersection(a,b):
    if len(a)!=2 or len(b)!=2:return None
    u=(a[1][0]-a[0][0],a[1][1]-a[0][1]);v=(b[1][0]-b[0][0],b[1][1]-b[0][1]);w=(b[0][0]-a[0][0],b[0][1]-a[0][1])
    cross=lambda p,q:p[0]*q[1]-p[1]*q[0]
    determinant=cross(u,v)
    if abs(determinant)<1e-12:return None
    t=cross(w,v)/determinant;s=cross(w,u)/determinant
    if not -1e-8<=t<=1+1e-8 or not -1e-8<=s<=1+1e-8:return None
    return (a[0][0]+t*u[0],a[0][1]+t*u[1])

# ---- angle labels outside their angle (E12) -----------------------------------------------------------------------------------------------
# An angle label belongs to its own arc. It never stands inside another angle mark's sector (the wedge up to that mark's outermost arc), and when the
# angle holds no room for it (a narrow wedge crowded with lines, a vertex with several angles) it goes outside the angle on a visible leader that starts
# ON its own outermost arc: at the arc's middle or, for a narrow angle, at an end of the arc (on a ray) leaving across that ray. A leader never crosses a line.
ANGLE_OUTSIDE_LEADER_LENGTHS=(14,20,28,38,50,64,80,100,125)
ANGLE_OUTSIDE_LEADER_STEP_DEGREES=15
ANGLE_OUTSIDE_LEADER_ARC_FRACTIONS=(0.5,0.3,0.7,0.15,0.85,0.0,1.0)   # where along the outermost arc (from its first ray to its last) the leader may start
ANGLE_LEADER_RAY_CROSSING_MIN_SIN=0.5      # a leader leaving an arc end points 30 degrees or more away from the ray (never grazes along it)
ANGLE_LEADER_OWN_RAY_CLEARANCE=3.0         # while it does not cross the ray, the leader keeps this far from it

def sector_contains(point,sector,margin=2.0):
    """True when the point lies inside the sector (vertex, start direction, signed sweep, radius): within the swept wedge and within radius+margin."""
    (vx,vy),start,delta,radius=sector
    dx,dy=point[0]-vx,point[1]-vy
    if math.hypot(dx,dy)>radius+margin:return False
    if math.hypot(dx,dy)<=1e-9:return True
    theta=math.atan2(dy,dx)
    return ((theta-start) if delta>0 else (start-theta))%(2*math.pi)<=abs(delta)+1e-9

def box_point_distance(box,point):
    """Distance from the point to the nearest point of the box (0 inside)."""
    return math.hypot(max(box.x-point[0],0,point[0]-box.right),max(box.y-point[1],0,point[1]-box.bottom))

def box_in_other_sectors(box,sectors):
    """True when the box centre lies inside some other angle mark's sector."""
    center=(box.x+box.width/2,box.y+box.height/2)
    return any(sector_contains(center,sector) for sector in sectors)

def point_in_wedge(point,vertex,start,delta,slack_degrees=0.5):
    """True when the point lies within the angular range an angle mark sweeps (vertex, start direction, signed sweep), at any distance from the vertex."""
    dx,dy=point[0]-vertex[0],point[1]-vertex[1]
    if math.hypot(dx,dy)<=1e-9:return True
    offset=((math.atan2(dy,dx)-start) if delta>0 else (start-math.atan2(dy,dx)))%(2*math.pi)
    slack=math.radians(slack_degrees)
    return offset<=abs(delta)+slack or offset>=2*math.pi-slack

def box_touches_wedge(box,wedge):
    """True when the box centre or any corner lies within the wedge an angle mark sweeps (labelPlacement LEADER keeps the whole label outside its angle)."""
    points=((box.x+box.width/2,box.y+box.height/2),(box.x,box.y),(box.right,box.y),(box.x,box.bottom),(box.right,box.bottom))
    return any(point_in_wedge(point,wedge['vertex'],wedge['start'],wedge['delta']) for point in points)

def lines_through_vertex(occupied,vertex,start,delta):
    """(own rays, other lines through the vertex): the drawn segments of the angle's two rays, and every other drawn line that also meets the vertex
    (a dashed line splitting the angle, a third ray). Each entry is (obstacle, segment start, segment end)."""
    own,other=[],[]
    for obstacle in occupied:
        geometry=obstacle.get('geometry')
        if obstacle.get('kind') not in {'line','auxiliary'} or not isinstance(geometry,(list,tuple)) or len(geometry)<2:continue
        for c,d in zip(geometry,geometry[1:]):
            if point_segment_distance(vertex,c,d)>1e-3:continue
            along=any(leader_along(vertex,(vertex[0]+math.cos(direction),vertex[1]+math.sin(direction)),c,d,0.5) for direction in (start,start+delta))
            (own if along else other).append((obstacle,c,d))
    return own,other

def angle_leader_clear(start,end,occupied,owner_ids,rays,through,outward=None):
    """leader_clear for a leader that starts on an angle's outermost arc. A line through the vertex that is not one of the angle's rays may run close
    to the start (it splits the arc) but is never crossed. The angle's own rays keep the leader clear; when the leader starts at an END of the arc
    (on a ray) it must leave across that ray's outside: `outward` is the ray's outward normal, and the leader then points at least 30 degrees away from
    the ray and touches it only at its start (a leader never crosses a drawn line: the rendered-layout verifier rejects any crossing)."""
    skipped={id(obstacle) for obstacle,_c,_d in rays}
    through_ids={obstacle.get('id') for obstacle,_c,_d in through}
    if not leader_clear(start,end,[o for o in occupied if id(o) not in skipped],set(owner_ids)|through_ids):return False
    u=(end[0]-start[0],end[1]-start[1]);length=math.hypot(*u)
    for _obstacle,c,d in rays:
        if outward is not None and point_segment_distance(start,c,d)<=1e-3:
            if length<=1e-9 or (u[0]*outward[0]+u[1]*outward[1])/length<ANGLE_LEADER_RAY_CROSSING_MIN_SIN:return False
        elif segment_segment_distance(start,end,c,d)<=ANGLE_LEADER_OWN_RAY_CLEARANCE:return False
    return True

def angle_outside_leader(label,w,h,occupied,acceptable,owner_ids):
    """A box for an angle label beside its angle, with a leader that starts on the angle's outermost arc: (box, leader start, leader end, direction)
    or None. Shorter leaders first; for one length the arc's middle first, then points nearer each ray, then the two ends of the arc (where the arc
    meets a ray: the only place from which a leader reaches the outside of a narrow angle without crossing a line); at one start the directions
    nearest to the perpendicular of the nearer ray come first."""
    ws=label['wedgeSearch'];vertex=ws['vertex'];radius=ws['arcRadius'];first=ws['start'];delta=ws['delta']
    sign=1 if delta>0 else -1
    own,through=lines_through_vertex(occupied,vertex,first,delta)
    normals=(first-sign*math.pi/2,first+delta+sign*math.pi/2)          # outward normal of the first ray / of the last ray
    steps=int(360/ANGLE_OUTSIDE_LEADER_STEP_DEGREES)
    for length in ANGLE_OUTSIDE_LEADER_LENGTHS:
        for fraction in ANGLE_OUTSIDE_LEADER_ARC_FRACTIONS:
            angle=first+delta*fraction
            start=(vertex[0]+radius*math.cos(angle),vertex[1]+radius*math.sin(angle))
            near=normals[0] if fraction<=0.5 else normals[1]
            outward=None
            if fraction<=0.0:outward=(math.cos(normals[0]),math.sin(normals[0]))
            elif fraction>=1.0:outward=(math.cos(normals[1]),math.sin(normals[1]))
            directions=sorted((near+2*math.pi*k/steps for k in range(steps)),key=lambda theta:(round(abs((theta-near+math.pi)%(2*math.pi)-math.pi),9),theta%(2*math.pi)))
            for theta in directions:
                ux,uy=math.cos(theta),math.sin(theta)
                end=[start[0]+length*ux,start[1]+length*uy]
                tx=math.inf if abs(ux)<=1e-12 else (w/2)/abs(ux)
                ty=math.inf if abs(uy)<=1e-12 else (h/2)/abs(uy)
                reach=min(tx,ty);center=(end[0]+ux*reach,end[1]+uy*reach)
                box=Box(center[0]-w/2,center[1]-h/2,w,h)
                if not acceptable(box):continue
                if not angle_leader_clear(start,end,occupied,owner_ids,own,through,outward):continue
                return box,start,owner_leader_endpoint(box,start,center),('E','SE','S','SW','W','NW','N','NE')[int(((math.degrees(theta)%360)+22.5)%360//45)]
    return None

def angle_crossing_leader(label,w,h,occupied,acceptable,owner_ids):
    """(FC) The last resort of an angle label (only layout(last_resort=True) enables it): the label has no place inside its angle and no clear leader outside it, because the angle sits
    inside a closed cell (a point inside a triangle, every ray drawn to a vertex). The nearest free box on a straight leader that starts on the angle's outermost arc and crosses at most
    CROSSING_LEADER_MAX_CROSSINGS thin strokes (a side, a line through the vertex, another angle's arc) at a clear angle; it never crosses the angle's own two rays, a point or a label.
    A stroke drawn through the leader's start (another angle's arc of the same radius) is the arc's own ground. Returns (box, start, end, direction, crossings) or None."""
    ws=label['wedgeSearch'];vertex=ws['vertex'];radius=ws['arcRadius'];first=ws['start'];delta=ws['delta']
    own,through=lines_through_vertex(occupied,vertex,first,delta)
    own_ids={obstacle.get('id') for obstacle,_c,_d in own}
    ticks=frozenset(o['id'] for o in occupied if (o.get('kind')=='tick' or o.get('role')=='tick') and isinstance(o.get('id'),str))
    steps=int(360/ANGLE_OUTSIDE_LEADER_STEP_DEGREES);best=None
    for fraction in ANGLE_OUTSIDE_LEADER_ARC_FRACTIONS:
        if fraction<=0.0 or fraction>=1.0:continue        # a leader leaving across one of the angle's own rays is the ordinary search's business
        angle=first+delta*fraction
        start=(vertex[0]+radius*math.cos(angle),vertex[1]+radius*math.sin(angle))
        ground={o.get('id') for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
            and any(point_segment_distance(start,c,d)<=CROSSING_LEADER_ON_STROKE_PX for c,d in zip(o['geometry'],o['geometry'][1:]))}
        fixed=set(owner_ids)|own_ids|ground
        for length in ANGLE_OUTSIDE_LEADER_LENGTHS:
            for k in range(steps):
                theta=2*math.pi*k/steps;ux,uy=math.cos(theta),math.sin(theta)
                end=[start[0]+length*ux,start[1]+length*uy]
                tx=math.inf if abs(ux)<=1e-12 else (w/2)/abs(ux);ty=math.inf if abs(uy)<=1e-12 else (h/2)/abs(uy)
                reach=min(tx,ty);center=(end[0]+ux*reach,end[1]+uy*reach);box=Box(center[0]-w/2,center[1]-h/2,w,h)
                if not acceptable(box):continue
                crossed=leader_crossed_strokes(start,end,occupied,fixed)
                if not crossed:continue                    # nothing crossed: the ordinary outside search already tried this place
                if not leader_clear(start,end,occupied,fixed,near_start=True,skip_ids=frozenset(crossed)|ticks,start_tolerance=CROSSING_LEADER_ON_STROKE_PX):continue
                key=(sum(crossed.values()),length,fraction,k)
                if best is None or key<best[0]:best=(key,box,start,end,center,theta)
    if best is None:return None
    key,box,start,end,center,theta=best
    return box,start,owner_leader_endpoint(box,start,center),('E','SE','S','SW','W','NW','N','NE')[int(((math.degrees(theta)%360)+22.5)%360//45)],key[0]

def angle_labels_first_order(label):
    """The second-pass order: at one priority the angle labels go first, the narrowest angle first (a label inside a nested angle is placed before the
    wider angle whose sector contains it), then every other label as in the first pass."""
    wedge=label.get('wedgeSearch')
    return (label.get('priority',2),0 if wedge else 1,abs(wedge['delta']) if wedge else 0.0,label['id'])

# ---- region labels on a leader (E32) ------------------------------------------------------------------------------------------------------------------
# A region whose label does not fit inside it (or that a drawn line cuts into small cells) writes the label OUTSIDE, on a straight leader that starts on the region's outer
# boundary and runs away from it. The label box stays out of this region and every other filled region (and off their boundaries), and the leader crosses no stroke and enters
# no filled region.
REGION_LEADER_CLEARANCE_PX=3.0
REGION_LEADER_DOT_RADIUS_PX=2.4     # the dot a region value's leader starts on
REGION_LEADER_MIN_ALIGNMENT=0.3     # a compass box direction must point at least this much (cosine) along the anchor's outward normal
REGION_LEADER_SAMPLE_STEP_PX=4.0

def point_in_even_odd(point,polygons):
    inside=False
    for poly in polygons:
        for (ax,ay),(bx,by) in zip(poly,poly[1:]+poly[:1]):
            if (ay>point[1])!=(by>point[1]) and point[0]<(bx-ax)*(point[1]-ay)/(by-ay)+ax:inside=not inside
    return inside

def box_outside_regions(box,region_polygons):
    """True when no part of the box lies in any of the regions (each an even-odd list of screen polygons) or within REGION_LEADER_CLEARANCE_PX of their boundaries."""
    probes=[(box.x+box.width*i/4,box.y+box.height*j/2) for i in range(5) for j in range(3)]
    padded=box.expand(REGION_LEADER_CLEARANCE_PX)
    for polygons in region_polygons:
        if any(point_in_even_odd(p,polygons) for p in probes):return False
        if any(segment_hits_box(a,b,padded) for poly in polygons for a,b in zip(poly,poly[1:]+poly[:1])):return False
    return True

def leader_avoids_regions(start,end,region_polygons,skip=3.0):
    """True when the leader enters none of the regions after its first `skip` px (it starts on the boundary of its own region)."""
    length=math.dist(start,end)
    if length<=1e-9:return False
    steps=max(2,int(length//REGION_LEADER_SAMPLE_STEP_PX))
    for k in range(steps+1):
        d=length*k/steps
        if d<skip:continue
        point=(start[0]+(end[0]-start[0])*d/length,start[1]+(end[1]-start[1])*d/length)
        if any(point_in_even_odd(point,polygons) for polygons in region_polygons):return False
    return True

def region_inner_leader_placement(label,w,h,occupied,acceptable):
    """(box, leader start, leader end, direction) for a region value standing OUTSIDE its region on a leader that starts on a dot INSIDE it (never on the boundary, where it would
    read as the length of the side or radius it touches). The dot lies in no other filled region and well clear of every stroke and point (the engine chose the spots); the leader
    leaves the region once, through its boundary at a clear angle, crosses no other stroke, enters no filled region again and hits no label or point; the shortest leader wins."""
    site=label['regionLeader'];own=site['polygons']
    others=[row['polygons'] for row in site.get('regions',[]) if row.get('id')!=label.get('target')]
    all_regions=[own]+others
    strokes=[]
    for o in occupied:
        g=o.get('geometry')
        if o.get('kind') in {'line','axis','auxiliary','curve','leader'} and isinstance(g,(list,tuple)) and len(g)>=2:
            strokes+=list(zip(g,g[1:]))
        elif o.get('kind')=='circle' and isinstance(g,(list,tuple)) and len(g)>=3:
            cx,cy,r=g[:3];ring=[(cx+r*math.cos(k*math.pi/36),cy+r*math.sin(k*math.pi/36)) for k in range(73)];strokes+=list(zip(ring,ring[1:]))
    discs=[tuple(o['geometry']) for o in occupied if o.get('kind')=='point' and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=3]
    boxes_taken=[o['geometry'] if isinstance(o.get('geometry'),Box) else Box(**o['geometry']) for o in occupied if o.get('kind') in {'label','conditionBox','rectangle'} and (isinstance(o.get('geometry'),Box) or (isinstance(o.get('geometry'),dict) and {'x','y','width','height'}<=set(o['geometry'])))]
    sides=[[tuple(q) for q in o['geometry']] for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2]
    sides+=[[(o['geometry'][0]+o['geometry'][2]*math.cos(k*math.pi/36),o['geometry'][1]+o['geometry'][2]*math.sin(k*math.pi/36)) for k in range(73)] for o in occupied if o.get('kind')=='circle' and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=3]
    near=site.get('near')
    def under_label(at):
        for box in boxes_taken:
            pad=box.expand(REGION_INNER_DOT_LABEL_PX)
            if pad.x<=at[0]<=pad.right and pad.y<=at[1]<=pad.bottom:return True
        return False
    usable=lambda rows:[row for row in rows if not any(point_in_even_odd(tuple(row['at']),polygons) for polygons in others) and not under_label(row['at'])]
    best=region_inner_best(usable(site.get('inner',[])+site.get('innerMore',[])),own,all_regions,strokes,discs,boxes_taken,site,w,h,acceptable,[] if site.get('sideExempt') else sides)   # a value that names its region or its area unit may stand beside a boundary
    if best is None:return None
    _,box,start,end=best
    theta=math.degrees(math.atan2(end[1]-start[1],end[0]-start[0]))%360
    return box,start,end,('E','SE','S','SW','W','NW','N','NE')[int(((theta+22.5)%360)//45)]

REGION_SIDE_SPAN=(0.05,0.95)           # the stretch of a drawn side (as a fraction of it) beside which a label reads as that side's length; past its ends a label does not
REGION_SIDE_NEAR_PX=48.0                # 'beside': the label's box within this of the side

def stroke_position(points,p):
    """(fraction of the stroke's length at the point of the stroke nearest to p, that distance) for a stroke given as a polyline (a straight side, an arc, a curve, a circle's ring)."""
    total=sum(math.dist(a,b) for a,b in zip(points,points[1:]))
    if total<1e-9:return 0.0,math.dist(points[0],p)
    best=(float('inf'),0.0);run=0.0
    for a,b in zip(points,points[1:]):
        length=math.dist(a,b)
        if length>1e-12:
            u=max(0.0,min(1.0,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/(length*length)))
            d=math.hypot(p[0]-a[0]-u*(b[0]-a[0]),p[1]-a[1]-u*(b[1]-a[1]))
            if d<best[0]:best=(d,run+u*length)
        run+=length
    return best[1]/total,best[0]

REGION_BOUNDARY_RUN_TOLERANCE_PX=2.5    # a point of a drawn circle or curve lies on the region's boundary when it is this near it

def boundary_run(points,exit_point,own):
    """The stretch of a drawn circle / curve (a polyline) that is THIS region's boundary and holds the exit point: a sector's arc out of the whole circle drawn, never the circle's other side
    (a closed circle has no ends, so measured whole, every place would lie within 5-95 % of it). A straight 2-point side is kept whole. Fewer than 2 points on the boundary: the two vertices nearest the exit."""
    if len(points)<=2 or not own:return points
    edges=[(poly[i],poly[(i+1)%len(poly)]) for poly in own for i in range(len(poly))]
    closed=math.dist(points[0],points[-1])<1e-6
    ring=points[:-1] if closed else list(points)
    on=[min(point_segment_distance(p,a,b) for a,b in edges)<=REGION_BOUNDARY_RUN_TOLERANCE_PX for p in ring]
    n=len(ring);near=min(range(n),key=lambda k:math.dist(ring[k],exit_point))
    if not on[near]:
        # the exit lies between vertices: take the nearest vertex that is on the boundary
        candidates=[k for k in range(n) if on[k]]
        if not candidates:return points
        near=min(candidates,key=lambda k:math.dist(ring[k],exit_point))
    start=end=near
    while on[(start-1)%n] and (start-1)%n!=end and (closed or start-1>=0):start=(start-1)%n
    while on[(end+1)%n] and (end+1)%n!=start and (closed or end+1<n):end=(end+1)%n
    run=[ring[start]]
    k=start
    while k!=end:
        k=(k+1)%n;run.append(ring[k])
    return run if len(run)>=2 else [ring[near],ring[(near+1)%n] if closed or near+1<n else ring[near-1]]

def boundary_is_whole_closed(points,own):
    """True when a drawn closed curve (a circle's ring) is the region's boundary ALL round (a disk): it has no ends, so there is no stretch to measure along, only the distance to it."""
    if len(points)<=3 or not own or math.dist(points[0],points[-1])>=1e-6:return False
    edges=[(poly[i],poly[(i+1)%len(poly)]) for poly in own for i in range(len(poly))]
    return all(min(point_segment_distance(p,a,b) for a,b in edges)<=REGION_BOUNDARY_RUN_TOLERANCE_PX for p in points[:-1])

def label_reads_as_side(box,exit_point,sides,own=None):
    """True when the label stands right beside the drawn boundary its leader crosses: that boundary counts as ONE side (a straight side, or, of a drawn circle or curve, the stretch that is this
    region's boundary: a sector's arc), and any part of the label's box within 48 px of it and along 5-95 % of its length reads as that side's length (a sector's value right beside its arc
    reads as the arc's length), not as the value of the region."""
    probes=[(box.x+box.width*i/4,box.y+box.height*j/2) for i in range(5) for j in range(3)]
    for points in sides:
        if stroke_position(points,exit_point)[1]>REGION_INNER_EXIT_TOLERANCE_PX:continue
        if boundary_is_whole_closed(points,own):
            # a closed boundary that is all of the region's boundary has no ends: any label within 48 px of it reads as its length, however far round it stands from the seam
            if any(stroke_position(points,q)[1]<=REGION_SIDE_NEAR_PX for q in probes):return True
            continue
        points=boundary_run(points,exit_point,own)
        near=[stroke_position(points,q) for q in probes]
        close=[t for t,d in near if d<=REGION_SIDE_NEAR_PX]
        if close and max(close)>REGION_SIDE_SPAN[0] and min(close)<REGION_SIDE_SPAN[1]:return True
    return False

REGION_INNER_DEPTH_BUCKET_PX=4.0        # dots whose room differs by less than this count as equally deep: then the shortest leader wins

def region_inner_best(dots,own,all_regions,strokes,discs,boxes_taken,site,w,h,acceptable,sides):
    """The best (score, box, start, end). The dots come roomiest first: the deepest dot that lets a leader out wins (a dot deep in its region reads as that region's value; one hugging a side reads
    as the side's length), then the shortest leader. A label that would stand beside the side its leader crosses is refused: it reads as the length of that side, and no place at
    all is better than that (the caller then writes the value inside the region or refuses the figure)."""
    best=None
    for row in dots:
        depth=int(row['clear']//REGION_INNER_DEPTH_BUCKET_PX)
        if best is not None and -depth>best[0][0]:break
        start=tuple(row['at'])
        for step in range(16):
            angle=math.radians(step*22.5);u=(math.cos(angle),math.sin(angle))
            exit_d=None
            for d in range(1,700):
                if not point_in_even_odd((start[0]+u[0]*d,start[1]+u[1]*d),own):exit_d=d;break
            if exit_d is None:continue
            exit_point=(start[0]+u[0]*exit_d,start[1]+u[1]*exit_d)
            support=abs(u[0])*w/2+abs(u[1])*h/2
            for gap in site['gaps']:
                reach=gap+support
                center=(exit_point[0]+u[0]*reach,exit_point[1]+u[1]*reach)
                found=None
                for box in [Box(center[0]-w/2,center[1]-h/2,w,h)]:
                    if not acceptable(box,owner_check=False) or not box_outside_regions(box,all_regions):continue
                    end=owner_leader_endpoint(box,start,(box.x+box.width/2,box.y+box.height/2))
                    if label_reads_as_side(box,exit_point,sides,own):continue
                    if region_inner_leader_ok(start,end,exit_point,u,own,all_regions,strokes,discs,boxes_taken):found=(box,end)
                if found is not None:
                    box,end=found;length=math.dist(start,end)
                    score=(-depth,round(length,1))
                    if best is None or score<best[0]:best=(score,box,start,end)
                    break
    return best

REGION_INNER_DOT_LABEL_PX=6.0
REGION_INNER_EXIT_TOLERANCE_PX=3.0      # a stroke the leader crosses within this of the point where it leaves its region is that region's own boundary
REGION_INNER_MIN_EXIT_ANGLE_DEGREES=30.0

def region_inner_leader_ok(start,end,exit_point,unit,own,all_regions,strokes,discs,boxes):
    length=math.dist(start,end)
    d_exit=math.dist(start,exit_point)
    if length<=d_exit+4.0:return False
    d=(end[0]-start[0],end[1]-start[1])
    steps=max(2,int(length//REGION_LEADER_SAMPLE_STEP_PX))
    for k in range(steps+1):
        t=length*k/steps
        point=(start[0]+d[0]*t/length,start[1]+d[1]*t/length)
        if t<d_exit-1.5:
            if any(point_in_even_odd(point,polygons) for polygons in all_regions[1:]):return False
        elif t>d_exit+1.5:
            if any(point_in_even_odd(point,polygons) for polygons in all_regions):return False
    for c,e in strokes:
        r=(e[0]-c[0],e[1]-c[1]);den=d[0]*r[1]-d[1]*r[0]
        q=(c[0]-start[0],c[1]-start[1])
        if abs(den)>1e-12:
            t=(q[0]*r[1]-q[1]*r[0])/den;u=(q[0]*d[1]-q[1]*d[0])/den
            if -1e-9<=t<=1+1e-9 and -1e-9<=u<=1+1e-9:
                hit=(start[0]+d[0]*t,start[1]+d[1]*t)
                if math.dist(hit,exit_point)>REGION_INNER_EXIT_TOLERANCE_PX:return False
                chord=math.hypot(*r)
                if chord>1e-9:
                    cosine=abs(d[0]*r[0]+d[1]*r[1])/(length*chord)
                    if math.degrees(math.asin(min(1.0,math.sqrt(max(0.0,1-cosine*cosine)))))<REGION_INNER_MIN_EXIT_ANGLE_DEGREES:return False
                continue
        if segment_segment_distance(start,end,c,e)<=2.0 and point_segment_distance(exit_point,c,e)>REGION_INNER_EXIT_TOLERANCE_PX:return False
    for x,y,radius in discs:
        if point_segment_distance((x,y),start,end)<=radius+4.0:return False
    for box in boxes:
        if segment_hits_box(start,end,box.expand(3.0)):return False
    return True

REGION_VALUE_NAME_GAP_PX=28.0          # a region's bare value (36) this near a point name (B) on one text line reads as one token (36 B) and may be taken for a length or a name
REGION_VALUE_NAME_ROW_FRACTION=0.15    # 'one text line': the two boxes overlap vertically by at least this fraction of the shorter one (their lines need not be level)

def beside_point_name(box,occupied):
    """True when the box stands on one text line with a point name (a label whose id ends in -name) closer than REGION_VALUE_NAME_GAP_PX."""
    for o in occupied:
        if o.get('kind')!='label' or not str(o.get('id','')).endswith('-name'):continue
        g=o['geometry']
        if min(box.bottom,g.bottom)-max(box.y,g.y)<REGION_VALUE_NAME_ROW_FRACTION*min(box.height,g.height):continue
        if max(g.x-box.right,box.x-g.right)<REGION_VALUE_NAME_GAP_PX:return True
    return False

def region_leader_placement(label,w,h,occupied,acceptable):
    """(box, leader start, leader end, direction) for a region label standing outside its region on a leader, or None. A bare value (no name=, no unit sign) first keeps clear of the point names;
    when no place does, the old places are used as before (the observer then decides)."""
    if '=' not in str(label.get('text','')):
        guarded=lambda box,owner_check=True:acceptable(box,owner_check=owner_check) and not beside_point_name(box,occupied)
        found=_region_leader_placement(label,w,h,occupied,guarded)
        if found is not None:return found
    return _region_leader_placement(label,w,h,occupied,acceptable)

def _region_leader_placement(label,w,h,occupied,acceptable):
    """(box, leader start, leader end, direction) for a region label standing outside its region on a leader from the region's boundary, or None."""
    if label['regionLeader'].get('inner') is not None:return region_inner_leader_placement(label,w,h,occupied,acceptable)
    site=label['regionLeader'];own=site['polygons']
    all_regions=[own]+[row['polygons'] for row in site.get('regions',[]) if row.get('id')!=label.get('target')]
    anchors=list(site['anchors']);near=site.get('near')
    if near is not None:anchors.sort(key=lambda row:math.dist(row['at'],near))
    for row in anchors:
        start=tuple(row['at']);normal=tuple(row['normal'])
        incident={o.get('id') for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
                  and any(point_segment_distance(start,c,d)<=0.5 for c,d in zip(o['geometry'],o['geometry'][1:]))}
        incident|={o.get('id') for o in occupied if o.get('kind')=='circle' and abs(math.dist(start,o['geometry'][:2])-o['geometry'][2])<=0.5}
        support=abs(normal[0])*w/2+abs(normal[1])*h/2
        for gap in site['gaps']:
            reach=gap+support;center=(start[0]+normal[0]*reach,start[1]+normal[1]*reach)
            boxes=[Box(center[0]-w/2,center[1]-h/2,w,h)]
            for direction in DIRECTIONS:
                dx=1 if 'E' in direction else -1 if 'W' in direction else 0;dy=1 if 'S' in direction else -1 if 'N' in direction else 0
                if (dx*normal[0]+dy*normal[1])/math.hypot(dx,dy)<REGION_LEADER_MIN_ALIGNMENT:continue
                boxes.append(candidate(start,w,h,direction,gap))
            for box in boxes:
                if not acceptable(box,owner_check=False) or not box_outside_regions(box,all_regions):continue
                end=visible_owner_leader(start,box,occupied,incident)
                if end is None or not leader_avoids_regions(start,end,all_regions):continue
                theta=math.degrees(math.atan2(end[1]-start[1],end[0]-start[0]))%360
                return box,start,end,('E','SE','S','SW','W','NW','N','NE')[int(((theta+22.5)%360)//45)]
    return None

def arc_leader_placement(label,w,h,occupied,acceptable):
    """(box, leader start, leader end, direction) for an arc label on a leader from its own arc (E32): the outer side of the arc first (every anchor, the shortest leader first), the
    inner side only when no outside place is free (a label inside a lens would take the room of the lens's own value); every box clear of the marks and the leader clear of every
    stroke but the arc it starts on."""
    site=label['arcLeader'];owner_ids=set(site['ownerIds'])
    for sign in (1,-1):
        for row in site['anchors']:
            start=tuple(row['at']);normal=tuple(row['normal'])
            incident=owner_ids|{o.get('id') for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
                                and any(point_segment_distance(start,c,d)<=0.5 for c,d in zip(o['geometry'],o['geometry'][1:]))}
            incident|={o.get('id') for o in occupied if o.get('kind')=='circle' and abs(math.dist(start,o['geometry'][:2])-o['geometry'][2])<=0.5}
            direction_vector=(normal[0]*sign,normal[1]*sign);support=abs(direction_vector[0])*w/2+abs(direction_vector[1])*h/2
            for gap in site['gaps']:
                reach=gap+support;center=(start[0]+direction_vector[0]*reach,start[1]+direction_vector[1]*reach)
                boxes=[Box(center[0]-w/2,center[1]-h/2,w,h)]
                for name in DIRECTIONS:
                    dx=1 if 'E' in name else -1 if 'W' in name else 0;dy=1 if 'S' in name else -1 if 'N' in name else 0
                    if (dx*direction_vector[0]+dy*direction_vector[1])/math.hypot(dx,dy)<REGION_LEADER_MIN_ALIGNMENT:continue
                    boxes.append(candidate(start,w,h,name,gap))
                for box in boxes:
                    if not acceptable(box,owner_check=False):continue
                    end=visible_owner_leader(start,box,occupied,incident)
                    if end is None:continue
                    theta=math.degrees(math.atan2(end[1]-start[1],end[0]-start[0]))%360
                    return box,start,end,('E','SE','S','SW','W','NW','N','NE')[int(((theta+22.5)%360)//45)]
    return None

# ---- labelHints (spec side fine tuning of one label, the same shape for every label kind) ---------------------------------------------------------------------
# labelHints: {"<labelId>": {"prefer": "above"|"below"|"left"|"right"|"above-right"|"above-left"|"below-right"|"below-left" (or N NE E SE S SW W NW),
#                           "nudge": [dx, dy] figure px (to the right / down are positive, at most 60 each), "leader": true}}
# prefer: the side tried first. nudge: after the layout has chosen the box, it is moved by [dx,dy] - kept only when the moved box is still free (no other label, mark or curve), and
# for a label tied to its object by a leader the leader is drawn again to the moved box (otherwise the unmoved box stays). leader: the label stands outside its object on a leader
# (a region label: LEADER placement). The hint never removes a label and every check of the layout and of the observers still applies to the place it ends in.
HINT_DIRECTIONS={'above':'N','below':'S','left':'W','right':'E','above-right':'NE','above-left':'NW','below-right':'SE','below-left':'SW',**{name:name for name in DIRECTIONS}}
HINT_NUDGE_MAX_PX=60.0
HINT_KEYS={'prefer','nudge','leader'}

def apply_label_hints(labels,hints):
    """Validate spec['labelHints'] against the label inventory and write the hints into the labels they name (before the layout runs)."""
    if not isinstance(hints,dict):raise ValueError('LABEL_HINTS_INVALID')
    by_id={label['id']:label for label in labels}
    for label_id,hint in hints.items():
        if label_id not in by_id:raise ValueError('LABEL_HINT_UNKNOWN_LABEL:'+str(label_id))
        if not isinstance(hint,dict) or not hint or set(hint)-HINT_KEYS:raise ValueError('LABEL_HINT_FIELD_INVALID:'+label_id)
        label=by_id[label_id]
        if 'prefer' in hint:
            if hint['prefer'] not in HINT_DIRECTIONS:raise ValueError('LABEL_HINT_PREFER_INVALID:'+label_id)
            direction=HINT_DIRECTIONS[hint['prefer']]
            label['preferred']=direction
            if 'candidateCenters' in label:
                # a label written inside a region / beside a curve: the candidate centres lying farthest in that direction come first
                dx=1 if 'E' in direction else -1 if 'W' in direction else 0;dy=1 if 'S' in direction else -1 if 'N' in direction else 0
                norm=math.hypot(dx,dy)
                label['candidateCenters']=sorted(label['candidateCenters'],key=lambda c:-(c[0]*dx+c[1]*dy)/norm)
        if 'nudge' in hint:
            nudge=hint['nudge']
            if (not isinstance(nudge,list) or len(nudge)!=2 or any(isinstance(v,bool) or not isinstance(v,(int,float)) or not math.isfinite(v) or abs(v)>HINT_NUDGE_MAX_PX for v in nudge)):raise ValueError('LABEL_HINT_NUDGE_INVALID:'+label_id)
            label['hintNudge']=[float(nudge[0]),float(nudge[1])]
        if 'leader' in hint:
            if hint['leader'] is not True:raise ValueError('LABEL_HINT_LEADER_INVALID:'+label_id)
            if 'regionLeader' in label:label['regionLeader']['only']=True;label['candidateCenters']=[]

BAND_ROW_CLEARANCE_PX=6.5      # (PN5) the layout keeps 6 px between labels; the rows of the coordinate band are spaced by this much more than the two label heights
BAND_ROW_MAX_SHIFT_PX=14.0     # (PN5) the rows may move down by this much in all (the 14 px under the last row of the band is the room for it)

def respace_band_rows(labels,measurements,band_ids):
    """(PN5) The rows of the coordinate band (labels whose single fixed centre the plan wrote, equationLabelCenters) stand a fixed 34 px apart, but the real labels are as high as the browser
    measured them (28.5 to 31 px with their parentheses and radicals): two neighbouring rows then stand closer than the 6 px clearance and the label between them finds no place. The rows
    keep their order and their columns; a row that would touch the one above moves down by the shortfall (never up), at most BAND_ROW_MAX_SHIFT_PX in all. Returns the same list when
    nothing needs to move, else copies of the labels with the new centres."""
    if not band_ids or not isinstance(measurements,dict):return labels
    rows={}
    for label in labels:
        centers=label.get('candidateCenters')
        if label['id'] in band_ids and label.get('kind')=='EQUATION_LABEL' and isinstance(centers,list) and len(centers)==1 and label['id'] in measurements:
            rows.setdefault(round(centers[0][1],1),[]).append(label)
    ys=sorted(rows)
    if len(ys)<2:return labels
    height=lambda y:max(measurements[label['id']][1] for label in rows[y])
    shift={ys[0]:0.0}
    for previous,y in zip(ys,ys[1:]):
        need=height(previous)/2+height(y)/2+BAND_ROW_CLEARANCE_PX
        shift[y]=max(shift[previous],previous+shift[previous]+need-y)
    if max(shift.values())<=1e-9 or max(shift.values())>BAND_ROW_MAX_SHIFT_PX:return labels
    moved=[]
    for label in labels:
        centers=label.get('candidateCenters');y=round(centers[0][1],1) if isinstance(centers,list) and len(centers)==1 else None
        if y in shift and shift[y] and label['id'] in band_ids and label['id'] in measurements and any(row is label for row in rows[y]):
            label={**label,'candidateCenters':[[centers[0][0],centers[0][1]+shift[y]]]}
        moved.append(label)
    return moved

def layout(labels,obstacles,safe_area,panel=None,measurements=None,require_measurements=False,last_resort=False,band_ids=(),near_fallbacks=None):
    """The placement pass, and - only when some angle label found no place in it - a second pass that places the angle labels narrowest angle first
    (a vertex with several nested angles); the second result replaces the first only when it leaves fewer labels unresolved, so a layout that
    resolved at the first pass is never changed."""
    labels=respace_band_rows(labels,measurements,set(band_ids))
    order=lambda label:(label.get('priority',2),label['id'])
    near_cache={}
    static=StaticObstacles(obstacles)
    def run_pass(*args,must_place=None):
        return layout_pass(*args,near_cache=near_cache,static=static,must_place=must_place)
    result=run_pass(labels,obstacles,safe_area,panel,measurements,require_measurements)
    current=labels
    if any(any(label['id']==label_id and 'wedgeSearch' in label for label in labels) for label_id in result['unresolved']):
        retry=run_pass(copy.deepcopy(labels),obstacles,safe_area,panel,measurements,require_measurements,angle_labels_first_order)
        if len(retry['unresolved'])<len(result['unresolved']):
            if not last_resort or not retry['unresolved']:return retry
            result=retry;order=angle_labels_first_order
    if any(any(label['id']==label_id and label.get('kind')=='TICK_LABEL' for label in labels) for label_id in result['unresolved']):
        # A tick number beside a point name (the O of the origin and the tick 3 right next to it) found no room because the name took its place first
        # (equal priority, ordered by id): the second pass places the tick numbers first, so the point name moves to the free side instead.
        retry=run_pass(copy.deepcopy(labels),obstacles,safe_area,panel,measurements,require_measurements,tick_labels_first_order)
        if len(retry['unresolved'])<len(result['unresolved']):
            if not retry['unresolved']:return retry
            # Unresolved ticks continue to the leader fallback. Keep this order for the last-resort pass.
            result=retry
            order=tick_labels_first_order
    # (PN1) A point name found no place because an arc, trace or segment label of a better priority took its few places first. The name can stand only beside its own dot, the other label
    # can slide along its own stroke, so the second pass places the point names first. Only a figure with an unresolved point name gets here; it replaces the first result only when it leaves
    # fewer labels unresolved, so a layout that resolved at the first pass is never changed.
    if any(any(label['id']==label_id and label.get('kind')=='POINT_NAME' for label in labels) for label_id in result['unresolved']):
        try:retry=run_pass(copy.deepcopy(labels),obstacles,safe_area,panel,measurements,require_measurements,point_names_first_order)
        except ValueError:retry=None
        if retry is not None and len(retry['unresolved'])<len(result['unresolved']):
            if not retry['unresolved']:return retry
            result=retry;order=point_names_first_order
    # (PN4) A value written on an axis (the end of an interval, 60 on the time axis) found no place because the axis title took the room beside the axis end first: the value is bound to its own place
    # on the axis and the title is free to stand anywhere along it, so the second pass places the axis values before the other labels. Replaces the first result only when it leaves fewer unresolved.
    if any(any(label['id']==label_id and label.get('axisValue') in ('x','y') and label.get('axisAnchor') is not None for label in labels) for label_id in result['unresolved']):
        # the stuck value goes straight to its own place on the axis (its second try, axis_anchor_retry), not to the end of the queue behind the labels that took its room
        trial=[axis_anchor_retry(copy.deepcopy(label)) if label['id'] in result['unresolved'] and label.get('axisValue') in ('x','y') and label.get('axisAnchor') is not None and not label.get('_axisRetry') else copy.deepcopy(label) for label in labels]
        try:retry=run_pass(trial,obstacles,safe_area,panel,measurements,require_measurements,axis_values_first_order)
        except ValueError:retry=None
        if retry is not None and len(retry['unresolved'])<len(result['unresolved']):
            if not retry['unresolved']:return retry
            result=retry;order=axis_values_first_order
    # (every plan, not only tickLabelFallbackCallout ones: a tick number is never dropped) A tick number whose two
    # axis-normal sides are all blocked (a segment running over its tick) keeps its tick and moves to a small offset with a leader to that tick, never dropped. The first offset
    # (of TICK_CALLOUT_OFFSETS) that resolves the label wins; a layout that already resolved is never changed.
    pending=[label for label in labels if label['id'] in result['unresolved'] and label.get('kind')=='TICK_LABEL' and label.get('tickLabelCallout') is None]
    if pending:
        for target in pending:
            w,h=_label_dimensions(target,measurements or {},require_measurements)
            for offset in tick_callout_offsets(target):
                # This retry only wins if the callout itself is placed. Its box is fixed,
                # so a collision with the immutable drawing cannot be repaired by reordering.
                box=Box(target['at'][0]+offset[0]-w/2,target['at'][1]+offset[1]-h/2,w,h)
                if not safe_area.contains(box) or not _clear_box(box,obstacles,static,target.get('labelGap',6)):continue
                trial=copy.deepcopy(current)
                for label in trial:
                    if label['id']==target['id']:
                        label['tickLabelCallout']={'schemaVersion':'TICK_LABEL_OWNER_LEADER_v1','tickId':label['tickId'],'axis':label['tickAxis'],'value':label['tickValue'],'sourceAt':list(label['at']),'offsetUser':list(offset)}
                try:retry=run_pass(copy.deepcopy(trial),obstacles,safe_area,panel,measurements,require_measurements,tick_labels_first_order,must_place=target['id'])
                except ValueError:continue
                if retry is not None and target['id'] not in retry['unresolved'] and len(retry['unresolved'])<=len(result['unresolved']):
                    current=trial;result=retry;order=tick_labels_first_order;break
    # (PN3) A label that is only a hair too tall for the frame (a stacked fraction under an axis: 3pi/2 stands 55.13 px high and the room under the axis held 55.12) found no place inside the
    # 12 px safe margin although the frame has room: the labels still unresolved get one more pass with the safe margin cut by SAFE_MARGIN_RELIEF_PX, every other rule unchanged. The result
    # replaces the first one only when it leaves fewer labels unresolved, so a layout that resolved is never changed, and no label leaves the frame.
    if result['unresolved'] and safe_area.width>2*SAFE_MARGIN_RELIEF_PX and safe_area.height>2*SAFE_MARGIN_RELIEF_PX:
        relieved=Box(safe_area.x-SAFE_MARGIN_RELIEF_PX,safe_area.y-SAFE_MARGIN_RELIEF_PX,safe_area.width+2*SAFE_MARGIN_RELIEF_PX,safe_area.height+2*SAFE_MARGIN_RELIEF_PX)
        if relieved.x>=0 and relieved.y>=0:
            try:retry=run_pass(copy.deepcopy(current),obstacles,relieved,panel,measurements,require_measurements,order)
            except ValueError:retry=None
            if retry is not None and len(retry['unresolved'])<len(result['unresolved']):
                if not retry['unresolved']:return retry
                result=retry
    # (NCF) The equation of a drawn curve that has no near rule of its own (near_fallbacks, built by the engine from that curve's own strokes) found none of its usual places free:
    # it gets the search the near-curve labels use (beside its own stroke nearest first, the finer search, then a short leader that starts on its own curve), after every other
    # label kept its place. Replaces the result only when it leaves fewer labels unresolved, so a layout that resolved is never changed.
    stuck_near=[label['id'] for label in current if near_fallbacks and label['id'] in near_fallbacks and label['id'] in result['unresolved'] and 'nearCurve' not in label]
    if stuck_near:
        trial=[]
        for label in current:
            label=copy.deepcopy(label)
            if label['id'] in stuck_near:label['nearCurve']=copy.deepcopy(near_fallbacks[label['id']])
            trial.append(label)
        try:retry=run_pass(trial,obstacles,safe_area,panel,measurements,require_measurements,lambda v:(1 if v['id'] in stuck_near else 0,*order(v)))
        except ValueError:retry=None
        if retry is not None and len(retry['unresolved'])<len(result['unresolved']):
            if not retry['unresolved']:return retry
            result=retry;current=trial
    # (CL) Last resort (the caller asks for it only after every other way to compose the figure failed): the labels still unresolved get one more pass, placed after every other
    # label so those keep the places they had. A point name may take a leader that crosses a thin stroke or two (crossFallbackAllowed); a segment label whose own segment lies
    # wholly on a longer one (the radius OM on the diameter OA) no longer counts that longer segment as a competitor (collinearOwners).
    if last_resort and result['unresolved']:
        owner_values={label['id'] for label in current if label['id'] in result['unresolved'] and
                      (label.get('pointOwned') or label.get('lineOwned'))}
        if owner_values:
            # An anchored value can have fewer legal boxes than an earlier name.
            # Try its usual places first before moving it onto a leader.
            priority=lambda label:(label['id'] not in owner_values,*order(label))
            try:retry=layout_pass(copy.deepcopy(current),obstacles,safe_area,panel,measurements,require_measurements,priority)
            except ValueError:retry=None
            if retry is not None and not retry['unresolved']:
                return retry
        route_names={label['id'] for label in current if label['kind']=='POINT_NAME'
                     and 'candidateBaselines' not in label and 'leaderFrom' not in label}
        stuck_ids={label['id'] for label in current if label['id'] in result['unresolved'] and (
            label['id'] in route_names or
            (label.get('kind')=='POINT_NAME' and not label.get('directions') and not label.get('gaps') and label.get('preferred') is None)
            or label.get('lineOwned') or label.get('pointOwned') or 'nearCurve' in label
            or ('wedgeSearch' in label and label.get('crossFallbackAllowed') is not True and label.get('tickLabelCallout') is None)
            or (label.get('kind')=='EQUATION_LABEL' and label.get('ringLeader') is True and label.get('leaderOnly') is True and label.get('obliqueAllowed') is not True))}
        if stuck_ids:
            trial=[]
            for label in current:
                label=copy.deepcopy(label)
                if label['id'] in stuck_ids:
                    if 'wedgeSearch' in label:label['crossFallbackAllowed']=True          # (FC) an angle label may take a leader from its arc that crosses a thin stroke or two
                    elif label.get('kind')=='EQUATION_LABEL' and label.get('ringLeader') is True and label.get('leaderOnly') is True:label['obliqueAllowed']=True   # (OBL) a point callout may end its leader anywhere on the facing edge of its box
                    elif label.get('kind')=='POINT_NAME':
                        if not label.get('directions') and not label.get('gaps') and label.get('preferred') is None:
                            label['crossFallbackAllowed']=True
                        if label['id'] in route_names:
                            label['routeOwner']=True
                    if label.get('lineOwned') or label.get('pointOwned'):label['routeOwner']=True
                    if 'nearCurve' in label:label['routeCurve']=True
                    if label.get('lineOwned') and not label.get('collinearOwners'):
                        label['collinearOwners']=True
                        label['crossFallbackAllowed']=True       # (FC) a segment or line label may also take a leader that crosses a thin stroke or two
                trial.append(label)
            try:retry=run_pass(trial,obstacles,safe_area,panel,measurements,require_measurements,lambda v:(1 if v['id'] in stuck_ids else 0,*order(v)))
            except ValueError:retry=None
            if retry is not None and len(retry['unresolved'])<len(result['unresolved']):result=retry
    return result

def axis_values_first_order(label):
    """The axis-value retry order: the values written on an axis (bound to their place on it) go before every other label of any priority."""
    return (0 if label.get('axisValue') else 1,label.get('priority',2),label['id'])

def point_names_first_order(label):
    """The point-name retry order: the point names (bound to their own dot, few places) go before every other label of any priority; the rest keeps the first-pass order."""
    return (0 if label.get('kind')=='POINT_NAME' else 1,label.get('priority',2),label['id'])

def tick_callout_offsets(label):
    if label.get('sharedZeroTick'):
        return TICK_CALLOUT_OFFSETS+SHARED_ZERO_TICK_CALLOUT_OFFSETS
    return TICK_CALLOUT_OFFSETS

def tick_ground_line_ids(obstacles,at):
    """Ids of the drawn lines/segments (kind 'line', not an axis) that pass exactly through the tick point `at`, and of the graph curve (f-/g- piece or branch) that crosses the axis
    exactly at it, with or without a dot on it (PN6: the tick of a root, or of the value a constant function takes; a sampled curve passes within a fraction of a px of the point).
    A leader may touch these only at its start. The rendered-layout check (verify-rendered-layout.mjs ownerLeaderClearance) already treats such a curve as the tick's ground, so refusing it
    here only dropped the tick number."""
    return {o.get('id') for o in obstacles if isinstance(o.get('id'),str) and not o['id'].endswith('-axis') and isinstance(o.get('geometry'),(list,tuple))
        and ((o.get('kind')=='line' and any(point_segment_distance(at,c,d)<=1e-3 for c,d in zip(o['geometry'],o['geometry'][1:])))
             or (o.get('kind')=='curve' and (re.match(r'[fg]-(?:piece-\d+|branch-\d+)',o['id'])
                 or (o.get('role')=='curve' and o.get('multiCurveTickGround') is True))
                 and any(point_segment_distance(at,c,d)<=TICK_ROOT_CURVE_PX for c,d in zip(o['geometry'],o['geometry'][1:]))))}

def tick_start_circle_ids(obstacles,start,end):
    """An exact circle-axis intersection may be touched at the leader's start, if it leaves the circle outwards."""
    circle_ids=set()
    for obstacle in obstacles:
        if obstacle.get('kind')!='circle':continue
        x,y,radius=obstacle['geometry']
        dx,dy=start[0]-x,start[1]-y
        if abs(math.hypot(dx,dy)-radius)>1e-3:continue
        if dx*(end[0]-start[0])+dy*(end[1]-start[1])>=0:circle_ids.add(obstacle['id'])
    return circle_ids


def tick_labels_first_order(label):
    """The tick-label retry order: at one priority the tick numbers go first (each is bound to its axis tick and may stand on two sides only), then every other label as in the first pass."""
    return (label.get('priority',2),0 if label.get('kind')=='TICK_LABEL' else 1,label['id'])

def _label_dimensions(label,measurements,require_measurements):
    if require_measurements:
        if label['id'] not in measurements:raise ValueError('BROWSER_LABEL_MEASUREMENT_REQUIRED:'+label['id'])
        measured=measurements[label['id']]
        if not isinstance(measured,(list,tuple)) or len(measured)!=2:raise ValueError('INVALID_BROWSER_LABEL_MEASUREMENT:'+label['id'])
        try:w,h=finite(measured[0]),finite(measured[1])
        except ValueError:raise ValueError('INVALID_BROWSER_LABEL_MEASUREMENT:'+label['id']) from None
        if w<=0 or h<=0:raise ValueError('INVALID_BROWSER_LABEL_MEASUREMENT:'+label['id'])
    else:
        w,h=measurements.get(label['id'],approximate_size(label.get('layoutText',label['text']),label.get('font',13.25)))
        w,h=finite(w),finite(h)
    return w,h

def layout_pass(labels,obstacles,safe_area,panel=None,measurements=None,require_measurements=False,order=None,*,near_cache=None,static=None,must_place=None):
    """P0..P4, 8 candidates, coordinate relocation, suppression, side panel.

    Unsupported further repairs are explicit suggestions, never fake PASS.
    A coordinate side panel includes its point name, so long leaders are not
    needed. Critical point names remain at their marker or require polishing.
    """
    if require_measurements and not isinstance(measurements,dict):raise ValueError('BROWSER_MEASUREMENTS_REQUIRED')
    near_cache={} if near_cache is None else near_cache
    static=StaticObstacles(obstacles) if static is None else static
    measurements=measurements or {};placed=[];suppressed=[];unresolved=[];trace=[];repairs=[];leaders=[]
    if len({v['id'] for v in labels})!=len(labels):raise ValueError('DUPLICATE_LAYOUT_LABEL')
    occupied=list(obstacles)
    queue=sorted(labels,key=order or (lambda v:(v.get('priority',2),v['id'])));queue_at=0   # (AXV) a queue, so a label that failed its ordinary place can be tried once more on its axis
    while queue_at<len(queue):
        label=queue[queue_at];queue_at+=1
        priority=label.get('priority',2)
        if not isinstance(priority,int) or not 0<=priority<=4:raise ValueError('INVALID_LABEL_PRIORITY')
        tick_owner=None
        if label.get('kind')=='TICK_LABEL':
            axis=label.get('tickAxis');tick_id=label.get('tickId');value=label.get('tickValue')
            if (axis not in {'x','y'} or not isinstance(tick_id,str) or not tick_id or
                isinstance(value,bool) or not isinstance(value,(int,float)) or not math.isfinite(value) or
                not isinstance(label.get('tickDisplayValue'),str) or label.get('text')!=label.get('tickDisplayValue')):
                raise ValueError('TICK_LABEL_OWNER_BINDING_REQUIRED:'+label['id'])
            matches=[o for o in obstacles if o.get('id')==tick_id and o.get('role')=='tick' and o.get('axis')==axis and isinstance(o.get('value'),(int,float)) and abs(o['value']-value)<=1e-9]
            axes=[o for o in obstacles if o.get('id')==axis+'-axis' and o.get('role')=='axis']
            if len(matches)!=1 or len(axes)!=1:raise ValueError('TICK_LABEL_OWNER_TICK_REQUIRED:'+label['id'])
            tick_owner=matches[0]
            intersection=_segment_intersection(axes[0]['geometry'],tick_owner['geometry'])
            if intersection is None or math.dist(tuple(label.get('at',())),intersection)>1e-4:raise ValueError('TICK_LABEL_SOURCE_POSITION_MISMATCH:'+label['id'])
        owner_marker=None;competing_markers=[]
        ring_like=bool(label.get('ringLeader')) or label.get('kind')=='COORDINATE_LABEL'
        if label.get('kind')=='COORDINATE_LABEL' and not label.get('ringLeader') and not label.get('lineBarrier'):label={**label,'lineBarrier':True,'lineBarrierKinds':('line','axis','auxiliary')}   # a coordinate label is never read across another straight line or axis from its own point (curves hug their points, so they do not count)
        ring_reach=RING_LABEL_OWN_REACH_PX if label.get('ringLeader') else NEAR_RELOCATION_LEADER_MIN_GAP   # farther than this from its point a coordinate label needs a leader
        if require_measurements and (label.get('kind') in OWNER_BOUND_POINT_LABELS or (label.get('kind')=='EQUATION_LABEL' and label.get('ringLeader') is True)):
            owner_id=label.get('target')
            if not isinstance(owner_id,str) or not owner_id:raise ValueError('POINT_LABEL_OWNER_REQUIRED:'+label['id'])
            markers=[obstacle for obstacle in obstacles if obstacle.get('kind')=='point']
            matches=[marker for marker in markers if marker.get('id')==owner_id]
            if len(matches)!=1:raise ValueError('POINT_LABEL_OWNER_MARKER_REQUIRED:'+label['id'])
            owner_marker=matches[0];competing_markers=[marker for marker in markers if marker.get('id')!=owner_id]
        w,h=_label_dimensions(label,measurements,require_measurements)
        if 'nearCurve' in label or 'nearLine' in label:
            # (G18b) the label's own stroke decides its place: candidate centres beside it, nearest first (see near_candidate_centers)
            # Candidate geometry depends on this label and frame, never on earlier placements.
            near_key=(label['id'],w,h,safe_area.x,safe_area.y,safe_area.width,safe_area.height)
            cached=near_cache.setdefault(near_key,{})
            if 'regular' not in cached:cached['regular']=near_candidate_centers(label,w,h,safe_area)
            label={**{k:v for k,v in label.items() if k not in ('nearCurve','nearLine')},'_nearCenters':cached['regular'],**({'_nearData':label['nearCurve']} if 'nearCurve' in label else {}),'_nearOwn':(label['nearCurve']['own'] if 'nearCurve' in label else [list(label['nearLine']['own'])]),'_nearReach':(NEAR_CURVE_REACH_PX if 'nearCurve' in label else NEAR_LINE_REACH_PX)}
        chosen=None;method=None;tick_callout=label.get('tickLabelCallout');leader_fallbacks=[];far_choice=None
        if tick_callout is not None:
            if (tick_owner is None or not isinstance(tick_callout,dict)
                or set(tick_callout)!={'schemaVersion','tickId','axis','value','sourceAt','offsetUser'}
                or tick_callout.get('schemaVersion')!='TICK_LABEL_OWNER_LEADER_v1'
                or tick_callout.get('tickId')!=tick_owner.get('id') or tick_callout.get('axis')!=label.get('tickAxis')
                or tick_callout.get('value')!=label.get('tickValue') or tick_callout.get('sourceAt')!=list(label['at'])
                or tick_callout.get('offsetUser') not in tick_callout_offsets(label)):
                raise ValueError('TICK_LABEL_CALLOUT_BINDING_INVALID:'+label['id'])
        # lineOwned: an equation written beside its displayed line (kind 'line', id == target); no other label kind takes this path.
        line_owner=next((o for o in obstacles if label.get('lineOwned') and o.get('kind')=='line' and o.get('id')==label.get('target')),None)
        if label.get('lineOwned') and line_owner is None:raise ValueError('LINE_LABEL_OWNER_LINE_REQUIRED:'+label['id'])
        # collinearOwners: a polygon edge or segment drawn over the labelled line is that line, not a competitor, and a leader may start on it.
        collinear_owners=bool(label.get('collinearOwners'))
        other_lines=(competing_lines(line_owner,obstacles) if collinear_owners else [o for o in obstacles if o.get('kind')=='line' and o is not line_owner]) if line_owner is not None else []
        owner_limits=(RELAXED_LINE_LABEL_OWN_MAX,RELAXED_LINE_LABEL_MARGIN) if label.get('ownership')=='NEAREST' else (LINE_LABEL_OWN_MAX,LINE_LABEL_OTHER_MARGIN)
        # leaderOwned: ids of the marks (angle arcs, highlighted arcs) a label names; beyond the near gaps a visible leader from its anchor ties it to them.
        leader_owned_ids=set(label.get('leaderOwned',()))
        other_sectors=label.get('wedgeSearch',{}).get('others',())
        def acceptable(box,owner_check=True):
            return (safe_area.contains(box) and _clear_box(box,occupied,static,label.get('labelGap',6))
                and not any(o['kind']=='label' and reads_as_one(box,o['geometry']) for o in occupied)
                and not (other_sectors and box_in_other_sectors(box,other_sectors))
                and (line_owner is None or not owner_check or line_label_unambiguous(box,line_owner,other_lines,*owner_limits))
                and (owner_marker is None or not owner_check or point_box_has_unambiguous_owner(box,owner_marker,competing_markers))
                and (owner_marker is None or not owner_check or not label.get('lineBarrier') or not line_between(tuple(label['at']),box,occupied,owner_incident_ids(tuple(label['at']),owner_marker,occupied),*((label['lineBarrierKinds'],) if 'lineBarrierKinds' in label else ())))
                and (tick_owner is None or tick_callout is not None or tick_box_respects_owner(box,label['at'],label['tickAxis'],label.get('tickInk')))
                and (not label.get('axisValue') or axis_value_box_ok(box,label)))
        def tie_to_owner(end,route=None):
            leader_id=label['id']+'-owner-leader'
            dot='inner' in label.get('regionLeader',{}) and label['regionLeader']['inner'] is not None
            leaders.append({'schemaVersion':'OWNER_LABEL_LEADER_v1','id':leader_id,'from':list(label['at']),'to':end,'ownerLabelId':label['id'],'ownerId':label['target'],**({'pathLabelFallback':True} if label.get('_pathFallback') else {}),**({'dot':True} if dot else {})})
            if route is not None and len(route)>2:leaders[-1]['route']=route
            occupied.append({'id':leader_id,'kind':'leader','geometry':route or [list(label['at']),end]})
            if dot:occupied.append({'id':leader_id+'-dot','kind':'point','geometry':[label['at'][0],label['at'][1],REGION_LEADER_DOT_RADIUS_PX]})
        preferred=label.get('preferred');directions=((preferred,) if preferred in DIRECTIONS else ())+tuple(v for v in label.get('directions', DIRECTIONS) if v!=preferred)
        if tick_owner is not None:
            allowed=('N','S') if label['tickAxis']=='x' else ('W','E')
            directions=((preferred,) if preferred in allowed else ())+tuple(v for v in allowed if v!=preferred)
            default_gaps=TICK_LABEL_GAPS
        else:default_gaps=() if 'candidateCenters' in label or 'candidateBaselines' in label else tuple(label.get('gaps',(12,8,20,32,48)))
        # labelPlacement LEADER on an angle mark (E12b): no search inside the angle and no box beside the arc; only the outside leader from its own arc, with the whole box outside the wedge.
        force_leader=bool(label.get('wedgeSearch',{}).get('forceLeader'))
        if force_leader:default_gaps=()
        leader_only=bool(label.get('leaderOnly'))
        # leaderOnly (G7c): a thin leader may cross the axes, ticks and dashed guides (they are guides, not the curves it must not be confused with); never a curve or another line.
        leader_skip=frozenset(o['id'] for o in obstacles if leader_only and isinstance(o.get('id'),str) and (o.get('kind') in {'axis','tick'} or re.search(r'-guide(-[xy])?$',o['id']) or o['id'].startswith('overlay-guide-') or LEADER_MAY_CROSS_ASYMPTOTE.match(o['id'])))
        if leader_only:default_gaps=()
        if label.get('regionLeader',{}).get('only'):default_gaps=()
        if tick_callout is not None:
            offset=tick_callout['offsetUser'];center=[label['at'][0]+offset[0],label['at'][1]+offset[1]]
            box=Box(center[0]-w/2,center[1]-h/2,w,h)
            if acceptable(box):
                chosen=box;method='OWNER_BOUND_TICK_LEADER'
                ink=label.get('tickInk') if label.get('tickLeaderUsesInk') else None
                end=tick_leader_endpoint(box,label['at'],ink) if ink is not None else owner_leader_endpoint(box,label['at'],center)
                owner_ids={tick_owner['id'],label['tickAxis']+'-axis'}|tick_start_circle_ids(occupied,label['at'],end)
                # A dot drawn exactly on its own tick (a declared function value on an axis) is part of that tick, not an obstacle to its leader.
                owner_ids|={o.get('id') for o in occupied if o.get('kind') in {'circle','point'} and o['geometry'][2]<=6 and math.dist((o['geometry'][0],o['geometry'][1]),label['at'])<=1e-3}
                # A trigonometric curve (f-branch-N) is the ground of a tick only through a key dot drawn exactly on that tick (the curve's zero or extremum on the axis): the dot is part of the tick and the curve runs through the dot.
                dot_on_tick=any(o.get('kind') in {'circle','point'} and o['geometry'][2]<=6 and math.dist((o['geometry'][0],o['geometry'][1]),label['at'])<=1e-3 for o in occupied)
                # Likewise a dashed approach guide, or an overlay line/guide (a vertical line x=a through the tick, G5b), that passes exactly through this tick belongs to it (the leader may touch it only at its start).
                owner_ids|={o.get('id') for o in occupied if (o.get('kind')=='line' and ('-guide-' in str(o.get('id')) or str(o.get('id','')).startswith(('overlay-line-','overlay-guide-','trig-pole-','line-'))) or o.get('kind')=='curve' and str(o.get('id','')).split('-piece-')[0] in ('f','g') or o.get('kind')=='curve' and dot_on_tick and re.fullmatch(r'[fg]-branch-[0-9]+',str(o.get('id','')))) and isinstance(o.get('geometry'),(list,tuple)) and any(point_segment_distance(label['at'],c,d)<=1e-3 for c,d in zip(o['geometry'],o['geometry'][1:]))}
                if not leader_clear(label['at'],end,occupied,owner_ids,clearance=label.get('tickLeaderClearance',6.0)):
                    # A drawn segment or line running over the tick (the segment y=-5 over the tick -5) is the tick's own ground: its crossing at the leader's start is allowed.
                    owner_ids|=tick_ground_line_ids(occupied,label['at'])
                if not 1e-6<math.dist(label['at'],end)<=48 or not leader_clear(label['at'],end,occupied,owner_ids,clearance=label.get('tickLeaderClearance',6.0)):
                    chosen=None;method=None
                    trace.append({'id':label['id'],'fallback':'POLISH_REQUIRED','suggestions':['OWNER_LEADER_CLEARANCE']})
                    if label['id']==must_place:return None
                    unresolved.append(label['id'])
                    continue
                leader_id=label['id']+'-owner-leader'
                leaders.append({'schemaVersion':'TICK_LABEL_OWNER_LEADER_v1','id':leader_id,
                    'from':list(label['at']),'to':end,'ownerLabelId':label['id'],'tickId':tick_owner['id'],
                    'axis':label['tickAxis'],'value':label['tickValue']})
                occupied.append({'id':leader_id,'kind':'leader','tickOwner':tick_owner['id'],'geometry':[list(label['at']),end]})
        else:
            if 'wedgeSearch' in label and not force_leader:
                # An angle label inside its angle: slide the box out along the bisector until it clears the marks and stays within the two rays.
                from .publication import box_owned
                ws=label['wedgeSearch'];vertex=ws['vertex'];radius=ws['rMin']
                # A narrow wedge only clears a label of this size well away from the vertex: the fixed outer+44 cap is a guess that is too small
                # there, so the inside limit also covers the distance the two rays need to diverge past the label box (still inside the angle).
                half=abs(ws['delta'])/2
                inside_limit=ws['rMax'] if half<=1e-6 else max(ws['rMax'],min(ws.get('rFar',ws['rMax']),(w/2+6)/math.sin(half)+h))
                while radius<=ws.get('rFar',ws['rMax']) and chosen is None:
                    # On the bisector first, then slid to either side of it (a segment that lies on the bisector would otherwise block every radius).
                    for lateral in (0,w/2+6,-(w/2+6),w/2+14,-(w/2+14)):
                        center=(vertex[0]+radius*math.cos(ws['bisector'])-lateral*math.sin(ws['bisector']),vertex[1]+radius*math.sin(ws['bisector'])+lateral*math.cos(ws['bisector']))
                        box=Box(center[0]-w/2,center[1]-h/2,w,h)
                        if not (acceptable(box) and box_owned({'ownerWedge':[vertex,ws['start'],ws['delta'],ws.get('rFar',ws['rMax'])+max(w,h)]},box)):continue
                        if (ws.get('farDistance') is not None and (radius<=inside_limit or abs(ws['delta'])<=math.radians(NARROW_WEDGE_MAX_DEGREES))
                                and box_point_distance(box,vertex)>ws['farDistance']):
                            # Too far from its vertex and arc to read as that arc's label, and no leader ties it back: kept only as the last resort,
                            # after the leader placements (inside the angle, then outside it) have been tried.
                            if far_choice is None:far_choice=(box,'ANGLE_WEDGE_INSIDE' if radius<=inside_limit else 'ANGLE_WEDGE_INSIDE_FAR')
                            continue
                        if radius<=inside_limit:chosen=box;method='ANGLE_WEDGE_INSIDE';default_gaps=();break
                        if abs(ws['delta'])<=math.radians(NARROW_WEDGE_MAX_DEGREES):
                            # A narrow wedge cannot hold the box near the arc, and a leader from the arc would run within the line-hiding
                            # tolerance of both rays (so visible_owner_leader refuses it). The label goes farther out inside the same angle,
                            # where it is still unambiguously inside it.
                            chosen=box;method='ANGLE_WEDGE_INSIDE_FAR';default_gaps=();break
                        # Farther than a reader associates with the arc: a visible leader from the arc to the label.
                        # The leader leaves the outer arc in the direction of the label (a segment lying on the bisector would block one that leaves at the bisector).
                        phi=math.atan2(center[1]-vertex[1],center[0]-vertex[0]);start=(vertex[0]+ws['arcRadius']*math.cos(phi),vertex[1]+ws['arcRadius']*math.sin(phi))
                        end=visible_owner_leader(start,box,occupied,leader_owned_ids)
                        if end is not None:
                            label={**label,'at':list(start)};tie_to_owner(end);chosen=box;default_gaps=()
                            theta=math.degrees(ws['bisector'])%360;method='OWNER_LEADER_'+('E','SE','S','SW','W','NW','N','NE')[int(((theta+22.5)%360)//45)];break
                    radius+=2
            if 'pathOwned' in label:
                # A path total-length label (E7): off the path, on a visible leader from a point of the path; the leader touches only the path's own segments, at its start.
                default_gaps=()
                site=label['pathOwned'];owner_ids=set(site['ids'])
                for anchor_index,anchor in enumerate(site['anchors']):
                    for gap in site['gaps']:
                        for direction in DIRECTIONS:
                            if site.get('sideNormals'):
                                # E37: only the directions that point to the declared side of the path (a path label with side LEFT / RIGHT)
                                dx=1 if 'E' in direction else -1 if 'W' in direction else 0;dy=1 if 'S' in direction else -1 if 'N' in direction else 0
                                normal=site['sideNormals'][anchor_index]
                                if (dx*normal[0]+dy*normal[1])/math.hypot(dx,dy)<PATH_LABEL_SIDE_MIN_DOT:continue
                            box=candidate(anchor,w,h,direction,gap)
                            if not acceptable(box,owner_check=False):continue
                            if site.get('outside') and not box_outside_regions(box,[[[tuple(p) for p in site['outside']]]]):continue     # closed path: the label stands outside the perimeter
                            end=visible_owner_leader(tuple(anchor),box,occupied,owner_ids)
                            if end is None:continue
                            if site.get('outside') and not leader_avoids_regions(tuple(anchor),end,[[[tuple(p) for p in site['outside']]]]):continue
                            label={**label,'at':list(anchor)};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction;break
                        if chosen is not None:break
                    if chosen is not None:break
                if chosen is None and site.get('fallback') and not site.get('leaderNever'):
                    # (G11) the second round, after every place above failed (a narrow vertex crowds the path): the anchor slides farther along the path, the box stands farther
                    # out on a longer leader, the side leans a little less, and last the box goes out beyond the figure on a long leader. The leader still touches only the path's own
                    # segments and no other stroke (visible_owner_leader); the leader is marked data-path-label-fallback so the observer holds it to the wider tolerances.
                    fb=site['fallback'];first=site['anchors']
                    first_ok=site.get('firstOk')
                    if first_ok is not None and not all(first_ok):
                        # anchors of the first list that stand on a piece carrying another length are not tried again in the second round
                        keep=[i for i,ok in enumerate(first_ok) if ok]
                        all_normals=fb.get('allNormals')
                        if all_normals:fb={**fb,'allNormals':[all_normals[i] for i in keep]+list(all_normals[len(first):])}
                        first=[first[i] for i in keep]
                    rounds=[(fb['anchors'],fb.get('sideNormals'),tuple(site['gaps']),PATH_LABEL_SIDE_MIN_DOT),
                            (first+fb['anchors'],fb.get('allNormals'),tuple(site['gaps'])+tuple(fb['gaps']),PATH_LABEL_SIDE_MIN_DOT),
                            (first+fb['anchors'],fb.get('allNormals'),tuple(site['gaps'])+tuple(fb['gaps']),PATH_LABEL_FALLBACK_SIDE_MIN_DOT),
                            (first+fb['anchors'],fb.get('allNormals'),tuple(fb['farGaps']),PATH_LABEL_FALLBACK_SIDE_MIN_DOT)]
                    for round_anchors,round_normals,round_gaps,min_dot in rounds:
                        for anchor_index,anchor in enumerate(round_anchors):
                            for gap in round_gaps:
                                for direction in DIRECTIONS:
                                    if round_normals:
                                        dx=1 if 'E' in direction else -1 if 'W' in direction else 0;dy=1 if 'S' in direction else -1 if 'N' in direction else 0
                                        normal=round_normals[anchor_index]
                                        if (dx*normal[0]+dy*normal[1])/math.hypot(dx,dy)<min_dot:continue
                                    box=candidate(anchor,w,h,direction,gap)
                                    if not acceptable(box,owner_check=False):continue
                                    end=visible_owner_leader(tuple(anchor),box,occupied,owner_ids)
                                    if end is None:continue
                                    label={**label,'at':list(anchor),'_pathFallback':True};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction;break
                                if chosen is not None:break
                            if chosen is not None:break
                        if chosen is not None:break
            if 'dimensionPlacement' in label:
                # A dimension line's length label (E7): the box stands on the outer side of the line (of the brace's tip), touching none of it, centred on the
                # line or slid along it; no other place would read as that dimension's value, so there is no leader and no fallback search.
                default_gaps=()
                site=label['dimensionPlacement'];normal=site['normal'];tangent=site['tangent'];anchor=site['anchor']
                support=abs(normal[0])*w/2+abs(normal[1])*h/2
                for slide in site['slides']:
                    for gap in site['gaps']:
                        reach=gap+support;along=slide*site['length']
                        center=(anchor[0]+tangent[0]*along+normal[0]*reach,anchor[1]+tangent[1]*along+normal[1]*reach)
                        box=Box(center[0]-w/2,center[1]-h/2,w,h)
                        if acceptable(box):chosen=box;method='DIMENSION_OUTSIDE';break
                    if chosen is not None:break
            if 'candidateBaselines' in label:
                for x, y in label['candidateBaselines']:
                    box=Box(x,y-h*.8,w,h)
                    if acceptable(box):
                        if label.get('leaderRequiresClearPath'):
                            center=(box.x+box.width/2,box.y+box.height/2)
                            start=label['leaderFrom'];end=owner_leader_endpoint(box,start,center)
                            if math.dist(start,end)>label.get('leaderMaxLength',label.get('font',13.25)*6):continue
                            if not leader_clear(start,end,occupied,set(label.get('leaderOwnerIds',()))):
                                leader_fallbacks.append((box,center,'FROZEN_OWNER_BASELINE'))
                                continue
                            label['_selectedLeaderPath']=[list(start),list(end)]
                        chosen=box;method='FROZEN_OWNER_BASELINE';break
            if '_nearCenters' in label:
                near_won=False
                if label.get('nearAtFirst') and owner_marker is None and line_owner is None and tick_owner is None and '_nearData' in label:
                    # nearAtFirst (single-curve families): the place the label has always had (the boxes around its own anchor, nearest gap first) is kept when it is beside its own curve and
                    # not clearly nearer another one; only a label that stood away from its curve (or by another one) is moved to the places beside its own stroke.
                    for gap in default_gaps:
                        for direction in directions:
                            box=candidate(label['at'],w,h,direction,gap)
                            if not acceptable(box):continue
                            own_gap=min(near_box_polyline_distance(box,pts) for pts in label['_nearOwn'])
                            if own_gap<=label['_nearReach'] and not any(near_box_polyline_distance(box,pts)<own_gap+NEAR_OTHER_MARGIN_PX for pts in label['_nearData']['others']):
                                chosen=box;method='AUTO_'+direction if gap==12 else 'COORDINATE_RELOCATION_'+direction;default_gaps=();near_won=True
                            break
                        if near_won:break
                for x,y in ([] if near_won else label['_nearCenters']):
                    box=Box(x-w/2,y-h/2,w,h)
                    if acceptable(box):
                        chosen=box;method='NEAR_OWN_STROKE';default_gaps=()
                        own_gap=min(near_box_polyline_distance(box,pts) for pts in label['_nearOwn'])
                        near_won=own_gap<=label['_nearReach']
                        if near_won and '_nearData' in label:
                            near_won=not any(near_box_polyline_distance(box,pts)<own_gap+NEAR_OTHER_MARGIN_PX for pts in label['_nearData']['others'])
                        break
                if not near_won and '_nearData' in label:
                    # (G18c) the usual centres found no free box within reach of the stroke: the finer search (every branch, 2 % anchors, more slides) before the label is flagged as having no room
                    if 'wide' not in cached:cached['wide']=near_wide_centers(label['_nearData'],w,h,safe_area)
                    for x,y in cached['wide']:
                        box=Box(x-w/2,y-h/2,w,h)
                        if acceptable(box):chosen=box;method='NEAR_OWN_STROKE';default_gaps=();near_won=True;break
                if not near_won and '_nearData' in label and label['_nearData'].get('id') is not None:
                    # (G18c) still no free box beside the stroke (the curve is hemmed in by two others): the label stands in free space on a short leader that starts on its own curve
                    found=near_leader_placement(label['_nearData'],w,h,occupied,acceptable,safe_area)
                    if found is not None:
                        box,anchor,end,direction=found
                        label={**label,'at':list(anchor),'target':label['_nearData']['id']};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction;default_gaps=();near_won=True
                if not near_won and label.get('routeCurve') and '_nearData' in label:
                    near=label['_nearData']
                    anchors=[tuple(points[round(fraction*(len(points)-1))]) for points in near['own']
                             for fraction in NEAR_LEADER_ANCHORS if points]
                    for anchor in sorted(set(anchors),key=lambda p:(math.dist(p,label['at']),p)):
                        if any(point_segment_distance(anchor,a,b)<NEAR_OTHER_MARGIN_PX for other in near['others'] for a,b in zip(other,other[1:])):
                            continue
                        incident=owner_incident_ids(anchor,{'id':near['id']},occupied)
                        found=routed_label_box(anchor,w,h,safe_area,occupied,incident,lambda box:acceptable(box,owner_check=False),allow_bend=False)
                        if found is None:continue
                        chosen,route=found
                        label={**label,'at':list(anchor),'target':near['id']}
                        tie_to_owner(route[-1],route)
                        method='OWNER_LEADER_ROUTED'
                        default_gaps=()
                        near_won=True
                        break
                # no room within reach of its own stroke (a tall fraction in a small window): the label stands at the nearest free place and says so on its group, so the observer judges it by ownership and a wider reach
                label={**{k:v for k,v in label.items() if k not in ('_nearCenters','_nearOwn','_nearReach','_nearData','nearAtFirst')},**({} if near_won else {'nearRoom':'NONE'})}
            if 'candidateCenters' in label:
                from .publication import box_owned
                for x, y in label['candidateCenters']:
                    box = Box(x-w/2, y-h/2, w, h)
                    if not acceptable(box) or not box_owned(label, box):
                        continue
                    if label.get('leaderRequiresClearPath'):
                        start = label['leaderFrom']
                        end = owner_leader_endpoint(box,start,(x,y))
                        if math.dist(start,end)>label.get('leaderMaxLength',label.get('font',13.25)*6):continue
                        if not leader_clear(start,end,occupied,set(label.get('leaderOwnerIds',()))):
                            leader_fallbacks.append((box,(x,y),'OWNER_BOUND_RELOCATION'))
                            continue
                        label['_selectedLeaderPath']=[list(start),list(end)]
                    if acceptable(box) and box_owned(label, box):
                        chosen=box;method='OWNER_BOUND_RELOCATION';break
            if 'arcLeader' in label and chosen is None:
                # labelPlacement LEADER on a circular arc (E32): on a leader from the arc, outside or inside its circle
                default_gaps=()
                found=arc_leader_placement(label,w,h,occupied,acceptable)
                if found is not None:
                    box,start,end,direction=found
                    label={**label,'at':list(start)};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction
            if 'regionLeader' in label and chosen is None:
                # labelPlacement LEADER / AUTO_LEADER on a filled region (E32): outside the region on a leader from its outer boundary
                found=region_leader_placement(label,w,h,occupied,acceptable)
                if found is not None:
                    box,start,end,direction=found
                    label={**label,'at':list(start)};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction
                elif label['regionLeader'].get('insideCentres'):
                    # no place outside reads as the region's value (each stands beside the middle of a side, as that side's length): the value is written inside the region
                    from .publication import box_owned
                    site=label['regionLeader'];others=[row['polygons'] for row in site.get('regions',[]) if row.get('id')!=label.get('target')]
                    for x,y in site['insideCentres']:
                        box=Box(x-w/2,y-h/2,w,h)
                        if acceptable(box) and box_owned(label,box) and box_outside_regions(box,others):chosen=box;method='OWNER_BOUND_RELOCATION';break
            if chosen is None and leader_fallbacks and label.get('leaderRequiresClearPath'):
                start=label['leaderFrom'];owner_ids=set(label.get('leaderOwnerIds',()))
                max_length=label.get('leaderMaxLength',label.get('font',13.25)*6)
                for box,center,route_method in leader_fallbacks:
                    end=owner_leader_endpoint(box,start,center)
                    route=find_clear_leader_path(start,end,occupied,owner_ids,safe_area)
                    if route is None:continue
                    route_length=sum(math.dist(a,b) for a,b in zip(route,route[1:]))
                    if route_length>max_length:continue
                    chosen=box;method=route_method;label['_selectedLeaderPath']=route;break
            if tick_owner is not None and label.get('preferTickSide'):
                # Keep a row of ticks on its conventional side when a little more clearance is enough.
                candidates=((gap,direction) for direction in directions for gap in default_gaps)
            else:
                candidates=((gap,direction) for gap in default_gaps for direction in directions)
            for gap,direction in candidates:
                box=candidate(label['at'],w,h,direction,gap)
                if (line_owner is not None or leader_owned_ids) and gap>=NEAR_RELOCATION_LEADER_MIN_GAP:
                    # Too far to read as beside its line: a visible leader from the anchor on the line ties it back; it may touch only that line
                    # (or, for a mark label, only the mark it names).
                    if not acceptable(box,owner_check=False):continue
                    start=tuple(label['at']);end=visible_owner_leader(start,box,occupied,(owner_line_incident_ids(line_owner,start,occupied) if collinear_owners else {line_owner['id']}) if line_owner is not None else leader_owned_ids)
                    if end is None:continue
                    tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction;break
                if not acceptable(box):continue
                if owner_marker is not None and gap>=NEAR_RELOCATION_LEADER_MIN_GAP:
                    # A point label this far from its point is tied back to it by a visible leader; without one the next candidate is tried.
                    start=tuple(label['at']);end=visible_owner_leader(start,box,occupied,owner_incident_ids(start,owner_marker,occupied))
                    if end is None:continue
                    tie_to_owner(end)
                chosen=box;method='AUTO_'+direction if gap==12 else 'COORDINATE_RELOCATION_'+direction
                break
            if chosen is None and tick_owner is not None and tick_callout is None:
                # Two tick labels meeting near the origin (x=-1 and y=1) can leave one of them no clean box on its axis-normal sides. It may then slide along its
                # axis by up to the owner-alignment tolerance (it still names its own tick); the nearest slide that clears every other label and mark wins.
                for gap in default_gaps:
                    for direction in directions:
                        base=candidate(label['at'],w,h,direction,gap)
                        for slide in TICK_LABEL_SLIDES:
                            box=Box(base.x+slide,base.y,w,h) if label['tickAxis']=='x' else Box(base.x,base.y+slide,w,h)
                            if acceptable(box):chosen=box;method='TICK_SLIDE_'+direction;break
                        if chosen:break
                    if chosen:break
            if chosen is None and owner_marker is not None:
                # With another point close by, a box straight above/below/beside its point can reach into that point's cell. On those four
                # sides the box may slide along the side, in eighths of its size, at the near gaps that need no leader.
                for gap in (value for value in default_gaps if value<NEAR_RELOCATION_LEADER_MIN_GAP):
                    for direction in (value for value in directions if value in ('N','S','E','W')):
                        base=candidate(label['at'],w,h,direction,gap)
                        for k in (1,-1,2,-2,3,-3,4,-4):
                            box=Box(base.x+k*w/8,base.y,w,h) if direction in ('N','S') else Box(base.x,base.y+k*h/8,w,h)
                            if acceptable(box):chosen=box;method='SLIDE_'+direction;break
                        if chosen:break
                    if chosen:break
            if chosen is None and owner_marker is not None:
                # Last near resort, before the 64 px+ repair: a box whose only fault is a corner nearer another point. A visible leader from
                # its own point names the owner instead; the leader keeps clear of every other marker, line and label.
                start=tuple(label['at']);incident=None
                for gap in (value for value in default_gaps if value>=NEAR_RELOCATION_LEADER_MIN_GAP):
                    for direction in directions:
                        box=candidate(label['at'],w,h,direction,gap)
                        if not acceptable(box,owner_check=False):continue
                        incident=incident or owner_incident_ids(start,owner_marker,occupied)
                        end=visible_owner_leader(start,box,occupied,incident)
                        if end is None:continue
                        tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction;break
                    if chosen:break
        if chosen is None and 'wedgeSearch' in label and tick_callout is None:
            # No room inside the angle or beside its arc: outside the angle, on a leader from the middle of its own outermost arc.
            found=angle_outside_leader(label,w,h,occupied,(lambda box:acceptable(box) and not box_touches_wedge(box,label['wedgeSearch'])) if force_leader else acceptable,leader_owned_ids)
            if found is not None:
                box,start,end,direction=found
                label={**label,'at':list(start)};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction
            elif label.get('crossFallbackAllowed') is True and far_choice is None:
                # (FC) last resort: a leader from the angle's own arc that crosses a thin stroke or two (a side of the figure, a line through the vertex)
                found=angle_crossing_leader(label,w,h,occupied,acceptable,leader_owned_ids)
                if found is not None:
                    box,start,end,direction,_crossings=found
                    label={**label,'at':list(start)};tie_to_owner(end);leaders[-1]['crossFallback']=True;chosen=box;method='OWNER_LEADER_'+direction
        if chosen is None and far_choice is not None:chosen,method=far_choice
        if chosen is None and line_owner is not None:
            # The first anchor found no room: the same line may be written from other anchors on it (nearer boxes need no leader, farther ones a visible one).
            for alternate in label.get('alternateAt',()):
                for gap in default_gaps:
                    for direction in directions:
                        box=candidate(alternate,w,h,direction,gap)
                        if gap<NEAR_RELOCATION_LEADER_MIN_GAP:
                            if not acceptable(box):continue
                            label={**label,'at':list(alternate)};chosen=box;method='AUTO_'+direction;break
                        if not acceptable(box,owner_check=False):continue
                        end=visible_owner_leader(tuple(alternate),box,occupied,owner_line_incident_ids(line_owner,tuple(alternate),occupied) if collinear_owners else {line_owner['id']})
                        if end is None:continue
                        label={**label,'at':list(alternate)};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction;break
                    if chosen:break
                if chosen:break
        if chosen is None and line_owner is not None:
            # Wide search (E31): no anchor the author's list names found room. The drawn line is sampled end to end (the anchors nearest the preferred one
            # first), the nearer places that need no leader before the leader ones; when the line has a parallel neighbour so close that no leader may start
            # beside it, the leader that starts on its own line and only moves away from that neighbour (near_start) is tried in a second pass.
            geometry_line=line_owner['geometry'];chord_a,chord_b=geometry_line[0],geometry_line[-1]
            # wideRange: the band of the drawn line the author asked the label to stand in, counted along the line as drawn (from its first point), or
            # from its left (lower) end when wideLeftFirst (lineAt).
            if label.get('wideLeftFirst') and (chord_b[0],-chord_b[1])<(chord_a[0],-chord_a[1]):chord_a,chord_b=chord_b,chord_a
            chord=(chord_b[0]-chord_a[0],chord_b[1]-chord_a[1]);chord2=chord[0]**2+chord[1]**2
            if chord2>1e-9:
                preferred=max(0.0,min(1.0,((label['at'][0]-chord_a[0])*chord[0]+(label['at'][1]-chord_a[1])*chord[1])/chord2))
                band=label.get('wideRange') or (0.0,1.0)
                fractions=sorted((t for t in (k/(WIDE_LINE_STEPS+1) for k in range(1,WIDE_LINE_STEPS+1)) if band[0]-1e-9<=t<=band[1]+1e-9),key=lambda t:(round(abs(t-preferred),9),t))
                wide_anchors=[(chord_a[0]+chord[0]*t,chord_a[1]+chord[1]*t) for t in fractions]
                for near_start in (False,True):
                    for gap in WIDE_LINE_GAPS:
                        for anchor in wide_anchors:
                            for direction in DIRECTIONS:
                                base=candidate(anchor,w,h,direction,gap)
                                # the box straight out from the anchor, then slid sideways along its side (a box above a crowded end between two strokes is rarely centred on the anchor)
                                slides=((0,0),)+(tuple((k*w/4,0) for k in (-1,1,-2,2)) if direction in ('N','S') else tuple((0,k*h/2) for k in (-1,1,-2,2)) if direction in ('E','W') else ())
                                for dx,dy in slides:
                                    box=base if not (dx or dy) else Box(base.x+dx,base.y+dy,w,h)
                                    if gap<NEAR_RELOCATION_LEADER_MIN_GAP:
                                        if near_start or not acceptable(box):continue
                                        label={**label,'at':list(anchor)};chosen=box;method='AUTO_'+direction;break
                                    if not acceptable(box,owner_check=False):continue
                                    end=visible_owner_leader(anchor,box,occupied,owner_line_incident_ids(line_owner,anchor,occupied) if collinear_owners else {line_owner['id']},near_start=near_start)
                                    if end is None:continue
                                    label={**label,'at':list(anchor)};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction;break
                                if chosen:break
                            if chosen:break
                        if chosen:break
                    if chosen:break
        if chosen is None and line_owner is None and label.get('lineFallback') and label.get('alternateAt'):
            # lineFallback: a label that was placed the ordinary way (no ownership rule) and found no room; the same line may be written from the other
            # anchors on it, now under the line-owned rules (its own line clearly the nearest, or a visible leader from the anchor on the line).
            # Labels that already fit never get here, so their placement is exactly the ordinary one.
            fallback_owner=next((o for o in obstacles if o.get('kind')=='line' and o.get('id')==label.get('target')),None)
            if fallback_owner is not None:
                fallback_others=competing_lines(fallback_owner,obstacles) if collinear_owners else [o for o in obstacles if o.get('kind')=='line' and o is not fallback_owner]
                def acceptable_fallback(box,owner_check=True):
                    return (safe_area.contains(box) and _clear_box(box,occupied,static,label.get('labelGap',6))
                        and (not owner_check or line_label_unambiguous(box,fallback_owner,fallback_others,*owner_limits)))
                for alternate in label['alternateAt']:
                    for gap in LINE_FALLBACK_GAPS:
                        for direction in DIRECTIONS:
                            box=candidate(alternate,w,h,direction,gap)
                            if gap<NEAR_RELOCATION_LEADER_MIN_GAP:
                                if not acceptable_fallback(box):continue
                                label={**label,'at':list(alternate)};chosen=box;method='AUTO_'+direction;break
                            if not acceptable_fallback(box,owner_check=False):continue
                            end=visible_owner_leader(tuple(alternate),box,occupied,owner_line_incident_ids(fallback_owner,tuple(alternate),occupied) if collinear_owners else {fallback_owner['id']})
                            if end is None:continue
                            label={**label,'at':list(alternate)};tie_to_owner(end);chosen=box;method='OWNER_LEADER_'+direction;break
                        if chosen:break
                    if chosen:break
        if chosen is None and label.get('id')=='formula' and label.get('kind')=='EQUATION_LABEL' and label.get('target') is None and tick_owner is None and 'wedgeSearch' not in label:
            # (FC) The formula text of a graph belongs to no stroke: when no box beside its usual place is free (the y axis runs through the top strip and the text is wider than
            # either side of it), the nearest free box anywhere in the plot area takes it, so a long formula is never dropped. Reached only after every ordinary place failed.
            found=nearest_free_box(label['at'],w,h,safe_area,acceptable)
            if found is not None:chosen=found;method='FREE_AREA_NEAREST'
        if chosen is None and label.get('routeOwner') and not leader_only:
            anchors=[label['at'],*(label.get('alternateAt',()) if line_owner else ())]
            for anchor in anchors:
                if line_owner is not None:
                    points=line_owner['geometry']
                    if not any(point_segment_distance(anchor,a,b)<=1e-3 for a,b in zip(points,points[1:])):
                        continue
                owner_id=label['target']
                incident=owner_incident_ids(anchor,{'id':owner_id},occupied)
                # A vector end or intersection can locate a point with its dot hidden.
                # A leader still needs visible geometry to attach to at the exact anchor.
                if not any(o['id'] in incident and o['kind']!='leader' for o in obstacles):
                    continue
                route_result=routed_label_box(anchor,w,h,safe_area,occupied,incident,
                                              lambda box:acceptable(box,owner_check=False),allow_bend=label['kind']!='POINT_NAME')
                if route_result is None:
                    continue
                chosen,route=route_result
                label={**label,'at':list(anchor)}
                tie_to_owner(route[-1],route)
                method='OWNER_LEADER_ROUTED'
                break
        if chosen is None and line_owner is not None and label.get('crossFallbackAllowed') is True and not leader_only:
            # (FC) Last resort of a segment or line label (only layout(last_resort=True) sets crossFallbackAllowed): no box beside its line, no clear leader. The nearest free box
            # on a leader that starts on the label's own line and crosses at most CROSSING_LEADER_MAX_CROSSINGS thin strokes (an axis, a tick, a segment, a circle) at a clear angle.
            # The leader is marked crossFallback, which the rendered-layout check already allows; the observer still ties the label back to its line by that leader.
            best=None
            for anchor in [tuple(label['at'])]+[tuple(v) for v in label.get('alternateAt',())]:
                incident=set(owner_line_incident_ids(line_owner,anchor,occupied) if collinear_owners else {line_owner['id']})
                # a stroke drawn through the anchor itself (the x axis under a segment lying on it) is the label's own ground: the leader leaves it at the anchor, like its own line
                incident|={o.get('id') for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2
                    and any(point_segment_distance(anchor,c,d)<=1e-3 for c,d in zip(o['geometry'],o['geometry'][1:]))}
                found=crossing_leader_placement(anchor,w,h,occupied,acceptable,incident,allow_zero=True)
                if found is not None and (best is None or found[2]<best[0][2]):best=(found,anchor)
            if best is not None:
                (box,end,_crossings,direction),anchor=best
                label={**label,'at':list(anchor)};tie_to_owner(end);leaders[-1]['crossFallback']=True;chosen=box;method='OWNER_LEADER_'+direction
        repair=None
        if (chosen is None and require_measurements and owner_marker is not None and label['kind'] in OWNER_BOUND_POINT_LABELS
            and not label.get('candidateCenters') and isinstance(label.get('measuredFragmentSha256'),str)
            and len(label['measuredFragmentSha256'])==71 and label['measuredFragmentSha256'].startswith('sha256:')
            and isinstance(label.get('measuredFragmentOwner'),str) and label['measuredFragmentOwner']==label.get('target')
            and label.get('measuredFactRole') in {'GIVEN','DERIVED_INTERMEDIATE','CONCLUSION'}):
            # A label moved this far is tied back to its point by a leader. The leader may touch the geometry through the point only
            # at the point itself and must clear every other line, label and mark; otherwise the next candidate is tried.
            start=tuple(label['at']);incident=owner_incident_ids(start,owner_marker,occupied)
            for gap in MEASURED_OWNER_REPAIR_GAPS:
                for direction in directions:
                    box=candidate(label['at'],w,h,direction,gap)
                    if acceptable(box):
                        end=visible_owner_leader(start,box,occupied,incident)
                        if end is None:continue
                        tie_to_owner(end)
                        chosen=box;method='MEASURED_OWNER_SAFE_RELOCATION'
                        repair={'schemaVersion':'MEASURED_OWNER_SAFE_LABEL_RELOCATION_v1','failureClass':'OWNER_LABEL_NO_DEFAULT_CANDIDATE',
                            'labelId':label['id'],'labelKind':label['kind'],'ownerId':label['target'],'factRole':label['measuredFactRole'],
                            'sourceAt':list(label['at']),'ownerPoint':list(owner_marker['geometry']),
                            'competingPoints':[{'id':marker['id'],'geometry':list(marker['geometry'])} for marker in sorted(competing_markers,key=lambda item:item['id'])],
                            'measuredFragmentSha256':label['measuredFragmentSha256'],'measuredBox':{'width':w,'height':h},
                            'defaultSearch':{'directions':list(directions),'gaps':list(default_gaps)},
                            'supportedExtendedGaps':list(MEASURED_OWNER_REPAIR_GAPS),
                            'selected':{'direction':direction,'gap':gap,'box':asdict(box)},
                            'ownerPolicy':'EXACT_POINT_VORONOI_BOX_CORNERS','tolerancePxSquared':POINT_OWNER_DISTANCE_TOLERANCE_PX2}
                        repairs.append(repair);break
                if chosen:break
        if chosen is None and tick_owner is None and label.get('allowSuppress',False) and priority>=3:
            suppressed.append(label['id']);trace.append({'id':label['id'],'fallback':'LOW_PRIORITY_SUPPRESSION'});continue
        if chosen is None and tick_owner is None and panel is not None and panel.width>0 and label['kind']!='POINT_NAME' and label.get('allowPanel', True) and not (leader_only and str(label['id']).startswith('overlay-callout-')) and not (require_measurements and ring_like and owner_marker is not None and (label.get('panelText',label['text'])!=label['text'] or label.get('panelPrefix'))):   # (a panel variant of the text is not browser measured: the label stays unresolved, which the coordinate-placement ladder then handles instead of a worker error) (G18b) a point callout stands on a leader from its point, never in the side panel
            text=label.get('panelText',label['text'])
            if require_measurements:
                if text!=label['text'] or label.get('panelPrefix'):raise ValueError('BROWSER_PANEL_VARIANT_MEASUREMENT_REQUIRED:'+label['id'])
                pw,ph=w,h
            else:pw,ph=approximate_size(text,label.get('font',13.25))
            pw=max(pw,w);ph=max(ph,h)
            for row in range(0,int(panel.height),24):
                box=Box(panel.x,panel.y+row,pw,ph)
                if panel.contains(box) and acceptable(box):
                    chosen=box;method='SIDE_PANEL';label={**label,'text':text,'markup':html.escape(label.get('panelPrefix',''))+label['markup'] if label.get('markup') else None};break
        if (chosen is None and ((label['kind']=='POINT_NAME' and not label.get('directions') and not label.get('gaps') and label.get('preferred') is None)
                or (label['kind'] in {'COORDINATE_LABEL','EQUATION_LABEL'} and owner_marker is not None and ring_like))):
            # (E31) The same last resort for the coordinates of an unnamed point (ringLeader: an overlay point with unnamed+coordinates, a hidden construction point that writes its coordinates):
            # a box in the nearest free sector, on a visible leader from the point.
            # A point where several strokes meet (the centre of a circle with its radii) leaves no free cardinal direction for its name: the name
            # goes into the nearest free sector around the point, closest to it first. When that sector is outside the point's Voronoi cell (a long
            # name, a narrow sector) a visible leader from the point ties the name back to it.
            at=tuple(label['at']);ring=None;ring_method=None;incident=None
            # (G12-1) A callout label names the side to try first (directions[0]): the ring is searched from that heading outwards on both sides; other labels keep the fixed order.
            ring_steps=range(48)
            if leader_only and label.get('directions'):
                heading={'E':0,'SE':45,'S':90,'SW':135,'W':180,'NW':225,'N':270,'NE':315}.get(label['directions'][0])
                if heading is not None:ring_steps=sorted(range(48),key=lambda k:(min((k*7.5-heading)%360,(heading-k*7.5)%360),k))
            # (G18b) A point callout's leader (overlay-callout-*) first looks for a place whose leader crosses no axis and no tick (the rendered-layout audit refuses a callout leader across them);
            # only when no such place is free does it fall back to the leaderOnly rule that lets it cross them. Other labels run the one pass they always did.
            skip_passes=(frozenset(o['id'] for o in obstacles if isinstance(o.get('id'),str) and (re.search(r'-guide(-[xy])?$',o['id']) or o['id'].startswith('overlay-guide-'))),leader_skip) if leader_only and str(label['id']).startswith('overlay-callout-') else ((leader_skip,frozenset(o['id'] for o in obstacles if isinstance(o.get('id'),str) and (o.get('kind') in {'axis','tick'} or o['id'].startswith('tick-') or re.search(r'-guide(-[xy])?$',o['id']) or o['id'].startswith('overlay-guide-') or LEADER_MAY_CROSS_ASYMPTOTE.match(o['id'])))) if ring_like and not label.get('ringLeader') and not leader_only else (leader_skip,))
            for pass_skip in skip_passes:
                for radius in POINT_NAME_RING_RADII:
                    for step in ring_steps:
                        angle=math.radians(step*7.5)
                        box=Box(at[0]+radius*math.cos(angle)-w/2,at[1]+radius*math.sin(angle)-h/2,w,h)
                        if leader_only and box_point_distance(box,at)<LEADER_ONLY_MIN_PX:continue
                        if not leader_only and acceptable(box) and not (ring_like and box_point_distance(box,at)>ring_reach) and not (label['kind']=='POINT_NAME' and owner_marker is not None and box_point_distance(box,at)>POINT_NAME_RING_NEAR_PX):ring=box;ring_method='POINT_NAME_RING';break   # (G18c) beyond the observer's reach of its own point (60 px) a coordinate label needs a leader, not just a free box
                        if owner_marker is None or not acceptable(box,owner_check=False):continue
                        incident=incident or owner_incident_ids(at,owner_marker,occupied)
                        end=visible_owner_leader(at,box,occupied,incident,skip_ids=pass_skip)
                        if end is None:continue
                        tie_to_owner(end);ring=box
                        ring_method='OWNER_LEADER_'+('E','SE','S','SW','W','NW','N','NE')[int(((step*7.5+22.5)%360)//45)];break
                    if ring is not None:break
                if ring is not None:break
            if ring is None and label['kind']=='POINT_NAME' and owner_marker is not None and not leader_only:
                # (CL) The name is not allowed leaderless beyond POINT_NAME_RING_NEAR_PX, so a point lying beside a circle (inside its 6 px clearance) may leave it on a leader that only moves away
                incident=incident or owner_incident_ids(at,owner_marker,occupied)
                for radius in POINT_NAME_RING_RADII:
                    for step in ring_steps:
                        angle=math.radians(step*7.5)
                        box=Box(at[0]+radius*math.cos(angle)-w/2,at[1]+radius*math.sin(angle)-h/2,w,h)
                        if not acceptable(box,owner_check=False):continue
                        end=visible_owner_leader(at,box,occupied,incident,skip_ids=leader_skip,away_from_circles=True)
                        if end is None:continue
                        tie_to_owner(end);ring=box;ring_method='OWNER_LEADER_'+('E','SE','S','SW','W','NW','N','NE')[int(((step*7.5+22.5)%360)//45)];break
                    if ring is not None:break
            if ring is None and label['kind'] in {'COORDINATE_LABEL','EQUATION_LABEL'} and ring_like:
                # (G6c) Nothing outside the strokes is free for a wide coordinate label: the leader may then cross the point's own circle (never another stroke, label or point)
                # to reach the nearest free box. The leader still starts on its own dot and ends on the label box, which the observer ties back to the owner.
                crossing=[o for o in occupied if not (o.get('kind')=='circle' and o.get('id') in incident_ids)] if (incident_ids:=owner_incident_ids(at,owner_marker,occupied)) is not None else occupied
                for radius in POINT_NAME_RING_RADII:
                    for step in ring_steps:
                        angle=math.radians(step*7.5)
                        box=Box(at[0]+radius*math.cos(angle)-w/2,at[1]+radius*math.sin(angle)-h/2,w,h)
                        if not acceptable(box,owner_check=False):continue
                        end=visible_owner_leader(at,box,crossing,incident_ids,start_tolerance=2e-3)
                        if end is None:continue
                        tie_to_owner(end);ring=box;ring_method='OWNER_LEADER_'+('E','SE','S','SW','W','NW','N','NE')[int(((step*7.5+22.5)%360)//45)];break
                    if ring is not None:break
            if ring is None and leader_only and label['kind']=='EQUATION_LABEL' and label.get('ringLeader') and label.get('obliqueAllowed') is True and owner_marker is not None:
                # (OBL) A callout label too wide for any free place on a leader aimed at its centre: scan every free place nearest first, each with leader ends along the edges that face the point.
                incident_ids=owner_incident_ids(at,owner_marker,occupied)
                for pass_skip in skip_passes:
                    found=oblique_leader_placement(at,w,h,safe_area,occupied,incident_ids,pass_skip,acceptable)
                    if found is not None:
                        box,end=found;tie_to_owner(end);leaders[-1]['oblique']=True;ring=box;ring_method='OWNER_LEADER_OBLIQUE';break
            if ring is None and ((label['kind']=='POINT_NAME' and label.get('crossFallbackAllowed') is True) or (label['kind']=='COORDINATE_LABEL' and ring_like and not label.get('ringLeader'))) and owner_marker is not None and not leader_only:   # a coordinate label that found no clear leader either: the nearest free box on a leader that crosses a thin stroke or two (marked, never a point or another leader)
                # (CL) no clear place and no clear leader: the nearest free box on a leader that crosses a thin stroke or two
                incident=incident or owner_incident_ids(at,owner_marker,occupied)
                found=crossing_leader_placement(at,w,h,occupied,acceptable,incident,max_radius=CROSSING_LEADER_COORDINATE_MAX_RADIUS if label['kind']=='COORDINATE_LABEL' else None)
                if found is not None:
                    box,end,_crossings,direction=found
                    tie_to_owner(end);leaders[-1]['crossFallback']=True;ring=box;ring_method='OWNER_LEADER_'+direction
            if ring is not None:chosen=ring;method=ring_method
        if chosen is not None and label.get('axisValue') and not axis_value_box_ok(chosen,label):chosen=None   # (AXV) never kept away from its axis, whatever fallback placed it
        if chosen is None and label.get('axisAnchor') is not None and label.get('axisValue') in ('x','y') and not label.get('_axisRetry'):
            queue.append(axis_anchor_retry(label));continue   # after every other label: the tick numbers (required, owned) take their places first, the axis value gets what is left of its own x
        if chosen is None:
            if label['id']==must_place:return None
            unresolved.append(label['id'])
            trace.append({'id':label['id'],'fallback':'POLISH_REQUIRED','suggestions':['LEADER_LINE','VIEWPORT_EXPANSION','PANEL_SPLIT']});continue
        if label.get('hintNudge') is not None and chosen is not None and method!='OWNER_LEADER_ROUTED':
            # labelHints nudge: the chosen box moved by the author's [dx,dy] when the moved place is still free; a leader of this label is drawn again to the moved box
            tied=[row for row in leaders if row.get('ownerLabelId')==label['id']]
            moved=Box(chosen.x+label['hintNudge'][0],chosen.y+label['hintNudge'][1],w,h)
            kept=None
            if tied:
                start=tuple(tied[0]['from']);saved=(list(leaders),list(occupied));leaders[:]=[row for row in leaders if row.get('ownerLabelId')!=label['id']]
                occupied[:]=[row for row in occupied if row.get('id')!=label['id']+'-owner-leader']
                end=visible_owner_leader(start,moved,occupied,owner_incident_ids(start,owner_marker,occupied) if owner_marker is not None else leader_owned_ids|{o.get('id') for o in occupied if o.get('kind') in {'line','axis','auxiliary','curve'} and isinstance(o.get('geometry'),(list,tuple)) and len(o['geometry'])>=2 and any(point_segment_distance(start,c,d)<=0.5 for c,d in zip(o['geometry'],o['geometry'][1:]))}) if acceptable(moved,owner_check=False) else None
                if end is None:leaders[:]=saved[0];occupied[:]=saved[1]
                else:tie_to_owner(end);kept=moved
            elif acceptable(moved):kept=moved
            if kept is not None:chosen=kept;trace.append({'id':label['id'],'fallback':'HINT_NUDGE_APPLIED'})
            else:trace.append({'id':label['id'],'fallback':'HINT_NUDGE_REFUSED'})
        placed_label={**label,'box':asdict(chosen),'baseline':([chosen.x+chosen.width/2, chosen.y+chosen.height/2] if label.get('centered') else [chosen.x,chosen.y+chosen.height*.8]),'placement':method}
        placed.append(placed_label)
        occupied.append({'id':label['id'],'kind':'label','geometry':chosen})
        if 'leaderFrom' in placed_label and '_selectedLeaderPath' in placed_label:
            occupied.append({'id':label.get('leaderId',label['id']+'-leader'),'kind':'leader',
                             'geometry':placed_label['_selectedLeaderPath']})
        trace_row={'id':label['id'],'fallback':method}
        if repair is not None:trace_row['repair']=repair
        trace.append(trace_row)
    return {'labels':placed,'suppressed':suppressed,'unresolved':unresolved,'trace':trace,'repairs':repairs,'leaders':leaders,
        'status':'POLISH_REQUIRED' if unresolved else 'PASS','basis':'APPROXIMATE_BUILD_SIDE_ONLY'}
