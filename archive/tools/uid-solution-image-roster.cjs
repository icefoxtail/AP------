// Reuse the verified source roster only for changes to local solution SVG references.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { isDeepStrictEqual } = require('node:util');
const identityPath = 'archive/data/question_identity_map.json';
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

function git(root, ...args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, stdio: ['ignore','pipe','pipe'] });
}

function imageChanges(before, after, identities, file, normalize) {
  if (before.length !== after.length) return null;
  const changes = [];
  for (let i = 0; i < before.length; i++) {
    const a = before[i], b = after[i];
    if (isDeepStrictEqual(a, b)) continue;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return null;
    const { solutionImage: previous, ...left } = a;
    const { solutionImage: current, ...right } = b;
    if (!isDeepStrictEqual(left, right) || !normalize(previous) || !normalize(current)) return null;
    const hits = identities.filter(row => row.sourceArchiveFile === file.slice('archive/exams/'.length) && row.sourceOrdinal === i + 1);
    const uid = hits[0]?.questionUid;
    if (String(a.id ?? a.qid ?? '') !== String(i + 1) || hits.length !== 1 || !uid || identities.filter(row => row.questionUid === uid).length !== 1 ||
        [a.questionUid,b.questionUid,a.uid,b.uid].some(value => value && value !== uid)) return null;
    changes.push({file, ordinal:i+1, questionUid:uid, field:'solutionImage', previous, current});
  }
  return changes.length ? changes : null;
}

function updatedRoster(prior, replacements) {
  const byAsset = new Map();
  function add(use) {
    if (!byAsset.has(use.assetRef)) byAsset.set(use.assetRef, []);
    byAsset.get(use.assetRef).push(use);
  }
  for (const entry of prior.uses) for (const use of entry.uses) if (!replacements.has(use.sourceExamRef)) add(use);
  for (const uses of replacements.values()) for (const use of uses) add(use);
  const key = u => [u.visualRole,u.sourceExamRef,u.sourceQid,u.sourceField].join('\0');
  const cmp = (a,b) => a < b ? -1 : a > b ? 1 : 0;
  const uses = [...byAsset.keys()].sort().map(assetRef => ({assetRef,uses:byAsset.get(assetRef).sort((a,b)=>cmp(key(a),key(b)))}));
  return {...prior, referencedAssetCount:uses.length, uses};
}

function candidateRoster({root,roots,cleanPaths,prior,head,bank,normalize,scan}) {
  if (!prior || !/^[a-f0-9]{40}$/.test(prior.head) || !isDeepStrictEqual(prior.roster?.sourceRoots,roots)) return null;
  let paths;
  try {
    git(root,'merge-base','--is-ancestor',prior.head,head);
    paths = git(root,'diff','--name-status','-z','--no-renames',prior.head,head,'--',
      ...cleanPaths,'archive/assets',':(glob)**/.gitattributes').split('\0');
  } catch { return null; }

  const files = [], assets = [];
  for (let i=0; i<paths.length-1; i+=2) {
    const file = paths[i+1];
    if (paths[i] !== 'M') return null;
    if (/^archive\/exams\/.+\.js$/.test(file)) files.push(file);
    else if (/^archive\/assets\/.+\.svg$/i.test(file)) assets.push(file);
    else return null;
  }
  if (!files.length && !assets.length) return null;
  const changes = [], revisions = [];
  const replacements = new Map();
  const identities = files.length ? JSON.parse(fs.readFileSync(path.join(root,identityPath),'utf8')).records : [];
  for (const file of files) {
    const bytes = fs.readFileSync(path.join(root,file));
    if (!Buffer.from(bytes.toString('utf8')).equals(bytes)) return null;
    let edits;
    try {
      const before = bank(git(root,'show',prior.head+':'+file),file);
      edits = imageChanges(before,bank(bytes,file),identities,file,normalize);
      if (!edits) return null;
      // Record intermediate UID edits when the writer coalesces several merges.
      const commits = git(root,'log','--first-parent','--reverse','--format=%H',prior.head+'..'+head,'--',file).trim().split(/\s+/);
      if (!commits[0]) return null;
      let previous = before;
      for (const sha of commits) {
        const next = bank(git(root,'show',sha+':'+file),file);
        const step = imageChanges(previous,next,identities,file,normalize);
        if (!step) return null;
        revisions.push({sha,changes:step});
        previous = next;
      }
      if (!isDeepStrictEqual(previous,bank(bytes,file))) return null;
    } catch { return null; }
    for (const edit of edits) {
      const asset = path.join(root,'archive',normalize(edit.current));
      if (!fs.statSync(asset,{throwIfNoEntry:false})?.isFile()) {
        throw Error('UID_SOLUTION_IMAGE_MISSING:'+edit.questionUid+':'+edit.current);
      }
    }
    changes.push(...edits);
    replacements.set(file,scan(bytes,file));
  }
  // Asset contents are validated by productionRows; their source references stay bound to the same JS.
  const roster = files.length ? updatedRoster(prior.roster,replacements) : prior.roster;
  return {roster,details:{changes,revisions,changedSvgFiles:assets,sourceFilesRescanned:files.length}};
}

