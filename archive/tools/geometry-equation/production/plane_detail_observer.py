"""Independently read a DETAIL callout from final SVG coordinates and source points."""
import math

SQUARE_PX = 22.0
MODEL_TOLERANCE = 1e-7
PIXEL_TOLERANCE = 1e-5


def _tag(node):
    return node.tag.split('}')[-1] if node is not None else None


def _clipped_ends(a, b, window):
    # Find all visible endpoints and side intersections, then retain the extreme parameter values.
    limits = (window[:2], window[2:])
    delta = (b[0] - a[0], b[1] - a[1])
    at = lambda t: (a[0] + t * delta[0], a[1] + t * delta[1])
    inside = lambda q: all(lo - 1e-9 <= value <= hi + 1e-9 for value, (lo, hi) in zip(q, limits))
    crossings = [t for t, point in ((0, a), (1, b)) if inside(point)]
    for axis, sides in enumerate(limits):
        if delta[axis]:
            for side in sides:
                t = (side - a[axis]) / delta[axis]
                if 0 <= t <= 1 and inside(at(t)):
                    crossings.append(t)
    if not crossings or max(crossings) - min(crossings) <= 1e-9:
        return None
    return at(min(crossings)), at(max(crossings))


def _line(node):
    return [(float(node.get('x' + suffix)), float(node.get('y' + suffix))) for suffix in ('1', '2')]


def _glyphs(node):
    if node is None:
        return []
    return [path.get('data-c') for path in node.iter() if _tag(path) == 'path' and path.get('data-c')]


