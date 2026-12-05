"""Count exact catalog IDs and terminal executions, not UC requirement coverage."""
import datetime
import json
from pathlib import Path
import subprocess

repo=Path(__file__).resolve().parents[3]
root=repo/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
listing=json.loads(subprocess.check_output(['node','test/selenium/tools/capture-35uc.mjs','--list'],cwd=repo,text=True,encoding='utf-8'))
definitions={c['id']:{**c,'uc':g['uc']} for g in listing['groups'] for c in g['cases']}
assert len(definitions)==listing['total']
latest={}
for path in root.glob('*/summary.json'):
    summary=json.loads(path.read_text(encoding='utf-8'))
    for case in summary['results']:
        if case['id'] not in definitions:continue
        key=(summary['device'],case['id'])
        if key not in latest or case.get('finishedAt','')>latest[key][1].get('finishedAt',''):
            latest[key]=(path.parent,case,summary)
rows=[]
for device in ['pc','tablet','mobile']:
    for case_id,definition in definitions.items():
        row=dict(device=device,caseId=case_id,uc=definition['uc'],procedureImplemented=definition['procedure'],rawStatus='NOT_EXECUTED',hasAnyImage=False,allUseCaseFlows='NOT_VERIFIED',cloudResultPublication='NOT_EVALUATED_BY_THIS_INVENTORY')
        if (device,case_id) in latest:
            run,case,summary=latest[(device,case_id)]
            images=case.get('screenshots',[])
            row.update(rawStatus=case['status'],run=run.name,execution=f"{run.name}/{case_id}/execution.json",finishedAt=case.get('finishedAt'),hasAnyImage=bool(images),images=len(images),recordedExecutionSteps=sum(s.get('phase')=='Execution' for s in case['log']),reason=case.get('reason'),procedureSha256=summary['source']['procedureSha256'],deployment=summary.get('deployment'))
        rows.append(row)
totals=[]
for device in ['pc','tablet','mobile']:
    data=[r for r in rows if r['device']==device]
    totals.append(dict(device=device,catalogIds=len(data),executedIds=sum(r['rawStatus']!='NOT_EXECUTED' for r in data),idsWithAnyImage=sum(r['hasAnyImage'] for r in data),notExecuted=sum(r['rawStatus']=='NOT_EXECUTED' for r in data),noImages=sum(not r['hasAnyImage'] for r in data),rawStatuses={s:sum(r['rawStatus']==s for r in data) for s in ['PASSED','FAILED','BLOCKED','SKIPPED','NOT_EXECUTED']}))
report=dict(at=datetime.datetime.now(datetime.timezone.utc).isoformat(),scope='Current capture catalog IDs including visual additions; journeys are separate. Image presence and catalog execution are not every-SRS-branch coverage or release acceptance.',totals=totals,rows=rows)
(root/'CATALOG_EXECUTION_INVENTORY.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
lines=['# Kiểm kê lượt chạy theo ID catalog','','Cập nhật UTC: '+report['at'],'','Một ID có ảnh có thể mới chỉ tới bước đăng nhập hoặc dừng vì procedure; không dùng bảng này để kết luận UC đã đủ luồng, PASS release, viewport đã xác minh hay kết quả đã công bố Qase. Chỉ lấy lượt kết thúc mới nhất từng ID/cấu hình, không cộng trùng các lần chạy lại. E2E journeys được báo riêng.','','| Cấu hình | ID catalog | Đã có kết quả | Có ít nhất một ảnh | Chưa chạy | Chưa có ảnh |','|---|---:|---:|---:|---:|---:|']
for t in totals:lines.append(f"| {t['device']} | {t['catalogIds']} | {t['executedIds']} | {t['idsWithAnyImage']} | {t['notExecuted']} | {t['noImages']} |")
lines+=['','[Dữ liệu từng ID và liên kết execution](CATALOG_EXECUTION_INVENTORY.json). Đọc riêng source SRS, ma trận ngữ nghĩa, trạng thái procedure, oracle và giới hạn bằng chứng trước nghiệm thu.']
(root/'CATALOG_EXECUTION_INVENTORY.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
print(json.dumps(totals))
