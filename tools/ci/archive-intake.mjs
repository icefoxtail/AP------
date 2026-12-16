// Run from a trusted checkout, never execute the submitted trees or touch the user's index.
import { lastState, checkSubmission } from './archive-queue.mjs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const sha = /^[0-9a-f]{40}$/;
const prefix = 'archive-batch/';
const lock = 'automation/archive-intake-lock';
const repo = 'icefoxtail/AP------';
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const run = (cmd, args, options = {}) => execFileSync(cmd, args, {
  encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, ...options
});
const git = (...args) => run('git', args).trimEnd();
const api = (endpoint, method = 'GET', data) => JSON.parse(run('gh',
  ['api', 'repos/' + repo + '/' + endpoint, '-X', method, ...(data ? ['--input', '-'] : [])],
  { input: data && JSON.stringify(data) }) || 'null');
const pages = endpoint => JSON.parse(run('gh', ['api','--paginate','--slurp',
  'repos/' + repo + '/' + endpoint])).flat();
const entry = (mode, id) => mode === '000000' ? null : mode + ' ' + id;
const exam = name => /^archive\/exams\/.+\.js$/.test(name);
const allowed = /^archive\/(?:exams\/.+\.(?:js|json)|assets\/images\/.+\.(?:svg|png|jpe?g|webp|json)|data\/item-4slot\/.+\.json)$/;

export function diff(base, head) {
  if (!sha.test(base) || !sha.test(head)) throw Error('Expected immutable commits');
  const raw = run('git', ['diff-tree','--no-commit-id','--raw','-r','--no-renames','--no-abbrev','-z',base,head]).split('\0');
  const changes = [];
  for (let n = 0; n < raw.length - 1; n += 2) {
    const [oldMode, mode, oldId, id] = raw[n].slice(1).split(' ');
    changes.push({ name: raw[n + 1], before: entry(oldMode, oldId), after: entry(mode, id) });
  }
  return changes;
}

export function mainEntries(main) {
  const map = new Map();
  for (const row of run('git',['ls-tree','-rz',main,'--','archive/exams','archive/assets/images','archive/data/item-4slot']).split('\0')) {
    if (!row) continue;
    const [mode,,hash] = row.slice(0,row.indexOf('\t')).split(' ');
    map.set(row.slice(row.indexOf('\t') + 1), entry(mode,hash));
  }
  return map;
}

export function plan(items, tree, occupied = new Set(), open = 0, paused = false) {
  const batches = [], held = [], identical = [], pending = [];
  const seen = new Set();
  const planned = new Map(), conflicts = new Set();
  for (const { changes, status } of items) {
    if (status !== 'approved') continue;
    for (const {name,after} of changes) {
      if (planned.has(name) && planned.get(name) !== after) conflicts.add(name);
      planned.set(name,after);
    }
  }
  let current;
  for (const item of items) {
    const { branch, changes } = item;
    const sets = Math.max(...['before','after'].map(k => changes.filter(c => exam(c.name) && c[k]).length));
    const invalid = item.status !== 'approved' || !item.review?.trim() || !sets || changes.some(c => conflicts.has(c.name) || !allowed.test(c.name) ||
      /[\x00-\x1f\x7f\ufffd]/.test(c.name) || (c.after && !c.after.startsWith('100644 ')));
    if (invalid) { held.push({branch,reason:'scope or review'}); continue; }
    const delta = changes.filter(c => (tree.get(c.name) ?? null) !== c.after);
    if (!delta.length) { identical.push(branch); continue; }
    const key = digest(delta);
    if (seen.has(key)) { held.push({branch,reason:'duplicate in manifest'}); continue; }
    if (delta.some(c => (tree.get(c.name) ?? null) !== c.before || occupied.has(c.name))) {
      held.push({branch,reason:'main diverged or overlapping submission'}); continue;
    }
    seen.add(key);
    delta.forEach(c => occupied.add(c.name));
    if (sets > 25 || (sets > 1 && delta.length > 500)) {
      held.push({branch,reason:'split multi-exam input'}); continue;
    }
    if (!current || current.sets + sets > 25 || current.files.length + delta.length > 500) {
      current = { sets:0, files:[], sources:[] };
      batches.push(current);
    }
    current.files.push(...delta);
    current.sets += sets;
    current.sources.push({branch, head:item.head, review:item.review});
  }
  const ready = batches.splice(0,paused ? 0 : Math.max(0,2-open));
  for (const batch of batches) pending.push(...batch.sources.map(s => s.branch));
  return { ready, pending, held, identical };
}

