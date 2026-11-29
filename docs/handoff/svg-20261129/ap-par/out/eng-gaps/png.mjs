// usage: node png.mjs <svg> [<svg> ...]  -> writes <name>.png next to D:/AP-par/out/eng-gaps/png/
import fs from 'node:fs'; import path from 'node:path';
process.env.GEOMETRY_NODE_MODULES ||= 'D:/AP-par/eng-gaps-wt/.tmp/apmath-visual-engine/dependencies/node_modules';
const {launchBrowser} = await import('file:///D:/AP-par/eng-gaps-wt/archive/tools/geometry-equation/visual-browser-runtime.mjs');
const browser = await launchBrowser();
fs.mkdirSync('D:/AP-par/out/eng-gaps/png', {recursive: true});
for (const f of process.argv.slice(2)) {
  const s = fs.readFileSync(f, 'utf8');
  const w = Number(/<svg[^>]*\swidth="([\d.]+)"/.exec(s)?.[1] || 640), h = Number(/<svg[^>]*\sheight="([\d.]+)"/.exec(s)?.[1] || 640);
  const pg = await browser.newPage({viewport: {width: Math.ceil(w) + 20, height: Math.ceil(h) + 20}, deviceScaleFactor: 1});
  await pg.setContent('<body style="margin:10px;background:#fff">' + s + '</body>');
  const out = 'D:/AP-par/out/eng-gaps/png/' + path.basename(f).replace(/\.svg$/, '.png');
  await pg.screenshot({path: out, fullPage: true}); await pg.close(); console.log(out);
}
await browser.close();
