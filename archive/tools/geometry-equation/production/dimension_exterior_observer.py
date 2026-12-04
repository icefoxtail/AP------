"""Check the visible pieces of an exterior dimension against independent screen-space peer points."""
from plane_regions_observer import locate


def _segment_enters(a, b, polygon):
    if locate(a, polygon) > 0 or locate(b, polygon) > 0:
        return True
    dx, dy = b[0] - a[0], b[1] - a[1]
    cuts = [0.0, 1.0]
    for c, d in zip(polygon, polygon[1:] + polygon[:1]):
        ex, ey = d[0] - c[0], d[1] - c[1]
        det = dx * ey - dy * ex
        if abs(det) < 1e-12:
            continue
        ox, oy = c[0] - a[0], c[1] - a[1]
        t = (ox * ey - oy * ex) / det
        u = (ox * dy - oy * dx) / det
        if 0 < t < 1 and -1e-10 <= u <= 1 + 1e-10:
            cuts.append(t)
    # A line can traverse even a very narrow concave arm between two exterior samples.
    cuts.sort()
    for t0, t1 in zip(cuts, cuts[1:]):
        t = (t0 + t1) / 2
        if t1 - t0 > 1e-12 and locate((a[0] + t*dx, a[1] + t*dy), polygon) > 0:
            return True
    return False


def _box_enters(box, polygon):
    x, y, w, h = box
    # Ignore a tangency or up to one intrinsic unit of blank label-box edge.
    mx, my = min(1, w/4), min(1, h/4)
    left, right, top, bottom = x+mx, x+w-mx, y+my, y+h-my
    corners = [(left, top), (right, top), (right, bottom), (left, bottom)]
    return (locate((x+w/2, y+h/2), polygon) > 0
            or any(left < px < right and top < py < bottom for px, py in polygon)
            or any(_segment_enters(a,b,polygon) for a,b in zip(corners, corners[1:]+corners[:1])))


def exterior_violations(polygon, paths, box):
    codes = []
    if any(_segment_enters(a,b,polygon) for path in paths for a,b in zip(path,path[1:])):
        codes.append('DIMENSION_BOUNDARY_STROKE_INSIDE')
    if box is not None and _box_enters(box, polygon):
        codes.append('DIMENSION_BOUNDARY_LABEL_INSIDE')
    return codes
