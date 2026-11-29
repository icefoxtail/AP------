// usage: node link.mjs <keys file> <pathlist out>
// data-wt에서: plan 복사(<exam>_plans/qNN-problem.plan.json), svg 복사(assets/images/<stem>/qN-problem.svg), JS에 image 필드 연결.
// 먼저 claim.sh + refresh-own.sh 를 해 둔 상태여야 한다.
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import {createRequire} from 'node:module';
const OUT = 'D:/AP-par/out/sim-gaps', R = 'D:/AP-par/data-wt';
const [keysFile, listOut] = process.argv.slice(2);
const info = Object.fromEntries(JSON.parse(fs.readFileSync(`${OUT}/mine-info.json`, 'utf8')).map(o => [o.key, o]));
const lang = createRequire(`${R}/archive/tools/x.cjs`)(`${R}/archive/tools/svg-language-contract.cjs`);
const keys = fs.readFileSync(keysFile, 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
const paths = new Set(); const done = [];
const load = t => { const c = {window: {}}; vm.createContext(c); vm.runInContext(t, c); return c.window.questionBank; };
for (const key of keys) {
  const o = info[key]; const res = JSON.parse(fs.readFileSync(`${OUT}/res/${key}.json`, 'utf8'));
  if (!res.ok) { console.log('SKIP not pass', key); continue; }
  const m = key.match(/^(.*)-q(\d+)-problem$/); const stem = m[1], n = +m[2], qq = String(n).padStart(2, '0');
  const svg = fs.readFileSync(res.svg, 'utf8');
  try { lang.assertSvgStudentLanguage(svg, {assetRef: `${stem}/q${n}`, advisory: []}); } catch (e) { console.log('SKIP lang', key, String(e.message).slice(0, 120)); continue; }
  const plan = JSON.parse(fs.readFileSync(`${OUT}/plans/${key}.json`, 'utf8'));
  const js = `${R}/${o.js}`; let t = fs.readFileSync(js, 'utf8');
  const q0 = load(t).find(x => x.id === n); if (!q0 || q0.image) { console.log('SKIP has image', key); continue; }
  const re = new RegExp(`\\n    "id": ${n},\\n`); const mm = re.exec(t); if (!mm) { console.log('SKIP no id anchor', key); continue; }
  const end = t.indexOf('\n  }', mm.index + 1);
  const svgRel = `assets/images/${stem}/q${n}-problem.svg`;
  const alt = (plan.accessibilityDescription || plan.caption || '').replace(/"/g, "'");
  const cap = (plan.caption || alt).replace(/"/g, "'");
  const add = `,\n    "image": ${JSON.stringify(svgRel)},\n    "imageAlt": ${JSON.stringify(alt)},\n    "imageCaption": ${JSON.stringify(cap)},\n    "imageSize": "full"`;
  const t2 = t.slice(0, end) + add + t.slice(end);
  const q1 = load(t2).find(x => x.id === n); if (q1.image !== svgRel) { console.log('SKIP verify', key); continue; }
  fs.writeFileSync(js, t2);
  const planRel = `${o.js.slice(0, -3)}_plans/q${qq}-problem.plan.json`;
  fs.mkdirSync(path.dirname(`${R}/${planRel}`), {recursive: true});
  fs.writeFileSync(`${R}/${planRel}`, JSON.stringify(plan, null, 2) + '\n');
  fs.mkdirSync(`${R}/archive/assets/images/${stem}`, {recursive: true});
  fs.writeFileSync(`${R}/archive/${svgRel}`, svg);
  paths.add(o.js); paths.add(planRel); paths.add(`archive/${svgRel}`);
  done.push(key); console.log('LINKED', key);
}
fs.writeFileSync(listOut, [...paths].join('\n') + '\n');
fs.writeFileSync(listOut + '.keys', done.join('\n') + '\n');
console.log('linked', done.length);
