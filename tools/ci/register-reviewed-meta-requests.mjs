#!/usr/bin/env node
// Per-request isolation for the reviewed-meta registration pass.
//
//   node tools/ci/register-reviewed-meta-requests.mjs --applied-file <f> --rejected-file <f> \
//     [--root <repo>] [--registrar <script>] [--rejected-dir <dir>] [--guard-paths-file <f>] \
//     [--summary-file <md>] [--type-batch] -- <request.json>...
//
// With --type-batch, plain direct type judgments (DIRECT_JUDGMENT without registryChanges, default registrar only) run in
// THIS process through a TypeBatch (archive/tools/meta-foundation/register-type-batch.mjs): the 75 MB metadata, the identity map
// and the registry tables are read once and question_metadata.json is written once, instead of once per request (about nine
// seconds each). The files written, the receipts, the refusals and their messages are the same as with one process per request.
// Any other request first gets the metadata flushed to disk and runs in its own registrar process as below.
//
// Every request is registered by its own registrar invocation. A request that the registrar
// refuses (stale `before`, drifted evidence, ...) is fail-closed for THAT request only: the
// registrar validates before it writes, so the working tree is untouched, and this script
// proves that with a before/after status fingerprint of the registration paths. The refused
// request is moved from the inbox to the rejected dir together with a deterministic
// `<name>.rejection.json` record, so it is tracked, visible, and no longer blocks (or re-runs
// with) the remaining requests. The other requests are applied normally, in sorted order.
//
//   node tools/ci/register-reviewed-meta-requests.mjs --reject <request.json> --error <text> [--stage <name>]
//     records an already-applied request as rejected (used when a later shared check, e.g. the consumer
//     projection verification, refuses it) and needs the caller to reset the tree with:
//   node tools/ci/register-reviewed-meta-requests.mjs --reset-derived
//     restores every registration path except the inbox/rejected dirs to HEAD (git checkout + clean).
//
// Exit codes: 0 = pass finished (rejections are reported, not fatal); 1 = usage error;
// 2 = a refused request left the working tree changed (isolation cannot be proven) - fatal.
// Nothing is committed or pushed here. Run it from the repository root (or pass --root).
import crypto from "node:crypto";
import { hasShards, assembleMetadataFile } from "../../archive/tools/meta-foundation/question-metadata-format.mjs";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { verifyStudentAccess } from '../../archive/tools/meta-foundation/verify-meta-pipeline-student-access.mjs';
import { AUDIT_PRESERVATION_SCHEMA, AUDIT_SOURCE_PRESERVATION_SCHEMA, DIFFICULTY_REQUEST_SCHEMA, auditPreservationDependency,
  basicPreservationDescriptor, difficultyBeforeBindings, nativeRegistryDependencyDescriptor,
  nativeRegistryDependencies, orderNativeRequests, attachNativeRegistryVersionDependencies } from './archive-pr-native-preview.mjs';

class PendingSupplementConflict extends Error {}

