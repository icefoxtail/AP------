#!/usr/bin/env node
// Register already-reviewed compact 4slot files. Never author slots or change source/approval data.
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const crypto = require('node:crypto'), { execFileSync } = require('node:child_process');
const consumer = require('../../archive/item-4slot.js');
const examSourceReader = require('../../archive/exam-source-reader.js');
const rendererHold = require('./renderer-registration-hold.cjs');
const partial = require('./partial-submission.cjs');
const existingRenderer = require('./rebind-existing-renderer-v2.cjs');
const registeredRenderer = require('./registered-renderer-continuity.cjs');
const registeredItemRebind = require('./registered-item-rebind.cjs');
const m2s2SourceHold = require('./m2s2-source-hold-resolution.cjs');
const existingVector = require('./existing-registered-vector-continuity.cjs');
const originalSourceError = require('./original-source-error-hold.cjs');
const m1Problem = require('./m1s2-problem-renderer-continuity.cjs');
const m3Layout = require('./m3s2-layout-continuity.cjs');
const q5CompleteGiven = require('./m3-e052-q5-complete-given-continuity.cjs');
const { sourceNumber, sourceIdentityNumber } = require('./exam-items.cjs');
const { item4SlotIndexText } = require('./item-4slot-index-format.cjs');
const ROOT = path.resolve(__dirname, '../..');
const INPUT = 'archive/data/item-4slot/';
const OUTPUT = 'archive/data/item-4slot-index.json';
const SCHEMA = 'archive-item-4slot-runtime-v1';
const EXPLICIT_UID = 'EXPLICIT_QUESTION_UID';
const canonicalUid = /^qid_v1_[a-f0-9]{64}$/;
const SLOTS = ['given', 'goal', 'method', 'condition'];
const FORMATS = new Set(['단일 정답','옳은 것 고르기','옳지 않은 것 고르기','보기(ㄱㄴㄷ) 판정','보기 판정','빈칸 채우기','단답','서술','증명','소문항 묶음']);
const STUDENT = ['id','number','questionType','content','question','choices','answer','solution','image','images','figureSvg','svg','solutionImage','solutionImages','solutionFigureSvg'];
const stable = value => JSON.stringify(value, (_, v) => v && !Array.isArray(v) && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]])) : v);
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const blob = value => crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${Buffer.byteLength(value)}\0`), Buffer.from(value)])).digest('hex');
const payloadHash = q => sha(stable(Object.fromEntries(STUDENT.map(k => [k, q[k] ?? null]))));
// Same identity fingerprint contract as sync-question-identity-map-v1.mjs (not a new UID formula).
const identityHash = q => sha(JSON.stringify({content:q.content??null, choices:Array.isArray(q.choices)?q.choices:null, answer:q.answer??null, solution:q.solution??null, image:q.image??null}));
const BUILDER_SHA = sha(Buffer.concat([__filename,require.resolve('./renderer-registration-hold.cjs'),require.resolve('./partial-submission.cjs'),require.resolve('./metadata-registration-hold.cjs'),require.resolve('./verify-hold-metadata-replay.mjs'),require.resolve('./registered-renderer-continuity.cjs'),registeredRenderer.worker,require.resolve('./registered-item-rebind.cjs'),require.resolve('./m2s2-source-hold-resolution.cjs'),require.resolve('./rebind-existing-renderer-v2.cjs'),require.resolve('./existing-registered-vector-continuity.cjs'),require.resolve('./existing-original-text-solution3.cjs'),require.resolve('./existing-registered-vector-ui.cjs'),require.resolve('../m2s1-text3-solution-fragments.cjs'),require.resolve('./existing-registered-vector-svg7-ui.cjs'),require.resolve('./existing-vector-svg-index-continuity.cjs'),require.resolve('./existing-registered-vector-svg7-derived-continuity.cjs'),require.resolve('../../archive/svg-accessibility.js'),require.resolve('./original-source-error-hold.cjs'),require.resolve('./m1s2-problem-renderer-continuity.cjs'),require.resolve('./m1s2-problem-renderer-ui.cjs'),require.resolve('./m3s2-layout-continuity.cjs'),require.resolve('./m3-e052-q5-complete-given-continuity.cjs'),q5CompleteGiven.worker].map(p=>fs.readFileSync(p))));
const own = (o, k) => Object.prototype.hasOwnProperty.call(o || {}, k);
function safe(root, rel) {
  if (typeof rel !== 'string' || !rel || /[\\\0-\x1f]/.test(rel) || path.posix.isAbsolute(rel) || rel.split('/').some(x => !x || x === '..' || x === '.')) throw Error('UNSAFE_PATH');
  const full = path.resolve(root, rel), realRoot = fs.realpathSync(root);
  let check = full;
  while (!fs.existsSync(check)) check = path.dirname(check);
  if (!(fs.realpathSync(check) + path.sep).startsWith(realRoot + path.sep)) throw Error('SYMLINK_OUTSIDE_ROOT');
  return full;
}
function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, {withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name,'en')).flatMap(e => {
    const p=path.join(dir,e.name);
    if (e.isSymbolicLink()) throw Error('SYMLINK_INPUT:'+p);
    return e.isDirectory() ? walk(p) : [p];
  });
}
function loadBank(text, { explicitIdentity = false } = {}) {
  const c={window:{},console:{log(){},warn(){},error(){}}}; c.globalThis=c;
  vm.createContext(c,{codeGeneration:{strings:false,wasm:false}});
  vm.runInContext(String(text),c,{timeout:1500});
  const b=explicitIdentity ? examSourceReader.readQuestionArray(c.window,c)
    : c.window.questionBank||c.window.questions||c.questionBank||c.questions||c.window.examData?.questions;
  if (!Array.isArray(b)) throw Error('UNKNOWN_EXAM_SCHEMA');
  return JSON.parse(JSON.stringify(b));
}
function git(root,args) {
  try { return execFileSync('git',['-C',root,...args],{encoding:'utf8',maxBuffer:32*1024*1024,timeout:15000,stdio:['ignore','pipe','pipe']}); }
  catch { return null; }
}
function sourceNumbers(bank) {
  const map=new Map();
  for (let i=0;i<bank.length;i++) {
    const q=bank[i], n=sourceNumber(q);
    if (!Number.isInteger(n)||n<1||map.has(n)) throw Error('AMBIGUOUS_SOURCE_NUMBER');
    map.set(n,{q,ordinal:i+1});
  }
  return map;
}
function validateCompact(d, rel, dict, { explicitIdentity = false } = {}) {
  const errors=[];
  if(d.schemaVersion!=='archive-meta-4slot-compact-v1')errors.push('UNSUPPORTED_SCHEMA');
  if(typeof d.sourceArchiveFile!=='string'||!d.sourceArchiveFile.endsWith('.js')||rel!==INPUT+d.sourceArchiveFile.replace(/\.js$/,'.4slot.json'))errors.push('SOURCE_PATH_MISMATCH');
  if(!explicitIdentity&&!/^[a-f0-9]{40}$/.test(d.sourceGitBlobSha||''))errors.push('SOURCE_BLOB_MISSING');
  if(!dict)errors.push('DICTIONARY_VERSION_UNKNOWN');
  if(!explicitIdentity) {
    if(!d.reviewedBy||!String(d.reviewedBy.agent||'').trim()||!d.reviewedBy.at||!Array.isArray(d.reviewedBy.sampled))errors.push('REVIEW_REFERENCE_MISSING');
    if(partial.hasScope(d)) {
      if(d.scope!==partial.SCOPE||!partial.isEvidenceSchema(d.evidence?.schemaVersion))errors.push('PARTIAL_SCOPE_OR_EVIDENCE_INVALID');
    } else if(!d.evidence||['branch','commit','path'].some(k=>typeof d.evidence[k]!=='string'||!d.evidence[k].trim()))errors.push('EVIDENCE_REFERENCE_MISSING');
  }
  if(!Array.isArray(d.items)||!d.items.length)errors.push('ITEMS_EMPTY');
  if(!explicitIdentity&&d.evidence?.nativeHoldReview?.rendererCorrection&&(!Array.isArray(d.items)||d.items.filter(it=>it.registrationHold?.reason===rendererHold.REASON).length!==1))errors.push('RENDERER_HOLD_ONE_UID_REQUIRED');
  return errors;
}
function validateItem(it, dict) {
  const errors=[];
  if(!Number.isInteger(it.ordinal)||it.ordinal<1)errors.push('ORDINAL_INVALID');
  if(!FORMATS.has(it.format))errors.push('FORMAT_INVALID');
  for(const s of SLOTS) {
    const ids=it[s]; if(!Array.isArray(ids)){errors.push('SLOT_ARRAY_REQUIRED:'+s);continue;}
    if(new Set(ids).size!==ids.length)errors.push('DUPLICATE_TERM:'+s);
    if(['goal','method'].includes(s)&&ids.length===0)errors.push('REQUIRED_SLOT_EMPTY:'+s);
    for(const id of ids) {
      const t=dict.terms.get(id);
      if(!Number.isInteger(id)||!t||['RETIRED','CANDIDATE'].includes(t.status))errors.push('INVALID_TERM:'+s+':'+id);
    }
  }
  if(!Array.isArray(it.candidates)||it.candidates.some(x=>typeof x!=='string'))errors.push('CANDIDATES_INVALID');
  return errors;
}
// An explicit native review hold never waives slot validation or registers a row.
// This route preserves the existing M1-S1 partial-method decision while the rest
// of that complete exam denominator can register. It is not an empty-slot route.
function validateRegistrationHold(root, d, it, id, cur) {
  const h=it.registrationHold, errors=[];
  if(!h||h.schemaVersion!=='4slot-native-review-hold-v1')return ['UNSUPPORTED_HOLD'];
  if(h.questionUid!==id?.questionUid||h.sourceOrdinal!==cur?.ordinal||h.sourceQuestionNo!==sourceIdentityNumber(cur?.q||{})||h.ordinal!==it.ordinal)errors.push('HOLD_IDENTITY_MISMATCH');
  if(typeof h.nextAction!=='string'||!h.nextAction.trim())errors.push('HOLD_NEXT_ACTION_MISSING');
  if(h.reason==='SOURCE_RENDERER_CORRECTION_PENDING')return [...errors,...rendererHold.validate(root,d,it,id,cur,{safe,sha,blob,stable,payloadHash,identityHash,git,assetRefs,loadBank})];
  if(h.reason==='SOURCE_EVIDENCE_UNRESOLVED')return [...errors,...validateM2SourceHold(root,d,it,id,cur)];
  if(h.reason!=='PARTIAL_METHOD_EVIDENCE_DEBT'||!/^original\/middle\/m1\/1(?:mid|final)\//.test(d.sourceArchiveFile))return [...errors,'UNSUPPORTED_HOLD'];
  const e=h.evidence, native=d.evidence?.independentReview;
  if(!e||!/^docs\/operations\/.+\.json$/.test(e.path||'')||!/^docs\/operations\/.+\.json$/.test(e.nativePath||'')||!/^([a-f0-9]{40})$/.test(e.commit||'')||!/^([a-f0-9]{64})$/.test(e.sha256||'')||native?.commit!==e.commit||native?.path!==e.nativePath||native?.sha256!==e.sha256)return [...errors,'HOLD_EVIDENCE_REFERENCE_INVALID'];
  try {
    const raw=fs.readFileSync(safe(root,e.path));
    if(sha(raw)!==e.sha256)return [...errors,'HOLD_EVIDENCE_SHA_MISMATCH'];
    const proof=JSON.parse(raw), samples=(proof.samples||[]).filter(s=>s.ordinal===it.ordinal);
    if(proof.schemaVersion!=='m1-s1-independent-exam-review-v1'||proof.workKey!=='M1-S1-META-FULL'||proof.sourceArchiveFile!==d.sourceArchiveFile||proof.reviewer!==d.reviewedBy.agent||samples.length!==1||samples[0].questionUid!==id?.questionUid||samples[0].result!==h.reason||!String(samples[0].notes||'').trim())errors.push('HOLD_NATIVE_REVIEW_MISMATCH');
  } catch { errors.push('HOLD_EVIDENCE_UNAVAILABLE'); }
  return errors;
}
function validateM2SourceHold(root,d,it,id,cur) {
  if(!/^original\/middle\/m2\/2(?:mid|final)\//.test(d.sourceArchiveFile))return ['UNSUPPORTED_HOLD_SCOPE'];
  const h=it.registrationHold, refs=[['rootAcceptance','evidence'],['review','reviewEvidence'],['independentSample','independentEvidence'],['fourSlot','fourSlotEvidence']], proofs={}, errors=[];
  for(const [key,field]of refs) {
    const e=h[field], expected=d.evidence?.nativeHoldReview?.[key];
    if(!e||!/^docs\/operations\/.+\.json$/.test(e.path||'')||!/^archive\/data\/meta-review\/m2-s2-20261114\/exams\/E\d{3}\/(?:root-acceptance|review|independent-sample|four-slot)\.json$/.test(e.nativePath||'')||!/^([a-f0-9]{40})$/.test(e.commit||'')||!/^([a-f0-9]{64})$/.test(e.sha256||'')||expected?.commit!==e.commit||expected?.path!==e.nativePath||expected?.sha256!==e.sha256||e.commit!==h.evidence?.commit)return ['HOLD_EVIDENCE_REFERENCE_INVALID:'+key];
    try { const raw=fs.readFileSync(safe(root,e.path));if(sha(raw)!==e.sha256)return ['HOLD_EVIDENCE_SHA_MISMATCH:'+key];proofs[key]=JSON.parse(raw); }
    catch { return ['HOLD_EVIDENCE_UNAVAILABLE:'+key]; }
  }
  const a=proofs.rootAcceptance,r=proofs.review,s=proofs.independentSample,f=proofs.fourSlot;
  const sampleSchemas=new Set(['m2-s2-independent-sample-v1','m2-s2-meta-independent-sample-v1','m2-s2-independent-sample-review-v1']);
  const sampleReviewer=s.reviewer||s.examiner||(s.schemaVersion==='m2-s2-independent-sample-review-v1'?s.owner:null);
  if(a.schemaVersion!=='m2-s2-root-acceptance-v1'||r.schemaVersion!=='m2-s2-meta-review-v1'||!sampleSchemas.has(s.schemaVersion)||f.schemaVersion!=='archive-meta-4slot-v0'||a.semanticReviewStatus!=='PRO_REVIEW_COMPLETE_WITH_UNRESOLVED'||a.reviewer!=='ROOT'||!a.owner||a.owner===a.sampleReviewer||a.sampleReviewer!==sampleReviewer||s.author!==a.owner||r.owner!==a.owner)errors.push('HOLD_NATIVE_REVIEW_MISMATCH');
  if(!a.examId||r.examId!==a.examId||s.examId!==a.examId||r.sourceArchiveFile!==d.sourceArchiveFile||f.sourceArchiveFile!==d.sourceArchiveFile||(s.sourceArchiveFile!=null&&s.sourceArchiveFile!==d.sourceArchiveFile)||!/^([a-f0-9]{40})$/.test(a.sourceGitBlobSha||'')||[r,s,f].some(p=>p.sourceGitBlobSha!==a.sourceGitBlobSha))errors.push('HOLD_NATIVE_SOURCE_MISMATCH');
  if(a.reviewSha256!==h.reviewEvidence.sha256||a.fourSlotSha256!==h.fourSlotEvidence.sha256||a.independentSampleSha256!==h.independentEvidence.sha256)errors.push('HOLD_ROOT_ACCEPTANCE_HASH_MISMATCH');
  const matches=rows=>(rows||[]).filter(x=>x.sourceOrdinal===cur.ordinal&&x.questionUid===id.questionUid), unresolved=matches(a.unresolvedItems), reviewed=matches(r.items), slots=matches(f.items);
  const fieldKey=x=>stable(Array.isArray(x)?[...x].sort():null);
  const sourceStates=new Set(['SOURCE_HOLD','SOURCE_VISUAL_HOLD','SOURCE_CORRESPONDENCE_UNSUPPORTED','SOURCE_VISUAL_INCOMPLETE','SOURCE_CONTENT_DEBT','SOURCE_VISUAL_LABEL_DEBT','SOURCE_VISUAL_CROPPED_REQUIRED_LENGTH','SOURCE_VISUAL_CROP','SOURCE_INDEPENDENCE_UNSUPPORTED','SOURCE_PROBABILITY_UNDERDETERMINED']);
  if(unresolved.length!==1||reviewed.length!==1||slots.length!==1||reviewed[0].metadataRegistrationStatus!=='BLOCKED_SOURCE_EVIDENCE'||!sourceStates.has(reviewed[0].sourceContentStatus)||h.sourceContentStatus!==reviewed[0].sourceContentStatus||!Array.isArray(h.unresolvedFields)||!h.unresolvedFields.length||fieldKey(h.unresolvedFields)!==fieldKey(reviewed[0].unresolvedFields)||fieldKey(h.unresolvedFields)!==fieldKey(unresolved[0].fields))errors.push('HOLD_NATIVE_ITEM_MISMATCH');
  return errors;
}
function holdEvidenceDigests(root,d) {
  const out={};
  for(const it of d.items)if(own(it,'registrationHold')) {
    for(const field of ['evidence','reviewEvidence','independentEvidence','metadataTransportEvidence','fourSlotEvidence','supersessionEvidence']) {
      const rel=it.registrationHold?.[field]?.path;
      if(typeof rel!=='string')continue;
      try { out[rel]=sha(fs.readFileSync(safe(root,rel))); } catch { out[rel]=null; }
    }
  }
  return out;
}
function dictionaries(root) {
  const out=new Map();
  for(const f of walk(safe(root,'docs/architecture/4slot')).filter(f=>/term-dictionary-v[0-9]+(?:\.[0-9]+)*\.json$/.test(f))) {
    const raw=fs.readFileSync(f), d=JSON.parse(raw);
    if(typeof d.dictionaryVersion!=='string'||!Array.isArray(d.terms))throw Error('DICTIONARY_INVALID:'+f);
    const terms=new Map();
    for(const t of d.terms){if(!Number.isInteger(t.id)||terms.has(t.id))throw Error('DICTIONARY_DUPLICATE_ID:'+f);terms.set(t.id,t);}
    if(out.has(d.dictionaryVersion))throw Error('DICTIONARY_DUPLICATE_VERSION:'+d.dictionaryVersion);
    out.set(d.dictionaryVersion,{terms,gitBlobSha:blob(raw),sha256:sha(raw),path:path.relative(root,f).split(path.sep).join('/')});
  }
  return out;
}
function assetRefs(q) {
  const found=new Set(), text=JSON.stringify(Object.fromEntries(STUDENT.map(k=>[k,q[k]??null]))).replaceAll('\\/','/');
  // Local reference bytes are monitored; remote/R2 objects are not fetched or called visually verified.
  for(const m of text.matchAll(/(?:archive\/)?assets\/[A-Za-z0-9_가-힣%./+()@ -]+\.(?:png|jpe?g|gif|webp|svg)/gi))found.add(m[0].startsWith('archive/')?m[0]:'archive/'+m[0]);
  return [...found].sort();
}
function assetsFor(root,bank) {
  const refs=new Map();
  for(const q of bank)for(const rel of assetRefs(q)) {
    if(refs.has(rel))continue;
    try{const f=safe(root,rel);refs.set(rel,fs.existsSync(f)?sha(fs.readFileSync(f)):null);}catch{refs.set(rel,null);}
  }
  return Object.fromEntries(refs);
}
function explicitSourceReader(root, observed) {
  const sources = new Map();
  return (sourceFile) => {
    if (sources.has(sourceFile)) return sources.get(sourceFile);
    let source;
    try {
      const relative = 'archive/exams/' + sourceFile;
      const raw = fs.readFileSync(safe(root, relative));
      const digest = sha(raw);
      observed.push([relative, digest]);
      const questions = loadBank(raw, { explicitIdentity: true }).map(question => ({
        questionUid: question?.questionUid, id: question?.id, number: question?.number
      }));
      const uidCounts = new Map();
      for (const { questionUid } of questions) uidCounts.set(questionUid, (uidCounts.get(questionUid) || 0) + 1);
      source = { questions, uidCounts, digest, blob: blob(raw) };
    } catch {
      source = null;
    }
    sources.set(sourceFile, source);
    return source;
  };
}

function explicitItemLocation(questionUid, { readExplicitSource, enrolledSources, joins, identityByUid, uidUses, retiredUids }) {
  const identity = identityByUid.get(questionUid);
  if (!identity) return { reason: retiredUids.has(questionUid) ? 'SOURCE_EXPLICIT_UID_RETIRED' : 'SOURCE_EXPLICIT_UID_MISSING' };
  const { sourceArchiveFile, sourceOrdinal } = identity;
  const ids = joins.get(`${sourceArchiveFile}#${sourceOrdinal}`);
  if (uidUses.get(questionUid) !== 1 || ids?.length !== 1 || ids[0] !== identity) {
    return { reason: 'IDENTITY_JOIN_MISSING_OR_DUPLICATE', sourceArchiveFile };
  }
  const source = enrolledSources.has(sourceArchiveFile) ? readExplicitSource(sourceArchiveFile) : null;
  const question = source?.questions[sourceOrdinal - 1];
  if (!question || question.questionUid !== questionUid || source.uidCounts.get(questionUid) !== 1) {
    return { reason: 'SOURCE_EXPLICIT_UID_UNVERIFIED', sourceArchiveFile };
  }
  return { question, sourceOrdinal, sourceArchiveFile, sourceDigest: source.digest };
}