export function commitBatch(main, files) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'archive-batch-'));
  const env = { ...process.env, GIT_INDEX_FILE:path.join(tmp,'index') };
  try {
    run('git',['read-tree',main],{env});
    const input = files.map(c => (c.after || '0 ' + '0'.repeat(40)) + '\t' + c.name + '\0').join('');
    run('git',['update-index','-z','--index-info'],{env,input});
    const tree = run('git',['write-tree'],{env}).trim();
    const commit = git('commit-tree',tree,'-p',main,'-m','Import reviewed archive batch ' + digest(files).slice(0,12));
    const sorted = list => [...list].sort((a,b) => Buffer.compare(Buffer.from(a.name),Buffer.from(b.name)));
    if (digest(sorted(diff(main,commit))) !== digest(sorted(files))) throw Error('Unexpected batch tree');
    return commit;
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
}

function snapshot() {
  const main = api('git/ref/heads/main').object.sha;
  const prs = pages('pulls?state=open&base=main&per_page=100');
  const active = prs.filter(p => p.head.ref.startsWith(prefix)).length;
  const fingerprint = digest([main,prs.map(p => [p.number,p.head.sha]).sort()]);
  return {main,prs,active,fingerprint};
}

function prepare(inputs, snap) {
  const {main,prs} = snap;
  const deferred = inputs.filter(i=>i.status!=='approved').map(i=>({branch:i.branch,reason:'not approved'}));
  inputs = inputs.filter(i=>i.status==='approved');
  if (!inputs.length) return {ready:[],pending:[],identical:[],held:deferred};
  for (const i of inputs) {
    if (!sha.test(i.head) || !sha.test(i.base) || typeof i.branch !== 'string' || !i.branch ||
      typeof i.review !== 'string' || !/^[a-zA-Z0-9_./-]+$/.test(i.branch)) throw Error('Invalid intake record');
    git('check-ref-format','refs/heads/' + i.branch);
  }
  const refs = [...new Set(['main',...inputs.map(i=>i.branch)])].map(b=>'refs/heads/'+b);
  const remote = new Map(git('ls-remote','origin',...refs).split('\n').map(l=>l.split('\t').reverse()));
  const exact = (b,h) => remote.get('refs/heads/'+b) === h;
  if (!exact('main',main) || inputs.some(i=>!exact(i.branch,i.head))) throw Error('Source changed, refresh review');
  git('fetch','--no-tags','--no-write-fetch-head','origin',...refs);
  const items = inputs.map(i=>{
    git('merge-base','--is-ancestor',i.base,main);
    git('merge-base','--is-ancestor',i.base,i.head);
    if (![i.base,i.head].includes(git('merge-base',main,i.head)))
      throw Error('Review base is stale for ' + i.branch);
    return {...i,changes:diff(i.base,i.head)};
  });
  const tree = mainEntries(main);
  const occupied = new Set();
  if (items.some(i=>i.changes.some(c=>(tree.get(c.name)??null)!==c.after))) {
    // One metadata-only fetch covers the open PRs. Avoid hundreds of API calls per batch.
    const complete = git('rev-parse','--is-shallow-repository') === 'false';
    if (complete && prs.length) git('fetch','--filter=blob:none','--no-tags','--no-write-fetch-head',
      'origin',...prs.map(p=>'refs/pull/'+p.number+'/head'));
    for (const p of prs) {
      if (complete) {
        const base = git('merge-base',main,p.head.sha);
        for (const change of diff(base,p.head.sha)) occupied.add(change.name);
        continue;
      }
      const files = pages('pulls/'+p.number+'/files?per_page=100');
      if (!files.length || files.length >= 3000) throw Error('Incomplete PR file list #' + p.number);
      for (const f of files) {
        occupied.add(f.filename);
        if (f.previous_filename) occupied.add(f.previous_filename);
      }
    }
  }
  const result = plan(items,tree,occupied,snap.active);
  result.held.push(...deferred);
  return result;
}