export function acceptPendingSupplement(opt, requestAbs, error) {
  const bytes=fs.readFileSync(requestAbs),doc=JSON.parse(bytes.toString('utf8'));
  if(doc.approval?.type!=='META_PIPELINE_AUDIT')return null;
  // Preserving an existing verified audit is not a new provisional approval.
  // A failed preservation must retain ordinary fail-closed rejection semantics.
  if(doc.approval.sourceRebind?.schemaVersion===AUDIT_PRESERVATION_SCHEMA
      ||doc.approval.sourceRebind?.schemaVersion===AUDIT_SOURCE_PRESERVATION_SCHEMA
      ||doc.approval.sourceRebind?.difficultyRequestRef!==undefined)return null;
  const access=verifyStudentAccess(opt.root,doc);
  const dir=path.join(opt.root,'.archive-meta-register/pending-supplement');
  const name=path.basename(requestAbs),target=path.join(dir,name);
  if(fs.existsSync(target)&&!fs.readFileSync(target).equals(bytes))throw new PendingSupplementConflict('pending supplement request conflict: '+name);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(target,bytes);
  const receipt={schemaVersion:'archive-meta-provisional-approval-v1',request:name,requestSha256:sha256(bytes),
    examUid:doc.examUid,sourceArchiveFile:doc.sourceArchiveFile,metadataApprovalStatus:'USER_APPROVED_PENDING_SUPPLEMENT',
    metadataVerificationStatus:'NOT_VERIFIED',canonicalProjectionStatus:'NOT_APPLIED',
    releaseStatus:access.status==='PASS'?'APPROVED':'STUDENT_ACCESS_REPAIR_REQUIRED',studentAccess:access,
    supplements:[{stage:'registrar',error}],policy:'Student access first; unverified metadata is user-approved for subsequent supplementation.'};
  fs.writeFileSync(path.join(dir,name.replace(/\.json$/,'.receipt.json')),jsonText(receipt));
  fs.rmSync(requestAbs);
  return receipt;
}

export const REJECTION_SCHEMA = "archive-reviewed-meta-register-rejection-v1";
const DEFAULT_REGISTRAR = "archive/tools/meta-foundation/register-reviewed-exam-meta-source.mjs";
const DEFAULT_REJECTED_DIR = ".archive-meta-register/rejected";
const DEFAULT_GUARD_PATHS = "tools/ci/archive-meta-register-commit.paths";

export function difficultyWriteConflicts(doc, metadata) {
  if(doc.approval?.type!=='META_PIPELINE_AUDIT')return [];
  const rows=new Map((metadata.records||[]).map(r=>[r.questionUid,r]));
  return (doc.items||[]).flatMap(item=>['difficultyBucket','difficultyConfidence','difficultyBoundaryFlag','legacyLevelCompatibility','level']
    .filter(field=>Object.hasOwn(item.after||{},field)&&JSON.stringify(item.after[field]??null)!==JSON.stringify(rows.get(item.questionUid)?.[field]??null))
    .map(field=>`${item.questionUid}.${field}`));
}

function parseArgs(argv) {
  const opt = { root: process.cwd(), registrar: DEFAULT_REGISTRAR, rejectedDir: DEFAULT_REJECTED_DIR, guardPathsFile: DEFAULT_GUARD_PATHS,
    appliedFile: "", rejectedFile: "", summaryFile: "", reject: "", error: "", stage: "registrar", resetDerived: false, requests: [] };
  const names = { "--root": "root", "--registrar": "registrar", "--rejected-dir": "rejectedDir", "--guard-paths-file": "guardPathsFile",
    "--applied-file": "appliedFile", "--rejected-file": "rejectedFile", "--summary-file": "summaryFile", "--pending-file": "pendingFile",
    "--reject": "reject", "--error": "error", "--stage": "stage" };
  let i = 0;
  for (; i < argv.length && argv[i] !== "--"; i += 2) {
    if (argv[i] === "--reset-derived") { opt.resetDerived = true; i -= 1; continue; }
    if (argv[i] === "--type-batch") { opt.typeBatch = true; i -= 1; continue; }
    const key = names[argv[i]];
    if (!key || argv[i + 1] === undefined) throw new Error(`unknown or valueless argument: ${argv[i]}`);
    opt[key] = argv[i + 1];
  }
  opt.requests = argv.slice(i + 1);
  opt.root = path.resolve(opt.root);
  return opt;
}

const posix = p => p.split(path.sep).join("/");
const sha256 = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
const jsonText = value => JSON.stringify(value, null, 2) + "\n";

// The same exact dependency validator/order is used by PR preview and its
// projection/shadow replay. Main supplies the current immutable source bytes;
// ordinary unrelated request order and per-request refusal handling are kept.
export function orderedRequestPaths(opt, { onDependencyError } = {}) {
  return orderedRequestPathsForHead(opt, { onDependencyError }, {});
}