function projectExplicitCompact(d, locations, { rel, dict, previousRows, fail }) {
  const itemUids = new Set();
  for (const item of d.items) {
    const uid = item?.questionUid;
    if (!own(item, 'questionUid') || typeof uid !== 'string' || !canonicalUid.test(uid)) throw Error('COMPACT_EXPLICIT_UID_INVALID');
    if (itemUids.has(uid)) throw Error('COMPACT_EXPLICIT_UID_DUPLICATE');
    itemUids.add(uid);
  }
  const records = [];
  for (const item of d.items) {
    const { questionUid } = item;
    const errors = validateItem(item, dict);
    const current = locations.get(questionUid);
    if (current.reason) {
      fail(current.reason, item.ordinal, { questionUid, sourceArchiveFile: current.sourceArchiveFile ?? d.sourceArchiveFile });
      if (current.reason !== 'SOURCE_EXPLICIT_UID_RETIRED' && previousRows.has(questionUid)) {
        records.push(previousRows.get(questionUid));
      }
      continue;
    }
    if (errors.length) {
      fail(errors.join('|'), item.ordinal, { questionUid });
      continue;
    }
    const { question, sourceOrdinal, sourceArchiveFile } = current;
    const sourceQuestionNo = sourceIdentityNumber(question);
    let sourceDisplayNumber;
    try { sourceDisplayNumber = sourceNumber(question); } catch { sourceDisplayNumber = sourceOrdinal; }
    records.push({
      questionUid,
      sourceArchiveFile,
      sourceOrdinal,
      sourceQuestionNo,
      sourceDisplayNumber,
      compactPath: rel,
      dictionaryVersion: d.dictionaryVersion,
      format: item.format,
      ...Object.fromEntries(SLOTS.map(slot => [slot, item[slot]])),
      candidates: item.candidates,
      sourceUidBinding: EXPLICIT_UID,
      sourceBinding: EXPLICIT_UID,
      registrationStatus: 'REGISTERED',
      independentReviewClaim: false
    });
  }
  return records;
}
function build(root=ROOT,{previous,readBlob,reuseCache=true}={}) {
  root=path.resolve(root);
  const output=safe(root,OUTPUT);
  previous=previous??(fs.existsSync(output)?JSON.parse(fs.readFileSync(output,'utf8')):null);
  if(previous&&previous.schemaVersion!==SCHEMA)throw Error('PREVIOUS_INDEX_SCHEMA_INVALID');
  const dicts=dictionaries(root), identityPath=safe(root,'archive/data/question_identity_map.json');
  const identity=fs.existsSync(identityPath)?JSON.parse(fs.readFileSync(identityPath,'utf8')):{records:[]};
  const joins=new Map(), uidUses=new Map(), identityByUid=new Map();
  const retiredUids = new Set(identity.retiredExplicitQuestionUids || []);
  const enrolledSources = new Set(identity.explicitSourceFiles || []);
  const explicitByPath = new Map([...enrolledSources].map(source => [INPUT + source.replace(/\.js$/, '.4slot.json'), source]));
  for(const r of identity.records||[]){const key=`${r.sourceArchiveFile}#${r.sourceOrdinal}`;if(!joins.has(key))joins.set(key,[]);joins.get(key).push(r);uidUses.set(r.questionUid,(uidUses.get(r.questionUid)||0)+1);identityByUid.set(r.questionUid,r);}
  const oldFiles=new Map((previous?.files||[]).map(f=>[f.path,f]));
  const rendererContinuities=registeredRenderer.collect(root,{safe,walk,sha});
  const vectorContinuities=existingVector.collect(root,{safe,walk,sha});
  const m1ProblemContinuities=m1Problem.collect(root,{safe,walk,sha});
  const m3LayoutContinuities=m3Layout.collect(root,{safe,walk,sha});
  const q5CompleteGivenContinuities=q5CompleteGiven.collect(root,{safe,walk,sha});
  const records=[], files=[], pending=[], observed=[], stats={revalidatedFiles:0,reusedFiles:0};
  const m2s2HoldReceipts = m2s2SourceHold.collect(root);
  for (const { path, sha256 } of m2s2HoldReceipts.values()) observed.push([path, sha256]);
  const itemRebindsBySource = new Map();
  for (const entry of registeredItemRebind.collect(root)) {
    observed.push([entry.path, entry.sha256]);
    const id = identityByUid.get(entry.uid);
    if (!id) continue; // A historical receipt has no authority over removed or retired rows.
    let forSource = itemRebindsBySource.get(id.sourceArchiveFile);
    if (!forSource) itemRebindsBySource.set(id.sourceArchiveFile, forSource = new Map());
    let versions = forSource.get(entry.uid);
    if (!versions) forSource.set(entry.uid, versions = new Map());
    versions.set(entry.subjectSha256, entry);
  }
  const readExplicitSource = explicitSourceReader(root, observed);
  const locationOptions = { readExplicitSource, enrolledSources, joins, identityByUid, uidUses, retiredUids };
  // Cache replay and continuity checks need the complete rows in source order,
  // including duplicate UIDs. The explicit-identity map below is filtered.
  const recordsByPath = new Map(), pendingByPath = new Map();
  const append = (groups, key, row) => {
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  };
  for (const row of previous?.pending || []) append(pendingByPath, row.path, row);
  const previousByPath = new Map();
  for (const row of previous?.records || []) {
    append(recordsByPath, row.compactPath, row);
    if (!explicitByPath.has(row.compactPath) || retiredUids.has(row.questionUid) || !dicts.has(row.dictionaryVersion)) continue;
    if (!previousByPath.has(row.compactPath)) previousByPath.set(row.compactPath, new Map());
    previousByPath.get(row.compactPath).set(row.questionUid, row);
  }
  const inputs=walk(safe(root,INPUT.slice(0,-1)));
  for(const full of inputs){
    const rel=path.relative(root,full).split(path.sep).join('/'), raw=fs.readFileSync(full);
    const priorRows = recordsByPath.get(rel) || [];
    const compactSha256 = sha(raw);
    observed.push([rel,compactSha256]);
    let file={path:rel,compactSha256}, d;
    const oldM1Claims=(oldFiles.get(rel)?.m1ProblemContinuityClaims||[]).concat(priorRows.filter(r=>
      (r.sourceBinding===m1Problem.BINDING||own(r,'m1ProblemContinuityRef'))).map(r=>({questionUid:r.questionUid,sourceOrdinal:r.sourceOrdinal,...r.m1ProblemContinuityRef})));
    if(oldM1Claims.length)file.m1ProblemContinuityClaims=[...new Map(oldM1Claims.map(e=>[e.questionUid+'#'+e.sourceOrdinal,e])).values()];
    const oldM3LayoutClaims=(oldFiles.get(rel)?.m3LayoutContinuityClaims||[]).concat(priorRows.filter(r=>
      (r.sourceBinding===m3Layout.BINDING||own(r,'layoutContinuityRef'))).map(r=>({questionUid:r.questionUid,sourceOrdinal:r.sourceOrdinal,...r.layoutContinuityRef})));
    if(oldM3LayoutClaims.length)file.m3LayoutContinuityClaims=oldM3LayoutClaims;
    const oldQ5Claims=(oldFiles.get(rel)?.q5CompleteGivenContinuityClaims||[]).concat(priorRows.filter(r=>
      (r.sourceBinding===q5CompleteGiven.BINDING||own(r,'q5CompleteGivenContinuityRef'))).map(r=>({questionUid:r.questionUid,sourceOrdinal:r.sourceOrdinal,...r.q5CompleteGivenContinuityRef})));
    if(oldQ5Claims.length)file.q5CompleteGivenContinuityClaims=oldQ5Claims;
    const fail=(reason,ordinal=null,detail={})=>pending.push({path:rel,...(ordinal==null?{}:{ordinal}),reason,...detail});
    try{
      if(!rel.endsWith('.4slot.json'))throw Error('UNSUPPORTED_INPUT_FILE');
      d=JSON.parse(raw);file.itemCount=Array.isArray(d.items)?d.items.length:0;const dict=dicts.get(d.dictionaryVersion);
      const explicitIdentity=explicitByPath.has(rel);
      const errors=validateCompact(d,rel,dict,{explicitIdentity});
      if(errors.length)throw Error(errors.join('|'));
      if (explicitIdentity) {
        const compactSource=readExplicitSource(d.sourceArchiveFile);
        const locations=new Map(d.items.map(item=>[item?.questionUid,explicitItemLocation(item?.questionUid,locationOptions)]));
        const inputHash=sha(stable([BUILDER_SHA,file.compactSha256,compactSource?.digest,dict.sha256,[...locations]]));
        file={path:rel,compactSha256:file.compactSha256,sourceArchiveFile:d.sourceArchiveFile,sourceGitBlobSha:d.sourceGitBlobSha,
          currentSourceBlobSha:compactSource?.blob,dictionaryVersion:d.dictionaryVersion,dictionarySha256:dict.sha256,
          reviewedBy:d.reviewedBy,evidence:d.evidence,inputHash,itemCount:d.items.length};
        observed.push([dict.path,dict.sha256]);
        const old=oldFiles.get(rel);
        if(reuseCache&&old?.status==='REGISTERED'&&old.inputHash===inputHash&&previous?.schemaVersion===SCHEMA){
          files.push(old);records.push(...priorRows);pending.push(...(pendingByPath.get(rel)||[]));stats.reusedFiles++;continue;
        }
        stats.revalidatedFiles++;
        const previousRows=previousByPath.get(rel)||new Map();
        records.push(...projectExplicitCompact(d,locations,{rel,dict,previousRows,fail}));
        file.status=pending.some(r=>r.path===rel)?'SUPPLEMENT_PENDING':'REGISTERED';
        files.push(file);
        continue;
      }
      const sf=safe(root,'archive/exams/'+d.sourceArchiveFile), sourceRaw=fs.readFileSync(sf), sourceBlob=blob(sourceRaw);
      const bank=loadBank(sourceRaw);
      const relevantIdentity=bank.map((_,i)=>joins.get(`${d.sourceArchiveFile}#${i+1}`)||[]);
      const byNumber=sourceNumbers(bank), assetDigests=assetsFor(root,bank), holdDigests=holdEvidenceDigests(root,d);
      // Validate the public receipt and the complete canonical partition before cache reuse.
      // The receipt contains no private prose; all quote spans are checked against public source bytes.
      const scope=partial.hasScope(d)?partial.publicEvidence(root,d,{bank,identity,sourceRaw,dictPath:dict.path}):null;
      const rendererScope=own(d,existingRenderer.MARKER)?existingRenderer.verifyPublished(root,d):null;
      const originalSourceHoldScope=d.sourceArchiveFile===originalSourceError.SOURCE||relevantIdentity.flat().some(r=>originalSourceError.isSubject(r));
      const continuities=rendererContinuities.get(d.sourceArchiveFile)||[],continuityDigests=continuities.flatMap(e=>e.digests);
      const vectorEntries=vectorContinuities.get(d.sourceArchiveFile)||[],vectorDigests=vectorEntries.flatMap(e=>e.digests);
      const m1Entries=m1ProblemContinuities.get(d.sourceArchiveFile)||[],m1Digests=m1Entries.flatMap(e=>e.digests);
      const m3LayoutEntries=m3LayoutContinuities.get(d.sourceArchiveFile)||[],m3LayoutDigests=m3LayoutEntries.flatMap(e=>e.digests);
      const q5Entries=q5CompleteGivenContinuities.get(d.sourceArchiveFile)||[],q5Digests=q5Entries.flatMap(e=>e.digests);
      const sourceSha256 = sha(sourceRaw);
      const itemRebinds = itemRebindsBySource.get(d.sourceArchiveFile);
      const selectedItemRebinds = new Map();
      if (itemRebinds) {
        const priorCompact = { path: rel, gitBlobSha: blob(raw), sha256: file.compactSha256 };
        const dictionary = { version: d.dictionaryVersion, gitBlobSha: dict.gitBlobSha, sha256: dict.sha256 };
        for (const item of d.items) {
          const current = byNumber.get(item.ordinal);
          if (!current || own(item, 'registrationHold')) continue;
          const [id] = relevantIdentity[current.ordinal - 1];
          const versions = itemRebinds.get(id?.questionUid);
          if (!versions) continue;
          const context = {
            sourceArchiveFile: d.sourceArchiveFile, sourceOrdinal: current.ordinal, question: current.q, item,
            source: { gitBlobSha: sourceBlob, sha256: sourceSha256, payloadSha256: payloadHash(current.q) },
            priorCompact, dictionary, assets: Object.fromEntries(assetRefs(current.q).map(p => [p, assetDigests[p]])),
          };
          const subject = registeredItemRebind.subjectFor(id.questionUid, context);
          const entry = versions.get(registeredItemRebind.subjectDigest(subject));
          if (entry) selectedItemRebinds.set(id.questionUid, { entry, context });
        }
      }
      const itemRebindDigests = [...selectedItemRebinds.values()].map(({ entry }) => [entry.path, entry.sha256]);
      let sourceHoldResolution;
      const holdTarget = m2s2SourceHold.targetFor(d.sourceArchiveFile);
      if (m2s2HoldReceipts.size && holdTarget) {
        const item = d.items.find(row => row.ordinal === holdTarget.ordinal);
        const current = byNumber.get(holdTarget.ordinal);
        if (item && current?.ordinal === holdTarget.ordinal) {
          const context = {
            sourceArchiveFile: d.sourceArchiveFile, sourceOrdinal: current.ordinal, question: current.q, item,
            source: { gitBlobSha: sourceBlob, sha256: sourceSha256, payloadSha256: payloadHash(current.q) },
            priorCompact: { path: rel, gitBlobSha: blob(raw), sha256: file.compactSha256 },
            dictionary: { version: d.dictionaryVersion, gitBlobSha: dict.gitBlobSha, sha256: dict.sha256 },
            assets: Object.fromEntries(assetRefs(current.q).map(p => [p, assetDigests[p]])),
          };
          const entry = m2s2HoldReceipts.get(m2s2SourceHold.receiptPath(m2s2SourceHold.subjectFor(context)));
          if (entry) sourceHoldResolution = { entry, context };
        }
      }
      const inputHash=sha(stable([BUILDER_SHA,file.compactSha256,sourceBlob,dict.sha256,relevantIdentity,relevantIdentity.flat().map(r=>uidUses.get(r.questionUid)),assetDigests,holdDigests,scope?.evidenceDigests||null,scope?.contractSha256||null,rendererScope?.evidenceDigests||null,continuityDigests,vectorDigests,m1Digests,m3LayoutDigests,q5Digests,itemRebindDigests,sourceHoldResolution?.entry.sha256||null]));
      const old=oldFiles.get(rel);
      file={...file,sourceArchiveFile:d.sourceArchiveFile,sourceGitBlobSha:d.sourceGitBlobSha,currentSourceBlobSha:sourceBlob,dictionaryVersion:d.dictionaryVersion,dictionarySha256:dict.sha256,reviewedBy:d.reviewedBy,evidence:d.evidence,inputHash,assetDigests,itemCount:d.items.length};
      if(scope)file={...file,scope:partial.SCOPE,expectedQuestionCount:bank.length,selectedCount:scope.selected.length,unsubmittedCount:scope.unsubmitted.length,completeExam:false};
      observed.push(['archive/exams/'+d.sourceArchiveFile,sourceSha256],[dict.path,dict.sha256]);
      if(scope)for(const ref of scope.evidenceDigests)observed.push([ref.path,ref.sha256]);
      if(rendererScope)for(const ref of rendererScope.evidenceDigests)observed.push([ref.path,ref.sha256]);
      for(const [p,h]of Object.entries(assetDigests))if(h)observed.push([p,h]);
      for(const [p,h]of Object.entries(holdDigests))if(h)observed.push([p,h]);
      for(const [p,h]of continuityDigests)if(h)observed.push([p,h]);
      for(const [p,h]of vectorDigests)if(h)observed.push([p,h]);
      for(const [p,h]of m1Digests)if(h)observed.push([p,h]);
      for(const [p,h]of m3LayoutDigests)if(h)observed.push([p,h]);
      for(const [p,h]of q5Digests)if(h)observed.push([p,h]);
      if(oldQ5Claims.some(r=>r.questionUid!==q5CompleteGiven.UID||r.sourceOrdinal!==q5CompleteGiven.ORDINAL||d.sourceArchiveFile!==q5CompleteGiven.SOURCE))throw Error('M3_Q5_PRIOR_CLAIM_INVALID');
      if(q5Entries.length)file.q5CompleteGivenContinuityClaims=q5Entries.map(e=>({questionUid:e.questionUid,sourceOrdinal:e.sourceOrdinal,path:e.path,sha256:e.sha256}));
      if(oldM3LayoutClaims.some(r=>r.questionUid!==m3Layout.UID||r.sourceOrdinal!==m3Layout.ORDINAL||d.sourceArchiveFile!==m3Layout.SOURCE))throw Error('M3S2_LAYOUT_PRIOR_CLAIM_INVALID');
      if(m3LayoutEntries.length)file.m3LayoutContinuityClaims=m3LayoutEntries.map(e=>({questionUid:e.questionUid,sourceOrdinal:e.sourceOrdinal,path:e.path,sha256:e.sha256}));
      const oldVectorClaims=(old?.existingVectorContinuityClaims||[]).concat(priorRows.filter(r=>
        (r.sourceBinding==='EXISTING_REGISTERED_VECTOR_CONTINUITY'||own(r,'existingVectorContinuityRef'))));
      if(vectorEntries.length)file.existingVectorContinuityClaims=vectorEntries.map(e=>({questionUid:e.questionUid,sourceOrdinal:e.sourceOrdinal,path:e.path,sha256:e.sha256}));
      if(oldM1Claims.some(r=>!m1Problem.SUBJECTS.some(x=>x.questionUid===r.questionUid&&x.sourceOrdinal===r.sourceOrdinal&&x.sourceArchiveFile===d.sourceArchiveFile)))throw Error('M1S2_PROBLEM_PRIOR_CLAIM_INVALID');
      if(m1Entries.length)file.m1ProblemContinuityClaims=[...new Map([...oldM1Claims,...m1Entries].map(e=>[e.questionUid+'#'+e.sourceOrdinal,{questionUid:e.questionUid,sourceOrdinal:e.sourceOrdinal,path:e.path,sha256:e.sha256}])).values()];
      // No repeated semantic review. Cached rows are re-used only for identical input bytes and identity joins.
      // The explicit metadata continuation also depends on the issued receipt,
      // metadata and runtime. Always replay that one negative decision live.
      if(reuseCache&&!sourceHoldResolution&&!selectedItemRebinds.size&&!originalSourceHoldScope&&!vectorEntries.length&&!oldVectorClaims.length&&!m1Entries.length&&!oldM1Claims.length&&!m3LayoutEntries.length&&!oldM3LayoutClaims.length&&!q5Entries.length&&!oldQ5Claims.length&&!d.items.some(it=>rendererHold.hasMetadataClaim(d,it))&&old?.inputHash===inputHash&&previous?.schemaVersion===SCHEMA){
        files.push(old);records.push(...priorRows);pending.push(...(pendingByPath.get(rel)||[]));stats.reusedFiles++;continue;
      }
      stats.revalidatedFiles++;
      let historical=null;
      if(sourceBlob!==d.sourceGitBlobSha){
        const text=readBlob?readBlob(d.sourceGitBlobSha):git(root,['cat-file','blob',d.sourceGitBlobSha]);
        if(text&&blob(text)===d.sourceGitBlobSha)historical=sourceNumbers(loadBank(text));
      }
      const baselineHashes={}, oldSame=old?.compactSha256===file.compactSha256;
      const baselineAssets=oldSame?(old.baselineAssetDigests||old.assetDigests):assetDigests;
      file.baselineAssetDigests=baselineAssets;
      file.assetVerification='LOCAL_CHANGE_MONITORING_ONLY_NOT_VISUAL_QA';
      const seen=new Map();for(const it of d.items)seen.set(it.ordinal,(seen.get(it.ordinal)||0)+1);
      const fullRebindCompact = (selectedItemRebinds.size || sourceHoldResolution) && !scope && d.items.length === byNumber.size &&
        [...byNumber.keys()].every(number => seen.get(number) === 1);
      for(const it of d.items){
        const errors=validateItem(it,dict);if(seen.get(it.ordinal)!==1)errors.push('DUPLICATE_ORDINAL');
        const cur=byNumber.get(it.ordinal);
        if(!cur)errors.push('SOURCE_NUMBER_MISSING');
        if(errors.length){fail(errors.join('|'),it.ordinal);continue;}
        const ids=joins.get(`${d.sourceArchiveFile}#${cur.ordinal}`)||[], id=ids[0];
        if(ids.length!==1||!/^qid_v1_[a-f0-9]{64}$/.test(id?.questionUid||'')||uidUses.get(id.questionUid)!==1){fail('IDENTITY_JOIN_MISSING_OR_DUPLICATE',it.ordinal);continue;}
        if(id.status!=null&&id.status!=='VERIFIED'){fail('IDENTITY_STATE_INVALID',it.ordinal);continue;}
        if(originalSourceError.isSubject({questionUid:id.questionUid,source:d.sourceArchiveFile,ordinal:cur.ordinal})){
          try{
            const hold=originalSourceError.verify(root,{identity});observed.push(...hold.observed);
            file.originalSourceErrorHold={questionUid:id.questionUid,sourceOrdinal:cur.ordinal,...hold.projection};
            fail('EXPLICIT_REVIEW_HOLD:'+hold.reason,it.ordinal,{questionUid:id.questionUid,sourceArchiveFile:d.sourceArchiveFile,sourceOrdinal:cur.ordinal,sourceQualityHold:hold.projection});
          }catch(e){fail(e.message,it.ordinal,{questionUid:id.questionUid});}
          continue;
        }
        let m1Continuation=null;
        const selectedM1=m1Entries.filter(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal);
        const priorM1Claim=oldM1Claims.some(r=>r.questionUid===id.questionUid||r.sourceOrdinal===cur.ordinal);
        if(selectedM1.length||priorM1Claim){
          if(selectedM1.length!==1||selectedM1[0].questionUid!==id.questionUid||selectedM1[0].sourceOrdinal!==cur.ordinal||
             rendererScope||m3LayoutEntries.some(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal)||vectorEntries.some(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal)||
             continuities.some(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal)){fail('M1S2_PROBLEM_CONTINUITY_CLAIM_MISSING_OR_MIXED',it.ordinal);continue;}
          try{m1Continuation=m1Problem.verify(root,selectedM1[0],{d,it,id,cur,dict,bank,sourceRaw,identity,uidUses,loadBank,safe});observed.push(...m1Continuation.observed);}
          catch(e){fail(e.message,it.ordinal);continue;}
        }
        let vectorContinuation=null;
        const selectedVectors=vectorEntries.filter(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal);
        const priorVectorClaim=oldVectorClaims.some(r=>r.questionUid===id.questionUid||r.sourceOrdinal===cur.ordinal);
        if(selectedVectors.length||priorVectorClaim){
          if(selectedVectors.length!==1||selectedVectors[0].questionUid!==id.questionUid||selectedVectors[0].sourceOrdinal!==cur.ordinal||
             continuities.some(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal)){fail('EXISTING_REGISTERED_VECTOR_CLAIM_MISSING_OR_MIXED',it.ordinal);continue;}
          try{vectorContinuation=existingVector.verify(root,selectedVectors[0],{d,it,id,cur,dict,bank,sourceRaw,identity,uidUses,loadBank,safe});observed.push(...vectorContinuation.observed);}
          catch(e){fail(e.message,it.ordinal);continue;}
        }
        let sourceUidBinding='CANONICAL_SOURCE_TUPLE';
        if(cur.q.questionUid&&cur.q.questionUid!==id.questionUid){
          // An orphan embedded UID is NOT silently ignored. A compact may carry an explicit,
          // content-bound reconciliation to the already-existing canonical tuple. It never mints a UID.
          const rec=d.identityReconciliation;
          const matches=(rec?.records||[]).filter(r=>r.sourceOrdinal===cur.ordinal);
          const proof=matches[0], fp=identityHash(cur.q);
          if(rec?.schemaVersion!=='4slot-orphan-uid-reconciliation-v1'||matches.length!==1||
             rec.sourceGitBlobSha!==sourceBlob||uidUses.has(cur.q.questionUid)||
             proof.embeddedQuestionUid!==cur.q.questionUid||proof.questionUid!==id.questionUid||
             proof.sourceQuestionNo!==sourceIdentityNumber(cur.q)||proof.sourceFingerprint!==fp||
             id.sourceFingerprint!==fp){
            if(!vectorContinuation?.orphanIdentity){fail('SOURCE_UID_CONFLICT',it.ordinal);continue;}
            sourceUidBinding='EXISTING_REGISTERED_ORPHAN_UID_DISPLAY_CONTINUITY';
          }else sourceUidBinding='VERIFIED_ORPHAN_UID_RECONCILIATION';
        }
        if(id.sourceQuestionNo!=null&&String(id.sourceQuestionNo).trim()&&String(id.sourceQuestionNo)!==sourceIdentityNumber(cur.q)){fail('IDENTITY_NUMBER_MISMATCH',it.ordinal);continue;}
        // Identity maps own stable UID/path/ordinal, not current content freshness. Their native writer
        // intentionally preserves historical fingerprints for existing rows. Compact source-blob +
        // per-question baseline below proves 4slot freshness; do not mutate or approve global identity.
        const identityFingerprintStatus=id.sourceFingerprint===identityHash(cur.q)?'CURRENT':'HISTORICAL';
        const currentPayload=payloadHash(cur.q), past=historical?.get(it.ordinal);
        const baseline=sourceBlob===d.sourceGitBlobSha?currentPayload:past?payloadHash(past.q):oldSame?old.baselinePayloadHashes?.[it.ordinal]:null;
        if(baseline)baselineHashes[it.ordinal]=baseline;
        if(!baseline){fail('SOURCE_BASELINE_UNAVAILABLE',it.ordinal);continue;}
        const rendererRecord=rendererScope?.byUid.get(id.questionUid);
        const rendererBound=rendererRecord&&rendererRecord.sourceOrdinal===cur.ordinal&&rendererRecord.sourceQuestionNo===sourceIdentityNumber(cur.q)&&
          past&&rendererRecord.beforeWholeQuestionSha256===sha(stable(past.q))&&rendererRecord.currentWholeQuestionSha256===sha(stable(cur.q));
        if(rendererRecord&&!rendererBound){fail('SCOPED_RENDERER_BASELINE_MISMATCH',it.ordinal);continue;}
        let rendererContinuation=null;
        const selectedContinuities=continuities.filter(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal);
        if(selectedContinuities.length){
          if(selectedContinuities.length!==1||selectedContinuities[0].questionUid!==id.questionUid||selectedContinuities[0].sourceOrdinal!==cur.ordinal){fail('REGISTERED_RENDERER_CONTINUITY_IDENTITY_CONFLICT',it.ordinal);continue;}
          try{registeredRenderer.verify(root,selectedContinuities[0]);rendererContinuation={path:selectedContinuities[0].path,sha256:selectedContinuities[0].sha256};}
          catch(e){fail(e.message,it.ordinal);continue;}
        }
        let m3LayoutContinuation=null;
        const selectedM3Layouts=m3LayoutEntries.filter(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal);
        const priorM3LayoutClaim=oldM3LayoutClaims.some(r=>r.questionUid===id.questionUid||r.sourceOrdinal===cur.ordinal);
        if(selectedM3Layouts.length||priorM3LayoutClaim){
          if(selectedM3Layouts.length!==1||selectedM3Layouts[0].questionUid!==id.questionUid||selectedM3Layouts[0].sourceOrdinal!==cur.ordinal||
             rendererBound||rendererContinuation||vectorContinuation||m1Continuation||m1Entries.some(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal)){fail('M3S2_LAYOUT_CLAIM_MISSING_OR_MIXED',it.ordinal);continue;}
          try{m3LayoutContinuation=m3Layout.verify(root,selectedM3Layouts[0],{d,it,id,cur,dict,bank,sourceRaw,identity,uidUses,loadBank,safe});observed.push(...m3LayoutContinuation.observed);}
          catch(e){fail(e.message,it.ordinal);continue;}
        }
        let q5Continuation=null;
        const selectedQ5=q5Entries.filter(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal);
        const priorQ5=oldQ5Claims.filter(e=>e.questionUid===id.questionUid||e.sourceOrdinal===cur.ordinal);
        if(selectedQ5.length||priorQ5.length){
          if(selectedQ5.length!==1||selectedQ5[0].questionUid!==id.questionUid||selectedQ5[0].sourceOrdinal!==cur.ordinal||
             rendererBound||rendererContinuation||vectorContinuation||m1Continuation||m3LayoutContinuation||
             priorQ5.some(e=>e.path!==selectedQ5[0].path||e.sha256!==selectedQ5[0].sha256)){fail('M3_Q5_CLAIM_MISSING_OR_MIXED',it.ordinal);continue;}
          try{q5Continuation=q5CompleteGiven.verify(root,selectedQ5[0],{d,it,id,cur,dict,bank,sourceRaw,identity,uidUses,loadBank,safe});observed.push(...q5Continuation.observed);}
          catch(e){fail(e.message,it.ordinal);continue;}
        }
        if(rendererBound&&(rendererContinuation||vectorContinuation||m1Continuation)){fail('MULTIPLE_RENDERER_CONTINUITY_AUTHORITIES',it.ordinal);continue;}
        let registeredItemRebindRef;
        let sourceHoldResolutionRef;
        let projectedItem = it;
        const itemRebind = selectedItemRebinds.get(id.questionUid);
        if (itemRebind) {
          if (!fullRebindCompact || cur.q.sourceIssueHold === true || sourceUidBinding !== 'CANONICAL_SOURCE_TUPLE' ||
              rendererBound || rendererContinuation || vectorContinuation || m1Continuation || m3LayoutContinuation || q5Continuation) {
            fail('REGISTERED_ITEM_REBIND_SCOPE_OR_AUTHORITY_CONFLICT', it.ordinal);continue;
          }
          try {
            const verified = registeredItemRebind.verify(itemRebind.entry, itemRebind.context);
            if (verified.item !== it) {
              const errors = validateItem(verified.item, dict);
              if (errors.length) throw Error('REGISTERED_ITEM_REBIND_REPLACEMENT_INVALID:' + errors.join('|'));
              projectedItem = verified.item;
            }
            registeredItemRebindRef = verified.ref;
          } catch (e) { fail(e.message, it.ordinal);continue; }
        }
        if (sourceHoldResolution && it.ordinal === holdTarget.ordinal) {
          if (!fullRebindCompact || id.questionUid !== holdTarget.uid || currentPayload === baseline ||
              sourceUidBinding !== 'CANONICAL_SOURCE_TUPLE' || registeredItemRebindRef || rendererBound || rendererContinuation ||
              vectorContinuation || m1Continuation || m3LayoutContinuation || q5Continuation) {
            fail('M2S2_SOURCE_HOLD_RESOLUTION_SCOPE_OR_AUTHORITY_CONFLICT', it.ordinal);
            continue;
          }
          try {
            const { entry, context } = sourceHoldResolution;
            const verified = m2s2SourceHold.verify(root, entry, context, validateRegistrationHold(root, d, it, id, cur));
            sourceHoldResolutionRef = verified.ref;
            observed.push(...verified.observed);
          } catch (e) {
            fail(e.message, it.ordinal);
            continue;
          }
        }
        if(currentPayload!==baseline&&!sourceHoldResolutionRef&&!registeredItemRebindRef&&!rendererBound&&!rendererContinuation&&!vectorContinuation&&!m1Continuation&&!m3LayoutContinuation&&!q5Continuation){fail('STALE_STUDENT_PAYLOAD',it.ordinal);continue;}
        // Changed local figure bytes invalidate only rows that reference that file; never discard other rows.
        const alteredAsset=oldSame&&assetRefs(cur.q).some(p=>own(baselineAssets,p)&&baselineAssets[p]!==assetDigests[p]);
        if(alteredAsset&&!sourceHoldResolutionRef&&!registeredItemRebindRef&&!rendererContinuation&&!vectorContinuation&&!m1Continuation&&!q5Continuation){fail('STALE_ASSET_BYTES',it.ordinal);continue;}
        if(own(it,'registrationHold')&&!sourceHoldResolutionRef) {
          const errors=validateRegistrationHold(root,d,it,id,cur), h=it.registrationHold;
          if(errors.length)fail('INVALID_REGISTRATION_HOLD:'+errors.join('|'),it.ordinal,{questionUid:id.questionUid});
          else fail('EXPLICIT_REVIEW_HOLD:'+h.reason,it.ordinal,{questionUid:id.questionUid,sourceArchiveFile:d.sourceArchiveFile,evidence:h.evidence,nextAction:h.nextAction});
          continue;
        }
        const row={questionUid:id.questionUid,sourceArchiveFile:d.sourceArchiveFile,sourceOrdinal:cur.ordinal,sourceQuestionNo:sourceIdentityNumber(cur.q),sourceDisplayNumber:it.ordinal,compactPath:rel,dictionaryVersion:d.dictionaryVersion,format:projectedItem.format,...Object.fromEntries(SLOTS.map(s=>[s,projectedItem[s]])),candidates:it.candidates,sourceUidBinding,identityFingerprintStatus,sourceBinding:q5Continuation?q5CompleteGiven.BINDING:m3LayoutContinuation?m3Layout.BINDING:rendererBound?'SCOPED_REVIEWED_RENDERER':m1Continuation?m1Problem.BINDING:vectorContinuation?'EXISTING_REGISTERED_VECTOR_CONTINUITY':rendererContinuation?'REGISTERED_RENDERER_CONTINUITY':sourceBlob===d.sourceGitBlobSha?'EXACT_BLOB':'UNCHANGED_STUDENT_PAYLOAD',...(q5Continuation?{q5CompleteGivenContinuityRef:q5Continuation.ref}:{}),...(rendererContinuation?{rendererContinuityRef:rendererContinuation}:{}),...(vectorContinuation?{existingVectorContinuityRef:vectorContinuation.ref}:{}),...(m1Continuation?{m1ProblemContinuityRef:m1Continuation.ref}:{}),...(m3LayoutContinuation?{layoutContinuityRef:m3LayoutContinuation.ref}:{}),registrationStatus:'REGISTERED',independentReviewClaim:false};
        if(rendererBound)row.rendererReceipt={schemaVersion:existingRenderer.RECEIPT_SCHEMA,...d[existingRenderer.MARKER].receipt};
        if (registeredItemRebindRef) {
          row.sourceBinding = registeredItemRebind.BINDING;
          row.registeredItemRebindRef = registeredItemRebindRef;
        }
        if (sourceHoldResolutionRef) {
          row.sourceBinding = m2s2SourceHold.BINDING;
          row.sourceHoldResolutionRef = sourceHoldResolutionRef;
        }
        records.push(row);
      }
      if(scope)for(const row of scope.unsubmitted)fail('NOT_SUBMITTED',row.displayNumber,{questionUid:row.questionUid,sourceArchiveFile:d.sourceArchiveFile,sourceOrdinal:row.sourceOrdinal,sourceQuestionNo:row.sourceQuestionNo});
      else for(const n of byNumber.keys())if(!seen.has(n))fail('FOUR_SLOT_ITEM_MISSING',n);
      file.baselinePayloadHashes=baselineHashes;
      file.status=pending.some(r=>r.path===rel)?'SUPPLEMENT_PENDING':'REGISTERED';files.push(file);
    }catch(e){
      const explicitSource = explicitByPath.get(rel);
      if (explicitSource) {
        records.push(...(previousByPath.get(rel)?.values() || []));
        // A failure is retried even if the broken inputs are unchanged.
        delete file.inputHash;
      }
      file.status='SUPPLEMENT_PENDING';files.push(file);fail(e.code==='ENOENT'?'SOURCE_OR_INPUT_MISSING':e.message);
    }
  }
  records.sort((a,b)=>a.questionUid.localeCompare(b.questionUid,'en'));
  if(new Set(records.map(r=>r.questionUid)).size!==records.length)throw Error('DUPLICATE_RUNTIME_UID');
  // Initial and replayed claims keep identical bytes, including failure tombstones.
  for(let i=0;i<files.length;i++)files[i]=stableContinuityClaimPosition(files[i]);
  files.sort((a,b)=>a.path.localeCompare(b.path,'en'));
  pending.sort((a,b)=>(a.path+'#'+(a.ordinal||0)+a.reason).localeCompare(b.path+'#'+(b.ordinal||0)+b.reason,'en'));
  const terms={};for(const version of [...new Set(records.map(r=>r.dictionaryVersion))].sort()){
    const ids=new Set(records.filter(r=>r.dictionaryVersion===version).flatMap(r=>SLOTS.flatMap(s=>r[s])));
    terms[version]=[...ids].sort((a,b)=>a-b).map(id=>{const t=dicts.get(version).terms.get(id);return {id,ko:t.ko,status:t.status||'ACTIVE',...(t.aliasOf?{aliasOf:t.aliasOf}:{})};});
  }
  const result={schemaVersion:SCHEMA,builderSha256:BUILDER_SHA,authority:'MAIN_MERGED_REVIEWED_COMPACT',sourceMutation:0,semanticApprovalMutation:0,counts:{files:files.length,items:files.reduce((n,f)=>n+(f.itemCount||0),0),registered:records.length,pending:pending.length,withCandidates:records.filter(r=>r.candidates.length).length,identityFingerprintHistorical:records.filter(r=>r.identityFingerprintStatus==='HISTORICAL').length},files,records,pending,terms};
  result.inputDigest=sha(stable([files.map(f=>[f.path,f.inputHash||f.compactSha256]),pending]));
  return {index:result,observed,stats};
}
function stableContinuityClaimPosition(file){
  if(!own(file,'m1ProblemContinuityClaims')&&!own(file,'m3LayoutContinuityClaims')&&!own(file,'q5CompleteGivenContinuityClaims'))return file;
  const {m1ProblemContinuityClaims,m3LayoutContinuityClaims,q5CompleteGivenContinuityClaims,...ordinary}=file;
  return {...ordinary,...(own(file,'m1ProblemContinuityClaims')?{m1ProblemContinuityClaims}:{}),...(own(file,'m3LayoutContinuityClaims')?{m3LayoutContinuityClaims}:{}),...(own(file,'q5CompleteGivenContinuityClaims')?{q5CompleteGivenContinuityClaims}:{})};
}
function serialize(x){return item4SlotIndexText(x);}
function verify(index) {
  for(const row of index.records)if(row.sourceBinding!==EXPLICIT_UID)originalSourceError.assertNotSubject(row);
  const api=consumer.createIndex(index);
  if(api.size!==index.records.length)throw Error('CONSUMER_COUNT_MISMATCH');
  for(const row of index.records){const actual=api.get(row.questionUid);if(stable(actual)!==stable(row))throw Error('CONSUMER_VALUE_MISMATCH');
    for(const slot of SLOTS)for(const term of row[slot])if(!api.hasTerm(row.questionUid,slot,term,row.dictionaryVersion))throw Error('CONSUMER_POSTING_MISMATCH');}
  return {schemaVersion:SCHEMA,status:index.pending.length?'PASS_WITH_SUPPLEMENTS':'PASS',verified:index.records.length,pending:index.pending.length,indexSha256:sha(serialize(index)),sourceMutation:0,semanticApprovalMutation:0};
}
function run(root=ROOT,{write=false,check=false,report}={}) {
  const built=build(root,{reuseCache:!check}), verification=verify(built.index), out=safe(root,OUTPUT), text=serialize(built.index);
  for(const [p,h]of built.observed)if(sha(fs.readFileSync(safe(root,p)))!==h)throw Error('INPUT_CHANGED_DURING_BUILD:'+p);
  const changed=!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==text;
  if(check&&changed)throw Error('FOUR_SLOT_RUNTIME_DRIFT');
  if(write&&changed){fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out+'.tmp',text);fs.renameSync(out+'.tmp',out);}
  const result={...verification,...built.stats,counts:built.index.counts,changed,write,output:OUTPUT,inputDigest:built.index.inputDigest,sourceFiles:built.index.files.map(f=>({path:f.path,sha256:f.compactSha256,status:f.status})),pendingItems:built.index.pending};
  if(report){fs.mkdirSync(path.dirname(path.resolve(report)),{recursive:true});fs.writeFileSync(report,JSON.stringify(result,null,2)+'\n');}
  return result;
}
module.exports={build,run,verify,loadBank,blob,sha,payloadHash,assetRefs,identityHash,validateItem,validateCompact,validateRegistrationHold,safe,OUTPUT,SCHEMA,SLOTS};
if (require.main === module) {
  try {
    const args = process.argv.slice(2), options = {};
    let root = ROOT, summary = false;
    for (let i = 0; i < args.length; i++) {
      const argument = args[i];
      if (argument === '--write') options.write = true;
      else if (argument === '--check') options.check = true;
      else if (argument === '--report') options.report = args[++i];
      else if (argument === '--root') root = path.resolve(args[++i]);
      else if (argument === '--summary') summary = true;
      else throw Error('UNKNOWN_ARGUMENT:' + argument);
    }
    if (options.write && options.check) throw Error('WRITE_CHECK_MUTUALLY_EXCLUSIVE');
    const { sourceFiles, pendingItems, ...result } = run(root, options);
    console.log(JSON.stringify(summary ? result : { ...result, sourceFiles, pendingItems }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
