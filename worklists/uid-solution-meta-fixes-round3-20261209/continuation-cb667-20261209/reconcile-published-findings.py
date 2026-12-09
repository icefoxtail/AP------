import json,pathlib,collections,csv,re,subprocess,argparse
parser=argparse.ArgumentParser(description='Reconcile confirmed finding+UID members against published repair ledgers; no content review or source edits.')
parser.add_argument('--repo',type=pathlib.Path,required=True)
parser.add_argument('--audit-dir',type=pathlib.Path,required=True)
parser.add_argument('--output',type=pathlib.Path,required=True)
parser.add_argument('--audit-commit',default='750f615f96217302711cb10e81f085eaa66a6acc')
parser.add_argument('--audit-batches',type=int,default=723)
args=parser.parse_args()
REPO=args.repo.resolve();AUDIT=args.audit_dir.resolve();OUT=args.output.resolve();OUT.mkdir(parents=True,exist_ok=True)
W=REPO/'worklists/uid-solution-meta-fixes-round3-20261209'
trackedLedgerPaths=set(subprocess.check_output(['git','ls-tree','-r','--name-only','HEAD','--','worklists/uid-solution-meta-fixes-20261208','worklists/uid-solution-meta-fixes-round2-20261209','worklists/uid-solution-meta-fixes-round3-20261209'],cwd=REPO,text=True).splitlines())
def readjl(p):
 for n,l in enumerate(p.read_text().splitlines(),1):
  if l.strip():yield n,json.loads(l)
def source(p):
 if not p:return ''
 return p if p.startswith('archive/') else 'archive/exams/'+p
C={}
for p in sorted((AUDIT/'confirmations').glob('*.jsonl')):
 for n,x in readjl(p):C[x['findingId']]=x
allrows={};decisions=collections.Counter()
for folder in ['findings','supplemental']:
 for p in sorted((AUDIT/folder).glob('*.jsonl')):
  for n,f in readjl(p):
   fid=f.get('findingId');conf=C.get(fid,{}) if folder=='findings' else f.get('independentConfirmation',{})
   decision=conf.get('coordinatorDecisionResult') or conf.get('result') or f.get('state')
   if decision!='CONFIRMED_REQUIRED':continue
   members=f.get('affectedRows') or [{'questionUid':f['questionUid'],'sourceOrdinal':f['sourceOrdinal']}]
   for m in members:
    uid=m['questionUid'];key=(fid or f'{folder}/{p.name}:{n}')+'|'+uid
    field=f.get('fieldPath',f.get('field',''));cat=f.get('category') or ('FOUR_SLOT_MISMATCH' if 'fourSlot' in field else 'RPM_MISMATCH' if 'rpm' in field.lower() else 'UNASSIGNED_CONFIRMED')
    meta=(cat.startswith('META') or cat in ['PT_TPL_BINDING_ERROR','RPM_MISMATCH','DIFFICULTY_MISMATCH','FOUR_SLOT_MISMATCH','SEMANTIC_TEMPLATE_MISMATCH'] or (field.startswith(('metadata','fourSlot','consumer.meta','JS.rpm'))))
    sp=source(m.get('sourceArchiveFile',f.get('sourceArchiveFile')))
    lane='meta' if meta else 'middle' if '/middle/' in sp else 'high' if '/high/' in sp else 'generated'
    allrows[key]={'memberKey':key,'findingId':fid,'questionUid':uid,'sourceArchiveFile':sp,'sourceOrdinal':m.get('sourceOrdinal',f['sourceOrdinal']),'batchId':f.get('batchId',p.stem),'category':cat,'fieldPath':field,'severity':f.get('severity','P1'),'owner':lane,'auditRecord':f'{folder}/{p.name}:{n}','groupedMember':bool(f.get('affectedRows')),'result':'OPEN','evidence':{'finding':f,'confirmation':conf,'member':m}}
