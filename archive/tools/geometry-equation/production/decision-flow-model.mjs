// Exact binary decision-tree topology. Only presentation labels are authored.
const fail = code => { throw Error(code); };
const object = v => v && typeof v === 'object' && !Array.isArray(v);
const keys = (v, allowed, code) => { if (!object(v) || Object.keys(v).some(k => !allowed.includes(k))) fail(code); };
const idPattern = /^[a-z][a-z0-9_-]{0,23}$/;
export function solveDecisionFlow(flow) {
  keys(flow, ['root','nodes','edges'], 'FLOW_PLAN_INVALID');
  if (!idPattern.test(flow.root ?? '') || !Array.isArray(flow.nodes) || flow.nodes.length < 3 || flow.nodes.length > 7 || !Array.isArray(flow.edges)) fail('FLOW_PLAN_INVALID');
  const nodes = new Map();
  for (const node of flow.nodes) {
    keys(node, ['id','type','label'], 'FLOW_NODE_INVALID');
    if (!idPattern.test(node.id ?? '') || !['DECISION','RESULT'].includes(node.type) || typeof node.label !== 'string' || !node.label.trim() || node.label !== node.label.trim() || node.label.length > 24 || /[\r\n<>]/u.test(node.label)) fail('FLOW_NODE_INVALID');
    if (nodes.has(node.id)) fail('FLOW_NODE_DUPLICATE');
    nodes.set(node.id, {...node});
  }
  if (!nodes.has(flow.root) || nodes.get(flow.root).type !== 'DECISION') fail('FLOW_ROOT_INVALID');
  const outgoing = new Map([...nodes.keys()].map(id => [id, new Map()]));
  const incoming = new Map([...nodes.keys()].map(id => [id, 0]));
  for (const edge of flow.edges) {
    keys(edge, ['from','to','answer'], 'FLOW_EDGE_INVALID');
    if (!nodes.has(edge.from) || !nodes.has(edge.to) || !['예','아니오'].includes(edge.answer) || nodes.get(edge.from).type !== 'DECISION') fail('FLOW_EDGE_INVALID');
    if (outgoing.get(edge.from).has(edge.answer)) fail('FLOW_BRANCH_DUPLICATE');
    outgoing.get(edge.from).set(edge.answer, edge.to);
    incoming.set(edge.to, incoming.get(edge.to) + 1);
  }
  for (const [id, n] of nodes) {
    if (n.type === 'DECISION' && (outgoing.get(id).size !== 2 || !outgoing.get(id).has('예') || !outgoing.get(id).has('아니오'))) fail('FLOW_BRANCH_INCOMPLETE');
    if (incoming.get(id) !== (id === flow.root ? 0 : 1)) fail('FLOW_NOT_TREE');
  }
  const ordered = [], edges = [], visited = new Set();
  function visit(id, depth, path) {
    if (visited.has(id)) fail('FLOW_CYCLE');
    if (depth > 2) fail('FLOW_DEPTH_UNSUPPORTED');
    visited.add(id);
    ordered.push({...nodes.get(id),depth,path});
    for (const answer of ['예','아니오']) {
      const target = outgoing.get(id).get(answer);
      if (target !== undefined) { edges.push({from:id,to:target,answer}); visit(target, depth + 1, path + (answer === '예' ? '0' : '1')); }
    }
  }
  visit(flow.root, 0, '');
  if (visited.size !== nodes.size) fail('FLOW_UNREACHABLE');
  return {root: flow.root, nodes: ordered, edges};
}