// One private HEAD context is shared by ordering and the prewrite dependency
// graph. Taxonomy-free batches retain their existing no-extra-Git-read path.
function attachMainRegistryVersionDependencies(opt, descriptors, context) {
  if(!descriptors.some(row=>row.registryDependency?.geometryPackProvider))return descriptors;
  if(context.headSha===undefined) {
    const head=spawnSync('git',['rev-parse','HEAD'],{cwd:opt.root,encoding:'utf8',stdio:['ignore','pipe','pipe']});
    if(head.status!==0)throw Error('REGISTRY_VERSION_CONTEXT');
    context.headSha=head.stdout.trim();
  }
  return attachNativeRegistryVersionDependencies({root:opt.root,headSha:context.headSha,requests:descriptors});
}

function orderedRequestPathsForHead(opt, { onDependencyError } = {}, registryContext) {
  if(onDependencyError) {
    const auditArgs=opt.requests.filter(requestArg=>{
      const absolute=path.resolve(opt.root,requestArg);if(!fs.existsSync(absolute))return false;
      try {const doc=JSON.parse(fs.readFileSync(absolute,'utf8')),spec=doc.approval?.sourceRebind;
        return spec?.schemaVersion===AUDIT_PRESERVATION_SCHEMA||spec?.difficultyRequestRef!==undefined
          ||doc.schemaVersion==='archive-basic-scope-rebind-request-v1'&&doc.approval?.sourceReview!==undefined;
      }catch(error){if(error instanceof SyntaxError)return false;throw error;}
    });
    const rejected=[];
    for(const requestArg of auditArgs) {
      try {orderedRequestPathsForHead({...opt,requests:opt.requests.filter(p=>p===requestArg||!auditArgs.includes(p))},{},registryContext);}
      catch(error) {rejected.push(requestArg);onDependencyError(posix(path.relative(opt.root,path.resolve(opt.root,requestArg))),error);}
    }
    // Invalid declarations have no executable dependency edge. They are rejected
    // without invoking a registrar; unrelated requests retain their normal order.
    return [...rejected,...orderedRequestPathsForHead({...opt,requests:opt.requests.filter(p=>!rejected.includes(p))},{},registryContext)];
  }
  const descriptors=opt.requests.map(requestArg=>{
    const absolute=path.resolve(opt.root,requestArg),rel=posix(path.relative(opt.root,absolute));
    let bytes,doc;
    if(fs.existsSync(absolute)) {
      bytes=fs.readFileSync(absolute);
      try {doc=JSON.parse(bytes.toString('utf8'));}catch(error){if(!(error instanceof SyntaxError))throw error;}
    }
    const sourceRebind=doc?auditPreservationDependency(doc,rel):undefined;
    const basicPreservation=doc?basicPreservationDescriptor(doc):undefined;
    const registryDependency=doc?nativeRegistryDependencyDescriptor(doc):undefined;
    return {path:rel,requestArg,sha256:bytes?sha256(bytes):undefined,doc,sourceRebind,
      ...(registryDependency?{registryDependency}:{}),
      ...(sourceRebind?{kind:'native-approval-preservation'}:{}),
      ...(basicPreservation?{basicPreservation,kind:basicPreservation.newBasicParent?'basic-parent-registration':'basic-approval-preservation'}:{}),
      ...(doc?.schemaVersion===DIFFICULTY_REQUEST_SCHEMA&&doc.gemini?.schemaVersion==='v1'
        &&doc.reviewedCorrection?.schemaVersion==='archive-difficulty5-reviewed-correction-v1'
        ?{kind:'difficulty5-ratings',difficultyBeforeBindings:difficultyBeforeBindings(doc),
          selectedItems:(doc.gemini.items||[]).map(i=>({questionUid:i.questionUid,sourceOrdinal:i.ordinal}))}:{}),
      ...(doc?.scope!==undefined?{scope:doc.scope}:{}),
      ...(doc?.registrationMode!==undefined?{registrationMode:doc.registrationMode}:{} )};
  });
  if(!descriptors.some(r=>r.sourceRebind||r.basicPreservation||r.registryDependency))return [...opt.requests];
  const bound=new Set(descriptors.filter(r=>r.sourceRebind).flatMap(r=>[r.path,r.sourceRebind.difficultyRequestRef?.path]));
  const basicUids=new Set(descriptors.flatMap(r=>(r.basicPreservation?.bindings||[]).map(b=>b.questionUid)));
  for(const row of descriptors)if(row.basicPreservation||(row.difficultyBeforeBindings||[]).some(b=>basicUids.has(b.questionUid)))bound.add(row.path);
  for(const row of descriptors.filter(r=>bound.has(r.path))) {
    const payload=row.kind==='difficulty5-ratings'?row.doc.gemini:row.doc;
    const rel=`archive/exams/${payload?.sourceArchiveFile||''}`;
    if(/[\\\r\n\0]/.test(rel)||rel.split('/').some(p=>!p||p==='.'||p==='..'))throw Error('AUDIT_DEPENDENCY_SOURCE_PATH');
    let absolute=opt.root;
    for(const component of rel.split('/')) {
      absolute=path.join(absolute,component);
      if(fs.existsSync(absolute)&&fs.lstatSync(absolute).isSymbolicLink())throw Error('AUDIT_DEPENDENCY_SOURCE_SYMLINK');
    }
    const bytes=fs.readFileSync(absolute),blob=crypto.createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
    const expected=row.kind==='difficulty5-ratings'?payload.latestBlobSha:payload.expectedSourceBlobSha1;
    if(blob!==expected)throw Error('AUDIT_DEPENDENCY_SOURCE_NOT_FIXED');
    row.source={path:rel,blobSha1:blob,sha256:sha256(bytes)};
    // The shared order gate checks a selected audit against its whole-source
    // difficulty input. Supply the same actual bank denominator and exact UID
    // scope as PR/main previews; selected item count is never the denominator.
    let bank;
    try {
      const context={window:{},console:{log(){},warn(){},error(){}}};
      vm.runInNewContext(bytes.toString('utf8'),context,{timeout:5000});
      bank=context.window.questionBank||context.window.questions||context.window.examData?.questions;
    } catch { throw Error('AUDIT_DEPENDENCY_SOURCE_BANK_INVALID'); }
    if(!Array.isArray(bank)||!bank.length)throw Error('AUDIT_DEPENDENCY_SOURCE_DENOMINATOR');
    row.sourceQuestionCount=bank.length;
    row.selectedItems=(payload.items||[]).map(item=>({questionUid:item.questionUid,
      sourceOrdinal:row.kind==='difficulty5-ratings'?item.ordinal:item.sourceOrdinal}));
    row.questionCount=row.selectedItems.length;
    if(row.kind!=='difficulty5-ratings'&&payload.expectedQuestionCount!==bank.length)
      throw Error('AUDIT_DEPENDENCY_SOURCE_DENOMINATOR');
  }
  attachMainRegistryVersionDependencies(opt,descriptors,registryContext);
  return orderNativeRequests(descriptors).map(row=>row.requestArg);
}

