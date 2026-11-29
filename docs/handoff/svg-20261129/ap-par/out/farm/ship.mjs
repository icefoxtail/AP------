// usage: node ship.mjs "제목 꼬리"  — pending-pub.json 의 변경을 커밋·push·PR, 대기열 등록, published.tsv 기록
import fs from 'node:fs'; import {execFileSync} from 'node:child_process';
const P='D:/AP-par/farm-pub-wt', OUT='D:/AP-par/out/farm'; const pend=JSON.parse(fs.readFileSync(`${OUT}/pending-pub.json`,'utf8'));
const g=(...a)=>execFileSync('git',['-C',P,...a],{encoding:'utf8'});
const sol=pend.keys.filter(k=>/solution/.test(k)).length, prob=pend.keys.length-sol;
g('add','-A','archive'); const title=`feat(svg): 렌더 공장 그림 연결 ${pend.js.length}개 시험지 (해설 ${sol}, 문제 ${prob}) ${process.argv[2]||''}`.trim();
const msg=`${title}\n\n저장소 엔진으로 렌더한 plan 그림을 시험지 문항에 연결. 언어 계약·JS 파싱 통과, 표본 PNG 확인.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n`;
fs.writeFileSync(`${OUT}/msg.txt`,msg); g('commit','-q','-F',`${OUT}/msg.txt`); const sha=g('rev-parse','HEAD').trim();
for(let i=0;i<4;i++){try{g('push','-q','origin',pend.branch);break}catch(e){if(i==3)throw e}}
const body=`렌더 공장(render-farm) 통과분 연결.\n- 시험지 ${pend.js.length}개, 그림 ${pend.keys.length}장(해설 ${sol}, 문제 ${prob})\n- svg-language-contract, JS 파싱 통과, 표본 PNG 직접 확인\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n`;
fs.writeFileSync(`${OUT}/body.txt`,body);
const url=execFileSync('gh',['pr','create','--base','main','--head',pend.branch,'--title',title,'--body-file',`${OUT}/body.txt`],{cwd:P,encoding:'utf8'}).trim(); const num=url.split('/').pop();
fs.appendFileSync('D:/AP-svg-factory/factory/merge/merge-queue.tsv',`${num} ${sha}\n`);
fs.appendFileSync(`${OUT}/published.tsv`,pend.keys.map(k=>`${k}\t${num}`).join('\n')+'\n'); fs.appendFileSync(`${OUT}/prs.tsv`,`${num}\t${pend.branch}\t${pend.js.join(',')}\n`);
console.log('PR',num,sha);
