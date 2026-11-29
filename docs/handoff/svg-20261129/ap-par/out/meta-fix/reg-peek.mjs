import path from 'node:path';
const root='D:/AP-par/meta-fix-wt';
const { loadActiveMetaRegistry } = await import('file:///'+root+'/archive/tools/meta-foundation/active-registry.mjs');
const r = loadActiveMetaRegistry(root);
console.log(Object.keys(r));
for (const k of Object.keys(r)) { const v=r[k]; if (v instanceof Map) { const [a,b]=[...v.entries()][0]||[]; console.log(k,'Map',v.size,a,JSON.stringify(b).slice(0,400)); } }
