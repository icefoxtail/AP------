#!/usr/bin/env node
import { BOUNDED_RENDERER_UI_INPUTS } from '../4slot/bounded-renderer-ui-inputs.mjs';
import { sourceQualityHoldDependencyPaths } from '../../archive/tools/source-quality-holds.mjs';
import { inferRegistrationMode, REGISTRATION_MODE_ENV } from '../../archive/tools/meta-foundation/registration-mode.mjs';
import { canonicalParentRetryRequests, canonicalParentRetryDependencies, inspectCanonicalParentRetry } from '../../archive/tools/meta-foundation/canonical-parent-retry.mjs';
import { hasShards, assembleMetadataFile } from '../../archive/tools/meta-foundation/question-metadata-format.mjs';
import { configuredUidEnrollmentSources } from '../../archive/tools/intelligence/question-uid-backfill-evidence.mjs';
// One preparation transaction for the existing registration producers. This script never commits or pushes.
// Each successful lane stages its allowlisted output. Native `git diff`/reset guards then see that index as
// their baseline; a single final push helper commits the consistent result, requests and cursors together.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {checkStagedRegistrationWhitespace} from './archive-registration-whitespace.mjs';
import {compilePatterns} from './archive-registration-path-patterns.mjs';
import {planMetadataRegistration, planSourceRegistration} from './archive-registration-source-scope.mjs';
import {LEAF_INDEX, readLeafIndex, retireRegisteredLeaves} from '../../archive/tools/archive2-registration-source-leaves.mjs';
import svgSource from '../../archive/tools/collect-svg-accessibility-source-index.cjs';
import {readGeneratedApprovalManifest} from '../../archive/tools/generated-meta/active-generated-approval-source.mjs';
import assessmentPacks from './refresh-archive-assessment-packs.cjs';

export const VERSION = 'archive-registration-writer-v1';
export const STATE = '.archive-meta-register/auto/writer-state.json';
export { compilePatterns, inferRegistrationMode };
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const json = v => JSON.stringify(v, null, 2) + '\n';
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const unique = rows => [...new Set(rows)];
const splitZ = value => value.split('\0').filter(Boolean);
const git = (root, ...args) => execFileSync('git', args, {cwd:root, encoding:'utf8', maxBuffer:256*1024*1024, stdio:['ignore','pipe','pipe']});
const read = (root, rel, fallback) => fs.existsSync(path.join(root, rel)) ? JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8')) : fallback;
const specs = (root, rel) => fs.readFileSync(path.join(root, rel), 'utf8').split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith('#'));

// Reference implementation for tests on the actual archive index.
export function matchesReference(file, patterns) {
  return patterns.some(pattern => pattern.endsWith('/') ? file.startsWith(pattern)
    : new RegExp('^' + pattern.split('*').map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('.*') + '$').test(file));
}
const compiledByList=new WeakMap();
export function matches(file, patterns) {
  let hit=compiledByList.get(patterns);
  // A list edited in place after compiling (same array, other content) must not reuse the old matcher.
  if(!hit||hit.length!==patterns.length||hit.first!==patterns[0]||hit.last!==patterns[patterns.length-1]) {
    hit={length:patterns.length,first:patterns[0],last:patterns[patterns.length-1],test:compilePatterns(patterns)};
    compiledByList.set(patterns,hit);
  }
  return hit.test(file);
}

export function indexRows(root) {
  return splitZ(git(root, 'ls-files', '--stage', '-z')).map(row => {
    const m=/^(\d+) ([a-f0-9]{40}) (\d)\t([\s\S]+)$/.exec(row);
    if(!m||m[3]!=='0')throw Error('UNMERGED_OR_INVALID_INDEX');
    return {path:m[4], mode:m[1], blob:m[2]};
  });
}
// The SVG authoring engine is most of archive/tools (3,184 of 4,363 files) and no registration producer imports it, yet every edit
// to it re-ran the whole registration (12-14 minutes). A test computes the producers' import chains and fails if one reaches it.
export const CODE_TREE='archive/tools/';
const PATH_PATTERN_TOOL='tools/ci/archive-registration-path-patterns.mjs';
const SCOPED_SOURCE_TOOL='tools/ci/archive-registration-refresh-sources.mjs';
const SCOPED_METADATA_TOOL='tools/ci/archive-registration-refresh-metadata.mjs';
const SOURCE_SCOPE_ENV='ARCHIVE_REGISTRATION_SOURCE_SCOPE';
const METADATA_SCOPE_ENV='ARCHIVE_REGISTRATION_METADATA_SCOPE';
const SHARED_PROOF_ENV='ARCHIVE_REGISTRATION_SHARED_VERIFIED';
const QUESTION_INDEX_REPORT='archive/question-index-report.md';
// Trees under archive/tools that no registration lane runs or imports (the SVG authoring engine, audit and import harnesses, pilots).
// An edit there changes no registration result. The test computes every lane's script closure and fails if one reaches an excluded tree.
export const EXCLUDED_CODE_DIRS=['archive/tools/pipeline-core/tests/','archive/tools/geometry-equation/','archive/tools/logic-visual-audit/','archive/tools/past-exam-pipeline/',
  'archive/tools/function-family/','archive/tools/similar-import/','archive/tools/high1-svg-audit/','archive/tools/js-bank-cleanup/','archive/tools/r2e/',
  'archive/tools/aistudio-similar/','archive/tools/tag-enrichment/','archive/tools/assessment-mock/','archive/tools/scan_dynamic_intake_v1/',
  'archive/tools/completion/','archive/tools/meta-os/','archive/tools/set-visual-pilot/'];
// Tools only the student-index lane runs, and tools only the generated lane runs: the other lanes ignore edits to them.
const SVG_ACCESSIBILITY_TOOLS=['archive/tools/build-svg-accessibility-index.cjs','archive/tools/svg-quality-report.cjs',
  'archive/tools/svg-language-contract.cjs','archive/tools/collect-svg-accessibility-source-index.cjs','archive/tools/uid-solution-image-roster.cjs'];
const EXTENSION_KEY_TOOLS=['archive/tools/build-archive2-extension-keys.mjs','archive/tools/archive2-extension-key-extract.cjs'];
export const STUDENT_INDEX_ONLY_TOOLS=[...SVG_ACCESSIBILITY_TOOLS,...EXTENSION_KEY_TOOLS];
export const GENERATED_ONLY_TOOLS=['archive/tools/generated-meta/','archive/tools/sealed-crosswalk-digests.cjs','archive/tools/generated-meta-retention-gate.cjs'];
export const LANE_EXCLUDED_INPUTS={reviewed:[...STUDENT_INDEX_ONLY_TOOLS,...GENERATED_ONLY_TOOLS],semantic:[...STUDENT_INDEX_ONLY_TOOLS,...GENERATED_ONLY_TOOLS],
  shared:[...STUDENT_INDEX_ONLY_TOOLS,...GENERATED_ONLY_TOOLS],generated:STUDENT_INDEX_ONLY_TOOLS};
export function fingerprint(rows, patterns, exclude) {
  const hit=compilePatterns(patterns),skip=exclude?.length?compilePatterns(exclude):null;
  return sha(rows.filter(r=>r.path!==STATE&&hit(r.path)&&!(skip&&skip(r.path))).sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0)
    .map(r=>`${r.path}\0${r.mode}\0${r.blob}\n`).join(''));
}
export const inputFingerprint=(rows,lane)=>sha(json({patterns:lane.inputs,...(lane.excludeInputs?.length?{exclude:lane.excludeInputs}:{}),
  parameters:lane.parameters||{},files:fingerprint(rows,lane.inputs,lane.excludeInputs)}));
function sourceOnlyLaneDelta(lane,rows,cached,sourceEdits,previousOutputRows=rows) {
  if(cached?.enabled!==true||!sourceEdits?.length||fingerprint(previousOutputRows,lane.outputs)!==cached.outputDigest)return false;
  const priorBlobs=new Map(sourceEdits.map(edit=>['archive/exams/'+edit.sourceFile,edit.beforeBlob]));
  const priorRows=rows.map(row=>priorBlobs.has(row.path)?{...row,blob:priorBlobs.get(row.path)}:row);
  return inputFingerprint(priorRows,lane)===cached.inputDigest;
}
function retainSvgIndex(root,sourceEdits) {
  const priorBlobs=new Map(sourceEdits.map(edit=>['archive/exams/'+edit.sourceFile,edit.beforeBlob]));
  for(const file of priorBlobs.keys()) {
    const before=git(root,'cat-file','blob',priorBlobs.get(file));
    const after=fs.readFileSync(path.join(root,file),'utf8');
    // The published index rows bind asset bytes, roles, and source/question
    // references. The full source-byte roster is a separate build receipt.
    const uses=text=>svgSource.collectQuestionAssetRefsForFile(text,file)
      .map(({sourceExamSha256,sourceExamGitBlobSha,...binding})=>binding);
    if(JSON.stringify(uses(before))!==JSON.stringify(uses(after)))return false;
  }
  return true;
}
function retainGeneratedIndex(root,sourceEdits) {
  // QID9 drafts bind historical blobs and consumer sync resolves existing
  // paths. The active approval producer only reads fresh bytes at its source.
  const active=readGeneratedApprovalManifest(root).originalSourceExam;
  return /^archive\/exams\/original\/.+\.js$/.test(active||'')
    &&!sourceEdits.some(edit=>'archive/exams/'+edit.sourceFile===active);
}
function deferSemanticSourceLeaves(root,lane,rows,state,sharedLane) {
  const cached=state.lanes[lane.id],shared=state.lanes.shared;
  if(cached?.enabled!==true||shared?.enabled!==true||(state.blockedLanes||[]).includes(lane.id)
    ||!sharedLane||!fs.existsSync(path.join(root,LEAF_INDEX))
    ||inputFingerprint(rows,sharedLane)!==shared.inputDigest||fingerprint(rows,sharedLane.outputs)!==shared.outputDigest)return false;
  const index=readLeafIndex(root);
  if(!index.sources.length||!index.sources.every(source=>source.answerSolutionOnly))return false;
  const priorBlobs=new Map(index.sources.map(source=>['archive/exams/'+source.sourceFile,source.baseSourceBlob]));
  if(index.baseQuestionIndexReportBlob)priorBlobs.set(QUESTION_INDEX_REPORT,index.baseQuestionIndexReportBlob);
  const priorRows=rows.map(row=>priorBlobs.has(row.path)?{...row,blob:priorBlobs.get(row.path)}:row);
  // Preserve the semantic lane's previous proof and cursor. Any independent
  // metadata, inbox/consumer, retry or code work takes the normal route.
  return inputFingerprint(priorRows,lane)===cached.inputDigest&&fingerprint(priorRows,lane.outputs)===cached.outputDigest;
}
// Refusal/pending records are named like their request, so .gitignore (for example `*textbook*`) can match them.
// Those two directories alone are listed without the ignore rules; every other ignored file stays unlisted.
const RECORD_DIRS=['.archive-meta-register/rejected/','.archive-meta-register/pending-supplement/'];
const unstaged = root => unique([...splitZ(git(root,'diff','--name-only','--no-renames','-z')),
  ...splitZ(git(root,'ls-files','--others','--exclude-standard','-z')),
  ...splitZ(git(root,'ls-files','--others','-z','--',...RECORD_DIRS))]);
