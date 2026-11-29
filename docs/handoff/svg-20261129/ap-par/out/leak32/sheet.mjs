import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
// usage: node sheet.mjs <out.png> <label=svg>...
const out='D:/AP-par/out/leak32/'+process.argv[2];const cells=process.argv.slice(3).map(a=>{const i=a.indexOf('=');return [a.slice(0,i),a.slice(i+1)]});
const html=`<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff;font:14px sans-serif"><div style="display:grid;grid-template-columns:repeat(3,420px);gap:8px;padding:6px">`+cells.map(([l,f])=>{let s=fs.existsSync(f)?fs.readFileSync(f,'utf8').replace(/<\?xml[^>]*>/,''):'MISSING';s=s.replace(/<svg /,'<svg style="width:410px;height:auto;max-height:330px" ');return `<div style="border:1px solid #bbb"><b>${l}</b>${s}</div>`}).join('')+`</div>`;
fs.writeFileSync(out+'.html',html);
const rows=Math.ceil(cells.length/3);
execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--hide-scrollbars',`--window-size=1290,${rows*385+20}`,`--screenshot=${out}`,'file:///'+out+'.html'],{stdio:'ignore',timeout:90000});
