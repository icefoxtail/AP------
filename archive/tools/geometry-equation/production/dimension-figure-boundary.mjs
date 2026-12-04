// Only use a boundary made of visible straight segments. An author declaration takes precedence.
function neighborsFor(segments) {
  const neighbors = new Map();
  for (const segment of segments) {
    if (!Array.isArray(segment?.refs) || segment.refs.length !== 2) return null;
    if (segment.dashed || (segment.style && segment.style !== 'SOLID')) return null;
    const [a, b] = segment.refs;
    if (typeof a !== 'string' || typeof b !== 'string' || a === b) return null;
    for (const [vertex, next] of [[a,b],[b,a]]) {
      if (!neighbors.has(vertex)) neighbors.set(vertex, new Set());
      const edges = neighbors.get(vertex);
      if (edges.has(next)) return null;
      edges.add(next);
    }
  }
  return neighbors;
}

function closedContour(neighbors) {
  if (!neighbors || neighbors.size < 3 || [...neighbors.values()].some(edges => edges.size !== 2)) return null;
  const start = neighbors.keys().next().value;
  const visited = new Set();
  let previous, vertex = start;
  while (!visited.has(vertex)) {
    visited.add(vertex);
    const next = [...neighbors.get(vertex)].find(candidate => candidate !== previous);
    previous = vertex;
    vertex = next;
  }
  return vertex === start && visited.size === neighbors.size ? [...visited] : null;
}

// Keep only drawn edges for which all drawn vertices lie in one closed half-plane.
// The remaining edges must actually close: a missing edge of a convex hull is never invented.
function supportingContour(segments, names, points) {
  const coords = [...names].map(name => points?.[name]?.approximation);
  if (!coords.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite))) return null;
  const [origin] = coords;
  const span = Math.max(...coords.map(([x,y]) => Math.hypot(x - origin[0], y - origin[1])));
  if (!span || !Number.isFinite(span)) return null;
  const boundary = segments.filter(({refs:[from,to]}) => {
    const [ax,ay] = points[from].approximation, [bx,by] = points[to].approximation;
    const dx = bx - ax, dy = by - ay, length = Math.hypot(dx,dy);
    if (!length) return false;
    const ux = dx / length, uy = dy / length;
    let left = false, right = false;
    for (const [x,y] of coords) {
      const distance = (ux * (y - ay) - uy * (x - ax)) / span;
      left ||= distance > 1e-8;
      right ||= distance < -1e-8;
      if (left && right) return false;
    }
    return left || right;
  });
  return closedContour(neighborsFor(boundary));
}

export function selectDimensionOutline(plan, model, hasEligibleAutoSide, points) {
  if (Object.hasOwn(plan.planeMarks ?? {}, 'dimensionBoundary')) {
    return {loop: plan.planeMarks.dimensionBoundary, declared: true};
  }
  if (!hasEligibleAutoSide || !Array.isArray(plan.displaySegments) || plan.displaySegments.length < 3) return null;
  // Without explicit lists, the construction compiler may also display model lines or circles.
  if ((!Array.isArray(plan.displayLines) && Object.keys(model?.lines ?? {}).length) ||
      (!Array.isArray(plan.displayCircles) && Object.keys(model?.circles ?? {}).length) ||
      plan.displayLines?.length || plan.displayCircles?.length || plan.planeMarks?.arcs?.length ||
      plan.planeMarks?.traces?.length) return null;
  const neighbors = neighborsFor(plan.displaySegments);
  if (!neighbors) return null;
  // A fill can follow the same drawn vertices. A curved or independently positioned fill cannot prove an outline.
  const regions = plan.planeMarks?.regions ?? [];
  if (!Array.isArray(regions)) return null;
  for (const region of regions) {
    if (!Array.isArray(region?.shapes) || (region.holes !== undefined && !Array.isArray(region.holes))) return null;
    if (![...region.shapes, ...(region.holes ?? [])].every(shape =>
      Array.isArray(shape?.polygon) && shape.polygon.every(name => neighbors.has(name)))) return null;
  }
  const loop = closedContour(neighbors) ?? supportingContour(plan.displaySegments, neighbors.keys(), points);
  return loop ? {loop, declared: false} : null;
}