function submit(batch, snap) {
  const commit = commitBatch(snap.main,batch.files);
  if (snapshot().fingerprint !== snap.fingerprint) throw Error('Open submissions changed, replan');
  const branch = prefix + digest([snap.main,batch.files]).slice(0,24);
  const ref = 'refs/heads/' + branch;
  const now = new Map(git('ls-remote','origin',...batch.sources.map(s=>'refs/heads/'+s.branch)).split('\n').map(l=>l.split('\t').reverse()));
  for (const s of batch.sources) {
    if (now.get('refs/heads/'+s.branch) !== s.head)
      throw Error('Source moved before submission');
  }
  const old = git('ls-remote','origin',ref).split('\t')[0];
  if (old) {
    git('fetch','--no-tags','--no-write-fetch-head','origin',ref);
    if (git('rev-parse',old+'^{tree}') !== git('rev-parse',commit+'^{tree}') ||
        git('rev-parse',old+'^') !== snap.main) throw Error('Occupied batch branch');
  } else git('push','origin',commit+':'+ref);
  if (snapshot().fingerprint !== snap.fingerprint ||
      git('ls-remote','origin',ref).split('\t')[0] !== (old || commit)) throw Error('Snapshot moved');
  const body = batch.sources.map(s=>'- '+s.branch+' @ '+s.head).join('\n');
  const pr = api('pulls','POST',{head:branch,base:'main',title:'검수 시험지 '+batch.sets+'세트 통합 반입',body});
  console.error(pr.html_url);
  return pr;
}

function main() {
  const [, , file, mode='--plan'] = process.argv;
  if (!file || !['--plan','--submit'].includes(mode)) throw Error('archive-intake.mjs manifest.json [--plan|--submit]');
  const inputs = JSON.parse(fs.readFileSync(file,'utf8'));
  if (!Array.isArray(inputs) || !inputs.length) throw Error('Expected reviewed sources');
  if (!/^(?:https:\/\/github\.com\/|git@github\.com:)icefoxtail\/AP------(?:\.git)?$/.test(git('remote','get-url','origin')))
    throw Error('Unexpected origin');
  if (git('remote','get-url','--push','--all','origin') !== git('remote','get-url','origin'))
    throw Error('Unexpected push destination');
  if (mode==='--plan') {
    console.log(JSON.stringify(prepare(inputs,snapshot()),null,2)); return;
  }
  const state = lastState();
  if (state?.active && checkSubmission(state)) {
    console.log(JSON.stringify({paused:true,pending:inputs.map(i=>i.branch)}));
    return;
  }
  const mainSha = api('git/ref/heads/main').object.sha;
  api('git/refs','POST',{ref:'refs/heads/'+lock,sha:mainSha});
  try {
    const snap = snapshot();
    const result = prepare(inputs,snap);
    for (const batch of result.ready) {
      const pr = submit(batch,snap);
      snap.prs.push(pr);
      snap.fingerprint = digest([snap.main,snap.prs.map(p=>[p.number,p.head.sha]).sort()]);
    }
    console.log(JSON.stringify(result,null,2));
  } finally {
    if (api('git/ref/heads/'+lock).object.sha===mainSha) api('git/refs/heads/'+lock,'DELETE');
  }
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) main();