# Publication manifests/readbacks prove transport. Do not equate a corrected UID with closure of its other findings.
publishedPaths=set();publishedUids=set();repairs=[]; publishedLedgerPaths=set()
for p in (W/'publications').glob('*readback.json'):
 x=json.loads(p.read_text())
 for f in x.get('files',[]):
  if isinstance(f,dict) and (f.get('matches',True)):publishedPaths.add(f.get('path',''))
g=json.loads((W/'publications/main-002-generated-readback.json').read_text())
if g.get('mainReadback',{}).get('matchesCheckpointBlob'):
 publishedPaths.add(g['path'])
 publishedUids.update(x['questionUid'] for x in g['rows'])
publishedLedgerPaths={p for p in publishedPaths if '/repairs/' in p or '/repair-drafts/' in p}
# Current main contains these correction ledgers and their paired operational files (PR4538-4551).
for p in list((W/'repairs').glob('parallel-*.jsonl')) + list((W/'repairs').glob('cb667-*.jsonl')) + list((W/'repairs').glob('*-fast-*.jsonl')):
 if str(p.relative_to(REPO)) not in trackedLedgerPaths:continue
 publishedLedgerPaths.add(str(p.relative_to(REPO)))
 for _,r in readjl(p):
  sp=source(r.get('sourceArchiveFile',r.get('sourcePath')))
  if sp:publishedPaths.add(sp)
  if r.get('changedFile'):publishedPaths.add(r['changedFile'])
for x in json.loads((W/'publications/main-002-uid-counts.json').read_text())['questions']:publishedUids.add(x['questionUid'])
for rel in ['worklists/uid-solution-meta-fixes-20261208/repair-drafts','worklists/uid-solution-meta-fixes-round2-20261209/repair-drafts','worklists/uid-solution-meta-fixes-round3-20261209/repairs']:
 for p in sorted((REPO/rel).glob('*.jsonl')):
  if str(p.relative_to(REPO)) not in trackedLedgerPaths:continue
  for n,x in readjl(p):repairs.append((str(p.relative_to(REPO)),n,x))
# Recover only already-written repairs whose recorded after-blob is exactly on current main.
# This is publication reconciliation, not a repeated content review.
paths=sorted({source(r.get('sourceArchiveFile',r.get('sourcePath'))) for _,_,r in repairs if source(r.get('sourceArchiveFile',r.get('sourcePath')))})
blobOutput=subprocess.check_output(['git','ls-tree','-rz','HEAD','--']+paths,cwd=REPO)
currentBlobs={}
for entry in blobOutput.split(b'\0'):
 if entry:
  header,path=entry.split(b'\t',1);currentBlobs[path.decode()]=header.decode().split()[2]
recoveredDirectBlobUids=set()
for path,n,r in repairs:
 uid=r.get('questionUid',r.get('uid'));sp=source(r.get('sourceArchiveFile',r.get('sourcePath')))
 expected=r.get('afterSourceGitBlob') or r.get('afterSourceBlob') or r.get('afterSourceBlobSha1')
 state=str(r.get('state',r.get('status',r.get('decision',''))))
 fields=r.get('changedFields') or list(r.get('fieldChanges',{})) or list(r.get('fields',{})) or list(r.get('after',{}))
 if uid and expected and currentBlobs.get(sp)==expected and fields and any(z in state for z in ['REPAIRED','FIXED','ACCEPTED']) and not any(z in state for z in ['UNRESOLVED','OPEN_','DISPROVED']):
  if uid not in publishedUids:recoveredDirectBlobUids.add(uid)
  publishedUids.add(uid);publishedPaths.add(sp)
