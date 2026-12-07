"""Independent solid-figure observer. Does not import the producer.

Re-derives the 3D model from the plan alone (vertices of prisms, pyramids and frusta; radii and heights of round solids; the faces of a net) and
projects it with the declared fixed projection (orthographic, yaw 28 deg, pitch 20 deg). It then checks the FINAL SVG bytes: every edge piece
is solid or dashed according to its own depth test (rays toward the viewer against every face), pieces cover their edge exactly, vertex positions
fit one scale, ellipse centres and axes, tangent silhouette lines, net faces congruent to the solid's faces and joined along equal edges without
overlap, and every name and length label (value read back from its TeX, place beside its owner, clear of every stroke and other label).
"""
import hashlib
import math
import re
import xml.etree.ElementTree as ET
from sphere_section_glyphs import verify_sphere_label
from cylinder_helix_glyphs import verify_helix_name

NS = '{http://www.w3.org/2000/svg}'
DEFAULT_YAW_DEG = 28
YAW = math.radians(28.0)
PITCH = math.radians(20.0)
POS_TOL = 0.9        # px
PRISM_UNION_KIND = 'ORTHOGONAL_SQUARE_PRISM_UNION'
NAME = re.compile(r'^[A-Z]′?$')
# the tints of a highlight fill (a colour and an opacity): written here again from the grammar, not read from the producer
BASE_FILL_STYLE = {'LIGHT': ('#7fa6e8', 0.32), 'MEDIUM': ('#7fa6e8', 0.55), 'WARM': ('#f2a65a', 0.42), 'GREEN': ('#6fcf97', 0.42), 'ROSE': ('#e98aa8', 0.42), 'VIOLET': ('#a78bdb', 0.42)}
NAME_MULTI = re.compile(r'^[A-Z]′?(?:,[A-Z]′?){1,3}$')   # one vertex, several names: "M,A,I" (an entry of a names list)
LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
NAME_TOKEN = re.compile(r'[A-Z]′?|\.')


# --- vectors and the projection -----------------------------------------------------------------------------------------------------------
def vsub(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
def vadd(a, b): return (a[0] + b[0], a[1] + b[1], a[2] + b[2])
def vmul(a, k): return (a[0] * k, a[1] * k, a[2] * k)
def vdot(a, b): return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
def vcross(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
def vlen(a): return math.sqrt(vdot(a, a))
def vunit(a):
    l = vlen(a)
    return a if l == 0 else vmul(a, 1.0 / l)


# the viewer sits at yaw toward +x, in front (-y) and above by pitch: n points from the object to the viewer; the screen axes follow from n
VIEW = SCREEN_X = DEPTH = SCREEN_Y = None


def set_view(yaw_deg):
    """the projection of the figure being audited: plan.view.yawDeg (28 unless the plan turns the view); audit() calls it first, so one audit never sees another's yaw"""
    global YAW, VIEW, SCREEN_X, DEPTH, SCREEN_Y
    YAW = math.radians(float(yaw_deg))
    VIEW = (math.sin(YAW) * math.cos(PITCH), -math.cos(YAW) * math.cos(PITCH), math.sin(PITCH))
    SCREEN_X = (math.cos(YAW), math.sin(YAW), 0.0)
    DEPTH = (-math.sin(YAW), math.cos(YAW), 0.0)   # the horizontal direction into the picture, perpendicular to the screen's horizontal
    SCREEN_Y = vcross(VIEW, SCREEN_X)   # n x e_x = e_y (right-handed screen)


set_view(DEFAULT_YAW_DEG)


def project(p):
    """screen units, y up"""
    return (vdot(p, SCREEN_X), vdot(p, SCREEN_Y))


# --- the model from the plan ---------------------------------------------------------------------------------------------------------------
def _letters(start, count): return [LETTERS[start + k] if start + k < 26 else None for k in range(count)]


def _clean_names(list_):
    out = []
    for x in list_:
        if x is None or x == '.': out.append(None)
        elif isinstance(x, str) and (NAME.fullmatch(x) or NAME_MULTI.fullmatch(x)): out.append(x)
        else: raise ValueError('SOLID_NAMES_INVALID')
    return out


def _poly_names(kind, n, names):
    if names is None:
        return _letters(0, n), ([] if kind == 'PYRAMID' else _letters(n, n)), (LETTERS[n] if kind == 'PYRAMID' else None)
    if isinstance(names, (str, list)):
        lst = _clean_names(NAME_TOKEN.findall(names) if isinstance(names, str) else list(names))
        need = n + 1 if kind == 'PYRAMID' else 2 * n
        if len(lst) != need: raise ValueError('SOLID_NAMES_INVALID')
        return (lst[:n], [], lst[n]) if kind == 'PYRAMID' else (lst[:n], lst[n:], None)
    base = _letters(0, n) if names.get('base') is None else _clean_names(NAME_TOKEN.findall(names['base']) if isinstance(names['base'], str) else list(names['base']))
    top = [] if kind == 'PYRAMID' else (_letters(n, n) if names.get('top') is None else _clean_names(NAME_TOKEN.findall(names['top']) if isinstance(names['top'], str) else list(names['top'])))
    apex = (names.get('apex') or LETTERS[n]) if kind == 'PYRAMID' else None
    return base, top, apex


def base_polygon(base):
    plane = base.get('plane', 'XY')
    kind = base.get('kind')
    if kind == 'RECT':
        w, d = float(base['width']), float(base['depth'])
        pts = [(0.0, 0.0), (w, 0.0), (w, d), (0.0, d)]
    elif kind == 'REGULAR':
        n, side = int(base['n']), float(base['side'])
        R = side / (2 * math.sin(math.pi / n))
        pts = [(R * math.cos(-math.pi / 2 - math.pi / n + 2 * math.pi * k / n), R * math.sin(-math.pi / 2 - math.pi / n + 2 * math.pi * k / n)) for k in range(n)]
    elif kind == 'POLYGON':
        pts = [(float(p[0]), float(p[1])) for p in base['points']]
    else:
        raise ValueError('SOLID_BASE_INVALID')
    return pts, plane


def build_solid(spec):
    kind = spec['kind']
    # only round solids stand on one another (on:"<id>")
    if spec.get('on') is not None and kind in ('PRISM', 'PYRAMID', 'FRUSTUM', 'REGULAR_POLYHEDRON', 'BIPYRAMID'): raise ValueError('SOLID_STACK_UNSUPPORTED:' + kind)
    if kind == 'REGULAR_POLYHEDRON': return build_regular(spec)
    if kind == 'BIPYRAMID': return build_bipyramid(spec)
    if kind == PRISM_UNION_KIND: return build_prism_union(spec)
    if kind in ('PRISM', 'PYRAMID', 'FRUSTUM'):
        pts, plane = base_polygon(spec['base'])
        n, h = len(pts), float(spec['height'])
        lift = (lambda p, e=0.0: (p[0], p[1], e)) if plane == 'XY' else (lambda p, e=0.0: (p[0], e, p[1]))
        bottom = [lift(p) for p in pts]
        cx = sum(p[0] for p in pts) / n
        cy = sum(p[1] for p in pts) / n
        if kind == 'PRISM':
            ext = (0.0, 0.0, h) if plane == 'XY' else (0.0, h, 0.0)
            top = [vadd(p, ext) for p in bottom]
        elif kind == 'PYRAMID':
            foot = spec.get('apex') or (cx, cy)
            top = [(float(foot[0]), float(foot[1]), h)]
        else:
            k = float(spec['topScale'])
            fx, fy = spec.get('foot') or (cx, cy)
            top = [(fx + k * (p[0] - fx), fy + k * (p[1] - fy), h) for p in pts]
        bn, tn, an = _poly_names(kind, n, spec.get('names'))
        verts = [(bn[i], bottom[i]) for i in range(n)]
        if kind == 'PYRAMID': verts.append((an, top[0]))
        else: verts += [(tn[i], top[i]) for i in range(n)]
        # a vertex written "M,A,I" is named M (edges and the label id use the first name) and answers to all three
        aliases = {i: name.split(',') for i, (name, _) in enumerate(verts) if name and ',' in name}
        verts = [(name.split(',')[0] if name and ',' in name else name, p) for name, p in verts]
        faces = [list(range(n))]
        if kind == 'PRISM' or kind == 'FRUSTUM':
            faces.append([i + n for i in range(n)])
            faces += [[i, (i + 1) % n, (i + 1) % n + n, i + n] for i in range(n)]
        else:
            faces += [[i, (i + 1) % n, n] for i in range(n)]
        if spec.get('cuts') is not None:
            # planes cutting parts off a convex polyhedron: the solid that is drawn is what remains (derived here from the plan alone)
            if spec.get('count') is not None: raise ValueError('SOLID_COUNT_UNSUPPORTED:CUT')
            verts, faces, aliases = apply_cuts(verts, faces, aliases, spec['cuts'], kind)
            return {'id': spec.get('id'), 'kind': kind, 'cat': 'POLY', 'verts': verts, 'faces': faces, 'height': h, 'aliases': aliases, 'cut': True}
        bore = None
        if spec.get('bore') is not None:
            # bore:{radius} through a PRISM over a RECT or an even REGULAR base (this observer's own copy of the rules)
            raw, base = spec['bore'], spec['base']
            if kind != 'PRISM' or plane != 'XY' or spec.get('cuts') is not None: raise ValueError('SOLID_BORE_UNSUPPORTED:' + kind)
            if not isinstance(raw, dict) or set(raw) - {'radius'} or not isinstance(raw.get('radius'), (int, float)) or isinstance(raw.get('radius'), bool): raise ValueError('SOLID_BORE_INVALID')
            if base.get('kind') == 'RECT': inner = min(float(base['width']), float(base['depth'])) / 2
            elif base.get('kind') == 'REGULAR' and int(base['n']) % 2 == 0: inner = float(base['side']) / (2 * math.tan(math.pi / int(base['n'])))
            else: raise ValueError('SOLID_BORE_UNSUPPORTED:BASE')
            bore = {'radius': float(raw['radius']), 'cx': cx, 'cy': cy}
            if not (0 < bore['radius'] < inner - 1e-9): raise ValueError('SOLID_BORE_TOO_WIDE')
            outer = max(math.hypot(p[0] - cx, p[1] - cy) for p in pts)
            if h * math.cos(PITCH) / math.sin(PITCH) < outer + bore['radius']: raise ValueError('SOLID_BORE_HOST_TOO_LOW')
        return {'id': spec.get('id'), 'kind': kind, 'cat': 'POLY', 'verts': verts, 'faces': faces, 'height': h, 'aliases': aliases, **({'bore': bore} if bore else {})}
    if kind in ('CYLINDER', 'CONE', 'CONE_FRUSTUM', 'SPHERE', 'HEMISPHERE'):
        r = float(spec['radius'])
        cone = kind in ('CONE', 'CONE_FRUSTUM')
        orientation = spec.get('orientation', 'APEX_UP')
        if orientation not in ('APEX_UP', 'APEX_DOWN'):
            raise ValueError('SOLID_ORIENTATION_UNSUPPORTED')
        # a hemisphere may stand on its dome (APEX_DOWN: the pole is the lowest point, the flat disc the top)
        if orientation == 'APEX_DOWN' and not cone and kind != 'HEMISPHERE':
            raise ValueError('SOLID_ORIENTATION_UNSUPPORTED')
        if spec.get('on') is not None and not isinstance(spec.get('on'), str): raise ValueError('SOLID_STACK_INVALID')
        down = orientation == 'APEX_DOWN'
        if kind == 'SPHERE': h, r0, r1 = 2 * r, r, r
        elif kind == 'HEMISPHERE': h, r0, r1 = r, r, r
        else:
            helix=spec.get('helix')
            h = math.pi*helix['heightPi'] if isinstance(helix,dict) and helix.get('heightPi') is not None else float(spec['height'])
            narrow = {'CYLINDER': r, 'CONE': 0.0, 'CONE_FRUSTUM': float(spec.get('topRadius', 0))}[kind]
            r0, r1 = (narrow, r) if down else (r, narrow)
        names = spec.get('names') or {}
        # level / levelRim / rim: the centre of a LEVEL section's circle and the points of the right contour generator on that circle and on the base circle (cone or frustum only)
        level_names = {k: names[k] for k in ('level', 'levelRim', 'rim') if names.get(k) is not None}
        if level_names and kind not in ('CONE', 'CONE_FRUSTUM'): raise ValueError('SOLID_NAMES_INVALID')
        pts = []
        # at:{x,y}: a ball inside a cylinder stands off the axis (x along the screen's horizontal, y into the picture); its centre carries that
        at, hx, hy = None, 0.0, 0.0
        if spec.get('at') is not None:
            at = spec['at']
            if kind != 'SPHERE' or not isinstance(spec.get('inside'), str): raise ValueError('SOLID_NEST_INVALID')
            if not isinstance(at, dict) or set(at) - {'x', 'y'}: raise ValueError('SOLID_BALLS_INVALID')
            at = (float(at.get('x') or 0.0), float(at.get('y') or 0.0))
            hx, hy = at[0] * SCREEN_X[0] + at[1] * DEPTH[0], at[0] * SCREEN_X[1] + at[1] * DEPTH[1]
        if kind == 'SPHERE': pts.append((names.get('center'), 'center', (hx, hy, float(spec['centerZ']) if spec.get('centerZ') is not None else r)))
        elif kind == 'HEMISPHERE': pts.append((names.get('center'), 'center', (0.0, 0.0, r if down else 0.0)))
        else:
            pts.append((names.get('center'), 'center', (0.0, 0.0, h if down and kind == 'CONE' else 0.0)))
            if kind == 'CONE': pts.append((names.get('apex'), 'apex', (0.0, 0.0, 0.0 if down else h)))
            else: pts.append((names.get('top'), 'top', (0.0, 0.0, h)))
        if spec.get('cut') is not None:
            if kind != 'SPHERE': raise ValueError('SOLID_SPHERE_CUT_UNSUPPORTED')
            check_cut_spec(spec['cut'])
        # baseFill (CYLINDER, CONE, CONE_FRUSTUM): the base circle is tinted, optionally named inside the tint
        base_fill = None
        if spec.get('baseFill') is not None:
            if kind not in ('CYLINDER', 'CONE', 'CONE_FRUSTUM'): raise ValueError('SOLID_BASE_FILL_UNSUPPORTED:' + kind)
            raw = spec['baseFill']
            opts = {} if raw is True else {'fill': raw} if isinstance(raw, str) else raw
            if not isinstance(opts, dict) or set(opts) - {'fill', 'face', 'label'}: raise ValueError('SOLID_BASE_FILL_INVALID')
            fill, face = opts.get('fill', 'LIGHT'), opts.get('face', 'BOTTOM')
            if not isinstance(fill, str) or fill not in BASE_FILL_STYLE: raise ValueError('SOLID_HIGHLIGHT_FILL_INVALID')
            if face not in ('BOTTOM', 'TOP') or not (r0 if face == 'BOTTOM' else r1) > 0: raise ValueError('SOLID_BASE_FILL_INVALID')
            if opts.get('label') is not None and (not isinstance(opts['label'], str) or not TEXT_LABEL.fullmatch(opts['label']) or opts['label'].strip() != opts['label']): raise ValueError('SOLID_LABEL_TEXT_INVALID')
            base_fill = {'face': face, 'fill': fill, 'label': opts.get('label')}
        # bore:{radius}: a hole through a cylinder along its axis (this observer's own copy of the rules)
        bore = None
        if spec.get('bore') is not None:
            raw = spec['bore']
            if kind != 'CYLINDER': raise ValueError('SOLID_BORE_UNSUPPORTED:' + kind)
            if spec.get('inside') is not None or spec.get('on') is not None or spec.get('axis') is not None or spec.get('baseFill') is not None: raise ValueError('SOLID_BORE_UNSUPPORTED:COMBINATION')
            if not isinstance(raw, dict) or set(raw) - {'radius'} or not isinstance(raw.get('radius'), (int, float)) or isinstance(raw.get('radius'), bool): raise ValueError('SOLID_BORE_INVALID')
            bore = float(raw['radius'])
            if not (0 < bore < r): raise ValueError('SOLID_BORE_INVALID')
        axis = spec.get('axis')
        if axis is not None:
            # a hemisphere carries an axis only when it stands on another solid (a stack's axis may be written on its top member)
            if kind not in ('CYLINDER', 'CONE', 'CONE_FRUSTUM') and not (kind == 'HEMISPHERE' and spec.get('on') is not None) or spec.get('inside') is not None: raise ValueError('SOLID_AXIS_UNSUPPORTED:' + kind)
            axis = {'label': axis.get('label') if isinstance(axis, dict) else None}
        return {'id': spec.get('id'), 'kind': kind, 'cat': 'SPHERE' if kind in ('SPHERE', 'HEMISPHERE') else 'REV',
                'r': r, 'r0': r0, 'r1': r1, 'orientation': orientation, 'height': h, 'points': pts,
                'inside': spec.get('inside'), 'cut': spec.get('cut'), 'bore': bore, 'axis': axis, 'on': spec.get('on'), 'lift': 0.0, 'covered': False, 'at': at, 'hx': hx, 'hy': hy, 'base_fill': base_fill, 'level_names': level_names,
                'cz': (float(spec['centerZ']) if spec.get('centerZ') is not None else r) if kind == 'SPHERE' else (r if (kind == 'HEMISPHERE' and down) else 0.0)}
    raise ValueError('SOLID_KIND_UNSUPPORTED')


# --- regular polyhedra and bipyramids (E29) ------------------------------------------------------------------------------------------------------------
# Derived here from the plan and the spec (vertex order, orientation) alone, by other routes than the producer's: the tetrahedron from the vertices of a cube, the
# octahedron from the axes, the icosahedron and dodecahedron from their golden-ratio coordinates turned until a 5-fold axis stands upright (the producer builds the
# icosahedron from rings and the dodecahedron as its dual). Vertex order: tetrahedron base triangle (azimuths -150, -30, 90 degrees) then the apex; octahedron the square
# ring (azimuths -135, -45, 45, 135) then the upper and the lower apex; icosahedron the upper apex, the upper ring (azimuths -90 + 72k), the lower ring (-54 + 72k), the
# lower apex; dodecahedron four rings of five (upper pentagon, upper-middle, lower-middle, lower pentagon; azimuths -54 + 72k for the first two, -18 + 72k for the others).
PHI = (1 + math.sqrt(5)) / 2
REGULAR_FACE_COUNTS = (4, 8, 12, 20)


def _rot_axis_to_z(points, axis):
    """the points turned (Rodrigues) so that the direction `axis` becomes +z"""
    a = vunit(axis)
    k = vcross(a, (0.0, 0.0, 1.0))
    s, c = vlen(k), a[2]
    if s < 1e-12: return [p if c > 0 else (p[0], -p[1], -p[2]) for p in points]
    k = vmul(k, 1.0 / s)
    return [vadd(vadd(vmul(p, c), vmul(vcross(k, p), s)), vmul(k, vdot(k, p) * (1 - c))) for p in points]


def _turn_z(points, angle):
    ca, sa = math.cos(angle), math.sin(angle)
    return [(p[0] * ca - p[1] * sa, p[0] * sa + p[1] * ca, p[2]) for p in points]


def _az(p): return math.atan2(p[1], p[0])


def _sorted_from(points, start_az):
    """points ordered counter-clockwise by azimuth, beginning at the one nearest `start_az`"""
    return sorted(points, key=lambda p: (_az(p) - start_az + 1e-7) % (2 * math.pi))


def _ring_cycle(points, centre_dir):
    """the points sorted cyclically around a direction (counter-clockwise seen from outside)"""
    axis = vunit(centre_dir)
    helper = (1.0, 0.0, 0.0) if abs(axis[0]) < 0.9 else (0.0, 1.0, 0.0)
    e1 = vunit(vcross(axis, helper))
    e2 = vcross(axis, e1)
    return sorted(points, key=lambda p: math.atan2(vdot(p, e2), vdot(p, e1)))


def regular_polyhedron(count, side):
    """vertices (3-tuples) and faces (index lists) of the regular polyhedron with `count` faces and edge `side`, standing on z = 0"""
    if count == 4:
        raw = [(1.0, 1.0, 1.0), (1.0, -1.0, -1.0), (-1.0, 1.0, -1.0), (-1.0, -1.0, 1.0)]    # four vertices of a cube: edge 2 sqrt 2
        turned = _rot_axis_to_z(raw, raw[0])                                                   # the first becomes the apex on the +z axis
        apex, base = turned[0], turned[1:]
        base = _sorted_from(_turn_z(base, -math.radians(150) - _az(base[0])), -math.radians(150))
        k = side / (2 * math.sqrt(2))
        pts = [vmul(p, k) for p in [*base, apex]]
        faces = [[0, 1, 2], [0, 1, 3], [1, 2, 3], [2, 0, 3]]
    elif count == 8:
        r = side / math.sqrt(2)
        ring = _turn_z([(r, 0.0, 0.0), (0.0, r, 0.0), (-r, 0.0, 0.0), (0.0, -r, 0.0)], -math.radians(135))
        pts = [*ring, (0.0, 0.0, r), (0.0, 0.0, -r)]
        faces = [[k, (k + 1) % 4, 4] for k in range(4)] + [[k, (k + 1) % 4, 5] for k in range(4)]
    else:
        ico = [(0.0, a, b * PHI) for a in (1.0, -1.0) for b in (1.0, -1.0)] + [(a, b * PHI, 0.0) for a in (1.0, -1.0) for b in (1.0, -1.0)] + [(b * PHI, 0.0, a) for a in (1.0, -1.0) for b in (1.0, -1.0)]
        if count == 20:
            top_axis = ico[0]
            pts = _rot_axis_to_z(ico, top_axis)
            levels = sorted(pts, key=lambda p: -p[2])
            top, upper, lower, bottom = levels[0], levels[1:6], levels[6:11], levels[11]
            turn = -math.pi / 2 - _az(upper[0])
            top, bottom = _turn_z([top], turn)[0], _turn_z([bottom], turn)[0]
            upper, lower = _turn_z(upper, turn), _turn_z(lower, turn)
            upper = _sorted_from(upper, -math.pi / 2)
            lower = _sorted_from(lower, -math.pi / 2 + math.pi / 5)
            pts = [top, *upper, *lower, bottom]
            faces = [[0, 1 + k, 1 + (k + 1) % 5] for k in range(5)] + [[1 + k, 1 + (k + 1) % 5, 6 + k] for k in range(5)] \
                + [[6 + k, 6 + (k + 1) % 5, 1 + (k + 1) % 5] for k in range(5)] + [[11, 6 + (k + 1) % 5, 6 + k] for k in range(5)]
            scale = side / 2.0
        else:
            raw = [(a, b, c) for a in (1.0, -1.0) for b in (1.0, -1.0) for c in (1.0, -1.0)]
            raw += [(0.0, a * PHI, b / PHI) for a in (1.0, -1.0) for b in (1.0, -1.0)] + [(a / PHI, 0.0, b * PHI) for a in (1.0, -1.0) for b in (1.0, -1.0)] + [(a * PHI, b / PHI, 0.0) for a in (1.0, -1.0) for b in (1.0, -1.0)]
            turned = _rot_axis_to_z(raw, (0.0, 1.0, PHI))
            rows = sorted(turned, key=lambda p: -p[2])
            groups = [rows[0:5], rows[5:10], rows[10:15], rows[15:20]]
            turn = -math.pi / 2 + math.pi / 5 - _az(groups[0][0])
            groups = [_turn_z(g, turn) for g in groups]
            groups = [_sorted_from(groups[0], -math.pi / 2 + math.pi / 5), _sorted_from(groups[1], -math.pi / 2 + math.pi / 5),
                      _sorted_from(groups[2], -math.pi / 2 + math.pi / 5 + math.pi / 5), _sorted_from(groups[3], -math.pi / 2 + math.pi / 5 + math.pi / 5)]
            pts = [p for g in groups for p in g]
            # a face stands on each axis of the icosahedron: its five vertices are the ones nearest that axis
            el = math.atan(0.5)
            dirs = [(0.0, 0.0, 1.0)] + [(math.cos(el) * math.cos(-math.pi / 2 + 2 * math.pi * k / 5), math.cos(el) * math.sin(-math.pi / 2 + 2 * math.pi * k / 5), math.sin(el)) for k in range(5)] \
                + [(math.cos(el) * math.cos(-math.pi / 2 + math.pi / 5 + 2 * math.pi * k / 5), math.cos(el) * math.sin(-math.pi / 2 + math.pi / 5 + 2 * math.pi * k / 5), -math.sin(el)) for k in range(5)] + [(0.0, 0.0, -1.0)]
            faces = []
            for d in dirs:
                near = sorted(range(20), key=lambda i: -vdot(pts[i], d))[:5]
                order = _ring_cycle([pts[i] for i in near], d)
                faces.append([pts.index(p) for p in order])
            scale = side * PHI / 2.0
        pts = [vmul(p, scale) for p in pts]
    z0 = min(p[2] for p in pts)
    return [(p[0], p[1], p[2] - z0) for p in pts], faces


def _flat_names(total, names):
    if names is None: return _letters(0, total)
    lst = _clean_names(NAME_TOKEN.findall(names) if isinstance(names, str) else list(names))
    if len(lst) != total: raise ValueError('SOLID_NAMES_INVALID')
    return lst


def build_regular(spec):
    count, side = spec.get('faces'), float(spec['side'])
    if count not in REGULAR_FACE_COUNTS: raise ValueError('SOLID_REGULAR_FACES_UNSUPPORTED')
    pts, faces = regular_polyhedron(count, side)
    # every edge of every face is `side` long and every face is planar: the construction checks itself
    for f in faces:
        for k in range(len(f)):
            if abs(vlen(vsub(pts[f[k]], pts[f[(k + 1) % len(f)]])) - side) > 1e-7 * side: raise ValueError('SOLID_OBSERVER_REGULAR_EDGE')
    names = _flat_names(len(pts), spec.get('names'))
    aliases = {i: n.split(',') for i, n in enumerate(names) if n and ',' in n}
    verts = [(n.split(',')[0] if n and ',' in n else n, pts[i]) for i, n in enumerate(names)]
    return {'id': spec.get('id'), 'kind': 'REGULAR_POLYHEDRON', 'cat': 'POLY', 'verts': verts, 'faces': faces, 'height': max(p[2] for p in pts), 'aliases': aliases}


def build_bipyramid(spec):
    base, h = spec['base'], float(spec['height'])
    ring2d, plane = base_polygon(base)
    if plane != 'XY': raise ValueError('SOLID_BASE_PLANE_UNSUPPORTED')
    n = len(ring2d)
    ring = [(x, y, h) for x, y in ring2d]
    cx, cy = sum(p[0] for p in ring) / n, sum(p[1] for p in ring) / n
    pts = [*ring, (cx, cy, 2 * h), (cx, cy, 0.0)]
    faces = [[i, (i + 1) % n, n] for i in range(n)] + [[i, (i + 1) % n, n + 1] for i in range(n)]
    names = _flat_names(len(pts), spec.get('names'))
    aliases = {i: nm.split(',') for i, nm in enumerate(names) if nm and ',' in nm}
    verts = [(nm.split(',')[0] if nm and ',' in nm else nm, pts[i]) for i, nm in enumerate(names)]
    return {'id': spec.get('id'), 'kind': 'BIPYRAMID', 'cat': 'POLY', 'verts': verts, 'faces': faces, 'height': 2 * h, 'aliases': aliases}


def build_prism_union(spec):
    """Derive the six terminal squares and the four exposed side rectangles of each arm."""
    side, length = spec.get('side'), spec.get('length')
    if set(spec) - {'id', 'kind', 'side', 'length'}:
        raise ValueError('SOLID_UNION_PARAM_INVALID')
    if any(type(d) not in (float, int) or not 0 < d <= 1000 for d in (side, length)) or length <= side:
        raise ValueError('SOLID_UNION_DIMENSION_INVALID')
    inner, outer = side / 2, length / 2
    quads = []
    for axis in range(3):
        u, v = [i for i in range(3) if i != axis]
        for sign in (-1, 1):
            ring = []
            for s, t in [(-inner, -inner), (inner, -inner), (inner, inner), (-inner, inner)]:
                point = [0.0] * 3
                point[axis], point[u], point[v] = sign * outer, s, t
                ring.append(tuple(point))
            joints = [tuple(sign * inner if j == axis else p[j] for j in range(3)) for p in ring]
            quads.append(ring)
            for i in range(4):
                j = (i + 1) % 4
                quads.append([ring[i], ring[j], joints[j], joints[i]])
    pts = sorted({p for quad in quads for p in quad})
    indices = {p: i for i, p in enumerate(pts)}
    return {'id': spec.get('id'), 'kind': PRISM_UNION_KIND, 'cat': 'POLY',
            'verts': [(None, p) for p in pts], 'faces': [[indices[p] for p in quad] for quad in quads],
            'height': length, 'aliases': {}}


# --- planes cutting a convex polyhedron -----------------------------------------------------------------------------------------------------------------
CUT_EPS = 1e-6
CUT_AT = re.compile(r'^([1-9]\d?)/([1-9]\d?)$')


def apply_cuts(verts, faces, aliases, cuts, kind=None):
    """The polyhedron left after cutting by one or two planes, one after the other. A plane is given by 3-6 points, each at the fraction p/q of an edge
    (written as its two vertex names) of the solid as it is at that cut; the side with strictly more vertices stays (keep:"<vertex>" decides a tie).
    The remaining vertices keep their order, the new vertices (one per edge crossing the plane) follow, ordered by the (low, high) indices of their edge in
    the solid before the cut; the section is one more face. Re-derived here independently of the producer."""
    if not isinstance(cuts, list) or not 1 <= len(cuts) <= 2: raise ValueError('SOLID_CUT_COUNT_INVALID')
    for number, cut in enumerate(cuts, 1):
        verts, faces, aliases = _cut_once(verts, faces, aliases, cut, number, kind)
    return verts, faces, aliases


def _cut_once(verts, faces, aliases, cut, number=1, kind=None):
    entries = cut.get('through', [])
    corner_tokens = cut.get('vertices', [])
    if cut.get('through') is None and cut.get('vertices') is None: raise ValueError('SOLID_CUT_INVALID')
    if not isinstance(entries, list) or not isinstance(corner_tokens, list) or not 3 <= len(entries) + len(corner_tokens) <= 6: raise ValueError('SOLID_CUT_INVALID')

    def index_of(name):
        for i, (n, _) in enumerate(verts):
            if n == name or name in aliases.get(i, []): return i
        return -1
    edges = set()
    for f in faces:
        for i in range(len(f)):
            edges.add((min(f[i], f[(i + 1) % len(f)]), max(f[i], f[(i + 1) % len(f)])))
    # corners of the solid the plane passes through: a name, or (first cut only) a reference to a slot of the uncut solid: "#b0", "#t2", "#apex", "#v5"
    corners = []
    for token in corner_tokens:
        if not isinstance(token, str): raise ValueError('SOLID_CUT_INVALID')
        if '#' in token:
            if number != 1: raise ValueError('SOLID_CUT_VERTEX_REF_UNSUPPORTED')
            m = VREF.fullmatch(token)
            if not m or m.group(1) is not None: raise ValueError('SOLID_VREF_INVALID')
            ring, idx, apex = m.group(2), m.group(3), m.group(4)
            total = len(verts)
            n_ring = total - 1 if kind == 'PYRAMID' else total - 2 if kind == 'BIPYRAMID' else total // 2
            if ring == 'v': i = int(idx) if int(idx) < total else None
            elif kind == 'REGULAR_POLYHEDRON': i = None
            elif apex == 'apex': i = n_ring if kind in ('PYRAMID', 'BIPYRAMID') else None
            elif apex == 'apex2': i = n_ring + 1 if kind == 'BIPYRAMID' else None
            elif ring == 'b': i = int(idx) if int(idx) < n_ring else None
            else: i = None if kind in ('PYRAMID', 'BIPYRAMID') else (n_ring + int(idx) if int(idx) < n_ring else None)
            if i is None: raise ValueError('SOLID_VREF_UNKNOWN')
        else:
            i = index_of(token)
            if i < 0: raise ValueError('SOLID_CUT_VERTEX_UNKNOWN')
        corners.append({'index': i, 'p': verts[i][1]})
    if len({x['index'] for x in corners}) != len(corners): raise ValueError('SOLID_CUT_INVALID')
    through = []
    for entry in entries:
        text, at = entry[0], entry[1]
        names = NAME_TOKEN.findall(text)
        if len(names) != 2 or ''.join(names) != text or '.' in names: raise ValueError('SOLID_CUT_INVALID')
        a, b = index_of(names[0]), index_of(names[1])
        if a < 0 or b < 0 or a == b or (min(a, b), max(a, b)) not in edges: raise ValueError('SOLID_CUT_EDGE_UNKNOWN:' + text)
        m = CUT_AT.fullmatch(at)
        if not m or int(m.group(1)) >= int(m.group(2)): raise ValueError('SOLID_CUT_INVALID')
        t = int(m.group(1)) / int(m.group(2))
        point = vadd(verts[a][1], vmul(vsub(verts[b][1], verts[a][1]), t))
        label = entry[2] if len(entry) > 2 and entry[2] != '.' else None
        through.append({'key': (min(a, b), max(a, b)), 'p': point, 'name': label})
    if len({x['key'] for x in through}) != len(through): raise ValueError('SOLID_CUT_INVALID')
    # the plane from the first three points that are not on one line (the producer takes the widest triple; coplanar points give the same plane)
    normal = None
    pts = [x['p'] for x in through] + [x['p'] for x in corners]
    for i in range(len(pts)):
        for j in range(i + 1, len(pts)):
            for k in range(j + 1, len(pts)):
                c = vcross(vsub(pts[j], pts[i]), vsub(pts[k], pts[i]))
                if normal is None and vlen(c) > 1e-9: normal = c
    if normal is None: raise ValueError('SOLID_CUT_DEGENERATE')
    n = vunit(normal)
    d = vdot(n, pts[0])
    if any(abs(vdot(n, p) - d) > 2 * CUT_EPS for p in pts): raise ValueError('SOLID_CUT_NOT_PLANAR')
    dist = [vdot(n, v[1]) - d for v in verts]
    pos, neg = sum(1 for x in dist if x > CUT_EPS), sum(1 for x in dist if x < -CUT_EPS)
    if pos == 0 or neg == 0: raise ValueError('SOLID_CUT_NO_EFFECT')
    keep = cut.get('keep')
    if keep is not None:
        i = index_of(keep)
        if i < 0: raise ValueError('SOLID_NAME_UNKNOWN')
        if abs(dist[i]) <= CUT_EPS: raise ValueError('SOLID_CUT_KEEP_INVALID')
        sign = 1.0 if dist[i] > 0 else -1.0
    elif pos != neg: sign = 1.0 if pos > neg else -1.0
    else: raise ValueError('SOLID_CUT_KEEP_AMBIGUOUS')
    side = [sign * x for x in dist]   # positive on the side that stays
    crossing = lambda a, b: (side[a] > CUT_EPS and side[b] < -CUT_EPS) or (side[a] < -CUT_EPS and side[b] > CUT_EPS)
    crossings = {}
    for lo, hi in sorted(edges):
        if crossing(lo, hi):
            t = side[lo] / (side[lo] - side[hi])
            crossings[(lo, hi)] = vadd(verts[lo][1], vmul(vsub(verts[hi][1], verts[lo][1]), t))
    if any(x['key'] not in crossings for x in through): raise ValueError('SOLID_CUT_INVALID')
    kept = [i for i in range(len(verts)) if side[i] >= -CUT_EPS]
    new_of = {old: j for j, old in enumerate(kept)}
    cross_of = {key: len(kept) + j for j, key in enumerate(sorted(crossings))}
    out = [verts[i] for i in kept]
    out_aliases = {new_of[i]: a for i, a in aliases.items() if i in new_of}
    for key in sorted(crossings):
        out.append((next((x['name'] for x in through if x['key'] == key), None), crossings[key]))
    new_faces = []
    for f in faces:
        cycle = []
        for i in range(len(f)):
            a, b = f[i], f[(i + 1) % len(f)]
            if side[a] >= -CUT_EPS: cycle.append(new_of[a])
            key = (min(a, b), max(a, b))
            if key in cross_of and crossing(a, b): cycle.append(cross_of[key])
        if len(set(cycle)) >= 3: new_faces.append(cycle)
    section = [new_of[i] for i in kept if abs(side[i]) <= CUT_EPS] + [cross_of[key] for key in sorted(crossings)]
    if len(section) < 3: raise ValueError('SOLID_CUT_DEGENERATE')
    # counter-clockwise seen from the removed side (outside of the section face)
    u = vmul(n, -sign)
    helper = (1.0, 0.0, 0.0) if abs(u[0]) < 0.9 else (0.0, 1.0, 0.0)
    e1 = vunit(vcross(u, helper))
    e2 = vcross(u, e1)
    centre = vmul(tuple(sum(out[i][1][c] for i in section) for c in range(3)), 1.0 / len(section))
    section.sort(key=lambda i: math.atan2(vdot(vsub(out[i][1], centre), e2), vdot(vsub(out[i][1], centre), e1)))
    new_faces.append(section)
    return out, new_faces, out_aliases


def poly_edges(solid):
    seen = set()
    for f in solid['faces']:
        for k in range(len(f)):
            a, b = f[k], f[(k + 1) % len(f)]
            seen.add((min(a, b), max(a, b)))
    return sorted(seen)


def vname(solid, i):
    n = solid['verts'][i][0]
    return n if n else 'v%d' % i


# --- vertex references: "#b0" "#t2" "#apex" "#v5" (optionally "s2#b0") stand for a vertex wherever a name does ---------------------------------------
# A vertex without a name is known by the key "<solid id>.<slot>" ("s1.b0"); a key is the name when there is one. Keys are joined "AB" while they are plain
# names and "s1.b0-s1.b1" as soon as one is a canonical key. Written here from the grammar alone (not from the producer).
VREF = re.compile(r'^([a-z][a-z0-9]{0,7})?#(?:([btv])(\d{1,2})|(apex2?))$')
PLAIN_KEY = re.compile(r'^[A-Z]′?$')


def join_keys(keys):
    keys = list(keys)
    return ''.join(keys) if all(PLAIN_KEY.fullmatch(k) for k in keys) else '-'.join(keys)


def split_edge(edge):
    """the two keys of a data-edge written by join_keys"""
    if '-' in edge:
        a, b = edge.split('-', 1)
        return a, b
    parts = re.findall(r'[A-Z]′?', edge)
    return (parts[0], parts[1]) if len(parts) == 2 else (None, None)


def _ring_size(solid):
    n = len(solid['verts'])
    return n - 1 if solid['kind'] == 'PYRAMID' else n - 2 if solid['kind'] == 'BIPYRAMID' else n // 2


def vertex_slot(solid, i):
    if solid['kind'] in ('REGULAR_POLYHEDRON', PRISM_UNION_KIND): return 'v%d' % i
    n = _ring_size(solid)
    if solid['kind'] == 'PYRAMID': return 'b%d' % i if i < n else 'apex'
    if solid['kind'] == 'BIPYRAMID': return 'b%d' % i if i < n else 'apex' if i == n else 'apex2'
    return 'b%d' % i if i < n else 't%d' % (i - n)


def vertex_keys(solid, i):
    """the keys a polyhedron vertex answers to: its names, or its canonical key when it has none (a solid with cuts renumbers: names only)"""
    name = solid['verts'][i][0]
    if name: return solid['aliases'].get(i, [name])
    return [] if solid.get('cut') else ['%s.%s' % (solid['id'], vertex_slot(solid, i))]


def make_norm(solids, named):
    """name or reference -> key of its vertex (the name when it has one); ValueError with the plan's error code otherwise"""
    def norm(x, unknown='SOLID_NAME_UNKNOWN'):
        if not isinstance(x, str): raise ValueError(unknown)
        if '#' not in x:
            if x not in named: raise ValueError(unknown)
            return x
        m = VREF.fullmatch(x)
        if not m: raise ValueError('SOLID_VREF_INVALID:' + x[:16])
        prefix, ring, index, apex = m.groups()
        found = []
        for solid in solids:
            if solid['cat'] != 'POLY' or solid.get('cut') or (prefix is not None and solid['id'] != prefix): continue
            total, n, kind = len(solid['verts']), _ring_size(solid), solid['kind']
            if ring == 'v': i = int(index) if int(index) < total else None
            elif kind in ('REGULAR_POLYHEDRON', PRISM_UNION_KIND): i = None
            elif apex == 'apex': i = n if kind in ('PYRAMID', 'BIPYRAMID') else None
            elif apex == 'apex2': i = n + 1 if kind == 'BIPYRAMID' else None
            elif ring == 'b': i = int(index) if int(index) < n else None
            else: i = None if kind in ('PYRAMID', 'BIPYRAMID') else (n + int(index) if int(index) < n else None)
            if i is not None: found.append((solid, i))
        if len(found) != 1: raise ValueError('SOLID_VREF_UNKNOWN:' + x[:16] if not found else 'SOLID_VREF_AMBIGUOUS:' + x[:16])
        return vertex_keys(found[0][0], found[0][1])[0]
    return norm


# --- depth test ---------------------------------------------------------------------------------------------------------------------------
def _winding_inside(poly, q):
    """winding number of a planar polygon (2D) around q: non-zero means inside"""
    wn = 0
    n = len(poly)
    for i in range(n):
        a, b = poly[i], poly[(i + 1) % n]
        if a[1] <= q[1]:
            if b[1] > q[1] and (b[0] - a[0]) * (q[1] - a[1]) - (q[0] - a[0]) * (b[1] - a[1]) > 0: wn += 1
        elif b[1] <= q[1] and (b[0] - a[0]) * (q[1] - a[1]) - (q[0] - a[0]) * (b[1] - a[1]) < 0: wn -= 1
    return wn != 0


def _plane_of(solid, face):
    pts = [solid['verts'][i][1] for i in face]
    n = (0.0, 0.0, 0.0)
    for i in range(len(pts)):
        n = vadd(n, vcross(pts[i], pts[(i + 1) % len(pts)]))
    n = vunit(n)
    # 2D frame inside the plane (so the in-polygon test is done in the plane's own coordinates)
    helper = (1.0, 0.0, 0.0) if abs(n[0]) < 0.9 else (0.0, 1.0, 0.0)
    e1 = vunit(vcross(n, helper))
    e2 = vcross(n, e1)
    flat = [(vdot(vsub(p, pts[0]), e1), vdot(vsub(p, pts[0]), e2)) for p in pts]
    return {'n': n, 'p0': pts[0], 'e1': e1, 'e2': e2, 'flat': flat}


def hidden_by_faces(solid, planes, P, skip):
    for fi, pl in planes.items():
        if fi in skip: continue
        denom = vdot(pl['n'], VIEW)
        if abs(denom) < 1e-9: continue
        t = vdot(pl['n'], vsub(pl['p0'], P)) / denom
        if t <= 1e-7: continue
        H = vadd(P, vmul(VIEW, t))
        d = vsub(H, pl['p0'])
        if _winding_inside(pl['flat'], (vdot(d, pl['e1']), vdot(d, pl['e2']))): return True
    return False


def edge_skip(solid, a, b):
    skip = set()
    for fi, f in enumerate(solid['faces']):
        for k in range(len(f)):
            x, y = f[k], f[(k + 1) % len(f)]
            if (x == a and y == b) or (x == b and y == a): skip.add(fi)
    return skip


def _disk_interval(px, py, V, rad):
    """the stretch of s where the point (px, py) + s (V_x, V_y) is inside the disk of radius rad about the axis (None when the ray misses it)"""
    a = V[0] ** 2 + V[1] ** 2
    b = 2 * (px * V[0] + py * V[1])
    c = px * px + py * py - rad * rad
    if a < 1e-12: return (-math.inf, math.inf) if c < 0 else None
    disc = b * b - 4 * a * c
    if disc <= 0: return None
    root = math.sqrt(disc)
    return ((-b - root) / (2 * a), (-b + root) / (2 * a))


def _hits_bored(solid, P):
    """a cylinder with a bore: the ray from P toward the viewer passes through material (inside the outer disk, outside the bore disk, between z = 0 and z = height) after s = 0"""
    V = VIEW
    r, rb, h = solid['r0'], solid['bore'], solid['height']
    outer = _disk_interval(P[0], P[1], V, r)
    if outer is None: return False
    lo, hi = max(outer[0], -P[2] / V[2]), min(outer[1], (h - P[2]) / V[2])
    if hi - lo <= 1e-9: return False
    pieces = [(lo, hi)]
    hole = _disk_interval(P[0], P[1], V, rb)
    if hole is not None:
        kept = []
        for a, b in pieces:
            if hole[1] <= a or hole[0] >= b:
                kept.append((a, b))
                continue
            if hole[0] > a: kept.append((a, hole[0]))
            if hole[1] < b: kept.append((hole[1], b))
        pieces = kept
    return any(b - max(a, 1e-6) > 1e-7 for a, b in pieces)


def hits_round(solid, P):
    """True when the ray from P toward the viewer enters the solid of revolution / sphere (a point on its surface that the body hides)."""
    V = VIEW
    r0, r1, h = solid['r0'], solid['r1'], solid['height']
    if solid['cat'] == 'SPHERE':
        c = (solid['hx'], solid['hy'], solid['cz'])
        d = vsub(P, c)
        b = vdot(d, V)
        cc = vdot(d, d) - r0 * r0
        disc = b * b - cc
        if disc <= 0: return False
        lo, hi = max(-b - math.sqrt(disc), 1e-6), -b + math.sqrt(disc)   # the stretch of the ray inside the whole ball
        if solid['kind'] == 'HEMISPHERE':
            # the body is the half of the ball on one side of the flat disc's plane; the ray climbs (V points up), so a bowl (z <= height) keeps only the early part of it and a dome (z >= 0) the late part
            if solid['orientation'] == 'APEX_DOWN': hi = min(hi, (solid['height'] - P[2]) / V[2])
            else: lo = max(lo, -P[2] / V[2])
        return hi - lo > 1e-6
    if solid.get('bore'): return _hits_bored(solid, P)
    slope = (r1 - r0) / h
    # |P_xy + s V_xy|^2 = (r0 + slope (P_z + s V_z))^2
    px, py, pz = P
    A = V[0] ** 2 + V[1] ** 2 - (slope * V[2]) ** 2
    B = 2 * (px * V[0] + py * V[1]) - 2 * slope * V[2] * (r0 + slope * pz)
    C = px * px + py * py - (r0 + slope * pz) ** 2
    roots = []
    if abs(A) < 1e-12:
        if abs(B) > 1e-12: roots = [-C / B]
    else:
        disc = B * B - 4 * A * C
        if disc >= 0: roots = [(-B - math.sqrt(disc)) / (2 * A), (-B + math.sqrt(disc)) / (2 * A)]
    for s in roots:
        if s > 1e-6:
            z = pz + s * V[2]
            if -1e-9 <= z <= h + 1e-9 and r0 + slope * z >= -1e-9: return True
    return False


# --- stacked round solids (E33): on:"<id>" puts a round solid on the flat top circle of another, on one axis ---------------------------------------
# Derived here from the plan alone: the guest's base circle is the host's top circle (equal radii), so the guest's own z=0 lies at the host's top; one member's axis runs
# through the whole stack; a rim that something stands on has its far half behind that guest.
def _top_radius(s_):
    if s_['cat'] == 'REV': return s_['r1']
    return s_['r0'] if s_['kind'] == 'HEMISPHERE' and s_['orientation'] == 'APEX_DOWN' else 0.0


def _bottom_radius(s_):
    if s_['cat'] == 'REV': return s_['r0']
    return s_['r0'] if s_['kind'] == 'HEMISPHERE' and s_['orientation'] != 'APEX_DOWN' else 0.0


def resolve_stacks(solids):
    """[{'root', 'members' (solid dicts, bottom first), 'height'}]; each member gets 'lift' (the height of its base above the stack's foot), the hosts get 'covered', the member that
    owns an axis gets axis['span'] (the whole stack's height) and every point of a member is raised by its lift."""
    by_id = {s_['id']: s_ for s_ in solids}
    guest_of = {}
    for g in solids:
        if g.get('on') is None: continue
        host = by_id.get(g['on'])
        if host is None or host is g: raise ValueError('SOLID_STACK_UNKNOWN')
        for s_ in (g, host):
            if s_['cat'] == 'POLY' or s_['kind'] == 'SPHERE': raise ValueError('SOLID_STACK_UNSUPPORTED:' + s_['kind'])
            if s_.get('inside') or s_.get('cut'): raise ValueError('SOLID_STACK_UNSUPPORTED:NESTED')
        if host['id'] in guest_of: raise ValueError('SOLID_STACK_BRANCH')
        guest_of[host['id']] = g
    stacks, seen = [], set()
    for root in solids:
        if root.get('on') is not None or root['id'] not in guest_of: continue
        chain, lift, host = [root], 0.0, root
        while host['id'] in guest_of:
            guest = guest_of[host['id']]
            rad = _top_radius(host)
            if not rad > 0 or abs(rad - _bottom_radius(guest)) > 1e-9 * max(1.0, rad): raise ValueError('SOLID_STACK_JOINT_MISMATCH')
            lift += host['height']
            guest['lift'] = lift
            host['covered'] = True
            chain.append(guest)
            host = guest
        for member in chain:
            member['points'] = [(n, i, (p[0], p[1], p[2] + member['lift'])) for n, i, p in member['points']]
            seen.add(member['id'])
            bf = member.get('base_fill')
            if bf and ((bf['face'] == 'BOTTOM' and member.get('on') is not None) or (bf['face'] == 'TOP' and member is not chain[-1])): raise ValueError('SOLID_BASE_FILL_INVALID')
        total = lift + chain[-1]['height']
        owners = [m for m in chain if m.get('axis') is not None]
        if len(owners) > 1: raise ValueError('SOLID_AXIS_STACK_DUPLICATE')
        if owners: owners[0]['axis'] = {**owners[0]['axis'], 'span': total}
        stacks.append({'root': root['id'], 'members': chain, 'height': total})
    if any(s_.get('on') is not None and s_['id'] not in seen for s_ in solids): raise ValueError('SOLID_STACK_CYCLE')
    for s_ in solids:
        if s_.get('axis') is not None and s_['kind'] == 'HEMISPHERE' and s_['id'] not in seen: raise ValueError('SOLID_AXIS_UNSUPPORTED:HEMISPHERE')
    return stacks


def _contour_point(solid, rad, z):
    """the world point of the circle (radius rad, height z) where the tangent from the cone's (virtual) apex touches it on the right of the screen: the contour generator is the straight line
    the outline draws, and the circles being similar the same generator meets every circle"""
    d = project((0.0, 0.0, _apex_z(solid)))[1] - project((0.0, 0.0, z))[1]
    b = rad * math.sin(PITCH)
    if abs(d) <= b + 1e-12: raise ValueError('SOLID_SILHOUETTE_DEGENERATE')
    s_ = b / d
    u = math.atan2(s_, math.sqrt(max(0.0, 1 - s_ * s_)))
    return (rad * (math.cos(u) * SCREEN_X[0] + math.sin(u) * DEPTH[0]), rad * (math.cos(u) * SCREEN_X[1] + math.sin(u) * DEPTH[1]), z)


def add_level_points(plan, solids):
    """the named points of a LEVEL section on a cone or frustum (names:{level,levelRim,rim}), derived from the plan alone and added to the solid's points"""
    for solid in solids:
        ln = solid.get('level_names')
        if not ln: continue
        sec = plan.get('section') or {}
        target = sec.get('solid') or next((x['id'] for x in solids if x['cat'] == 'REV'), None)
        m = re.fullmatch(r'([1-9]\d?)/([1-9]\d?)', sec.get('at') or '') if sec.get('kind') == 'LEVEL' and target == solid['id'] else None
        if (ln.get('level') or ln.get('levelRim')) and not m: raise ValueError('SOLID_NAMES_INVALID')
        if ln.get('rim') and not solid['r0'] > 0: raise ValueError('SOLID_NAMES_INVALID')
        pts = list(solid['points'])
        if m:
            f = int(m.group(1)) / int(m.group(2))
            z, rad = f * solid['height'], solid['r0'] + (solid['r1'] - solid['r0']) * f
            if ln.get('level'): pts.append((ln['level'], 'level', (0.0, 0.0, z)))
            if ln.get('levelRim'): pts.append((ln['levelRim'], 'levelRim', _contour_point(solid, rad, z)))
        if ln.get('rim'): pts.append((ln['rim'], 'rim', _contour_point(solid, solid['r0'], 0.0)))
        solid['points'] = pts


def slant_part_segment(seg, solid, part, f):
    """the part (top / bottom) of a drawn right silhouette line above / below the level of fraction f: the line is straight and the circles similar, so a point of it is found by its radius"""
    a, b = seg
    hi, lo = (a, b) if a[1] <= b[1] else (b, a)   # the page's y grows down: the higher end has the smaller y
    r_hi, r_lo = solid['r1'], solid['r0']
    if abs(r_hi - r_lo) < 1e-12: return None
    t = (solid['r0'] + (solid['r1'] - solid['r0']) * f - r_lo) / (r_hi - r_lo)
    mid = (lo[0] + t * (hi[0] - lo[0]), lo[1] + t * (hi[1] - lo[1]))
    return (mid, hi) if part == 'top' else (lo, mid)


def hits_any(chain, P):
    """the ray from the world point P toward the viewer enters one of the solids of a stack (each is tested in its own frame: z measured from its own base)"""
    return any(hits_round(m, (P[0], P[1], P[2] - m['lift'])) for m in chain)


# --- SVG helpers ------------------------------------------------------------------------------------------------------------------------------
def _num(el, name):
    try: value = float(el.get(name))
    except (TypeError, ValueError): raise ValueError('SOLID_SVG_ATTRIBUTE_INVALID:' + name) from None
    if not math.isfinite(value): raise ValueError('SOLID_SVG_ATTRIBUTE_INVALID:' + name)
    return value


def _points(text):
    out = []
    for pair in (text or '').split():
        x, y = pair.split(',')
        out.append((float(x), float(y)))
    return out


def _dashed(el):
    return bool(el.get('stroke-dasharray'))


def _parse_arc(d):
    m = re.fullmatch(r'\s*M\s*(\S+)\s+(\S+)\s*A\s*(\S+)\s+(\S+)\s+0\s+(\d)\s+(\d)\s+(\S+)\s+(\S+)\s*', d or '')
    if not m: raise ValueError('SOLID_ARC_UNREADABLE')
    x0, y0, rx, ry, large, sweep, x1, y1 = m.groups()
    return float(x0), float(y0), float(rx), float(ry), int(large), int(sweep), float(x1), float(y1)


def label_number(tex):
    t = re.sub(r'\\,?\\mathrm\{[a-z]+\}(\^2)?', '', tex or '')
    t = t.replace('\\,', '').replace(' ', '')
    m = re.fullmatch(r'(\d+(?:\.\d+)?)', t)
    if m: return float(m.group(1))
    m = re.fullmatch(r'(\d*)\\sqrt\{(\d+)\}', t)
    if m: return (float(m.group(1)) if m.group(1) else 1.0) * math.sqrt(int(m.group(2)))
    m = re.fullmatch(r'\\frac\{(\d+)\}\{(\d+)\}', t)
    if m: return int(m.group(1)) / int(m.group(2))
    m = re.fullmatch(r'(\d*(?:\.\d+)?)\\pi', t)
    if m: return (float(m.group(1)) if m.group(1) else 1.0) * math.pi
    m = re.fullmatch(r'\\frac\{(\d+)\}\{(\d+)\}\\pi', t)
    if m: return int(m.group(1)) / int(m.group(2)) * math.pi
    m = re.fullmatch(r'(\d+(?:\.\d+)?)\^\\circ', t)
    if m: return float(m.group(1))
    return None


def _seg_dist(p, a, b):
    ax, ay, bx, by = a[0], a[1], b[0], b[1]
    dx, dy = bx - ax, by - ay
    l2 = dx * dx + dy * dy
    t = 0.0 if l2 == 0 else max(0.0, min(1.0, ((p[0] - ax) * dx + (p[1] - ay) * dy) / l2))
    return math.hypot(p[0] - (ax + t * dx), p[1] - (ay + t * dy))


def _box_seg_dist(box, a, b):
    """distance from a segment to an axis-aligned box (0 when they touch)"""
    x0, y0, x1, y1 = box[0], box[1], box[0] + box[2], box[1] + box[3]
    if (x0 <= a[0] <= x1 and y0 <= a[1] <= y1) or (x0 <= b[0] <= x1 and y0 <= b[1] <= y1): return 0.0
    edges = [((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))]

    def cr(p, q, r): return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    for c, d in edges:
        if cr(a, b, c) * cr(a, b, d) < 0 and cr(c, d, a) * cr(c, d, b) < 0: return 0.0
    best = min(_seg_dist(a, c, d) for c, d in edges)
    best = min(best, min(_seg_dist(c, a, b) for c, _ in edges))
    return best


def _box_dist(a, b):
    dx = max(b[0] - (a[0] + a[2]), a[0] - (b[0] + b[2]), 0.0)
    dy = max(b[1] - (a[1] + a[3]), a[1] - (b[1] + b[3]), 0.0)
    return math.hypot(dx, dy)


def _ellipse_point(cx, cy, rx, ry, u): return (cx + rx * math.cos(u), cy - ry * math.sin(u))


# --- audit ----------------------------------------------------------------------------------------------------------------------------------
def normalize_diameter_dims(plan):
    """dims[].diameter:"bottom"|"top"|"level" is a radius dimension across the whole circle: the same dim written radius with a flag, so every radius rule reads it (its value is twice the radius, its line starts at the left extreme)"""
    dims = plan.get('dims')
    if not isinstance(dims, list) or not any(isinstance(d, dict) and d.get('diameter') is not None for d in dims): return plan
    return {**plan, 'dims': [({**{k: v for k, v in d.items() if k != 'diameter'}, 'radius': d['diameter'], 'diameterDim': True} if isinstance(d, dict) and d.get('diameter') is not None else d) for d in dims]}


def plan_yaw(plan):
    view = plan.get('view')
    if view is None: return DEFAULT_YAW_DEG
    yaw = view.get('yawDeg') if isinstance(view, dict) and set(view) == {'yawDeg'} else None
    if isinstance(yaw, bool) or not isinstance(yaw, int) or abs(yaw) > 60: raise ValueError('SOLID_VIEW_INVALID')
    if plan.get('space') is not None and ('solids' in plan or 'net' in plan): raise ValueError('SOLID_VIEW_UNSUPPORTED')
    return yaw


def audit(plan, svg):
    plan = normalize_diameter_dims(plan)
    errors = []
    try: yaw = plan_yaw(plan)
    except ValueError as error: return {'status': 'FAIL', 'errors': [str(error)], 'finalSvgSha256': 'sha256:' + hashlib.sha256(svg.encode('utf-8')).hexdigest()}
    set_view(yaw)
    final_sha = 'sha256:' + hashlib.sha256(svg.encode('utf-8')).hexdigest()
    try: root = ET.fromstring(svg)
    except ET.ParseError: return {'status': 'FAIL', 'errors': ['SOLID_SVG_UNPARSEABLE'], 'finalSvgSha256': final_sha}
    if root.get('data-solid-figure') != 'solid-figure-v1': errors.append('SOLID_SVG_NOT_A_SOLID_FIGURE')
    unit = plan.get('unit')
    labels = [g for g in root.iter(NS + 'g') if g.get('data-label-role')]
    boxes = {}
    for g in labels:
        match = re.fullmatch(r'translate\(([-\d.e]+) ([-\d.e]+)\)', g.get('transform') or '')
        inner = g.find(NS + 'svg')
        if not match or inner is None:
            errors.append('SOLID_LABEL_GEOMETRY_UNREADABLE:' + str(g.get('id')))
            continue
        boxes[g.get('id')] = (float(match.group(1)), float(match.group(2)), _num(inner, 'width'), _num(inner, 'height'))
    ctx = {'root': root, 'errors': errors, 'boxes': boxes, 'labels': labels, 'segments': [], 'unit': unit, 'label_text': {}}
    try:
        if plan.get('net') is not None: audit_net(plan, ctx)
        else: audit_solids(plan, ctx)
    except (ValueError, KeyError, TypeError, IndexError, ZeroDivisionError) as error:
        errors.append('SOLID_OBSERVER_INPUT:' + str(error)[:80])
    audit_labels(plan, ctx)
    return {'status': 'FAIL' if errors else 'PASS', 'errors': errors[:40], 'finalSvgSha256': final_sha}


# the line colours of the five palette names (written here again from the grammar, not read from the producer; tests/test_palette_c1.py ties them to palette.mjs)
SEGMENT_COLOURS = {'BLUE': '#1f5fa8', 'WARM': '#b85c00', 'GREEN': '#2e7d32', 'ROSE': '#b8325f', 'VIOLET': '#6b46b3'}


def check_segment_colour(el, ident, color, errors):
    """a segment with plan colour C is stroked in C's line colour and says so (data-color); one without keeps the role stroke and carries no data-color"""
    if color is None:
        if el.get('data-color') is not None: errors.append('SOLID_SEGMENT_COLOR_NOT_IN_PLAN:' + ident)
        return
    if color not in SEGMENT_COLOURS: raise ValueError('SOLID_SEGMENT_COLOR_INVALID')
    if el.get('data-color') != color or (el.get('stroke') or '').lower() != SEGMENT_COLOURS[color]: errors.append('SOLID_SEGMENT_COLOR_MISMATCH:' + ident)


def _stroke_ok(el, expect_dashed, errors, ident):
    if _dashed(el) != expect_dashed: errors.append('SOLID_EDGE_VISIBILITY_MISMATCH:' + ident)
    vis = el.get('data-vis')
    if vis is not None and (vis == 'hidden') != _dashed(el): errors.append('SOLID_VIS_ATTRIBUTE_INCONSISTENT:' + ident)


def audit_lattice_cube(plan, solid, root, px, errors):
    """Independently enumerate visible cell boundaries of the axis-aligned cube."""
    spec = (plan.get('solids') or [None])[0]
    grid = spec.get('lattice') if isinstance(spec, dict) else None
    if grid is None:
        if any(e.get('data-role') == 'lattice-grid' for e in root.iter()): errors.append('SOLID_LATTICE_UNDECLARED')
        return
    if len(plan.get('solids') or []) != 1 or any(k in plan for k in ('unit','space','dims','highlights','segments','section','marks','labels','view')): raise ValueError('SOLID_LATTICE_CONTEXT_UNSUPPORTED')
    if not isinstance(grid, dict) or set(grid) != {'order','thickness','part'}: raise ValueError('SOLID_LATTICE_INVALID')
    n, t, part = grid['order'], grid['thickness'], grid['part']
    if type(n) is not int or type(t) is not int or not 3 <= n <= 12 or t < 1 or 2*t >= n or part not in ('WHOLE','CORE'): raise ValueError('SOLID_LATTICE_INVALID')
    side = n if part == 'WHOLE' else n-2*t
    if set(spec) - {'id','kind','base','height','names','lattice'}: raise ValueError('SOLID_LATTICE_CONTEXT_UNSUPPORTED')
    if spec.get('kind') != 'PRISM' or spec.get('base') != {'kind':'RECT','width':side,'depth':side} or spec.get('height') != side or spec.get('names') != '........' or any(k in spec for k in ('cuts','bore','count')): raise ValueError('SOLID_LATTICE_CONTEXT_UNSUPPORTED')
    # Count independently by enumerating all unit positions, not the producer's formula.
    core = sum(1 for x in range(n) for y in range(n) for z in range(n) if all(t <= c < n-t for c in (x,y,z)))
    if core != (n-2*t)**3 or n**3-core < 0: errors.append('SOLID_LATTICE_COUNT_MISMATCH')
    expected = []
    for k in range(1, side):
        expected += [((k,0,side),(k,side,side)),((0,k,side),(side,k,side)),
                     ((k,0,0),(k,0,side)),((0,0,k),(side,0,k)),
                     ((side,k,0),(side,k,side)),((side,0,k),(side,side,k))]
    lines = [e for e in root.iter(NS+'line') if e.get('data-role') == 'lattice-grid']
    if len(lines) != len(expected): errors.append('SOLID_LATTICE_GRID_COUNT_MISMATCH')
    remaining = list(expected)
    for e in lines:
        if e.get('data-solid') != solid['id'] or (e.get('stroke') or '').lower() != '#111' or e.get('stroke-width') != '1.6' or e.get('stroke-dasharray') is not None: errors.append('SOLID_LATTICE_GRID_STYLE_MISMATCH')
        a, b = (_num(e,'x1'),_num(e,'y1')), (_num(e,'x2'),_num(e,'y2'))
        def close(u,v): return math.hypot(u[0]-v[0],u[1]-v[1]) <= POS_TOL
        matches = [i for i,(x,y) in enumerate(remaining) if (close(a,px(x)) and close(b,px(y))) or (close(a,px(y)) and close(b,px(x)))]
        if len(matches) != 1: errors.append('SOLID_LATTICE_GRID_GEOMETRY_MISMATCH')
        else: remaining.pop(matches[0])
    if remaining: errors.append('SOLID_LATTICE_GRID_MISSING')
    # Reject additional paint or inherited styling that could hide the boundaries.
    attrs = {'viewBox','width','height','preserveAspectRatio','role','aria-labelledby','data-solid-figure','data-mode','data-scale','data-origin','data-yaw','data-pitch','data-publication-profile','data-safe-margin','style'}
    if set(root.attrib) - attrs or root.get('style') != 'max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round': errors.append('SOLID_LATTICE_ROOT_STYLE_UNSUPPORTED')
    try:
        width, height = float(root.get('width')), float(root.get('height'))
        box = [float(x) for x in (root.get('viewBox') or '').split()]
        if width <= 0 or height <= 0 or box != [0,0,width,height]: errors.append('SOLID_LATTICE_VIEWBOX_MISMATCH')
        for e in root.iter(NS+'line'):
            if e.get('data-role') not in ('edge','lattice-grid'): continue
            if any(not math.isfinite(v) for v in (_num(e,'x1'),_num(e,'x2'),_num(e,'y1'),_num(e,'y2'))) or not all(0 <= _num(e,k) <= width for k in ('x1','x2')) or not all(0 <= _num(e,k) <= height for k in ('y1','y2')): errors.append('SOLID_LATTICE_OUTSIDE_VIEWBOX'); break
    except (TypeError,ValueError): errors.append('SOLID_LATTICE_VIEWBOX_MISMATCH')
    children = [e for e in root if e.tag not in (NS+'title',NS+'desc')]
    backgrounds = [e for e in root.iter(NS+'rect')]
    if len(backgrounds) != 1 or not children or children[0] is not backgrounds[0] or backgrounds[0].attrib != {'width':root.get('width'),'height':root.get('height'),'fill':'#fff'}: errors.append('SOLID_LATTICE_BACKGROUND_INVALID')
    for e in root.iter():
        if e is root: continue
        if e.tag == NS+'g':
            if set(e.attrib) != {'data-layer'} or e.get('data-layer') != '40': errors.append('SOLID_LATTICE_PAINT_UNSUPPORTED'); break
            continue
        if e.tag in (NS+'title',NS+'desc'): continue
        if backgrounds and e is backgrounds[0]: continue
        if e.tag == NS+'line' and e.get('data-role') in ('edge','lattice-grid') and e.get('data-solid') == solid['id']:
            if set(e.attrib) - {'id','data-role','data-solid','data-edge','data-vis','data-t0','data-t1','stroke','stroke-width','stroke-dasharray','fill','x1','y1','x2','y2'} or e.get('fill') != 'none' or e.get('stroke') != '#111' or e.get('stroke-width') != '1.6': errors.append('SOLID_LATTICE_PAINT_UNSUPPORTED')
            continue
        errors.append('SOLID_LATTICE_UNDECLARED_PRIMITIVE'); break


def audit_sphere_section_triangle(plan, ctx, solids, frames, scale):
    """Reconstruct the sphere-section triangle and read all visible objects from SVG."""
    root, errors = ctx['root'], ctx['errors']
    section = plan.get('section') or {}
    tri = section.get('triangle')
    roles = [e for e in root.iter() if (e.get('data-role') or '').startswith('sphere-section-') or (e.get('data-label-role') or '').startswith('sphere-section-')]
    if tri is None:
        if roles: errors.append('SPHERE_SECTION_TRIANGLE_UNDECLARED')
        return
    if not isinstance(tri,dict) or set(tri) != {'center','foot','rim','distance'}: raise ValueError('SOLID_SPHERE_SECTION_TRIANGLE_INVALID')
    names = [tri['center'],tri['foot'],tri['rim']]
    if any(not isinstance(n,str) or not re.fullmatch(r'[A-Z]',n) for n in names) or len(set(names)) != 3: raise ValueError('SOLID_SPHERE_SECTION_TRIANGLE_INVALID')
    if len(solids)!=1 or solids[0]['kind']!='SPHERE' or section.get('kind')!='LEVEL' or any(k in plan for k in ('space','dims','segments','marks','highlights','labels','view')) or 'fill' in section: raise ValueError('SOLID_SPHERE_SECTION_TRIANGLE_UNSUPPORTED')
    spec = (plan.get('solids') or [None])[0]
    if (spec.get('names') or {}): raise ValueError('SOLID_SPHERE_SECTION_TRIANGLE_UNSUPPORTED')
    solid=solids[0]; sid=solid['id']; radius=solid['r0']; m=re.fullmatch(r'([1-9]\d?)/([1-9]\d?)',section.get('at') or '')
    if not m: raise ValueError('SOLID_SPHERE_SECTION_TRIANGLE_INVALID')
    n,d=map(int,m.groups())
    if n>=d: raise ValueError('SOLID_SPHERE_SECTION_TRIANGLE_INVALID')
    z=2*radius*n/d; delta=abs(z-radius); rad=math.sqrt(radius*radius-delta*delta)
    dist=tri['distance']
    if type(dist) is not int or dist<=0 or abs(dist-delta)>1e-8*max(1,radius): raise ValueError('SOLID_SPHERE_SECTION_TRIANGLE_INVALID')
    Tx,Ty=frames[sid]
    def px(point):
        q=project(point);return (Tx+scale*q[0],Ty-scale*q[1])
    O,H=px((0,0,radius)),px((0,0,z))
    A=px((SCREEN_X[0]*rad,SCREEN_X[1]*rad,z))
    points={'center':O,'foot':H,'rim':A}
    def close(a,b): return math.hypot(a[0]-b[0],a[1]-b[1])<=POS_TOL
    ell=[e for e in root.iter(NS+'ellipse') if e.get('data-role')=='level-fill']
    if len(ell)!=1 or ell[0].get('fill')!='none' or ell[0].get('fill-opacity') is not None: errors.append('SPHERE_SECTION_TRIANGLE_FILL_MISMATCH')
    # The exposed circular section has a solid front and back; its internal triangle stays dashed.
    for half in ('front','back'):
        matches=[e for e in root.iter(NS+'path') if e.get('id')==sid+'-level-'+half]
        if len(matches)!=1 or matches[0].get('data-circle')!='level' or matches[0].get('data-half')!=half.upper() or matches[0].get('data-vis')!='solid' or matches[0].get('stroke-dasharray') is not None: errors.append('SPHERE_SECTION_TRIANGLE_RIM_VISIBILITY:'+half)
    circles=[e for e in root.iter(NS+'circle') if e.get('data-role')=='sphere-section-point']
    if sorted(e.get('id') for e in circles)!=sorted('sphere-section-point-'+k for k in points): errors.append('SPHERE_SECTION_TRIANGLE_POINT_SET')
    for e in circles:
        key=(e.get('id') or '').removeprefix('sphere-section-point-')
        if key not in points or e.get('data-solid')!=sid or e.get('data-point')!=key or not close((_num(e,'cx'),_num(e,'cy')),points[key]) or e.get('fill')!='#111' or abs(_num(e,'r')-2.4)>0.01: errors.append('SPHERE_SECTION_TRIANGLE_POINT_MISMATCH:'+key)
    expected={'distance':(O,H),'section-radius':(H,A),'sphere-radius':(O,A)}
    lines=[e for e in root.iter(NS+'line') if e.get('data-role')=='sphere-section-guide']
    if sorted(e.get('id') for e in lines)!=sorted('sphere-section-'+k for k in expected): errors.append('SPHERE_SECTION_TRIANGLE_GUIDE_SET')
    for e in lines:
        key=(e.get('id') or '').removeprefix('sphere-section-')
        if key not in expected: continue
        a,b=expected[key]; got=((_num(e,'x1'),_num(e,'y1')),(_num(e,'x2'),_num(e,'y2')))
        if not close(a,got[0]) or not close(b,got[1]) or e.get('data-solid')!=sid or e.get('stroke')!='#111' or e.get('stroke-width')!='1.6' or e.get('stroke-dasharray')!='5 4' or e.get('data-vis')!='hidden': errors.append('SPHERE_SECTION_TRIANGLE_GUIDE_MISMATCH:'+key)
    markers=[e for e in root.iter(NS+'polyline') if e.get('data-role')=='sphere-section-right-angle']
    if len(markers)!=1 or markers[0].get('id')!='sphere-section-right-angle': errors.append('SPHERE_SECTION_TRIANGLE_RIGHT_ANGLE_SET')
    else:
        got=_points(markers[0].get('points')); k=min(9,abs(O[1]-H[1])/4,abs(A[0]-H[0])/4); sign=1 if O[1]>H[1] else -1
        want=[(H[0],H[1]+sign*k),(H[0]+k,H[1]+sign*k),(H[0]+k,H[1])]
        if len(got)!=3 or any(not close(a,b) for a,b in zip(got,want)) or markers[0].get('stroke')!='#111' or markers[0].get('stroke-width')!='1.2' or markers[0].get('fill')!='none': errors.append('SPHERE_SECTION_TRIANGLE_RIGHT_ANGLE_MISMATCH')
    expected_labels={'sphere-section-name-center':('name',names[0],O),'sphere-section-name-foot':('name',names[1],H),'sphere-section-name-rim':('name',names[2],A),'sphere-section-label-distance':('number',dist,(O,H))}
    actual=[g for g in ctx['labels'] if (g.get('data-label-role') or '').startswith('sphere-section-')]
    if sorted(g.get('id') for g in actual)!=sorted(expected_labels): errors.append('SPHERE_SECTION_TRIANGLE_LABEL_SET')
    for g in actual:
        ident=g.get('id'); entry=expected_labels.get(ident); box=ctx['boxes'].get(ident)
        if entry is None or box is None: continue
        typ,value,target=entry; tex=g.get('data-tex') or ''
        owner='sphere-section-'+ident.rsplit('-',1)[-1]
        if g.get('data-owner')!=owner or g.get('data-label-role')!=('sphere-section-name' if typ=='name' else 'sphere-section-label') or not verify_sphere_label(g,value,plan.get('unit') if typ=='number' else None): errors.append('SPHERE_SECTION_TRIANGLE_GLYPH_MISMATCH:'+ident)
        if typ=='number':
            parsed=label_number(tex)
            if parsed is None or abs(parsed-value)>1e-6*max(1,abs(value)): errors.append('SPHERE_SECTION_TRIANGLE_LABEL_VALUE:'+ident)
        elif tex!=value: errors.append('SPHERE_SECTION_TRIANGLE_LABEL_VALUE:'+ident)
        if typ=='name':
            c=(box[0]+box[2]/2,box[1]+box[3]/2)
            own=math.hypot(c[0]-target[0],c[1]-target[1])
            if own>48 or _box_seg_dist(box,target,target)<1.5 or any(own+2>=math.hypot(c[0]-q[0],c[1]-q[1]) for q in points.values() if q!=target): errors.append('SPHERE_SECTION_TRIANGLE_NAME_PLACEMENT:'+ident)
        else:
            if _box_seg_dist(box,*target)>48: errors.append('SPHERE_SECTION_TRIANGLE_LABEL_PLACEMENT:'+ident)
    # Only the sphere, its two section arcs and the declared guides may be painted outside label fragments.
    expected_paint={
        'level-'+sid:('ellipse','level-fill','20'),
        sid+'-outline-upper':('path','sphere-outline','40'), sid+'-outline-lower':('path','sphere-outline','40'),
        sid+'-equator-front':('path','ellipse-arc','40'), sid+'-equator-back':('path','ellipse-arc','40'),
        sid+'-level-front':('path','ellipse-arc','40'), sid+'-level-back':('path','ellipse-arc','40'),
        'sphere-section-distance':('line','sphere-section-guide','40'), 'sphere-section-section-radius':('line','sphere-section-guide','40'),
        'sphere-section-point-center':('circle','sphere-section-point','45'), 'sphere-section-point-foot':('circle','sphere-section-point','45'), 'sphere-section-point-rim':('circle','sphere-section-point','45'),
        'sphere-section-right-angle':('polyline','sphere-section-right-angle','55')}
    expected_paint['sphere-section-sphere-radius']=('line','sphere-section-guide','40')
    painted=[]
    for layer in [e for e in root if e.tag==NS+'g']:
        if layer.get('data-layer')=='90':
            if len(layer)!=1 or layer[0].tag!=NS+'g' or layer[0].get('id') not in expected_labels: errors.append('SPHERE_SECTION_TRIANGLE_UNDECLARED_PAINT')
            continue
        if len(layer)!=1: errors.append('SPHERE_SECTION_TRIANGLE_UNDECLARED_PAINT');continue
        e=layer[0];ident=e.get('id');expected=expected_paint.get(ident)
        if expected is None or (e.tag.removeprefix(NS),e.get('data-role'),layer.get('data-layer'))!=expected: errors.append('SPHERE_SECTION_TRIANGLE_UNDECLARED_PAINT')
        if 'transform' in e.attrib or (e.tag==NS+'path' and (e.get('stroke')!='#111' or e.get('stroke-width')!='1.6' or e.get('fill')!='none')): errors.append('SPHERE_SECTION_TRIANGLE_PAINT_UNSUPPORTED')
        painted.append(ident)
    if sorted(painted)!=sorted(expected_paint): errors.append('SPHERE_SECTION_TRIANGLE_PAINT_SET')
    # Invisible styles or an additional background must not hide a correct triangle.
    children=[e for e in root if e.tag not in (NS+'title',NS+'desc')]
    if not children or children[0].tag!=NS+'rect' or children[0].attrib!={'width':root.get('width'),'height':root.get('height'),'fill':'#fff'} or sum(1 for e in root.iter(NS+'rect'))!=1: errors.append('SPHERE_SECTION_TRIANGLE_BACKGROUND_INVALID')
    root_attrs={'viewBox','width','height','preserveAspectRatio','role','aria-labelledby','data-solid-figure','data-mode','data-scale','data-origin','data-yaw','data-pitch','data-unit','data-publication-profile','data-safe-margin','style'}
    if set(root.attrib)-root_attrs or root.get('style')!='max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round': errors.append('SPHERE_SECTION_TRIANGLE_PAINT_UNSUPPORTED')
    for e in root.iter():
        if any(k in e.attrib for k in ('opacity','stroke-opacity','fill-opacity','filter','mask','clip-path','display','visibility')) or (e is not root and 'style' in e.attrib): errors.append('SPHERE_SECTION_TRIANGLE_PAINT_UNSUPPORTED');break
        if e.tag==NS+'g' and e.get('data-layer') is not None and (set(e.attrib)!={'data-layer'} or e.get('data-layer') not in ('20','40','45','55','90')): errors.append('SPHERE_SECTION_TRIANGLE_PAINT_UNSUPPORTED');break
    try:
        view=[float(v) for v in (root.get('viewBox') or '').split()];w,h=float(root.get('width')),float(root.get('height'))
        if view != [0,0,w,h] or not (scale*radius < O[0] < w-scale*radius and scale*radius < O[1] < h-scale*radius) or any(not (0 < q[0] < w and 0 < q[1] < h) for q in points.values()): errors.append('SPHERE_SECTION_TRIANGLE_OUTSIDE_VIEWBOX')
    except (ValueError,TypeError): errors.append('SPHERE_SECTION_TRIANGLE_OUTSIDE_VIEWBOX')


def audit_cylinder_helix(plan, ctx, solids, frames, scale):
    """Rebuild a one-turn helix and its visibility from the plan, then read the SVG."""
    root,errors=ctx['root'],ctx['errors']; specs=plan.get('solids') or []; spec=specs[0] if len(specs)==1 else {}; q=spec.get('helix') if isinstance(spec,dict) else None
    drawn=[e for e in root.iter() if (e.get('data-role') or '') in ('cylinder-helix','helix-point') or (e.get('data-label-role') or '')=='helix-name']
    if q is None:
        if drawn: errors.append('SOLID_HELIX_UNDECLARED')
        return
    if not isinstance(q,dict) or set(q)-{'direction','start','end','heightPi'} or set(q)<{'direction','start','end'} or q.get('direction') not in ('FRONT_FIRST','BACK_FIRST'): raise ValueError('SOLID_HELIX_INVALID')
    if any(not isinstance(q[k],str) or not re.fullmatch(r'[A-Z]',q[k]) for k in ('start','end')) or q['start']==q['end']: raise ValueError('SOLID_HELIX_INVALID')
    if 'heightPi' in q and (type(q['heightPi']) is not int or not 1<=q['heightPi']<=100 or 'height' in spec): raise ValueError('SOLID_HELIX_INVALID')
    if len(solids)!=1 or spec.get('kind')!='CYLINDER' or set(spec)-{'id','kind','radius','height','helix'} or any(k in spec for k in ('inside','on','axis','baseFill','bore','cut','orientation','names')) or any(k in plan for k in ('unit','space','dims','highlights','segments','section','marks','labels','view')) or '한 예' not in ((plan.get('solidCaption') or {}).get('text') or '') or ('caption' in plan and (not isinstance(plan['caption'],str) or '한 예' not in plan['caption'])) or ('accessibilityDescription' in plan and (not isinstance(plan['accessibilityDescription'],str) or '한 예' not in plan['accessibilityDescription'])): raise ValueError('SOLID_HELIX_CONTEXT_UNSUPPORTED')
    solid=solids[0];sid=solid['id'];r=solid['r0'];h=solid['height'];Tx,Ty=frames[sid]
    if not (r>0 and h>0 and math.isfinite(r) and math.isfinite(h)): raise ValueError('SOLID_HELIX_INVALID')
    sgn=-1 if q['direction']=='FRONT_FIRST' else 1
    def xy(t):
        a=2*math.pi*t
        v=(r*math.cos(a)*SCREEN_X[0]+sgn*r*math.sin(a)*DEPTH[0],r*math.cos(a)*SCREEN_X[1]+sgn*r*math.sin(a)*DEPTH[1],h*t)
        u=project(v);return (Tx+scale*u[0],Ty-scale*u[1])
    def near(a,b):return math.hypot(a[0]-b[0],a[1]-b[1])<=POS_TOL
    paths=[e for e in root.iter(NS+'polyline') if e.get('data-role')=='cylinder-helix']
    if sorted(e.get('id') for e in paths)!=['helix-first','helix-second']: errors.append('SOLID_HELIX_PATH_SET')
    for e in paths:
        part=e.get('data-part'); half={'first':0,'second':1}.get(part)
        if half is None: errors.append('SOLID_HELIX_PART_INVALID');continue
        points=_points(e.get('points'));expected=[xy((half+k/32)/2) for k in range(33)]
        # The outward radial normal, dotted with the viewing direction, decides front/back independently of the SVG style.
        angle=2*math.pi*((half+.5)/2)
        normal=(math.cos(angle)*SCREEN_X[0]+sgn*math.sin(angle)*DEPTH[0],math.cos(angle)*SCREEN_X[1]+sgn*math.sin(angle)*DEPTH[1],0.0)
        facing=vdot(normal,VIEW)
        if abs(facing)<.1: errors.append('SOLID_HELIX_VISIBILITY_DEGENERATE:'+part)
        hidden=facing<0
        if hidden != ((half==1) if q['direction']=='FRONT_FIRST' else (half==0)): errors.append('SOLID_HELIX_DIRECTION_MISMATCH:'+part)
        if e.get('id')!='helix-'+part or e.get('data-solid')!=sid or len(points)!=33 or any(not near(a,b) for a,b in zip(points,expected)): errors.append('SOLID_HELIX_GEOMETRY_MISMATCH:'+part)
        if e.get('stroke')!='#111' or e.get('stroke-width')!='1.8' or e.get('fill')!='none' or e.get('stroke-dasharray')!=('5 4' if hidden else None) or e.get('data-vis')!=('hidden' if hidden else 'solid'): errors.append('SOLID_HELIX_VISIBILITY_MISMATCH:'+part)
    ends={'start':xy(0),'end':xy(1)}
    if abs(ends['start'][0]-ends['end'][0])>POS_TOL: errors.append('SOLID_HELIX_SEAM_MISMATCH')
    dots=[e for e in root.iter(NS+'circle') if e.get('data-role')=='helix-point']
    if sorted(e.get('id') for e in dots)!=['helix-point-end','helix-point-start']: errors.append('SOLID_HELIX_POINT_SET')
    for e in dots:
        key=(e.get('id') or '').removeprefix('helix-point-')
        if key not in ends or e.get('data-solid')!=sid or e.get('data-point')!=key or not near((_num(e,'cx'),_num(e,'cy')),ends[key]) or e.get('fill')!='#111' or abs(_num(e,'r')-2.4)>.01: errors.append('SOLID_HELIX_POINT_MISMATCH:'+key)
    labels=[g for g in ctx['labels'] if g.get('data-label-role')=='helix-name']
    if sorted(g.get('id') for g in labels)!=['helix-name-end','helix-name-start']: errors.append('SOLID_HELIX_LABEL_SET')
    for g in labels:
        key=(g.get('id') or '').removeprefix('helix-name-'); box=ctx['boxes'].get(g.get('id'))
        if key not in ends or box is None: errors.append('SOLID_HELIX_LABEL_MISMATCH');continue
        if g.get('data-owner')!='helix-'+key or not verify_helix_name(g,q[key]): errors.append('SOLID_HELIX_GLYPH_MISMATCH:'+key)
        c=(box[0]+box[2]/2,box[1]+box[3]/2);own=math.hypot(c[0]-ends[key][0],c[1]-ends[key][1]);other=ends['end' if key=='start' else 'start']
        if own>48 or _box_seg_dist(box,ends[key],ends[key])<1.5 or own+2>=math.hypot(c[0]-other[0],c[1]-other[1]): errors.append('SOLID_HELIX_LABEL_PLACEMENT:'+key)
    expected_paint={sid+'-base-front':('path','ellipse-arc','40'),sid+'-base-back':('path','ellipse-arc','40'),sid+'-top-front':('path','ellipse-arc','40'),sid+'-top-back':('path','ellipse-arc','40'),sid+'-side-left':('line','silhouette','40'),sid+'-side-right':('line','silhouette','40'),'helix-first':('polyline','cylinder-helix','55'),'helix-second':('polyline','cylinder-helix','55'),'helix-point-start':('circle','helix-point','45'),'helix-point-end':('circle','helix-point','45')}
    painted=[]
    for layer in [e for e in root if e.tag==NS+'g']:
        if set(layer.attrib)!={'data-layer'} or len(layer)!=1: errors.append('SOLID_HELIX_UNDECLARED_PAINT');continue
        e=layer[0]
        if layer.get('data-layer')=='90':
            if e.tag!=NS+'g' or e.get('id') not in ('helix-name-start','helix-name-end'): errors.append('SOLID_HELIX_UNDECLARED_PAINT')
            continue
        ident=e.get('id');expect=expected_paint.get(ident)
        if expect is None or (e.tag.removeprefix(NS),e.get('data-role'),layer.get('data-layer'))!=expect or 'transform' in e.attrib: errors.append('SOLID_HELIX_UNDECLARED_PAINT')
        if e.tag==NS+'path' and (e.get('stroke')!='#111' or e.get('stroke-width')!='1.6' or e.get('fill')!='none'): errors.append('SOLID_HELIX_UNDECLARED_PAINT')
        if e.tag==NS+'line' and (e.get('stroke')!='#111' or e.get('stroke-width')!='1.7' or e.get('fill')!='none'): errors.append('SOLID_HELIX_UNDECLARED_PAINT')
        painted.append(ident)
    if sorted(painted)!=sorted(expected_paint): errors.append('SOLID_HELIX_PAINT_SET')
    for key,hidden in [('base-front',False),('base-back',True),('top-front',False),('top-back',False)]:
        e=next((x for x in root.iter(NS+'path') if x.get('id')==sid+'-'+key),None)
        if e is None or e.get('stroke-dasharray')!=('5 4' if hidden else None) or e.get('data-vis')!=('hidden' if hidden else 'solid'): errors.append('SOLID_HELIX_RIM_VISIBILITY:'+key)
    children=[e for e in root if e.tag not in (NS+'title',NS+'desc')]
    if not children or children[0].tag!=NS+'rect' or children[0].attrib!={'width':root.get('width'),'height':root.get('height'),'fill':'#fff'} or sum(1 for e in root.iter(NS+'rect'))!=1: errors.append('SOLID_HELIX_BACKGROUND_INVALID')
    root_attrs={'viewBox','width','height','preserveAspectRatio','role','aria-labelledby','data-solid-figure','data-mode','data-scale','data-origin','data-yaw','data-pitch','data-publication-profile','data-safe-margin','style'}
    if set(root.attrib)-root_attrs or root.get('style')!='max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round': errors.append('SOLID_HELIX_PAINT_UNSUPPORTED')
    for e in root.iter():
        if any(k in e.attrib for k in ('opacity','stroke-opacity','fill-opacity','filter','mask','clip-path','display','visibility')) or (e is not root and 'style' in e.attrib):errors.append('SOLID_HELIX_PAINT_UNSUPPORTED');break
    try:
        view=[float(v) for v in (root.get('viewBox') or '').split()];w,hpx=float(root.get('width')),float(root.get('height'))
        if view!=[0,0,w,hpx] or not (0<Tx-scale*r and Tx+scale*r<w and 0<Ty-scale*(h*math.cos(PITCH)+r*math.sin(PITCH)) and Ty+scale*r*math.sin(PITCH)<hpx) or any(not(0<p[0]<w and 0<p[1]<hpx) for p in ends.values()): errors.append('SOLID_HELIX_OUTSIDE_VIEWBOX')
    except (TypeError,ValueError):errors.append('SOLID_HELIX_OUTSIDE_VIEWBOX')


def audit_solids(plan, ctx):
    root, errors = ctx['root'], ctx['errors']
    if any(isinstance(spec, dict) and spec.get('kind') == PRISM_UNION_KIND for spec in plan.get('solids') or []):
        if len(plan['solids']) != 1 or any(k in plan for k in ('unit', 'space', 'dims', 'highlights', 'segments', 'section', 'marks', 'labels')):
            raise ValueError('SOLID_UNION_CONTEXT_UNSUPPORTED')
        sid = plan['solids'][0].get('id') or 's1'
        # Any other painted primitive in this panel can introduce a false seam or occlude a boundary.
        background = root.find(NS + 'rect')
        for el in root.iter():
            if el is root or el.tag == NS + 'g' or el is background:
                continue
            if el.tag != NS + 'line' or el.get('data-role') != 'edge' or el.get('data-solid') != sid:
                errors.append('SOLID_UNION_UNDECLARED_PRIMITIVE')
                break
    solids = [build_solid(spec) for spec in expanded_solid_specs(plan)]
    add_level_points(plan, solids)
    stacks = ctx['stacks'] = resolve_stacks(solids)
    stack_of = {m['id']: st for st in stacks for m in st['members']}
    ctx['stack_of'] = stack_of
    ctx['solids'] = solids
    # nothing is drawn for a space the plan does not have
    if plan.get('space') is None and any(e.get('data-space') for e in root.iter()): errors.append('SPACE_NOT_IN_PLAN')
    # nothing is drawn for a solid the plan does not have (a ball that is not in the plan, a second solid that was not asked for)
    drawn_solids = {e.get('data-solid') for e in root.iter() if e.get('data-solid')}
    if drawn_solids - {s_['id'] for s_ in solids}: errors.append('SOLID_SOLID_NOT_IN_PLAN:' + ','.join(sorted(drawn_solids - {s_['id'] for s_ in solids}))[:40])
    specs_by_id = {s_['id']: s_ for s_ in solids_with_ids(plan)}
    counted = set()
    declared = float(root.get('data-scale') or 0)
    if root.get('data-yaw') != str(plan_yaw(plan)) or root.get('data-pitch') != '20': errors.append('SOLID_PROJECTION_NOT_DECLARED_FIXED')
    scale = None
    frames = {}   # solid id -> (Tx, Ty): svg = (Tx + S sx, Ty - S sy) with sx, sy of the solid's own local coordinates
    named = {}
    for solid in solids:
        sid = solid['id']
        els = [e for e in root.iter(NS + 'line') if e.get('data-solid') == sid] + [e for e in root.iter(NS + 'path') if e.get('data-solid') == sid]
        if solid['cat'] == 'POLY':
            xs, ys = [], []
            for e in els:
                if e.get('data-role') != 'edge': continue
                xs += [_num(e, 'x1'), _num(e, 'x2')]
                ys += [_num(e, 'y1'), _num(e, 'y2')]
            if not xs:
                errors.append('SOLID_NO_EDGES:' + sid)
                continue
            pv = [project(p) for _, p in solid['verts']]
            mw, mh = max(p[0] for p in pv) - min(p[0] for p in pv), max(p[1] for p in pv) - min(p[1] for p in pv)
            sx = (max(xs) - min(xs)) / mw
            sy = (max(ys) - min(ys)) / mh
            if abs(sx - sy) > 0.01 * max(sx, sy): errors.append('SOLID_PROJECTION_ASPECT_MISMATCH:%s:%.3f:%.3f' % (sid, sx, sy))
            S = sx
            frames[sid] = (min(xs) - S * min(p[0] for p in pv), max(ys) + S * min(p[1] for p in pv))
        else:
            S, T = _round_frame(solid, root, errors)
            if S is None: continue
            frames[sid] = T
        if scale is None: scale = S
        elif abs(scale - S) > 0.012 * scale: errors.append('SOLID_SCALE_DIFFERS_BETWEEN_SOLIDS:' + sid)
    if scale is None and plan.get('space') is not None: scale = space_scale(plan, root, errors)   # a figure of a space alone: the scale is the fit of its point dots
    if scale is None: return
    if declared and abs(declared - scale) > 0.012 * scale: errors.append('SOLID_DECLARED_SCALE_MISMATCH')
    ctx['scale'] = scale
    # the members of a stack share the world frame: each one's own curves, drawn from its own lift, put the origin at one place (axis and joint circle coincide)
    for st in stacks:
        known = [m['id'] for m in st['members'] if m['id'] in frames]
        for sid_ in known[1:]:
            if math.hypot(frames[sid_][0] - frames[known[0]][0], frames[sid_][1] - frames[known[0]][1]) > POS_TOL: errors.append('SOLID_STACK_JOINT_OFF:%s,%s' % (known[0], sid_))
    for solid in solids:
        sid = solid['id']
        if sid not in frames: continue
        Tx, Ty = frames[sid]

        def px(p, Tx=Tx, Ty=Ty):
            q = project(p)
            return (Tx + scale * q[0], Ty - scale * q[1])
        if solid['cat'] == 'POLY':
            for i, (name, p) in enumerate(solid['verts']):
                if name:
                    for alias in solid['aliases'].get(i, [name]): named[alias] = (sid, px(p), p)
                    if i in solid['aliases']: ctx['label_text'][name] = ','.join(solid['aliases'][i])
                else:
                    for key in vertex_keys(solid, i): named[key] = (sid, px(p), p)
            check_poly_edges(solid, root, px, scale, errors)
            audit_lattice_cube(plan, solid, root, px, errors)
            if solid.get('bore'): check_poly_bore(solid, root, px, scale, errors, ctx['segments'])
            audit_aux_points((specs_by_id.get(sid) or {}).get('points'), solid, named, px, root, errors)
            audit_counts(solid, (specs_by_id.get(sid) or {}).get('count') or {}, px, ctx)
            counted.add(sid)
            # the solid's drawn extent, for the overlap check
        else:
            for name, pid, p in solid['points']:
                if name: named[name] = (sid, px(p), p)
            check_round(solid, root, px, scale, errors, ctx['segments'], (plan.get('section') if (plan.get('section') or {}).get('kind') == 'LEVEL' and (_section_solid(plan, solids) or {}).get('id') == solid['id'] else None), stack_of[sid]['members'] if sid in stack_of else [solid], plan.get('dims'))
    for g in ctx['labels']:
        if g.get('data-label-role') in COUNT_ROLES and g.get('data-solid') not in counted: errors.append('SOLID_COUNT_LABEL_UNEXPECTED:' + str(g.get('id')))
    ctx['named'] = named
    ctx['px'] = {sid: frames[sid] for sid in frames}
    norm = ctx['norm'] = make_norm(solids, named)
    audit_space(plan, ctx, named, norm, scale, solids)
    # aux segments, highlights, section
    plan_segments = [(norm(s_['from']), norm(s_['to'])) for s_ in plan.get('segments') or []]
    declared_pairs = {join_keys(pair): pair for pair in plan_segments}
    color_of = {join_keys((norm(s_['from']), norm(s_['to']))): s_.get('color') for s_ in plan.get('segments') or []}
    for el in root.iter(NS + 'line'):
        if el.get('data-role') == 'segment':
            ident = el.get('data-edge') or ''
            a, b = declared_pairs.get(ident, (None, None))
            if a not in named or b not in named:
                errors.append('SOLID_SEGMENT_NAME_UNKNOWN:' + ident)
                continue
            for name, (x, y) in ((a, (_num(el, 'x1'), _num(el, 'y1'))), (b, (_num(el, 'x2'), _num(el, 'y2')))):
                if math.hypot(named[name][1][0] - x, named[name][1][1] - y) > POS_TOL: errors.append('SOLID_SEGMENT_ENDPOINT_OFF:' + ident)
            sid = named[a][0]
            style = el.get('data-style')
            check_segment_colour(el, ident, color_of.get(ident), errors)
            if style == 'AUTO':
                solid = next(s for s in solids if s['id'] == sid)
                planes = {i: _plane_of(solid, f) for i, f in enumerate(solid['faces'])}
                A, B = named[a][2], named[b][2]
                hid = sum(1 for t in (0.2, 0.4, 0.6, 0.8) if hidden_by_faces(solid, planes, vadd(A, vmul(vsub(B, A), t)), set())) >= 2
                _stroke_ok(el, hid, errors, 'segment-' + ident)
            else: _stroke_ok(el, style == 'DASHED', errors, 'segment-' + ident)
            ctx['segments'].append(((_num(el, 'x1'), _num(el, 'y1')), (_num(el, 'x2'), _num(el, 'y2'))))
    declared_segments = {join_keys(pair) for pair in plan_segments}
    drawn_segments = {el.get('data-edge') for el in root.iter(NS + 'line') if el.get('data-role') == 'segment'}
    if declared_segments != drawn_segments: errors.append('SOLID_SEGMENT_SET_MISMATCH')
    all_highlights = plan.get('highlights') or []
    highlights = [[norm(n) for n in h['polygon']] for h in all_highlights if h.get('polygon') is not None]
    drawn = {el.get('data-polygon'): el for el in root.iter(NS + 'polygon') if el.get('data-role') == 'highlight-face' and el.get('data-polygon') is not None}
    if sorted(join_keys(h) for h in highlights) != sorted(drawn): errors.append('SOLID_HIGHLIGHT_SET_MISMATCH')
    for entry in all_highlights:
        if entry.get('polygon') is None: continue
        key = join_keys([norm(n) for n in entry['polygon']])
        el = drawn.get(key)
        if el is not None and (el.get('data-fill') or 'LIGHT') != hl_fill(entry): errors.append('SOLID_HIGHLIGHT_FILL_MISMATCH:' + key)
    for h in highlights:
        el = drawn.get(join_keys(h))
        if el is None: continue
        pts = _points(el.get('points'))
        if len(pts) != len(h): errors.append('SOLID_HIGHLIGHT_POINTS_MISMATCH:' + join_keys(h)); continue
        for name, q in zip(h, pts):
            if name not in named or math.hypot(named[name][1][0] - q[0], named[name][1][1] - q[1]) > POS_TOL: errors.append('SOLID_HIGHLIGHT_VERTEX_OFF:' + name)
        # planar in 3D: the named vertices must be coplanar
        P = [named[n][2] for n in h if n in named]
        if len(P) >= 4:
            nrm = vunit(vcross(vsub(P[1], P[0]), vsub(P[2], P[0])))
            if any(abs(vdot(nrm, vsub(p, P[0]))) > 1e-6 for p in P): errors.append('SOLID_HIGHLIGHT_NOT_PLANAR')
    check_face_highlights(all_highlights, solids, frames, scale, root, errors)
    # a nested solid must sit exactly on its host's axis
    by_id = {s['id']: s for s in solids}
    for solid in solids:
        if not solid.get('inside'):
            continue
        host = by_id.get(solid['inside'])
        if host is None or solid['id'] not in frames or host['id'] not in frames:
            errors.append('SOLID_NEST_HOST_MISSING:' + solid['id'])
            continue
        if abs(frames[solid['id']][0] - frames[host['id']][0]) > POS_TOL:
            errors.append('SOLID_NEST_AXIS_MISMATCH:' + solid['id'])
        # the guest and its host are drawn about one origin: a ball whose curves all sit too high or too low is not where the plan puts it
        if abs(frames[solid['id']][1] - frames[host['id']][1]) > POS_TOL:
            errors.append('SOLID_NEST_HEIGHT_MISMATCH:' + solid['id'])
        max_inner = solid['r0'] + (math.hypot(*solid['at']) if solid.get('at') else 0.0) if solid['cat'] == 'SPHERE' else max(solid['r0'], solid['r1'])
        max_host = max(host['r0'], host['r1'])
        if solid['cat'] == 'SPHERE': too_tall = solid['cz'] - solid['r0'] < -1e-6 or solid['cz'] + solid['r0'] > host['height'] + 1e-6
        else: too_tall = solid['height'] > host['height'] + 1e-6
        if max_inner > max_host + 1e-6 or too_tall:
            errors.append('SOLID_NEST_DOES_NOT_FIT:' + solid['id'])
    # balls in one cylinder do not overlap: their centres are on the axis, so two balls overlap when the centres are nearer than the radii add up
    for host in solids:
        guests = [s for s in solids if s.get('inside') == host['id']]
        if len(guests) > 1 and any(g['cat'] != 'SPHERE' for g in guests): errors.append('SOLID_NEST_MIXED:' + host['id'])
        for i in range(len(guests)):
            for j in range(i + 1, len(guests)):
                a, b = guests[i], guests[j]
                if a['cat'] == 'SPHERE' and b['cat'] == 'SPHERE':
                    ca, cb = (*(a.get('at') or (0.0, 0.0)), a['cz']), (*(b.get('at') or (0.0, 0.0)), b['cz'])
                    if vlen(vsub(ca, cb)) < a['r0'] + b['r0'] - 1e-5: errors.append('SOLID_NEST_OVERLAP:%s,%s' % (a['id'], b['id']))
                    # every ball is drawn whole, so two balls whose discs would hide much of each other on the screen cannot be drawn (screen centres: x, y sin(pitch) + z cos(pitch))
                    dist = math.hypot(ca[0] - cb[0], (ca[1] - cb[1]) * math.sin(PITCH) + (ca[2] - cb[2]) * math.cos(PITCH))
                    if dist < 0.85 * (a['r0'] + b['r0']) - 1e-6: errors.append('SOLID_BALLS_OVERLAP_ON_SCREEN:%s,%s' % (a['id'], b['id']))
    section = plan.get('section')
    section_solid = _section_solid(plan, solids)
    sec_els = [el for el in root.iter(NS + 'polygon') if el.get('data-role') == 'section']
    level_els = [el for el in root.iter(NS + 'ellipse') if el.get('data-role') == 'level-fill']
    liquid_els = [el for el in root.iter(NS + 'polygon') if el.get('data-role') == 'liquid-region']
    axial = section is not None and section.get('kind') == 'AXIAL'
    leveled = section is not None and section.get('kind') == 'LEVEL'
    if axial != bool(sec_els) or leveled != bool(level_els): errors.append('SOLID_SECTION_SET_MISMATCH')
    if section:
        solid = section_solid
        Tx, Ty = frames[solid['id']]
        z = solid['height']
        if axial and sec_els:
            pts = _points(sec_els[0].get('points'))
            if solid['r0'] == 0.0: exp = [(0.0, 0.0), (solid['r1'], z), (-solid['r1'], z)]
            elif solid['r1'] == 0.0: exp = [(-solid['r0'], 0.0), (solid['r0'], 0.0), (0.0, z)]
            else: exp = [(-solid['r0'], 0.0), (solid['r0'], 0.0), (solid['r1'], z), (-solid['r1'], z)]
            # the axial plane runs along the screen's horizontal: s maps to screen x = s, height z to screen y = z cos(pitch)
            want = [(Tx + scale * s_, Ty - scale * zz * math.cos(PITCH)) for s_, zz in exp]
            if len(pts) != len(want) or any(math.hypot(a[0] - b[0], a[1] - b[1]) > POS_TOL for a, b in zip(pts, want)): errors.append('SOLID_SECTION_POLYGON_MISMATCH')
        if leveled and level_els:
            m = re.fullmatch(r'(\d+)/(\d+)', section.get('at') or '')
            if not m: errors.append('SOLID_SECTION_INVALID')
            else:
                f = int(m.group(1)) / int(m.group(2))
                zl, rl = f * z, solid['r0'] + (solid['r1'] - solid['r0']) * f
                if solid['cat'] == 'SPHERE':
                    # a ball cut by a horizontal plane: a circle of radius sqrt(R^2 - (z - zc)^2)
                    zc = solid.get('cz', solid['r0']) if solid['kind'] == 'SPHERE' else 0.0
                    rl = math.sqrt(max(0.0, solid['r0'] ** 2 - (zl - zc) ** 2))
                q = project((0.0, 0.0, zl))
                el = level_els[0]
                cx, cy, rx, ry = _num(el, 'cx'), _num(el, 'cy'), _num(el, 'rx'), _num(el, 'ry')
                if abs(cx - (Tx + scale * q[0])) > POS_TOL or abs(cy - (Ty - scale * q[1])) > POS_TOL or abs(rx - scale * rl) > POS_TOL or abs(ry - scale * rl * math.sin(PITCH)) > POS_TOL: errors.append('SOLID_LEVEL_ELLIPSE_MISMATCH')
                want_liquid = solid['orientation'] == 'APEX_DOWN'
                if want_liquid != bool(liquid_els): errors.append('SOLID_LIQUID_REGION_SET_MISMATCH')
                if want_liquid and liquid_els:
                    if liquid_els[0].get('data-solid') != solid['id']: errors.append('SOLID_LIQUID_REGION_SOLID_MISMATCH')
                    want_pts = [(Tx + scale * q[0], Ty - scale * q[1]) for q in _liquid_boundary(solid, zl, rl)]
                    pts = _points(liquid_els[0].get('points'))
                    if len(pts) != len(want_pts) or any(math.hypot(a[0] - b[0], a[1] - b[1]) > POS_TOL for a, b in zip(pts, want_pts)):
                        errors.append('SOLID_LIQUID_REGION_MISMATCH')
    elif liquid_els:
        errors.append('SOLID_LIQUID_REGION_WITHOUT_SECTION')
    check_body_fill(plan, solids, frames, scale, root, errors)
    audit_marks(plan, solid_named=named, frames=frames, scale=scale, root=root, errors=errors, px_by_id=ctx.get('px'), norm=norm)
    for el in root.iter(NS + 'line'):
        if el.get('data-role') == 'dim-line':
            ctx['segments'].append(((_num(el, 'x1'), _num(el, 'y1')), (_num(el, 'x2'), _num(el, 'y2'))))
    check_dim_lines(plan, ctx)
    check_height_feet_and_poly_lines(plan, ctx)
    check_base_fills(plan, ctx)
    check_angle_labels(plan, ctx)
    check_axes_and_text_labels(plan, ctx)
    check_slant_marks(plan, ctx)
    audit_sphere_section_triangle(plan, ctx, solids, frames, scale)
    audit_cylinder_helix(plan, ctx, solids, frames, scale)


MAX_BALLS = 6


# --- named helper points of a polyhedron (solids[].points) ---------------------------------------------------------------------------------------
# Recomputed here from the plan and this module's own solid (not the producer's): a face centre by the plane-polygon centroid formula in the face's dominant plane, a point of an edge by
# the fraction of its two ends, the foot of a perpendicular by solving the perpendicularity condition. Each must be drawn as exactly one small dot at the projected place.
def _plane_polygon_centroid(pts):
    n = vunit(vcross(vsub(pts[1], pts[0]), vsub(pts[2], pts[0])))
    drop = max(range(3), key=lambda k: abs(n[k]))
    k1, k2 = [k for k in range(3) if k != drop]
    area = cx = cy = 0.0
    for i in range(len(pts)):
        a, b = pts[i], pts[(i + 1) % len(pts)]
        w = a[k1] * b[k2] - b[k1] * a[k2]
        area += w
        cx += (a[k1] + b[k1]) * w
        cy += (a[k2] + b[k2]) * w
    area /= 2.0
    if abs(area) < 1e-12: raise ValueError('SOLID_POINT_AT_INVALID')
    c = [0.0, 0.0, 0.0]
    c[k1], c[k2] = cx / (6 * area), cy / (6 * area)
    c[drop] = pts[0][drop] - (n[k1] * (c[k1] - pts[0][k1]) + n[k2] * (c[k2] - pts[0][k2])) / n[drop]
    return tuple(c)


def aux_point_places(specs, solid, named):
    """name -> (sid, 3D point) of the helper points of one solid, in the order written (a later point may use an earlier one); ValueError with the plan's code for a bad definition"""
    sid = solid['id']
    local = dict(named)   # the vertices and the helper points placed so far
    norm = make_norm([solid], local)
    names = face_names(solid)
    edges = poly_edges(solid)
    placed = {}
    if not isinstance(specs, list) or len(specs) < 1: raise ValueError('SOLID_POINTS_INVALID')
    if len(specs) > 10: raise ValueError('SOLID_AUX_POINT_LIMIT')
    # the ids still to be placed (this one included): a general point that names one of them reads a point that does not exist yet
    later = {e.get('id') for e in specs if isinstance(e, dict)}

    def place(key):
        # G4a: any point of this solid placed so far (a vertex or an earlier helper point)
        if isinstance(key, str) and '#' not in key and key not in local:
            raise ValueError(('SOLID_AUX_POINT_CYCLE:' if key in later else 'SOLID_AUX_POINT_UNKNOWN:') + key[:12])
        k = norm(key, 'SOLID_AUX_POINT_UNKNOWN')
        e = local.get(k)
        if e is None or e[0] != sid: raise ValueError('SOLID_AUX_POINT_UNKNOWN:' + str(k)[:12])
        return e[2]

    def places(lst, n):
        if not isinstance(lst, list) or len(lst) != n or len(set(map(str, lst))) != n: raise ValueError('SOLID_POINT_AT_INVALID')
        return [place(x) for x in lst]

    def mine(key):
        e = local.get(key)
        if e is None or e[0] != sid: raise ValueError('SOLID_POINT_AT_INVALID')
        return e[2]

    def key_of(x): return norm(x, 'SOLID_POINT_AT_INVALID')
    for entry in specs:
        if not isinstance(entry, dict) or set(entry) - {'id', 'at'} or not isinstance(entry.get('id'), str) or not PLAIN_KEY.fullmatch(entry['id']): raise ValueError('SOLID_POINTS_INVALID')
        if entry['id'] in named or entry['id'] in placed: raise ValueError('SOLID_NAME_DUPLICATE:' + entry['id'])
        at = entry.get('at')
        if not isinstance(at, dict): raise ValueError('SOLID_POINT_AT_INVALID')
        kinds = [k for k in ('base', 'edge', 'foot', 'divide', 'midpoint', 'centroid', 'footOnLine', 'projection') if at.get(k) is not None]
        if len(kinds) != 1: raise ValueError('SOLID_POINT_AT_INVALID')
        if kinds[0] == 'base':
            if set(at) - {'base', 'face'} or at['base'] not in ('center', 'centroid'): raise ValueError('SOLID_POINT_AT_INVALID')
            if at.get('face') is None and solid['kind'] == 'REGULAR_POLYHEDRON':
                # the one face lying on the floor (all its vertices at the lowest height)
                zmin = min(v[1][2] for v in solid['verts'])
                flat = [f for f in solid['faces'] if all(abs(solid['verts'][i][1][2] - zmin) < 1e-6 for i in f)]
                if len(flat) != 1: raise ValueError('SOLID_POINT_FACE_UNKNOWN:bottom')
                cycle = flat[0]
            else:
                face = at.get('face') or 'bottom'
                if face not in names: raise ValueError('SOLID_POINT_FACE_UNKNOWN:' + str(face)[:12])
                cycle = solid['faces'][names.index(face)]
            p = _plane_polygon_centroid([solid['verts'][i][1] for i in cycle])
        elif kinds[0] == 'edge':
            if set(at) - {'edge', 't'}: raise ValueError('SOLID_POINT_AT_INVALID')
            pair = list(at['edge']) if isinstance(at['edge'], (list, str)) else None
            if pair is None or len(pair) != 2: raise ValueError('SOLID_POINT_AT_INVALID')
            ka, kb = key_of(pair[0]), key_of(pair[1])
            ia = next((i for i in range(len(solid['verts'])) if ka in vertex_keys(solid, i)), -1)
            ib = next((i for i in range(len(solid['verts'])) if kb in vertex_keys(solid, i)), -1)
            if ia < 0 or ib < 0 or (min(ia, ib), max(ia, ib)) not in edges: raise ValueError('SOLID_POINT_EDGE_UNKNOWN:' + join_keys([ka, kb]))
            m = re.fullmatch(r'([1-9]\d?)/([1-9]\d?)', at['t']) if isinstance(at.get('t'), str) else None
            if not m or int(m.group(1)) >= int(m.group(2)): raise ValueError('SOLID_POINT_AT_INVALID')
            f = int(m.group(1)) / int(m.group(2))
            A, B = mine(ka), mine(kb)
            p = tuple(A[k] * (1 - f) + B[k] * f for k in range(3))
        elif kinds[0] == 'divide':
            if set(at) - {'divide', 'ratio', 'external'} or (at.get('external') is not None and not isinstance(at['external'], bool)): raise ValueError('SOLID_POINT_AT_INVALID')
            A, B = places(at['divide'], 2)
            m = re.fullmatch(r'([1-9]\d?):([1-9]\d?)', at['ratio']) if isinstance(at.get('ratio'), str) else None
            if not m: raise ValueError('SOLID_AUX_POINT_RATIO_INVALID')
            a, b = int(m.group(1)), int(m.group(2))
            if at.get('external') is True:
                if a == b: raise ValueError('SOLID_AUX_POINT_RATIO_INVALID')
                t = a / (a - b)
            else: t = a / (a + b)
            p = tuple(A[k] + (B[k] - A[k]) * t for k in range(3))
        elif kinds[0] == 'midpoint':
            if set(at) - {'midpoint'}: raise ValueError('SOLID_POINT_AT_INVALID')
            A, B = places(at['midpoint'], 2)
            p = tuple((A[k] + B[k]) / 2 for k in range(3))
        elif kinds[0] == 'centroid':
            if set(at) - {'centroid'}: raise ValueError('SOLID_POINT_AT_INVALID')
            A, B, C = places(at['centroid'], 3)
            p = tuple((A[k] + B[k] + C[k]) / 3 for k in range(3))
        elif kinds[0] == 'footOnLine':
            f = at['footOnLine']
            if set(at) - {'footOnLine'} or not isinstance(f, dict) or set(f) - {'from', 'line'}: raise ValueError('SOLID_POINT_AT_INVALID')
            P = place(f.get('from'))
            A, B = places(f.get('line'), 2)
            d = vsub(B, A)
            if vdot(d, d) < 1e-12: raise ValueError('SOLID_AUX_FOOT_DEGENERATE')
            p = vadd(A, vmul(d, vdot(vsub(P, A), d) / vdot(d, d)))
            if vlen(vsub(p, P)) < 1e-6: raise ValueError('SOLID_AUX_FOOT_DEGENERATE')
            check_foot_on_line(P, A, B, p)
        elif kinds[0] == 'projection':
            f = at['projection']
            if set(at) - {'projection'} or not isinstance(f, dict) or set(f) - {'from', 'plane'}: raise ValueError('SOLID_POINT_AT_INVALID')
            P = place(f.get('from'))
            A, B, M = places(f.get('plane'), 3)
            n = vcross(vsub(B, A), vsub(M, A))
            if vlen(n) < 1e-9: raise ValueError('SOLID_PROJECTION_PLANE_DEGENERATE')
            u = vunit(n)
            p = vsub(P, vmul(u, vdot(vsub(P, A), u)))
            if vlen(vsub(p, P)) < 1e-6: raise ValueError('SOLID_AUX_FOOT_DEGENERATE')
            check_projection(P, A, B, M, p)
        else:
            foot = at['foot']
            if not isinstance(foot, dict) or set(foot) - {'from', 'to'}: raise ValueError('SOLID_POINT_AT_INVALID')
            P = mine(key_of(foot.get('from')))
            to = foot.get('to')
            if isinstance(to, str):
                if to not in names: raise ValueError('SOLID_POINT_FACE_UNKNOWN:' + to[:12])
                F = [solid['verts'][i][1] for i in solid['faces'][names.index(to)]]
                n = vunit(vcross(vsub(F[1], F[0]), vsub(F[2], F[0])))
                p = vsub(P, vmul(n, vdot(vsub(P, F[0]), n)))
            else:
                if not isinstance(to, list) or len(to) != 2: raise ValueError('SOLID_POINT_AT_INVALID')
                A, B = mine(key_of(to[0])), mine(key_of(to[1]))
                d = vsub(B, A)
                if vdot(d, d) < 1e-12: raise ValueError('SOLID_POINT_FOOT_DEGENERATE')
                # the foot X = A + t d makes (P - X) perpendicular to d: (P - A - t d) . d = 0
                t = vdot(vsub(P, A), d) / vdot(d, d)
                p = vadd(A, vmul(d, t))
            if vlen(vsub(p, P)) < 1e-6: raise ValueError('SOLID_POINT_FOOT_DEGENERATE')
        placed[entry['id']] = p
        local[entry['id']] = (sid, None, p)
        later.discard(entry['id'])
    return placed


def check_foot_on_line(P, A, B, H, tol=1e-6):
    """G4a: H is on the line AB and PH is perpendicular to AB (a 3D dot product); ValueError otherwise"""
    d = vsub(B, A)
    if vlen(vcross(vsub(H, A), d)) > tol * max(1.0, vlen(d)) or abs(vdot(vsub(P, H), d)) > tol * max(1.0, vlen(d)):
        raise ValueError('SOLID_AUX_FOOT_NOT_PERPENDICULAR')


def check_projection(P, A, B, M, H, tol=1e-6):
    """G4a: H is on the plane ABM (normal . (H - A) = 0) and PH is parallel to the plane's normal (PH x normal = 0); ValueError otherwise"""
    n = vunit(vcross(vsub(B, A), vsub(M, A)))
    if abs(vdot(n, vsub(H, A))) > tol or vlen(vcross(vsub(P, H), n)) > tol: raise ValueError('SOLID_PROJECTION_MISMATCH')


def audit_aux_points(specs, solid, named, px, root, errors):
    sid = solid['id']
    dots = [e for e in root.iter(NS + 'circle') if e.get('data-role') == 'aux-point' and e.get('data-solid') == sid]
    if specs is None:
        if dots: errors.append('SOLID_AUX_POINT_NOT_IN_PLAN:' + sid)
        return
    try: placed = aux_point_places(specs, solid, named)
    except ValueError as exc:
        errors.append(str(exc))
        return
    drawn = {}
    for e in dots: drawn.setdefault(e.get('data-point'), []).append(e)
    if sorted(drawn) != sorted(placed) or any(len(v) != 1 for v in drawn.values()): errors.append('SOLID_AUX_POINT_SET_MISMATCH:' + sid)
    for name, p in placed.items():
        named[name] = (sid, px(p), p)
        for e in drawn.get(name, []):
            q = px(p)
            if math.hypot(_num(e, 'cx') - q[0], _num(e, 'cy') - q[1]) > POS_TOL: errors.append('SOLID_AUX_POINT_OFF:' + name)



# --- free space: points and segments (G4b) ----------------------------------------------------------------------------------------------------
# plan.space:{points,segments} is re-derived here from the grammar alone (own exact-text parser, own general forms, own depth test) and compared with the SVG: every point is one small dot at
# its projected place (one scale and one origin for the whole figure, the translation read as the median of the dots so one displaced dot cannot drag the frame), every segment is drawn in runs
# whose dashed parts are where the depth test says, and the points' names are the labels of the figure.
SPACE_POINT_NAME = re.compile(r'^[A-Z]′?$')
SPACE_AT_KINDS = ('divide', 'midpoint', 'centroid', 'footOnLine', 'projection')


def space_number(x):
    """a coordinate: a number, or an exact text of integers and decimals with + - * / ( ) and sqrt(n); ValueError otherwise"""
    if isinstance(x, bool): raise ValueError('SPACE_POINT_INVALID')
    if isinstance(x, (int, float)): v = float(x)
    elif isinstance(x, str):
        s = re.sub(r'\s+', '', x)
        if not re.fullmatch(r'[0-9.+\-*/()sqrt]{1,40}', s): raise ValueError('SPACE_POINT_INVALID')
        pos = [0]

        def peek(): return s[pos[0]] if pos[0] < len(s) else ''

        def atom():
            if s.startswith('sqrt(', pos[0]):
                pos[0] += 5
                v_ = expr()
                if peek() != ')' or v_ < 0: raise ValueError('SPACE_POINT_INVALID')
                pos[0] += 1
                return math.sqrt(v_)
            if peek() == '(':
                pos[0] += 1
                v_ = expr()
                if peek() != ')': raise ValueError('SPACE_POINT_INVALID')
                pos[0] += 1
                return v_
            m = re.match(r'\d+(?:\.\d+)?', s[pos[0]:])
            if not m: raise ValueError('SPACE_POINT_INVALID')
            pos[0] += len(m.group(0))
            return float(m.group(0))

        def unary():
            if peek() == '-':
                pos[0] += 1
                return -unary()
            if peek() == '+':
                pos[0] += 1
                return unary()
            return atom()

        def term():
            v_ = unary()
            while peek() in ('*', '/'):
                op = peek()
                pos[0] += 1
                t_ = unary()
                v_ = v_ * t_ if op == '*' else v_ / t_
            return v_

        def expr():
            v_ = term()
            while peek() in ('+', '-'):
                op = peek()
                pos[0] += 1
                t_ = term()
                v_ = v_ + t_ if op == '+' else v_ - t_
            return v_
        try: v = expr()
        except ZeroDivisionError: raise ValueError('SPACE_POINT_INVALID') from None
        if pos[0] != len(s): raise ValueError('SPACE_POINT_INVALID')
    else: raise ValueError('SPACE_POINT_INVALID')
    if not math.isfinite(v) or abs(v) > 1000: raise ValueError('SPACE_POINT_INVALID')
    return v


def space_vector(list_, code='SPACE_POINT_INVALID'):
    if not isinstance(list_, list) or len(list_) != 3: raise ValueError(code)
    try: return tuple(space_number(x) for x in list_)
    except ValueError: raise ValueError(code) from None


SPACE_ID = re.compile(r'^[a-z][a-z0-9]{0,7}$')
SPACE_PLANE_NAME = re.compile(r'^\\(?:alpha|beta|gamma|delta|pi|theta|phi|sigma|omega|lambda|mu|rho)$')
SPACE_PLANE_KEYS = {'id', 'name', 'through', 'normal', 'point', 'extent', 'fill', 'nameAt'}
SPACE_LINE_KEYS = {'id', 'name', 'through', 'intersection', 'style'}
SPACE_LINE_NAME = re.compile(r'^[a-z]$')


def space_places(space, named, norm):
    """(points, flags, frames, lines) of the plan's space: id -> 3D point, id -> display flags and on-plane claim, plane id -> (a point, the unit normal), line id -> (a point, the unit direction); the points in the order written (a later point may use an earlier one); named: the solids' points (name -> (sid, px, p)); ValueError with the plan's code"""
    specs = space.get('points')
    if not isinstance(specs, list) or len(specs) < 1: raise ValueError('SPACE_POINT_INVALID')
    if len(specs) > 16: raise ValueError('SPACE_POINT_LIMIT')
    plane_specs = space.get('planes') if space.get('planes') is not None else []
    if not isinstance(plane_specs, list): raise ValueError('SPACE_PLANE_INVALID')
    if len(plane_specs) > 3: raise ValueError('SPACE_PLANE_LIMIT')
    pts, flags = {}, {}
    later = {e.get('id') for e in specs if isinstance(e, dict)}
    by_id = {}
    for pl in plane_specs:
        if not isinstance(pl, dict) or set(pl) - SPACE_PLANE_KEYS: raise ValueError('SPACE_PLANE_INVALID')
        if not isinstance(pl.get('id'), str) or not SPACE_ID.fullmatch(pl['id']) or pl['id'] in by_id: raise ValueError('SPACE_PLANE_INVALID')
        if pl.get('name') is not None and (not isinstance(pl['name'], str) or not SPACE_PLANE_NAME.fullmatch(pl['name'])): raise ValueError('SPACE_PLANE_NAME_INVALID')
        if (pl.get('through') is not None) == (pl.get('normal') is not None or pl.get('point') is not None): raise ValueError('SPACE_PLANE_INVALID')
        if pl.get('through') is not None and (not isinstance(pl['through'], list) or len(pl['through']) != 3 or len(set(map(str, pl['through']))) != 3 or any(not isinstance(k, str) for k in pl['through'])): raise ValueError('SPACE_PLANE_INVALID')
        if pl.get('through') is None and (pl.get('normal') is None or not isinstance(pl.get('point'), str)): raise ValueError('SPACE_PLANE_INVALID')
        if pl.get('fill') is not None and pl['fill'] not in BASE_FILL_STYLE: raise ValueError('SPACE_PLANE_INVALID')
        if pl.get('nameAt') is not None and (pl.get('name') is None or not (pl['nameAt'] in ('CORNER', 'CENTER') or (isinstance(pl['nameAt'], int) and not isinstance(pl['nameAt'], bool) and 0 <= pl['nameAt'] <= 3))): raise ValueError('SPACE_PLANE_INVALID')
        by_id[pl['id']] = pl
    line_specs = space.get('lines') if space.get('lines') is not None else []
    if not isinstance(line_specs, list) or len(line_specs) > 4: raise ValueError('SPACE_LINE_INVALID')
    line_by_id = {}
    for ln in line_specs:
        if not isinstance(ln, dict) or set(ln) - SPACE_LINE_KEYS: raise ValueError('SPACE_LINE_INVALID')
        if not isinstance(ln.get('id'), str) or not SPACE_ID.fullmatch(ln['id']) or ln['id'] in line_by_id or ln['id'] in by_id: raise ValueError('SPACE_LINE_INVALID')
        if ln.get('name') is not None and (not isinstance(ln['name'], str) or not SPACE_LINE_NAME.fullmatch(ln['name'])): raise ValueError('SPACE_LINE_NAME_INVALID')
        if (ln.get('through') is None) == (ln.get('intersection') is None): raise ValueError('SPACE_LINE_INVALID')
        ends = ln.get('through') if ln.get('through') is not None else ln.get('intersection')
        if not isinstance(ends, list) or len(ends) != 2 or len(set(map(str, ends))) != 2 or any(not isinstance(k, str) for k in ends): raise ValueError('SPACE_LINE_INVALID')
        if ln.get('intersection') is not None and any(k not in by_id for k in ends): raise ValueError('SPACE_LINE_INVALID')
        if ln.get('style') is not None and ln['style'] not in ('SOLID', 'DASHED', 'AUTO'): raise ValueError('SPACE_LINE_INVALID')
        line_by_id[ln['id']] = ln

    def lookup(key, code='SPACE_POINT_INVALID'):
        if not isinstance(key, str): raise ValueError(code)
        if key in pts: return pts[key]
        k = norm(key, code) if '#' in key else key
        if k in pts: return pts[k]
        if k not in named: raise ValueError(code + (':forward:' if key in later else ':') + key[:12])
        return named[k][2]

    def places(list_, n):
        if not isinstance(list_, list) or len(list_) != n or len(set(map(str, list_))) != n: raise ValueError('SPACE_POINT_INVALID')
        return [lookup(k) for k in list_]
    frames = {}

    def frame(pid):
        if pid in frames: return frames[pid]
        pl = by_id.get(pid)
        if pl is None: raise ValueError('SPACE_PLANE_INVALID:' + str(pid)[:12])
        if pl.get('through') is not None:
            A, B, C = (lookup(k, 'SPACE_PLANE_INVALID') for k in pl['through'])
            c = vcross(vsub(B, A), vsub(C, A))
            if not vlen(c) > 1e-9 * max(1.0, vlen(vsub(B, A)) * vlen(vsub(C, A))): raise ValueError('SPACE_PLANE_DEGENERATE:' + pid)
            frames[pid] = (A, vunit(c))
        else:
            nn = space_vector(pl['normal'], 'SPACE_PLANE_INVALID')
            if not vlen(nn) > 1e-9: raise ValueError('SPACE_PLANE_DEGENERATE:' + pid)
            frames[pid] = (lookup(pl['point'], 'SPACE_PLANE_INVALID'), vunit(nn))
        return frames[pid]
    lframes = {}

    def line_frame(lid):
        if lid in lframes: return lframes[lid]
        ln = line_by_id.get(lid)
        if ln is None: raise ValueError('SPACE_LINE_INVALID:' + str(lid)[:12])
        if ln.get('through') is not None:
            P, Q = (lookup(k, 'SPACE_LINE_INVALID') for k in ln['through'])
            d = vsub(Q, P)
            if not vlen(d) > 1e-9: raise ValueError('SPACE_LINE_INVALID:' + lid)
            lframes[lid] = (P, vunit(d))
        else:
            (p1, n1), (p2, n2) = (frame(k) for k in ln['intersection'])
            d = vcross(n1, n2)
            if not vlen(d) > 1e-9: raise ValueError('SPACE_PLANES_PARALLEL:' + lid)
            c1, c2, dd = vdot(n1, p1), vdot(n2, p2), vdot(d, d)
            lframes[lid] = (vmul(vadd(vmul(vcross(n2, d), c1), vmul(vcross(d, n1), c2)), 1 / dd), vunit(d))
        return lframes[lid]
    for entry in specs:
        if not isinstance(entry, dict) or set(entry) - {'id', 'at', 'on', 'hideName', 'hideDot'}: raise ValueError('SPACE_POINT_INVALID')
        ident = entry.get('id')
        if not isinstance(ident, str) or not SPACE_POINT_NAME.fullmatch(ident): raise ValueError('SPACE_POINT_INVALID')
        if ident in named or ident in pts: raise ValueError('SPACE_POINT_DUPLICATE:' + ident)
        if any(entry.get(f) is not None and not isinstance(entry[f], bool) for f in ('hideName', 'hideDot')): raise ValueError('SPACE_POINT_INVALID')
        if entry.get('on') is not None and (not isinstance(entry['on'], str) or entry['on'] not in by_id): raise ValueError('SPACE_PLANE_INVALID')
        at = entry.get('at')
        if isinstance(at, list): p = space_vector(at)
        else:
            if not isinstance(at, dict): raise ValueError('SPACE_POINT_INVALID')
            kinds = [k for k in SPACE_AT_KINDS if at.get(k) is not None]
            if len(kinds) != 1: raise ValueError('SPACE_POINT_INVALID')
            kind = kinds[0]
            if set(at) - ({'divide', 'ratio', 'external'} if kind == 'divide' else {kind}): raise ValueError('SPACE_POINT_INVALID')
            if kind == 'divide':
                if at.get('external') is not None and not isinstance(at['external'], bool): raise ValueError('SPACE_POINT_INVALID')
                A, B = places(at['divide'], 2)
                m = re.fullmatch(r'([1-9]\d?):([1-9]\d?)', at['ratio']) if isinstance(at.get('ratio'), str) else None
                if not m: raise ValueError('SOLID_AUX_POINT_RATIO_INVALID')
                a, b = int(m.group(1)), int(m.group(2))
                if at.get('external') is True:
                    if a == b: raise ValueError('SOLID_AUX_POINT_RATIO_INVALID')
                    t = a / (a - b)
                else: t = a / (a + b)
                p = tuple(A[k] + (B[k] - A[k]) * t for k in range(3))
            elif kind == 'midpoint':
                A, B = places(at['midpoint'], 2)
                p = tuple((A[k] + B[k]) / 2 for k in range(3))
            elif kind == 'centroid':
                A, B, C = places(at['centroid'], 3)
                p = tuple((A[k] + B[k] + C[k]) / 3 for k in range(3))
            elif kind == 'footOnLine':
                f = at['footOnLine']
                if not isinstance(f, dict) or set(f) - {'from', 'line'}: raise ValueError('SPACE_POINT_INVALID')
                P = lookup(f.get('from'))
                if isinstance(f.get('line'), str):
                    A, u = line_frame(f['line'])
                    B = vadd(A, u)
                else:
                    A, B = places(f.get('line'), 2)
                d = vsub(B, A)
                if vdot(d, d) < 1e-12: raise ValueError('SOLID_AUX_FOOT_DEGENERATE')
                p = vadd(A, vmul(d, vdot(vsub(P, A), d) / vdot(d, d)))
                if vlen(vsub(p, P)) < 1e-6: raise ValueError('SOLID_AUX_FOOT_DEGENERATE')
                check_foot_on_line(P, A, B, p)
            else:
                f = at['projection']
                if not isinstance(f, dict) or set(f) - {'from', 'plane'}: raise ValueError('SPACE_POINT_INVALID')
                P = lookup(f.get('from'))
                if isinstance(f.get('plane'), str):
                    A, u = frame(f['plane'])
                    p = vsub(P, vmul(u, vdot(vsub(P, A), u)))
                    if vlen(vsub(p, P)) < 1e-6: raise ValueError('SOLID_AUX_FOOT_DEGENERATE')
                    if abs(vdot(u, vsub(p, A))) > 1e-6 or vlen(vcross(vsub(P, p), u)) > 1e-6: raise ValueError('SOLID_PROJECTION_MISMATCH')
                else:
                    A, B, M = places(f.get('plane'), 3)
                    n = vcross(vsub(B, A), vsub(M, A))
                    if vlen(n) < 1e-9: raise ValueError('SOLID_PROJECTION_PLANE_DEGENERATE')
                    u = vunit(n)
                    p = vsub(P, vmul(u, vdot(vsub(P, A), u)))
                    if vlen(vsub(p, P)) < 1e-6: raise ValueError('SOLID_AUX_FOOT_DEGENERATE')
                    check_projection(P, A, B, M, p)
        later.discard(ident)
        pts[ident] = p
        flags[ident] = {'hideName': entry.get('hideName') is True, 'hideDot': entry.get('hideDot') is True, 'on': entry.get('on')}
    for pid in by_id: frame(pid)
    for lid in line_by_id: line_frame(lid)
    for ident, f in flags.items():
        if f['on'] is not None:
            A, u = frames[f['on']]
            if abs(vdot(u, vsub(pts[ident], A))) > 1e-7 * (1 + vlen(pts[ident])): raise ValueError('SPACE_POINT_NOT_ON_PLANE:' + ident)
    return pts, flags, frames, lframes


def space_planes(space, pts, named, frames, norm):
    """plane id -> {verts: the four corners (3D), name, fill, nameAt, n}: the parallelogram of every plane (its extent, or the default one covering the points on the plane with a quarter of margin)"""
    out = {}
    all_points = [v[2] for v in named.values()] + list(pts.values())
    for pl in space.get('planes') or []:
        pid = pl['id']
        p0, n = frames[pid]
        ext = pl.get('extent')
        if ext is not None:
            code = 'SPACE_PLANE_EXTENT_INVALID:' + pid
            if not isinstance(ext, dict) or set(ext) - {'center', 'u', 'v'}: raise ValueError(code)
            if isinstance(ext.get('center'), str):
                k = norm(ext['center'], code) if '#' in ext['center'] else ext['center']
                if k in pts: c = pts[k]
                elif k in named: c = named[k][2]
                else: raise ValueError(code)
            else: c = space_vector(ext.get('center'), code)
            u, v = space_vector(ext.get('u'), code), space_vector(ext.get('v'), code)
            if abs(vdot(n, vsub(c, p0))) > 1e-7 * (1 + vlen(c)) or abs(vdot(n, u)) > 1e-7 * (1 + vlen(u)) or abs(vdot(n, v)) > 1e-7 * (1 + vlen(v)): raise ValueError(code)
            if not (vlen(u) > 1e-9 and vlen(v) > 1e-9 and vlen(vcross(u, v)) > 1e-9 * vlen(u) * vlen(v)): raise ValueError(code)
        else:
            e1 = vsub(SCREEN_X, vmul(n, vdot(SCREEN_X, n)))
            if vlen(e1) < 1e-6: e1 = vsub(DEPTH, vmul(n, vdot(DEPTH, n)))
            e1 = vunit(e1)
            e2 = vcross(n, e1)
            on = [p for p in all_points if abs(vdot(n, vsub(p, p0))) < 1e-7 * (1 + vlen(p))]
            a_s, b_s = [vdot(vsub(p, p0), e1) for p in on], [vdot(vsub(p, p0), e2) for p in on]
            a0, a1, b0, b1 = min(a_s), max(a_s), min(b_s), max(b_s)
            big = max(a1 - a0, b1 - b0)
            m = big if big > 1e-6 else 1.0
            sa, sb = max(a1 - a0, 0.6 * m), max(b1 - b0, 0.6 * m)
            c = vadd(p0, vadd(vmul(e1, (a0 + a1) / 2), vmul(e2, (b0 + b1) / 2)))
            u, v = vmul(e1, 0.75 * sa), vmul(e2, 0.75 * sb)
        verts = [vsub(vsub(c, u), v), vsub(vadd(c, u), v), vadd(vadd(c, u), v), vadd(vsub(c, u), v)]
        out[pid] = {'verts': verts, 'name': pl.get('name'), 'fill': pl.get('fill') or 'LIGHT', 'nameAt': pl.get('nameAt') or 'CORNER', 'n': n, 'p0': p0, 'c': c, 'u': u, 'v': v}
    return out


def _clip_range(A, d, pl):
    """the range of s for which A + s d is inside the plane's parallelogram, or None"""
    n, c, u, v = pl['n'], pl['c'], pl['u'], pl['v']
    uv = vdot(vcross(u, v), n)
    w0 = vsub(A, c)
    lo, hi = -math.inf, math.inf
    for k0, k1 in ((vdot(vcross(w0, v), n) / uv, vdot(vcross(d, v), n) / uv), (vdot(vcross(u, w0), n) / uv, vdot(vcross(u, d), n) / uv)):
        if abs(k1) < 1e-12:
            if abs(k0) > 1 + 1e-9: return None
            continue
        s1, s2 = (-1 - k0) / k1, (1 - k0) / k1
        lo, hi = max(lo, min(s1, s2)), min(hi, max(s1, s2))
    return (lo, hi) if lo < hi - 1e-9 else None


def space_lines(space, pts, named, frames, lframes, planes):
    """line id -> {a, b: the two ends (3D), name, style}: a line through two points runs 35 percent of its length beyond them (kept inside a plane it lies in); the intersection of two planes runs the length of the parallelograms it is the common edge of, a little beyond"""
    out = {}
    every = dict(pts)
    every.update({k: v[2] for k, v in named.items() if k not in every})
    for ln in space.get('lines') or []:
        lid = ln['id']
        A, d = lframes[lid]
        anchors = [vdot(vsub(p, A), d) for p in every.values() if vlen(vcross(vsub(p, A), d)) < 1e-7 * (1 + vlen(p))]
        clips = []
        for pl in planes.values():
            if abs(vdot(pl['n'], d)) < 1e-9 and abs(vdot(pl['n'], vsub(A, pl['p0']))) < 1e-7 * (1 + vlen(A)):
                r = _clip_range(A, d, pl)
                if r: clips.append(r)
        if ln.get('intersection') is not None:
            both = (max(c[0] for c in clips), min(c[1] for c in clips)) if len(clips) >= 2 else None
            rng = both if both and both[0] < both[1] - 1e-9 else ((min(c[0] for c in clips), max(c[1] for c in clips)) if clips else None)
            if rng: lo, hi = rng
            elif len(anchors) >= 2: lo, hi = min(anchors), max(anchors)
            else: raise ValueError('SPACE_LINE_INVALID:' + lid)
            if anchors: lo, hi = min([lo] + anchors), max([hi] + anchors)
            m = 0.06 * (hi - lo)
            lo, hi = lo - m, hi + m
        else:
            lo, hi = min(anchors), max(anchors)
            a0, a1, w = lo, hi, 0.35 * (hi - lo)
            lo, hi = lo - w, hi + w
            if clips:
                r0, r1 = max(c[0] for c in clips), min(c[1] for c in clips)
                if r0 < r1 - 1e-9: lo, hi = min(max(lo, r0), a0), max(min(hi, r1), a1)
        out[lid] = {'a': vadd(A, vmul(d, lo)), 'b': vadd(A, vmul(d, hi)), 'name': ln.get('name'), 'style': ln.get('style') or 'SOLID', 'A': A, 'd': d}
    return out


def _plane_of_points(pts):
    """the depth-test frame of a planar polygon of 3D points (same shape as _plane_of)"""
    n = (0.0, 0.0, 0.0)
    for i in range(len(pts)): n = vadd(n, vcross(pts[i], pts[(i + 1) % len(pts)]))
    n = vunit(n)
    helper = (1.0, 0.0, 0.0) if abs(n[0]) < 0.9 else (0.0, 1.0, 0.0)
    e1 = vunit(vcross(n, helper))
    e2 = vcross(n, e1)
    flat = [(vdot(vsub(p, pts[0]), e1), vdot(vsub(p, pts[0]), e2)) for p in pts]
    return {'n': n, 'p0': pts[0], 'e1': e1, 'e2': e2, 'flat': flat}


def space_runs(hidden_at):
    """runs (t0, t1, hidden) of a segment: 160 samples, each change located by bisection"""
    n = 160
    flags = [hidden_at((k + 0.5) / n) for k in range(n)]
    cuts = [0.0]
    for k in range(1, n):
        if flags[k] != flags[k - 1]:
            lo, hi = (k - 0.5) / n, (k + 0.5) / n
            fl = flags[k - 1]
            for _ in range(42):
                mid = (lo + hi) / 2
                if hidden_at(mid) == fl: lo = mid
                else: hi = mid
            cuts.append((lo + hi) / 2)
    cuts.append(1.0)
    runs, state = [], flags[0]
    for c in range(len(cuts) - 1):
        runs.append((cuts[c], cuts[c + 1], state))
        state = not state
    return runs


def space_scale(plan, root, errors):
    """the scale of a figure made of a space alone: the fit of the point dots to the projected points (the declared scale when there are fewer than two)"""
    declared = float(root.get('data-scale') or 0)
    try: pts = space_places(plan['space'], {}, make_norm([], {}))[0]
    except ValueError as exc:
        errors.append(str(exc))
        return None
    pairs = []
    for e in root.iter(NS + 'circle'):
        if e.get('data-role') == 'space-point' and e.get('data-point') in pts:
            q = project(pts[e.get('data-point')])
            pairs.append(((q[0], -q[1]), (_num(e, 'cx'), _num(e, 'cy'))))
    # the scale the dots themselves show: the median over every pair of dots of (distance on the page / distance of the projected points), so one displaced dot does not drag it
    ests = []
    for i in range(len(pairs)):
        for j in range(i + 1, len(pairs)):
            (qa, sa), (qb, sb) = pairs[i], pairs[j]
            dq2 = (qa[0] - qb[0]) ** 2 + (qa[1] - qb[1]) ** 2
            if dq2 > 1e-12: ests.append(((sa[0] - sb[0]) * (qa[0] - qb[0]) + (sa[1] - sb[1]) * (qa[1] - qb[1])) / dq2)
    shown = _median(ests) if ests else None
    if declared and shown is not None and abs(shown - declared) > 0.012 * declared: errors.append('SOLID_DECLARED_SCALE_MISMATCH')
    return declared or shown


def _median(values):
    v = sorted(values)
    return v[len(v) // 2] if len(v) % 2 else (v[len(v) // 2 - 1] + v[len(v) // 2]) / 2


def audit_space(plan, ctx, named, norm, scale, solids):
    """G4b: the points, planes and segments of plan.space against the SVG; registers every point in `named` (name -> (space, px, 3D point))"""
    root, errors = ctx['root'], ctx['errors']
    space = plan.get('space')
    if space is None: return
    if not isinstance(space, dict) or set(space) - {'points', 'planes', 'lines', 'segments', 'curves', 'spheres'}:
        errors.append('SPACE_POINT_INVALID')
        return
    try:
        pts, flags, frames, lframes = space_places(space, named, norm)
        planes = space_planes(space, pts, named, frames, norm)
        lines = space_lines(space, pts, named, frames, lframes, planes)
    except ValueError as exc:
        errors.append(str(exc))
        return
    # one frame: the dots (and the ends of the segment pieces) give the translation by their median
    dots = {}
    for e in root.iter(NS + 'circle'):
        if e.get('data-role') == 'space-point': dots.setdefault(e.get('data-point'), []).append(e)
    pieces = {}
    for e in root.iter(NS + 'line'):
        if e.get('data-role') == 'space-segment': pieces.setdefault(e.get('data-edge') or '', []).append(e)
    line_els = {}
    for e in root.iter(NS + 'line'):
        if e.get('data-role') == 'space-line': line_els.setdefault(e.get('data-line') or '', []).append(e)
    plane_els = {}
    for e in root.iter(NS + 'polygon'):
        if e.get('data-role') == 'space-plane': plane_els.setdefault(e.get('data-plane'), []).append(e)
    pairs = []
    for ident, els in dots.items():
        if ident in pts and len(els) == 1: pairs.append((pts[ident], (_num(els[0], 'cx'), _num(els[0], 'cy'))))
    if not pairs:
        for key, els in pieces.items():
            a, b = split_edge(key)
            for e in els:
                if a in pts and abs(float(e.get('data-t0') or 0)) < 1e-9: pairs.append((pts[a], (_num(e, 'x1'), _num(e, 'y1'))))
                if b in pts and abs(float(e.get('data-t1') or 0) - 1) < 1e-9: pairs.append((pts[b], (_num(e, 'x2'), _num(e, 'y2'))))
    if not pairs:
        for pid, els in plane_els.items():
            if pid in planes and len(els) == 1:
                for p, q in zip(planes[pid]['verts'], _points(els[0].get('points'))): pairs.append((p, q))
    if not pairs:
        for lid, els in line_els.items():
            if lid in lines and len(els) >= 1:
                first = min(els, key=lambda e: float(e.get('data-t0') or 0))
                if abs(float(first.get('data-t0') or 0)) < 1e-9: pairs.append((lines[lid]['a'], (_num(first, 'x1'), _num(first, 'y1'))))
    if not pairs:
        errors.append('SPACE_FRAME_UNKNOWN')
        return
    tx = _median([xy[0] - scale * project(p)[0] for p, xy in pairs])
    ty = _median([xy[1] + scale * project(p)[1] for p, xy in pairs])

    def px(p):
        q = project(p)
        return (tx + scale * q[0], ty - scale * q[1])
    ctx['space_frame'] = (tx, ty, px)
    origin = [float(v) for v in (root.get('data-origin') or '').split()]
    # a space with solids reads the solids' own (side by side shifted) places: the frame is then the median alone; a space alone has the declared origin
    if not solids and len(origin) == 2 and math.hypot(origin[0] - tx, origin[1] - ty) > POS_TOL: errors.append('SPACE_ORIGIN_MISMATCH')
    for ident, p in pts.items(): named[ident] = ('space', px(p), p)
    # the dots: one on every point that shows one, in place
    want = sorted(i for i, f in flags.items() if not f['hideDot'])
    if sorted(dots) != want or any(len(v) != 1 for v in dots.values()): errors.append('SPACE_POINT_SET_MISMATCH')
    for ident, els in dots.items():
        if ident in pts and len(els) == 1:
            q = px(pts[ident])
            if math.hypot(_num(els[0], 'cx') - q[0], _num(els[0], 'cy') - q[1]) > POS_TOL: errors.append('SPACE_POINT_OFF:' + ident)
    ctx['space_names'] = [i for i, f in flags.items() if not f['hideName']]
    # the planes: one translucent parallelogram each, its four corners where the plan puts them, its tint as written
    audit_space_planes(planes, plane_els, ctx, px)
    audit_space_curves(space, pts, named, norm, ctx, px)
    audit_space_spheres(space, pts, named, norm, ctx, px, scale)
    # the depth test: every face of every polyhedron and every plane between a point and the viewer hides it
    occluders = []
    for solid in solids:
        if solid['cat'] == 'POLY': occluders.append((solid, {fi: _plane_of(solid, f) for fi, f in enumerate(solid['faces'])}))
    if planes: occluders.append((None, {pid: _plane_of_points(pl['verts']) for pid, pl in planes.items()}))
    audit_space_segments(space, ctx, named, norm, px, occluders, pieces)
    audit_space_lines(lines, line_els, ctx, px, occluders)
    ctx['space_occluders'] = occluders
    ctx['space_px'] = px


def audit_space_spheres(space, pts, named, norm, ctx, px, scale):
    root, errors=ctx['root'],ctx['errors']
    specs=space.get('spheres',[])
    if not isinstance(specs,list) or len(specs)>4: errors.append('SPACE_SPHERE_INVALID'); return
    circles={}
    for el in root.iter():
        if el.get('data-role')=='space-sphere': circles.setdefault(el.get('data-sphere'),[]).append(el)
    ids=set()
    for spec in specs:
        try:
            if not isinstance(spec,dict) or set(spec)-{'id','center','radius'}: raise ValueError()
            ident=spec.get('id'); key=spec.get('center')
            if not isinstance(ident,str) or not SPACE_ID.fullmatch(ident) or ident in ids or not isinstance(key,str): raise ValueError()
            ids.add(ident); key=norm(key,'SPACE_SPHERE_INVALID') if '#' in key else key
            center=pts[key] if key in pts else named[key][2]
            radius=space_number(spec.get('radius'))
            if radius<=0: raise ValueError()
            els=circles.get(ident,[])
            if len(els)!=1 or els[0].tag!=NS+'circle': errors.append('SPACE_SPHERE_MISMATCH:'+ident); continue
            el=els[0]; q=px(center)
            if math.hypot(_num(el,'cx')-q[0],_num(el,'cy')-q[1])>POS_TOL or abs(_num(el,'r')-scale*radius)>POS_TOL or el.get('stroke')!='#111' or el.get('stroke-width')!='1.6' or el.get('fill')!='none' or _dashed(el): errors.append('SPACE_SPHERE_MISMATCH:'+ident)
        except (ValueError,KeyError,TypeError): errors.append('SPACE_SPHERE_INVALID')
    if set(circles)-ids: errors.append('SPACE_SPHERE_UNDECLARED')


def audit_space_curves(space, pts, named, norm, ctx, px):
    """Recompute every quarter-turn sample from the plan and compare actual SVG geometry."""
    root, errors = ctx['root'], ctx['errors']
    specs = space.get('curves', [])
    if not isinstance(specs, list) or len(specs) > 16:
        errors.append('SPACE_CURVE_INVALID'); return
    curves, fills = {}, {}
    for el in root.iter():
        if el.get('data-role') == 'space-curve': curves.setdefault(el.get('data-curve'), []).append(el)
        if el.get('data-role') == 'space-curve-fill': fills.setdefault(el.get('data-curve'), []).append(el)
    ids = set()
    for spec in specs:
        try:
            if not isinstance(spec, dict) or set(spec)-{'id','center','u','v','from','to','style','fill'}: raise ValueError()
            ident=spec.get('id')
            if not isinstance(ident,str) or not SPACE_ID.fullmatch(ident) or ident in ids: raise ValueError()
            ids.add(ident)
            key=spec.get('center')
            if not isinstance(key,str): raise ValueError()
            key=norm(key,'SPACE_CURVE_INVALID') if '#' in key else key
            center=pts.get(key) if key in pts else named[key][2]
            u,v=space_vector(spec.get('u'),'SPACE_CURVE_INVALID'),space_vector(spec.get('v'),'SPACE_CURVE_INVALID')
            pu,pv=project(u),project(v)
            if vlen(vcross(u,v))<1e-9 or abs(pu[0]*pv[1]-pu[1]*pv[0])<1e-9: raise ValueError()
            start,end=spec.get('from',0),spec.get('to',4)
            style,fill=spec.get('style','SOLID'),spec.get('fill')
            if type(start) is not int or type(end) is not int or not 0<=start<end<=4 or style not in ('SOLID','DASHED') or (fill is not None and (fill not in ('LIGHT','MEDIUM') or (start,end)!=(0,4))): raise ValueError()
            expected=[]
            for i in range((end-start)*32+1):
                t=(start+i/32)*math.pi/2
                expected.append(px(vadd(center,vadd(vmul(u,math.cos(t)),vmul(v,math.sin(t))))))
            def check(el):
                actual=_points(el.get('points'))
                return len(actual)==len(expected) and all(math.hypot(a[0]-b[0],a[1]-b[1])<=POS_TOL for a,b in zip(actual,expected))
            els=curves.get(ident,[])
            if len(els)!=1 or els[0].tag != NS+'polyline' or not check(els[0]): errors.append('SPACE_CURVE_GEOMETRY_MISMATCH:'+ident)
            else:
                _stroke_ok(els[0],style=='DASHED',errors,'curve-'+ident)
                if els[0].get('stroke')!='#111' or els[0].get('stroke-width')!='1.6' or els[0].get('fill')!='none': errors.append('SPACE_CURVE_STYLE_MISMATCH:'+ident)
            fs=fills.get(ident,[])
            if fill is not None:
                if len(fs)!=1 or fs[0].tag!=NS+'polygon' or not check(fs[0]) or fs[0].get('data-fill')!=fill or fs[0].get('fill')!='#7fa6e8' or fs[0].get('fill-opacity')!=('0.32' if fill=='LIGHT' else '0.55') or fs[0].get('stroke')!='none': errors.append('SPACE_CURVE_FILL_MISMATCH:'+ident)
            elif fs: errors.append('SPACE_CURVE_FILL_UNDECLARED:'+ident)
        except (ValueError,KeyError,TypeError):
            errors.append('SPACE_CURVE_INVALID')
    if set(curves)-ids or set(fills)-ids: errors.append('SPACE_CURVE_UNDECLARED')


def audit_space_planes(planes, plane_els, ctx, px):
    errors = ctx['errors']
    if sorted(plane_els) != sorted(planes) or any(len(v) != 1 for v in plane_els.values()): errors.append('SPACE_PLANE_SET_MISMATCH')
    for pid, pl in planes.items():
        els = plane_els.get(pid) or []
        if len(els) != 1: continue
        el = els[0]
        want = [px(v) for v in pl['verts']]
        got = _points(el.get('points'))
        if len(got) != 4 or any(math.hypot(a[0] - b[0], a[1] - b[1]) > POS_TOL for a, b in zip(got, want)): errors.append('SPACE_PLANE_CORNER_OFF:' + pid)
        # the corners are really in one plane with the normal of the points that define it, and form a parallelogram of area
        verts = pl['verts']
        if any(abs(vdot(pl['n'], vsub(v, verts[0]))) > 1e-6 for v in verts) or vlen(vsub(vadd(verts[0], verts[2]), vadd(verts[1], verts[3]))) > 1e-6: errors.append('SPACE_PLANE_NOT_PLANAR:' + pid)
        color, opacity = BASE_FILL_STYLE[pl['fill']]
        if el.get('data-fill') != pl['fill'] or el.get('fill') != color or abs(float(el.get('fill-opacity') or 0) - opacity) > 1e-9: errors.append('SPACE_PLANE_FILL_MISMATCH:' + pid)
        for k in range(4): ctx['segments'].append((want[k], want[(k + 1) % 4]))
        # its name: the label of the plan's name, wholly inside the parallelogram
        label = next((g for g in ctx['labels'] if g.get('id') == 'plane-name-' + pid), None)
        if pl['name'] is None:
            if label is not None: errors.append('SPACE_PLANE_NAME_NOT_IN_PLAN:' + pid)
            continue
        box = ctx['boxes'].get('plane-name-' + pid)
        if label is None or box is None:
            errors.append('SPACE_PLANE_NAME_MISSING:' + pid)
            continue
        if label.get('data-tex') != pl['name'] or label.get('data-space-of') != pid: errors.append('SPACE_PLANE_NAME_MISMATCH:' + pid)
        corners = [(box[0], box[1]), (box[0] + box[2], box[1]), (box[0] + box[2], box[1] + box[3]), (box[0], box[1] + box[3])]
        if not all(_winding_inside(want, c) for c in corners): errors.append('SPACE_PLANE_NAME_OUTSIDE:' + pid)
    expected = {'plane-name-' + pid for pid, pl in planes.items() if pl['name'] is not None}
    for g in ctx['labels']:
        if g.get('data-label-role') == 'plane-name' and g.get('id') not in expected: errors.append('SPACE_PLANE_NAME_UNEXPECTED:' + str(g.get('id')))


def audit_space_segments(space, ctx, named, norm, px, occluders, pieces):
    errors = ctx['errors']
    specs = space.get('segments') or []
    if not isinstance(specs, list) or len(specs) > 16:
        errors.append('SPACE_SEGMENT_INVALID')
        return
    expected = {}
    for s_ in specs:
        try:
            if not isinstance(s_, dict) or set(s_) - {'from', 'to', 'style', 'role'}: raise ValueError('SPACE_SEGMENT_INVALID')
            a, b = norm(s_.get('from'), 'SPACE_SEGMENT_INVALID'), norm(s_.get('to'), 'SPACE_SEGMENT_INVALID')
        except ValueError as exc:
            errors.append(str(exc))
            return
        style, role = s_.get('style') or 'SOLID', s_.get('role') or 'REF'
        if a == b or style not in ('SOLID', 'DASHED', 'AUTO') or role not in ('ACCENT', 'REF') or join_keys([a, b]) in expected: errors.append('SPACE_SEGMENT_INVALID')
        expected[join_keys([a, b])] = (a, b, style, role)
    if sorted(pieces) != sorted(expected): errors.append('SPACE_SEGMENT_SET_MISMATCH')
    for key, (a, b, style, role) in expected.items():
        if a not in named or b not in named: continue
        audit_runs(key, pieces.get(key, []), named[a][2], named[b][2], style, ('#c0392b' if role == 'ACCENT' else '#111', role), px, occluders, ctx, 'SEGMENT')


def audit_runs(key, els, A, B, style, look, px, occluders, ctx, kind):
    """the pieces of one drawn segment or line from A to B: where the depth test changes, each piece's ends on the projected segment, dashed where hidden, the stroke as written"""
    errors = ctx['errors']
    els = sorted(els, key=lambda e: float(e.get('data-t0') or 0))
    if not els: return
    pa, pb = px(A), px(B)
    if style == 'AUTO':
        def hidden_at(t):
            P = vadd(A, vmul(vsub(B, A), t))
            return any(hidden_by_faces(solid, planes, P, set()) for solid, planes in occluders)
        runs = space_runs(hidden_at)
    else: runs = [(0.0, 1.0, style == 'DASHED')]
    runs = [r for r in runs if math.hypot((r[1] - r[0]) * (pb[0] - pa[0]), (r[1] - r[0]) * (pb[1] - pa[1])) >= 0.4]
    if len(runs) != len(els):
        errors.append('SPACE_%s_RUNS_MISMATCH:%s' % (kind, key))
        return
    for (t0, t1, hid), e in zip(runs, els):
        d0, d1 = float(e.get('data-t0') or 0), float(e.get('data-t1') or 0)
        if abs(d0 - t0) > 1.5e-3 or abs(d1 - t1) > 1.5e-3: errors.append('SPACE_%s_RUN_BOUNDARY:%s' % (kind, key))
        for (x, y), t in (((_num(e, 'x1'), _num(e, 'y1')), d0), ((_num(e, 'x2'), _num(e, 'y2')), d1)):
            if math.hypot(x - (pa[0] + (pb[0] - pa[0]) * t), y - (pa[1] + (pb[1] - pa[1]) * t)) > POS_TOL: errors.append('SPACE_%s_ENDPOINT_OFF:%s' % (kind, key))
        _stroke_ok(e, hid, errors, 'space-%s-%s' % (kind.lower(), key))
        if e.get('data-style') != style or e.get('stroke') != look[0] or (len(look) > 1 and e.get('data-accent') != look[1]): errors.append('SPACE_%s_STYLE_MISMATCH:%s' % (kind, key))
    ctx['segments'].extend(((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2'))) for e in els)


def audit_space_lines(lines, line_els, ctx, px, occluders):
    """G4b-3: each line of plan.space is drawn from its end a to its end b (found by the observer from the plan alone), through its points, with its one-letter name near an end"""
    errors = ctx['errors']
    if sorted(line_els) != sorted(lines): errors.append('SPACE_LINE_SET_MISMATCH')
    for lid, ln in lines.items():
        audit_runs(lid, line_els.get(lid, []), ln['a'], ln['b'], ln['style'], ('#111',), px, occluders, ctx, 'LINE')
        label = next((g for g in ctx['labels'] if g.get('id') == 'line-name-' + lid), None)
        if ln['name'] is None:
            if label is not None: errors.append('SPACE_LINE_NAME_NOT_IN_PLAN:' + lid)
            continue
        box = ctx['boxes'].get('line-name-' + lid)
        if label is None or box is None:
            errors.append('SPACE_LINE_NAME_MISSING:' + lid)
            continue
        if label.get('data-tex') != ln['name'] or label.get('data-space-of') != lid: errors.append('SPACE_LINE_NAME_MISMATCH:' + lid)
        a, b = px(ln['a']), px(ln['b'])
        if g_leader_free(ctx, label, box, a, b): errors.append('SPACE_LINE_NAME_FAR:' + lid)
    expected = {'line-name-' + lid for lid, ln in lines.items() if ln['name'] is not None}
    for g in ctx['labels']:
        if g.get('data-label-role') == 'line-name' and g.get('id') not in expected: errors.append('SPACE_LINE_NAME_UNEXPECTED:' + str(g.get('id')))


def g_leader_free(ctx, label, box, a, b):
    """True when a line's name stands too far from its line: more than 40 px (a name with a leader: the leader has to end on the line)"""
    leader = next((e for e in ctx['root'].iter(NS + 'line') if e.get('data-role') == 'leader' and e.get('data-label') == label.get('id')), None)
    if leader is not None: return _seg_dist((_num(leader, 'x2'), _num(leader, 'y2')), a, b) > 1.5
    return _box_seg_dist(box, a, b) > 40


def expanded_solid_specs(plan):
    """the plan's solids with an id each (by their place in the plan), the balls of a cylinder (stack:{count,radius} or inside:[{kind,radius,centerZ?}]) turned into nested spheres s1b1, s1b2, ...
    (a ball without centerZ rests on the ball before it, the first on the bottom). Written here from the grammar alone."""
    out = []
    for i, spec in enumerate(plan.get('solids') or []):
        ident = spec.get('id') or 's%d' % (i + 1)
        stack, inside = spec.get('stack'), spec.get('inside')
        if stack is None and not isinstance(inside, list):
            out.append({**spec, 'id': ident})
            continue
        if spec.get('kind') != 'CYLINDER' or (stack is not None and isinstance(inside, list)): raise ValueError('SOLID_BALLS_INVALID')
        host = {k: v for k, v in spec.items() if k not in ('stack', 'inside')}
        out.append({**host, 'id': ident})
        if stack is not None:
            layers = stack.get('layers')
            if layers is not None:
                # rows of equal touching balls along the screen's horizontal, centred on the axis; each row rests on the one below
                if stack.get('count') is not None or not isinstance(layers, list) or not 1 <= len(layers) <= MAX_BALLS or any(not isinstance(n, int) or isinstance(n, bool) or not 1 <= n <= MAX_BALLS for n in layers): raise ValueError('SOLID_BALLS_INVALID')
                if not 2 <= sum(layers) <= MAX_BALLS: raise ValueError('SOLID_BALLS_INVALID')
                rr = float(stack.get('radius'))
                balls = [{'kind': 'SPHERE', 'radius': rr, 'at': {'x': round((i - (n - 1) / 2) * 2 * rr, 6), 'y': 0.0}} for n in layers for i in range(n)]
            else:
                count = stack.get('count')
                if not isinstance(count, int) or not 2 <= count <= MAX_BALLS: raise ValueError('SOLID_BALLS_INVALID')
                balls = [{'kind': 'SPHERE', 'radius': stack.get('radius')} for _ in range(count)]
        else:
            if not 1 <= len(inside) <= MAX_BALLS: raise ValueError('SOLID_BALLS_INVALID')
            balls = inside
        top = 0.0
        falling = any(isinstance(b, dict) and b.get('at') is not None for b in balls)   # a ball off the axis: balls without a height fall onto the floor or the balls placed before
        placed = []
        for k, ball in enumerate(balls):
            if ball.get('kind') != 'SPHERE': raise ValueError('SOLID_BALLS_INVALID')
            radius = float(ball['radius'])
            at = ball.get('at')
            if at is not None:
                if not isinstance(at, dict) or set(at) - {'x', 'y', 'z'}: raise ValueError('SOLID_BALLS_INVALID')
                if at.get('z') is not None and ball.get('centerZ') is not None: raise ValueError('SOLID_BALLS_INVALID')
            ax, ay = (float(at.get('x') or 0.0), float(at.get('y') or 0.0)) if at else (0.0, 0.0)
            height = ball.get('centerZ') if ball.get('centerZ') is not None else (at.get('z') if at and at.get('z') is not None else None)
            if height is None:
                if falling:
                    height = radius
                    for bx, by, bz, br in placed:
                        d = math.hypot(ax - bx, ay - by)
                        if d < radius + br: height = max(height, bz + math.sqrt((radius + br) ** 2 - d * d))
                    height = round(height, 6)
                else: height = round(top + radius, 6)
            centre = float(height)
            placed.append((ax, ay, centre, radius))
            entry = {'kind': 'SPHERE', 'radius': radius, 'centerZ': centre, 'inside': ident, 'id': '%sb%d' % (ident, k + 1)}
            if at is not None: entry['at'] = {'x': round(ax, 6), 'y': round(ay, 6)}
            out.append(entry)
            top = centre + radius
    return out


def solids_with_ids(plan):
    return expanded_solid_specs(plan)


# --- counting numbers: 1, 2, ... beside the vertices and circled numbers beside the edge midpoints -------------------------------------------------------
COUNT_ROLES = ('count-vertex', 'count-edge')
COUNT_MARGIN = 2.0   # px: a counting number is nearer to its own target than to any other by at least this
COUNT_FAR = 48.0     # px: a counting number's centre is never farther than this from its own target
COUNT_EDGE_MARGIN = 4.0   # px: with count.near "EDGE" an edge number's box is nearer to its own edge (the whole segment) than to any other counted edge by at least this
CIRCLED = [chr(0x2460 + k) for k in range(20)]


def count_order(solid):
    """the edges (vertex index pairs) in counting order: around the base ring (edge i joins vertices i and i+1, the closing edge last), then the side
    edges by their base vertex, then around the top ring"""
    if solid['kind'] == 'REGULAR_POLYHEDRON': return poly_edges(solid)
    n = _ring_size(solid)

    def slot(e):
        a, b = e
        if a < n and b < n: return (0, a if b == a + 1 else b)
        if solid['kind'] == 'BIPYRAMID': return (1, a) if b == n else (2, a)
        if a >= n and b >= n: return (2, a - n if b == a + 1 else b - n)
        return (1, a)
    return sorted(poly_edges(solid), key=slot)


def audit_counts(solid, flags, px, ctx):
    """every vertex / edge of a solid that asked for counting numbers has exactly one number 1..N, written as such, nearest to its own target"""
    errors, boxes = ctx['errors'], ctx['boxes']
    sid = solid['id']
    mine_all = [g for g in ctx['labels'] if g.get('data-solid') == sid and g.get('data-label-role') in COUNT_ROLES]
    for role, want in (('count-vertex', bool(flags.get('vertices'))), ('count-edge', bool(flags.get('edges')))):
        mine = [g for g in mine_all if g.get('data-label-role') == role]
        if not want:
            if mine: errors.append('SOLID_COUNT_LABEL_UNEXPECTED:%s:%s' % (sid, role))
            continue
        if role == 'count-vertex':
            targets = [px(p) for _, p in solid['verts']]
            texts, attr = [str(k + 1) for k in range(len(targets))], 'data-tex'
            if any(name for name, _ in solid['verts']): errors.append('SOLID_COUNT_NAMES_CONFLICT:' + sid)
        else:
            order = count_order(solid)
            targets = [px(vmul(vadd(solid['verts'][a][1], solid['verts'][b][1]), 0.5)) for a, b in order]
            texts, attr = [CIRCLED[k] if k < len(CIRCLED) else '?' for k in range(len(targets))], 'data-text'
        numbers = []
        for g in mine:
            try: numbers.append(int(g.get('data-count-n')))
            except (TypeError, ValueError): errors.append('SOLID_COUNT_LABEL_UNREADABLE:' + str(g.get('id')))
        if sorted(numbers) != list(range(1, len(targets) + 1)): errors.append('SOLID_COUNT_NUMBERS_NOT_COMPLETE:%s:%s:%s' % (sid, role, sorted(numbers)[:24]))
        for g in mine:
            lid = str(g.get('id'))
            try: n = int(g.get('data-count-n'))
            except (TypeError, ValueError): continue
            box = boxes.get(g.get('id'))
            if not 1 <= n <= len(targets) or box is None: continue
            if g.get(attr) != texts[n - 1] or g.get('data-value') != str(n) or g.get('data-count') != ('vertex' if role == 'count-vertex' else 'edge'): errors.append('SOLID_COUNT_TEXT_MISMATCH:' + lid)
            cx, cy = box[0] + box[2] / 2, box[1] + box[3] / 2
            own = math.hypot(cx - targets[n - 1][0], cy - targets[n - 1][1])
            if own > COUNT_FAR: errors.append('SOLID_COUNT_LABEL_FAR:' + lid)
            if any(own + COUNT_MARGIN >= math.hypot(cx - t[0], cy - t[1]) for k, t in enumerate(targets) if k != n - 1): errors.append('SOLID_COUNT_LABEL_CONFUSED:' + lid)
            if role == 'count-vertex' and _box_seg_dist(box, targets[n - 1], targets[n - 1]) < 1.5: errors.append('SOLID_COUNT_ON_VERTEX:' + lid)
            if role == 'count-edge' and flags.get('near') == 'EDGE':
                segs = [(px(solid['verts'][a][1]), px(solid['verts'][b][1])) for a, b in order]
                d_own = _box_seg_dist(box, *segs[n - 1])
                if any(d_own + COUNT_EDGE_MARGIN > _box_seg_dist(box, *s_) for k, s_ in enumerate(segs) if k != n - 1): errors.append('SOLID_COUNT_LABEL_NEARER_TO_OTHER_EDGE:' + lid)


HIGHLIGHT_FILLS = ('LIGHT', 'MEDIUM', 'WARM', 'GREEN', 'ROSE', 'VIOLET')
SYMBOLIC = re.compile(r'^[A-Za-z0-9_\\{}^+\-=.() ]{1,24}$')   # a plain-ASCII symbol (such as (3)) is TeX, whatever FACE_SYMBOL says
# a face symbol of a net (net.faceLabels text): a circled number, a circled Hangul letter, one Hangul syllable or jamo, or a number / syllable / jamo in parentheses
FACE_SYMBOL = re.compile(r'^(?:[\u2460-\u2473\u3260-\u327B\u3131-\u314E\uac00-\ud7a3]|\((?:[1-9]\d?|[\u3131-\u314E\uac00-\ud7a3])\))$')


def face_names(solid):
    """the names of a polyhedron's faces, in the order of its face list: bottom, (top,) side0, side1, ... (side i stands on the i-th edge of the base)"""
    if solid['kind'] == 'REGULAR_POLYHEDRON': return ['f%d' % i for i in range(len(solid['faces']))]
    n = _ring_size(solid)
    if solid['kind'] == 'BIPYRAMID': return ['top%d' % i for i in range(n)] + ['bottom%d' % i for i in range(n)]
    return (['bottom'] if solid['kind'] == 'PYRAMID' else ['bottom', 'top']) + ['side%d' % i for i in range(n)]


def hl_fill(entry):
    """the tint a solid highlight names: LIGHT unless written, BLUE being the palette name of LIGHT"""
    fill = entry.get('fill') or 'LIGHT'
    return 'LIGHT' if fill == 'BLUE' else fill


def check_face_highlights(highlights, solids, frames, scale, root, errors):
    """a highlight written as {face: "side2"} shades exactly the drawn polygon of that face of that polyhedron, in the tint the plan names"""
    polys = [x for x in solids if x['cat'] == 'POLY']
    want = {}
    for h in highlights:
        if h.get('face') is None: continue
        owner = next((x for x in polys if x['id'] == h.get('solid')), None) if h.get('solid') is not None else (polys[0] if len(polys) == 1 else None)
        if owner is None or owner.get('cut'): raise ValueError('SOLID_HIGHLIGHT_INVALID')
        if hl_fill(h) not in HIGHLIGHT_FILLS: raise ValueError('SOLID_HIGHLIGHT_FILL_INVALID')
        want[(owner['id'], h['face'])] = hl_fill(h)
    drawn = {}
    for el in root.iter(NS + 'polygon'):
        if el.get('data-role') == 'highlight-face' and el.get('data-face') is not None:
            key = (el.get('data-solid'), el.get('data-face'))
            if key in drawn: errors.append('SOLID_HIGHLIGHT_FACE_SET_MISMATCH')
            drawn[key] = el
    if set(drawn) != set(want): errors.append('SOLID_HIGHLIGHT_FACE_SET_MISMATCH')
    for (sid, face), fill in want.items():
        el = drawn.get((sid, face))
        if el is None: continue
        solid = next(x for x in polys if x['id'] == sid)
        names = face_names(solid)
        if face not in names:
            errors.append('SOLID_HIGHLIGHT_FACE_UNKNOWN:' + face)
            continue
        if sid not in frames: continue
        Tx, Ty = frames[sid]

        def px(p):
            q = project(p)
            return (Tx + scale * q[0], Ty - scale * q[1])
        cycle = solid['faces'][names.index(face)]
        expected = [px(solid['verts'][i][1]) for i in cycle]
        pts = _points(el.get('points'))
        n = len(expected)
        ok = len(pts) == n and any(all(math.hypot(pts[i][0] - expected[(d * i + k) % n][0], pts[i][1] - expected[(d * i + k) % n][1]) <= POS_TOL for i in range(n)) for d in (1, -1) for k in range(n))
        if not ok: errors.append('SOLID_HIGHLIGHT_FACE_VERTEX_OFF:' + face)
        if (el.get('data-fill') or 'LIGHT') != fill: errors.append('SOLID_HIGHLIGHT_FILL_MISMATCH:' + face)


def check_poly_bore(solid, root, px, scale, errors, segments):
    """the hole through a prism: its rim on the top face is a whole ellipse, its rim on the bottom face is seen only where the line of sight to it leaves the top face inside the hole (decided here
    from the geometry, not from the producer), and its two generators at the screen's extreme sides are dashed"""
    sid, h = solid['id'], solid['height']
    rb, cx0, cy0 = solid['bore']['radius'], solid['bore']['cx'], solid['bore']['cy']
    sinp = math.sin(PITCH)
    arcs = [(e, _parse_arc(e.get('d'))) for e in root.iter(NS + 'path') if e.get('data-solid') == sid and e.get('data-role') == 'ellipse-arc']
    spans = {}
    halves = {'boreTop': []}
    for e, (x0, y0, rx, ry, large, sweep, x1, y1) in arcs:
        cname = e.get('data-circle')
        if cname not in ('boreTop', 'boreBottom'):
            errors.append('SOLID_ELLIPSE_ROLE_UNKNOWN:' + str(cname))
            continue
        z = h if cname == 'boreTop' else 0.0
        cx, cy = px((cx0, cy0, z))
        if abs(rx - scale * rb) > POS_TOL or abs(ry - scale * rb * sinp) > POS_TOL: errors.append('SOLID_ELLIPSE_AXES_MISMATCH:%s:%s' % (sid, cname))
        for (x, y) in ((x0, y0), (x1, y1)):
            f = ((x - cx) / (scale * rb)) ** 2 + ((y - cy) / (scale * rb * sinp)) ** 2
            if abs(f - 1) > 0.02: errors.append('SOLID_ELLIPSE_ENDPOINT_OFF:%s:%s' % (sid, cname))
        u0 = math.atan2(-(y0 - cy) / (scale * rb * sinp), (x0 - cx) / (scale * rb))
        u1 = math.atan2(-(y1 - cy) / (scale * rb * sinp), (x1 - cx) / (scale * rb))
        span = (u1 - u0) % (2 * math.pi)
        if sweep != 0: span = -((u0 - u1) % (2 * math.pi))
        if abs(abs(span) - math.pi) > 1e-3 and (abs(span) > math.pi) != bool(large): errors.append('SOLID_ARC_FLAGS_INCONSISTENT:' + e.get('id'))
        for k in range(24):
            segments.append(((cx + scale * rb * math.cos(u0 + span * k / 24), cy - scale * rb * sinp * math.sin(u0 + span * k / 24)), (cx + scale * rb * math.cos(u0 + span * (k + 1) / 24), cy - scale * rb * sinp * math.sin(u0 + span * (k + 1) / 24))))
        spans[cname] = spans.get(cname, 0.0) + abs(span)
        votes = 0
        for k in range(7):
            u = u0 + span * (k + 0.5) / 7
            t = u + YAW
            if cname == 'boreTop': continue
            # the bottom rim point P is seen when the ray toward the viewer leaves the top plane inside the hole's disk
            P = (cx0 + rb * math.cos(t), cy0 + rb * math.sin(t))
            s = h / VIEW[2]
            if math.hypot(P[0] + VIEW[0] * s - cx0, P[1] + VIEW[1] * s - cy0) >= rb: votes += 1   # hidden
        _stroke_ok(e, votes >= 4, errors, e.get('id'))
        if votes not in (0, 7): errors.append('SOLID_ARC_STRADDLES_VISIBILITY:' + e.get('id'))
        if cname == 'boreTop': halves['boreTop'].append(e.get('data-half'))
    for cname in ('boreTop', 'boreBottom'):
        if abs(spans.get(cname, 0.0) - 2 * math.pi) > 0.02: errors.append('SOLID_BORE_RIM_INCOMPLETE:%s:%s' % (sid, cname))
    if sorted(halves['boreTop']) != ['BACK', 'FRONT']: errors.append('SOLID_BORE_RIM_INCOMPLETE:%s:boreTop' % sid)
    edges = [e for e in root.iter(NS + 'line') if e.get('data-solid') == sid and e.get('data-role') == 'bore-edge']
    if len(edges) != 2: errors.append('SOLID_BORE_EDGE_COUNT:' + sid)
    (bx, by), (tx, ty) = px((cx0, cy0, 0.0)), px((cx0, cy0, h))
    for sgn in (-1.0, 1.0):
        want = ((bx + sgn * scale * rb, by), (tx + sgn * scale * rb, ty))
        found = False
        for e in edges:
            got = ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')))
            if all(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) <= POS_TOL for i in (0, 1)) or all(math.hypot(got[i][0] - want[1 - i][0], got[i][1] - want[1 - i][1]) <= POS_TOL for i in (0, 1)):
                found = True
                _stroke_ok(e, True, errors, e.get('id'))
        if not found: errors.append('SOLID_BORE_EDGE_MISSING:%s:%s' % (sid, 'LEFT' if sgn < 0 else 'RIGHT'))


def check_poly_edges(solid, root, px, scale, errors):
    sid = solid['id']
    pieces = {}
    for e in root.iter(NS + 'line'):
        if e.get('data-role') == 'edge' and e.get('data-solid') == sid:
            pieces.setdefault(e.get('data-edge'), []).append(e)
    planes = {i: _plane_of(solid, f) for i, f in enumerate(solid['faces'])}
    model_edges = poly_edges(solid)
    expected_names = set()
    for a, b in model_edges:
        name = vname(solid, a) + vname(solid, b)
        expected_names.add(name)
        els = pieces.get(name)
        if not els:
            errors.append('SOLID_EDGE_MISSING:' + name)
            continue
        A, B = solid['verts'][a][1], solid['verts'][b][1]
        PA, PB = px(A), px(B)
        L = math.hypot(PB[0] - PA[0], PB[1] - PA[1])
        dirv = ((PB[0] - PA[0]) / L, (PB[1] - PA[1]) / L) if L > 0 else (1.0, 0.0)
        skip = edge_skip(solid, a, b)
        runs = []
        for e in els:
            p0, p1 = (_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2'))
            t0 = ((p0[0] - PA[0]) * dirv[0] + (p0[1] - PA[1]) * dirv[1]) / L if L else 0.0
            t1 = ((p1[0] - PA[0]) * dirv[0] + (p1[1] - PA[1]) * dirv[1]) / L if L else 0.0
            off = max(abs((p0[0] - PA[0]) * dirv[1] - (p0[1] - PA[1]) * dirv[0]), abs((p1[0] - PA[0]) * dirv[1] - (p1[1] - PA[1]) * dirv[0]))
            if off > POS_TOL: errors.append('SOLID_EDGE_OFF_LINE:' + name)
            lo, hi = min(t0, t1), max(t0, t1)
            runs.append((lo, hi, _dashed(e), e))
            # five interior samples of this piece against the depth test
            hidden_votes = 0
            for k in range(5):
                t = lo + (hi - lo) * (k + 0.5) / 5
                if hidden_by_faces(solid, planes, vadd(A, vmul(vsub(B, A), min(1.0, max(0.0, t)))), skip): hidden_votes += 1
            expect_dashed = hidden_votes >= 3
            if hidden_votes not in (0, 5) and (hi - lo) * L > 1.5: errors.append('SOLID_EDGE_PIECE_STRADDLES_VISIBILITY:' + name)
            _stroke_ok(e, expect_dashed, errors, name)
        runs.sort(key=lambda r: r[0])
        if abs(runs[0][0]) * L > POS_TOL or abs(runs[-1][1] - 1) * L > POS_TOL or any((runs[k + 1][0] - runs[k][1]) * L > POS_TOL or (runs[k][1] - runs[k + 1][0]) * L > POS_TOL for k in range(len(runs) - 1)):
            errors.append('SOLID_EDGE_NOT_COVERED_EXACTLY:' + name)
        # hidden length from a fine independent sampling versus the drawn dashed length
        N = 400
        want_hidden = sum(1 for k in range(N) if hidden_by_faces(solid, planes, vadd(A, vmul(vsub(B, A), (k + 0.5) / N)), skip)) / N * L
        drawn_hidden = sum((r[1] - r[0]) * L for r in runs if r[2])
        if abs(want_hidden - drawn_hidden) > max(2.0, 0.02 * L): errors.append('SOLID_EDGE_BREAK_MISMATCH:%s:%.1f:%.1f' % (name, want_hidden, drawn_hidden))
    extra = set(pieces) - expected_names
    if extra: errors.append('SOLID_EDGE_UNKNOWN:' + ','.join(sorted(extra))[:40])


def _round_frame(solid, root, errors):
    """Scale and translation of a round solid from its own curves: the widest circle's horizontal extreme points give the scale (x extent = 2r),
    its centre gives the translation; every other curve is then checked against that frame."""
    sid = solid['id']
    if solid.get('cut'): return _cut_frame(solid, root, errors)
    arcs = [(e, _parse_arc(e.get('d'))) for e in root.iter(NS + 'path') if e.get('data-solid') == sid]
    if solid['cat'] == 'SPHERE':
        outline = [a for e, a in arcs if e.get('data-role') == 'sphere-outline']
        if not outline:
            errors.append('SOLID_NO_CURVES:' + sid)
            return None, None
        xs = [v for a in outline for v in (a[0], a[6])]
        S = (max(xs) - min(xs)) / (2 * solid['r0'])
        cx, cy = (max(xs) + min(xs)) / 2, outline[0][1]
        q = project((solid['hx'], solid['hy'], solid['lift'] + solid['cz']))
        return S, (cx - S * q[0], cy + S * q[1])
    places = {'bottom': (0.0, solid['r0']), 'top': (solid['height'], solid['r1']), 'equator': (solid['r0'], solid['r0'])}
    fronts = []
    for e, a in arcs:
        name = e.get('data-circle')
        if e.get('data-half') != 'FRONT' or name not in places:
            continue
        z, rad = places[name]
        if rad > 0:
            fronts.append((a, z, rad))
    if not fronts:
        errors.append('SOLID_BASE_ARC_MISSING:' + sid)
        return None, None
    a, zc, rad = max(fronts, key=lambda item: item[0][2])
    x0, y0, rx, ry, large, sweep, x1, y1 = a
    S = rx / rad
    # the front arc's endpoints are the ellipse's horizontal extremes (or symmetric about the vertical axis): their mean is the centre x
    cx = (x0 + x1) / 2
    dy = ry * math.sqrt(max(0.0, 1 - min(1.0, ((x0 - cx) / rx) ** 2))) if rx else 0.0
    cy = y0 + dy
    q = project((0.0, 0.0, solid['lift'] + zc))
    return S, (cx - S * q[0], cy + S * q[1])


def check_round(solid, root, px, scale, errors, segments, section=None, chain=None, plan_dims=None):
    sid = solid['id']
    chain = chain or [solid]
    lift = solid['lift']
    if solid.get('cut'):
        check_cut_sphere(solid, root, px, scale, errors, segments, plan_dims)
        return
    arcs = [(e, _parse_arc(e.get('d'))) for e in root.iter(NS + 'path') if e.get('data-solid') == sid]
    lines = [e for e in root.iter(NS + 'line') if e.get('data-solid') == sid and e.get('data-role') == 'silhouette']
    sinp = math.sin(PITCH)
    r0, r1, h = solid['r0'], solid['r1'], solid['height']

    level = None
    if section is not None:
        m = re.fullmatch(r'(\d+)/(\d+)', section.get('at') or '')
        f = int(m.group(1)) / int(m.group(2))
        level = (f * h, r0 + (r1 - r0) * f)
        if solid['cat'] == 'SPHERE':
            zc = solid.get('cz', r0) if solid['kind'] == 'SPHERE' else 0.0
            level = (f * h, math.sqrt(max(0.0, r0 * r0 - (f * h - zc) ** 2)))

    def circle(name):
        if name == 'level': return px((0.0, 0.0, level[0])), level[1]
        if name == 'bottom': return px((0.0, 0.0, lift)), r0
        if name == 'top': return px((0.0, 0.0, lift + h)), r1
        if name == 'boreTop': return px((0.0, 0.0, lift + h)), solid['bore']
        if name == 'boreBottom': return px((0.0, 0.0, lift)), solid['bore']
        return px((solid['hx'], solid['hy'], lift + solid['cz'])), r0   # sphere equator
    pts_by_circle = {}
    spans = {}
    for e, (x0, y0, rx, ry, large, sweep, x1, y1) in arcs:
        role = e.get('data-role')
        if role == 'sphere-outline':
            c = px((solid['hx'], solid['hy'], lift + solid['cz']))
            if abs(rx - scale * r0) > POS_TOL or abs(ry - scale * r0) > POS_TOL: errors.append('SOLID_SPHERE_OUTLINE_RADIUS:' + sid)
            for (x, y) in ((x0, y0), (x1, y1)):
                if abs(math.hypot(x - c[0], y - c[1]) - scale * r0) > POS_TOL: errors.append('SOLID_SPHERE_OUTLINE_OFF:' + sid)
            upper = e.get('data-part') == 'UPPER'
            # a dome (the default) shows the upper half of its outline circle, a bowl (APEX_DOWN) the lower half; a whole ball both
            if solid['kind'] == 'HEMISPHERE' and upper == (solid['orientation'] == 'APEX_DOWN'): errors.append('SOLID_HEMISPHERE_OUTLINE_PART:' + sid)
            for k in range(24):
                t0, t1 = math.pi * k / 24 + (0 if upper else math.pi), math.pi * (k + 1) / 24 + (0 if upper else math.pi)
                segments.append(((c[0] + scale * r0 * math.cos(t0), c[1] - scale * r0 * math.sin(t0)), (c[0] + scale * r0 * math.cos(t1), c[1] - scale * r0 * math.sin(t1))))
            _stroke_ok(e, False, errors, e.get('id'))
            continue
        cname = e.get('data-circle')
        if cname not in ('bottom', 'top', 'level', 'equator', 'boreTop', 'boreBottom') or (cname in ('boreTop', 'boreBottom') and not solid.get('bore')):
            errors.append('SOLID_ELLIPSE_ROLE_UNKNOWN:' + str(cname))
            continue
        (cx, cy), rad = circle(cname)
        if abs(rx - scale * rad) > POS_TOL or abs(ry - scale * rad * sinp) > POS_TOL: errors.append('SOLID_ELLIPSE_AXES_MISMATCH:%s:%s' % (sid, cname))
        for (x, y) in ((x0, y0), (x1, y1)):
            f = ((x - cx) / (scale * rad)) ** 2 + ((y - cy) / (scale * rad * sinp)) ** 2
            if abs(f - 1) > 0.02: errors.append('SOLID_ELLIPSE_ENDPOINT_OFF:%s:%s' % (sid, cname))
        # param u of the arc (y up in the observer's frame), the span from the endpoints and the sweep flag
        u0 = math.atan2(-(y0 - cy) / (scale * rad * sinp), (x0 - cx) / (scale * rad))
        u1 = math.atan2(-(y1 - cy) / (scale * rad * sinp), (x1 - cx) / (scale * rad))
        span = (u1 - u0) % (2 * math.pi)
        if sweep != 0: span = -((u0 - u1) % (2 * math.pi))
        if abs(abs(span) - math.pi) > 1e-3 and (abs(span) > math.pi) != bool(large): errors.append('SOLID_ARC_FLAGS_INCONSISTENT:' + e.get('id'))
        for k in range(25):
            u = u0 + span * k / 24
            segments.append(((cx + scale * rad * math.cos(u), cy - scale * rad * sinp * math.sin(u)), (cx + scale * rad * math.cos(u + span / 24), cy - scale * rad * sinp * math.sin(u + span / 24))))
        if cname == 'level':
            if level is None: errors.append('SOLID_LEVEL_ARC_WITHOUT_SECTION')
            _stroke_ok(e, False, errors, e.get('id'))
            pts_by_circle.setdefault(cname, []).append(((x0, y0), (x1, y1)))
            continue
        votes = 0
        z = lift + (h if cname in ('top', 'boreTop') else (level[0] if cname == 'level' else (solid['cz'] if cname == 'equator' else 0.0)))
        for k in range(7):
            u = u0 + span * (k + 0.5) / 7
            # screen param u -> world circle point: sx = r cos u, sy = r sin(pitch) sin u + z cos(pitch); the circle point with that screen image
            t = u + YAW
            P = ((solid['hx'] if solid['cat'] == 'SPHERE' else 0.0) + rad * math.cos(t), (solid['hy'] if solid['cat'] == 'SPHERE' else 0.0) + rad * math.sin(t), z)
            if hits_any(chain, P): votes += 1
        _stroke_ok(e, votes >= 4, errors, e.get('id'))
        if votes not in (0, 7): errors.append('SOLID_ARC_STRADDLES_VISIBILITY:' + e.get('id'))
        pts_by_circle.setdefault(cname, []).append(((x0, y0), (x1, y1)))
        spans[cname] = spans.get(cname, 0.0) + abs(span)
    if solid['cat'] == 'SPHERE':
        if solid['kind'] == 'HEMISPHERE':
            flat = 'top' if solid['orientation'] == 'APEX_DOWN' else 'bottom'
            if sorted(e.get('data-half') for e, _ in arcs if e.get('data-circle') == flat) != ['BACK', 'FRONT']: errors.append('SOLID_BASE_ARC_MISSING:' + sid)
            if any(e.get('data-circle') not in (flat, 'level', None) for e, _ in arcs): errors.append('SOLID_ELLIPSE_ROLE_UNKNOWN:' + sid)
        if level is not None and sorted(e.get('data-half') for e, _ in arcs if e.get('data-circle') == 'level') != ['BACK', 'FRONT']: errors.append('SOLID_LEVEL_ARC_MISSING:' + sid)
        return
    # silhouette lines: tangent to the circles they end on, through the (virtual) apex of the cone
    family = {name for name in ('bottom', 'top') if circle(name)[1] > 0}
    if len(lines) != 2: errors.append('SOLID_SILHOUETTE_COUNT:' + sid)
    names = family | ({'level'} if level else set()) | ({'boreTop', 'boreBottom'} if solid.get('bore') else set())
    if set(pts_by_circle) != names: errors.append('SOLID_ELLIPSE_SET_MISMATCH:' + sid)
    if solid.get('bore'):
        # the hole: both rims are whole circles (their stretches add up to a full turn), and its two generators at the screen's extreme sides run from rim to rim, dashed
        for cname in ('boreTop', 'boreBottom'):
            if abs(spans.get(cname, 0.0) - 2 * math.pi) > 0.02: errors.append('SOLID_BORE_RIM_INCOMPLETE:%s:%s' % (sid, cname))
        if sorted(e.get('data-half') for e, _ in arcs if e.get('data-circle') == 'boreTop') != ['BACK', 'FRONT']: errors.append('SOLID_BORE_RIM_INCOMPLETE:%s:boreTop' % sid)
        edges = [e for e in root.iter(NS + 'line') if e.get('data-solid') == sid and e.get('data-role') == 'bore-edge']
        if len(edges) != 2: errors.append('SOLID_BORE_EDGE_COUNT:' + sid)
        (bx, by), brad = circle('boreBottom')
        (tx, ty), _ = circle('boreTop')
        for sgn in (-1.0, 1.0):
            want = ((bx + sgn * scale * brad, by), (tx + sgn * scale * brad, ty))
            found = False
            for e in edges:
                got = ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')))
                if all(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) <= POS_TOL for i in (0, 1)) or all(math.hypot(got[i][0] - want[1 - i][0], got[i][1] - want[1 - i][1]) <= POS_TOL for i in (0, 1)):
                    found = True
                    _stroke_ok(e, True, errors, e.get('id'))
            if not found: errors.append('SOLID_BORE_EDGE_MISSING:%s:%s' % (sid, 'LEFT' if sgn < 0 else 'RIGHT'))
    apex_z = 0.0 if (solid['kind'] == 'CONE' and solid['orientation'] == 'APEX_DOWN') else h
    apex = px((0.0, 0.0, lift + apex_z))
    for e in lines:
        a, b = (_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2'))
        for cname in ('bottom', 'top'):
            (cx, cy), rad = circle(cname)
            if rad <= 0: continue
            rx, ry = scale * rad, scale * rad * sinp
            for q in (a, b):
                f = ((q[0] - cx) / rx) ** 2 + ((q[1] - cy) / ry) ** 2
                if abs(f - 1) < 0.03:
                    # tangency: the line direction is orthogonal to the ellipse gradient at q
                    gx, gy = (q[0] - cx) / rx ** 2, (q[1] - cy) / ry ** 2
                    dx, dy = b[0] - a[0], b[1] - a[1]
                    if abs(dx * gx + dy * gy) / (math.hypot(dx, dy) * math.hypot(gx, gy)) > 0.03: errors.append('SOLID_SILHOUETTE_NOT_TANGENT:%s:%s' % (sid, cname))
        if solid['kind'] == 'CONE':
            if min(math.hypot(a[0] - apex[0], a[1] - apex[1]), math.hypot(b[0] - apex[0], b[1] - apex[1])) > POS_TOL: errors.append('SOLID_SILHOUETTE_MISSES_APEX:' + sid)
        elif solid['kind'] == 'CONE_FRUSTUM':
            # both ends sit on the two ellipses
            ends_on = []
            for q in (a, b):
                for cname in ('bottom', 'top'):
                    (cx, cy), rad = circle(cname)
                    f = ((q[0] - cx) / (scale * rad)) ** 2 + ((q[1] - cy) / (scale * rad * sinp)) ** 2
                    if abs(f - 1) < 0.03: ends_on.append(cname)
            if sorted(ends_on) != ['bottom', 'top']: errors.append('SOLID_SILHOUETTE_ENDS_NOT_ON_ELLIPSES:' + sid)
        if solid['kind'] == 'CYLINDER' and abs(a[0] - b[0]) > POS_TOL: errors.append('SOLID_CYLINDER_SIDE_NOT_VERTICAL')


LIQUID_SAMPLES = 28


def _apex_z(solid):
    r0, r1, h = solid['r0'], solid['r1'], solid['height']
    return 0.0 if r1 == r0 else -r0 * h / (r1 - r0)


def _tangent_params(e, apex):
    d = apex[1] - e[1]
    if abs(d) <= e[3] + 1e-9:
        raise ValueError('SOLID_LEVEL_APEX_HIDDEN')
    s = e[3] / d
    cu = math.sqrt(max(0.0, 1 - s * s))
    u_r, u_l = math.atan2(s, cu), math.atan2(s, -cu)

    def at(u): return (e[0] + e[2] * math.cos(u), e[1] + e[3] * math.sin(u))
    return {'right': at(u_r), 'left': at(u_l), 'at': at, 'uR': u_r, 'uL': u_l}


def _liquid_boundary(solid, z, rl):
    """The projected outline of the liquid below the level (screen units, offset-free)."""
    h, r0 = solid['height'], solid['r0']
    a = project((0.0, 0.0, _apex_z(solid)))
    apex = (a[0], a[1])

    def ell(rad, zz):
        c = project((0.0, 0.0, zz))
        return (c[0], c[1], rad, rad * math.sin(PITCH))
    lv = _tangent_params(ell(rl, z), apex)
    far = [lv['at'](lv['uR'] + (lv['uL'] + 2 * math.pi - lv['uR']) * k / LIQUID_SAMPLES) for k in range(LIQUID_SAMPLES + 1)]
    if r0 == 0.0:
        return [apex] + far
    bv = _tangent_params(ell(r0, 0.0), apex)
    near = [bv['at'](bv['uL'] + 2 * math.pi + (bv['uR'] - bv['uL']) * k / LIQUID_SAMPLES) for k in range(LIQUID_SAMPLES + 1)]
    return near + far


BODY_TOL = 1.2   # px


def _hull(points):
    pts = sorted(set(points))
    if len(pts) < 3: return pts

    def cr(o, a, b): return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lower, upper = [], []
    for p in pts:
        while len(lower) >= 2 and cr(lower[-2], lower[-1], p) <= 0: lower.pop()
        lower.append(p)
    for p in reversed(pts):
        while len(upper) >= 2 and cr(upper[-2], upper[-1], p) <= 0: upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]


def _area(poly):
    return abs(sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1] for i in range(len(poly)))) / 2


def check_body_fill(plan, solids, frames, scale, root, errors):
    """a level plane with fill "BOTTOM" / "TOP" shades the part of the solid on that side: the polygon is the convex hull of the circles that bound that part
    (re-derived here: every vertex on one of the circles' projections, the polygon convex, every point of every circle inside it, and its area the hull's)"""
    section = plan.get('section') or {}
    fill = section.get('fill') if section.get('kind') == 'LEVEL' else None
    els = [el for el in root.iter(NS + 'polygon') if el.get('data-role') == 'body-fill']
    if bool(fill) != bool(els) or len(els) > 1:
        errors.append('SOLID_BODY_FILL_SET_MISMATCH')
        return
    if not els: return
    el = els[0]
    solid = next(x for x in solids if x['id'] == (section.get('solid') or next(y['id'] for y in solids if y['cat'] == 'REV')))
    if el.get('data-solid') != solid['id'] or el.get('data-side') != fill: errors.append('SOLID_BODY_FILL_MISMATCH:attributes')
    Tx, Ty = frames[solid['id']]
    m = re.fullmatch(r'(\d+)/(\d+)', section.get('at') or '')
    f = int(m.group(1)) / int(m.group(2))
    h, r0, r1 = solid['height'], solid['r0'], solid['r1']
    zl, rl = f * h, r0 + (r1 - r0) * f

    def px(z):
        q = project((0.0, 0.0, z))
        return (Tx + scale * q[0], Ty - scale * q[1])
    circles = [(0.0, r0), (zl, rl)] if fill == 'BOTTOM' else [(zl, rl)] + ([(h, r1)] if r1 > 0 else [])
    apex = [px(h)] if (fill == 'TOP' and r1 == 0) else []
    samples, curves = list(apex), []
    for z, rad in circles:
        cx, cy = px(z)
        rx, ry = scale * rad, scale * rad * math.sin(PITCH)
        curves.append((cx, cy, rx, ry))
        samples += [(cx + rx * math.cos(math.radians(k)), cy - ry * math.sin(math.radians(k))) for k in range(360)]
    poly = _points(el.get('points'))
    if len(poly) < 6:
        errors.append('SOLID_BODY_FILL_MISMATCH:vertices')
        return
    for (x, y) in poly:
        on_curve = any(abs(math.hypot((x - cx) / rx, (y - cy) / ry) - 1) * min(rx, ry) <= BODY_TOL for cx, cy, rx, ry in curves)
        if not on_curve and not any(math.hypot(x - a[0], y - a[1]) <= BODY_TOL for a in apex):
            errors.append('SOLID_BODY_FILL_MISMATCH:vertex_off_circle')
            break
    turns = [(poly[(i + 1) % len(poly)][0] - poly[i][0]) * (poly[(i + 2) % len(poly)][1] - poly[(i + 1) % len(poly)][1]) - (poly[(i + 1) % len(poly)][1] - poly[i][1]) * (poly[(i + 2) % len(poly)][0] - poly[(i + 1) % len(poly)][0]) for i in range(len(poly))]
    if not (all(t >= -1e-6 for t in turns) or all(t <= 1e-6 for t in turns)): errors.append('SOLID_BODY_FILL_MISMATCH:not_convex')
    sign = 1 if sum(turns) > 0 else -1
    for (x, y) in samples:
        for i in range(len(poly)):
            a, b = poly[i], poly[(i + 1) % len(poly)]
            edge = math.hypot(b[0] - a[0], b[1] - a[1])
            if edge < 1e-9: continue
            if sign * ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / edge < -0.8:
                errors.append('SOLID_BODY_FILL_MISMATCH:circle_outside')
                return
    want = _area(_hull(samples))
    if abs(_area(poly) - want) > 0.006 * want: errors.append('SOLID_BODY_FILL_MISMATCH:area')


def _dist_point_seg(p, a, b):
    return _seg_dist(p, a, b)


def _parallel(u, v):
    return abs(u[0] * v[1] - u[1] * v[0]) <= 1e-6 * max(1.0, math.hypot(*u) * math.hypot(*v))


def audit_marks(plan, solid_named, frames, scale, root, errors, px_by_id, norm=None):
    marks = plan.get('marks') or {}
    named = solid_named or {}
    norm = norm or (lambda x: x)
    right = {(m.get('id') or 'ra%d' % (k + 1)): {**m, 'at': norm(m['at']), 'refs': [norm(r) for r in m['refs']]} for k, m in enumerate(marks.get('rightAngles') or [])}
    equal = {}
    for k, g in enumerate(marks.get('equalLengths') or []):
        segs = []
        for pair in g.get('segments') or []:
            segs.append([norm(x) for x in (list(pair) if isinstance(pair, (list, tuple)) else [pair[0], pair[1]])])
        equal[g.get('id') or 'eq%d' % (k + 1)] = {**g, 'segments': segs}
    angles = {(m.get('id') or 'an%d' % (k + 1)): {**m, 'refs': [norm(r) for r in m['refs']]} for k, m in enumerate(marks.get('angles') or [])}
    drawn_right, drawn_equal, drawn_angles = set(), {}, {}
    for el in root.iter(NS + 'polyline'):
        role = el.get('data-role')
        if role == 'right-angle-mark':
            mid = el.get('data-mark')
            drawn_right.add(mid)
            pts = _points(el.get('points'))
            if len(pts) != 3 or mid not in right:
                errors.append('SOLID_RIGHT_ANGLE_MARK_UNKNOWN:' + str(mid))
                continue
            m = right[mid]
            if el.get('data-at') != m['at'] or el.get('data-refs') != join_keys(m['refs']):
                errors.append('SOLID_RIGHT_ANGLE_MARK_OWNER:' + mid)
                continue
            V, A, B = named[m['at']][2], named[m['refs'][0]][2], named[m['refs'][1]][2]
            e1, e2 = vunit(vsub(A, V)), vunit(vsub(B, V))
            if abs(vdot(e1, e2)) > 1e-6:
                errors.append('SOLID_RIGHT_ANGLE_NOT_PERPENDICULAR:' + mid)
                continue
            pv = named[m['at']][1]
            p0, p1, p2 = pts
            # the corner is the sum of the two legs
            if math.hypot(p1[0] - (p0[0] + p2[0] - pv[0]), p1[1] - (p0[1] + p2[1] - pv[1])) > POS_TOL:
                errors.append('SOLID_RIGHT_ANGLE_CORNER:' + mid)
            # each leg lies along (and on the correct side of) the projected ray
            for leg, vec in ((p0, e1), (p2, e2)):
                d = (leg[0] - pv[0], leg[1] - pv[1])
                q = project(V)
                q1 = project(vadd(V, vec))
                ray = ((q1[0] - q[0]) * scale, -(q1[1] - q[1]) * scale)
                if d[0] * ray[0] + d[1] * ray[1] <= 0 or not _parallel(d, ray):
                    errors.append('SOLID_RIGHT_ANGLE_RAY_MISMATCH:' + mid)
            q1 = project(vadd(V, e1))
            q2 = project(vadd(V, e2))
            s1 = max(1e-9, scale * math.hypot(q1[0] - project(V)[0], q1[1] - project(V)[1]))
            s2 = max(1e-9, scale * math.hypot(q2[0] - project(V)[0], q2[1] - project(V)[1]))
            l0, l1 = math.hypot(p0[0] - pv[0], p0[1] - pv[1]), math.hypot(p2[0] - pv[0], p2[1] - pv[1])
            if abs(l0 / s1 - l1 / s2) > 0.05 * max(1.0, l0 / s1) or l0 < 3.0:
                errors.append('SOLID_RIGHT_ANGLE_SIZE:' + mid)
        elif role == 'angle-mark':
            mid = el.get('data-mark')
            idx = int(el.get('data-mark-index') or 0)
            drawn_angles.setdefault(mid, []).append((idx, int(el.get('data-mark-count') or 0), _points(el.get('points'))))
    for mid in right:
        if mid not in drawn_right:
            errors.append('SOLID_RIGHT_ANGLE_MARK_MISSING:' + mid)
    for mid, rings in drawn_angles.items():
        if mid not in angles:
            errors.append('SOLID_ANGLE_MARK_UNKNOWN:' + str(mid))
            continue
        m = angles[mid]
        if len(rings) != m.get('arcs', 1) or any(c != m.get('arcs', 1) for _, c, _ in rings):
            errors.append('SOLID_ANGLE_MARK_COUNT:' + mid)
            continue
        A, V, B = named[m['refs'][0]][2], named[m['refs'][1]][2], named[m['refs'][2]][2]
        e1, e2 = vunit(vsub(A, V)), vunit(vsub(B, V))
        theta = math.acos(max(-1.0, min(1.0, vdot(e1, e2))))
        if abs(math.degrees(theta) - m.get('value', math.degrees(theta))) > 0.5:
            errors.append('SOLID_ANGLE_MARK_VALUE:' + mid)
        w = vunit(vsub(e2, vmul(e1, vdot(e1, e2))))
        pv = named[m['refs'][1]][1]
        for idx, _, pts in rings:
            if len(pts) < 3:
                errors.append('SOLID_ANGLE_MARK_GEOMETRY:' + mid)
                continue
            # the three ends: first/last on the rays, all points the same 3D radius from the vertex
            for q, vec in ((pts[0], e1), (pts[-1], e2)):
                d = (q[0] - pv[0], q[1] - pv[1])
                rq = project(vadd(V, vec))
                ray = ((rq[0] - project(V)[0]) * scale, -(rq[1] - project(V)[1]) * scale)
                if d[0] * ray[0] + d[1] * ray[1] <= 0 or not _parallel(d, ray):
                    errors.append('SOLID_ANGLE_MARK_ENDPOINT:' + mid)
            k_world = None
            for stage in range(24):
                t = theta * stage / 24
                q = project(vadd(V, vmul(vadd(vmul(e1, math.cos(t)), vmul(w, math.sin(t))), 1.0)))
                if stage == 0:
                    k_world = math.hypot(pts[0][0] - pv[0], pts[0][1] - pv[1]) / max(1e-9, scale * math.hypot(q[0] - project(V)[0], q[1] - project(V)[1]))
            for stage in range(24):
                t = theta * stage / 24
                q = project(vadd(V, vmul(vadd(vmul(e1, math.cos(t)), vmul(w, math.sin(t))), k_world)))
                qv = project(V)
                want = (pv[0] + scale * (q[0] - qv[0]), pv[1] - scale * (q[1] - qv[1]))
                if math.hypot(want[0] - pts[stage][0], want[1] - pts[stage][1]) > POS_TOL:
                    errors.append('SOLID_ANGLE_MARK_GEOMETRY:' + mid)
                    break
    for mid in angles:
        if mid not in drawn_angles:
            errors.append('SOLID_ANGLE_MARK_MISSING:' + mid)
    # equal-length ticks: two short strokes perpendicular to the projected segment at its middle
    groups = {}
    for el in root.iter(NS + 'line'):
        if el.get('data-role') != 'equal-mark':
            continue
        mid = el.get('data-mark')
        edge = el.get('data-edge') or ''
        idx = int(el.get('data-mark-index') or 0)
        cnt = int(el.get('data-mark-count') or 0)
        groups.setdefault((mid, edge), []).append((idx, cnt, el))
        if mid not in equal:
            errors.append('SOLID_EQUAL_MARK_UNKNOWN:' + str(mid))
            continue
        g = equal[mid]
        a, b = split_edge(edge)
        if a not in named or b not in named or [a, b] not in g['segments'] and [b, a] not in g['segments']:
            errors.append('SOLID_EQUAL_MARK_SEGMENT:' + mid)
            continue
        La = vlen(vsub(named[a][2], named[b][2]))
        ref = vlen(vsub(named[g['segments'][0][0]][2], named[g['segments'][0][1]][2]))
        if abs(La - ref) > 1e-6 * max(1.0, ref):
            errors.append('SOLID_EQUAL_MARK_LENGTH:' + mid + ':' + edge)
        p, q = (_num(el, 'x1'), _num(el, 'y1')), (_num(el, 'x2'), _num(el, 'y2'))
        pa, pb = named[a][1], named[b][1]
        dx, dy = pb[0] - pa[0], pb[1] - pa[1]
        L = math.hypot(dx, dy)
        if L <= 0:
            errors.append('SOLID_EQUAL_MARK_SEGMENT:' + mid)
            continue
        tx, ty = p[0] - q[0], p[1] - q[1]
        if abs(tx * dx + ty * dy) > 1e-3 * max(1.0, math.hypot(tx, ty) * L):
            errors.append('SOLID_EQUAL_MARK_NOT_PERPENDICULAR:' + mid)
        if abs(math.hypot(tx, ty) - 11.0) > POS_TOL:
            errors.append('SOLID_EQUAL_MARK_SIZE:' + mid)
        mid_seg = ((pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2)
        c = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
        if math.hypot(c[0] - mid_seg[0], c[1] - mid_seg[1]) > POS_TOL:
            errors.append('SOLID_EQUAL_MARK_NOT_AT_MIDDLE:' + mid)
    for (mid, edge), items in groups.items():
        if mid not in equal:
            continue
        count = equal[mid].get('count', 1)
        idxs = sorted(i for i, _, _ in items)
        if idxs != list(range(1, count + 1)) or any(c != count for _, c, _ in items):
            errors.append('SOLID_EQUAL_MARK_COUNT:' + mid)
    for mid, g in equal.items():
        for a, b in g['segments']:
            if (mid, join_keys([a, b])) not in groups and (mid, join_keys([b, a])) not in groups:
                errors.append('SOLID_EQUAL_MARK_MISSING:%s:%s%s' % (mid, a, b))


def _section_solid(plan, solids):
    """the solid a section cuts: the one named, else the first rotation solid, else (a level section only) the first whole sphere or hemisphere"""
    section = plan.get('section') or {}
    if not section: return None
    if section.get('solid'): return next((s for s in solids if s['id'] == section['solid']), None)
    rev = next((s for s in solids if s['cat'] == 'REV'), None)
    if rev is not None: return rev
    return next((s for s in solids if s['cat'] == 'SPHERE' and not s.get('cut') and not s.get('inside')), None)


def _same_segment(p0, p1, q0, q1, tol=POS_TOL):
    """two segments are the same line whichever end comes first (within tol px at both ends)"""
    d = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])
    return (d(p0, q0) <= tol and d(p1, q1) <= tol) or (d(p0, q1) <= tol and d(p1, q0) <= tol)


def axis_carries(ctx, solid):
    """a member of a stack that has an axis: its height is written along that axis, with no line of its own"""
    st = (ctx.get('stack_of') or {}).get(solid['id'])
    return st is not None and any(m.get('axis') is not None for m in st['members'])


def height_dim_solid(plan, d, solids):
    """the solid a height dimension belongs to: the one named, else the first rotation solid, pyramid or frustum"""
    if d.get('solid') is not None: return next((x for x in solids if x['id'] == d['solid']), None)
    return next((x for x in solids if x['cat'] == 'REV' or x['kind'] in ('PYRAMID', 'FRUSTUM')), None)


def poly_height_points(solid):
    """(top, foot) of a pyramid's or frustum's height: the apex (the centre of the top ring) and the point of the base plane straight below it"""
    verts = solid['verts']
    if solid['kind'] == 'PYRAMID': top = verts[-1][1]
    else:
        ring = [v[1] for v in verts[len(verts) // 2:]]
        top = tuple(sum(p[i] for p in ring) / len(ring) for i in range(3))
    return top, (top[0], top[1], 0.0)


def check_base_fills(plan, ctx):
    """baseFill: one ellipse per tinted base, exactly the base circle's projection (the centre from the frame, the axes r and r sin(pitch)), the tint of its fill, painted beneath every stroke of its solid"""
    root, errors, frames, scale = ctx['root'], ctx['errors'], ctx.get('px') or {}, ctx.get('scale')
    solids = ctx.get('solids') or []
    drawn = {}
    for e in root.iter(NS + 'ellipse'):
        if e.get('data-role') == 'base-fill': drawn.setdefault(e.get('data-solid'), []).append(e)
    planned = {x['id']: x['base_fill'] for x in solids if x.get('base_fill')}
    if set(drawn) != set(planned) or any(len(v) != 1 for v in drawn.values()): errors.append('SOLID_BASE_FILL_SET_MISMATCH')
    if scale is None: return
    order = {id(e): k for k, e in enumerate(root.iter())}
    for sid, bf in planned.items():
        els = drawn.get(sid)
        solid = next(x for x in solids if x['id'] == sid)
        if not els or sid not in frames: continue
        el = els[0]
        top = bf['face'] == 'TOP'
        rad = solid['r1'] if top else solid['r0']
        Tx, Ty = frames[sid]
        cx, cy = Tx, Ty - scale * (solid['lift'] + (solid['height'] if top else 0.0)) * math.cos(PITCH)
        rx, ry = scale * rad, scale * rad * math.sin(PITCH)
        if abs(_num(el, 'cx') - cx) > POS_TOL or abs(_num(el, 'cy') - cy) > POS_TOL or abs(_num(el, 'rx') - rx) > POS_TOL or abs(_num(el, 'ry') - ry) > POS_TOL: errors.append('SOLID_BASE_FILL_ELLIPSE_MISMATCH:' + sid)
        if el.get('data-face') != bf['face'] or el.get('data-fill') != bf['fill']: errors.append('SOLID_BASE_FILL_ATTRIBUTE_MISMATCH:' + sid)
        color, opacity = BASE_FILL_STYLE[bf['fill']]
        if el.get('fill') != color or abs(float(el.get('fill-opacity') or 0) - opacity) > 1e-9 or el.get('stroke') != 'none': errors.append('SOLID_BASE_FILL_STYLE_MISMATCH:' + sid)
        strokes = [order[id(e)] for e in root.iter() if e.get('data-solid') == sid and e.get('data-role') in ('ellipse-arc', 'silhouette', 'sphere-outline', 'edge')]
        if strokes and order[id(el)] > min(strokes): errors.append('SOLID_BASE_FILL_NOT_BENEATH:' + sid)


ANGLE_LABEL_NUMBER = re.compile(r'(?:[^=]*=)?(\d+(?:\.\d+)?)\^\\circ')


def angle_label_number(tex):
    """the degrees of an angle label written 55^\circ or \angle A=55^\circ (the number after the last "="), None for a symbol"""
    m = ANGLE_LABEL_NUMBER.fullmatch(tex or '')
    return float(m.group(1)) if m else None


def check_angle_labels(plan, ctx):
    """marks.angles[].label: one MATH label per labelled angle, the plan's text, a number in it equal to the angle worked out from the named points, and its box beyond the arc on the
    side of the angle (the page direction from the vertex to the box lies within 45 degrees of the angle's span on the page)"""
    errors, boxes = ctx['errors'], ctx['boxes']
    norm, named = ctx.get('norm'), ctx.get('named') or {}
    marks = (plan.get('marks') or {}).get('angles') or []
    planned = {(m.get('id') or 'an%d' % (k + 1)): m for k, m in enumerate(marks) if m.get('label') is not None}
    drawn = {g.get('data-mark'): g for g in ctx['labels'] if g.get('data-label-role') == 'angle-label'}
    if set(drawn) != set(planned) or sum(1 for g in ctx['labels'] if g.get('data-label-role') == 'angle-label') != len(planned): errors.append('SOLID_ANGLE_LABEL_SET_MISMATCH')
    for mid, m in planned.items():
        g = drawn.get(mid)
        if g is None: continue
        if g.get('data-tex') != m['label'] or g.get('data-value') != m['label']: errors.append('SOLID_ANGLE_LABEL_TEXT_MISMATCH:' + mid)
        try: keys = [norm(r) if norm else r for r in m['refs']]
        except (ValueError, KeyError, TypeError):
            errors.append('SOLID_ANGLE_LABEL_PLAN_UNRESOLVED:' + mid)
            continue
        if any(k not in named for k in keys):
            errors.append('SOLID_ANGLE_LABEL_PLAN_UNRESOLVED:' + mid)
            continue
        A, V, B = (named[k][2] for k in keys)
        e1, e2 = vunit(vsub(A, V)), vunit(vsub(B, V))
        measured = math.degrees(math.acos(max(-1.0, min(1.0, vdot(e1, e2)))))
        n = angle_label_number(m['label'])
        if n is not None and abs(n - measured) > 0.5: errors.append('SOLID_ANGLE_LABEL_VALUE_MISMATCH:' + mid)
        box = boxes.get(g.get('id'))
        if box is None: continue
        pv, pa, pb = named[keys[1]][1], named[keys[0]][1], named[keys[2]][1]
        # a name with a leader (a figure of a space alone, no room inside the angle): the leader ends on an end of an arc of its mark and the box stands within 90 px of it
        leader = next((e for e in (ctx['root'].iter(NS + 'line') if ctx.get('root') is not None else ()) if e.get('data-role') == 'leader' and e.get('data-label') == g.get('id')), None)
        if leader is not None:
            tip = (_num(leader, 'x2'), _num(leader, 'y2'))
            arc_ends = []
            for el in ctx['root'].iter(NS + 'polyline'):
                if el.get('data-role') == 'angle-mark' and el.get('data-mark') == mid:
                    pts = _points(el.get('points'))
                    if pts: arc_ends += [pts[0], pts[-1]]
            if g.get('data-leader') != '1' or not any(math.hypot(tip[0] - q[0], tip[1] - q[1]) <= 1.5 for q in arc_ends) or _box_seg_dist(box, (_num(leader, 'x1'), _num(leader, 'y1')), (_num(leader, 'x1'), _num(leader, 'y1'))) > 2.5 or math.hypot(box[0] + box[2] / 2 - tip[0], box[1] + box[3] / 2 - tip[1]) > 90.0:
                errors.append('SOLID_ANGLE_LABEL_LEADER_NOT_ATTACHED:' + mid)
            continue
        cx, cy = box[0] + box[2] / 2 - pv[0], box[1] + box[3] / 2 - pv[1]
        dist = math.hypot(cx, cy)
        if dist > 80.0 or _box_seg_dist(box, pv, pv) < 1.5: errors.append('SOLID_ANGLE_LABEL_FAR_FROM_ANGLE:' + mid)
        u1, u2 = (pa[0] - pv[0], pa[1] - pv[1]), (pb[0] - pv[0], pb[1] - pv[1])
        l1, l2 = math.hypot(*u1), math.hypot(*u2)
        if l1 < 1e-6 or l2 < 1e-6 or dist < 1e-6: continue
        bis = (u1[0] / l1 + u2[0] / l2, u1[1] / l1 + u2[1] / l2)
        half = math.acos(max(-1.0, min(1.0, (u1[0] * u2[0] + u1[1] * u2[1]) / (l1 * l2)))) / 2
        if math.hypot(*bis) > 1e-6:
            off = math.acos(max(-1.0, min(1.0, (bis[0] * cx + bis[1] * cy) / (math.hypot(*bis) * dist))))
            if off > half + math.radians(45.0): errors.append('SOLID_ANGLE_LABEL_OFF_SIDE:' + mid)


def check_height_feet_and_poly_lines(plan, ctx):
    """The height dimensions of a pyramid or frustum, and the right angle at the foot of a height (dims[].foot): derived from the plan's solids alone.
    A pyramid's height is the dashed line from its apex to the foot below it; with direct:true nothing else is drawn around it (no dimension line, no extension lines), otherwise a
    dimension line stands 26 px left of the solid with an extension line to each end. foot:true | "<base vertex>": a dashed line in the base plane from the foot to that vertex (true: the
    base vertex that stands farthest right on the screen; a cone or cylinder: the rim on the screen's right) and a small square between it and the height line."""
    root, errors, frames, scale = ctx['root'], ctx['errors'], ctx.get('px') or {}, ctx.get('scale')
    solids = ctx.get('solids') or []
    if scale is None or not plan.get('dims'): return
    norm = ctx.get('norm')
    width = float(root.get('width') or 0)
    for k, d in enumerate(plan['dims']):
        if d.get('height') is None: continue
        dim = 'dim-%d' % (k + 1)
        solid = height_dim_solid(plan, d, solids)
        if solid is None or solid['id'] not in frames or solid.get('cut'): continue
        Tx, Ty = frames[solid['id']]
        px = lambda p: (Tx + scale * project(p)[0], Ty - scale * project(p)[1])
        drawn_lines = [e for e in root.iter(NS + 'line') if e.get('data-dim') == dim]
        roles = {}
        for e in drawn_lines: roles.setdefault(e.get('data-role'), []).append(e)
        seg = lambda e: ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')))
        F = T = None
        if solid['cat'] == 'POLY' and solid['kind'] in ('PYRAMID', 'FRUSTUM') and not solid.get('cut'):
            top, foot = poly_height_points(solid)
            a, b = px(foot), px(top)
            axes = roles.get('height-axis', [])
            if len(axes) != 1 or not _same_segment(*seg(axes[0]), a, b): errors.append('SOLID_HEIGHT_AXIS_MISMATCH:' + dim)
            elif not _dashed(axes[0]) or axes[0].get('data-vis') != 'hidden': errors.append('SOLID_EDGE_VISIBILITY_MISMATCH:' + dim + '-axis')
            frame_lines = roles.get('dim-line', []) + roles.get('dim-ext', [])
            if d.get('direct') is True:
                if frame_lines: errors.append('SOLID_DIM_LINE_UNEXPECTED:' + dim)
            else:
                x = max(SAFE_PX + 2, min(px(v[1])[0] for v in solid['verts']) - 26)
                dl = roles.get('dim-line', [])
                if len(dl) != 1 or not _same_segment(*seg(dl[0]), (x, a[1]), (x, b[1])): errors.append('SOLID_DIM_LINE_MISMATCH:%s:HEIGHT' % dim)
                exts = roles.get('dim-ext', [])
                for end in (a, b):
                    if not any(_same_segment(*seg(e), (x, end[1]), end) for e in exts): errors.append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
                if len(exts) != 2: errors.append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
            F = foot
            if d.get('foot') is not None:
                n = len(solid['verts']) - 1 if solid['kind'] == 'PYRAMID' else len(solid['verts']) // 2
                if d['foot'] is True:
                    index = 0
                    for i in range(1, n):
                        if project(solid['verts'][i][1])[0] > project(solid['verts'][index][1])[0] + 1e-9: index = i
                else:
                    key = norm(d['foot']) if norm else d['foot']
                    index = next((i for i in range(len(solid['verts'])) if key in vertex_keys(solid, i)), -1)
                    if not 0 <= index < n:
                        errors.append('SOLID_DIM_FOOT_PLAN_UNRESOLVED:' + dim)
                        continue
                T = solid['verts'][index][1]
        elif solid['cat'] == 'REV' and d.get('foot') is not None:
            F = (0.0, 0.0, solid['lift'])
            T = vadd(F, vmul(SCREEN_X, solid['r0']))
        if d.get('foot') is None:
            if roles.get('foot-ray') or any(e.get('data-role') == 'foot-right-angle' and e.get('data-dim') == dim for e in root.iter(NS + 'polyline')): errors.append('SOLID_FOOT_MARK_UNEXPECTED:' + dim)
            continue
        if F is None or T is None:
            errors.append('SOLID_DIM_FOOT_PLAN_UNRESOLVED:' + dim)
            continue
        # the dashed line in the base plane
        rays = roles.get('foot-ray', [])
        if len(rays) != 1 or not _same_segment(*seg(rays[0]), px(F), px(T)): errors.append('SOLID_FOOT_RAY_MISMATCH:' + dim)
        elif not _dashed(rays[0]) or rays[0].get('data-vis') != 'hidden': errors.append('SOLID_EDGE_VISIBILITY_MISMATCH:' + dim + '-foot-ray')
        ctx['segments'].extend(seg(e) for e in rays)
        # the square: first and last point on the two lines, the middle one the parallelogram's fourth corner; its side is at most a fifth of the dashed line and 20 px
        marks = [e for e in root.iter(NS + 'polyline') if e.get('data-role') == 'foot-right-angle' and e.get('data-dim') == dim]
        if len(marks) != 1:
            errors.append('SOLID_FOOT_MARK_SET_MISMATCH:' + dim)
            continue
        pts = _points(marks[0].get('points'))
        if len(pts) != 3:
            errors.append('SOLID_FOOT_MARK_SHAPE:' + dim)
            continue
        c0, up_px, to_px = px(F), px(vadd(F, (0.0, 0.0, 1.0))), px(vadd(F, vunit(vsub(T, F))))
        d1, d2 = (up_px[0] - c0[0], up_px[1] - c0[1]), (to_px[0] - c0[0], to_px[1] - c0[1])   # a unit of each line on the page
        a_, b_ = (pts[0][0] - c0[0], pts[0][1] - c0[1]), (pts[2][0] - c0[0], pts[2][1] - c0[1])
        l1, l2 = math.hypot(*d1), math.hypot(*d2)
        ka, kb = (a_[0] * d1[0] + a_[1] * d1[1]) / (l1 * l1), (b_[0] * d2[0] + b_[1] * d2[1]) / (l2 * l2)
        if abs(a_[0] * d1[1] - a_[1] * d1[0]) / l1 > POS_TOL or abs(b_[0] * d2[1] - b_[1] * d2[0]) / l2 > POS_TOL: errors.append('SOLID_FOOT_MARK_OFF_LINE:' + dim)
        if abs(ka - kb) > 1e-3 or not (3.0 / min(l1, l2) - 1e-6 <= ka <= 0.2 * vlen(vsub(T, F)) * 1.0001 and ka * max(l1, l2) <= 20.0 + POS_TOL): errors.append('SOLID_FOOT_MARK_SIZE:' + dim)
        corner = (c0[0] + a_[0] + b_[0], c0[1] + a_[1] + b_[1])
        if math.hypot(pts[1][0] - corner[0], pts[1][1] - corner[1]) > POS_TOL: errors.append('SOLID_FOOT_MARK_CORNER:' + dim)
        for m in range(2): ctx['segments'].append((pts[m], pts[m + 1]))


HIGHLIGHT_COLOURS = {'LIGHT': ('#7fa6e8', 0.32), 'MEDIUM': ('#7fa6e8', 0.55), 'WARM': ('#f2a65a', 0.42), 'GREEN': ('#6fcf97', 0.42), 'ROSE': ('#e98aa8', 0.42), 'VIOLET': ('#a78bdb', 0.42)}
OUTSIDE_STEP = 64.0   # px: each further dimension on one side of one round solid stands this much further out
SEGMENT_LINE_FIRST = 22.0   # px: the dimension line of an edge length written with dims[].line (tier 1) stands this far from the edge, sideways


def segment_dim_line(a, b, side, tier):
    """dims[].line:1|2|3 of an edge or segment (px a to b on the page): the segment moved perpendicular to itself to the LEFT or RIGHT by 22 px plus one step for each further tier"""
    dx, dy = b[0] - a[0], b[1] - a[1]
    length = math.hypot(dx, dy) or 1.0
    n = (-dy / length, dx / length)
    if n[0] * (-1.0 if side == 'LEFT' else 1.0) < 0: n = (-n[0], -n[1])
    off = SEGMENT_LINE_FIRST + OUTSIDE_STEP * (tier - 1)
    return (a[0] + n[0] * off, a[1] + n[1] * off), (b[0] + n[0] * off, b[1] + n[1] * off)



def outside_tiers(plan, ctx, solids):
    """dim index -> tier (0 = nearest the solid) of the height and level dimensions written outside a round solid (dims[].side LEFT|RIGHT): those of one solid on one side are layered by length, the shortest
    innermost (ties: the earlier dim first). Worked out from the plan alone."""
    section = plan.get('section') or {}
    mm = re.fullmatch(r'(\d+)/(\d+)', section.get('at') or '')
    groups = {}
    for k, d in enumerate(plan.get('dims') or []):
        side = d.get('side')
        if side not in ('LEFT', 'RIGHT') or d.get('edge') is not None or d.get('from') is not None: continue
        if d.get('height') is not None: kind = 'HEIGHT'
        elif d.get('level') is not None: kind = 'LEVEL'
        else: continue
        sid = d.get('solid')
        if sid is None and kind == 'LEVEL': sid = section.get('solid')
        if sid is None: sid = next((x['id'] for x in solids.values() if x['cat'] == 'REV'), None)
        solid = solids.get(sid)
        if solid is None or solid['cat'] != 'REV' or solid.get('cut'): continue
        if kind == 'HEIGHT':
            if axis_carries(ctx, solid): continue
            span = solid['height']
        else:
            if not mm: continue
            f = int(mm.group(1)) / int(mm.group(2))
            span = solid['height'] * (1 - f) if d.get('level') == 'top' else solid['height'] * f
        groups.setdefault((sid, side), []).append((span, k))
    tiers = {}
    for items in groups.values():
        if len(items) < 2: continue
        for rank, (_, k) in enumerate(sorted(items)): tiers[k] = rank
    return tiers


def exterior_edge_half_plane(plan, dim, row, ctx):
    """Independently recover the supporting line in SVG pixels from the projected physical vertices."""
    solids = ctx.get('solids') or []
    if (len(solids) != 1 or solids[0]['cat'] != 'POLY' or plan.get('space') is not None
            or row.get('outside') is not True or row.get('side') not in ('LEFT', 'RIGHT')
            or type(row.get('line')) is not int or row['line'] not in (1, 2, 3)):
        return None
    solid = solids[0]
    edge = row.get('edge')
    if not isinstance(edge, (str, list)) or len(edge) != 2:
        return None
    try:
        norm = ctx['norm']
        vertices_by_key = {key: index for index in range(len(solid['verts'])) for key in vertex_keys(solid, index)}
        i, j = (vertices_by_key[norm(key)] for key in edge)
        if tuple(sorted((i, j))) not in poly_edges(solid):
            return None
        ox, oy = ctx['px'][solid['id']]
        scale = ctx['scale']
        points = [(ox + scale*x, oy - scale*y) for x, y in (project(p) for _, p in solid['verts'])]
    except (KeyError, TypeError, ValueError):
        return None
    A, B = points[i], points[j]
    dx, dy = B[0] - A[0], B[1] - A[1]
    length = math.hypot(dx, dy)
    if length < 1e-9: return None
    nx, ny = -dy/length, dx/length
    facing = nx * (-1 if row['side'] == 'LEFT' else 1)
    if abs(facing) < SIDE_FACING_MIN - 1e-9: return None
    if facing < 0: nx, ny = -nx, -ny
    eps = 1e-7 * max(math.dist(A, p) for p in points)
    if any((x-A[0])*nx + (y-A[1])*ny >= -eps for k,(x,y) in enumerate(points) if k not in (i,j)):
        return None
    # The ordinary solid observer independently depth-tests all physical edges. The measured edge itself must be completely visible.
    lo, hi = sorted((i,j))
    name = vname(solid, lo) + vname(solid, hi)
    actual = [e for e in ctx['root'].iter(NS+'line') if e.get('data-solid') == solid['id'] and e.get('data-role') == 'edge' and e.get('data-edge') == name]
    if not actual or any(_dashed(e) or e.get('data-vis') != 'solid' for e in actual):
        return None
    lines = [e for e in ctx['root'].iter(NS+'line') if e.get('data-role') == 'dim-line' and e.get('data-dim') == dim]
    if len(lines) != 1 or lines[0].get('data-kind') != 'SEGMENT' or _dashed(lines[0]):
        return None
    return A, (nx,ny)


def check_dim_lines(plan, ctx):
    """The level, level-radius and round height dimension lines run along the model's axis and the level circle."""
    root, frames, scale = ctx.get('root'), ctx.get('px') or {}, ctx.get('scale')
    if root is None or scale is None:
        return
    solids = {s['id']: s for s in (ctx.get('solids') or [])}
    section = plan.get('section') or {}
    dims = plan.get('dims') or []
    tiers = outside_tiers(plan, ctx, solids)
    for index, row in enumerate(dims):
        if 'outside' in row:
            dim = 'dim-%d' % (index+1)
            half_plane = exterior_edge_half_plane(plan, dim, row, ctx)
            if half_plane is None:
                ctx['errors'].append('SOLID_EXTERIOR_EDGE_UNRESOLVED:' + dim)
            else:
                ctx.setdefault('exterior_edge_planes', {})[dim] = half_plane
    for el in root.iter(NS + 'line'):
        if el.get('data-role') != 'dim-line':
            continue
        kind = el.get('data-kind')
        dim = el.get('data-dim') or ''
        m = re.fullmatch(r'dim-(\d+)', dim)
        if kind == 'SEGMENT' and m and int(m.group(1)) - 1 < len(dims):
            # the dimension line of an edge length (dims[].line): the edge moved sideways, an extension line from each end of the edge up to it
            d = dims[int(m.group(1)) - 1]
            named = ctx.get('named') or {}
            norm = ctx.get('norm') or (lambda x: x)
            try:
                a_name, b_name = (d['edge'][0], d['edge'][1]) if d.get('edge') is not None else (d['from'], d['to'])
                A, B = named[norm(a_name)][1], named[norm(b_name)][1]
                want = segment_dim_line(A, B, d['side'], int(d['line']))
            except (KeyError, TypeError, ValueError):
                ctx['errors'].append('SOLID_DIM_PLAN_UNRESOLVED:' + dim)
                continue
            got = ((_num(el, 'x1'), _num(el, 'y1')), (_num(el, 'x2'), _num(el, 'y2')))
            if any(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) > POS_TOL for i in (0, 1)): ctx['errors'].append('SOLID_DIM_LINE_MISMATCH:' + dim + ':SEGMENT')
            exts = [e for e in root.iter(NS + 'line') if e.get('data-role') == 'dim-ext' and e.get('data-dim') == dim]
            for start, end in ((A, want[0]), (B, want[1])):
                if not any(_same_segment((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')), start, end) for e in exts): ctx['errors'].append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
            if len(exts) != 2: ctx['errors'].append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
            continue
        if kind not in ('LEVEL', 'RADIUS', 'HEIGHT') or not m:
            continue
        k = int(m.group(1)) - 1
        if k < 0 or k >= len(dims):
            continue
        d = dims[k]
        sid = d.get('solid')
        if sid is None:
            if kind == 'LEVEL': sid = section.get('solid')
            if sid is None:
                # a dimension with no solid belongs to the first rotation solid (a radius: the first rotation solid or ball), as the plan's grammar says
                sid = next((x['id'] for x in solids.values() if x['cat'] == 'REV' or (kind == 'RADIUS' and x['cat'] == 'SPHERE')), None)
        solid = solids.get(sid)
        if solid is not None and solid['cat'] == 'POLY' and kind == 'RADIUS' and d.get('radius') == 'bore' and solid.get('bore') and sid in frames:
            # the radius of a prism's hole runs from the axis to the rim on the top face, level with it, to the screen's right
            Tx, Ty = frames[sid]
            cs = project((solid['bore']['cx'], solid['bore']['cy'], solid['height']))
            want = ((Tx + scale * cs[0], Ty - scale * cs[1]), (Tx + scale * (cs[0] + solid['bore']['radius']), Ty - scale * cs[1]))
            got = ((_num(el, 'x1'), _num(el, 'y1')), (_num(el, 'x2'), _num(el, 'y2')))
            if any(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) > POS_TOL for i in (0, 1)): ctx['errors'].append('SOLID_DIM_LINE_MISMATCH:' + dim + ':RADIUS')
            continue
        if solid is None or solid['cat'] == 'POLY' or sid not in frames or solid.get('cut'):
            continue
        Tx, Ty = frames[sid]
        cos_p = math.cos(PITCH)
        lift = solid.get('lift', 0.0)
        y_of = lambda z: Ty - scale * (z + lift) * cos_p
        if kind == 'HEIGHT':
            if axis_carries(ctx, solid):
                ctx['errors'].append('SOLID_DIM_LINE_UNEXPECTED:' + dim)   # the stack's axis carries this height: no second line over it
                continue
            want = ((Tx, y_of(0.0)), (Tx, y_of(solid['height'])))
            if d.get('side') is not None:
                # outside the solid on its LEFT or RIGHT: the dimension line is 26 px beyond the widest side (kept inside the safe margin) and an extension line, level with each
                # circle, runs from it to the solid's side there (the axis at an apex)
                sgn = -1.0 if d['side'] == 'LEFT' else 1.0
                xs = Tx + sgn * scale * max(solid['r0'], solid['r1'])
                width = float(root.get('width') or 0)
                tier = tiers.get(k, 0)
                xd = max(SAFE_PX + 2, xs - 26 - OUTSIDE_STEP * tier) if sgn < 0 else min(width - SAFE_PX - 2, xs + 26 + OUTSIDE_STEP * tier)
                want = ((xd, y_of(0.0)), (xd, y_of(solid['height'])))
                exts = [e for e in root.iter(NS + 'line') if e.get('data-role') == 'dim-ext' and e.get('data-dim') == dim]
                for z, rad in ((0.0, solid['r0']), (solid['height'], solid['r1'])):
                    start, end = (xd, y_of(z)), (Tx + sgn * scale * rad, y_of(z))
                    if not any(_same_segment((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')), start, end) for e in exts): ctx['errors'].append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
                if len(exts) != 2: ctx['errors'].append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
        elif kind == 'LEVEL':
            mm = re.fullmatch(r'(\d+)/(\d+)', section.get('at') or '')
            if not mm:
                continue
            zl = int(mm.group(1)) / int(mm.group(2)) * solid['height']
            # level:"top" dimensions the part above the plane (apex/top down to the section)
            z0, z1 = (zl, solid['height']) if d.get('level') == 'top' else (0.0, zl)
            want = ((Tx, y_of(z0)), (Tx, y_of(z1)))
            if d.get('side') in ('LEFT', 'RIGHT'):
                # outside the solid on that side: the dimension line is 26 px (a tier of 64 px more for each shorter dimension on the same side) beyond the widest side, and an extension line, level with each end,
                # runs from it to the solid's side at that level (the radius there: r0 + (r1 - r0) z / h)
                sgn = -1.0 if d['side'] == 'LEFT' else 1.0
                xs = Tx + sgn * scale * max(solid['r0'], solid['r1'])
                width = float(root.get('width') or 0)
                tier = tiers.get(k, 0)
                xd = max(SAFE_PX + 2, xs - 26 - OUTSIDE_STEP * tier) if sgn < 0 else min(width - SAFE_PX - 2, xs + 26 + OUTSIDE_STEP * tier)
                want = ((xd, y_of(z0)), (xd, y_of(z1)))
                exts = [e for e in root.iter(NS + 'line') if e.get('data-role') == 'dim-ext' and e.get('data-dim') == dim]
                for z in (z0, z1):
                    rad = solid['r0'] + (solid['r1'] - solid['r0']) * z / solid['height']
                    start, end = (xd, y_of(z)), (Tx + sgn * scale * rad, y_of(z))
                    if not any(_same_segment((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')), start, end) for e in exts): ctx['errors'].append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
                if len(exts) != 2: ctx['errors'].append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
        else:
            if d.get('radius') in ('center', 'bottom', 'top', 'bore'):
                # a radius runs from the axis to the rim of its circle, level with that circle
                which = d['radius']
                zr, rr = (solid['cz'], solid['r0']) if which == 'center' else ((0.0, solid['r0']) if which == 'bottom' else (solid['height'], solid['bore']) if which == 'bore' else (solid['height'], solid['r1']))
                cs = project((solid['hx'], solid['hy'], lift + zr)) if which == 'center' else project((0.0, 0.0, lift + zr))   # the centre of the circle on the screen (a ball off the axis: its own)
                want = ((Tx + scale * (cs[0] - (rr if d.get('diameterDim') else 0.0)), Ty - scale * cs[1]), (Tx + scale * (cs[0] + rr), Ty - scale * cs[1]))
                if d.get('diameterDim') and d.get('side') in ('TOP', 'BOTTOM'):
                    # a diameter written outside: 22 px above the top of the circle's ellipse or below its bottom, an extension line from each extreme of the circle up to it
                    cxp, cyp = Tx + scale * cs[0], Ty - scale * cs[1]
                    yl = cyp + scale * rr * math.sin(PITCH) + 22.0 if d['side'] == 'BOTTOM' else cyp - scale * rr * math.sin(PITCH) - 22.0
                    want = ((cxp - scale * rr, yl), (cxp + scale * rr, yl))
                    exts = [e for e in root.iter(NS + 'line') if e.get('data-role') == 'dim-ext' and e.get('data-dim') == dim]
                    for sx in (-1.0, 1.0):
                        start, end = (cxp + sx * scale * rr, cyp), (cxp + sx * scale * rr, yl)
                        if not any(_same_segment((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')), start, end) for e in exts): ctx['errors'].append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
                    if len(exts) != 2: ctx['errors'].append('SOLID_DIM_EXTENSION_MISMATCH:' + dim)
                got = ((_num(el, 'x1'), _num(el, 'y1')), (_num(el, 'x2'), _num(el, 'y2')))
                if any(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) > POS_TOL for i in (0, 1)): ctx['errors'].append('SOLID_DIM_LINE_MISMATCH:' + dim + ':' + str(kind))
                continue
            if d.get('radius') != 'level':
                continue
            mm = re.fullmatch(r'(\d+)/(\d+)', section.get('at') or '')
            if not mm:
                continue
            f = int(mm.group(1)) / int(mm.group(2))
            zl = f * solid['height']
            rl = solid['r0'] + (solid['r1'] - solid['r0']) * f
            want = ((Tx - (scale * rl if d.get('diameterDim') else 0.0), y_of(zl)), (Tx + scale * rl, y_of(zl)))
        got = ((_num(el, 'x1'), _num(el, 'y1')), (_num(el, 'x2'), _num(el, 'y2')))
        if any(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) > POS_TOL for i in (0, 1)):
            ctx['errors'].append('SOLID_DIM_LINE_MISMATCH:' + dim + ':' + str(kind))


# --- the axis of a rotation solid and the words written on the figure (labels:[{text,at}], axis:{label}) ----------------------------------------------------
# The axis is a dash-dot line along the solid's own axis, AXIS_EXT of the height beyond the bottom and beyond the top. A text label stands on one target: a vertex
# (open side), the axis / a drawn edge / the slant of a cone (beside the segment, or at the end of a leader that reaches its middle) or a visible face (wholly inside).
# Written here from the plan and the final SVG alone: the targets are re-derived from the plan, never read back from the SVG's own attributes.
AXIS_EXT = 0.14
SAFE_PX = 10.0   # the figure's safe margin
AXIS_DASH = '10 3 2 3'
TEXT_LABEL = re.compile(r'^[가-힣A-Za-z0-9 ·().,]{1,20}$')   # this observer's own copy of the text-label alphabet (A11: up to 20 characters)
FORMULA_LABEL = re.compile(r'^[A-Za-z0-9 .,()=+×√]{1,20}$')   # and of the formula label: no Hangul, a sign of an expression, set in the math face


def is_formula_label(text):
    return bool(FORMULA_LABEL.fullmatch(text)) and text.strip() == text and re.search(r'[=+×√]', text) is not None and not re.search(r'√(?![0-9A-Za-z])', text) and not re.search(r'√[0-9A-Za-z]*√', text)


def formula_tex(text):
    return re.sub(r'√([0-9]+|[A-Za-z])', lambda m: '\\sqrt{' + m.group(1) + '}', text.replace('×', '\\times '))

TEXT_NEAR_VERTEX = 34.0   # px from the vertex to the nearest edge of its word's box
TEXT_NEAR_SEGMENT = 34.0  # px from the segment to the nearest edge of its word's box


def planned_text_labels(plan, solids, norm):
    """([(id, kind, text, target, extra)], the ids of the solids whose axis is drawn): the axis words of the solids first, then labels:[...], numbered tl1, tl2, ..."""
    out, axes = [], set()
    rev = [x for x in solids if x['cat'] == 'REV']
    polys = [x for x in solids if x['cat'] == 'POLY']
    for solid in solids:
        if solid.get('axis') is not None:
            axes.add(solid['id'])
            if solid['axis'].get('label') is not None: out.append(('AXIS', solid['axis']['label'], solid['id'], {'solid': solid['id']}))
    # the name written inside a tinted base, after the axis words
    for solid in solids:
        bf = solid.get('base_fill')
        if bf and bf.get('label') is not None: out.append(('BASE', bf['label'], solid['id'] + '|base', {'solid': solid['id'], 'face': bf['face']}))

    def pick(pool, sid, code):
        found = next((x for x in pool if x['id'] == sid), None) if sid is not None else (pool[0] if len(pool) == 1 else None)
        if found is None: raise ValueError(code)
        return found
    for entry in plan.get('labels') or []:
        text, at = entry['text'], entry['at']
        if not isinstance(text, str) or text.strip() != text or not (TEXT_LABEL.fullmatch(text) or is_formula_label(text)): raise ValueError('SOLID_LABEL_TEXT_INVALID')
        if isinstance(at, str):
            key = norm(at, 'SOLID_LABEL_AT_UNKNOWN:' + at[:16])
            out.append(('VERTEX', text, key, {'key': key}))
        elif at.get('edge') is not None:
            pair = at['edge']
            a, b = norm(pair[0], 'SOLID_LABEL_AT_UNKNOWN'), norm(pair[1], 'SOLID_LABEL_AT_UNKNOWN')
            out.append(('EDGE', text, join_keys([a, b]), {'a': a, 'b': b}))
        elif at.get('axis') is not None:
            owner = pick(rev, at.get('solid'), 'SOLID_LABEL_AXIS_UNSUPPORTED')
            axes.add(owner['id'])
            out.append(('AXIS', text, owner['id'], {'solid': owner['id']}))
        elif at.get('slant') is not None:
            owner = pick([x for x in rev if x['kind'] in ('CONE', 'CONE_FRUSTUM')], at.get('solid'), 'SOLID_LABEL_SLANT_UNSUPPORTED')
            out.append(('SLANT', text, owner['id'], {'solid': owner['id']}))
        elif at.get('face') is not None:
            owner = pick(polys, at.get('solid'), 'SOLID_LABEL_FACE_UNSUPPORTED')
            out.append(('FACE', text, owner['id'] + '|' + at['face'], {'solid': owner['id'], 'face': at['face']}))
        else: raise ValueError('SOLID_LABEL_AT_INVALID')
    return [('text-tl%d' % (k + 1),) + item for k, item in enumerate(out)], axes


def _face_polygon_px(solid, face, frame, scale):
    """the outline of a face of a polyhedron in px and whether it faces the viewer (outward normal, taken away from the solid's middle, against the viewing direction)"""
    names = face_names(solid)
    if face not in names: raise ValueError('SOLID_LABEL_FACE_UNKNOWN')
    cycle = solid['faces'][names.index(face)]
    P = [solid['verts'][i][1] for i in cycle]
    n = (0.0, 0.0, 0.0)
    for i in range(len(P)): n = vadd(n, vcross(P[i], P[(i + 1) % len(P)]))
    n = vunit(n)
    middle = vmul(tuple(sum(v[1][k] for v in solid['verts']) for k in range(3)), 1.0 / len(solid['verts']))
    centre = vmul(tuple(sum(q[k] for q in P) for k in range(3)), 1.0 / len(P))
    if vdot(n, vsub(centre, middle)) < 0: n = vmul(n, -1.0)
    Tx, Ty = frame
    pts = []
    for q in P:
        pr = project(q)
        pts.append((Tx + scale * pr[0], Ty - scale * pr[1]))
    return pts, vdot(n, VIEW) > 0.02


def check_axes_and_text_labels(plan, ctx):
    errors, root, boxes = ctx['errors'], ctx['root'], ctx['boxes']
    frames, scale = ctx.get('px') or {}, ctx.get('scale')
    solids = ctx.get('solids') or []
    by_id = {x['id']: x for x in solids}
    norm = ctx.get('norm') or (lambda x, unknown='SOLID_NAME_UNKNOWN': x)
    try: planned, axes = planned_text_labels(plan, solids, norm)
    except (ValueError, KeyError, TypeError, IndexError) as error:
        errors.append('SOLID_TEXT_LABEL_PLAN_UNRESOLVED:' + str(error)[:60])
        return
    if scale is None: return
    # axis lines: one per solid whose axis is drawn, on the solid's own axis, dash-dot
    drawn_axis = {}
    for el in root.iter(NS + 'line'):
        if el.get('data-role') == 'axis-line': drawn_axis.setdefault(el.get('data-solid'), []).append(el)
    if set(drawn_axis) != axes or any(len(v) != 1 for v in drawn_axis.values()): errors.append('SOLID_AXIS_SET_MISMATCH')
    axis_px = {}
    cos_p = math.cos(PITCH)
    for sid in axes:
        solid = by_id.get(sid)
        if solid is None or solid['cat'] == 'POLY' or sid not in frames:
            errors.append('SOLID_AXIS_SOLID_UNKNOWN:' + str(sid))
            continue
        Tx, Ty = frames[sid]
        total = (solid.get('axis') or {}).get('span', solid['height'])   # a stack's axis runs through the whole stack, from its foot
        ext = AXIS_EXT * total
        want = ((Tx, Ty - scale * (-ext) * cos_p), (Tx, Ty - scale * (total + ext) * cos_p))
        axis_px[sid] = want
        els = drawn_axis.get(sid)
        if not els: continue
        got = ((_num(els[0], 'x1'), _num(els[0], 'y1')), (_num(els[0], 'x2'), _num(els[0], 'y2')))
        if any(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) > POS_TOL for i in (0, 1)): errors.append('SOLID_AXIS_LINE_MISMATCH:' + sid)
        if els[0].get('stroke-dasharray') != AXIS_DASH: errors.append('SOLID_AXIS_NOT_DASH_DOT:' + sid)
    drawn = {g.get('id'): g for g in ctx['labels'] if g.get('data-label-role') == 'text-label'}
    if sorted(drawn) != sorted(item[0] for item in planned): errors.append('SOLID_TEXT_LABEL_SET_MISMATCH')
    named = ctx.get('named') or {}
    for lid, kind, text, target, extra in planned:
        g = drawn.get(lid)
        if g is None: continue
        if kind not in ('AXIS', 'BASE') and is_formula_label(text):
            # a formula is set in the math face: its TeX is the text with the root and times signs written out
            if g.get('data-tex') != formula_tex(text) or g.get('data-value') != text or g.get('data-text') is not None: errors.append('SOLID_TEXT_LABEL_TEXT_MISMATCH:' + lid)
        elif kind in ('AXIS', 'BASE') and re.fullmatch(r'[A-Za-z]', text):
            # a single letter on the axis (the rotation axis l) is a math symbol, set in italics
            if g.get('data-tex') != text or g.get('data-value') != text or g.get('data-text') is not None: errors.append('SOLID_TEXT_LABEL_TEXT_MISMATCH:' + lid)
        elif g.get('data-text') != text or g.get('data-value') != text: errors.append('SOLID_TEXT_LABEL_TEXT_MISMATCH:' + lid)
        if g.get('data-at-kind') != kind or g.get('data-target') != target: errors.append('SOLID_TEXT_LABEL_TARGET_MISMATCH:' + lid)
        box = boxes.get(lid)
        if box is None: continue
        if kind == 'VERTEX':
            if target not in named:
                errors.append('SOLID_TEXT_LABEL_TARGET_UNKNOWN:' + lid)
                continue
            anchor = named[target][1]
            leader = next((e for e in root.iter(NS + 'line') if e.get('data-role') == 'leader' and e.get('data-label') == lid), None)
            if (g.get('data-leader') == '1') != (leader is not None): errors.append('SOLID_LEADER_MISMATCH:' + lid)
            if leader is not None:
                p0, p1 = (_num(leader, 'x1'), _num(leader, 'y1')), (_num(leader, 'x2'), _num(leader, 'y2'))
                if math.hypot(p1[0] - anchor[0], p1[1] - anchor[1]) > 1.5 or _box_seg_dist(box, p0, p0) > 2.5: errors.append('SOLID_LEADER_NOT_ATTACHED:' + lid)
                continue
            d = _box_seg_dist(box, anchor, anchor)
            if d < 1.5: errors.append('SOLID_TEXT_LABEL_ON_TARGET:' + lid)
            if d > TEXT_NEAR_VERTEX: errors.append('SOLID_TEXT_LABEL_FAR_FROM_TARGET:' + lid)
            continue
        if kind == 'BASE':
            # the name of a tinted base stands wholly inside the base's ellipse
            solid = by_id.get(extra['solid'])
            if solid is None or extra['solid'] not in frames or solid['cat'] != 'REV':
                errors.append('SOLID_TEXT_LABEL_TARGET_UNKNOWN:' + lid)
                continue
            top = extra['face'] == 'TOP'
            Tx, Ty = frames[extra['solid']]
            rad = solid['r1'] if top else solid['r0']
            cx, cy = Tx, Ty - scale * (solid['lift'] + (solid['height'] if top else 0.0)) * math.cos(PITCH)
            rx, ry = scale * rad, scale * rad * math.sin(PITCH)
            x, y, w, h = box
            inside = lambda p: ((p[0] - cx) / max(rx - 1.0, 1e-6)) ** 2 + ((p[1] - cy) / max(ry - 1.0, 1e-6)) ** 2 <= 1.0
            if not all(inside(c) for c in ((x, y), (x + w, y), (x, y + h), (x + w, y + h), (x + w / 2, y + h / 2))): errors.append('SOLID_TEXT_LABEL_OUTSIDE_BASE:' + lid)
            continue
        if kind == 'FACE':
            solid = by_id.get(extra['solid'])
            if solid is None or extra['solid'] not in frames:
                errors.append('SOLID_TEXT_LABEL_TARGET_UNKNOWN:' + lid)
                continue
            try: pts, front = _face_polygon_px(solid, extra['face'], frames[extra['solid']], scale)
            except ValueError as error:
                errors.append(str(error) + ':' + lid)
                continue
            if not front: errors.append('SOLID_TEXT_LABEL_FACE_HIDDEN:' + lid)
            x, y, w, h = box
            if not all(_inside_region(('poly', pts), c, 1.0) for c in ((x, y), (x + w, y), (x, y + h), (x + w, y + h), (x + w / 2, y + h / 2))): errors.append('SOLID_TEXT_LABEL_OUTSIDE_FACE:' + lid)
            continue
        if kind == 'AXIS': seg = axis_px.get(extra['solid'])
        elif kind == 'EDGE': seg = (named[extra['a']][1], named[extra['b']][1]) if extra['a'] in named and extra['b'] in named else None
        else:
            sil = [e for e in root.iter(NS + 'line') if e.get('data-role') == 'silhouette' and e.get('data-side') == 'RIGHT' and e.get('data-solid') == extra['solid']]
            seg = ((_num(sil[0], 'x1'), _num(sil[0], 'y1')), (_num(sil[0], 'x2'), _num(sil[0], 'y2'))) if sil else None
        if seg is None:
            errors.append('SOLID_TEXT_LABEL_TARGET_UNKNOWN:' + lid)
            continue
        leader = next((e for e in root.iter(NS + 'line') if e.get('data-role') == 'leader' and e.get('data-label') == lid), None)
        if (g.get('data-leader') == '1') != (leader is not None): errors.append('SOLID_LEADER_MISMATCH:' + lid)
        if leader is not None:
            p0, p1 = (_num(leader, 'x1'), _num(leader, 'y1')), (_num(leader, 'x2'), _num(leader, 'y2'))
            if _seg_dist(p1, seg[0], seg[1]) > 1.5 or _box_seg_dist(box, p0, p0) > 2.5: errors.append('SOLID_LEADER_NOT_ATTACHED:' + lid)
            mid = ((seg[0][0] + seg[1][0]) / 2, (seg[0][1] + seg[1][1]) / 2)
            if _seg_dist(mid, p1, p1) > 1.5: errors.append('SOLID_LEADER_NOT_AT_MIDDLE:' + lid)
        else:
            dist = _box_seg_dist(box, seg[0], seg[1])
            if dist > TEXT_NEAR_SEGMENT: errors.append('SOLID_TEXT_LABEL_FAR_FROM_TARGET:' + lid)
            if dist < 1.0: errors.append('SOLID_TEXT_LABEL_ON_TARGET:' + lid)


# --- equal slants of a cone (marks.equalSlant): the same ticks on the left and right silhouette ------------------------------------------------------------
SLANT_TICK = 11.0   # px: a tick is this long, perpendicular to the slant, 5 px apart when there are several, centred on the slant's middle


def planned_slant_marks(plan, solids):
    """[(mark id, solid id, count)]: equalSlant is true, one {solid?,count?} or a list of those; a group with no solid is the only cone or cone frustum"""
    raw = (plan.get('marks') or {}).get('equalSlant')
    if raw is None: return []
    items = [{}] if raw is True else raw if isinstance(raw, list) else [raw]
    cones = [x for x in solids if x['kind'] in ('CONE', 'CONE_FRUSTUM')]
    out = []
    for k, g in enumerate(items):
        owner = next((x for x in cones if x['id'] == g.get('solid')), None) if g.get('solid') is not None else (cones[0] if len(cones) == 1 else None)
        if owner is None: raise ValueError('SOLID_MARK_SLANT_UNSUPPORTED')
        out.append((g.get('id') or 'es%d' % (k + 1), owner['id'], g.get('count', 1)))
    return out


def check_slant_marks(plan, ctx):
    errors, root = ctx['errors'], ctx['root']
    try: planned = planned_slant_marks(plan, ctx.get('solids') or [])
    except (ValueError, KeyError, TypeError, AttributeError) as error:
        errors.append('SOLID_SLANT_MARK_PLAN_UNRESOLVED:' + str(error)[:60])
        return
    ticks = {}
    for el in root.iter(NS + 'line'):
        if el.get('data-role') == 'slant-mark': ticks.setdefault((el.get('data-mark'), el.get('data-solid'), el.get('data-side')), []).append(el)
    want_keys = {(mid, sid, side) for mid, sid, _ in planned for side in ('LEFT', 'RIGHT')}
    if set(ticks) != want_keys: errors.append('SOLID_SLANT_MARK_SET_MISMATCH')
    for mid, sid, count in planned:
        sils = {}
        for side in ('LEFT', 'RIGHT'):
            sil = [e for e in root.iter(NS + 'line') if e.get('data-role') == 'silhouette' and e.get('data-solid') == sid and e.get('data-side') == side]
            if len(sil) != 1:
                errors.append('SOLID_SLANT_MARK_SILHOUETTE_MISSING:%s:%s' % (sid, side))
                continue
            sils[side] = ((_num(sil[0], 'x1'), _num(sil[0], 'y1')), (_num(sil[0], 'x2'), _num(sil[0], 'y2')))
        if len(sils) == 2:
            lengths = [math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in sils.values()]
            # the two slants of a cone of revolution are as long as each other: read from the drawn silhouette lines
            if abs(lengths[0] - lengths[1]) > 2 * POS_TOL: errors.append('SOLID_SLANT_MARK_UNEQUAL:%s:%.2f:%.2f' % (sid, lengths[0], lengths[1]))
        for side, (a, b) in sils.items():
            els = ticks.get((mid, sid, side), [])
            if sorted(int(e.get('data-mark-index') or 0) for e in els) != list(range(1, count + 1)) or any(int(e.get('data-mark-count') or 0) != count for e in els):
                errors.append('SOLID_SLANT_MARK_COUNT:%s:%s' % (mid, side))
                continue
            dx, dy = b[0] - a[0], b[1] - a[1]
            L = math.hypot(dx, dy)
            ux, uy = dx / L, dy / L
            mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
            for el in els:
                i = int(el.get('data-mark-index'))
                p, q = (_num(el, 'x1'), _num(el, 'y1')), (_num(el, 'x2'), _num(el, 'y2'))
                tx, ty = p[0] - q[0], p[1] - q[1]
                if abs(tx * ux + ty * uy) > 1e-3 * max(1.0, math.hypot(tx, ty)): errors.append('SOLID_SLANT_MARK_NOT_PERPENDICULAR:%s:%s' % (mid, side))
                if abs(math.hypot(tx, ty) - SLANT_TICK) > POS_TOL: errors.append('SOLID_SLANT_MARK_SIZE:%s:%s' % (mid, side))
                shift = (i - 1 - (count - 1) / 2) * 5.0   # i counts from 1
                want = (mx + ux * shift, my + uy * shift)
                c = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
                if math.hypot(c[0] - want[0], c[1] - want[1]) > POS_TOL: errors.append('SOLID_SLANT_MARK_NOT_AT_MIDDLE:%s:%s' % (mid, side))


# --- a sphere cut by planes through its centre (cut:{kind,facing?}) -----------------------------------------------------------------------------
# The piece is re-derived here from the radius and the cut alone, as a set of points (a ball intersected with half-spaces) and not as the producer's list of
# octants: a face, a rim arc or a radius exists where probes on its two sides disagree about being inside the piece; the depth test samples the ray toward the
# viewer. The SVG is then checked against that: faces, limb stretches, rim arcs and radii (each piece solid or dashed as the depth test says), centre dot.
CUT_KINDS = ('HALF', 'QUARTER', 'OCTANT', 'THREE_QUARTERS', 'SEVEN_EIGHTHS')
CUT_FACING = ('CUT', 'CURVED')
AXIS_VEC = ((1.0, 0.0, 0.0), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0))
PLANE_AXES = {'X': (0, 1, 2), 'Y': (1, 0, 2), 'Z': (2, 0, 1)}   # normal axis, then the two axes inside the plane
CUT_TOL_T = 4e-3           # a piece of a rim arc or radius may end this far (as a fraction of the whole) from where the depth test changes
CUT_FACE_VERTEX_TOL = 1.2  # px


def check_cut_spec(cut):
    if not isinstance(cut, dict) or set(cut) - {'kind', 'facing', 'offset', 'explode', 'axis', 'rightAngle'}: raise ValueError('SOLID_SPHERE_CUT_INVALID')
    if cut.get('explode') is not None: raise ValueError('SOLID_SPHERE_CUT_EXPLODE_UNSUPPORTED')
    if cut.get('offset') not in (None, 0): raise ValueError('SOLID_SPHERE_CUT_OFF_CENTRE')
    if not isinstance(cut.get('kind'), str): raise ValueError('SOLID_SPHERE_CUT_INVALID')
    if cut['kind'] not in CUT_KINDS: raise ValueError('SOLID_SPHERE_CUT_KIND_UNSUPPORTED')
    if cut.get('facing', 'CUT') not in CUT_FACING: raise ValueError('SOLID_SPHERE_CUT_FACING_INVALID')
    # axis: the edge of a wedge (QUARTER, THREE_QUARTERS) lies on this coordinate axis; rightAngle: the two radii perpendicular to that edge and the square between them
    wedge = cut['kind'] in ('QUARTER', 'THREE_QUARTERS')
    if cut.get('axis') is not None and (not isinstance(cut['axis'], str) or cut['axis'] not in ('X', 'Y', 'Z')): raise ValueError('SOLID_SPHERE_CUT_AXIS_INVALID')
    if cut.get('axis') is not None and not wedge: raise ValueError('SOLID_SPHERE_CUT_AXIS_UNSUPPORTED:' + cut['kind'])
    if cut.get('rightAngle') is not None and cut['rightAngle'] not in (True, False): raise ValueError('SOLID_SPHERE_CUT_RIGHT_ANGLE_INVALID')
    if cut.get('rightAngle') is True and not wedge: raise ValueError('SOLID_SPHERE_CUT_RIGHT_ANGLE_UNSUPPORTED:' + cut['kind'])
    return {'kind': cut['kind'], 'facing': cut.get('facing', 'CUT'), 'axis': cut.get('axis') or 'Z', 'rightAngle': cut.get('rightAngle') is True}


def cut_inside(cut, d, r):
    """is the point d (relative to the centre) in the piece: the closed ball meeting the half-spaces of the kind"""
    if vlen(d) > r * (1 + 1e-9): return False
    x, y, z = (-d[0], -d[1], -d[2]) if cut['facing'] == 'CURVED' else d
    # the wedge's edge axis: "Z" as it is, "Y" reads the point as (x, -z, y), "X" as (z, y, x) (so the removed quarter faces the viewer the same way)
    axis = cut.get('axis', 'Z')
    if axis == 'Y': x, y, z = x, -z, y
    elif axis == 'X': x, y, z = z, y, x
    kind = cut['kind']
    if kind == 'HALF': return y >= 0
    if kind == 'QUARTER': return x <= 0 and y >= 0
    if kind == 'OCTANT': return x <= 0 and y >= 0 and z <= 0
    if kind == 'THREE_QUARTERS': return x <= 0 or y >= 0
    return not (x > 0 and y < 0 and z > 0)   # SEVEN_EIGHTHS


def cut_hits(cut, d, r):
    """does the ray from d toward the viewer pass through the piece (sampled along the part of it that lies inside the ball)"""
    b = vdot(d, VIEW)
    disc = b * b - (vdot(d, d) - r * r)
    if disc <= 1e-12: return False
    s = math.sqrt(disc)
    lo, hi = max(-b - s, 1e-7), -b + s
    if hi <= lo + 1e-7: return False
    n = 240
    return any(cut_inside(cut, vadd(d, vmul(VIEW, lo + (hi - lo) * (k + 0.5) / n)), r) for k in range(n))


def _around_axis(cut, k, s, r):
    """the four probes beside the half axis k (sign s) halfway out"""
    _, i, j = PLANE_AXES['XYZ'[k]]
    m = vmul(AXIS_VEC[k], 0.5 * r * s)
    return [cut_inside(cut, vadd(m, vadd(vmul(AXIS_VEC[i], a * 0.01 * r), vmul(AXIS_VEC[j], b * 0.01 * r))), r) for a in (1, -1) for b in (1, -1)]


def cut_features(solid):
    cut, r = check_cut_spec(solid['cut']), solid['r0']
    eps = 1e-3 * r
    faces, creases = {}, {}
    for pid in 'XYZ':
        n, i, j = PLANE_AXES[pid]
        for si in (1, -1):
            for sj in (1, -1):
                e1, e2 = vmul(AXIS_VEC[i], si), vmul(AXIS_VEC[j], sj)
                mid = vmul(vadd(e1, e2), 0.97 * r / math.sqrt(2))
                nrm = AXIS_VEC[n]
                up, down = cut_inside(cut, vadd(mid, vmul(nrm, eps)), r), cut_inside(cut, vsub(mid, vmul(nrm, eps)), r)
                if up == down: continue
                outward = vmul(nrm, -1.0) if up else nrm
                visible = vdot(outward, VIEW) > 1e-9 and not cut_hits(cut, vmul(vadd(e1, e2), 0.45 * r), r)
                faces[pid + ('+' if si > 0 else '-') + ('+' if sj > 0 else '-')] = {'plane': pid, 'e1': e1, 'e2': e2, 'outward': outward, 'visible': visible}
    for k in range(3):
        for s in (1, -1):
            if sum(_around_axis(cut, k, s, r)) in (1, 3): creases[('+' if s > 0 else '-') + 'XYZ'[k]] = {'axis': k, 'sign': s}
    return {'cut': cut, 'faces': faces, 'creases': creases}


def cut_seen_axes(solid):
    """the half axes (k, sign) that belong to the piece and are seen (the depth test along the half axis)"""
    cut, r = check_cut_spec(solid['cut']), solid['r0']
    out = []
    for k in range(3):
        for s in (1, -1):
            if not any(_around_axis(cut, k, s, r)): continue
            if any(cut_hits(cut, vmul(AXIS_VEC[k], u * r * s), r) for u in (0.25, 0.5, 0.75)): continue
            out.append((k, s))
    return out


def cut_radius_axis(solid, half=None):
    """the half axis a radius label lies on: part of the piece, seen, the most horizontal on the screen (the right one when equal); None when none is seen. `half` ("+X") names it."""
    seen = cut_seen_axes(solid)
    if half is not None:
        want = ('XYZ'.index(half[1]), 1 if half[0] == '+' else -1)
        return want if want in seen else None
    best = None
    for k, s in seen:
        sx = vdot(vmul(AXIS_VEC[k], s), SCREEN_X)
        score = (round(abs(sx), 9), 1 if sx > 0 else 0)
        if best is None or score > best[0]: best = (score, (k, s))
    return None if best is None else best[1]


def cut_edge_radii(solid):
    """the radii a wedge's right angle is drawn on: the half axes lying in a cut face (two of the four octants around them stay) that are not the wedge's edge, [(k, sign, seen)]"""
    cut, r = check_cut_spec(solid['cut']), solid['r0']
    feats = cut_features(solid)
    out = []
    for k in range(3):
        for s in (1, -1):
            if ('+' if s > 0 else '-') + 'XYZ'[k] in feats['creases']: continue
            if sum(_around_axis(cut, k, s, r)) != 2: continue
            out.append((k, s, not any(cut_hits(cut, vmul(AXIS_VEC[k], u * r * s), r) for u in (0.25, 0.5, 0.75))))
    return out


def _parse_arc_full(d):
    m = re.fullmatch(r'\s*M\s*(\S+)\s+(\S+)\s*A\s*(\S+)\s+(\S+)\s+(\S+)\s+(\d)\s+(\d)\s+(\S+)\s+(\S+)\s*', d or '')
    if not m: raise ValueError('SOLID_ARC_UNREADABLE')
    x0, y0, rx, ry, rot, large, sweep, x1, y1 = m.groups()
    return float(x0), float(y0), float(rx), float(ry), float(rot), int(large), int(sweep), float(x1), float(y1)


def svg_arc_points(x1, y1, rx, ry, phi_deg, fa, fs, x2, y2, n):
    """points along an SVG elliptical arc (the endpoint-to-centre conversion of the SVG specification)"""
    phi = math.radians(phi_deg)
    cp, sp = math.cos(phi), math.sin(phi)
    dx, dy = (x1 - x2) / 2, (y1 - y2) / 2
    x1p, y1p = cp * dx + sp * dy, -sp * dx + cp * dy
    rx, ry = abs(rx), abs(ry)
    lam = (x1p / rx) ** 2 + (y1p / ry) ** 2
    if lam > 1: rx, ry = rx * math.sqrt(lam), ry * math.sqrt(lam)
    num = (rx * ry) ** 2 - (rx * y1p) ** 2 - (ry * x1p) ** 2
    den = (rx * y1p) ** 2 + (ry * x1p) ** 2
    co = math.sqrt(max(0.0, num / den)) if den else 0.0
    if fa == fs: co = -co
    cxp, cyp = co * rx * y1p / ry, -co * ry * x1p / rx
    cx, cy = cp * cxp - sp * cyp + (x1 + x2) / 2, sp * cxp + cp * cyp + (y1 + y2) / 2
    th1 = math.atan2((y1p - cyp) / ry, (x1p - cxp) / rx)
    th2 = math.atan2((-y1p - cyp) / ry, (-x1p - cxp) / rx)
    dth = th2 - th1
    if fs == 0 and dth > 0: dth -= 2 * math.pi
    elif fs == 1 and dth < 0: dth += 2 * math.pi
    out = []
    for k in range(n + 1):
        th = th1 + dth * k / n
        out.append((cx + cp * rx * math.cos(th) - sp * ry * math.sin(th), cy + sp * rx * math.cos(th) + cp * ry * math.sin(th)))
    return out


def _parse_subpaths(d):
    subs = []
    for chunk in re.findall(r'M([^M]*)', d or ''):
        body = chunk.strip()
        if body.endswith('Z'): body = body[:-1]
        pts = []
        for part in body.split('L'):
            nums = part.split()
            if len(nums) != 2: raise ValueError('SOLID_CUT_FACE_PATH_UNREADABLE')
            pts.append((float(nums[0]), float(nums[1])))
        subs.append(pts)
    return subs


def _unit_circle_arc_ok(pts, centre_px, scale, e1, e2, r, t0, t1, errors, ident):
    """every point of a drawn arc lies on the projection of the circle through e1, e2 about the centre, within the angles t0..t1 (fractions of a quarter turn)"""
    p1, p2 = project(e1), project(e2)
    a, b, c, d = scale * p1[0], scale * p2[0], -scale * p1[1], -scale * p2[1]
    det = a * d - b * c
    if abs(det) < 1e-9:
        errors.append('SOLID_SPHERE_CUT_ARC_DEGENERATE:' + ident)
        return
    for (x, y) in pts:
        vx, vy = x - centre_px[0], y - centre_px[1]
        u, w = (d * vx - b * vy) / det, (-c * vx + a * vy) / det
        if abs(math.hypot(u, w) - r) * scale > 1.0:
            errors.append('SOLID_SPHERE_CUT_ARC_OFF_CIRCLE:' + ident)
            return
        ang = math.atan2(w, u) / (math.pi / 2)
        if ang < t0 - 0.02 or ang > t1 + 0.02:
            errors.append('SOLID_SPHERE_CUT_ARC_OUT_OF_SPAN:' + ident)
            return


def _cut_pieces(root, sid, role, tag):
    out = {}
    for e in root.iter(NS + tag):
        if e.get('data-solid') == sid and e.get('data-role') == role: out.setdefault(e.get('data-arc') if tag == 'path' else e.get('data-edge'), []).append(e)
    return out


def _cut_frame(solid, root, errors):
    """scale and translation of a cut sphere from its own rim arcs and radii: the longest piece, drawn between the two points it should join"""
    sid, r = solid['id'], solid['r0']
    best = None
    for ident, els in _cut_pieces(root, sid, 'cut-arc', 'path').items():
        if not ident or len(ident) != 3: continue
        n, i, j = PLANE_AXES[ident[0]]
        e1, e2 = vmul(AXIS_VEC[i], 1 if ident[1] == '+' else -1), vmul(AXIS_VEC[j], 1 if ident[2] == '+' else -1)
        for e in els:
            t0, t1 = _num(e, 'data-t0'), _num(e, 'data-t1')
            x0, y0, _rx, _ry, _rot, _l, _s, x1, y1 = _parse_arc_full(e.get('d'))
            a = tuple(r * (math.cos(t0 * math.pi / 2) * e1[k] + math.sin(t0 * math.pi / 2) * e2[k]) for k in range(3))
            b = tuple(r * (math.cos(t1 * math.pi / 2) * e1[k] + math.sin(t1 * math.pi / 2) * e2[k]) for k in range(3))
            pa, pb = project(a), project(b)
            want = math.hypot(pb[0] - pa[0], pb[1] - pa[1])
            if want > 1e-6 and (best is None or want > best[0]): best = (want, math.hypot(x1 - x0, y1 - y0) / want, (x0, y0), a)
    for ident, els in _cut_pieces(root, sid, 'cut-crease', 'line').items():
        if not ident or len(ident) != 2 or ident[1] not in 'XYZ': continue
        k = 'XYZ'.index(ident[1])
        sign = 1 if ident[0] == '+' else -1
        for e in els:
            t0, t1 = _num(e, 'data-t0'), _num(e, 'data-t1')
            a, b = vmul(AXIS_VEC[k], sign * r * t0), vmul(AXIS_VEC[k], sign * r * t1)
            pa, pb = project(a), project(b)
            want = math.hypot(pb[0] - pa[0], pb[1] - pa[1])
            if want > 1e-6 and (best is None or want > best[0]): best = (want, math.hypot(_num(e, 'x2') - _num(e, 'x1'), _num(e, 'y2') - _num(e, 'y1')) / want, (_num(e, 'x1'), _num(e, 'y1')), a)
    if best is None:
        errors.append('SOLID_NO_CURVES:' + sid)
        return None, None
    S, start, a = best[1], best[2], best[3]
    qa = project(a)
    centre = (start[0] - S * qa[0], start[1] + S * qa[1])
    q = project((0.0, 0.0, r))
    return S, (centre[0] - S * q[0], centre[1] + S * q[1])


def check_cut_sphere(solid, root, px, scale, errors, segments, plan_dims=None):
    sid, r = solid['id'], solid['r0']
    feats = cut_features(solid)
    cut = feats['cut']
    C = px((0.0, 0.0, r))

    def loc(v):
        q = project(v)
        return (C[0] + scale * q[0], C[1] - scale * q[1])

    def arc_at(ident, t):
        f = feats['faces'][ident]
        th = t * math.pi / 2
        return tuple(r * (math.cos(th) * f['e1'][k] + math.sin(th) * f['e2'][k]) for k in range(3))
    # the elements of this solid are all known roles
    for e in root.iter():
        if e.get('data-solid') == sid and e.get('data-role') not in ('cut-face', 'cut-arc', 'cut-crease', 'sphere-limb', 'center-dot', 'dim-line', 'cut-radius', 'cut-right-angle'):
            errors.append('SOLID_SPHERE_CUT_ELEMENT_UNKNOWN:%s:%s' % (sid, e.get('data-role')))
    # rim arcs: one set of pieces per boundary quarter-disk, tiling the arc, each solid or dashed as the depth test says
    arcs = _cut_pieces(root, sid, 'cut-arc', 'path')
    if set(arcs) != set(feats['faces']): errors.append('SOLID_SPHERE_CUT_ARC_SET_MISMATCH:%s:%s' % (sorted(set(arcs) ^ set(feats['faces']))[:6], sid))
    for ident, els in arcs.items():
        if ident not in feats['faces']: continue
        f = feats['faces'][ident]
        runs = []
        for e in els:
            t0, t1 = _num(e, 'data-t0'), _num(e, 'data-t1')
            x0, y0, rx, ry, rot, large, sweep, x1, y1 = _parse_arc_full(e.get('d'))
            if large != 0: errors.append('SOLID_SPHERE_CUT_ARC_FLAGS:' + ident)
            for (got, want) in (((x0, y0), loc(arc_at(ident, t0))), ((x1, y1), loc(arc_at(ident, t1)))):
                if math.hypot(got[0] - want[0], got[1] - want[1]) > POS_TOL: errors.append('SOLID_SPHERE_CUT_ARC_ENDPOINT_OFF:' + ident)
            drawn = svg_arc_points(x0, y0, rx, ry, rot, large, sweep, x1, y1, 12)
            _unit_circle_arc_ok(drawn, C, scale, f['e1'], f['e2'], r, t0, t1, errors, ident)
            segments.extend((drawn[k], drawn[k + 1]) for k in range(len(drawn) - 1))
            votes = sum(1 for k in range(5) if cut_hits(cut, arc_at(ident, t0 + (t1 - t0) * (k + 0.5) / 5), r))
            _stroke_ok(e, votes >= 3, errors, ident)
            if votes not in (0, 5) and (t1 - t0) * math.pi / 2 * r * scale > 1.5: errors.append('SOLID_SPHERE_CUT_PIECE_STRADDLES:' + ident)
            runs.append((t0, t1, _dashed(e)))
        runs.sort()
        if runs and (abs(runs[0][0]) > CUT_TOL_T or abs(runs[-1][1] - 1) > CUT_TOL_T or any(abs(runs[k + 1][0] - runs[k][1]) > CUT_TOL_T for k in range(len(runs) - 1))): errors.append('SOLID_SPHERE_CUT_ARC_NOT_COVERED:' + ident)
        n = 200
        want_hidden = sum(1 for k in range(n) if cut_hits(cut, arc_at(ident, (k + 0.5) / n), r)) / n
        if abs(want_hidden - sum(b - a for a, b, dashed in runs if dashed)) > 0.02: errors.append('SOLID_SPHERE_CUT_BREAK_MISMATCH:' + ident)
    # radii where cut faces meet
    creases = _cut_pieces(root, sid, 'cut-crease', 'line')
    if set(creases) != set(feats['creases']): errors.append('SOLID_SPHERE_CUT_CREASE_SET_MISMATCH:%s:%s' % (sorted(set(creases) ^ set(feats['creases']))[:6], sid))
    for ident, els in creases.items():
        if ident not in feats['creases']: continue
        k, sign = feats['creases'][ident]['axis'], feats['creases'][ident]['sign']
        at = lambda t: vmul(AXIS_VEC[k], sign * r * t)
        runs = []
        for e in els:
            t0, t1 = _num(e, 'data-t0'), _num(e, 'data-t1')
            for (got, want) in (((_num(e, 'x1'), _num(e, 'y1')), loc(at(t0))), ((_num(e, 'x2'), _num(e, 'y2')), loc(at(t1)))):
                if math.hypot(got[0] - want[0], got[1] - want[1]) > POS_TOL: errors.append('SOLID_SPHERE_CUT_CREASE_ENDPOINT_OFF:' + ident)
            votes = sum(1 for m in range(5) if cut_hits(cut, at(t0 + (t1 - t0) * (m + 0.5) / 5), r))
            _stroke_ok(e, votes >= 3, errors, ident)
            if votes not in (0, 5) and (t1 - t0) * r * scale > 1.5: errors.append('SOLID_SPHERE_CUT_PIECE_STRADDLES:' + ident)
            runs.append((t0, t1, _dashed(e)))
        runs.sort()
        if runs and (abs(runs[0][0]) > CUT_TOL_T or abs(runs[-1][1] - 1) > CUT_TOL_T or any(abs(runs[k2 + 1][0] - runs[k2][1]) > CUT_TOL_T for k2 in range(len(runs) - 1))): errors.append('SOLID_SPHERE_CUT_CREASE_NOT_COVERED:' + ident)
        n = 200
        want_hidden = sum(1 for m in range(n) if cut_hits(cut, at((m + 0.5) / n), r)) / n
        if abs(want_hidden - sum(b - a for a, b, dashed in runs if dashed)) > 0.02: errors.append('SOLID_SPHERE_CUT_BREAK_MISMATCH:' + ident)
    # the limb: the circle of the sphere the view grazes; drawn exactly where the piece reaches it
    limb = [e for e in root.iter(NS + 'path') if e.get('data-solid') == sid and e.get('data-role') == 'sphere-limb']
    spans = []
    for e in limb:
        x0, y0, rx, ry, large, sweep, x1, y1 = _parse_arc(e.get('d'))
        if abs(rx - scale * r) > POS_TOL or abs(ry - scale * r) > POS_TOL: errors.append('SOLID_SPHERE_OUTLINE_RADIUS:' + sid)
        angs = []
        for (x, y) in ((x0, y0), (x1, y1)):
            if abs(math.hypot(x - C[0], y - C[1]) - scale * r) > POS_TOL: errors.append('SOLID_SPHERE_OUTLINE_OFF:' + sid)
            angs.append(math.atan2(-(y - C[1]), x - C[0]) % (2 * math.pi))
        span = (angs[1] - angs[0]) % (2 * math.pi)
        if sweep != 0 or large != (1 if span > math.pi else 0): errors.append('SOLID_ARC_FLAGS_INCONSISTENT:' + str(e.get('id')))
        spans.append((angs[0], span))
        for k in range(25):
            a0, a1 = angs[0] + span * k / 25, angs[0] + span * (k + 1) / 25
            segments.append(((C[0] + scale * r * math.cos(a0), C[1] - scale * r * math.sin(a0)), (C[0] + scale * r * math.cos(a1), C[1] - scale * r * math.sin(a1))))
        mid = angs[0] + span / 2
        q = tuple(r * (math.cos(mid) * SCREEN_X[k] + math.sin(mid) * SCREEN_Y[k]) for k in range(3))
        octant = ''.join('+' if v >= 0 else '-' for v in q)
        if e.get('data-octant') != octant: errors.append('SOLID_SPHERE_CUT_LIMB_OCTANT:' + str(e.get('id')))
    n = 720
    for k in range(n):
        phi = 2 * math.pi * (k + 0.5) / n
        v = tuple(r * (math.cos(phi) * SCREEN_X[m] + math.sin(phi) * SCREEN_Y[m]) for m in range(3))
        want = cut_inside(cut, v, r)
        # a sample within a degree of the end of a drawn stretch or of a coordinate plane may fall either way
        near_end = any(min((phi - a) % (2 * math.pi), (a - phi) % (2 * math.pi)) < math.radians(1.0) or min((phi - (a + s)) % (2 * math.pi), ((a + s) - phi) % (2 * math.pi)) < math.radians(1.0) for a, s in spans)
        near_plane = any(abs(c) < 0.02 * r for c in v)
        got = any(((phi - a) % (2 * math.pi)) <= s for a, s in spans)
        if got != want and not near_end and not near_plane:
            errors.append('SOLID_SPHERE_CUT_LIMB_MISMATCH:' + sid)
            break
    # flat faces: exactly the seen boundary quarter-disks; quarter-disks of one plane that face one way and touch along a radius are one fill (a half-disk, three
    # quarters, a whole disk), painted beneath the strokes and exactly covering their quarter-disks
    QUAD = {'++': 0, '-+': 1, '--': 2, '+-': 3}
    groups = {}
    for ident, f in feats['faces'].items():
        if f['visible']: groups.setdefault((f['plane'], f['outward']), []).append(ident)
    expected = {}
    for (plane, outward), idents in groups.items():
        have = {QUAD[i[1:]] for i in idents}
        if len(have) == 4: runs = [(0, 4)]
        else:
            runs = []
            for k in sorted(have):
                if (k - 1) % 4 not in have:
                    n = 1
                    while (k + n) % 4 in have: n += 1
                    runs.append((k, n))
        for k0, n in runs:
            expected[frozenset(i for i in idents if (QUAD[i[1:]] - k0) % 4 < n)] = (plane, k0, n)
    order = {id(e): k for k, e in enumerate(root.iter())}
    first_stroke = min([order[id(e)] for e in root.iter() if e.get('data-solid') == sid and e.get('data-role') in ('cut-arc', 'cut-crease', 'sphere-limb')] or [10 ** 9])
    drawn_sets = []
    for e in root.iter(NS + 'path'):
        if e.get('data-solid') != sid or e.get('data-role') != 'cut-face': continue
        ids = frozenset((e.get('data-faces') or '').split())
        drawn_sets.append(ids)
        if order[id(e)] > first_stroke: errors.append('SOLID_SPHERE_CUT_FACE_NOT_BENEATH:' + str(e.get('id')))
        subs = _parse_subpaths(e.get('d'))
        if len(subs) != 1 or ids not in expected:
            errors.append('SOLID_SPHERE_CUT_FACE_PIECES_MISMATCH:' + str(e.get('id')))
            continue
        plane, k0, n = expected[ids]
        _, i_ax, j_ax = PLANE_AXES[plane]
        p1, p2 = project(AXIS_VEC[i_ax]), project(AXIS_VEC[j_ax])
        a_, b_, c_, d_ = scale * p1[0], scale * p2[0], -scale * p1[1], -scale * p2[1]
        det = a_ * d_ - b_ * c_
        coords = [((d_ * (x - C[0]) - b_ * (y - C[1])) / det, (-c_ * (x - C[0]) + a_ * (y - C[1])) / det) for x, y in subs[0]]
        near_centre = [q for q in coords if math.hypot(q[0], q[1]) * scale < CUT_FACE_VERTEX_TOL]
        rim = [q for q in coords if math.hypot(q[0], q[1]) * scale >= CUT_FACE_VERTEX_TOL]
        ok = len(near_centre) == (0 if n == 4 else 1) and len(rim) >= 8 * n
        if ok and any(abs(math.hypot(q[0], q[1]) - r) * scale > CUT_FACE_VERTEX_TOL for q in rim): ok = False
        if ok:
            # the rim vertices run one way round, in steps of at most 8 degrees, and cover exactly the span of their quarter-disks
            angs = [math.degrees(math.atan2(q[1], q[0])) for q in rim]
            steps = [((angs[m + 1] - angs[m] + 180) % 360) - 180 for m in range(len(angs) - 1)]
            if n == 4: steps.append(((angs[0] - angs[-1] + 180) % 360) - 180)
            direction = 1 if sum(steps) > 0 else -1
            if any(st * direction <= 0 or abs(st) > 8.0 for st in steps): ok = False
            if ok and n < 4:
                lo, hi = 90.0 * k0, 90.0 * (k0 + n)
                def near(x, y): return min((x - y) % 360, (y - x) % 360) <= 3.0
                if not ((near(angs[0], lo) and near(angs[-1], hi)) or (near(angs[0], hi) and near(angs[-1], lo))): ok = False
        if ok:
            area = abs(sum(coords[m][0] * coords[(m + 1) % len(coords)][1] - coords[(m + 1) % len(coords)][0] * coords[m][1] for m in range(len(coords)))) / 2
            if abs(area - n * math.pi * r * r / 4) > 0.01 * n * math.pi * r * r / 4: ok = False
        if not ok: errors.append('SOLID_SPHERE_CUT_FACE_SHAPE_MISMATCH:' + str(e.get('id')))
    if sorted(map(sorted, drawn_sets)) != sorted(map(sorted, expected)): errors.append('SOLID_SPHERE_CUT_FACE_SET_MISMATCH:' + sid)
    # the named centre carries a dot; an unnamed one none
    dots = [e for e in root.iter(NS + 'circle') if e.get('data-solid') == sid and e.get('data-role') == 'center-dot']
    named = any(name for name, _pid, _p in solid['points'])
    if named != bool(dots) or len(dots) > 1: errors.append('SOLID_SPHERE_CUT_CENTRE_DOT_MISMATCH:' + sid)
    for e in dots:
        if math.hypot(_num(e, 'cx') - C[0], _num(e, 'cy') - C[1]) > POS_TOL: errors.append('SOLID_SPHERE_CUT_CENTRE_DOT_OFF:' + sid)
    # the radius dimension line: from the centre along the chosen half axis (the most horizontal seen one, or the one the dimension names: half)
    for e in root.iter(NS + 'line'):
        if e.get('data-solid') != sid or e.get('data-role') != 'dim-line' or e.get('data-kind') != 'RADIUS': continue
        mdim = re.fullmatch(r'dim-(\d+)', e.get('data-dim') or '')
        entry = plan_dims[int(mdim.group(1)) - 1] if mdim and 0 < int(mdim.group(1)) <= len(plan_dims or []) else {}
        axis = cut_radius_axis(solid, entry.get('half'))
        if axis is None:
            errors.append('SOLID_SPHERE_CUT_RADIUS_HIDDEN:' + sid)
            continue
        want = (loc((0.0, 0.0, 0.0)), loc(vmul(AXIS_VEC[axis[0]], axis[1] * r)))
        got = ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')))
        if any(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) > POS_TOL for i in (0, 1)): errors.append('SOLID_SPHERE_CUT_RADIUS_LINE_MISMATCH:' + str(e.get('data-dim')))
    # a wedge's right angle: the two radii in the cut faces perpendicular to the edge, drawn from the centre to the rim, and the square between them
    radii = [e for e in root.iter(NS + 'line') if e.get('data-solid') == sid and e.get('data-role') == 'cut-radius']
    marks = [e for e in root.iter(NS + 'polyline') if e.get('data-solid') == sid and e.get('data-role') == 'cut-right-angle']
    want_radii = cut_edge_radii(solid) if cut['rightAngle'] else []
    if cut['rightAngle'] and (len(want_radii) != 2 or not all(seen for _k, _s, seen in want_radii)): errors.append('SOLID_SPHERE_CUT_RIGHT_ANGLE_PLAN_UNRESOLVED:' + sid)
    if sorted(e.get('data-edge') or '' for e in radii) != sorted(('+' if s_ > 0 else '-') + 'XYZ'[k_] for k_, s_, _ in want_radii): errors.append('SOLID_SPHERE_CUT_RADII_SET_MISMATCH:' + sid)
    for e in radii:
        name = e.get('data-edge') or ''
        if len(name) != 2 or name[1] not in 'XYZ' or name[0] not in '+-': continue
        v = vmul(AXIS_VEC['XYZ'.index(name[1])], (1 if name[0] == '+' else -1) * r)
        want = (loc((0.0, 0.0, 0.0)), loc(v))
        got = ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')))
        if any(math.hypot(got[i][0] - want[i][0], got[i][1] - want[i][1]) > POS_TOL for i in (0, 1)): errors.append('SOLID_SPHERE_CUT_RADIUS_LINE_MISMATCH:' + name)
        if _dashed(e): errors.append('SOLID_EDGE_VISIBILITY_MISMATCH:' + str(e.get('id')))   # the radii lie in faces that face the viewer
        segments.append(got)
    if len(marks) != (1 if want_radii else 0): errors.append('SOLID_SPHERE_CUT_RIGHT_ANGLE_SET_MISMATCH:' + sid)
    for e in marks:
        pts = _points(e.get('points'))
        if len(pts) != 3 or len(want_radii) != 2:
            errors.append('SOLID_SPHERE_CUT_RIGHT_ANGLE_SHAPE:' + sid)
            continue
        C0 = loc((0.0, 0.0, 0.0))
        v1, v2 = [vmul(AXIS_VEC[k_], s_) for k_, s_, _ in want_radii]
        q1, q2 = project(v1), project(v2)
        d1, d2 = (scale * q1[0], -scale * q1[1]), (scale * q2[0], -scale * q2[1])   # the two radii's directions on the page (y down)
        # the square: its first and last points lie on the two radii, the middle one is the fourth corner of the parallelogram they span with the centre
        a, b = (pts[0][0] - C0[0], pts[0][1] - C0[1]), (pts[2][0] - C0[0], pts[2][1] - C0[1])
        la, lb = math.hypot(*d1), math.hypot(*d2)
        ka, kb = (a[0] * d1[0] + a[1] * d1[1]) / (la * la), (b[0] * d2[0] + b[1] * d2[1]) / (lb * lb)   # world lengths along each radius
        off_a = abs(a[0] * d1[1] - a[1] * d1[0]) / la
        off_b = abs(b[0] * d2[1] - b[1] * d2[0]) / lb
        if off_a > POS_TOL or off_b > POS_TOL: errors.append('SOLID_SPHERE_CUT_RIGHT_ANGLE_OFF_RADIUS:' + sid)
        # a leg is at least 3 px, at most 20 px (and a fifth of the radius): a small square that reads as a right angle
        if abs(ka - kb) * max(la, lb) > POS_TOL or not (3.0 / min(la, lb) - 1e-6 <= ka <= 0.2 * r * 1.0001 and ka * max(la, lb) <= 20.0 + POS_TOL): errors.append('SOLID_SPHERE_CUT_RIGHT_ANGLE_SIZE:' + sid)
        corner = (C0[0] + a[0] + b[0], C0[1] + a[1] + b[1])
        if math.hypot(pts[1][0] - corner[0], pts[1][1] - corner[1]) > POS_TOL: errors.append('SOLID_SPHERE_CUT_RIGHT_ANGLE_CORNER:' + sid)
        for k2 in range(2): segments.append((pts[k2], pts[k2 + 1]))


# --- labels --------------------------------------------------------------------------------------------------------------------------------
def audit_labels(plan, ctx):
    errors, boxes, root = ctx['errors'], ctx['boxes'], ctx['root']
    segs = [(a, b, None) for a, b in (ctx.get('segments') or [])]
    # every stroke on the figure is an obstacle for labels (a label's own leader line touches it by design)
    for e in root.iter(NS + 'line'):
        segs.append((((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')))[0], ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2')))[1], e.get('data-label') if e.get('data-role') == 'leader' else None))
    for e in root.iter(NS + 'polyline'):
        pts = _points(e.get('points'))
        for i in range(len(pts) - 1):
            segs.append((pts[i], pts[i + 1], None))
    for e in root.iter(NS + 'path'):
        if e.get('d') and e.get('data-role') in ('ellipse-arc', 'sphere-outline'):
            x0, y0, rx, ry, large, sweep, x1, y1 = _parse_arc(e.get('d'))
            # centre from the two endpoints and the radii (axis-aligned ellipse arcs between param extremes): sample by the declared role
            cx = (x0 + x1) / 2
            for cy in [y0 + (ry * math.sqrt(max(0.0, 1 - ((x0 - cx) / rx) ** 2)) if rx else 0), y0 - (ry * math.sqrt(max(0.0, 1 - ((x0 - cx) / rx) ** 2)) if rx else 0)]:
                pass
    named = ctx.get('named') or {}
    mode_net = plan.get('net') is not None
    dims = []
    if not mode_net: dims = ctx.get('dims') or []
    label_els = {g.get('id'): g for g in ctx['labels']}
    expected_dims = expected_dim_values(plan, ctx)
    seen_dims = set()
    placed = []
    for lid, g in label_els.items():
        box = boxes.get(lid)
        if box is None: continue
        role = g.get('data-label-role')
        for other_id, other in placed:
            if _box_dist(box, other) < 1.0: errors.append('SOLID_LABELS_OVERLAP:%s,%s' % (lid, other_id))
        placed.append((lid, box))
        for a, b, owner in segs:
            if owner == lid: continue
            if _box_seg_dist(box, a, b) < 0.8:
                errors.append('SOLID_LABEL_ON_STROKE:' + lid)
                break
        if role == 'vertex-name':
            value = g.get('data-value')
            anchor = None
            if mode_net:
                anchor = ctx.get('corner_px', {}).get((g.get('data-face'), int(g.get('data-corner') or -1)))
                want = ctx.get('corner_name', {}).get((g.get('data-face'), int(g.get('data-corner') or -1)))
                if want is None or value != want: errors.append('SOLID_NET_CORNER_NAME_MISMATCH:' + lid)
            else:
                name = lid[len('name-'):] if lid.startswith('name-') else None
                if name not in named or value != ctx['label_text'].get(name, name): errors.append('SOLID_NAME_MISMATCH:' + lid)
                else: anchor = named[name][1]
            if anchor is None:
                errors.append('SOLID_NAME_ANCHOR_UNKNOWN:' + lid)
                continue
            cx, cy = box[0] + box[2] / 2, box[1] + box[3] / 2
            d = _box_seg_dist(box, anchor, anchor)
            if d < 1.5: errors.append('SOLID_NAME_ON_VERTEX:' + lid)
            # a vertex with several names ("M,A,I") is one wide label: its centre is half its width farther out; a single name keeps the 48 px bound
            far = 48 + (box[2] / 2 if ',' in (value or '') else 0)
            if math.hypot(cx - anchor[0], cy - anchor[1]) > far: errors.append('SOLID_NAME_FAR_FROM_VERTEX:' + lid)
        elif role == 'face-label':
            check_face_label(g, box, ctx)
        elif role == 'dim':
            dim = g.get('data-dim')
            seen_dims.add(dim)
            if dim not in expected_dims: errors.append('SOLID_DIM_UNKNOWN:' + str(dim))
            else:
                if dim in (ctx.get('net_dim_words') or {}) and (g.get('data-text') != ctx['net_dim_words'][dim] or g.get('data-numeric') != '0'): errors.append('SOLID_DIM_WORD_MISMATCH:' + dim)
                want, seg, symbolic = expected_dims[dim]
                tex = g.get('data-tex') or ''
                number = label_number(tex)
                word = plan_dim(plan, dim).get('label')
                if isinstance(word, str) and WORD_LABEL.search(word):
                    # a word that only names the length (모선, 높이): plain text, written as given, no value to check
                    if g.get('data-text') != word or g.get('data-numeric') != '0' or g.get('data-tex') is not None or g.get('data-value') is None: errors.append('SOLID_DIM_WORD_MISMATCH:' + dim)
                elif symbolic:
                    if number is not None and abs(number - want) > 1e-6 * max(1, want): errors.append('SOLID_DIM_VALUE_MISMATCH:' + dim)
                else:
                    if g.get('data-numeric') != '1' or number is None: errors.append('SOLID_DIM_NOT_NUMERIC:' + dim)
                    elif abs(number - want) > 1e-6 * max(1.0, want): errors.append('SOLID_DIM_VALUE_MISMATCH:%s:%s' % (dim, tex))
                    if ctx.get('unit') and number is not None and '\\mathrm{%s}' % ctx['unit'] not in tex and '^\\circ' not in tex: errors.append('SOLID_DIM_UNIT_MISSING:' + dim)
                leader = next((e for e in root.iter(NS + 'line') if e.get('data-role') == 'leader' and e.get('data-label') == lid), None)
                if (g.get('data-leader') == '1') != (leader is not None): errors.append('SOLID_LEADER_MISMATCH:' + lid)
                if seg is not None: check_dim_side(plan, dim, seg, box, errors)
                if dim in ctx.get('exterior_edge_planes', {}):
                    (ax,ay),(nx,ny) = ctx['exterior_edge_planes'][dim]
                    if any((x-ax)*nx + (y-ay)*ny <= 0 for x in (box[0],box[0]+box[2]) for y in (box[1],box[1]+box[3])):
                        errors.append('SOLID_EXTERIOR_EDGE_LABEL_INSIDE:' + dim)
                if leader is not None and seg is not None:
                    p0, p1 = (_num(leader, 'x1'), _num(leader, 'y1')), (_num(leader, 'x2'), _num(leader, 'y2'))
                    if _seg_dist(p1, seg[0], seg[1]) > 1.5 or _box_seg_dist(box, p0, p0) > 2.5: errors.append('SOLID_LEADER_NOT_ATTACHED:' + lid)
                    if _seg_dist(((seg[0][0] + seg[1][0]) / 2, (seg[0][1] + seg[1][1]) / 2), p1, p1) > 1.5: errors.append('SOLID_LEADER_NOT_AT_MIDDLE:' + lid)
                elif seg is not None:
                    dist = _box_seg_dist(box, seg[0], seg[1])
                    if dist > 34: errors.append('SOLID_DIM_FAR_FROM_SEGMENT:' + dim)
                    if dist < 1.0 and not g.get('data-segment', '').startswith('net-part:angle'): errors.append('SOLID_DIM_ON_SEGMENT:' + dim)
    for dim in expected_dims:
        if dim not in seen_dims: errors.append('SOLID_DIM_LABEL_MISSING:' + dim)
    drawn_face_labels = sorted(str(g.get('data-face-of')) for g in ctx['labels'] if g.get('data-label-role') == 'face-label')
    if drawn_face_labels != sorted(ctx.get('face_label_plan') or {}): errors.append('SOLID_FACE_LABEL_SET_MISMATCH')
    plan_names = ctx.get('expected_name_labels')
    if plan_names is not None:
        got = sorted(g.get('id') for g in ctx['labels'] if g.get('data-label-role') == 'vertex-name')
        if got != sorted(plan_names): errors.append('SOLID_NAME_LABEL_SET_MISMATCH')


SIDE_DIR_PX = {'LEFT': (-1.0, 0.0), 'RIGHT': (1.0, 0.0), 'TOP': (0.0, -1.0), 'BOTTOM': (0.0, 1.0)}   # dims[].side: the direction on the page (y down) the label stands in
SIDE_FACING_MIN = 0.3   # the segment's normal has to point at least this far into it


def plan_dim(plan, dim):
    """the plan's dims entry of a drawn dimension id ("dim-3" is the third)"""
    m = re.fullmatch(r'dim-(\d+)', dim or '')
    dims = plan.get('dims') or []
    return dims[int(m.group(1)) - 1] if m and 0 < int(m.group(1)) <= len(dims) else {}


def check_dim_side(plan, dim, seg, box, errors):
    """dims[].side: the label stands on that side of its segment (the side of the segment's line, as the placer takes it): LEFT, RIGHT, TOP or BOTTOM on the page"""
    side = plan_dim(plan, dim).get('side')
    if side is None or seg is None or box is None: return
    (ax, ay), (bx, by) = seg
    length = math.hypot(bx - ax, by - ay)
    if length < 1e-9: return
    nx, ny = -(by - ay) / length, (bx - ax) / length
    want = SIDE_DIR_PX.get(side)
    if want is None:
        errors.append('SOLID_DIM_SIDE_PLAN_INVALID:' + dim)
        return
    facing = nx * want[0] + ny * want[1]
    if abs(facing) < SIDE_FACING_MIN - 1e-9:
        errors.append('SOLID_DIM_SIDE_PLAN_INVALID:' + dim)   # the segment runs along that direction: it has no such side
        return
    t = (box[0] + box[2] / 2 - ax) * nx + (box[1] + box[3] / 2 - ay) * ny
    if t * (1 if facing > 0 else -1) <= 0: errors.append('SOLID_DIM_SIDE_MISMATCH:' + dim)


def _inside_region(region, q, margin=0.0):
    """q lies inside a region: ('poly', points) or ('circle', cx, cy, r), at least `margin` px from its outline"""
    if region[0] == 'circle':
        return math.hypot(q[0] - region[1], q[1] - region[2]) <= region[3] - margin
    pts = region[1]
    return _winding_inside(pts, q) and min(_seg_dist(q, pts[i], pts[(i + 1) % len(pts)]) for i in range(len(pts))) >= margin


def check_face_label(g, box, ctx):
    """net.faceLabels: the label of a face writes that face's area (a number is checked against the area worked out from the plan, a symbol is not) and lies wholly inside the face"""
    errors = ctx['errors']
    fid = g.get('data-face-of')
    entry = (ctx.get('face_label_plan') or {}).get(fid)
    lid = str(g.get('id'))
    if entry is None or g.get('id') != 'face-label-%s' % fid:
        errors.append('SOLID_FACE_LABEL_UNKNOWN:' + lid)
        return
    want = (ctx.get('face_areas') or {}).get(fid)
    tex = g.get('data-tex') or ''
    number = label_number(tex)
    symbolic = entry.get('text') is not None and label_number(entry['text']) is None
    if want is None:
        errors.append('SOLID_FACE_LABEL_UNKNOWN:' + lid)
        return
    if isinstance(entry.get('text'), str) and not SYMBOLIC.fullmatch(entry['text']) and FACE_SYMBOL.fullmatch(entry['text']):
        # a face symbol (a circled number, a Hangul letter, (1)): plain text that is no area, so only the characters and the "not numeric" mark are read back
        if g.get('data-text') != entry['text'] or g.get('data-numeric') != '0' or g.get('data-tex') is not None: errors.append('SOLID_FACE_LABEL_VALUE_MISMATCH:%s:%s' % (fid, g.get('data-text')))
    elif symbolic:
        if number is not None: errors.append('SOLID_FACE_LABEL_VALUE_MISMATCH:%s:%s' % (fid, tex))
    else:
        if g.get('data-numeric') != '1' or number is None: errors.append('SOLID_FACE_LABEL_NOT_NUMERIC:' + str(fid))
        elif abs(number - want) > 1e-6 * max(1.0, want): errors.append('SOLID_FACE_LABEL_VALUE_MISMATCH:%s:%s' % (fid, tex))
        if ctx.get('unit') and number is not None and '\\mathrm{%s}^2' % ctx['unit'] not in tex: errors.append('SOLID_FACE_LABEL_UNIT_MISSING:' + str(fid))
    region = (ctx.get('face_regions') or {}).get(fid)
    if region is None or box is None: return
    x, y, w, h = box
    if not all(_inside_region(region, c, 1.0) for c in ((x, y), (x + w, y), (x, y + h), (x + w, y + h), (x + w / 2, y + h / 2))): errors.append('SOLID_FACE_LABEL_OUTSIDE_FACE:' + str(fid))


def expected_dim_values(plan, ctx):
    """dim id -> (value, segment in px or None, symbolic)"""
    out = {}
    unit = plan.get('unit')
    named = ctx.get('named') or {}
    if plan.get('net') is not None:
        return ctx.get('net_dims') or {}
    solids = ctx.get('solids') or []
    dim_solid = {}
    for k, d in enumerate(plan.get('dims') or []):
        ident = 'dim-%d' % (k + 1)
        symbolic = d.get('label') is not None and label_number(d['label']) is None
        try:
            if d.get('edge') is not None or d.get('from') is not None:
                a, b = (d['edge'][0], d['edge'][1]) if d.get('edge') is not None else (d['from'], d['to'])
                norm = ctx.get('norm') or (lambda x: x)
                A, B = named[norm(a)], named[norm(b)]
                seg_px = (A[1], B[1])
                if d.get('line') is not None and d.get('side') in ('LEFT', 'RIGHT'): seg_px = segment_dim_line(A[1], B[1], d['side'], int(d['line']))   # the label stands beside the dimension line
                out[ident] = (vlen(vsub(A[2], B[2])), seg_px, symbolic)
            else:
                solid = None
                want = d.get('solid')
                for s in solids:
                    if want is not None and s['id'] == want: solid = s
                if solid is None:
                    for s in solids:
                        if d.get('level') is not None and s['cat'] == 'REV': solid = s; break
                        if d.get('radius') is not None and (s['cat'] in ('REV', 'SPHERE') or (d.get('radius') == 'bore' and s.get('bore'))): solid = s; break
                        if d.get('slant') is not None and s['kind'] in ('CONE', 'CONE_FRUSTUM'): solid = s; break
                        if d.get('height') is not None and (s['cat'] == 'REV' or s['kind'] in ('PYRAMID', 'FRUSTUM')): solid = s; break
                dim_solid[ident] = solid['id']
                if d.get('radius') is not None:
                    which = d['radius']
                    if which == 'center': val = solid['r0']
                    elif which == 'level':
                        m = re.fullmatch(r'(\d+)/(\d+)', (plan.get('section') or {}).get('at') or '')
                        f = int(m.group(1)) / int(m.group(2))
                        val = solid['r0'] + (solid['r1'] - solid['r0']) * f
                    elif which == 'bottom': val = solid['r0']
                    elif which == 'bore': val = solid['bore']['radius'] if isinstance(solid['bore'], dict) else solid['bore']
                    else: val = solid['r1']
                    out[ident] = (val * 2 if d.get('diameterDim') else val, None, symbolic)
                elif d.get('level') is not None:
                    m = re.fullmatch(r'(\d+)/(\d+)', (plan.get('section') or {}).get('at') or '')
                    f = int(m.group(1)) / int(m.group(2))
                    out[ident] = (solid['height'] * (1 - f) if d.get('level') == 'top' else solid['height'] * f, None, symbolic)
                elif d.get('height') is not None: out[ident] = (solid['height'], None, symbolic)
                else:
                    whole = math.hypot(solid['r1'] - solid['r0'], solid['height'])
                    if d['slant'] in ('top', 'bottom'):
                        m = re.fullmatch(r'(\d+)/(\d+)', (plan.get('section') or {}).get('at') or '')
                        f = int(m.group(1)) / int(m.group(2))
                        whole = whole * (1 - f) if d['slant'] == 'top' else whole * f
                    out[ident] = (whole, None, symbolic)
        except (KeyError, TypeError, ValueError):
            ctx['errors'].append('SOLID_DIM_PLAN_UNRESOLVED:' + ident)
    # the segments of radius / height / slant dimensions come from the drawn dim-lines (data-dim) or the silhouette; resolved in px by the dim line
    for e in ctx['root'].iter(NS + 'line'):
        if e.get('data-role') == 'dim-line' and e.get('data-dim') in out:
            v, _, s = out[e.get('data-dim')]
            out[e.get('data-dim')] = (v, ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2'))), s)
    frames, scale_px = ctx.get('px') or {}, ctx.get('scale')
    for k, d in enumerate(plan.get('dims') or []):
        ident = 'dim-%d' % (k + 1)
        sid_h = dim_solid.get(ident)
        if d.get('height') is not None and ident in out and sid_h in frames and scale_px:
            owner = next((x for x in solids if x['id'] == sid_h), None)
            if owner is not None and owner['cat'] == 'POLY' and d.get('direct') is True and owner['kind'] in ('PYRAMID', 'FRUSTUM'):
                # a direct height: the label stands beside the dashed line from the apex down to the foot
                top, foot = poly_height_points(owner)
                Tx, Ty = frames[sid_h]
                p = lambda q: (Tx + scale_px * project(q)[0], Ty - scale_px * project(q)[1])
                v, _, sym = out[ident]
                out[ident] = (v, (p(foot), p(top)), sym)
            if owner is not None and owner['cat'] != 'POLY' and axis_carries(ctx, owner):
                Tx, Ty = frames[sid_h]
                v, _, sym = out[ident]
                out[ident] = (v, ((Tx, Ty - scale_px * owner['lift'] * math.cos(PITCH)), (Tx, Ty - scale_px * (owner['lift'] + owner['height']) * math.cos(PITCH))), sym)
        if d.get('slant') is not None and ident in out:
            v, _, s = out[ident]
            sid = dim_solid.get(ident)
            sil = [e for e in ctx['root'].iter(NS + 'line') if e.get('data-role') == 'silhouette' and e.get('data-side') == 'RIGHT' and (sid is None or e.get('data-solid') == sid)]
            if sil:
                seg = ((_num(sil[0], 'x1'), _num(sil[0], 'y1')), (_num(sil[0], 'x2'), _num(sil[0], 'y2')))
                if d['slant'] in ('top', 'bottom'):
                    m = re.fullmatch(r'(\d+)/(\d+)', (plan.get('section') or {}).get('at') or '')
                    owner = next((x for x in solids if x['id'] == sid), None) or next((x for x in solids if x['kind'] in ('CONE', 'CONE_FRUSTUM')), None)
                    seg = slant_part_segment(seg, owner, d['slant'], int(m.group(1)) / int(m.group(2))) if m and owner else None
                out[ident] = (v, seg, s)
    # which vertex names must be labelled: every named vertex of every solid
    names = []
    for s in solids:
        if s['cat'] == 'POLY': names += ['name-' + n for n, _ in s['verts'] if n]
        if s['cat'] == 'POLY':
            # the helper points of the plan (solids[].points) are named too
            spec_points = next((x.get('points') for x in solids_with_ids(plan) if x.get('id') == s['id']), None)
            if isinstance(spec_points, list): names += ['name-' + x['id'] for x in spec_points if isinstance(x, dict) and isinstance(x.get('id'), str)]
        else: names += ['name-' + n for n, _, _ in s['points'] if n]
    names += ['name-' + n for n in ctx.get('space_names') or []]
    ctx['expected_name_labels'] = names
    return out


# --- nets --------------------------------------------------------------------------------------------------------------------------------
def audit_net(plan, ctx):
    root, errors = ctx['root'], ctx['errors']
    net = plan['net']
    unit_plan = plan.get('unit')
    declared = float(root.get('data-scale') or 0)
    kind = net.get('kind')
    ctx['expected_name_labels'] = None
    if kind == 'CYLINDER': audit_cylinder_net(plan, ctx, declared)
    elif kind == 'CONE': audit_cone_net(plan, ctx, declared)
    elif kind == 'CONE_FRUSTUM': audit_cone_frustum_net(plan, ctx, declared)
    else: audit_polyhedron_net(plan, ctx, declared)
    del unit_plan


def _dim_defs(plan, ctx, table):
    """net dims: part -> (value, segment px)"""
    out = {}
    for k, d in enumerate((plan['net'].get('dims') or [])):
        ident = 'dim-%d' % (k + 1)
        part = d.get('part')
        if part not in table:
            ctx['errors'].append('SOLID_DIM_PLAN_UNRESOLVED:' + ident)
            continue
        value, seg = table[part]
        symbolic = d.get('label') is not None and label_number(d['label']) is None
        out[ident] = (value, seg, symbolic)
    return out


def audit_cylinder_net(plan, ctx, declared):
    root, errors = ctx['root'], ctx['errors']
    net = plan['net']
    r, h = float(net['radius']), float(net['height'])
    rect = next((e for e in root.iter(NS + 'polygon') if e.get('data-role') == 'net-face' and e.get('data-face') == 'rect'), None)
    circles = {e.get('data-part'): e for e in root.iter(NS + 'circle') if e.get('data-role') == 'net-circle'}
    if rect is None or set(circles) != {'bottom', 'top'}:
        errors.append('SOLID_NET_PARTS_MISSING')
        return
    pts = _points(rect.get('points'))
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    w, hh = max(xs) - min(xs), max(ys) - min(ys)
    S = hh / h
    if abs(w - S * 2 * math.pi * r) > POS_TOL + 0.004 * w: errors.append('SOLID_NET_RECT_WIDTH_NOT_CIRCUMFERENCE')
    if declared and abs(declared - S) > 0.012 * S: errors.append('SOLID_DECLARED_SCALE_MISMATCH')
    cx_mid = (min(xs) + max(xs)) / 2
    for name, yedge in (('bottom', max(ys)), ('top', min(ys))):
        c = circles[name]
        cx, cy, cr = _num(c, 'cx'), _num(c, 'cy'), _num(c, 'r')
        if abs(cr - S * r) > POS_TOL: errors.append('SOLID_NET_CIRCLE_RADIUS:' + name)
        if abs(cx - cx_mid) > POS_TOL: errors.append('SOLID_NET_CIRCLE_NOT_CENTRED:' + name)
        if abs(abs(cy - yedge) - cr) > POS_TOL: errors.append('SOLID_NET_CIRCLE_NOT_TANGENT:' + name)
    cy_b, cy_t = _num(circles['bottom'], 'cy'), _num(circles['top'], 'cy')
    if cy_b < max(ys) or cy_t > min(ys): errors.append('SOLID_NET_CIRCLE_ON_WRONG_SIDE')
    table = {'rect-width': (2 * math.pi * r, ((min(xs), min(ys)), (max(xs), min(ys)))), 'rect-height': (h, ((max(xs), min(ys)), (max(xs), max(ys)))),
             'radius-top': (r, None), 'radius-bottom': (r, None)}
    check_excluded_circles(net, circles, ['bottom', 'top'], errors)
    ctx['face_label_plan'] = {e.get('face'): e for e in net.get('faceLabels') or []}
    ctx['face_areas'] = {'rect': 2 * math.pi * r * h, 'bottom': math.pi * r * r, 'top': math.pi * r * r}
    ctx['face_regions'] = {'rect': ('poly', [(min(xs), min(ys)), (max(xs), min(ys)), (max(xs), max(ys)), (min(xs), max(ys))]),
                           'bottom': ('circle', _num(circles['bottom'], 'cx'), _num(circles['bottom'], 'cy'), _num(circles['bottom'], 'r')),
                           'top': ('circle', _num(circles['top'], 'cx'), _num(circles['top'], 'cy'), _num(circles['top'], 'r'))}
    ctx['net_dims'] = _dim_defs(plan, ctx, table)
    _fill_dim_lines(ctx)
    ctx['segments'] += [((min(xs), min(ys)), (max(xs), min(ys))), ((min(xs), max(ys)), (max(xs), max(ys)))]
    for e in root.iter(NS + 'line'):
        pass


def audit_cone_net(plan, ctx, declared):
    root, errors = ctx['root'], ctx['errors']
    net = plan['net']
    r = float(net['radius'])
    l = float(net['slant']) if net.get('slant') is not None else math.hypot(r, float(net['height']))
    sector = next((e for e in root.iter(NS + 'path') if e.get('data-role') == 'net-face' and e.get('data-face') == 'sector'), None)
    base = next((e for e in root.iter(NS + 'circle') if e.get('data-role') == 'net-circle'), None)
    if sector is None or base is None:
        errors.append('SOLID_NET_PARTS_MISSING')
        return
    m = re.fullmatch(r'\s*M\s*(\S+)\s+(\S+)\s*L\s*(\S+)\s+(\S+)\s*A\s*(\S+)\s+(\S+)\s+0\s+(\d)\s+(\d)\s+(\S+)\s+(\S+)\s*Z\s*', sector.get('d') or '')
    if not m:
        errors.append('SOLID_NET_SECTOR_UNREADABLE')
        return
    ax, ay, x1, y1, rx, ry, large, sweep, x2, y2 = [float(v) for v in m.groups()]
    R1, R2 = math.hypot(x1 - ax, y1 - ay), math.hypot(x2 - ax, y2 - ay)
    S = R1 / l
    if abs(R1 - R2) > POS_TOL or abs(rx - R1) > POS_TOL or abs(ry - R1) > POS_TOL: errors.append('SOLID_NET_SECTOR_NOT_CIRCULAR')
    if declared and abs(declared - S) > 0.012 * S: errors.append('SOLID_DECLARED_SCALE_MISMATCH')
    angle = math.degrees(math.acos(max(-1.0, min(1.0, ((x1 - ax) * (x2 - ax) + (y1 - ay) * (y2 - ay)) / (R1 * R2)))))
    want = 360 * r / l
    if want > 180: angle = 360 - angle
    if abs(angle - want) > 0.35: errors.append('SOLID_NET_SECTOR_ANGLE_MISMATCH:%.2f:%.2f' % (angle, want))
    if int(large) != (1 if want > 180 else 0): errors.append('SOLID_NET_SECTOR_FLAGS_MISMATCH')
    cx, cy, cr = _num(base, 'cx'), _num(base, 'cy'), _num(base, 'r')
    if abs(cr - S * r) > POS_TOL: errors.append('SOLID_NET_CIRCLE_RADIUS:base')
    # arc length of the sector equals the circumference of the base circle; the base circle touches the arc at its middle
    if abs(math.radians(want) * R1 - 2 * math.pi * cr) > POS_TOL + 0.004 * R1: errors.append('SOLID_NET_ARC_NOT_CIRCUMFERENCE')
    mid = ((x1 + x2) / 2 - ax, (y1 + y2) / 2 - ay)
    ml = math.hypot(*mid)
    axis = (mid[0] / ml, mid[1] / ml) if ml > 1e-6 else (0.0, 1.0)
    if want > 180: axis = (-axis[0], -axis[1])
    if abs(math.hypot(cx - ax, cy - ay) - (R1 + cr)) > POS_TOL * 1.5 or abs((cx - ax) * axis[1] - (cy - ay) * axis[0]) > POS_TOL * 1.5: errors.append('SOLID_NET_CIRCLE_NOT_TANGENT:base')
    check_excluded_circles(net, {'base': base}, ['base'], errors)
    ctx['face_label_plan'] = {e.get('face'): e for e in net.get('faceLabels') or []}
    ctx['face_areas'] = {'sector': math.pi * r * l, 'base': math.pi * r * r}
    ctx['face_regions'] = {'base': ('circle', cx, cy, cr)}
    table = {'slant': (l, ((ax, ay), (x2, y2))), 'arc': (2 * math.pi * r, ((ax + axis[0] * R1 - 0.12 * R1 * axis[1], ay + axis[1] * R1 + 0.12 * R1 * axis[0]), (ax + axis[0] * R1 + 0.12 * R1 * axis[1], ay + axis[1] * R1 - 0.12 * R1 * axis[0]))), 'radius': (r, None), 'angle': (want, ((ax, ay), (ax + axis[0] * R1 * 0.35, ay + axis[1] * R1 * 0.35)))}
    ctx['net_dims'] = _dim_defs(plan, ctx, table)
    _fill_dim_lines(ctx)
    # the sector outline as obstacle segments
    a1 = math.atan2(y1 - ay, x1 - ax)
    # the drawn arc runs from p1 to p2 by the path's sweep flag (0: towards smaller angles on the screen) through exactly the sector's angle, whether that is under or over 180 degrees
    d = -math.radians(want) if int(sweep) == 0 else math.radians(want)
    pts = [(ax + R1 * math.cos(a1 + d * k / 32), ay + R1 * math.sin(a1 + d * k / 32)) for k in range(33)]
    ctx['face_regions']['sector'] = ('poly', [(ax, ay)] + pts)
    ctx['segments'] += [((ax, ay), pts[0])] + [(pts[k], pts[k + 1]) for k in range(32)] + [(pts[-1], (ax, ay))]
    ctx['segments'] += _circle_segments(cx, cy, cr)


def audit_cone_frustum_net(plan, ctx, declared):
    """the net of a cone frustum, worked out again from the plan: the ring-shaped sector has outer radius l*R/(R-r), inner radius l*r/(R-r) and central angle 360*(R-r)/l about one apex,
    its two straight edges are the slant l long, each arc is as long as the circumference of the circle that touches it (the wide one outside the outer arc, the narrow one inside the inner arc)"""
    root, errors = ctx['root'], ctx['errors']
    net = plan['net']
    R, r = float(net['radius']), float(net['topRadius'])
    if not 0 < r < R:
        errors.append('SOLID_NET_FRUSTUM_INVALID')
        return
    l = float(net['slant']) if net.get('slant') is not None else math.hypot(R - r, float(net['height']))
    ring = next((e for e in root.iter(NS + 'path') if e.get('data-role') == 'net-face' and e.get('data-face') == 'side'), None)
    circles = {e.get('data-part'): e for e in root.iter(NS + 'circle') if e.get('data-role') == 'net-circle'}
    if ring is None or set(circles) != {'large', 'small'}:
        errors.append('SOLID_NET_PARTS_MISSING')
        return
    m = re.fullmatch(r'\s*M\s*(\S+)\s+(\S+)\s*L\s*(\S+)\s+(\S+)\s*A\s*(\S+)\s+(\S+)\s+0\s+(\d)\s+0\s+(\S+)\s+(\S+)\s*L\s*(\S+)\s+(\S+)\s*A\s*(\S+)\s+(\S+)\s+0\s+(\d)\s+1\s+(\S+)\s+(\S+)\s*Z\s*', ring.get('d') or '')
    if not m:
        errors.append('SOLID_NET_SECTOR_UNREADABLE')
        return
    v = [float(x) for x in m.groups()]
    i1, o1, rx1, ry1, large1, o2, i2, rx2, ry2, large2, i1b = (v[0], v[1]), (v[2], v[3]), v[4], v[5], int(v[6]), (v[7], v[8]), (v[9], v[10]), v[11], v[12], int(v[13]), (v[14], v[15])
    if math.hypot(i1b[0] - i1[0], i1b[1] - i1[1]) > POS_TOL: errors.append('SOLID_NET_RING_NOT_CLOSED')
    # the apex: where the two straight edges (the lines i1-o1 and i2-o2) meet
    d1, d2 = (o1[0] - i1[0], o1[1] - i1[1]), (o2[0] - i2[0], o2[1] - i2[1])
    det = d1[0] * d2[1] - d1[1] * d2[0]
    want = 360 * (R - r) / l
    if abs(det) < 1e-9 * max(1.0, math.hypot(*d1) * math.hypot(*d2)):
        errors.append('SOLID_NET_SECTOR_UNREADABLE')
        return
    t = ((i2[0] - i1[0]) * d2[1] - (i2[1] - i1[1]) * d2[0]) / det
    ax, ay = i1[0] + t * d1[0], i1[1] + t * d1[1]
    Ro, Ri = math.hypot(o1[0] - ax, o1[1] - ay), math.hypot(i1[0] - ax, i1[1] - ay)
    S = math.hypot(o1[0] - i1[0], o1[1] - i1[1]) / l
    if abs(math.hypot(o2[0] - i2[0], o2[1] - i2[1]) - S * l) > POS_TOL: errors.append('SOLID_NET_RING_EDGES_UNEQUAL')
    if declared and abs(declared - S) > 0.012 * S: errors.append('SOLID_DECLARED_SCALE_MISMATCH')
    if abs(Ro - S * l * R / (R - r)) > POS_TOL * 1.5 or abs(Ri - S * l * r / (R - r)) > POS_TOL * 1.5: errors.append('SOLID_NET_RING_RADII_MISMATCH')
    if abs(math.hypot(o2[0] - ax, o2[1] - ay) - Ro) > POS_TOL or abs(math.hypot(i2[0] - ax, i2[1] - ay) - Ri) > POS_TOL: errors.append('SOLID_NET_SECTOR_NOT_CIRCULAR')
    if max(abs(rx1 - Ro), abs(ry1 - Ro)) > POS_TOL or max(abs(rx2 - Ri), abs(ry2 - Ri)) > POS_TOL: errors.append('SOLID_NET_SECTOR_NOT_CIRCULAR')
    cosv = ((o1[0] - ax) * (o2[0] - ax) + (o1[1] - ay) * (o2[1] - ay)) / (Ro * Ro)
    angle = math.degrees(math.acos(max(-1.0, min(1.0, cosv))))
    if want > 180: angle = 360 - angle
    if abs(angle - want) > 0.35: errors.append('SOLID_NET_SECTOR_ANGLE_MISMATCH:%.2f:%.2f' % (angle, want))
    if large1 != (1 if want > 180 else 0) or large2 != large1: errors.append('SOLID_NET_SECTOR_FLAGS_MISMATCH')
    # each arc is as long as the circumference of the circle that touches it
    cL, cS = circles['large'], circles['small']
    xl, yl, rl = _num(cL, 'cx'), _num(cL, 'cy'), _num(cL, 'r')
    xs, ys, rs = _num(cS, 'cx'), _num(cS, 'cy'), _num(cS, 'r')
    if abs(rl - S * R) > POS_TOL: errors.append('SOLID_NET_CIRCLE_RADIUS:large')
    if abs(rs - S * r) > POS_TOL: errors.append('SOLID_NET_CIRCLE_RADIUS:small')
    if abs(math.radians(want) * Ro - 2 * math.pi * rl) > POS_TOL + 0.004 * Ro: errors.append('SOLID_NET_ARC_NOT_CIRCUMFERENCE:outer')
    if abs(math.radians(want) * Ri - 2 * math.pi * rs) > POS_TOL + 0.004 * Ro: errors.append('SOLID_NET_ARC_NOT_CIRCUMFERENCE:inner')
    mid = ((o1[0] + o2[0]) / 2 - ax, (o1[1] + o2[1]) / 2 - ay)
    ml = math.hypot(*mid)
    axis = (mid[0] / ml, mid[1] / ml) if ml > 1e-6 else (0.0, 1.0)
    if want > 180: axis = (-axis[0], -axis[1])
    # the wide circle touches the outer arc from outside, the narrow one the inner arc from the apex side, both at the middle of the arc
    if abs(math.hypot(xl - ax, yl - ay) - (Ro + rl)) > POS_TOL * 1.5 or abs((xl - ax) * axis[1] - (yl - ay) * axis[0]) > POS_TOL * 1.5: errors.append('SOLID_NET_CIRCLE_NOT_TANGENT:large')
    if abs(math.hypot(xs - ax, ys - ay) - (Ri - rs)) > POS_TOL * 1.5 or abs((xs - ax) * axis[1] - (ys - ay) * axis[0]) > POS_TOL * 1.5 or (xs - ax) * axis[0] + (ys - ay) * axis[1] < -POS_TOL: errors.append('SOLID_NET_CIRCLE_NOT_TANGENT:small')
    check_excluded_circles(net, circles, ['large', 'small'], errors)
    # net.highlights: exactly the listed parts are tinted with the listed fill (data-fill and the colour of the fill), the others stay plain
    want_fill = {}
    for h in net.get('highlights') or []:
        if h.get('face') not in ('side', 'large', 'small') or h.get('face') in want_fill or (h.get('fill') or 'LIGHT') not in HIGHLIGHT_COLOURS: errors.append('SOLID_NET_HIGHLIGHT_PLAN_INVALID')
        else: want_fill[h['face']] = h.get('fill') or 'LIGHT'
    for face, el in (('side', ring), ('large', circles['large']), ('small', circles['small'])):
        fill = el.get('data-fill')
        if fill != want_fill.get(face): errors.append('SOLID_NET_HIGHLIGHT_MISMATCH:' + face)
        elif fill is not None and ((el.get('fill') or '').lower() != HIGHLIGHT_COLOURS[fill][0] or abs(float(el.get('fill-opacity') or 0) - HIGHLIGHT_COLOURS[fill][1]) > 1e-9): errors.append('SOLID_NET_HIGHLIGHT_COLOUR:' + face)
    ctx['face_label_plan'] = {e.get('face'): e for e in net.get('faceLabels') or []}
    ctx['face_areas'] = {'side': math.pi * (R + r) * l, 'large': math.pi * R * R, 'small': math.pi * r * r}
    a1 = math.atan2(o1[1] - ay, o1[0] - ax)
    # the outer arc runs from o1 to o2 with sweep-flag 0 (towards smaller angles on the screen) through exactly the sector's angle, the inner arc back
    dd = -math.radians(want)
    outer_pts = [(ax + Ro * math.cos(a1 + dd * k / 32), ay + Ro * math.sin(a1 + dd * k / 32)) for k in range(33)]
    inner_pts = [(ax + Ri * math.cos(a1 + dd * k / 32), ay + Ri * math.sin(a1 + dd * k / 32)) for k in range(33)]
    if math.hypot(outer_pts[-1][0] - o2[0], outer_pts[-1][1] - o2[1]) > POS_TOL * 1.5: errors.append('SOLID_NET_SECTOR_ANGLE_MISMATCH:arc_end')
    ctx['face_regions'] = {'large': ('circle', xl, yl, rl), 'small': ('circle', xs, ys, rs), 'side': ('poly', outer_pts + inner_pts[::-1])}
    seg_tan = lambda R_px: ((ax + axis[0] * R_px - 0.12 * R_px * axis[1], ay + axis[1] * R_px + 0.12 * R_px * axis[0]), (ax + axis[0] * R_px + 0.12 * R_px * axis[1], ay + axis[1] * R_px - 0.12 * R_px * axis[0]))
    table = {'slant': (l, (i2, o2)), 'arc-outer': (2 * math.pi * R, seg_tan(Ro)), 'arc-inner': (2 * math.pi * r, seg_tan(Ri)), 'radius-large': (R, None), 'radius-small': (r, None)}
    ctx['net_dims'] = _dim_defs(plan, ctx, table)
    _fill_dim_lines(ctx)
    ctx['segments'] += [(i1, o1), (o2, i2)] + [(outer_pts[k], outer_pts[k + 1]) for k in range(32)] + [(inner_pts[k], inner_pts[k + 1]) for k in range(32)]


WORD_LABEL = re.compile(r'[\uac00-\ud7a3\u00b7]')


def net_edge_entries(net):
    """the length labels at the edges of a polyhedron net's faces, in the order the producer numbers them (dim-1, dim-2, ...): net.dims, then net.edgeLabels ({face,edge,text?}: no text is the exact
    length, a text with Hangul is a word that only names the edge, any other text is a number or a symbol like a dims label)"""
    out = [dict(d) for d in net.get('dims') or []]
    for e in net.get('edgeLabels') or []:
        text = e.get('text')
        if isinstance(text, str) and WORD_LABEL.search(text):
            if not TEXT_LABEL.fullmatch(text): raise ValueError('SOLID_EDGE_LABEL_INVALID')
            out.append({'face': e['face'], 'edge': e['edge'], 'word': text})
        else: out.append({'face': e['face'], 'edge': e['edge'], 'label': text})
    return out


def check_excluded_circles(net, circles, parts, errors):
    """net.excluded: exactly the listed circles are drawn dashed and grey (not part of the surface), the others are plain"""
    want = set(net.get('excluded') or [])
    if len(want) != len(net.get('excluded') or []) or not want <= set(parts): errors.append('SOLID_NET_EXCLUDED_PLAN_INVALID')
    for part in parts:
        el = circles.get(part)
        if el is None: continue
        excluded = el.get('data-excluded') == '1'
        if excluded != (part in want): errors.append('SOLID_NET_EXCLUDED_SET_MISMATCH:' + part)
        style_ok = (_dashed(el) and (el.get('stroke') or '').lower() == '#888') if part in want else (not _dashed(el) and (el.get('stroke') or '').lower() == '#111')
        if not style_ok: errors.append('SOLID_NET_EXCLUDED_STYLE_MISMATCH:' + part)


def _circle_segments(cx, cy, r, n=32):
    p = [(cx + r * math.cos(2 * math.pi * k / n), cy + r * math.sin(2 * math.pi * k / n)) for k in range(n)]
    return [(p[k], p[(k + 1) % n]) for k in range(n)]


def _fill_dim_lines(ctx):
    root = ctx['root']
    dims = ctx.get('net_dims') or {}
    for e in root.iter(NS + 'line'):
        if e.get('data-role') == 'dim-line' and e.get('data-dim') in dims:
            v, _, s = dims[e.get('data-dim')]
            dims[e.get('data-dim')] = (v, ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2'))), s)
            ctx['segments'].append(((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2'))))
    for ident, (v, seg, s) in list(dims.items()):
        if seg is None: ctx['errors'].append('SOLID_DIM_SEGMENT_UNKNOWN:' + ident)
    for circ in ctx['root'].iter(NS + 'circle'):
        if circ.get('data-role') == 'net-circle': ctx['segments'] += _circle_segments(_num(circ, 'cx'), _num(circ, 'cy'), _num(circ, 'r'))


def orient_cycles(solid, spec, ids):
    """face id -> vertex cycle running counter-clockwise seen from outside (the outward normal decides between the listed cycle and its reversal)"""
    verts = [p for _, p in solid['verts']]
    n_base = len(base_polygon(spec['base'])[0])

    def newell(cyc):
        nrm = (0.0, 0.0, 0.0)
        for i in range(len(cyc)): nrm = vadd(nrm, vcross(verts[cyc[i]], verts[cyc[(i + 1) % len(cyc)]]))
        return vunit(nrm)
    interior = vmul(tuple(sum(p[k] for p in verts) for k in range(3)), 1.0 / len(verts))
    out = {}
    plane = spec['base'].get('plane', 'XY')
    axis = (0.0, 0.0, 1.0) if plane == 'XY' else (0.0, 1.0, 0.0)
    base_cycle = solid['faces'][0]
    sign = 1.0 if vdot(newell(base_cycle), axis) > 0 else -1.0
    for fid, cyc in zip(ids, solid['faces']):
        if solid['kind'] == 'PRISM':
            if fid == 'bottom': want = vmul(axis, -1.0)
            elif fid == 'top': want = axis
            else:
                i = int(fid[4:])
                d = vsub(verts[(i + 1) % n_base], verts[i])
                want = vmul(vcross(d, axis), sign)
        else:
            if fid == 'bottom': want = (0.0, 0.0, -1.0)
            elif fid == 'top': want = (0.0, 0.0, 1.0)
            else:
                c = vmul(tuple(sum(verts[v][k] for v in cyc) for k in range(3)), 1.0 / len(cyc))
                want = vsub(c, interior)
        out[fid] = list(cyc) if vdot(newell(cyc), want) >= 0 else list(reversed(cyc))
    return out


def area3(cyc, P3):
    """the area of a planar face given as a cycle of vertex indices (half the length of the sum of cross products)"""
    nrm = (0.0, 0.0, 0.0)
    for i in range(len(cyc)): nrm = vadd(nrm, vcross(P3(cyc[i]), P3(cyc[(i + 1) % len(cyc)])))
    return vlen(nrm) / 2


def audit_polyhedron_net(plan, ctx, declared):
    root, errors = ctx['root'], ctx['errors']
    net = plan['net']
    solid = build_solid({**net['solid'], 'id': 's1'})
    n_base = len(base_polygon(net['solid']['base'])[0])
    kind = solid['kind']
    # face ids and vertex cycles (orientation is irrelevant for distances); the same ids as the plan's joins use
    ids = []
    if kind == 'PYRAMID':
        ids = ['bottom'] + ['side%d' % i for i in range(n_base)]
    else:
        ids = ['bottom', 'top'] + ['side%d' % i for i in range(n_base)]
    cycles = dict(zip(ids, solid['faces']))
    polys = {e.get('data-face'): _points(e.get('points')) for e in root.iter(NS + 'polygon') if e.get('data-role') == 'net-face'}
    if set(polys) != set(ids):
        errors.append('SOLID_NET_FACE_SET_MISMATCH')
        return
    P3 = lambda i: solid['verts'][i][1]
    root_id = net['root']
    if root_id not in cycles:
        errors.append('SOLID_NET_FACE_UNKNOWN')
        return

    def perimeter3(cyc): return sum(vlen(vsub(P3(cyc[i]), P3(cyc[(i + 1) % len(cyc)]))) for i in range(len(cyc)))

    def perimeter2(poly): return sum(math.hypot(poly[i][0] - poly[(i + 1) % len(poly)][0], poly[i][1] - poly[(i + 1) % len(poly)][1]) for i in range(len(poly)))
    S = perimeter2(polys[root_id]) / perimeter3(cycles[root_id])
    if declared and abs(declared - S) > 0.012 * S: errors.append('SOLID_DECLARED_SCALE_MISMATCH')
    # the drawn corner order is the face's cycle counter-clockwise seen from outside (the listed cycle, or its reversal when that points inward)
    cycles.update(orient_cycles(solid, net['solid'], ids))
    signs = {}
    for fid, cyc in cycles.items():
        poly = polys[fid]
        if len(poly) != len(cyc):
            errors.append('SOLID_NET_FACE_CORNER_COUNT:' + fid)
            continue
        worst = 0.0
        for i in range(len(cyc)):
            for j in range(i + 1, len(cyc)):
                d3 = vlen(vsub(P3(cyc[i]), P3(cyc[j]))) * S
                d2 = math.hypot(poly[i][0] - poly[j][0], poly[i][1] - poly[j][1])
                worst = max(worst, abs(d2 - d3) - 0.003 * d3)
        if worst > POS_TOL: errors.append('SOLID_NET_FACE_NOT_CONGRUENT:' + fid)
        area = sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1] for i in range(len(poly))) / 2
        signs[fid] = 1 if area > 0 else -1
    if len(set(signs.values())) > 1: errors.append('SOLID_NET_FACE_ORIENTATION_MIXED')
    # joins: a spanning tree whose shared edges coincide in the net and lie on opposite sides
    joins = net.get('joins') or []
    if len(joins) != len(ids) - 1: errors.append('SOLID_NET_NOT_A_TREE')
    reach = {root_id}
    fold_edges = {fid: set() for fid in ids}
    for par, chi in joins:
        if par not in cycles or chi not in cycles:
            errors.append('SOLID_NET_FACE_UNKNOWN')
            continue
        common = [v for v in cycles[par] if v in cycles[chi]]
        if len(common) != 2:
            errors.append('SOLID_NET_FACES_NOT_ADJACENT:%s,%s' % (par, chi))
            continue
        for v in common:
            a = polys[par][cycles[par].index(v)]
            b = polys[chi][cycles[chi].index(v)]
            if math.hypot(a[0] - b[0], a[1] - b[1]) > POS_TOL: errors.append('SOLID_NET_JOIN_EDGE_MISMATCH:%s,%s' % (par, chi))
        # opposite sides of the shared edge
        a0 = polys[par][cycles[par].index(common[0])]
        a1 = polys[par][cycles[par].index(common[1])]

        def side(poly):
            c = (sum(p[0] for p in poly) / len(poly), sum(p[1] for p in poly) / len(poly))
            return (a1[0] - a0[0]) * (c[1] - a0[1]) - (a1[1] - a0[1]) * (c[0] - a0[0])
        if side(polys[par]) * side(polys[chi]) >= 0: errors.append('SOLID_NET_JOIN_SAME_SIDE:%s,%s' % (par, chi))
        reach.add(chi)
        key = frozenset(common)
        fold_edges[par].add(key)
        fold_edges[chi].add(key)
    if reach != set(ids): errors.append('SOLID_NET_NOT_A_TREE')
    # no overlap between faces (centroid / vertex containment and proper edge crossings)
    fids = list(ids)
    for i in range(len(fids)):
        for j in range(i + 1, len(fids)):
            if _polys_overlap(polys[fids[i]], polys[fids[j]]): errors.append('SOLID_NET_FACES_OVERLAP:%s,%s' % (fids[i], fids[j]))
    # edge lines: each polygon edge is drawn; dashed exactly for fold edges
    edge_els = {}
    for e in root.iter(NS + 'line'):
        if e.get('data-role') == 'net-edge': edge_els.setdefault(e.get('data-face'), []).append(e)
    for fid, cyc in cycles.items():
        poly = polys.get(fid) or []
        for i in range(len(cyc)):
            a, b = poly[i], poly[(i + 1) % len(cyc)]
            key = frozenset((cyc[i], cyc[(i + 1) % len(cyc)]))
            want_fold = key in fold_edges[fid]
            found = [e for e in edge_els.get(fid, []) if {(round(_num(e, 'x1'), 1), round(_num(e, 'y1'), 1)), (round(_num(e, 'x2'), 1), round(_num(e, 'y2'), 1))} == {(round(a[0], 1), round(a[1], 1)), (round(b[0], 1), round(b[1], 1))}]
            drawn_elsewhere = [e for fid2, els in edge_els.items() for e in els if want_fold and {(round(_num(e, 'x1'), 1), round(_num(e, 'y1'), 1)), (round(_num(e, 'x2'), 1), round(_num(e, 'y2'), 1))} == {(round(a[0], 1), round(a[1], 1)), (round(b[0], 1), round(b[1], 1))}]
            if not found and not drawn_elsewhere:
                errors.append('SOLID_NET_EDGE_MISSING:%s:%d' % (fid, i))
                continue
            e = (found or drawn_elsewhere)[0]
            if _dashed(e) != want_fold: errors.append('SOLID_NET_EDGE_STYLE_MISMATCH:%s:%d' % (fid, i))
    # corner names: corners that coincide in the net are one place and a name is written once there (the first face, in face order, that lists it)
    corner_px, corner_name, expected_labels = {}, {}, []
    clusters = []
    for fid, cyc in cycles.items():
        given = (net.get('corners') or {}).get(fid)
        names = list(given) if given is not None else [solid['verts'][i][0] for i in cyc]
        if len(names) != len(cyc): errors.append('SOLID_NAMES_INVALID')
        for i in range(len(cyc)):
            name = names[i] if i < len(names) else None
            pt = polys[fid][i]
            home = next((g for g in clusters if math.hypot(g['p'][0] - pt[0], g['p'][1] - pt[1]) < 0.35), None)
            if home is None:
                home = {'p': pt, 'names': set()}
                clusters.append(home)
            if not name or name in home['names']: continue
            home['names'].add(name)
            corner_px[(fid, i)] = home['p']
            corner_name[(fid, i)] = name
            expected_labels.append('corner-%s-%d' % (fid, i))
    ctx['corner_px'] = corner_px
    ctx['corner_name'] = corner_name
    ctx['expected_name_labels'] = None
    got = sorted(g.get('id') for g in ctx['labels'] if g.get('data-label-role') == 'vertex-name')
    if got != sorted(expected_labels): errors.append('SOLID_NAME_LABEL_SET_MISMATCH')
    dims = {}
    words = {}
    for k, d in enumerate(net_edge_entries(net)):
        ident = 'dim-%d' % (k + 1)
        fid, ei = d['face'], d['edge']
        cyc = cycles[fid]
        value = vlen(vsub(P3(cyc[ei]), P3(cyc[(ei + 1) % len(cyc)])))
        a, b = polys[fid][ei], polys[fid][(ei + 1) % len(cyc)]
        symbolic = d.get('word') is not None or (d.get('label') is not None and label_number(d['label']) is None)
        if d.get('word') is not None: words[ident] = d['word']
        dims[ident] = (value, (a, b), symbolic)
    ctx['net_dims'] = dims
    ctx['net_dim_words'] = words
    ctx['face_label_plan'] = {e.get('face'): e for e in net.get('faceLabels') or []}
    ctx['face_areas'] = {fid: area3(cyc, P3) for fid, cyc in cycles.items()}
    ctx['face_regions'] = {fid: ('poly', polys[fid]) for fid in ids}
    segs = []
    for fid in ids:
        poly = polys[fid]
        segs += [(poly[i], poly[(i + 1) % len(poly)]) for i in range(len(poly))]
    ctx['segments'] += segs
    audit_net_layout_and_emphasis(net, ctx, cycles, polys, P3, root_id, joins, solid)


# --- net layout re-derived from the plan, tinted faces and stressed edges ---------------------------------------------------------------------------------
NET_FILL_STYLE = dict(BASE_FILL_STYLE)   # a net tints a face with any of the six fills a solid's highlights have
NET_ACCENT_STROKE = '#c0392b'


def net_flatten(pts3):
    """a face (cycle seen counter-clockwise from outside) in its own plane: origin at its first vertex, x along its first edge"""
    nrm = (0.0, 0.0, 0.0)
    for i in range(len(pts3)): nrm = vadd(nrm, vcross(pts3[i], pts3[(i + 1) % len(pts3)]))
    nrm = vunit(nrm)
    ex = vunit(vsub(pts3[1], pts3[0]))
    ey = vcross(nrm, ex)
    return [complex(vdot(vsub(p, pts3[0]), ex), vdot(vsub(p, pts3[0]), ey)) for p in pts3]


def net_layout(cycles, P3, root_id, joins):
    """face id -> corner list (complex) of the net unfolded along the plan's joins, in the root face's own frame; None when the joins cannot be unfolded"""
    flat = {fid: net_flatten([P3(i) for i in cyc]) for fid, cyc in cycles.items()}
    placed = {root_id: list(flat[root_id])}
    pending = [tuple(j) for j in joins]
    while pending:
        k = next((i for i, (par, chi) in enumerate(pending) if par in placed and chi not in placed), None)
        if k is None: return None
        par, chi = pending.pop(k)
        cp, cc = cycles[par], cycles[chi]
        common = [v for v in cp if v in cc]
        if len(common) != 2: return None
        edge = next(((cp[i], cp[(i + 1) % len(cp)]) for i in range(len(cp)) if cp[i] in common and cp[(i + 1) % len(cp)] in common), None)
        if edge is None: return None
        a, b = edge
        pa, pb = placed[par][cp.index(a)], placed[par][cp.index(b)]
        ca, cb = flat[chi][cc.index(a)], flat[chi][cc.index(b)]
        if abs(pb - pa) < 1e-12 or abs(cb - ca) < 1e-12: return None
        turn = ((pb - pa) / abs(pb - pa)) / ((cb - ca) / abs(cb - ca))
        placed[chi] = [turn * (q - ca) + pa for q in flat[chi]]
    return placed if len(placed) == len(cycles) else None


def net_fit(layout_root, svg_root):
    """the similarity (a mirror image when the picture's y runs down) taking the root face's layout onto its drawn polygon; None when no such map fits all corners"""
    s0, s1 = complex(*svg_root[0]), complex(*svg_root[1])
    for mirror in (True, False):
        f = (lambda z: z.conjugate()) if mirror else (lambda z: z)
        w0, w1 = f(layout_root[0]), f(layout_root[1])
        if abs(w1 - w0) < 1e-12: return None
        a = (s1 - s0) / (w1 - w0)
        b = s0 - a * w0
        if all(abs(a * f(z) + b - complex(*sp)) <= POS_TOL for z, sp in zip(layout_root, svg_root)):
            return lambda z, a=a, b=b, f=f: a * f(z) + b
    return None


def _px_pair_same(a, b):
    d = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1])
    return (d(a[0], b[0]) <= POS_TOL and d(a[1], b[1]) <= POS_TOL) or (d(a[0], b[1]) <= POS_TOL and d(a[1], b[0]) <= POS_TOL)


def _net_line_role(e):
    stroke = (e.get('stroke') or '').lower()
    try: width = float(e.get('stroke-width') or 0)
    except ValueError: return '?'
    if stroke == NET_ACCENT_STROKE and width >= 2.2: return 'ACCENT'
    if stroke == '#111' and width >= 2.2: return 'REF'
    if stroke == '#111' and width <= 1.8: return None
    return '?'


def audit_net_layout_and_emphasis(net, ctx, cycles, polys, P3, root_id, joins, solid):
    root, errors = ctx['root'], ctx['errors']
    layout = net_layout(cycles, P3, root_id, joins)
    if layout is None:
        errors.append('SOLID_NET_LAYOUT_UNRESOLVED')
        return
    fit = net_fit(layout[root_id], polys[root_id])
    if fit is None:
        errors.append('SOLID_NET_LAYOUT_MISMATCH:' + root_id)
        return
    expected_px = {fid: [(fit(z).real, fit(z).imag) for z in pts] for fid, pts in layout.items()}
    for fid, want in expected_px.items():
        got = polys.get(fid) or []
        if len(got) != len(want) or any(math.hypot(g[0] - w[0], g[1] - w[1]) > POS_TOL for g, w in zip(got, want)): errors.append('SOLID_NET_LAYOUT_MISMATCH:' + fid)
    order = {id(el): k for k, el in enumerate(root.iter())}
    first_line = min([order[id(e)] for e in root.iter(NS + 'line') if e.get('data-role') == 'net-edge'] or [10 ** 9])
    first_label = min([order[id(g)] for g in ctx['labels']] or [10 ** 9])
    # tinted faces: exactly the planned faces, each drawn on that face's own polygon, under every line and label
    want_fill = {}
    for h in net.get('highlights') or []:
        if h.get('face') in want_fill or h.get('face') not in cycles: errors.append('SOLID_NET_HIGHLIGHT_PLAN_INVALID')
        else: want_fill[h['face']] = h.get('fill') or 'LIGHT'
    drawn = {}
    for el in root.iter(NS + 'polygon'):
        if el.get('data-role') != 'net-highlight': continue
        if el.get('data-face') in drawn: errors.append('SOLID_NET_HIGHLIGHT_DUPLICATE:' + str(el.get('data-face')))
        drawn[el.get('data-face')] = el
    if sorted(want_fill) != sorted(drawn): errors.append('SOLID_NET_HIGHLIGHT_SET_MISMATCH')
    for fid, el in drawn.items():
        if fid not in want_fill: continue
        want = expected_px[fid]
        got = _points(el.get('points'))
        if len(got) != len(want) or any(math.hypot(g[0] - w[0], g[1] - w[1]) > POS_TOL for g, w in zip(got, want)): errors.append('SOLID_NET_HIGHLIGHT_FACE_MISMATCH:' + fid)
        color, opacity = NET_FILL_STYLE.get(want_fill[fid], ('?', -1.0))
        try: opac = float(el.get('fill-opacity'))
        except (TypeError, ValueError): opac = -2.0
        if (el.get('fill') or '').lower() != color or abs(opac - opacity) > 1e-9 or el.get('data-fill') != want_fill[fid]: errors.append('SOLID_NET_HIGHLIGHT_FILL_MISMATCH:' + fid)
        if order[id(el)] > min(first_line, first_label): errors.append('SOLID_NET_HIGHLIGHT_OVER_LINES:' + fid)
    # stressed edges: the planned edges, nothing else, drawn in the planned role
    names_by_face = {}
    for fid, cyc in cycles.items():
        given = (net.get('corners') or {}).get(fid)
        names_by_face[fid] = list(given) if given is not None else [solid['verts'][i][0] for i in cyc]
    expected = []
    expected_diagonals = []   # ((px, px), role, label, face id, 'i-j')

    def adjacent(n, i, j): return (i + 1) % n == j or (j + 1) % n == i
    for s in net.get('segments') or []:
        role = s.get('role') or 'ACCENT'
        if s.get('diagonal') is not None:
            fid, pair = s.get('face'), s['diagonal']
            if fid not in cycles or not isinstance(pair, list) or len(pair) != 2 or not all(isinstance(v, int) for v in pair):
                errors.append('SOLID_NET_SEGMENT_PLAN_INVALID')
                continue
            i, j = sorted(pair)
            n = len(cycles[fid])
            if not 0 <= i < j < n or adjacent(n, i, j):
                errors.append('SOLID_NET_SEGMENT_PLAN_INVALID')
                continue
            pts = expected_px[fid]
            expected_diagonals.append(((pts[i], pts[j]), role, '%s:%d-%d' % (fid, i, j), fid, '%d-%d' % (i, j)))
            continue
        if s.get('face') is not None:
            fid, ei = s['face'], s['edge']
            if fid not in cycles or not isinstance(ei, int) or not 0 <= ei < len(cycles[fid]):
                errors.append('SOLID_NET_SEGMENT_PLAN_INVALID')
                continue
            pts = expected_px[fid]
            expected.append(((pts[ei], pts[(ei + 1) % len(pts)]), role, '%s:%d' % (fid, ei)))
        else:
            a_name, b_name = s.get('from'), s.get('to')
            found = []
            for fid, cyc in cycles.items():
                names, pts = names_by_face[fid], expected_px[fid]
                n = len(cyc)
                for k in range(n):
                    x = names[k] if k < len(names) else None
                    y = names[(k + 1) % n] if (k + 1) % n < len(names) else None
                    if x and y and {x, y} == {a_name, b_name}: found.append((pts[k], pts[(k + 1) % n]))
            if not found:
                # no drawn edge carries the two names: a diagonal of one face (both names on it, not neighbours) does
                diagonals = []
                for fid, cyc in cycles.items():
                    names, pts = names_by_face[fid], expected_px[fid]
                    n = len(cyc)
                    if a_name in names and b_name in names:
                        i, j = sorted((names.index(a_name), names.index(b_name)))
                        if i != j and not adjacent(n, i, j): diagonals.append(((pts[i], pts[j]), fid, '%d-%d' % (i, j)))
                if diagonals and all(_px_pair_same(diagonals[0][0], d[0]) for d in diagonals):
                    expected_diagonals.append((diagonals[0][0], role, '%s%s' % (a_name, b_name), diagonals[0][1], diagonals[0][2]))
                    continue
            if not found or any(not _px_pair_same(found[0], f) for f in found):
                errors.append('SOLID_NET_SEGMENT_PLAN_UNRESOLVED:%s%s' % (a_name, b_name))
                continue
            expected.append((found[0], role, '%s%s' % (a_name, b_name)))
    net_lines = [e for e in root.iter(NS + 'line') if e.get('data-role') == 'net-edge']
    drawn_lines = [(e, ((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2'))), _net_line_role(e)) for e in net_lines]
    for seg, role, label in expected:
        hits = [d for d in drawn_lines if _px_pair_same(d[1], seg)]
        if len(hits) != 1: errors.append('SOLID_NET_EMPHASIS_EDGE_MISSING:' + label)
        elif hits[0][2] != role: errors.append('SOLID_NET_EMPHASIS_ROLE_MISMATCH:' + label)
    for e, seg, role in drawn_lines:
        ident = str(e.get('id'))
        if role == '?': errors.append('SOLID_NET_EDGE_STYLE_UNKNOWN:' + ident)
        elif role is not None and not any(_px_pair_same(seg, x[0]) for x in expected): errors.append('SOLID_NET_EMPHASIS_UNEXPECTED:' + ident)
        if e.get('data-accent') != role: errors.append('SOLID_NET_ACCENT_ATTRIBUTE_INCONSISTENT:' + ident)
    # stressed face diagonals: exactly the planned ones, each on its own face between the two planned corners, in the planned role
    diag_els = [e for e in root.iter(NS + 'line') if e.get('data-role') == 'net-diagonal']
    used = set()
    for seg, role, label, fid, pair in expected_diagonals:
        hits = [e for e in diag_els if _px_pair_same(((_num(e, 'x1'), _num(e, 'y1')), (_num(e, 'x2'), _num(e, 'y2'))), seg)]
        if len(hits) != 1:
            errors.append('SOLID_NET_DIAGONAL_MISSING:' + label)
            continue
        e = hits[0]
        used.add(id(e))
        if e.get('data-face') != fid or e.get('data-diagonal') != pair: errors.append('SOLID_NET_DIAGONAL_FACE_MISMATCH:' + label)
        if _net_line_role(e) != role: errors.append('SOLID_NET_DIAGONAL_ROLE_MISMATCH:' + label)
        if e.get('data-accent') != role: errors.append('SOLID_NET_ACCENT_ATTRIBUTE_INCONSISTENT:' + str(e.get('id')))
        if _dashed(e): errors.append('SOLID_NET_DIAGONAL_STYLE_MISMATCH:' + label)
    for e in diag_els:
        if id(e) not in used: errors.append('SOLID_NET_DIAGONAL_UNEXPECTED:' + str(e.get('id')))
    check_net_right_angles(net, root, errors, cycles, expected_px, P3)


def check_net_right_angles(net, root, errors, cycles, expected_px, P3):
    """net.rightAngles: a small square at a corner whose two edges are truly perpendicular (3D), its legs along the two edges of the drawn face, equally long, nothing else drawn"""
    want = []
    for m in net.get('rightAngles') or []:
        fid, ci = m.get('face'), m.get('corner')
        if fid not in cycles or not isinstance(ci, int) or isinstance(ci, bool) or not 0 <= ci < len(cycles[fid]) or (fid, ci) in want:
            errors.append('SOLID_NET_RIGHT_ANGLE_PLAN_INVALID')
            continue
        cyc, n = cycles[fid], len(cycles[fid])
        V, A, B = P3(cyc[ci]), P3(cyc[(ci - 1) % n]), P3(cyc[(ci + 1) % n])
        if abs(vdot(vunit(vsub(A, V)), vunit(vsub(B, V)))) > 1e-6: errors.append('SOLID_NET_RIGHT_ANGLE_NOT_RIGHT:%s:%d' % (fid, ci))
        want.append((fid, ci))
    drawn = {}
    for el in root.iter(NS + 'polyline'):
        if el.get('data-role') != 'net-right-angle': continue
        try: key = (el.get('data-face'), int(el.get('data-corner')))
        except (TypeError, ValueError):
            errors.append('SOLID_NET_RIGHT_ANGLE_UNREADABLE:' + str(el.get('id')))
            continue
        if key in drawn: errors.append('SOLID_NET_RIGHT_ANGLE_DUPLICATE:%s:%d' % key)
        drawn[key] = el
    if sorted(want) != sorted(drawn): errors.append('SOLID_NET_RIGHT_ANGLE_SET_MISMATCH')
    for (fid, ci), el in drawn.items():
        if (fid, ci) not in want or fid not in expected_px: continue
        pts_px, n = expected_px[fid], len(expected_px[fid])
        V, A, B = pts_px[ci], pts_px[(ci - 1) % n], pts_px[(ci + 1) % n]
        pts = _points(el.get('points'))
        if len(pts) != 3:
            errors.append('SOLID_NET_RIGHT_ANGLE_GEOMETRY:%s:%d' % (fid, ci))
            continue
        p0, p1, p2 = pts
        la, lb = math.hypot(A[0] - V[0], A[1] - V[1]), math.hypot(B[0] - V[0], B[1] - V[1])
        l0, l2 = math.hypot(p0[0] - V[0], p0[1] - V[1]), math.hypot(p2[0] - V[0], p2[1] - V[1])
        on_a = l0 > 0 and abs((p0[0] - V[0]) * (A[1] - V[1]) - (p0[1] - V[1]) * (A[0] - V[0])) <= POS_TOL * la and (p0[0] - V[0]) * (A[0] - V[0]) + (p0[1] - V[1]) * (A[1] - V[1]) > 0
        on_b = l2 > 0 and abs((p2[0] - V[0]) * (B[1] - V[1]) - (p2[1] - V[1]) * (B[0] - V[0])) <= POS_TOL * lb and (p2[0] - V[0]) * (B[0] - V[0]) + (p2[1] - V[1]) * (B[1] - V[1]) > 0
        corner_ok = math.hypot(p1[0] - (p0[0] + p2[0] - V[0]), p1[1] - (p0[1] + p2[1] - V[1])) <= POS_TOL
        if not (on_a and on_b and corner_ok and abs(l0 - l2) <= POS_TOL and l0 >= 3.0 and l0 <= 0.5 * min(la, lb)): errors.append('SOLID_NET_RIGHT_ANGLE_GEOMETRY:%s:%d' % (fid, ci))


def _polys_overlap(a, b):
    def cr(p, q, r): return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    na, nb = len(a), len(b)
    for i in range(na):
        for j in range(nb):
            p, q, r, s = a[i], a[(i + 1) % na], b[j], b[(j + 1) % nb]
            if cr(p, q, r) * cr(p, q, s) < -1e-6 and cr(r, s, p) * cr(r, s, q) < -1e-6: return True

    def inside(poly, pt):
        return _winding_inside(poly, pt)

    def shrink(poly):
        c = (sum(p[0] for p in poly) / len(poly), sum(p[1] for p in poly) / len(poly))
        return [(c[0] + (p[0] - c[0]) * 0.9, c[1] + (p[1] - c[1]) * 0.9) for p in poly], c
    sa, ca = shrink(a)
    sb, cb = shrink(b)
    return any(inside(b, p) for p in sa) or any(inside(a, p) for p in sb) or inside(b, ca) or inside(a, cb)