// The registrar reports failures as `Error: <message>` after a stack excerpt; keep that one line.
export function summarizeFailure(stderr, stdout = "") {
  const lines = `${stderr}\n${stdout}`.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const hit = [...lines].reverse().find(l => /^(?:[A-Za-z]*Error|Uncaught [A-Za-z]*Error):\s/.test(l));
  return (hit || lines[lines.length - 1] || "registrar exited without a message").slice(0, 600);
}

// Registration paths minus the inbox/rejected dirs (those are moved by this script itself; every other
// registration path must stay untouched by a refused request and is what --reset-derived restores).
function derivedGuardPaths(opt) {
  const root = opt.root, rejectedDirAbs = path.resolve(root, opt.rejectedDir);
  const guardSpecs = fs.existsSync(path.resolve(root, opt.guardPathsFile))
    ? fs.readFileSync(path.resolve(root, opt.guardPathsFile), "utf8").split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith("#")) : [];
  const skip = [".archive-meta-register/inbox", ".archive-meta-register/pending-supplement", posix(path.relative(root, rejectedDirAbs))];
  return guardSpecs.filter(s => !skip.some(k => s.replace(/\/+$/, "") === k));
}

export function resetDerived(opt) {
  const git = args => spawnSync("git", args, { cwd: opt.root, encoding: "utf8", maxBuffer: 1 << 28 });
  for (const spec of derivedGuardPaths(opt)) {
    const co = git(["checkout", "--", spec]);
    // A spec with nothing tracked (e.g. a directory that only exists after a registration) is not an error.
    if (co.status !== 0 && !/did not match any file/.test(co.stderr)) throw new Error(`reset failed for ${spec}: ${co.stderr.trim()}`);
    const clean = git(["clean", "-fdq", "--", spec]);
    if (clean.status !== 0) throw new Error(`clean failed for ${spec}: ${clean.stderr.trim()}`);
  }
  // The assembled question_metadata.json is ignored by git, so the restore above did not touch it: rebuild it from the restored shards.
  if (hasShards(opt.root)) assembleMetadataFile(opt.root);
}

