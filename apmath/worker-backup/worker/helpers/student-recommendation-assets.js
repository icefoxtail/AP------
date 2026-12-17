// Server only. Never expose this helper, its index or its candidate pool as a
// browser route. Its three pins are assigned together by the trusted publisher.
const SHA = /^[0-9a-f]{64}$/;
const UID = /^qid_v1_[0-9a-f]{64}$/;
const REV = /^archive2-canonical-v1:[0-9a-f]{64}$/;
const KEY = 'recommendations/v1/';
const DESCRIPTOR = 'archive/data-release-v1.json';
const SCHEMA = 'apmath-student-recommendations-v1';
const PUBLIC = 'apmath-archive-public-data-v1';
const SHA_TEST = x => typeof x === 'string' && SHA.test(x);
const check = condition => { if (!condition) throw new Error('RECOMMENDATIONS_UNAVAILABLE'); };
const positive = (x, max = 1000) => Number.isSafeInteger(x) && x > 0 && x <= max;
const fileOK = x => typeof x === 'string' && x.length <= 380 && x === x.normalize('NFC') &&
  /^(?:original|similar|types|textbooks)\/[가-힣A-Za-z0-9./_-]+\.js$/u.test(x) &&
  x.split('/').every(p => p && p !== '.' && p !== '..');
const stem = file => file.replace(/^[^/]+\//, '').replace(/\.js$/i, '').replace(/_(?:기출|유사\d*)$/, '');
const pos = x => x.file + '#' + x.ordinal;
const same = (a, b) => pos(a) === pos(b) && a.uid === b.uid && a.fingerprint === b.fingerprint;
const raw = r => fileOK(r?.file) && positive(r.ordinal) && typeof r.uid === 'string' && UID.test(r.uid) && SHA_TEST(r.fingerprint);
const identity = r => raw(r) && fileOK(r.identity?.file) && positive(r.identity.ordinal);
const checkRef = r => check(identity(r) && Array.isArray(r.parents) && r.parents.length <= 1 &&
  r.parents.every(p => identity(p) && p.parents?.length === 0 && p.file.startsWith('original/')) &&
  (r.file.startsWith('similar/') ? r.parents.length === 1 : r.parents.length === 0));
const encoder = new TextEncoder();
const digest = async input => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',
  typeof input === 'string' ? encoder.encode(input) : input)), b => b.toString(16).padStart(2, '0')).join('');

export const LIMIT = Object.freeze({ requests: 40, bytes: 2 * 1024 * 1024, object: 384 * 1024, cache: 4 * 1024 * 1024,
  root: 32 * 1024, descriptor: 1024, origins: 80, held: 640, open: 8, timeout: 2500, returned: 4 });
