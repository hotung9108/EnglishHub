"""Build an offline, searchable library from local evidence. Never executes tests."""
import json, os, re, hashlib, csv
from pathlib import Path
from datetime import datetime, timezone
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'test/reports'
SKIP={'node_modules','.git','__pycache__','.venv','deps','site-packages'}
ROOTS=['test/reports','test/selenium/reports','test/manual/reports','test/api','test/archive','production_artifacts/test_reports','../../outputs/TSR_ENGLISHHUB_2026-11-14']
def load(p):
 try:return json.loads(p.read_text(encoding='utf-8-sig'))
 except Exception:return None
def link(p):return os.path.relpath(p,OUT).replace('\\','/')
def clean(s):
 s=str(s or '')
 s=re.sub(r'(?i)Bearer\s+\S+','Bearer [REDACTED]',s)
 s=re.sub(r'eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+','[JWT REDACTED]',s)
 s=re.sub(r'(https?://[^\s?]+)\?[^\s]+',r'\1?[REDACTED]',s)
 return s[:6000]
def main():
 index=load(ROOT/'test/selenium/catalog/case-index.json') or {}
 defs={c['id']:c for c in load(ROOT/'test/selenium/catalog/cases.json')['cases']}
 for c in load(ROOT/'test/manual/pm-decisions-2026-11-21/cases.json')['cases']:defs[c['id']]=c
 issues=load(ROOT/'production_artifacts/test_reports/QA29_QASE_SYNC_2026-11-22/case-issue-map-reviewed.json') or {}
 qases=load(ROOT/'production_artifacts/test_reports/QA29_QASE_SYNC_2026-11-22/qase-cases-after.json') or []
 qmap={str(x['id']):x for x in qases}
 artifacts=[]; rows=[]; warnings=[]; visited=set(); runmeta={}
 for scope in ROOTS:
  start=ROOT/scope
  if not start.exists():continue
  for base,dirs,files in os.walk(start,followlinks=False):
   dirs[:]=[d for d in dirs if d not in SKIP and not d.startswith('.') and not (getattr((Path(base)/d).lstat(),'st_file_attributes',0)&0x400)]
   for name in files:
    p=Path(base)/name
    if p.resolve() in visited:continue
    visited.add(p.resolve())
    if p.suffix.lower() not in {'.html','.htm','.json','.csv','.xml','.log','.md','.pdf','.txt'}:continue
    if p.name in {'portal.html','portal-data.json','portal-inventory.csv','portal-build.json','index.html'} and p.parent==OUT:continue
    if 'catalog' in p.relative_to(OUT).parts[:1] if p.is_relative_to(OUT) else False:continue
    if re.search(r'environment|fixture|credential|token|cookie|storage.?state|execution\.json|upload\.b64',name,re.I):continue
    rel=link(p); category='Lighthouse' if 'lighthouse' in str(p).lower() else 'Selenium' if 'selenium/reports' in p.as_posix() else 'Bàn giao' if 'production_artifacts' in p.as_posix() else 'API' if 'test/api' in p.as_posix() else 'Lịch sử'
    artifacts.append({'path':rel,'name':name,'category':category,'bytes':p.stat().st_size,'modified':datetime.fromtimestamp(p.stat().st_mtime,timezone.utc).isoformat()})
    if p.suffix!='.json' or not (re.search(r'summary|result',name,re.I)) or p.stat().st_size>25_000_000:continue
    data=load(p)
    if not isinstance(data,dict):warnings.append({'path':rel,'reason':'Không đọc được đối tượng JSON'});continue
    results=data.get('results')
    if not isinstance(results,list):
     if data.get('status') and (data.get('id') or data.get('caseId')):results=[data]
     else:continue
    run=link(p.parent); runmeta[run]={'name':run,'date':data.get('startedAt') or data.get('generatedAt') or '', 'sha':data.get('localSha') or data.get('procedureSha256') or '', 'aggregated':bool(data.get('executions') or data.get('sourceRuns') or data.get('currentProcedureSha256'))}
    for n,r in enumerate(results):
     if not isinstance(r,dict):continue
     cid=str(r.get('id') or r.get('caseId') or r.get('case_id') or '')
     status=str(r.get('status') or '').upper()
     if not cid or not status:continue
     ref=defs.get(cid,{}) ; meta=index.get(cid,{})
     qid=meta.get('qaseCaseId'); q=qmap.get(str(qid),{})
     uc=r.get('requirement') or r.get('uc') or ref.get('requirement') or ''
     if isinstance(uc,list):uc=' '.join(uc)
     images=r.get('screenshots') or ([r['screenshot']] if r.get('screenshot') else [])
     images=[link((p.parent/i).resolve()) for i in images if isinstance(i,str) and (p.parent/i).is_file()]
     execution=p.parent/cid/'execution.json'
     err=r.get('error') or r.get('reason') or r.get('message') or ''
     if isinstance(err,dict):err=err.get('message') or json.dumps(err,ensure_ascii=False)
     report=p.parent/str(r.get('report') or 'index.html')
     rows.append({'id':cid,'title':clean(r.get('title') or r.get('label') or ref.get('title') or cid),'uc':str(uc),'status':status,'run':run,'date':r.get('startedAt') or data.get('startedAt') or data.get('generatedAt') or '', 'category':category,'summary':rel,'report':link(report) if report.is_file() else rel,'execution':link(execution) if execution.is_file() else '', 'images':images,'error':clean(err),'expected':clean(r.get('expected') or ref.get('expected')),'steps':clean(r.get('steps') or ref.get('steps')),'qaseId':qid,'qaseTitle':q.get('title',''),'issues':issues.get(cid,[]),'sha':str(runmeta[run]['sha']),'aggregated':runmeta[run]['aggregated'],'score':r.get('score'),'browser':r.get('browserName') or r.get('browser') or ''})
 # Keep copied/aggregated results visible and explicitly marked; never merge them into a pass rate.
 rows.sort(key=lambda x:str(x['date']),reverse=True)
 payload={'generatedAt':datetime.now(timezone.utc).isoformat(),'roots':ROOTS,'rows':rows,'artifacts':artifacts,'runs':runmeta,'warnings':warnings,'ucNames':load(ROOT/'test/selenium/reports/catalog.json').get('requirementNames',{})}
 caseDefinitions=[]
 for cid,ref in defs.items():
  history=[r for r in rows if r['id']==cid]
  meta=index.get(cid,{})
  qid=meta.get('qaseCaseId');q=qmap.get(str(qid),{})
  latest=history[0] if history else {}
  caseDefinitions.append({**{'run':'','date':'','error':'','sha':'','aggregated':False,'images':[],'execution':'','browser':'','summary':link(ROOT/'test/selenium/catalog/cases.json'),'report':link(ROOT/'test/selenium/catalog/cases.json')},**latest,'id':cid,'title':ref.get('title',cid),'uc':ref.get('requirement') or meta.get('requirement',''),'status':latest.get('status','NO_RESULT'),'qaseId':qid,'qaseTitle':q.get('title',''),'issues':issues.get(cid,[]),'expected':clean(ref.get('expected')),'steps':clean(ref.get('steps')),'category':'Selenium' if not cid.startswith('PM_MAN_') else 'Bàn giao'})
 known={r['id'] for r in caseDefinitions}
 for r in rows:
  if r['id'] not in known:
   caseDefinitions.append(r);known.add(r['id'])
 payload['caseDefinitions']=caseDefinitions
 raw=json.dumps(payload,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
 (OUT/'portal-data.json').write_text(raw,encoding='utf-8')
 template=(ROOT/'test/scripts/report-library.html').read_text(encoding='utf-8')
 (OUT/'portal.html').write_text(template.replace('__DATA__',raw),encoding='utf-8')
 with (OUT/'portal-inventory.csv').open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=['path','name','category','bytes','modified']);w.writeheader();w.writerows(artifacts)
 stats={'generatedAt':payload['generatedAt'],'artifacts':len(artifacts),'resultRecords':len(rows),'runGroups':len(runmeta),'uniqueCaseIds':len(set(r['id'] for r in rows)),'warnings':len(warnings),'htmlBytes':(OUT/'portal.html').stat().st_size}
 (OUT/'portal-build.json').write_text(json.dumps(stats,indent=2),encoding='utf-8'); print(json.dumps(stats))
if __name__=='__main__':main()
