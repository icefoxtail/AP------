// usage: node cp.mjs <key> <src repo path> '<js body editing p>'
import fs from 'node:fs'; import cp from 'node:child_process';
const [key, src, body] = process.argv.slice(2);
const p = JSON.parse(cp.execSync(`git show "origin/main:${src}"`, {cwd: 'D:/AP-par/data-wt', encoding: 'utf8'}));
for (const k of ['assetPath', 'engineEvidence', 'sourceConditions', 'sourceQuote']) delete p[k];
new Function('p','fs', body)(p, fs);
fs.writeFileSync(`plans/${key}.json`, JSON.stringify(p, null, 1));
console.log('wrote', key);