const changed = root => unique([...splitZ(git(root,'diff','HEAD','--name-only','--no-renames','-z')), ...unstaged(root)]);
function stage(root, files) {
  for(let i=0;i<files.length;i+=200)git(root,'--literal-pathspecs','add','-f','--',...files.slice(i,i+200));
}
function guardFiles(files, allowed, label) {
  const bad=files.filter(f=>!matches(f,allowed));
  if(bad.length)throw Error(`UNEXPECTED_${label}_PATHS:${bad.slice(0,15).join(',')}`);
}
// The assembled question metadata is ignored by git, so a restore of the tracked shards does not touch it: rebuild it from the restored shards.
const reassembleMetadata=root=>{ if(hasShards(root))assembleMetadataFile(root); };
function rollbackUnstaged(root, allowed) {
  const files=unstaged(root); guardFiles(files,allowed,'FAILED_LANE');
  const tracked=new Set(indexRows(root).map(r=>r.path));
  for(const file of files) {
    if(tracked.has(file))git(root,'--literal-pathspecs','restore','--worktree','--',file);
    else fs.rmSync(path.join(root,file),{force:true});
  }
  reassembleMetadata(root);
}
function rollbackStaged(root, allowed) {
  const files=changed(root); guardFiles(files,allowed,'SHARED_ROLLBACK');
  // Only this fresh runner's explicitly allowlisted output is restored; raw inputs are never rollback targets.
  const inHead=new Set(splitZ(git(root,'ls-tree','-r','--name-only','-z','HEAD')));
  const inIndex=new Set(indexRows(root).map(r=>r.path));
  for(const file of files) {
    if(inHead.has(file))git(root,'--literal-pathspecs','restore','--source=HEAD','--staged','--worktree','--',file);
    else {
      if(inIndex.has(file))git(root,'--literal-pathspecs','rm','--cached','-f','--',file);
      fs.rmSync(path.join(root,file),{force:true});
    }
  }
  reassembleMetadata(root);
}

