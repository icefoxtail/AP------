import csv,hashlib,json,os,pathlib,shutil,subprocess,sys
from pathlib import Path
root=Path.cwd();base=Path(__file__).resolve().parent
groups=json.loads((base/'groups.json').read_text());shard=int(sys.argv[1]);parts=4
assert 0<=shard<parts<=len(groups)
packet=Path(os.environ['RUNNER_TEMP'])/'svg-input';out=Path(os.environ['RUNNER_TEMP'])/'svg-evidence';out.mkdir(exist_ok=True);stats={}
def blob(data):return hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()
def inside(path,parent):
 path=path.resolve();parent=parent.resolve();assert path.is_relative_to(parent);return path
def copyfig(source,destination):
 path=inside(root/source,root/'.tmp');destination.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(path,destination)
for i,group in enumerate(groups):
 if i%parts!=shard:continue
 key=group[0]['key'];groupName=key+'-'+str(len(group));manifest=packet/groupName;manifest.mkdir(parents=True);items=[]
 for row in group:
  k=row['key'];source=inside(root/row['sourcePath'],root/'archive/exams');plan=inside(root/row['planPath'],root/'archive');assert plan.is_relative_to(root/'archive/exams') or plan.is_relative_to(root/'archive/tools/geometry-equation');assert blob(source.read_bytes())==row['sourceBlob'] and blob(plan.read_bytes())==row['planBlob']
  dest=manifest/k;dest.mkdir();shutil.copyfile(plan,dest/'plan.json');items.append(dict(dir=k,figureRole='solution',sourcePath=row['sourcePath'],ordinal=row['questionId']))
 Path(str(manifest)+'.manifest.json').write_text(json.dumps({'items':items},ensure_ascii=False));result=packet/('result-'+key);result.mkdir()
 cmd=['node',str(root/'archive/tools/geometry-equation/production/render-plan.mjs'),'--manifest',str(manifest),'--out',str(result),'--exam-batch','3']
 proc=subprocess.run(cmd);evidence=out/'results'/groupName;evidence.mkdir(parents=True)
 for row in group:
  k=row['key'];name=k+'-result.json';rf=result/name
  if not rf.is_file():
   (evidence/name).write_text(json.dumps({'status':'ENVIRONMENT_RETRY','stage':'runner','code':'RENDER_PROCESS_WITHOUT_RESULT','exitCode':proc.returncode}));stats['ENVIRONMENT_RETRY']=stats.get('ENVIRONMENT_RETRY',0)+1;continue
  r=json.loads(rf.read_text());status=r['status'];stats[status]=stats.get(status,0)+1;shutil.copyfile(rf,evidence/name)
  if status=='ARCHIVE_BOUND':
   svg=result/(k+'-solution.svg');shutil.copyfile(svg,evidence/svg.name);s=json.loads((result/(k+'-state.json')).read_text());cap=s['capture'];pic=cap['paths']['screenshots']['image'];copyfig(pic,out/'captures'/k/(k+'.png'))
   state={'meta':s['meta'],'identity':s.get('identity'),'plan':{x:s['plan'].get(x) for x in ['capability','caption','accessibilityDescription']},'capture':{**{x:cap[x] for x in ['status','expectedDisplayScale','observedDisplayScale','displayScaleDeltaCssPx','publication','productionAuthorized'] if x in cap},'sizeClass':cap.get('sizeClass',r.get('sizeClass')),'solutionImageScale':cap.get('solutionImageScale',r.get('solutionImageScale')),'checks':cap['checks'],'phone':{'status':cap['phone'].get('status',cap['phone'].get('verdict'))},'paths':{'screenshots':{'image':'captures/'+k+'/'+k+'.png'}}},'svgSha256':hashlib.sha256(svg.read_bytes()).hexdigest(),'sourceBlob':row['sourceBlob'],'planBlob':row['planBlob']};(evidence/(k+'-state.json')).write_text(json.dumps(state,ensure_ascii=False))
 # Remove only this runner's temporary browser captures after saving this group's evidence.
 for d in (root/'.tmp/archive').glob('pilot-*'):
  if d.is_dir() and not d.is_symlink():shutil.rmtree(d)
 shutil.rmtree(result);shutil.rmtree(manifest);print(groupName,stats,flush=True)
(out/'summary.json').write_text(json.dumps({'shard':shard,'parts':parts,'counts':stats,'engine':os.environ['GITHUB_SHA']},indent=2))
