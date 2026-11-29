// usage: node render.mjs <name> key1 key2 ...   (plans from D:/AP-par/out/eng-gaps/plans/<key>.json)
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
const WT = 'D:/AP-par/eng-gaps-wt';
const OUT = 'D:/AP-par/out/eng-gaps';
const q = JSON.parse(fs.readFileSync('D:/AP-svg-factory/labor/ds-gem/queue/C-ordered.json', 'utf8'));
const EXTRA = {'22_연향중_2학기_중간_중3_유사-q05-problem': {exam: 'archive/exams/similar/middle/m3/2mid/22_연향중_2학기_중간_중3_유사.js', ordinal: 5}};
const [name, ...keys] = process.argv.slice(2);
const dir = `${OUT}/runs/${name}`;
fs.rmSync(dir, {recursive: true, force: true});
const items = [];
for (const k of keys) {
  const i = q.find(x => x.key === k.split('@')[0]) || EXTRA[k.split('@')[0]];
  fs.mkdirSync(`${dir}/pk/${k}`, {recursive: true});
  fs.copyFileSync(`${OUT}/plans/${k}.json`, `${dir}/pk/${k}/plan.json`);
  items.push({dir: k, sourcePath: i.exam, ordinal: i.ordinal});
}
fs.writeFileSync(`${dir}/pk.manifest.json`, JSON.stringify({items}, null, 1));
const env = {...process.env, GEOMETRY_NODE_MODULES: `${WT}/.tmp/apmath-visual-engine/dependencies/node_modules`};
const r = spawnSync(process.execPath, [`${WT}/archive/tools/geometry-equation/production/render-plan.mjs`, '--manifest', `${dir}/pk`, '--out', `${dir}/out`], {cwd: WT, env, encoding: 'utf8', maxBuffer: 1e9, windowsHide: true});
fs.writeFileSync(`${dir}/render.log`, (r.stdout || '') + (r.stderr || ''));
try {
  const s = JSON.parse(fs.readFileSync(`${dir}/out/run-summary.json`, 'utf8'));
  for (const row of s) console.log(row.item, row.status, row.code || '', (JSON.stringify(row.detail || '')).slice(0, 400));
} catch (e) { console.log('no summary', r.status, (r.stderr || '').slice(-2000)); }
