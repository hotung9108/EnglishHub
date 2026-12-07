"""Review the explicit expired-session branch; preserve legacy design conclusions."""
import hashlib
import json
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[3]/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
source=json.loads((root/'pc-2026-12-03T09-25-58-021Z/srs-branch-checklist.json').read_text(encoding='utf-8'))
branch=next(b for b in source['items'] if b['branchId']=='UC002-ALTERNATIVE-01')
rows=[]
for device in ['pc','tablet','mobile']:
    candidates=[]
    for p in root.glob(device+'-*/summary.json'):
        s=json.loads(p.read_text(encoding='utf-8'))
        for case in s['results']:
            if case['id']=='LOGOUT_004':candidates.append((case.get('finishedAt',''),p.parent,case,s))
    row=dict(branchId=branch['branchId'],device=device,requirement=branch['requirement'],status='NOT_VERIFIED')
    if candidates:
        _,run,case,summary=max(candidates,key=lambda x:x[0])
        row.update(run=run.name,rawStatus=case['status'],reason=case.get('reason'),execution=f'{run.name}/LOGOUT_004/execution.json')
        required=['natural-expiry-fixture.json','naturally-expired-token-denied.json','expired-session-ui-redirect.json']
        if case['status']=='PASSED' and all((run/'LOGOUT_004'/n).exists() for n in required):
            fixture=json.loads((run/'LOGOUT_004'/required[0]).read_text())
            denied=json.loads((run/'LOGOUT_004'/required[1]).read_text())
            redirect=json.loads((run/'LOGOUT_004'/required[2]).read_text())
            assert denied['status'] in [401,403] and denied['expiresAt']==fixture['expiresAt'] and denied['observedAt']>=denied['expiresAt']
            assert redirect['url'].endswith('/login') and fixture['storageUnchanged'] is True
            proof=run/'procedure-source/cases/01-auth-profile/uc002/auth.cases.js'
            fingerprints=json.loads((run/'procedure-files.json').read_text())['files']
            assert hashlib.sha256(proof.read_bytes()).hexdigest()==fingerprints['cases/01-auth-profile/uc002/auth.cases.js']
            for image in case['screenshots']:
                if 'fullpage' not in image:
                    with Image.open(run/image) as im:assert im.size==(summary['profile']['width'],summary['profile']['height'])
            row.update(status='SCOPED_EXECUTION_EVIDENCE_VERIFIED',expiresAt=denied['expiresAt'],serverDeniedAt=denied['observedAt'],serverStatus=denied['status'],url=redirect['url'],images=len(case['screenshots']),procedureSha256=summary['source']['procedureSha256'],deployment=summary['deployment'],limit='Real access expiry with revoked refresh; does not verify natural expiry of a 7-day refresh token, every role, or all UC002 flows')
    rows.append(row)
legacy=json.loads((root.parent/'QASE_COVERAGE_AUDIT_20261130/uc-semantic-review.json').read_text())
old=next(f for u in legacy['useCases'] if u['uc']=='UC002' for f in u['facets'] if f['facet']=='alternative')
old_executions=[]
for p in root.glob('*/summary.json'):
    for c in json.loads(p.read_text())['results']:
        if c['id']=='LOGOUT_004' and c['status']=='BLOCKED' and 'Chưa có fixture phiên hết hạn thật' in c.get('reason',''):
            old_executions.append(dict(execution=f'{p.parent.name}/LOGOUT_004/execution.json',status=c['status'],reason=c['reason']))
report=dict(sourceSrsSha256=source['sha256'],rows=rows,legacyReviewCorrection=dict(originalFile='../QASE_COVERAGE_AUDIT_20261130/uc-semantic-review.json',uc='UC002',facet='alternative',oldStatus=old['status'],oldEvidenceBinding=[e['source']['versionBindingStatus'] for e in old['evidence']],oldBlockedExecutions=old_executions,proposedInterpretation='Do not count dispatch-only scaffolding as implemented assertion coverage. Expiry branch had a genuine fixture blocker; newly implemented real-expiry procedure now has PC evidence only.',historicalFileModified=False))
(root/'UC002_EXPIRY_BRANCH_EVIDENCE.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
lines=['# UC002 — nhánh phiên đã hết hạn','','Đối chiếu riêng UC002-ALTERNATIVE-01, không đại diện toàn UC002.','','| Cấu hình | Raw gần nhất | Bằng chứng nhánh | Execution |','|---|---|---|---|']
for r in rows:lines.append(f"| {r['device']} | {r.get('rawStatus','NOT_EXECUTED')} | {r['status']} | "+(f"[execution]({r['execution']}) |" if r.get('execution') else '— |'))
lines+=['','PC đã có token server cấp tự hết hạn, server401, UI tự vềlogin, source snapshot khớp fingerprint và kích thước ảnh đúng. Refresh bị thu hồi để không gia hạn, chưa kiểm refresh tự hết hạn7ngày. Đọc [metadata](UC002_EXPIRY_BRANCH_EVIDENCE.json) và [Qase run52](https://app.qase.io/run/EAM/dashboard/52).','','## Đề xuất đính chính cách đọc báo cáo cũ','','Báo cáo semantic ngày30/11 gán alternative=covered nhưng bằng chứng chỉ DISPATCH_REFERENCE_ONLY; các execution cũ thực tế BLOCKED vì chưa có fixture expiry. Giữ nguyên file gốc và các kết quả cũ. Không dùng nhãn thiết kế covered đó để tuyên bố nhánh đã có assertion đầy đủ hoặc đã chạy đạt; chỉ lượt PC mới có bằng chứng phạm vi nêu trên.']
(root/'UC002_EXPIRY_BRANCH_EVIDENCE.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
print(json.dumps(dict(branchDeviceGroups=len(rows),scopedEvidenceVerified=sum(r['status']=='SCOPED_EXECUTION_EVIDENCE_VERIFIED' for r in rows),legacyBlockedExamples=len(old_executions))))