// The registration pipeline opens exactly these pictures: the legacy-similar visual-rebind receipts name figures whose bytes
// archive/tools/intelligence/apply-reviewed-legacy-similar-ledgers.mjs hashes against the receipt. Every other picture is never read by it.
// (Held-source pictures come from sourceQualityHoldDependencyPaths.) Read from the committed receipts, so a new receipt widens this by itself.
export function registrationPictureInputs(root) {
  const dir=path.join(root,'archive/data/legacy-similar-visual-rebind');
  if(!fs.existsSync(dir))return [];
  const out=[];
  for(const name of fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort()) {
    let receipt;
    try { receipt=JSON.parse(fs.readFileSync(path.join(dir,name),'utf8')); }
    catch(error) {
      if(!(error instanceof SyntaxError))throw error;
      // The receipt itself remains an input; the native producer checks which UIDs require it.
      continue;
    }
    for(const figure of Array.isArray(receipt?.figures)?receipt.figures:[])
      if(typeof figure?.asset==='string'&&figure.asset.startsWith('assets/'))out.push('archive/'+figure.asset);
  }
  return unique(out);
}
export function nativeLanes(root) {
  const config=read(root,'.archive-meta-register/auto/config.json',{});
  const explicitQuestionUidEnrollments=[...configuredUidEnrollmentSources(config)].sort();
  const priorParentOpen=read(root,STATE,{lanes:{}}).lanes?.semantic?.canonicalParentOpen||[];
  const deferredParentRetries=new Set(priorParentOpen.filter(row=>row.reason==='CANONICAL_PARENT_RETRY:BATCH_REFUSED').map(row=>row.requestSha256));
  const parentRetries=canonicalParentRetryRequests(root).sort((a,b)=>Number(deferredParentRetries.has(a.sha256))-Number(deferredParentRetries.has(b.sha256)));
  const shared=specs(root,'tools/ci/archive-pages-registration.paths');
  const sharedWithoutLeaves=shared.filter(output=>!LEAF_INDEX.startsWith(output));
  const reviewed=specs(root,'tools/ci/archive-meta-register-commit.paths');
  const reviewedScoped=specs(root,'tools/ci/archive-meta-register-trigger-paths.txt').filter(p=>!p.includes('*'));
  const auto=[...sharedWithoutLeaves,'.archive-meta-register/auto/state.json','.archive-meta-register/auto/requests/*.json',
    '.archive-meta-register/auto/receipts/*.json','.archive-meta-register/auto/last-verification.json'];
  const generated=[...sharedWithoutLeaves.filter(output=>output!==QUESTION_INDEX_REPORT),'archive/generated/lite/v1/','archive/data/generated-lite-consumer/v1/',
    'archive/assets/generated-lite/','archive/data/meta-foundation/crosswalks/sealed-digests.v1.json'];
  const fourSlot=['archive/data/item-4slot-index.json','.archive-meta-register/auto/4slot/last-verification.json',
    '.archive-meta-register/auto/4slot/receipts/*.json'];
  const svgAccessibility='archive/data/svg-accessibility-index.js';
  const extensionKeys='archive/data/archive2-extension-keys.json';
  const checkoutAttributes=['.gitattributes','*/.gitattributes'];
  const extensionInputs=['archive/data/meta-foundation/extensions/*.json',
    ...['extension-meta','extension-l3','extension-l4'].flatMap(dir=>[
      'archive/generated/lite/v1/'+dir+'/*.json','archive/generated/lite/v1/*/'+dir+'/*.json',
    ])];
  // Advancing the accessibility coverage base can discard prior unmanifested derived rows. Retain the
  // committed compiler's fixed base, then record that parameter with this lane's byte-bound proof.
  let accessibilityBase=read(root,STATE,{lanes:{}}).lanes?.studentIndexes?.parameters?.accessibilityBase;
  if(!accessibilityBase) {
    const context={};vm.runInNewContext(fs.readFileSync(path.join(root,svgAccessibility),'utf8'),context,{timeout:5000});
    accessibilityBase=context.APSvgAccessibilityIndex?.buildScope?.baseRef;
  }
  if(!/^[a-f0-9]{40}$/.test(accessibilityBase||''))throw Error('ACCESSIBILITY_FIXED_COVERAGE_BASE_REQUIRED');
  const code=['archive/tools/','archive/build_db.py','tools/ci/archive-registration-writer.mjs','tools/ci/archive-registration-build-db.mjs','tools/ci/archive-registration-whitespace.mjs',PATH_PATTERN_TOOL,
    'tools/ci/archive-pages-registration.paths','tools/ci/archive-meta-register-commit.paths',
    'tools/ci/archive-pages-registration-derive.sh','archive/archive2-core.js','archive/archive2-canonical.js',
    'archive/problem-bank-meta.js','archive/question-binding.js','archive/meta-foundation-runtime.js','archive/mixer-selector.js',
    'archive/archive2-source.js','archive/exam-source-reader.js','archive/unit-past-exams-core.js'];
  const registration=[...sourceQualityHoldDependencyPaths(root),'archive/exams/','archive/data/question_identity_map.json','archive/data/question-metadata/v1/',
    'archive/data/meta-foundation/','archive/data/master_tables/','archive/data/r2e-intake/',
    'archive/data/basic-scope-source-links.json','archive/data/basic-scope-parent-groups.json',
    'archive/data/textbook-source-manifest-v1.json','archive/data/basic-scope-parent-links.json',
    'archive/data/archive2-canonical-projection-policy.json',
    'docs/rules/01_CANONICAL/taxonomy/rpm-primary-v1.0/00_POLICY/CANONICAL_MASTER.json'];
  const cmd=(program,...args)=>({program,args});
  // The build-db wrapper already runs parity, catalog and readiness checks on
  // the final shared output, including when it reuses generation.
  const sharedCommands=[{...cmd('bash','tools/ci/archive-pages-registration-derive.sh','materialize'),timeoutMs:35*60_000}];
  const scopedCommands=[{...cmd('node',SCOPED_SOURCE_TOOL),timeoutMs:35*60_000}];
  const sourceLeafCommands=[{...cmd('node',SCOPED_SOURCE_TOOL,'--prepare-leaves'),timeoutMs:35*60_000}];
  const scopedMetadataCommands=[{...cmd('node',SCOPED_METADATA_TOOL),timeoutMs:35*60_000}];
  const lanes=[
    {id:'reviewed',inputs:[...code,...registration,'.archive-meta-register/inbox/',
      'tools/ci/reviewed-meta-register-pass.sh','tools/ci/register-reviewed-meta-requests.mjs',
      'tools/ci/archive-pr-native-preview.mjs',
      'tools/ci/collect-reviewed-consumer-refusals.mjs','tools/ci/verify-reviewed-projection-requests.mjs',
      'tools/ci/archive-meta-register-trigger-paths.txt','tools/ci/verify-registered-consumer-approval.sh',
      'tests/archive-reviewed-exam-registration-v2.test.mjs','tests/archive-reviewed-projection-phase.test.mjs','tests/archive-basic-scope-rebind.test.mjs',
      'tests/archive-difficulty5-register.test.mjs','tests/archive-type-judgment-registration.test.mjs','tests/archive-finalqa-nonpt-register.test.mjs',
      'tests/archive-finalqa-nonpt-real-geumdang.test.mjs'],outputs:reviewed,scopedInputs:reviewedScoped,
      commands:[{...cmd('bash','tools/ci/reviewed-meta-register-pass.sh'),timeoutMs:120*60000}],alwaysFinal:true,
      finalCommands:({env})=>fs.existsSync(path.join(env.RUNNER_TEMP,'archive-meta-register-pass/requests'))
        // Reuse its real checks before commit; its old post-push summary names HEAD as registered,
        // so use this writer's accurate PREPARED summary and the push helper's exact SHA instead.
        ?[{...cmd('bash','tools/ci/verify-registered-consumer-approval.sh'),env:{GITHUB_STEP_SUMMARY:'/dev/null'}}]:[]},
    // digestContinuation: queued backlog (needsContinuation) is drained by digest runs only; a merge run reruns this lane
    // only when its inputs changed, and never reports the backlog as finished.
    {id:'semantic',digestContinuation:true,inputs:[...code,...registration,...canonicalParentRetryDependencies(root),'.archive-meta-register/auto/config.json','.archive-meta-register/auto/state.json',
      'tools/ci/archive-main-auto-meta-pass.sh','tools/ci/archive-release/m1-published.mjs',
      'tools/ci/archive-release/registration.mjs','tests/archive-question-identity-contract.test.mjs',
      'tests/archive-question-identity-runtime.test.mjs'],outputs:auto,enabled:config.enabled===true,
      // The semantic pass builds the DB before and after registration. On production
      // data the first build alone can take ~20 minutes, so the generic 25-minute
      // subprocess limit kills a healthy second build and rolls back its receipts.
      commands:[{...cmd('bash','tools/ci/archive-main-auto-meta-pass.sh'),timeoutMs:60*60_000,
        ...(parentRetries.length?{env:{ARCHIVE_CANONICAL_PARENT_RETRY_CANDIDATES:JSON.stringify(parentRetries)}}:{})}],
      finalCommands:({env})=>fs.existsSync(path.join(env.RUNNER_TEMP,'archive-main-auto-meta/report.json'))
        ?[cmd('node','archive/tools/meta-foundation/auto-register-merged-source.mjs','--verify','--report',path.join(env.RUNNER_TEMP,'archive-main-auto-meta/report.json'))]:[],
      continuation:({root,env})=>{
        const pending=read(root,'.archive-meta-register/auto/state.json',{pending:{}}).pending||{};
        const report=read(env.RUNNER_TEMP,'archive-main-auto-meta/report.json',{results:[]});
        const attempted=new Set((report.results||[]).map(r=>r.pendingKey??`${r.sourceArchiveFile}#${r.sourceOrdinal}`));
        // Early native refusals can have no attemptSignature (for example a removed target). They
        // are still observed pending debt, not an unprocessed batch: retry only entries absent from
        // this exact run's results, otherwise stable refusals would rebuild forever on identical input.
        const parentRefs=canonicalParentRetryRequests(root);
        const open=new Set(readCanonicalParentOpen(root,env.RUNNER_TEMP,parentRefs).map(row=>row.requestSha256));
        return parentRefs.some(ref=>!open.has(ref.sha256))||Object.keys(pending).some(key=>!attempted.has(key));
      }},
    // No 'archive/assets/': the shared commands open only the pictures that registrationPictureInputs names, so a picture-only merge
    // no longer rebuilds the whole database (the 313-picture merge #2765 left every shared output byte-identical after 387 s).
    {id:'shared',inputs:[...code,...registration,...registrationPictureInputs(root),'archive/data/legacy-similar-reviewed/',
      'archive/data/legacy-similar-visual-rebind/','archive/data/generated-lite-consumer/v1/',
      'archive/db.js','archive/question-index.js','archive/question-identity.js',
      'tools/ci/archive-registration-source-scope.mjs','tools/ci/archive-registration-verify-sources.mjs',
      SCOPED_SOURCE_TOOL,SCOPED_METADATA_TOOL],outputs:shared,required:true,
      ...(explicitQuestionUidEnrollments.length ? {parameters:{explicitQuestionUidEnrollments}} : {}),
      commands:sharedCommands,scopedCommands,sourceLeafCommands,scopedMetadataCommands,finalCommands:sharedCommands},
    {id:'generated',inputs:[...code,'alive/06_EXECUTION/H1_SCHOOL_EXPANSION/',
      'archive/exams/','archive/generated/lite/v1/','archive/assets/generated-lite/',
      'archive/data/generated-source-import-roots-v1.json','archive/data/evidence-authority/v1/',
      'archive/data/generated-lite-consumer/v1/','archive/data/meta-foundation/'],outputs:generated,required:true,
      commands:[cmd('node','archive/tools/generated-meta/compile-qid9-main-source.mjs','--write'),
        cmd('node','archive/tools/generated-meta/compile-qid9-main-source.mjs','--check'),
        cmd('node','archive/tools/generated-meta/auto-register-approved-qid9.mjs','--write'),
        {...cmd('node','archive/tools/generated-meta/auto-register-approved-qid9.mjs','--check'),advisory:true},
        cmd('node','archive/tools/generated-meta/rebuild-main-source-consumer.mjs','--write'),
        cmd('node','archive/tools/generated-meta/rebuild-main-source-consumer.mjs','--check'),
        cmd('node','archive/tools/generated-meta/verify-qid9-main-source-projection.mjs')],
      finalCommands:[cmd('node','archive/tools/generated-meta/rebuild-main-source-consumer.mjs','--check'),
        cmd('node','archive/tools/generated-meta/verify-qid9-main-source-projection.mjs')]},
    {id:'studentIndexes',inputs:['tools/ci/archive-registration-whitespace.mjs','archive/exams/','archive/generated/','archive/textbook/','archive/assets/',
      'archive/data/svg-accessibility-manifest.v1.json',...checkoutAttributes,...SVG_ACCESSIBILITY_TOOLS],
      outputs:[svgAccessibility],required:true,
      parameters:{accessibilityBase},
      commands:[cmd('node','archive/tools/build-svg-accessibility-index.cjs','--base',accessibilityBase)]},
    {id:'extensionKeys',inputs:['tools/ci/archive-registration-whitespace.mjs',...extensionInputs,...checkoutAttributes,...EXTENSION_KEY_TOOLS],
      outputs:[extensionKeys],required:true,commands:[cmd('node','archive/tools/build-archive2-extension-keys.mjs')]},
    {id:'assessmentPacks',inputs:['tools/ci/archive-registration-whitespace.mjs','tools/ci/archive-registration-writer.mjs',PATH_PATTERN_TOOL,
      ...assessmentPacks.assessmentPackInputs(root)],outputs:assessmentPacks.ASSESSMENT_PACK_OUTPUTS,required:true,
      commands:[cmd('node','tools/ci/refresh-archive-assessment-packs.cjs'),
        cmd('node','tools/ci/refresh-archive-assessment-packs.cjs','--check')]},
    {id:'fourSlot',inputs:[...BOUNDED_RENDERER_UI_INPUTS,'archive/exams/','archive/data/question_identity_map.json','archive/data/item-4slot/','archive/data/item-4slot-receipts/rebind-v1/',
      '.archive-meta-register/4slot-existing-vector-continuity/',
      '.archive-meta-register/4slot-renderer-continuity/','archive/data/question-metadata/v1/',
      'archive/data/meta-foundation/evidence/reviewed-exam-meta/','.archive-meta-register/evidence/',
      'archive/data/meta-foundation/canonical/','archive/data/meta-foundation/compiled/','archive/tools/meta-foundation/',
      'archive/data/meta-foundation/runtime/',
      'archive/assets/','docs/architecture/4slot/','archive/item-4slot.js','tools/4slot/',
      'tools/ci/archive-four-slot-pass.sh','tools/ci/archive-registration-writer.mjs','tools/ci/archive-registration-whitespace.mjs',PATH_PATTERN_TOOL,'.archive-meta-register/auto/config.json'],
      // Preserve the existing independent 4slot failure policy; failed output is rolled back and
      // retryable, while validated ordinary exam publication can continue with the prior index.
      // digestOnly: no screen or Worker reads archive/data/item-4slot-index.json and publication does not need it, so a merge run skips
      // this lane (about 6 minutes of three identical 4slot builds); the scheduled or manual run brings it current.
      outputs:fourSlot,required:false,digestOnly:true,enabled:config.fourSlotEnabled!==false,
      commands:[cmd('bash','tools/ci/archive-four-slot-pass.sh')]}
  ];
  return lanes.map(lane=>lane.inputs.includes(CODE_TREE)?{...lane,excludeInputs:[...EXCLUDED_CODE_DIRS,...(LANE_EXCLUDED_INPUTS[lane.id]||[])]}:lane);
}

