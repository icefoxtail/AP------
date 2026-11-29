// 유사 시험지 그림 빈자리 측정 (origin/main 기준, git 객체에서 직접 읽음)
import cp from 'node:child_process';
import vm from 'node:vm';
import fs from 'node:fs';
const R = 'D:/AP-par/data-wt';
const REF = process.argv[2] || 'origin/main';
const OUT = 'D:/AP-par/out/sim-gaps';
const git = a => cp.execFileSync('git', a, {cwd: R, encoding: 'utf8', maxBuffer: 1 << 30});
const files = git(['ls-tree', '-r', '--name-only', REF, 'archive']).split('\n').filter(Boolean);
const fileSet = new Set(files);
function catMany(paths) {
  const input = paths.map(p => `${REF}:${p}`).join('\n') + '\n';
  const buf = cp.execFileSync('git', ['cat-file', '--batch'], {cwd: R, input, maxBuffer: 2 ** 31});
  const out = {}; let pos = 0, i = 0;
  while (pos < buf.length) {
    const nl = buf.indexOf(10, pos); const hdr = buf.slice(pos, nl).toString();
    const m = hdr.match(/ blob (\d+)$/); if (!m) { pos = nl + 1; i++; continue; }
    const n = +m[1]; out[paths[i]] = buf.slice(nl + 1, nl + 1 + n).toString('utf8'); pos = nl + 1 + n + 1; i++;
  }
  return out;
}
const load = txt => { const c = {window: {}}; try { vm.createContext(c); vm.runInContext(txt, c, {timeout: 5000}); } catch (e) { return null; } return c.window.questionBank || null; };
const simJs = files.filter(f => f.startsWith('archive/exams/similar/') && f.endsWith('.js') && !f.includes('유형은행'));
const origJs = files.filter(f => f.startsWith('archive/exams/original/') && f.endsWith('.js'));
const base = f => f.split('/').pop().replace(/\.js$/, '');
const origByStem = Object.fromEntries(origJs.map(f => [base(f), f]));
// 장부 제외 키
const ex = new Set();
for (const d of files.filter(f => false)) ;
const docs = git(['ls-tree', '--name-only', REF, 'docs/operations/']).split('\n').filter(f => /SVG_.*HANDOFF_CURRENT\.md$|SVG_BACKLOG_ENGINE_FOLLOWUP_CURRENT\.md$/.test(f));
for (const d of docs) { const t = git(['show', `${REF}:${d}`]); for (const m of t.matchAll(/([^/`\s]+)_plans\/q(\d+)-(problem|solution)\.plan\.json/g)) ex.add(`${m[1]}-q${+m[2]}-${m[3]}`); }
const texts = catMany([...simJs, ...origJs]);
const origBank = {};
for (const f of origJs) origBank[base(f)] = load(texts[f]);
const findOrig = stem => {
  const b = stem.replace(/_(유사\d*|유사[A-Z]|유사문제|확인|심화|강화유사문제)$/, '');
  for (const c of [b, b + '_기출', b + '_기출c', b + 'c']) if (origByStem[c]) return c;
  return null;
};
const FIG = /그림|도형|그래프|아래와 같|다음과 같이|좌표평면 위|수직선 위/;
const rows = []; const planPaths = [];
const pending = [];
for (const f of simJs) {
  const stem = base(f); const bank = load(texts[f]); if (!bank) { rows.push({stem, f, q: '-', why: 'LOAD_FAIL'}); continue; }
  const os = findOrig(stem); const ob = os ? origBank[os] : null;
  const dir = f.slice(0, -3) + '_plans';
  for (const q of bank) {
    const n = q.id; const qq = String(n).padStart(2, '0');
    const key = `${stem}-q${n}-problem`;
    const hasImg = !!(q.image || q.problemImage);
    const pp = `${dir}/q${qq}-problem.plan.json`;
    const sq = q.sourceQid || n;
    const oq = ob ? ob.find(x => x.id === sq) : null;
    const origImg = !!(oq && oq.image);
    const stemFig = /그림/.test(q.content || '');
    pending.push({f, stem, n, key, hasImg, pp: fileSet.has(pp) ? pp : null, origImg, stemFig, os, course: q.standardCourse || q.courseKey || '', solImg: !!q.solutionImage, ex: ex.has(key)});
  }
}
const plans = catMany(pending.filter(p => p.pp).map(p => p.pp));
for (const p of pending) {
  let st = 'NOPLAN';
  if (p.pp) { try { const j = JSON.parse(plans[p.pp]); st = j.status === 'EXEMPT' ? 'EXEMPT' : (j.status || 'PLAN'); } catch { st = 'BADJSON'; } }
  p.plan = st;
}
const need = pending.filter(p => !p.hasImg && !p.ex && (p.stemFig || p.origImg || (p.plan !== 'EXEMPT' && p.plan !== 'NOPLAN')));
const hdr = 'key\tfile\tplan\tstemFig\torigImg\torig\tcourse';
fs.writeFileSync(`${OUT}/gaps.tsv`, [hdr, ...need.map(p => [p.key, p.f, p.plan, p.stemFig ? 1 : 0, p.origImg ? 1 : 0, p.os || '', p.course].join('\t'))].join('\n') + '\n');
const cnt = {}; for (const p of need) { const k = `plan=${p.plan} stemFig=${+p.stemFig} origImg=${+p.origImg}`; cnt[k] = (cnt[k] || 0) + 1; }
console.log('similar exams', simJs.length, 'questions', pending.length, 'with image', pending.filter(p => p.hasImg).length, 'excluded(backlog)', pending.filter(p => p.ex).length);
console.log('gaps', need.length, 'exams', new Set(need.map(p => p.stem)).size); console.log(cnt);
// 해설: 해설 plan(EXEMPT 아님)이 있는데 solutionImage가 없는 문항
const solPend = pending.filter(p => !p.solImg).map(p => ({...p, sp: p.pp ? p.pp.replace('-problem.plan.json', '-solution.plan.json') : `${p.f.slice(0, -3)}_plans/q${String(p.n).padStart(2, '0')}-solution.plan.json`})).filter(p => fileSet.has(p.sp) && !ex.has(p.key.replace(/-problem$/, '-solution')));
const sp = catMany(solPend.map(p => p.sp));
const solNeed = solPend.filter(p => { try { const j = JSON.parse(sp[p.sp]); return j.status !== 'EXEMPT' && j.status !== 'UNSUPPORTED'; } catch { return false; } });
fs.writeFileSync(`${OUT}/gaps-solution.tsv`, ['key\tfile\tplan', ...solNeed.map(p => [p.key.replace(/-problem$/, '-solution'), p.f, p.sp].join('\t'))].join('\n') + '\n');
console.log('solution gaps', solNeed.length, 'exams', new Set(solNeed.map(p => p.stem)).size);