def observe_detail(row, p, elements, inverse, errors, observations):
    """Compare a final DETAIL copy with model points. Return its one expected guide id."""
    cid = row['id']
    prefix = cid + '__'
    report = lambda kind, part='': errors.append('DETAIL_CALLOUT_' + kind + ':' + cid + (':' + part if part else ''))
    guide_id = prefix + 'g1'
    points = p['points']
    window, scale = row['window'], row['scale']
    focus = row['focus']
    angle = next((angle for angle in p.get('rightAngles', []) if angle['id'] == row['rightAngle']), None)
    if angle is None or angle['refs'][1] not in focus:
        report('RIGHT_ANGLE_INVALID')
        return guide_id
    first, vertex, second = angle['refs']
    copy = {}
    for pid in focus:
        point = elements.get(prefix + pid)
        main = elements.get(pid)
        if _tag(point) != 'circle' or point.get('data-role') != 'point' or _tag(main) != 'circle' or main.get('data-role') != 'point':
            report('FOCUS_NOT_DRAWN', pid)
            continue
        copy[pid] = inverse(float(point.get('cx')), float(point.get('cy')))
        source_label = elements.get(pid + '-name')
        if pid in p.get('hiddenPointNames', []):
            fallback = next((label for label in (p.get('marks') or {}).get('textLabels', [])
                             if label.get('at') == pid and label.get('text') == pid and label.get('labelKind') == 'MATH'), None)
            source_label = elements.get(fallback['id']) if fallback else None
        label = elements.get(prefix + pid + '-name')
        if (not _glyphs(source_label) or source_label.get('data-owner') != pid
                or _glyphs(label) != _glyphs(source_label) or label.get('data-owner') != prefix + pid):
            report('NAME_MISMATCH', pid)
    if len(copy) != len(focus):
        return guide_id

    source_vertex, actual_vertex = points[vertex], copy[vertex]
    project = lambda q: tuple(v + scale * (s - a) for v, s, a in zip(actual_vertex, q, source_vertex))
    for pid in focus:
        if math.dist(copy[pid], project(points[pid])) > MODEL_TOLERANCE:
            report('FOCUS_PROJECTION_MISMATCH', pid)

    source_segments = {segment['id']: segment for segment in p.get('segments', [])}
    expected_visible = {}
    for sid in row['segments']:
        segment = source_segments.get(sid)
        if segment is None:
            report('SEGMENT_UNKNOWN', sid)
            continue
        a, b = (points[pid] for pid in segment['refs'])
        ends = _clipped_ends(a, b, window)
        if ends is None:
            report('SEGMENT_OUTSIDE_WINDOW', sid)
            continue
        expected = tuple(map(project, ends))
        expected_visible[sid] = expected
        line = elements.get(prefix + 'crop-' + sid)
        if _tag(line) != 'line' or line.get('data-role') != 'line':
            report('SEGMENT_MISSING', sid)
            continue
        if any(math.dist(got, want) > MODEL_TOLERANCE for got, want in zip((inverse(*q) for q in _line(line)), expected)):
            report('SEGMENT_PROJECTION_MISMATCH', sid)
        want_dash = '6 4' if segment.get('dashed') is True else ''
        if line.get('stroke-dasharray', '') != want_dash:
            report('SEGMENT_STYLE_MISMATCH', sid)
        expected_stroke = 3.2 if segment.get('emphasis') else 1.6
        if abs(float(line.get('stroke-width', 0)) - expected_stroke) > PIXEL_TOLERANCE:
            report('SEGMENT_STYLE_MISMATCH', sid)

    guide = elements.get(guide_id)
    if _tag(guide) != 'line' or guide.get('data-role') != 'guide' or guide.get('stroke') != '#8a8a8a' or guide.get('stroke-dasharray') != '2 4':
        report('GUIDE_MISSING')
    elif any(math.dist(got, want) > MODEL_TOLERANCE for got, want in zip((inverse(*q) for q in _line(guide)), (source_vertex, actual_vertex))):
        report('GUIDE_PROJECTION_MISMATCH')

    # The independently recomputed window lies on its declared side of all drawn source dots.
    # Its translation is already bound by the observed vertices, clipped legs and guide.
    x0, x1, y0, y1 = window
    (left, bottom), (right, top) = project((x0, y0)), project((x1, y1))
    main_dots = [inverse(float(dot.get('cx')), float(dot.get('cy'))) for pid in points
                 if _tag(dot := elements.get(pid)) == 'circle' and dot.get('data-role') == 'point']
    at = row.get('at', 'RIGHT')
    if not main_dots or not {
        'RIGHT': lambda: left > max(q[0] for q in main_dots),
        'LEFT': lambda: right < min(q[0] for q in main_dots),
        'ABOVE': lambda: bottom > max(q[1] for q in main_dots),
        'BELOW': lambda: top < min(q[1] for q in main_dots),
    }.get(at, lambda: False)():
        report('SIDE_MISMATCH')

    mark = elements.get(prefix + 'square')
    if _tag(mark) != 'polyline' or mark.get('data-role') != 'indicator':
        report('SQUARE_MISSING')
    else:
        bits = [tuple(map(float, pair.split(','))) for pair in mark.get('points', '').split()]
        ox, oy, sx, sy = (p['transform'][key] for key in ('originX', 'originY', 'sx', 'sy'))
        forward = lambda q: (ox + sx * q[0], oy - sy * q[1])
        center = forward(actual_vertex)
        source_rays = [forward(project(points[r])) for r in (first, second)]
        vectors = [(ray[0] - center[0], ray[1] - center[1]) for ray in source_rays]
        lengths = [math.hypot(*v) for v in vectors]
        if min(lengths) <= 0 or abs(sum(u * v for u, v in zip(*vectors))) > 1e-8 * math.prod(lengths):
            report('RIGHT_ANGLE_SOURCE_MISMATCH')
        else:
            legs = [(SQUARE_PX * v[0] / length, SQUARE_PX * v[1] / length) for v, length in zip(vectors, lengths)]
            want = [tuple(center[i] + offset[i] for i in range(2))
                    for offset in (legs[0], tuple(sum(pair) for pair in zip(*legs)), legs[1])]
            if len(bits) != 3 or any(math.dist(got, target) > PIXEL_TOLERANCE for got, target in zip(bits, want)):
                report('SQUARE_GEOMETRY_MISMATCH')
            if abs(float(mark.get('stroke-width', 0)) - 1.6) > PIXEL_TOLERANCE or mark.get('stroke-dasharray'):
                report('SQUARE_STYLE_MISMATCH')
            for ray_id, direction, length in zip((first, second), vectors, lengths):
                unit = (direction[0] / length, direction[1] / length)
                reaches = []
                for visible in expected_visible.values():
                    ends = [forward(q) for q in visible]
                    offsets = [(q[0] - center[0], q[1] - center[1]) for q in ends]
                    if any(abs(unit[0] * y - unit[1] * x) > PIXEL_TOLERANCE for x, y in offsets):
                        continue
                    along = [unit[0] * x + unit[1] * y for x, y in offsets]
                    if min(along) <= PIXEL_TOLERANCE:
                        reaches.append(max(along))
                if max(reaches, default=0) < SQUARE_PX:
                    report('SQUARE_RAY_CLIPPED', ray_id)

    observations.append({'id': cid, 'type': 'CALLOUT', 'kind': 'DETAIL', 'focus': focus, 'segments': row['segments'], 'at': at, 'scale': scale})
    return guide_id