export function executeCommands({root, work, lane, env}) {
  const advisories=[],commandTimings=[];
  for(const [n,command] of lane.commands.entries()) {
    const logfile=path.join(work,`${lane.logId||lane.id}-${n+1}.log`),fd=fs.openSync(logfile,'w'),startedAt=Date.now();
    let result;
    const isolatedGroup=process.platform!=='win32';
    try { result=spawnSync(command.program,command.args,{cwd:root,env:{...env,...command.env},stdio:['ignore',fd,fd],
      timeout:command.timeoutMs??25*60000,killSignal:'SIGKILL',detached:isolatedGroup}); }
    finally {
      // A timed-out shell must not leave a native child writing after the lane has been rolled back.
      // These commands own no long-lived servers: clean only the process group created for this command.
      if(isolatedGroup&&result?.pid) {
        try { process.kill(-result.pid,'SIGKILL'); }
        catch(error) { if(error.code!=='ESRCH')throw Error('UNEXPECTED_CHILD_PROCESS_CLEANUP_FAILURE:'+error.code); }
      }
      fs.closeSync(fd);
    }
    // Instrumentation only: wall time of this native command, bounded label, never part of any digest.
    commandTimings.push({n:n+1,command:[command.program,...command.args].join(' ').slice(0,120),durationMs:Date.now()-startedAt,exitCode:result.status});
    if(result.status!==0) {
      const detail={command:[command.program,...command.args],exitCode:result.status,signal:result.signal,
        log:logfile,error:String(result.error?.message||fs.readFileSync(logfile,'utf8').slice(-3000))};
      if(command.advisory){advisories.push(detail);continue;}
      const e=Error(`NATIVE_COMMAND_FAILED:${lane.id}:${n+1}`);e.detail=detail;e.commandTimings=commandTimings;throw e;
    }
  }
  return {advisories,commandTimings};
}

function checkPreserved(root,beforeRows,beforeSeals) {
  const afterRows=indexRows(root), byPath=new Map(afterRows.map(r=>[r.path,r]));
  const immutable=['archive/exams/','archive/assets/images/','archive/data/item-4slot/','archive/data/item-4slot-receipts/rebind-v1/','alive/',
    '.archive-meta-register/auto/receipts/','.archive-meta-register/auto/4slot/receipts/',
    'archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/',
    'archive/data/generated-lite-consumer/v1/meta-browse-alias-receipt-20261009.json',
    'archive/data/generated-lite-consumer/v1/legacy-meta-evidence-323.json'];
  for(const row of beforeRows.filter(r=>matches(r.path,immutable))) {
    const after=byPath.get(row.path);
    if(!after||after.blob!==row.blob||after.mode!==row.mode)throw Error('IMMUTABLE_INPUT_OR_RECEIPT_CHANGED:'+row.path);
  }
  const seals=read(root,'archive/data/meta-foundation/crosswalks/sealed-digests.v1.json',{entries:[]});
  const after=new Map((seals.entries||[]).map(e=>[`${e.path}\0${e.sha256}`,JSON.stringify(e)]));
  for(const e of beforeSeals.entries||[])if(after.get(`${e.path}\0${e.sha256}`)!==JSON.stringify(e))throw Error('EXISTING_CROSSWALK_SEAL_CHANGED');
}

// A request that left the inbox must be applied (the pass's applied list) or have its rejected/pending record in the
// index. A new record whose name .gitignore matches (for example `*textbook*`) never reaches the index, so only the
// inbox deletion would be committed: the request would vanish, neither applied nor rejected.
const INBOX='.archive-meta-register/inbox/',REJECTED='.archive-meta-register/rejected/',PENDING='.archive-meta-register/pending-supplement/';
export function silentInboxDrops(root,before,nativeWork) {
  const after=new Set(indexRows(root).map(r=>r.path)),appliedFile=path.join(nativeWork,'archive-meta-register-pass','applied.txt');
  const applied=new Set(fs.existsSync(appliedFile)?fs.readFileSync(appliedFile,'utf8').split(/\r?\n/).filter(Boolean).map(p=>path.posix.basename(p.replace(/\\/g,'/'))):[]);
  return before.map(r=>r.path).filter(p=>p.startsWith(INBOX)&&p.endsWith('.json')&&!p.slice(INBOX.length).includes('/')&&!after.has(p))
    .map(p=>p.slice(INBOX.length)).filter(name=>!applied.has(name)
      &&!(after.has(REJECTED+name)&&after.has(REJECTED+name.replace(/\.json$/,'.rejection.json')))&&!after.has(PENDING+name));
}

function assertClean(root) {
  if(git(root,'status','--porcelain=v1','--untracked-files=all').trim())throw Error('WRITER_REQUIRES_CLEAN_RUNNER');
}
function stateAt(root) {
  const state=read(root,STATE,{schemaVersion:VERSION,lanes:{},blockedLanes:[]});
  if(state.schemaVersion!==VERSION||!state.lanes||typeof state.lanes!=='object'||Array.isArray(state.lanes)
    ||(state.blockedLanes!==undefined&&!Array.isArray(state.blockedLanes)))throw Error('WRITER_STATE_SCHEMA_MISMATCH');
  return state;
}
function assess(rows,state,lanes,mode='digest') {
  const blocked=new Set(state.blockedLanes||[]);
  const results=lanes.map(lane=>{
    const enabled=lane.enabled!==false,inputDigest=inputFingerprint(rows,lane),outputDigest=fingerprint(rows,lane.outputs);
    const cached=state.lanes[lane.id];
    const scopedInputDigest=lane.scopedInputs?fingerprint(rows,lane.scopedInputs):undefined;
    const scopeChanged=lane.scopedInputs&&cached?.scopedInputDigest!==scopedInputDigest;
    const deferrable=mode==='merge'&&lane.digestContinuation===true;
    const stale=Boolean(blocked.has(lane.id)||(cached?.needsContinuation===true&&!deferrable)||cached?.enabled!==enabled||cached?.inputDigest!==inputDigest||cached?.outputDigest!==outputDigest||scopeChanged);
    // digestOnly (never a required lane): nothing that publishes or any screen reads its output, so a merge run leaves it stale
    // and only the scheduled or manual digest run brings it current. Its committed state entry is kept as it was, never relabelled.
    const deferredToDigest=stale&&enabled&&mode==='merge'&&lane.digestOnly===true&&lane.required!==true;
    const needed=stale&&!deferredToDigest;
    // Not needed in a merge run is not the same as nothing left: the queued backlog stays visible.
    const backlogDeferred=!needed&&enabled&&deferrable&&cached?.needsContinuation===true;
    return {id:lane.id,enabled,required:lane.required===true,needed,inputDigest,outputDigest,...(lane.scopedInputs?{scopedInputDigest}:{}),
      ...(backlogDeferred?{backlogDeferred:true}:{}),...(deferredToDigest?{deferredToDigest:true}:{}),
      status:needed?'NEEDS_REGISTRATION':deferredToDigest?'DEFERRED_TO_DIGEST':enabled?(backlogDeferred?'VERIFIED_REUSED_BACKLOG_REMAINS':'VERIFIED_REUSED'):'DISABLED'};
  });
  return {lanes:results,needed:results.some(r=>r.needed),backlogDeferred:results.some(r=>r.backlogDeferred),
    ...(results.some(r=>r.deferredToDigest)?{deferredLanes:results.filter(r=>r.deferredToDigest).map(r=>r.id)}:{}),
    publishable:results.filter(r=>r.required&&r.enabled).every(r=>!r.needed)&&results.some(r=>r.required&&r.enabled),
    inputDigest:sha(json(results.map(({id,enabled,inputDigest})=>({id,enabled,inputDigest})))),
    outputDigest:fingerprint(rows,unique(lanes.flatMap(l=>l.outputs)))};
}
function evidenceDir(root,work,env) {
  const dir=path.resolve(work||path.join(env.RUNNER_TEMP||'/tmp','archive-registration-writer'));
  if(dir===root||dir.startsWith(root+path.sep))throw Error('WRITER_EVIDENCE_MUST_BE_OUTSIDE_CHECKOUT');
  fs.mkdirSync(dir,{recursive:true});
  return dir;
}
function writeEvidence(work,report,outputs) {
  fs.writeFileSync(path.join(work,'report.json'),json(report));
  if(outputs)fs.writeFileSync(path.join(work,'commit.paths'),[...outputs,STATE].join('\n')+'\n');
}