function collectWithUidSnapshot({root, roots, cache, mode, fullScan, scan, bank, normalize, report}) {
  const sparse = git(root,'config','--default','false','--get','core.sparseCheckout').trim();
  if (sparse === 'true') { report({mode:'full',reason:'sparse-checkout'}); return fullScan(); }
  const cleanPaths = [...roots,identityPath];
  const dirty = git(root,'status','--porcelain=v1','--untracked-files=all','--ignored=traditional','--',...cleanPaths,':(glob)**/.gitattributes');
  if (dirty.trim()) { report({mode:'full',reason:'working-tree-inputs'}); return fullScan(); }
  const head = git(root,'rev-parse','HEAD').trim();
  const version = digest(Buffer.concat([
    fs.readFileSync(__filename),
    fs.readFileSync(require.resolve('./collect-svg-accessibility-source-index.cjs')),
    Buffer.from(JSON.stringify({
      platform:process.platform, node:process.version,
      autocrlf:git(root,'config','--default','false','--get','core.autocrlf').trim(),
      eol:git(root,'config','--default','native','--get','core.eol').trim()
    }))
  ]));
  let prior;
  try {
    const envelope = JSON.parse(fs.readFileSync(cache,'utf8'));
    if (envelope?.version === version && typeof envelope.payload === 'string' && digest(envelope.payload) === envelope.sha256) {
      const candidate = JSON.parse(envelope.payload);
      if (candidate?.roster?.jsParseErrors === 0 && Array.isArray(candidate.roster.uses)) prior = candidate;
    }
  } catch (error) { if (error.code !== 'ENOENT') report({mode:'cache-unavailable',reason:error.code || error.name}); }
  const start = performance.now();
  const candidate = candidateRoster({root,roots,cleanPaths,prior,head,bank,normalize,scan});
  let result = candidate?.roster;
  const details = candidate?.details;
  const candidateMs = Math.round(performance.now()-start);
  if (result && mode === 'shadow') {
    const fullStart = performance.now();
    const expected = fullScan();
    if (!isDeepStrictEqual(expected,result)) throw Error('UID_SOLUTION_IMAGE_ROSTER_MISMATCH');
    report({mode:'shadow',base:prior.head,head,...details,candidateMs,fullMs:Math.round(performance.now()-fullStart),jsFilesScanned:expected.jsFilesScanned});
    result = expected;
  } else if (result) report({mode:'incremental',base:prior.head,head,...details,candidateMs});
  else { result=fullScan(); report({mode:'full',head}); }
  const payload = JSON.stringify({head,roster:result});
  const tmp = cache+'.'+crypto.randomUUID()+'.tmp';
  try {
    fs.mkdirSync(path.dirname(cache),{recursive:true});
    fs.writeFileSync(tmp,JSON.stringify({version,sha256:digest(payload),payload}));
    fs.renameSync(tmp,cache);
    fs.writeFileSync(cache+'.updated',head);
  } catch (error) {
    report({mode:'cache-save-failed',reason:error.code || error.name});
  } finally {
    try { fs.rmSync(tmp,{force:true}); } catch { /* The temporary file cannot be restored as a cache. */ }
  }
  return result;
}

module.exports = { collectWithUidSnapshot, imageChanges };
