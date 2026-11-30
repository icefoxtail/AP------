import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {Readable,Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {createWriteStream} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {proofFromBlobs} from './archive-progress-content-proof.mjs';
import {validSha} from './archive-progress-core.mjs';
const script=fileURLToPath(new URL('../../.github/scripts/archive-progress-site-snapshot.py',import.meta.url));
const limit=256*1024*1024;
async function getSigned(client,url){
 const response=await client.fetchImpl(url,{headers:client.headers,redirect:'manual'});
 if(![301,302,303,307,308].includes(response.status))return null;
 const location=response.headers.get('location');
 if(!location||!location.startsWith('https://')||new URL(location).hostname==='api.github.com')return null;
 return location;
}
async function download(client,artifact,pathToFile,byteLimit=limit){
 if(!artifact||!Number.isFinite(artifact.size_in_bytes)||artifact.size_in_bytes>byteLimit)return false;
 const location=await getSigned(client,client.origin+'/actions/artifacts/'+artifact.id+'/zip');
 if(!location)return false;
 const response=await client.fetchImpl(location); // No authentication headers forwarded
 if(!response.ok||!response.body)return false;
 let size=0;
 const guard=new Transform({transform(buf,_encoding,callback){size+=buf.length;callback(size>byteLimit?Error('Artifact size limit'):null,buf);}});
 await pipeline(Readable.fromWeb(response.body),guard,createWriteStream(pathToFile));
 return true;
}
const withTemp=async fn=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'archive-progress-proof-'));
 try{return await fn(temp);}finally{fs.rmSync(temp,{recursive:true,force:true});}
};
const contextOf=raw=>Object.fromEntries(raw.split(/\r?\n/).filter(x=>x.includes('=')).map(x=>[x.slice(0,x.indexOf('=')),x.slice(x.indexOf('=')+1)]));
const persistedRegistrationStep='Bind the persisted snapshot before any publication handoff';
const registrationEvidenceStep='Upload registration evidence including isolated failures and no-op decisions';
const nativeRegistrationLimit=8*1024*1024;

function hasSuccessfulRegistrationBinding(run,jobs){
 if(run.branch!=='main'||run.conclusion!=='success'||!['push','schedule','workflow_dispatch'].includes(run.event))return false;
 const matches=(jobs||[]).filter(job=>job.name==='register');
 if(matches.length!==1||matches[0].conclusion!=='success')return false;
 return [persistedRegistrationStep,registrationEvidenceStep].every(name=>{
  const steps=(matches[0].steps||[]).filter(step=>step.name===name);
  return steps.length===1&&steps[0].conclusion==='success';
 });
}

function registeredSnapshotFromReport(raw){
 const report=JSON.parse(raw);
 if(report?.schemaVersion!=='archive-registration-writer-v1'||report.mode!=='check'||!validSha(report.inputSha)||
    report.publishable!==true||report.registrationReady!==true||report.needed!==false||
    report.backlogDeferred!==false||report.status!=='REGISTERED')return null;
 return report.inputSha;
}