closed={};sourceCompletePendingRegistration={};pendingOriginal=set();newRepairUids=set();newOperations=set();newReadbackPrs=set();held={}
for path,n,r in repairs:
 uid=r.get('questionUid',r.get('uid'));state=str(r.get('state',r.get('status',r.get('decision',''))))
 if not uid:continue
 ids=r.get('closedFindingIds',r.get('findingIds') or [])
 remaining=set(r.get('remainingFindingIds',[])+r.get('otherFindingIdsNotClosed',[]))
 fields=r.get('changedFields') or list(r.get('fieldChanges',{})) or list(r.get('fields',{})) or list(r.get('after',{}))
 positive=any(x in state for x in ['REPAIRED','FIXED','PRIOR_FIX_VERIFIED','ALREADY_RESOLVED','ALREADY_ADDRESSED','ACCEPTED']) and not any(x in state for x in ['UNRESOLVED','OPEN_','DISPROVED'])
 if '/repairs/parallel-' in path and path not in publishedLedgerPaths:continue
 if not positive:
  if any(z in state for z in ['UNRESOLVED','OPEN_','HELD','HOLD']):
   for fid in r.get('findingIds',[]):
    key=str(fid)+'|'+uid
    if key in allrows:held[key]={'repairLedger':path,'repairLine':n,'state':state,'reason':r.get('reason',r.get('implementationNote','')),'reopensFinding':r.get('reopensFinding',False)}
  continue
 if '/repairs/parallel-' in path and fields and 'ALREADY_' not in state:
  newRepairUids.add(uid);newOperations.add((r.get('repairBatch',path),uid))
 sp=source(r.get('sourceArchiveFile',r.get('sourcePath')))
 if sp and (sp in publishedPaths or uid in publishedUids or path in publishedLedgerPaths):publishedUids.add(uid)
 if state=='SOURCE_REPAIRED_REGISTRATION_PENDING' and (sp in publishedPaths or path in publishedLedgerPaths):
  for fid in r.get('findingIds',[]):
   key=str(fid)+'|'+uid
   if key not in allrows:continue
   evidence={'repairLedger':path,'repairLine':n,'repairState':state,'changedFields':fields}
   sourceCompletePendingRegistration[key]=evidence
   allrows[key]['result']='SOURCE_REPAIR_COMPLETE_REGISTRATION_PENDING'
   allrows[key]['sourceRepairEvidence']=evidence
   allrows[key]['owner']='meta'
  continue
 for fid in ids + [None for k in r.get('memberKeys',[]) if k in allrows and not allrows[k].get('findingId')]:
  key=(r.get('memberKeys') or [str(fid)+'|'+uid])[0] if fid is None else str(fid)+'|'+uid
  if key not in allrows or fid in remaining:continue
  row=allrows[key]
  if row['owner']=='meta' and not (any(str(f).startswith('fourSlot.') for f in fields) and r.get('changedFile') in publishedPaths):continue # source 4slot repaired; other canonical application still pending
  if 'ASSET_PENDING' in state and row['category'].startswith(('VISUAL','EVIDENCE')):continue
  if row['category'].startswith('VISUAL') and not any(('Image' in str(x) or 'image' in str(x) or 'asset' in str(x) or '.img' in str(x)) for x in fields) and fid not in r.get('closedFindingIds',[]):continue
  if not fields and 'ALREADY' not in state and 'PRIOR_FIX_VERIFIED' not in state:continue
  # A main ledger is not by itself evidence the underlying source was published.
  if not (sp in publishedPaths or uid in publishedUids or path in publishedLedgerPaths):continue
  evidence={'repairLedger':path,'repairLine':n,'repairState':state,'changedFields':fields}
  if row['owner']=='meta' and r.get('canonicalRegistration','').startswith('PENDING'):
   sourceCompletePendingRegistration[key]=evidence
   row['result']='SOURCE_REPAIR_COMPLETE_REGISTRATION_PENDING';row['sourceRepairEvidence']=evidence
  elif 'AWAITING_OFFICIAL_BINDING' in state or 'PARTIALLY_' in state:
   row['result']='PARTIAL_REPAIR_BINDING_PENDING';row['sourceRepairEvidence']=evidence
  else:
   closed[key]=evidence
   row['result']='PREVIOUSLY_PUBLISHED_REPAIR';row['closureEvidence']=evidence
for p in [W/'pending-followups.jsonl']:
 for n,r in readjl(p):
  for fid in r.get('remainingFindingIds',[]):
   k=fid+'|'+r['questionUid']
   if k in allrows and k not in closed:pendingOriginal.add(k)