// Read-only run instrumentation. Everything below only reads the native producers' uncommitted run files and
// writes into this writer's evidence report; no lane digest, writer-state.json or committed output uses it.
const TOP_N=20;
const readJsonSafe=file=>{try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch{return null;}};
const embeddedJson=text=>{const a=text.indexOf('{'),b=text.lastIndexOf('}');if(a<0||b<a)return null;try{return JSON.parse(text.slice(a,b+1));}catch{return null;}};
export function readStageTimes(file) {
  let text;try{text=fs.readFileSync(file,'utf8');}catch{return null;}
  const rows=[];
  for(const line of text.split(/\r?\n/)) {
    if(!line.trim()||rows.length>=40)continue;
    try{const r=JSON.parse(line);if(typeof r.stage==='string'&&Number.isFinite(r.durationMs)){
      // A step time below zero is a wall-clock step-back, never a duration: show 0 and keep the fact it was adjusted.
      const adjusted=r.clockAdjusted===true||r.durationMs<0;
      rows.push({stage:r.stage.slice(0,64),durationMs:Math.max(0,r.durationMs),exitCode:Number(r.exitCode)||0,...(adjusted?{clockAdjusted:true}:{})});
    }}catch{/* partial last line */}
  }
  return rows;
}
// materialize-meta-v2-payloads silently skips a META_V2 payload whose recorded exam blob differs from the current
// exam source (it only lists them in its own stdout JSON). Lift that list: per payload file, with its question count.
export function staleMaterializedPayloads(root, summary) {
  if(!summary||typeof summary!=='object'||!Array.isArray(summary.stalePayloads))return null;
  const base=path.resolve(root),files=summary.stalePayloads.map(rel=>{
    const row={payload:String(rel).slice(0,200),sourceArchiveFile:null,rows:null},full=path.resolve(base,String(rel));
    if(full.startsWith(base+path.sep)) {
      const p=readJsonSafe(full);
      if(p){row.sourceArchiveFile=typeof p.sourceArchiveFile==='string'?p.sourceArchiveFile.slice(0,200):null;row.rows=Array.isArray(p.rows)?p.rows.length:null;}
    }
    return row;
  }).sort((a,b)=>(b.rows??0)-(a.rows??0)||(a.payload<b.payload?-1:a.payload>b.payload?1:0));
  return {reason:'SOURCE_BLOB_MISMATCH',count:Number.isInteger(summary.stalePayloadCount)?summary.stalePayloadCount:files.length,
    questions:files.reduce((n,f)=>n+(f.rows||0),0),questionsUnknownFor:files.filter(f=>f.rows===null).length,
    files:files.slice(0,TOP_N),otherFiles:Math.max(0,files.length-TOP_N),otherQuestions:files.slice(TOP_N).reduce((n,f)=>n+(f.rows||0),0)};
}
export function laneInstrumentation({laneId, nativeWork, sharedEvidence, root, result}) {
  const out={};
  if(Array.isArray(result?.commandTimings)&&result.commandTimings.length)out.commands=result.commandTimings.slice(0,24);
  try {
    if(laneId==='semantic') {
      const dir=path.join(nativeWork,'archive-main-auto-meta'),stages=readStageTimes(path.join(dir,'stage-times.jsonl'));
      if(stages)out.stages=stages;
      const auto=readJsonSafe(path.join(dir,'report.json'))?.instrumentation;
      if(auto)out.autoMeta=auto;
      const stale=staleMaterializedPayloads(root,readJsonSafe(path.join(dir,'materialize.json')));
      if(stale)out.staleMetaV2Payloads=stale;
    } else if(laneId==='fourSlot') {
      const stages=readStageTimes(path.join(nativeWork,'archive-four-slot','stage-times.jsonl'));
      if(stages)out.stages=stages;
    } else if(laneId==='shared') {
      let text=null;try{text=fs.readFileSync(path.join(sharedEvidence,'meta-v2-materializer-write.log'),'utf8');}catch{/* lane did not materialize */}
      const stale=text&&staleMaterializedPayloads(root,embeddedJson(text));
      if(stale)out.staleMetaV2Payloads=stale;
    }
  } catch(error) { out.collectionError=String(error.message||error).slice(0,200); }
  return Object.keys(out).length?out:undefined;
}

function readCanonicalParentOpen(root, nativeWork, refs) {
  const report=readJsonSafe(path.join(nativeWork,'archive-main-auto-meta','canonical-parent-open.json'));
  if(report?.schemaVersion!=='archive-main-canonical-parent-open-v1'||report.status!=='OPEN'||!Array.isArray(report.requests))return [];
  const available=new Map(refs.map(ref=>[ref.sha256,ref.path]));
  const open=[];
  for(const row of report.requests) {
    const registryDrift=row?.reason==='CANONICAL_PARENT_RETRY:REGISTRY_DRIFT'&&row.activeRegistrySha!==row.expectedRegistrySha;
    const exactRefusal=/^CANONICAL_PARENT_RETRY:(BATCH_REFUSED|SOURCE_EDITION|EVIDENCE_DIGEST|FILE_MISSING)$/.test(row?.reason||'')&&
      row.activeRegistrySha===row.expectedRegistrySha;
    if(!(registryDrift||exactRefusal)||!available.has(row.requestSha256)||available.get(row.requestSha256)!==row.requestPath||
      !/^sha256:[a-f0-9]{64}$/.test(row.activeRegistrySha||''))continue;
    const {request}=inspectCanonicalParentRetry(root,row.requestPath,row.requestSha256);
    if(request.registrySha!==row.expectedRegistrySha||request.sourceArchiveFile!==row.sourceArchiveFile||
      JSON.stringify(request.items.map(item=>item.questionUid))!==JSON.stringify(row.questionUids)||
      JSON.stringify(request.items.map(item=>item.sourceOrdinal))!==JSON.stringify(row.sourceOrdinals))continue;
    available.delete(row.requestSha256);
    open.push(row);
  }
  return open;
}

// Bounded human-readable view of the run instrumentation (tables are cut; full data stays in report.json).
function renderInstrumentation(lanes, cell) {
  const lines=[],sec=n=>Number.isFinite(n)?(n/1000).toFixed(1):'-',withInstr=lanes.filter(r=>r.instrumentation);
  const timed=lanes.filter(r=>Number.isFinite(r.durationMs));
  if(timed.length)lines.push('','#### Lane time','','| lane | result | seconds |','| --- | --- | ---: |',
    ...timed.slice(0,24).map(r=>`| ${cell(r.id,64)} | ${cell(r.status,32)} | ${sec(r.durationMs)} |`));
  for(const r of withInstr.slice(0,8)) {
    const i=r.instrumentation;
    if(i.stages?.length)lines.push('',`#### ${cell(r.id,40)}: time per step`,'','| step | seconds | exit |','| --- | ---: | ---: |',
      ...i.stages.slice(0,24).map(s=>`| ${cell(s.stage,48)} | ${sec(s.durationMs)} | ${Number(s.exitCode)||0} |`));
    else if(i.commands?.length>1)lines.push('',`#### ${cell(r.id,40)}: time per command`,'','| command | seconds | exit |','| --- | ---: | ---: |',
      ...i.commands.slice(0,12).map(c=>`| ${cell(c.command,64)} | ${sec(c.durationMs)} | ${Number(c.exitCode)||0} |`));
  }
  const auto=[...withInstr].reverse().find(r=>r.instrumentation.autoMeta)?.instrumentation.autoMeta;
  if(auto?.run) {
    const run=auto.run,o=auto.origin,b=auto.backlogAfterRun;
    lines.push('','#### Automatic registration (this run)','',
      `targets=${run.targets}; attempted=${run.attempted} (limit ${run.batchLimit}); registered=${run.applied} UIDs (${run.requestFiles} request, ${run.receiptFiles} receipt files); already registered=${run.alreadyRegistered}; refused=${run.refused}; skipped unchanged=${run.unchangedSkipped}; not reached (limit)=${run.notReachedBudget}`);
    if(auto.inventory) {
      const {catalogued,duplicate,fixture,isolated,deferred}=auto.inventory;
      lines.push('', '#### Inventory and optional classification', '',
        `Already in catalog with optional classification notes: ${Number(catalogued)}. Duplicate sources: ${Number(duplicate)}. Test fixtures: ${Number(fixture)}.`,
        `Unresolved source identities: ${Number(isolated)}. Classification deferred to digest: ${Number(deferred)}. Details are retained in state.json under inventoryNotes.`);
    }
    const g=auto.registration;
    if(g)lines.push('','| registration | value |','| --- | --- |',
      `| mode | ${cell(g.mode,16)} (${g.mode==='merge'?'only the questions this merge changed':'this merge plus the queued backlog'}) |`,
      `| backlog remaining (all queued) | ${Number(g.backlogRemaining)||0} |`,
      `| this merge's questions not processed (limit) | ${Number(g.mergeNotReached)||0} |`,
      `| merge leftovers still queued | ${Number(g.mergeBacklog)||0} |`);
    if(o?.available)lines.push('',`This merge's questions: ${o.thisMergeDiff.questions} (${o.thisMergeDiff.changedExamFiles} exam files; attempted ${o.thisMergeDiff.attempted}; not reached because of the limit ${o.thisMergeQuestionsNotReachedBecauseOfBudget}). Queued backlog questions in this run: ${o.queuedBacklog.questions} (attempted ${o.queuedBacklog.attempted}).`);
    const files=auto.attemptedByFile;
    if(files?.top?.length)lines.push('','| attempted exam file | attempted | registered | already | refused |','| --- | ---: | ---: | ---: | ---: |',
      ...files.top.slice(0,TOP_N).map(f=>`| ${cell(f.name,80)} | ${f.total} | ${f.registered} | ${f.alreadyRegistered} | ${f.refused} |`),
      ...(files.otherFiles?[`| (${files.otherFiles} more files) | ${files.otherCount} | | | |`]:[]));
    if(b) {
      lines.push('',`Backlog after run: pending=${b.pendingTotal} (before run ${auto.pendingBeforeRun}); never signed/attempted=${b.withoutAttemptSignature}; attempted and refused=${b.attemptedRefused}; refusal reason atoms=${b.reasonAtomTotal} (an entry can carry several reasons: ${b.entriesWithMultipleReasons} do); distinct base commits=${b.distinctBaseCommits}`);
      if(b.oldestBaseCommit)lines.push(`Oldest base commit: ${cell(b.oldestBaseCommit.commit,12)} (${cell(b.oldestBaseCommit.committedAt,25)}), ${b.oldestBaseCommit.count} entries.`);
      if(b.reasons?.top?.length)lines.push('','| refusal reason | entries |','| --- | ---: |',
        ...b.reasons.top.slice(0,10).map(x=>`| ${cell(x.name,80)} | ${x.count} |`),
        ...(b.reasons.top.length>10||b.reasons.otherNames?[`| (other reasons) | ${b.reasons.top.slice(10).reduce((n,x)=>n+x.count,0)+b.reasons.otherCount} |`]:[]));
    }
  }
  for(const r of withInstr.slice(0,8)) {
    const s=r.instrumentation.staleMetaV2Payloads;
    if(!s)continue;
    lines.push('',`#### Reviewed payloads skipped because the exam source changed (${cell(r.id,40)}): ${s.count} payloads, ${s.questions} questions`);
    if(s.files.length)lines.push('','| payload | exam file | questions |','| --- | --- | ---: |',
      ...s.files.slice(0,10).map(f=>`| ${cell(f.payload,80)} | ${cell(f.sourceArchiveFile,60)} | ${f.rows??'?'} |`),
      ...(s.files.length>10||s.otherFiles?[`| (${Math.max(0,s.files.length-10)+s.otherFiles} more payloads) | | ${s.files.slice(10).reduce((n,f)=>n+(f.rows||0),0)+s.otherQuestions} |`]:[]));
  }
  return lines;
}

