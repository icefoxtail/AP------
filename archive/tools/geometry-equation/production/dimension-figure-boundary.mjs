// Infer a perimeter only when the displayed segments themselves describe one closed contour.
// Interior segments and curved boundaries require the author to identify the intended outline.
function simpleOutline(plan) {
  if (!Array.isArray(plan.displaySegments) || plan.displaySegments.length < 3) return null;
  if (plan.displayLines?.length || plan.displayCircles?.length || plan.planeMarks?.arcs?.length ||
      plan.planeMarks?.traces?.length || plan.planeMarks?.regions?.length) return null;
  const neighbors = new Map();
  for (const segment of plan.displaySegments) {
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
  if ([...neighbors.values()].some(edges => edges.size !== 2)) return null;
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

export function selectDimensionOutline(plan, model, hasEligibleAutoSide) {
  if (Object.hasOwn(plan.planeMarks ?? {}, 'dimensionBoundary')) {
    return {loop: plan.planeMarks.dimensionBoundary, declared: true};
  }
  if (!hasEligibleAutoSide) return null;
  // Without explicit lists, the construction compiler may also display model lines or circles.
  if (!Array.isArray(plan.displayLines) && Object.keys(model?.lines ?? {}).length) return null;
  if (!Array.isArray(plan.displayCircles) && Object.keys(model?.circles ?? {}).length) return null;
  const loop = simpleOutline(plan);
  return loop ? {loop, declared: false} : null;
}
