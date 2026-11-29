// 묶음 렌더: gaps.tsv(plan 있는 문제 키) + gaps-solution.tsv → 40개씩 매니페스트, 동시 2개
// usage: node run-render.mjs <tag> [--limit N] [--keys file]
import fs from 'node:fs';
import {spawn} from 'node:child_process';
const OUT = 'D:/AP-par/out/sim-gaps';
const R = 'D:/AP-par/data-wt';
const tag = process.argv[2];
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const limit = +arg('--limit', 1e9);
const done = new Set();
for (const d of fs.readdirSync(`${OUT}/runs`, {withFileTypes: true}).filter(d => d.isDirectory())) {
  const s = `${OUT}/runs/${d.name}/out/run-summary.json`;
  if (fs.existsSync(s)) for (const r of JSON.parse(fs.readFileSync(s, 'utf8'))) done.add(r.item);
}
let keys;
if (arg('--keys')) keys = fs.readFileSync(arg('--keys'), 'utf8').split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('\t'));
else {
  const prob = fs.readFileSync(`${OUT}/gaps.tsv`, 'utf8').split('\n').slice(1).filter(Boolean).map(l => l.split('\t')).filter(r => !['EXEMPT', 'NOPLAN', 'UNSUPPORTED', 'BADJSON'].includes(r[2]))
    .map(r => { const n = +r[0].match(/-q(\d+)-problem$/)[1]; return [r[0], r[1], `${r[1].slice(0, -3)}_plans/q${String(n).padStart(2, '0')}-problem.plan.json`]; });
  const sol = fs.readFileSync(`${OUT}/gaps-solution.tsv`, 'utf8').split('\n').slice(1).filter(Boolean).map(l => l.split('\t'));
  keys = [...prob, ...sol];
}
const yr = k => +(k.match(/^(\d{2})_/) || [0, 0])[1];
keys = keys.filter(k => !done.has(k[0]) && fs.existsSync(`${R}/${k[2]}`));
keys.sort((a, b) => yr(b[0]) - yr(a[0]) || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0) || (a[0] < b[0] ? -1 : 1));
keys = keys.slice(0, limit);
console.log('todo', keys.length);
const batches = [];
for (let i = 0; i < keys.length; i += 40) batches.push(keys.slice(i, i + 40));
let next = 0;
const env = {...process.env, GEOMETRY_NODE_MODULES: `${R}/.tmp/apmath-visual-engine/dependencies/node_modules`};
const run = (b, bi) => new Promise(res => {
  const dir = `${OUT}/runs/${tag}-${String(bi).padStart(3, '0')}`;
  fs.rmSync(dir, {recursive: true, force: true});
  const items = [];
  for (const [key, js, plan] of b) {
    fs.mkdirSync(`${dir}/pk/${key}`, {recursive: true});
    fs.copyFileSync(`${R}/${plan}`, `${dir}/pk/${key}/plan.json`);
    items.push({dir: key, sourcePath: js, ordinal: +key.match(/-q(\d+)-/)[1], plan});
  }
  fs.writeFileSync(`${dir}/pk.manifest.json`, JSON.stringify({items}, null, 1));
  const t0 = Date.now();
  const ch = spawn(process.execPath, [`${R}/archive/tools/geometry-equation/production/render-plan.mjs`, '--manifest', `${dir}/pk`, '--out', `${dir}/out`, '--exam-batch', '4', '--accept-scored', '1'], {cwd: R, env, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe']});
  const log = fs.createWriteStream(`${dir}/render.log`);
  ch.stdout.pipe(log); ch.stderr.pipe(log);
  ch.on('close', c => { console.log(`${dir} exit ${c} ${Math.round((Date.now() - t0) / 1000)}s n=${b.length}`); res(); });
});
const worker = async () => { for (;;) { const i = next++; if (i >= batches.length) return; await run(batches[i], i); } };
await Promise.all([worker(), worker()]);
console.log('ALL DONE');