// Native producers retain their complete JSON/error summaries in the uploaded
// evidence directory. Only this bounded overview reaches GitHub's 1 MiB step
// summary, including when a main race repeats preparation in the persist step.
export function renderRegistrationSummary(result) {
  const cell=(value,max=96)=>String(value??'').replace(/[|\r\n]/g,' ').slice(0,max);
  const lanes=Array.isArray(result.lanes)?result.lanes:[], shown=lanes.slice(0,24);
  const failed=lanes.filter(r=>['FAILED','ROLLED_BACK','STALE_DEPENDENCY'].includes(r.status)).length;
  const lines=[`### Archive registration writer: ${cell(result.status)}`,'',
    `registration_ready=${result.registrationReady===true}; staged paths=${result.changedPaths?.length||0}; lanes=${lanes.length}; failed or rolled back=${failed}`,'',
    '| lane | result | error code |','| --- | --- | --- |',
    ...shown.map(r=>`| ${cell(r.id,64)} | ${cell(r.status,48)} | ${cell(r.error,100)} |`)];
  if(shown.length<lanes.length)lines.push('',`${lanes.length-shown.length} additional lane records are in report.json.`);
  const deferredIds=lanes.filter(r=>r.status==='DEFERRED_TO_DIGEST').map(r=>cell(r.id,40));
  if(deferredIds.length)lines.push('',`Left for the scheduled or manual run (no screen reads it, not needed to publish): ${deferredIds.join(', ')}. It was NOT recomputed in this merge run.`);
  const scoped=lanes.find(lane=>lane.id==='shared'&&lane.preparation==='SCOPED_SOURCE');
  if(scoped&&Array.isArray(scoped.sourceEdits)) {
    const changedUids=scoped.sourceEdits.reduce((count,row)=>count+(row.changedUids?.length||0),0);
    lines.push('',`Scoped shared preparation: ${scoped.sourceEdits.length} registered source files and ${changedUids} edited UIDs.`);
  }
  if(result.backlogDeferred===true)lines.push('','Queued registration work remains (not needed in this merge run). The scheduled or manual digest run continues it; this is not a completed registration.');
  // A malformed instrumentation object must never turn a finished preparation into a failed run.
  try { lines.push(...renderInstrumentation(lanes,cell)); }
  catch { lines.push('','Instrumentation summary could not be rendered (see report.json).'); }
  if(result.whitespace)lines.push('',`Git whitespace: ${cell(result.whitespace.status)}; raw Git exit=${cell(result.whitespace.rawGitExitCode,12)}; inherited source lines=${Number(result.whitespace.inheritedLineCount)||0}; byte-bound assets=${result.whitespace.inheritedAssets?.length||0}.`);
  lines.push('','Full report.json, native-step-summary.md and native command logs are retained in the archive-main-registration workflow artifact.','');
  return lines.join('\n');
}

// Recovery checks only the checked-out snapshot. It does not fetch main, run producers or edit Git data.
export function checkRegistration({root=ROOT,work,lanes=nativeLanes(root),env=process.env}={}) {
  root=path.resolve(root);assertClean(root);
  const registration=inferRegistrationMode(env);
  const assessment=assess(indexRows(root),stateAt(root),lanes,registration);
  const report={schemaVersion:VERSION,mode:'check',registrationMode:registration,inputSha:git(root,'rev-parse','HEAD').trim(),...assessment,
    registrationReady:assessment.publishable,safeToPersist:false,changedPaths:[],
    status:assessment.needed?(assessment.publishable?'REGISTRATION_PARTIAL':'REGISTRATION_REQUIRED'):assessment.backlogDeferred?'REGISTERED_WITH_BACKLOG':'REGISTERED'};
  if(work)writeEvidence(evidenceDir(root,work,env),report);
  return report;
}

