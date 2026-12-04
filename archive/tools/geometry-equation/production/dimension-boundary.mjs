// A dimension can refer to all or part of a straight side of a simple drawn polygon.
// All predicates operate in normalized model coordinates: translation, rotation and change of units preserve the decision.
const EPSILON = 1e-8;
const SIDES = { ABOVE: [0, 1], BELOW: [0, -1], LEFT: [-1, 0], RIGHT: [1, 0] };
const delta = (p, q) => [p[0] - q[0], p[1] - q[1]];
const norm = v => Math.hypot(...v);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
const distance = (p, q) => norm(delta(p, q));
const finitePoint = p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite);
const fail = (cause, id) => { throw Error('DIMENSION_BOUNDARY_' + cause + ':' + id); };

function frame(a, b) {
  const span = delta(b, a), length = norm(span);
  return { a, b, length, unit: length > 0 ? span.map(x => x / length) : [0, 0] };
}

function projection(line, p) {
  return dot(delta(p, line.a), line.unit);
}

function signedDistance(line, p) {
  return cross(line.unit, delta(p, line.a));
}

function pointOnSegment(line, p) {
  const t = projection(line, p);
  return Math.abs(signedDistance(line, p)) <= EPSILON && t >= -EPSILON && t <= line.length + EPSILON;
}

// Intersecting or touching nonconsecutive sides give more than one local interior.
function segmentsMeet(x, y) {
  if (pointOnSegment(x, y.a) || pointOnSegment(x, y.b) || pointOnSegment(y, x.a) || pointOnSegment(y, x.b)) return true;
  return signedDistance(x, y.a) * signedDistance(x, y.b) < 0 && signedDistance(y, x.a) * signedDistance(y, x.b) < 0;
}

// Closed intervals on one line may come from a longer existing stroke or several adjacent strokes.
function spansCover(line, edges) {
  const spans = [];
  for (const edge of edges) {
    if (Math.abs(signedDistance(line, edge.a)) > EPSILON || Math.abs(signedDistance(line, edge.b)) > EPSILON) continue;
    const a = projection(line, edge.a), b = projection(line, edge.b);
    spans.push([Math.min(a, b), Math.max(a, b)]);
  }
  let end = 0;
  for (const [lo, hi] of spans.sort((a, b) => a[0] - b[0])) {
    if (lo > end + EPSILON) break;
    end = Math.max(end, hi);
    if (end >= line.length - EPSILON) return true;
  }
  return false;
}

export function prepareDimensionBoundary(loop, points, segments, id) {
  if (!Array.isArray(loop) || loop.length < 3 || new Set(loop).size !== loop.length) fail('LOOP_INVALID', id);
  const polygon = loop.map(key => typeof key === 'string' && Object.hasOwn(points,key) ? points[key]?.approximation : null);
  if (!polygon.every(finitePoint)) fail('LOOP_INVALID', id);
  const origin = polygon[0];
  const scale = polygon.reduce((m,p) => Math.max(m, distance(p, origin)), 0);
  if (!Number.isFinite(scale) || scale === 0) fail('LOOP_INVALID', id);
  const normalize = p => delta(p, origin).map(v => v / scale);
  const vertices = polygon.map(normalize);
  const edges = vertices.map((a,i) => frame(a, vertices[(i+1) % vertices.length]));
  if (edges.some(e => e.length <= EPSILON)) fail('LOOP_INVALID', id);
  const doubleArea = edges.reduce((sum, e) => sum + cross(e.a, e.b), 0);
  if (Math.abs(doubleArea) <= EPSILON) fail('LOOP_INVALID', id);
  for (let i = 0; i < edges.length; i++) {
    const edge = edges[i], next = edges[(i+1) % edges.length];
    if (Math.abs(cross(edge.unit,next.unit)) <= EPSILON && dot(edge.unit,next.unit) < 0) fail('LOOP_INVALID', id);
    for (let j = i + 2; j < edges.length; j++) {
      if (i === 0 && j === edges.length - 1) continue;
      if (segmentsMeet(edge, edges[j])) fail('LOOP_INVALID', id);
    }
  }
  const drawn = [];
  for (const segment of Array.isArray(segments) ? segments : []) {
    if (segment?.dashed || !Array.isArray(segment?.refs) || segment.refs.length !== 2) continue;
    const pair = segment.refs.map(ref => points[ref]?.approximation);
    if (pair.every(finitePoint)) drawn.push(frame(normalize(pair[0]), normalize(pair[1])));
  }
  if (edges.some(edge => !spansCover(edge, drawn))) fail('EDGE_NOT_DRAWN', id);
  return { edges, normalize, winding: Math.sign(doubleArea) };
}

export function exteriorDimensionSide(boundary, fromXY, toXY, explicitSide, id) {
  if (!finitePoint(fromXY) || !finitePoint(toXY)) return null;
  const span = frame(boundary.normalize(fromXY), boundary.normalize(toXY));
  if (span.length <= EPSILON) return null;
  let normal;
  for (const direction of [1, -1]) {
    const aligned = boundary.edges.filter(edge => direction * dot(span.unit, edge.unit) > 0);
    if (!spansCover(span, aligned)) continue;
    // An anticlockwise edge has its exterior on its right in model space (y up).
    const sign = boundary.winding * direction;
    normal = [sign * span.unit[1], -sign * span.unit[0]];
    break;
  }
  if (!normal) return null;
  if (explicitSide !== undefined && explicitSide !== 'AUTO') {
    if (!Object.hasOwn(SIDES, explicitSide) || dot(normal, SIDES[explicitSide]) < 0.2) fail('SIDE_CONFLICT', id);
    return explicitSide;
  }
  return Object.keys(SIDES).reduce((best, side) => dot(normal, SIDES[side]) > dot(normal, SIDES[best]) + EPSILON ? side : best);
}