for k,e in held.items():
 if e.get('reopensFinding'):
  allrows[k]['result']='OPEN';allrows[k]['holdEvidence']=e
 elif allrows[k]['result']=='OPEN':allrows[k]['holdEvidence']=e
for lane in ['high','middle','meta','generated']:
 rows=[r for r in allrows.values() if r['owner']==lane and r['result']=='OPEN']
 rows.sort(key=lambda r:(r['sourceArchiveFile'],r['sourceOrdinal'],r['findingId'] or r['memberKey']))
 temp=OUT/(lane+'.jsonl.tmp')
 with temp.open('w') as o:
  for r in rows:o.write(json.dumps(r,ensure_ascii=False)+'\n')
 temp.replace(OUT/(lane+'.jsonl'))
closed={k:r['closureEvidence'] for k,r in allrows.items() if r['result']=='PREVIOUSLY_PUBLISHED_REPAIR'}
compact=[{k:v for k,v in r.items() if k!='evidence'} for r in allrows.values()]
compact.sort(key=lambda r:r['memberKey'])
(W/'continuation-cb667-20261209').mkdir(exist_ok=True)
with (OUT/'full-queue.jsonl').open('w') as o:
 for r in compact:o.write(json.dumps(r,ensure_ascii=False,separators=(',',':'))+'\n')
opened=[r for r in allrows.values() if r['result']!='PREVIOUSLY_PUBLISHED_REPAIR']
summary={'auditCommit':args.audit_commit,'auditBatches':args.audit_batches,'initialMain':'a2e5a0e86876b4fbd4ab141656499ecb0bea8649','confirmedRequiredUids':len(set(r['questionUid'] for r in allrows.values())),'confirmedFindingIds':len(set(r['findingId'] for r in allrows.values() if r['findingId'])),'confirmedFindingMemberPairs':len(allrows),'missingFindingIdRecords':len([r for r in allrows.values() if not r['findingId']]),'closedFindingMemberPairs':len(closed),'remainingFindingMemberPairs':len(opened),'remainingFindingIds':len(set(r['findingId'] for r in opened if r['findingId'])),'remainingUids':len(set(r['questionUid'] for r in opened)),'historicCheckpointPublishedChangedUids':1096,'publishedUidsInReadbackAndRepairLedgers':len(publishedUids),'publishedSourceFiles':len({p for p in publishedPaths if p.startswith('archive/exams/') and p.endswith('.js')}),'publishedAssetFiles':len({p for p in publishedPaths if p.startswith('archive/assets/')}),'stillOpenOnPreviouslyRepairedUids':len(set(r['questionUid'] for r in opened)&publishedUids),'lanes':{k:{'findings':len([r for r in opened if r['owner']==k]),'uids':len(set(r['questionUid'] for r in opened if r['owner']==k)),'sources':len(set(r['sourceArchiveFile'] for r in opened if r['owner']==k))} for k in ['high','middle','meta','generated']},'method':'Use effective coordinator decision, expand only explicit affectedRows, subtract recorded published repair by finding+UID; canonical metadata remains open pending official completion; relatedUids never auto-expanded.'}
summary.update({'sourceRepairedPendingRegistrationFindingMembers':len(sourceCompletePendingRegistration),'newDistinctSourceOrCompactRepairedUids':len(newRepairUids),'newSourceOrCompactRepairOperations':len(newOperations),'heldFindingMembers':len(held),'historicalRepairUidsWithExactMainAfterBlob':len(recoveredDirectBlobUids),'queueMainCommit':subprocess.check_output(['git','rev-parse','HEAD'],cwd=REPO).decode().strip(),'workerQueueIncludes':'OPEN only; source-repaired metadata remains unresolved for canonical registration and is retained in the full queue.'})
(W/'continuation-cb667-20261209/summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n');(OUT/'summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
assert summary['closedFindingMemberPairs']+summary['remainingFindingMemberPairs']==summary['confirmedFindingMemberPairs']
(OUT/'published-uids.json').write_text(json.dumps(sorted(publishedUids)))
print(json.dumps(summary,ensure_ascii=False,indent=2))