// Only verified immutable deployment bytes. No release descriptor, auth,
// pending assignments, user IDs, requests, or recommendation results are cached.
const caches = new WeakMap();
export function immutableCache() {
  const ref = Object.freeze({});
  caches.set(ref, { map: new Map(), size: 0 });
  return ref;
}
const defaultCache = immutableCache();
async function bounded(fn, signal) {
  signal.throwIfAborted();
  let stop;
  try {
    return await Promise.race([new Promise((_, reject) => {
      stop = () => reject(new Error('RECOMMENDATIONS_UNAVAILABLE'));
      signal.addEventListener('abort', stop, { once: true });
    }), Promise.resolve().then(() => { signal.throwIfAborted(); return fn(); })]);
  } finally { signal.removeEventListener('abort', stop); }
}
function openReader({ pin, transport, signal, metrics = {}, cache = defaultCache }) {
  const { manifest, version, root } = pin || {};
  check(SHA_TEST(manifest) && SHA_TEST(root) && typeof version === 'string' && REV.test(version) && typeof transport === 'function');
  const memo = new Map(), store = caches.get(cache);
  let requests = 0, received = 0, decoded = 0, hits = 0;
  const parse = bytes => JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  const update = () => Object.assign(metrics, { requests, bytes: received, decoded, hits });
  async function load(key, max, expected, size) {
    signal.throwIfAborted();
    check(positive(max, LIMIT.object) && decoded + (size || 1) <= LIMIT.bytes);
    if (expected && store?.map.has(key)) {
      const bytes = store.map.get(key);
      check(bytes.length <= max && (!size || bytes.length === size));
      decoded += bytes.length;
      check(decoded <= LIMIT.bytes);
      store.map.delete(key); store.map.set(key, bytes);
      hits++; update();
      return parse(bytes);
    }
    check(++requests <= LIMIT.requests);
    const response = await bounded(() => transport(key, signal), signal);
    const declared = response?.headers?.get('content-length');
    if (response?.status !== 200 || !response.body || response.redirected ||
        (declared != null && (!/^\d+$/.test(declared) || Number(declared) > max ||
          (!response.headers.get('content-encoding') && size && size !== Number(declared))))) {
      response?.body?.cancel().catch(() => {}); check(false);
    }
    const stream = response.body.getReader(), parts = [];
    let seen = 0, complete = false;
    try {
      for (;;) {
        const chunk = await bounded(() => stream.read(), signal);
        if (chunk.done) { complete = true; break; }
        check(chunk.value instanceof Uint8Array && chunk.value.length > 0 && parts.length < 4096);
        seen += chunk.value.length; received += chunk.value.length; decoded += chunk.value.length;
        check(seen <= max && decoded <= LIMIT.bytes);
        parts.push(chunk.value);
      }
    } finally {
      if (!complete) stream.cancel().catch(() => {});
      stream.releaseLock();
    }
    check(seen > 0 && (!size || seen === size));
    const bytes = new Uint8Array(seen);
    let start = 0;
    for (const part of parts) { bytes.set(part, start); start += part.length; }
    if (expected) check(await digest(bytes) === expected);
    const doc = parse(bytes);
    if (expected && store && !store.map.has(key)) {
      while (store.size + seen > LIMIT.cache) {
        const first = store.map.keys().next().value;
        store.size -= store.map.get(first).length;
        store.map.delete(first);
      }
      store.map.set(key, bytes); store.size += seen;
    }
    update();
    return doc;
  }
  async function recheck() {
    const doc = await load(DESCRIPTOR, LIMIT.descriptor);
    check(doc?.schemaVersion === PUBLIC && doc.manifest === manifest);
  }
  function read(pointer) {
    check(Array.isArray(pointer) && pointer.length === 2 && SHA_TEST(pointer[0]) && positive(pointer[1], LIMIT.object));
    const [hash, size] = pointer;
    const entry = memo.get(hash);
    if (entry) { check(entry.size === size); return entry.doc; }
    const doc = load(KEY + hash + '.json', size, hash, size);
    memo.set(hash, { size, doc });
    return doc;
  }
  async function start() {
    await recheck();
    const index = await load(KEY + root + '.json', LIMIT.root, root);
    check(index?.schemaVersion === SCHEMA && index.version === version && index.manifest === manifest &&
      Array.isArray(index.groups) && index.groups.length === 256);
    const papers = new Map();
    return async file => {
      check(fileOK(file));
      if (papers.has(file)) return papers.get(file);
      const prefix = (await digest(file)).slice(0, 2);
      const bucket = await read(index.groups[parseInt(prefix, 16)]);
      check(bucket?.prefix === prefix && Object.hasOwn(bucket.files, file));
      const paper = await read(bucket.files[file]);
      check(paper?.file === file && Array.isArray(paper.rows) && positive(paper.rows.length) &&
        Array.isArray(paper.family) && paper.family.length <= 33 && paper.family.every(fileOK));
      papers.set(file, paper);
      return paper;
    };
  }
  return { start, read, recheck };
}
function safeString(s) {
  return typeof s === 'string' && s.length <= 12000 && s.trim() &&
    !/<[a-z/!]|(?:https?|javascript|data|blob|file):|www\.|[a-f0-9]{64}|qid_v1_|\.js\b|\.json\b|(?:original|similar|types|textbooks|archive)\/|\\(?:href|require|html|url|includegraphics|class|style|cssId|def|newcommand)\w*\b/i.test(s);
}
async function checkBody(q, ref) {
  check(q && Object.keys(q).length === 4 && safeString(q.content) && safeString(q.answer) && safeString(q.solution) &&
    !/^\s*\[JS 기준 풀이\]/.test(q.solution) && (q.choices === null || (Array.isArray(q.choices) &&
      q.choices.length <= 10 && q.choices.every(safeString))));
  const material = JSON.stringify({ content: q.content, choices: q.choices, answer: q.answer, solution: q.solution, image: null });
  check(encoder.encode(material).length <= 32768 && await digest(material) === ref.fingerprint);
}
function hash32(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h;
}
function rank(base, row, seed) {
  const pt = !!base.pt && base.pt === row.pt, tpl = !!base.tpl && base.tpl === row.tpl;
  const method = !!base.method && base.method === row.method;
  const match = (hint, a, b) => !hint || method || a || b;
  let hint = !base.tplFormal || !row.tplFormal;
  let kind;
  if (tpl && !(base.pt && row.pt && !pt) && (pt || match(hint, base.tplFormal, row.tplFormal))) kind = 'tpl';
  else {
    hint = !base.ptFormal || !row.ptFormal;
    if (!pt || !match(hint, base.ptFormal, row.ptFormal)) return null;
    kind = 'pt';
  }
  const gap = base.bucket && row.bucket ? Math.abs(base.bucket - row.bucket) : 9;
  return { kind, order: [kind === 'tpl' ? 0 : 1, hint ? 1 : 0, method ? 0 : 1, gap, hash32(seed + '|' + row.ref.uid)] };
}
const keys = r => [r.uid, pos(r), pos(r.identity), r.fingerprint];
function compare(a, b) {
  for (let i = 0; i < a.order.length; i++) if (a.order[i] !== b.order[i]) return a.order[i] - b.order[i];
  return 0;
}
export async function resolveBatch({ origins, held, open, questionCount, seed }, options) {
  check(Array.isArray(origins) && positive(origins.length, LIMIT.origins) && positive(questionCount) &&
    Array.isArray(held) && positive(held.length, LIMIT.held) && Array.isArray(open) && open.length <= LIMIT.open &&
    origins.every(o => raw(o) && o.file === origins[0].file && o.file.startsWith('original/')) &&
    new Set(origins.map(pos)).size === origins.length && held.every(raw) && open.every(f => fileOK(f) && f.startsWith('original/')));
  const signal = options.signal || AbortSignal.timeout(LIMIT.timeout);
  const reader = openReader({ ...options, signal });
  const paper = await reader.start();
  const verified = async target => {
    const p = await paper(target.file), item = p.rows[target.ordinal - 1];
    checkRef(item?.ref);
    check(same(item.ref, target) && (!target.identity || pos(target.identity) === pos(item.ref.identity)));
    return item;
  };
  const protectedRows = [], explicit = new Set(), protectedKeys = new Set(), families = new Set();
  for (const h of held) {
    const { ref } = await verified(h);
    protectedRows.push(ref);
    for (const k of keys(ref)) explicit.add(k);
    for (const x of [ref, ...ref.parents]) for (const k of keys(x)) protectedKeys.add(k);
  }
  for (const file of open) {
    const p = await paper(file);
    check(p.familyIncomplete === false);
    for (const name of [file, ...p.family]) families.add(stem(name));
    for (const item of p.rows) {
      checkRef(item?.ref);
      families.add(stem(item.ref.identity.file));
      for (const k of keys(item.ref)) protectedKeys.add(k);
    }
  }
  const familyBlocked = r => families.has(stem(r.file)) || families.has(stem(r.identity.file));
  const blocked = ref => [ref, ...ref.parents].some(x => familyBlocked(x) || keys(x).some(k => protectedKeys.has(k)));
  const source = await paper(origins[0].file);
  check(source.rows.length === questionCount);
  const selections = [];
  for (const o of origins) {
    signal.throwIfAborted();
    const { ref: origin, query } = await verified(o);
    const candidates = [];
    selections.push({ origin, candidates });
    if (!query || familyBlocked(origin) || keys(origin).some(k => explicit.has(k))) continue;
    check(Array.isArray(query.direct) && query.direct.length <= 32 && Array.isArray(query.groups) && query.groups.length <= 32);
    const ranked = [], seen = new Set();
    const orderSeed = o.seed ?? seed;
    check(typeof orderSeed === 'string' && orderSeed.length > 0 && orderSeed.length <= 1024);
    const add = async (row, kind) => {
      const r = row.ref;
      if (candidates.length >= LIMIT.returned || blocked(r) || r.file === o.file || r.uid === origin.uid || r.fingerprint === origin.fingerprint) return;
      await checkBody(row.q, r);
      candidates.push({ ...r, kind, q: row.q });
    };
    for (const row of query.direct) {
      checkRef(row.ref);
      check(row.ref.parents.length === 1 && same(row.ref.parents[0], origin));
      if (seen.has(row.ref.uid)) continue;
      seen.add(row.ref.uid);
      await add(row, 'direct');
    }
    if (candidates.length >= LIMIT.returned) continue;
    for (const pointer of query.groups) {
      const pool = await reader.read(pointer);
      check(pool?.ck === query.ck && (pool.axis === 'tpl' || pool.axis === 'pt') && pool.value === query[pool.axis] &&
        Array.isArray(pool.rows) && positive(pool.rows.length, 2000));
      for (const row of pool.rows) {
        checkRef(row.ref);
        check(row.ref.file.startsWith('original/') && row[pool.axis] === pool.value);
        if (seen.has(row.ref.uid) || blocked(row.ref)) continue;
        seen.add(row.ref.uid);
        const tier = rank(query, row, orderSeed);
        if (tier) ranked.push({ ...tier, row });
      }
    }
    for (const { row, kind } of ranked.sort(compare)) {
      if (candidates.length >= LIMIT.returned) break;
      await add(row, kind);
    }
  }
  await reader.recheck();
  signal.throwIfAborted();
  return { selections, held: protectedRows, denyFamilies: [...families] };
}
export async function resolve({ origin, ...rest }, opts) {
  const { selections, ...metadata } = await resolveBatch({ ...rest, origins: [origin] }, opts);
  return { ...metadata, ...selections[0] };
}
