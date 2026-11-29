import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';
import {launchBrowser} from 'file:///D:/AP-par/eng-mono-wt/archive/tools/geometry-equation/visual-browser-runtime.mjs';
const dir='D:/AP-par/out/eng-mono/out';const b=await launchBrowser();
try{for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('-solution.svg'))){const svg=fs.readFileSync(path.join(dir,f),'utf8');const p=await b.newPage({viewport:{width:360,height:800}});
await p.setContent(`<html><body style="margin:0;background:#fff"><img id="i" style="width:360px" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"></body></html>`);await p.waitForTimeout(300);
await (await p.$('#i')).screenshot({path:'D:/AP-par/out/eng-mono/'+f.replace('-solution.svg','')+'-360.png'});await p.close();}}finally{await b.close();}