// Moves a request out of the inbox into the rejected dir and writes its deterministic rejection record.
export function recordRejection(opt, requestAbs, { error, exitCode = null, stage = "registrar" }, { log = console.log } = {}) {
  const rejectedDirAbs = path.resolve(opt.root, opt.rejectedDir), name = path.basename(requestAbs);
  const rel = posix(path.relative(opt.root, requestAbs));
  const bytes = fs.readFileSync(requestAbs);
  fs.mkdirSync(rejectedDirAbs, { recursive: true });
  fs.writeFileSync(path.join(rejectedDirAbs, name), bytes);
  fs.rmSync(requestAbs, { force: true });
  fs.writeFileSync(path.join(rejectedDirAbs, name.replace(/\.json$/, ".rejection.json")), jsonText({
    schemaVersion: REJECTION_SCHEMA, request: name, requestSha256: sha256(bytes), stage, error, registrarExitCode: exitCode,
    next: "Registration was refused for this request only (fail-closed, nothing was applied). The meta owner must regenerate the request against the current metadata and submit it again as a new .archive-meta-register/inbox/*.json (git mv it back once the cause is fixed)."
  }));
  log(`[register] REJECTED (${stage}) ${rel}: ${error}`);
  // Workflow annotation: visible on the run page even though the run itself stays green (see archive-pages-release.yml).
  if (process.env.GITHUB_ACTIONS) console.log(`::error title=Reviewed meta request rejected (${stage})::${name}: ${error.replace(/[\r\n%]/g, " ")}`);
}

function settleRequestRefusal(opt, requestAbs, refusal, { log, allowSupplement = true } = {}) {
  let { error } = refusal;
  try {
    const pending = allowSupplement && acceptPendingSupplement(opt, requestAbs, error);
    if (pending) return { pending };
  } catch (cause) {
    // A same-name submission can be rejected without changing the earlier pending request or its receipt.
    if (cause instanceof PendingSupplementConflict) error = `${cause.message}; ${error}`.slice(0, 600);
    else if (!(cause instanceof SyntaxError)) throw cause;
  }
  recordRejection(opt, requestAbs, { ...refusal, error }, { log });
  return { error };
}

// The parsed request when it is a plain direct type judgment (see isTypeBatchRequest), else null.
function typeBatchDocument(runtime, requestAbs) {
  try {
    const doc = JSON.parse(fs.readFileSync(requestAbs, "utf8"));
    return runtime.isTypeBatchRequest(doc) ? doc : null;
  } catch (error) { if (error instanceof SyntaxError) return null; throw error; }
}