export async function prepareRegistration({root=ROOT,work,execute=executeCommands,lanes=nativeLanes(root),env=process.env,requiredOnly=false}={}) {
  const prepareStarted=performance.now();
  root=path.resolve(root);assertClean(root);
  if(env.GITHUB_ACTIONS==='true'&&(env.GITHUB_EVENT_NAME==='pull_request'||env.GITHUB_REF!=='refs/heads/main'))throw Error('MAIN_ONLY_WRITER');
  if(new Set(lanes.map(l=>l.id)).size!==lanes.length||lanes.some((l,i)=>l.id==='fourSlot'&&i!==lanes.length-1))throw Error('INVALID_LANE_ORDER');
  if(requiredOnly)lanes=lanes.filter(lane=>lane.required);
  work=evidenceDir(root,work,env);
  const registration=inferRegistrationMode(env);
  const inputSha=git(root,'rev-parse','HEAD').trim(),before=indexRows(root),old=stateAt(root);
  const initialSeals=read(root,'archive/data/meta-foundation/crosswalks/sealed-digests.v1.json',{entries:[]});
  const allOutputs=unique(lanes.flatMap(l=>l.outputs));
  const report={schemaVersion:VERSION,mode:'prepare',registrationMode:registration,inputSha,status:'PREPARING',safeToPersist:false,registrationReady:false,
    sourceMutation:0,independentReviewClaim:false,lanes:[],changedPaths:[]};
  writeEvidence(work,report); // An interrupted retry cannot leave an earlier attempt's publishable report.
  // A lane this run does not handle (--required-only) keeps its earlier cache entry and blocked mark.
  const next={schemaVersion:VERSION,lanes:{...old.lanes},blockedLanes:(old.blockedLanes||[]).filter(id=>!lanes.some(lane=>lane.id===id))};
  const laneState=new Map();
  // A retry gets fresh native reports; an earlier attempt's PASS may never certify the new snapshot.
  const nativeWork=path.join(work,'native');fs.rmSync(nativeWork,{recursive:true,force:true});fs.mkdirSync(nativeWork,{recursive:true});
  // Only the shared lane calls build_db in the required pass. A final shared
  // rebuild already means its inputs or outputs changed, invalidating reuse.
  // The long pass starts a separate prepare, so it cannot consume this cache.
  const buildPrepareId=requiredOnly?'':crypto.randomUUID();
  const writerEnv={...env,RUNNER_TEMP:nativeWork,RELEASE_EVIDENCE_DIR:path.join(work,'shared'),
    ARCHIVE_REGISTRATION_BUILD_PREPARE_ID:buildPrepareId,
    ARCHIVE_REGISTRATION_BUILD_CACHE_DIR:buildPrepareId?path.join(work,'build-cache',buildPrepareId):'',
    [SOURCE_SCOPE_ENV]:'',
    [METADATA_SCOPE_ENV]:'',
    ARCHIVE_REGISTRATION_ACTIVE_LEAVES:'',
    [SHARED_PROOF_ENV]:'',
    GITHUB_STEP_SUMMARY:path.join(work,'native-step-summary.md'),
    [REGISTRATION_MODE_ENV]:registration,
    NODE_OPTIONS:env.NODE_OPTIONS||'--max-old-space-size=6144'};
  fs.mkdirSync(writerEnv.RELEASE_EVIDENCE_DIR,{recursive:true});
  let sharedPassed=true,finalChecked=false,metadataAssembled=false;
  const sharedLane=lanes.find(lane=>lane.id==='shared');
  const hasSourceLeaves=()=>fs.existsSync(path.join(root,LEAF_INDEX));
  const environmentFor=(lane,record,rows=indexRows(root))=>{
    if(lane.id==='semantic'&&sharedLane&&registration==='merge'
      &&!hasSourceLeaves()&&assess(rows,old,[sharedLane],registration).publishable)
      return {...writerEnv,[SHARED_PROOF_ENV]:'true'};
    if(!lane.scopedInputs)return writerEnv;
    const scopedInputDigest=fingerprint(rows,lane.scopedInputs);
    record.scopedInputDigest=scopedInputDigest;
    record.scopedValidationRequired=record.scopedValidationRequired||old.lanes[lane.id]?.scopedInputDigest!==scopedInputDigest;
    return {...writerEnv,ARCHIVE_META_SCOPED:String(record.scopedValidationRequired)};
  };
  const runLane=async(lane,record,rows,executionEnv)=>{
    const runNative=async()=>{
      const result=await execute({root,work,lane,env:executionEnv,prior:laneState});
      if(lane===sharedLane&&hasSourceLeaves())retireRegisteredLeaves(root);
      return result;
    };
    if(lane!==sharedLane||!lane.scopedCommands||registration!=='merge'||(old.blockedLanes||[]).includes('shared'))return runNative();
    let plan,metadataPlan;
    try {
      const inputs={root,work,currentRows:rows,cachedShared:old.lanes.shared,sharedLane:lane,
        inputFingerprint,outputFingerprint:fingerprint};
      plan=await planSourceRegistration(inputs);
      if(!plan&&lane.scopedMetadataCommands)metadataPlan=await planMetadataRegistration(inputs);
    } catch(error) {
      record.scopedFallback=String(error.message).slice(0,200);
    }
    if(!metadataPlan&&(!plan||plan.sources.some(source=>source.identityInputsUnchanged!==true)))
      return runNative();
    const scopeFile=path.join(work,metadataPlan?'metadata-scope.json':'source-scope.json');
    if(plan&&lane.sourceLeafCommands&&plan.sources.every(source=>source.indexInputsUnchanged===true||source.visualIndexChanges?.length)) {
      try {
        fs.writeFileSync(scopeFile,json({...plan,baselineDir:path.join(nativeWork,'source-leaves'),
          baseQuestionIndexReportBlob:rows.find(row=>row.path===QUESTION_INDEX_REPORT)?.blob}));
        const leafLane={...lane,logId:'shared-source-leaves',commands:lane.sourceLeafCommands};
        const result=await execute({root,work,lane:leafLane,env:{...executionEnv,[SOURCE_SCOPE_ENV]:scopeFile},prior:laneState});
        record.preparation='SCOPED_SOURCE_LEAVES';
        record.sourceEdits=plan.sources;
        return result;
      } catch(error) {
        if(/^UNEXPECTED_|^IMMUTABLE_|^EXISTING_CROSSWALK/.test(error.message))throw error;
        record.leafFallback=String(error.message).slice(0,200);
        rollbackUnstaged(root,lane.outputs);
      }
    }
    if(hasSourceLeaves())return runNative();
    try {
      if(metadataPlan) {
        fs.writeFileSync(scopeFile,json(metadataPlan));
      } else {
        const baselineDir=path.join(nativeWork,'source-scope');
        for(const output of ['archive/data/archive2-catalog.json','archive/data/archive2-catalog-evidence.json']) {
          const target=path.join(baselineDir,output);
          fs.mkdirSync(path.dirname(target),{recursive:true});
          fs.copyFileSync(path.join(root,output),target);
        }
        fs.writeFileSync(scopeFile,json({...plan,baselineDir}));
      }
      const scopedLane={...lane,logId:'shared-scoped',commands:metadataPlan?lane.scopedMetadataCommands:lane.scopedCommands};
      const scopeEnv=metadataPlan?METADATA_SCOPE_ENV:SOURCE_SCOPE_ENV;
      const result=await execute({root,work,lane:scopedLane,env:{...executionEnv,[scopeEnv]:scopeFile},prior:laneState});
      record.preparation=metadataPlan?'SCOPED_METADATA':'SCOPED_SOURCE';
      if(metadataPlan)record.metadataChanges=metadataPlan.metadataChanges;
      else record.sourceEdits=plan.sources;
      return result;
    } catch(error) {
      if(/^UNEXPECTED_|^IMMUTABLE_|^EXISTING_CROSSWALK/.test(error.message))throw error;
      record.scopedFallback=String(error.message).slice(0,200);
      rollbackUnstaged(root,lane.outputs);
      return runNative();
    }
  };

  const rollbackShared=()=>{
    rollbackStaged(root,allOutputs);
    for(const previous of report.lanes.filter(r=>r.status==='VERIFIED'&&r.id!=='fourSlot'))previous.status='ROLLED_BACK';
    const shared=laneState.get('shared');
    if(shared&&shared.status==='NO_OP')shared.status='ROLLED_BACK';
    sharedPassed=false;
  };
  const proofMatches=(lane,record,rows=indexRows(root))=>record.verifiedInputDigest===inputFingerprint(rows,lane)
    &&record.verifiedOutputDigest===fingerprint(rows,lane.outputs);
  const finishShared=async()=>{
    if(finalChecked)return;finalChecked=true;
    if(!sharedPassed)return;
    // A final rebuild can alter an earlier producer's dependencies. Revalidate on the actual staged
    // tree, at most two convergence rounds, and never relabel an old PASS with the new digest.
    const finalLanes=lanes.filter(l=>laneState.has(l.id)&&l.enabled!==false);
    finalLanes.sort((a,b)=>Number(b.id==='shared')-Number(a.id==='shared'));
    for(let round=0;round<2;round++) {
      for(const lane of finalLanes) {
        const record=laneState.get(lane.id);
        if(!['VERIFIED','NO_OP'].includes(record.status))continue;
        const dependencyChanged=!proofMatches(lane,record);
        if(!dependencyChanged&&!(lane.alwaysFinal&&record.status==='VERIFIED'&&!record.finalChecked))continue;
        const executionEnv=environmentFor(lane,record);
        const checks=typeof lane.finalCommands==='function'?lane.finalCommands({root,work,env:executionEnv}):(lane.finalCommands||[]);
        // With no reusable native report (for example a previously NO_OP AutoMeta lane), run its
        // real producer/validation again. An empty final command list is not evidence for new inputs.
        const regenerated=checks.length===0;
        const finalId=lane.id+(regenerated?'Regenerated':'Final')+(round?String(round+1):'');
        const finalLane={...lane,id:regenerated?lane.id:lane.id+'Final',logId:finalId,
          commands:regenerated?lane.commands:checks};
        const finalRecord={id:finalId,status:'RUNNING',reason:dependencyChanged?'DEPENDENCY_OR_OUTPUT_CHANGED':'FINAL_CONSUMER'};
        report.lanes.push(finalRecord);
        try {
          const result=await execute({root,work,lane:finalLane,env:executionEnv,prior:laneState});
          if(lane===sharedLane&&hasSourceLeaves())retireRegisteredLeaves(root);
          const finalInstrumentation=regenerated?laneInstrumentation({laneId:lane.id,nativeWork,sharedEvidence:writerEnv.RELEASE_EVIDENCE_DIR,root,result}):undefined;
          if(finalInstrumentation)finalRecord.instrumentation=finalInstrumentation;
          // AutoMeta's native verify persists its deterministic last-verification record.
          const files=unstaged(root);guardFiles(files,lane.outputs,'FINAL_CONSUMER');stage(root,files);
          checkPreserved(root,before,initialSeals);
          const verifiedRows=indexRows(root);
          Object.assign(record,{status:'VERIFIED',finalChecked:true,verifiedInputDigest:inputFingerprint(verifiedRows,lane),
            verifiedOutputDigest:fingerprint(verifiedRows,lane.outputs),
            needsContinuation:lane.continuation?lane.continuation({root,env:executionEnv}):false});
          Object.assign(finalRecord,{status:'VERIFIED',changedCount:files.length,advisories:result?.advisories||[]});
        } catch(error) {
          if(/^UNEXPECTED_|^IMMUTABLE_|^EXISTING_CROSSWALK/.test(error.message))throw error;
          Object.assign(finalRecord,{status:'FAILED',error:error.message,...(error.detail?{detail:error.detail}:{})});
          rollbackShared();return;
        }
      }
      if(finalLanes.every(l=>!['VERIFIED','NO_OP'].includes(laneState.get(l.id).status)||proofMatches(l,laneState.get(l.id))))return;
    }
    for(const lane of finalLanes) {
      const record=laneState.get(lane.id);
      if(['VERIFIED','NO_OP'].includes(record.status)&&!proofMatches(lane,record)) {
        record.status='STALE_DEPENDENCY';record.error='FINAL_INPUT_OR_OUTPUT_DID_NOT_CONVERGE';
      }
    }
    if(finalLanes.some(l=>l.required&&laneState.get(l.id).status==='STALE_DEPENDENCY'))rollbackShared();
  };

  for(const lane of lanes) {
    // 4slot consumes the final verified identity map, or the preserved baseline after shared rollback.
    if(lane.id==='studentIndexes'||lane.id==='fourSlot')await finishShared();
    const current=indexRows(root),assessment=assess(current,old,[lane],registration).lanes[0];
    const needed=assessment.needed||lane.id==='semantic'&&Boolean(env.ARCHIVE_M1_BATCH)||lane.id==='studentIndexes'&&registration==='digest'
      &&old.lanes[lane.id]?.rosterAuditPending===true;
    // A lane that does not run keeps the queued-work flag it had: skipping it never erases remaining backlog.
    const record={...assessment,status:needed?'RUNNING':'NO_OP',needed,verifiedInputDigest:assessment.inputDigest,
      verifiedOutputDigest:assessment.outputDigest,needsContinuation:!needed&&old.lanes[lane.id]?.needsContinuation===true,
      rosterAuditPending:!needed&&old.lanes[lane.id]?.rosterAuditPending===true};
    report.lanes.push(record);laneState.set(lane.id,record);
    if(lane.enabled===false){record.status='DISABLED';continue;}
    // Stale but left to the scheduled or manual run: nothing runs and nothing is claimed (see assess).
    if(assessment.deferredToDigest){record.status='DEFERRED_TO_DIGEST';continue;}
    if(!needed)continue;
    if(lane.id==='semantic'&&registration==='merge'&&deferSemanticSourceLeaves(root,lane,current,old,sharedLane)) {
      record.status='DEFERRED_TO_DIGEST';
      record.reason='REGISTERED_ANSWER_SOLUTION_SOURCE_LEAVES';
      continue;
    }
    if(['studentIndexes','generated'].includes(lane.id)&&registration==='merge'&&!(old.blockedLanes||[]).includes(lane.id)
      &&['SCOPED_SOURCE_LEAVES','SCOPED_SOURCE'].includes(laneState.get('shared')?.preparation)
      &&laneState.get('shared')?.status==='VERIFIED') {
      try {
        const edits=laneState.get('shared').sourceEdits;
        const svg=lane.id==='studentIndexes';
        // The scoped shared producer has just verified its own output changes (catalog
        // and legacy index). Generated consumers still bind every current input and
        // their own output bytes. Use the previous shared bytes only for the old proof.
        const sharedOutput=compilePatterns(sharedLane.outputs);
        const outputRows=svg?current:[...before.filter(row=>sharedOutput(row.path)),
          ...current.filter(row=>!sharedOutput(row.path))];
        if(sourceOnlyLaneDelta(lane,current,old.lanes[lane.id],edits,outputRows)
          &&(svg?retainSvgIndex(root,edits):retainGeneratedIndex(root,edits))) {
          Object.assign(record,{status:'VERIFIED',preparation:svg?'UNCHANGED_SVG_BINDINGS':'UNCHANGED_GENERATED_APPROVAL_SOURCE',
            rosterAuditPending:svg,changedCount:0});
          continue;
        }
      } catch(error) {
        record.scopeFallback=String(error.message).slice(0,200);
      }
    }
    if(!metadataAssembled) {
      reassembleMetadata(root);
      metadataAssembled=true;
    }
    const started=Date.now();
    try {
      const executionEnv=environmentFor(lane,record,current);
      const result=await runLane(lane,record,current,executionEnv);
      const instrumentation=laneInstrumentation({laneId:lane.id,nativeWork,sharedEvidence:writerEnv.RELEASE_EVIDENCE_DIR,root,result});
      const files=unstaged(root);guardFiles(files,lane.outputs,lane.id.toUpperCase());stage(root,files);
      checkPreserved(root,before,initialSeals);
      Object.assign(record,{status:'VERIFIED',durationMs:Date.now()-started,changedCount:files.length,advisories:result?.advisories||[],
        ...(instrumentation?{instrumentation}:{}),
        verifiedInputDigest:inputFingerprint(indexRows(root),lane),verifiedOutputDigest:fingerprint(indexRows(root),lane.outputs),
        needsContinuation:lane.continuation?lane.continuation({root,env:executionEnv}):false});
    } catch(error) {
      // Unexpected source writes are never waived or hidden behind lane isolation.
      if(/^UNEXPECTED_|^IMMUTABLE_|^EXISTING_CROSSWALK/.test(error.message))throw error;
      const instrumentation=laneInstrumentation({laneId:lane.id,nativeWork,sharedEvidence:writerEnv.RELEASE_EVIDENCE_DIR,root,result:error});
      rollbackUnstaged(root,lane.outputs);
      Object.assign(record,{status:'FAILED',durationMs:Date.now()-started,error:error.message,...(error.detail?{detail:error.detail}:{}),
        ...(instrumentation?{instrumentation}:{})});
      if(lane.id==='shared')rollbackShared();
    }
  }
  await finishShared();
  if(env.ARCHIVE_M1_BATCH && !requiredOnly && laneState.get('semantic')?.status!=='VERIFIED')
    throw Error('M1_BATCH_NOT_VERIFIED:'+String(laneState.get('semantic')?.error||''));
  const rows=indexRows(root);
  for(const lane of lanes) {
    const result=laneState.get(lane.id);
    if(['VERIFIED','NO_OP'].includes(result.status)) {
      if(!proofMatches(lane,result,rows))throw Error('FINAL_DEPENDENCY_DRIFT:'+lane.id);
      let canonicalParentOpen=[];
      if(lane.id==='semantic') {
        const prior=old.lanes.semantic?.canonicalParentOpen||[];
        if(result.status==='NO_OP')canonicalParentOpen=prior;
        else {
          const parentRefs=canonicalParentRetryRequests(root);
          const bySha=new Map([...prior,...readCanonicalParentOpen(root,nativeWork,parentRefs)].map(row=>[row.requestSha256,row]));
          canonicalParentOpen=parentRefs.map(ref=>bySha.get(ref.sha256)).filter(Boolean);
        }
      }
      if(canonicalParentOpen.length)report.canonicalParentOpen=canonicalParentOpen;
      next.lanes[lane.id]={enabled:true,inputDigest:result.verifiedInputDigest,outputDigest:result.verifiedOutputDigest,
        needsContinuation:result.needsContinuation===true,...(lane.parameters?{parameters:lane.parameters}:{}),
        ...(canonicalParentOpen.length?{canonicalParentOpen}:{}),
        ...(result.rosterAuditPending?{rosterAuditPending:true}:{}),
        ...(lane.scopedInputs?{scopedInputDigest:result.scopedInputDigest}:{})};
    } else if(result.status==='DEFERRED_TO_DIGEST') {
      // Keep the committed proof untouched (next.lanes already holds it) and keep an earlier block mark.
      if((old.blockedLanes||[]).includes(lane.id))next.blockedLanes.push(lane.id);
    } else if(result.status==='DISABLED')next.lanes[lane.id]={enabled:false,inputDigest:inputFingerprint(rows,lane),
      outputDigest:fingerprint(rows,lane.outputs),needsContinuation:false,...(lane.parameters?{parameters:lane.parameters}:{})};
    else next.blockedLanes.push(lane.id);
  }
  // A failed final shared proof must stay blocked across restarts even when rollback restored old bytes.
  if(!sharedPassed&&!next.blockedLanes.includes('shared'))next.blockedLanes.push('shared');
  next.blockedLanes.sort();
  const ready=assess(rows,next,lanes,registration);
  Object.assign(report,{registrationReady:ready.publishable,publishable:ready.publishable,needed:ready.needed,backlogDeferred:ready.backlogDeferred,
    ...(ready.deferredLanes?{deferredLanes:ready.deferredLanes}:{}),inputDigest:ready.inputDigest,outputDigest:ready.outputDigest});
  if(JSON.stringify(next)!==JSON.stringify(old)) {
    fs.mkdirSync(path.dirname(path.join(root,STATE)),{recursive:true});fs.writeFileSync(path.join(root,STATE),json(next));stage(root,[STATE]);
  }
  guardFiles(changed(root),[...allOutputs,STATE],'TRANSACTION');
  if(unstaged(root).length)throw Error('UNSTAGED_TRANSACTION_OUTPUT');
  try {
    const dropped=silentInboxDrops(root,before,nativeWork);
    if(dropped.length) {
      const names=dropped.slice(0,15).join(',');
      if(env.GITHUB_STEP_SUMMARY)fs.appendFileSync(env.GITHUB_STEP_SUMMARY,`\nSILENT_INBOX_DROP: ${names}: left the inbox with no applied record and no committed rejected/pending record; nothing is committed and the requests stay in the inbox.\n`);
      throw Error(`SILENT_INBOX_DROP:${names}: left the inbox with no applied record and no committed rejected/pending record (the rejected copy may have been dropped by .gitignore, for example a name containing "textbook")`);
    }
    report.whitespace=checkStagedRegistrationWhitespace(root);
    checkPreserved(root,before,initialSeals);
  } catch(error) {
    Object.assign(report,{status:'FINAL_GATE_FAILED',safeToPersist:false,registrationReady:false,publishable:false,
      error:error.message,changedPaths:changed(root)});
    writeEvidence(work,report,allOutputs);
    throw error;
  }
  report.changedPaths=changed(root);report.safeToPersist=true;
  report.prepareDurationMs=Math.round(performance.now()-prepareStarted);
  const failed=report.lanes.some(r=>['FAILED','ROLLED_BACK','STALE_DEPENDENCY'].includes(r.status));
  report.status=failed?'PREPARED_WITH_FAILURES':report.needed?'PREPARED_WITH_PENDING':report.changedPaths.length?(ready.backlogDeferred?'PREPARED_WITH_BACKLOG':'PREPARED'):(ready.backlogDeferred?'NO_OP_WITH_BACKLOG':'NO_OP');
  // The whole allowlist is listed: a write onto a newer tip may carry any of the derived files.
  writeEvidence(work,report,allOutputs);
  return report;
}

async function main() {
  const args=process.argv.slice(2),options={};let check=false,requiredOnly=false;
  for(let i=0;i<args.length;i++) {
    if(args[i]==='--check')check=true;
    else if(args[i]==='--required-only')requiredOnly=true;
    else if(['--root','--work-dir'].includes(args[i])&&args[i+1])options[args[i]==='--root'?'root':'work']=args[++i];
    else throw Error('UNKNOWN_OR_VALUELESS_ARGUMENT:'+args[i]);
  }
  // --required-only: prepare just the lanes publication needs (first save of a two-save run); the others stay needed for the full pass.
  const result=check?checkRegistration(options):await prepareRegistration({...options,requiredOnly});
  console.log(json(result));
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,
    `writer_status=${result.status}\nsafe_to_persist=${result.safeToPersist}\nregistration_ready=${result.registrationReady}\npublishable=${result.publishable}\nneeded=${result.needed}\ninput_sha=${result.inputSha}\ninput_digest=${result.inputDigest}\noutput_digest=${result.outputDigest}\n`);
  if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,
    renderRegistrationSummary(result));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