async function registrationProofFromCommit(run,client,sha,native=false){
 if(native&&sha!==run.sha){
  if(!validSha(run.sha))return null;
  const source=await client.api('/compare/'+run.sha+'...'+sha+'?per_page=1');
  if(source?.status!=='ahead')return null;
 }
 const reach=await client.api('/compare/'+sha+'...main');
 if(!['ahead','identical'].includes(reach?.status))return null;
 const object=await client.api('/git/commits/'+sha);
 const tree=await client.api('/git/trees/'+object.tree.sha+'?recursive=1');
 if(tree.truncated||!Array.isArray(tree.tree))return null;
 const files={};
 for(const item of tree.tree)if(item.type==='blob'&&validSha(item.sha))files[item.path]=item.sha;
 return {schema:2,run_id:run.id,run_attempt:run.attempt,sourceSha:sha,...proofFromBlobs(files),
  actualDeployed:false,evidenceSource:native?'native-registration-report':'trusted-git-tree',
  ...(native?{triggerSha:run.sha}:{})};
}
// Only a successful remote push, or an explicit no-change at a verified main
// commit, establishes the registration outcome. A discarded local commit never does.
export async function registeredGitProof(run,client,cachedProof=null,artifacts=null){
 if(cachedProof?.schema===2&&cachedProof.run_id===run.id&&cachedProof.run_attempt===run.attempt&&
    validSha(cachedProof.sourceSha)&&cachedProof.registry&&cachedProof.evidenceSource!=='diagnostics-and-deploy-job'&&
    (!run.nativeRegistration||cachedProof.evidenceSource==='native-registration-report'&&cachedProof.triggerSha===run.sha)){
  // Previously authenticated commit: inspect only its current tree, not the job log or ZIP again.
  return registrationProofFromCommit(run,client,cachedProof.sourceSha,run.nativeRegistration===true);
 }
 const jobs=await client.api('/actions/runs/'+run.id+'/attempts/'+run.attempt+'/jobs?per_page=100');
 if(hasSuccessfulRegistrationBinding(run,jobs.jobs)){
  const candidates=artifacts??(await client.api('/actions/runs/'+run.id+'/artifacts?per_page=100')).artifacts??[];
  const expected='archive-main-registration-'+run.id+'-'+run.attempt;
  const matches=candidates.filter(item=>item.name===expected&&!item.expired);
  if(matches.length!==1)return null;
  return withTemp(async tmp=>{
   const zip=path.join(tmp,'registration.zip');
   if(!(await download(client,matches[0],zip,nativeRegistrationLimit)))return null;
   const raw=execFileSync('unzip',['-p',zip,'persisted/report.json'],{encoding:'utf8',maxBuffer:1024*1024,timeout:30000});
   const sha=registeredSnapshotFromReport(raw);
   return sha?registrationProofFromCommit(run,client,sha,true):null;
  });
 }
 if(run.nativeRegistration)return null;
 const sync=(jobs.jobs||[]).find(x=>x.name==='sync');
 if(!sync||sync.conclusion!=='success')return null;
 const location=await getSigned(client,client.origin+'/actions/jobs/'+sync.id+'/logs');
 if(!location)return null;
 const logResponse=await client.fetchImpl(location);
 if(!logResponse.ok)return null;
 const raw=await logResponse.text();
 if(raw.length>5*1024*1024)return null;
 // Strip ANSI and GitHub timestamp prefixes, preserving execution order.
 const lines=raw.replace(/\x1b\[[0-9;]*m/g,'').split(/\r?\n/)
  .map(s=>s.replace(/^\d{4}-\d\d-\d\dT[^ ]+\s+/,''));
 let candidate=null,reset=null,accepted=null;
 for(const line of lines){
  const created=/\[main ([a-f0-9]{7,40})\] chore\(archive\): sync registration artifacts(?: \[skip ci\])?/.exec(line);
  if(created)candidate=created[1];
  const resetMatch=/HEAD is now at ([a-f0-9]{7,40})\b/.exec(line);
  if(resetMatch)reset=resetMatch[1];
  const pushed=/\b([a-f0-9]{7,40})\.\.([a-f0-9]{7,40})\s+HEAD -> main\b/.exec(line);
  if(pushed&&candidate&&candidate.startsWith(pushed[2]))accepted=candidate;
  if(line.includes('Latest main already has the generated registration.'))accepted=reset;
  if(line.includes('Archive registration artifacts already current.'))accepted=run.sha;
 }
 if(!accepted)return null;
 const commit=await client.api('/commits/'+accepted);
 const sha=commit?.sha;
 if(!validSha(sha)||!sha.startsWith(accepted))return null;
 // For a no-change path the already-present remote commit may have any message.
 if(candidate&&accepted===candidate&&!/^chore\(archive\): sync registration artifacts/.test(commit.commit?.message||''))return null;
 // A successful push or no-change is only accepted if GitHub confirms the
 // referenced commit is in main's current ancestry (not a discarded local HEAD).
 return registrationProofFromCommit(run,client,sha);
}
export function verifiedReleaseSnapshot(raw,run,jobs,isAncestor){
 const rows=raw.split(/\r?\n/).filter(x=>x.includes('='));const fields={};
 for(const key of ['run_id','run_attempt','source_sha','verified_release_main_sha','workflow_sha','event','release_gate']){
  const found=rows.filter(x=>x.startsWith(key+'='));if(found.length!==1)return null;fields[key]=found[0].slice(key.length+1);
 }
 if(run.event!=='workflow_dispatch'||run.branch!=='main'||run.conclusion!=='success'||fields.run_id!==String(run.id)||
  fields.run_attempt!==String(run.attempt)||fields.event!==run.event||fields.workflow_sha!==run.sha||!validSha(fields.source_sha)||
  fields.verified_release_main_sha!==fields.source_sha||fields.release_gate!=='RELEASE_GATE_PASS'||!isAncestor(fields.source_sha,run.sha))return null;
 const match=name=>(jobs||[]).filter(j=>j?.name===name),build=match('Build and verify the student release'),deploy=match('Deploy the verified student release');
 const pass=(job,name)=>{const rows=(job.steps||[]).filter(s=>s.name===name);return rows.length===1&&rows[0].conclusion==='success';};
 if(build.length!==1||deploy.length!==1||build[0].conclusion!=='success'||deploy[0].conclusion!=='success'||
  !pass(build[0],'Pages release gate')||!pass(build[0],'Seal the exact registered and verified package receipt')||!pass(deploy[0],'Deploy Pages artifact'))return null;
 return fields.source_sha;
}
export async function deployedSiteProof(run,client,cachedProof=null){
 return withTemp(async tmp=>{
  const response=await client.api('/actions/runs/'+run.id+'/artifacts?per_page=100');
  const artifacts=response.artifacts||[];
  const reusable=cachedProof?.schema===2&&cachedProof.run_id===run.id&&
   cachedProof.run_attempt===run.attempt&&(cachedProof.sourceSha===run.sha||cachedProof.triggerSha===run.sha)&&cachedProof.deploymentJobVerified===true;
  const matchingArtifacts=artifacts.filter(a=>a.name==='archive-pages-release-evidence-'+run.id+'-'+run.attempt);
  if(matchingArtifacts.length>1)return {status:'transient',reason:'증거 실행/차수/SHA 불일치'};
  const found=matchingArtifacts[0];
  if(!reusable&&found?.expired)return {status:'permanent',reason:'증거 만료'};
  if(!reusable&&!found)return {status:'transient',reason:'배포 진단 증거 없음'};
  let sourceSha=reusable?cachedProof.sourceSha:run.sha;
  if(!reusable){
   const diagnosticZip=path.join(tmp,'diagnostics.zip');
   if(found.size_in_bytes>limit)return {status:'permanent',reason:'증거 크기 초과'};
   if(!(await download(client,found,diagnosticZip)))return {status:'transient',reason:'증거 다운로드 실패'};
   const rawContext=execFileSync('unzip',['-p',diagnosticZip,'context.txt'],{encoding:'utf8',maxBuffer:65536});
   const context=contextOf(rawContext);
   if(context.run_id!==String(run.id)||context.run_attempt!==String(run.attempt)||!validSha(context.source_sha))
    return {status:'transient',reason:'증거 실행/차수/SHA 불일치'};
   const jobs=await client.api('/actions/runs/'+run.id+'/attempts/'+run.attempt+'/jobs?per_page=100');
   if(context.source_sha!==run.sha){
    const ancestor=(a,b)=>{try{execFileSync('git',['merge-base','--is-ancestor',a,b],{stdio:'ignore'});return true;}catch{return false;}};
    sourceSha=verifiedReleaseSnapshot(rawContext,run,jobs.jobs,ancestor);
    if(!sourceSha)return {status:'transient',reason:'증거 실행/차수/SHA 불일치'};
   }else{
    const deploy=(jobs.jobs||[]).find(j=>j.name==='Deploy the verified student release');
    if(!deploy||deploy.conclusion!=='success'||!(deploy.steps||[]).some(s=>s.name==='Deploy Pages artifact'&&s.conclusion==='success'))
     return {status:'transient',reason:'배포 결과 단계 미검증'};
   }
  }
  // This witness is already authenticated. A later Pages artifact/API/stream
  // exception must not discard the successful deployment-job observation.
  const proof={schema:2,run_id:run.id,run_attempt:run.attempt,sourceSha,triggerSha:run.sha,
   deploymentJobVerified:true,actualDeployed:false,evidenceSource:'diagnostics-and-deploy-job',exams:{}};
  const partial=reason=>({status:'verified',proof:{...proof,fileProofReason:reason}});
  try{
   const attemptInfo=await client.api('/actions/runs/'+run.id+'/attempts/'+run.attempt);
   const started=Date.parse(attemptInfo.run_started_at),finished=Date.parse(attemptInfo.updated_at||run.at);
   if(!Number.isFinite(started)||!Number.isFinite(finished))return partial('배포 파일 산출물 미식별');
   const candidates=artifacts.filter(a=>a.name==='github-pages'&&Date.parse(a.created_at)>=started&&Date.parse(a.created_at)<=finished+600000);
   if(candidates.length!==1)return partial('배포 파일 산출물 미식별');
   if(candidates[0].expired)return partial('Pages ZIP 만료');
   if(candidates[0].size_in_bytes>limit)return partial('Pages ZIP 크기 초과');
   const siteZip=path.join(tmp,'site.zip');
   if(!(await download(client,candidates[0],siteZip)))return partial('Pages ZIP 다운로드 실패');
   const raw=execFileSync('python3',[script,siteZip],{encoding:'utf8',maxBuffer:32*1024*1024,timeout:240000});
   const files=JSON.parse(raw);
   return {status:'verified',proof:{...proof,...proofFromBlobs(files),actualDeployed:true,
    evidenceSource:'uploaded-pages-artifact'}};
  }catch(error){
   // The streaming guard also protects against a falsely reported small ZIP.
   // Oversized/expired file evidence is terminal; network/stream errors retry.
   return partial(error?.message==='Artifact size limit'?'Pages ZIP 크기 초과':'Pages ZIP 다운로드 실패');
  }
 });
}