// Runs one request in this process and answers like the registrar process would: status 0, or status 1 with the error text
// on stderr (summarizeFailure keeps the one `Error: <message>` line of it, as for a crashed registrar).
function runTypeBatchRequest(runtime, batch, root, request) {
  try {
    runtime.registerReviewedExamV2({ root, request, write: true, typeBatch: batch });
    return { status: 0, stderr: "", stdout: "" };
  } catch (error) {
    return { status: 1, stderr: String(error?.stack || error), stdout: "" };
  }
}

// The registrar module is heavy, so it is only imported when --type-batch asks for it (registerRequests itself stays synchronous).
export async function loadTypeBatchRuntime() {
  const { registerReviewedExamV2 } = await import("../../archive/tools/meta-foundation/reviewed-exam-registration-v2.mjs");
  const { createTypeBatch, isTypeBatchRequest } = await import("../../archive/tools/meta-foundation/register-type-batch.mjs");
  return { registerReviewedExamV2, createTypeBatch, isTypeBatchRequest };
}

export function registerRequests(opt, { log = console.log } = {}) {
  const root = opt.root;
  const rejectedDirAbs = path.resolve(root, opt.rejectedDir);
  const registrar = path.resolve(root, opt.registrar);
  const guard = derivedGuardPaths(opt);
  const fingerprint = () => {
    if (!guard.length) return "NO_GUARD";
    const r = spawnSync("git", ["status", "--porcelain=v1", "-z", "--untracked-files=all", "--", ...guard], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
    if (r.status !== 0) return "GIT_STATUS_FAILED";
    const h = crypto.createHash("sha1");
    for (const entry of r.stdout.split("\0").filter(Boolean)) {
      h.update(entry);
      const st = fs.statSync(path.join(root, entry.slice(3)), { throwIfNoEntry: false });
      h.update(st ? `|${st.size}|${st.mtimeMs}` : "|gone");
    }
    return h.digest("hex");
  };

  const applied = [], rejected = [], pendingSupplement = [];
  let dirtied = null;
  // Only with the default registrar: a caller-chosen registrar script is always its own process.
  const batch = opt.typeBatchRuntime && registrar === path.resolve(root, DEFAULT_REGISTRAR) ? opt.typeBatchRuntime.createTypeBatch(root) : null;
  const dependencyErrors=new Map(),registryContext={};
  const requestOrder=orderedRequestPathsForHead(opt,{onDependencyError:(rel,error)=>dependencyErrors.set(rel,error.message)},registryContext);
  // Keep the selected basic owners before a failed request is moved away.
  // A dependent D5 request must not execute after its rebind was refused.
  const basicOwners=new Map(),registryRequests=[];
  for(const arg of requestOrder){
    const absolute=path.resolve(root,arg);if(!fs.existsSync(absolute))continue;
    try{const doc=JSON.parse(fs.readFileSync(absolute,'utf8'));
      registryRequests.push({path:posix(path.relative(root,absolute)),registryDependency:nativeRegistryDependencyDescriptor(doc)});
      if(doc.schemaVersion==='archive-basic-scope-rebind-request-v1'&&doc.approval?.sourceReview!==undefined)
        for(const item of doc.items||[])basicOwners.set(item.questionUid,posix(path.relative(root,absolute)));
    }catch(error){if(!(error instanceof SyntaxError))throw error;}
  }
  attachMainRegistryVersionDependencies(opt,registryRequests,registryContext);
  const registryDependencies=nativeRegistryDependencies(registryRequests);
  // The batch's metadata is written even when something in the loop throws: a request already applied has its receipt on disk, and a
  // refused or crashed in-process request has already had its rows put back (register-type-batch.mjs begin()/undo), so what is flushed
  // is exactly the applied requests - never a receipt without its metadata.
  try {
  for (const requestArg of requestOrder) {
    const requestAbs = path.resolve(root, requestArg), rel = posix(path.relative(root, requestAbs)), name = path.basename(requestAbs);
    if (!fs.existsSync(requestAbs)) { rejected.push({ request: rel, name, error: "request file not found", exitCode: null }); continue; }
    // Anything but a plain type judgment reads (or writes) the metadata on disk: bring it up to date before the fingerprint is taken.
    const typeDoc = batch ? typeBatchDocument(opt.typeBatchRuntime, requestAbs) : null;
    if (batch && !typeDoc) { batch.flush(); batch.drop(); }
    const before = fingerprint();
    let conflicts=[],dependencyError=dependencyErrors.has(rel)?'Error: '+dependencyErrors.get(rel):'';
    const metadataFile=path.join(root,'archive/data/question_metadata.json');
    try {
      const doc=JSON.parse(fs.readFileSync(requestAbs,'utf8'));
      if(doc.approval?.type==='META_PIPELINE_AUDIT'&&fs.existsSync(metadataFile))conflicts=difficultyWriteConflicts(doc,JSON.parse(fs.readFileSync(metadataFile,'utf8')));
      if(!dependencyError&&doc.approval?.sourceRebind?.schemaVersion===AUDIT_PRESERVATION_SCHEMA
          &&!applied.some(row=>row.request===doc.approval.sourceRebind.difficultyRequestRef.path))
        dependencyError='Error: AUDIT_DEPENDENCY_NOT_APPLIED: '+doc.approval.sourceRebind.difficultyRequestRef.path;
      if(!dependencyError&&doc.schemaVersion===DIFFICULTY_REQUEST_SCHEMA){
        const missing=(doc.gemini?.items||[]).map(item=>basicOwners.get(item.questionUid)).find(owner=>owner&&!applied.some(row=>row.request===owner));
        if(missing)dependencyError='Error: BASIC_DEPENDENCY_NOT_APPLIED: '+missing;
      }
      if(!dependencyError){
        const missing=[...(registryDependencies.get(rel)||[])].find(provider=>!applied.some(row=>row.request===provider));
        if(missing)dependencyError='Error: REGISTRY_DEPENDENCY_NOT_APPLIED: '+missing;
      }
    } catch(error){if(!(error instanceof SyntaxError))throw error;}
    const run = dependencyError ? {status:1,stderr:dependencyError,stdout:''}
      : conflicts.length ? {status:1,stderr:'Error: PRESERVE_CURRENT_DIFFICULTY: '+conflicts.join(', '),stdout:''}
      : typeDoc ? runTypeBatchRequest(opt.typeBatchRuntime, batch, root, typeDoc)
      : spawnSync(process.execPath, [registrar, "--request", rel, "--write"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
    if (run.status === 0) {
      applied.push({ request: rel, name });
      // A fixed re-submission supersedes any earlier rejection record of the same file name.
      for (const stale of [name, name.replace(/\.json$/, ".rejection.json")]) fs.rmSync(path.join(rejectedDirAbs, stale), { force: true });
      log(`[register] APPLIED ${rel}`);
      continue;
    }
    const error = summarizeFailure(run.stderr || "", run.stdout || "");
    if (fingerprint() !== before) { dirtied = { request: rel, error }; rejected.push({ request: rel, name, error, exitCode: run.status, treeChanged: true }); break; }
    const outcome = settleRequestRefusal(opt, requestAbs, { error, exitCode: run.status }, {
      log, allowSupplement: !dependencyError.includes('REGISTRY_DEPENDENCY_NOT_APPLIED:'),
    });
    const { pending } = outcome;
    if(pending){pendingSupplement.push(pending);log(`[register] USER_APPROVED_PENDING_SUPPLEMENT ${name}: ${error}`);continue;}
    rejected.push({ request: rel, name, error: outcome.error, exitCode: run.status });
  }
  } finally { batch?.flush(); }
  return { applied, rejected, pendingSupplement, dirtied };
}

export function renderSummary(result, { total }) {
  const lines = ["### Reviewed meta registration (per-request isolation)", "",
    `- requests: ${total}, applied: **${result.applied.length}**, rejected: **${result.rejected.length}**${result.dirtied ? " (ISOLATION BROKEN, run aborted)" : ""}`];
  for (const a of result.applied) lines.push(`- APPLIED \`${a.name}\``);
  for(const p of result.pendingSupplement||[])lines.push(`- ${p.metadataApprovalStatus} \`${p.request}\`: release=${p.releaseStatus}; metadata verification=NOT_VERIFIED; ${p.supplements[0].error.replace(/\|/g,'/')}`);
  if (result.rejected.length) {
    lines.push("", "Rejected requests are fail-closed (nothing from them was applied) and were moved to `.archive-meta-register/rejected/` with a `*.rejection.json` record; the meta owner must resubmit them.", "",
      "| request | error |", "| --- | --- |");
    for (const r of result.rejected) lines.push(`| \`${r.name}\` | ${r.error.replace(/\|/g, "\\|")} |`);
  }
  return lines.join("\n") + "\n";
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let opt;
  try { opt = parseArgs(process.argv.slice(2)); } catch (error) { console.error(`usage error: ${error.message}`); process.exit(1); }
  if (opt.resetDerived) { resetDerived(opt); console.log("[register] derived registration paths restored to HEAD"); process.exit(0); }
  if (opt.reject) {
    if (!opt.error) { console.error("usage error: --reject needs --error"); process.exit(1); }
    const { pending, error } = settleRequestRefusal(opt, path.resolve(opt.root, opt.reject), { error: opt.error.slice(0, 600), stage: opt.stage });
    if(pending){
      if(opt.pendingFile)fs.writeFileSync(opt.pendingFile,`.archive-meta-register/pending-supplement/${pending.request}\n`);
      if(opt.summaryFile)fs.appendFileSync(opt.summaryFile,`\n- USER_APPROVED_PENDING_SUPPLEMENT ${pending.request}: ${pending.releaseStatus}\n`);
      process.exit(0);
    }
    if(opt.pendingFile)fs.writeFileSync(opt.pendingFile,'');
    if (opt.summaryFile) fs.appendFileSync(opt.summaryFile, `\n- REJECTED (${opt.stage}) \`${path.basename(opt.reject)}\`: ${error.replace(/\|/g, "\\|")}\n`);
    process.exit(0);
  }
  if (!opt.appliedFile || !opt.rejectedFile) { console.error("usage error: --applied-file and --rejected-file are required"); process.exit(1); }
  // Load the heavy registrar only when some request is a direct type judgment (the exact test is isTypeBatchRequest, per request).
  const mentionsTypeJudgment = requestArg => { try { return JSON.parse(fs.readFileSync(path.resolve(opt.root, requestArg), "utf8")).approval?.type === "DIRECT_JUDGMENT"; } catch { return false; } };
  if (opt.typeBatch && opt.requests.some(mentionsTypeJudgment)) opt.typeBatchRuntime = await loadTypeBatchRuntime();
  const result = registerRequests(opt);
  const list = items => items.map(i => i.request).join("\n") + (items.length ? "\n" : "");
  fs.writeFileSync(opt.appliedFile, list(result.applied));
  fs.writeFileSync(opt.rejectedFile, list(result.rejected));
  if(opt.pendingFile)fs.writeFileSync(opt.pendingFile,(result.pendingSupplement||[]).map(p=>`.archive-meta-register/pending-supplement/${p.request}`).join('\n'));
  const summary = renderSummary(result, { total: opt.requests.length });
  console.log(summary);
  if (opt.summaryFile) fs.appendFileSync(opt.summaryFile, "\n" + summary);
  if (result.dirtied) {
    console.error(`FATAL: a refused request changed the working tree, so per-request isolation cannot be proven: ${result.dirtied.request}: ${result.dirtied.error}`);
    process.exit(2);
  }
}
