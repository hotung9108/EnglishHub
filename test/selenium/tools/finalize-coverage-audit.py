"""Freeze portable evidence for the completed audit; retain all historical raw reports."""
import csv, hashlib, json, shutil
from datetime import datetime, timezone
from pathlib import Path

ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130'
REPORTS=ROOT/'test/selenium/reports'

def load(path): return json.loads(path.read_text(encoding='utf-8-sig'))
def digest(path): return hashlib.sha256(path.read_bytes()).hexdigest()

def finalize():
    latest={}
    runs=[]
    for folder in sorted(REPORTS.glob('coverage-audit*-20261130')):
        path=folder/'summary.json'
        if not path.exists():continue
        run=load(path)
        if not run.get('finishedAt'):
            raise RuntimeError('Wait for fixture cleanup: '+folder.name)
        runs.append({'source':str(path.relative_to(ROOT)), 'runId':run['runId'], 'finishedAt':run['finishedAt'],
                     'counts':run['counts'],'cleanupDisposition':run.get('cleanupDisposition'),
                     'retainedFixtures':run.get('retainedFixtures',[]),'cleanupErrors':run.get('cleanupErrors',[]),
                     'procedureSha256':run.get('procedureSha256')})
        for case in run['results']:
            previous=latest.get(case['id'])
            if previous is None or case.get('startedAt','')>previous[0].get('startedAt',''):
                latest[case['id']]=(case,folder,run)
    copied=[]
    result_rows=[]
    index=load(ROOT/'test/selenium/catalog/case-index.json')
    for case_id,(case,folder,run) in sorted(latest.items()):
        source=folder/case_id
        target=OUT/'evidence'/case_id
        target.mkdir(parents=True,exist_ok=True)
        for item in source.iterdir():
            if item.is_file() and item.suffix in ('.json','.png'):
                dest=target/item.name
                shutil.copy2(item,dest)
                copied.append({'path':str(dest.relative_to(OUT)).replace('\\','/'),'sha256':digest(dest)})
        file=index[case_id]['sourceFile']
        actual=ROOT/'test/selenium'/file
        expected=run.get('procedureFiles',{}).get(file)
        result_rows.append({'caseId':case_id,'qaseId':case.get('qaseCaseId'),'status':case['status'],
                            'reason':case.get('reason'),'startedAt':case['startedAt'],
                            'execution':str((target/'execution.json').relative_to(OUT)).replace('\\','/'),
                            'rawRun':str((folder/'summary.json').relative_to(ROOT)).replace('\\','/'),
                            'sourceFile':file,'sourceFileStillMatches':digest(actual)==expected if expected else None,
                            'deployedSha':'NOT_VERIFIED'})
    output={'capturedAt':datetime.now(timezone.utc).isoformat(),'runs':runs,'latestResults':result_rows,
            'evidenceFiles':copied,'historicalResultsPreserved':True,
            'scope':'Latest audit observations only; not a full-suite or verified-release acceptance result.'}
    (OUT/'execution-evidence.json').write_text(json.dumps(output,ensure_ascii=False,indent=2),encoding='utf-8')
    text=['# Kết quả thực thi audit và cleanup','',
          'Chọn latest theo case ID và thời gian bắt đầu, giữ nguyên toàn bộ raw run. Không phải full-suite hoặc nghiệm thu release đã chốt SHA.','',
          '| Case | Qase | Kết quả | Source case còn khớp run | Bằng chứng |',
          '|---|---:|---|---|---|']
    for row in result_rows:
        text.append('| '+row['caseId']+' | '+str(row['qaseId'])+' | '+row['status']+' | '+str(row['sourceFileStillMatches'])+' | [execution]('+row['execution']+') |')
    text+=['','## Cleanup','']
    for run in runs:
        text.append('- '+run['runId']+': '+str(run['cleanupDisposition'])+'; retained '+str([(x.get('type'),x.get('id'),x.get('state')) for x in run['retainedFixtures']])+'.')
    text+=['','Lighthouse giữ class765 ARCHIVED với0cleanup errors. Các lớp Selenium ARCHIVED được liệt kê riêng ở từng run phía trên; ARCHIVED không có nghĩa đã xóa. Không tự purge DB.','',
           'Các timeout picker/selector và đếm roster lặp ở lượt cũ được sửa rồi retest, không gọi là bug sản phẩm. Bản mới vẫn quan sát HTTP201 ở student151 và submission SUBMITTED sau khi grading COMPLETED. Chi tiết ở README và DEFINITION_DRIFT.']
    (OUT/'EXECUTION.md').write_text('\n'.join(text)+'\n',encoding='utf-8')
    print(json.dumps({'cases':len(result_rows),'passed':sum(x['status']=='PASSED' for x in result_rows),
                      'failed':sum(x['status']=='FAILED' for x in result_rows),'evidenceFiles':len(copied),
                      'cleanupErrors':sum(len(x['cleanupErrors']) for x in runs)}))

if __name__=='__main__':finalize()
