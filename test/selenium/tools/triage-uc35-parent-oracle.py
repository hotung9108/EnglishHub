"""Preserve raw failures; classify only reviewed parent-enum callsites for #480."""
import json
from pathlib import Path

root=Path(__file__).resolve().parents[3]/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
reviewed={'CEG_JRN_001','CEG_JRN_002','BVA_GRD_001','DT_GRD_001','JOURNEY_004','ST_SUB_001'}
items=[]
for path in root.glob('*/summary.json'):
    summary=json.loads(path.read_text(encoding='utf-8'))
    for case in summary['results']:
        if case['id'] not in reviewed or case['status']!='FAILED':continue
        failed=[s for s in case['log'] if s.get('status')=='FAILED']
        matching=[s for s in failed if 'exactStudentResult' in s.get('stack','') and 'common/flows/deep-evidence.js:10:' in s.get('stack','').replace('\\','/') and "'SUBMITTED'" in s.get('error','') and "'GRADED'" in s.get('error','')]
        if not matching:continue
        items.append(dict(run=path.parent.name,caseId=case['id'],device=summary['device'],rawStatus='FAILED',triage='ORACLE_REVIEW_REQUIRED',acceptance='BLOCKED',issue=480,
                          sourceCallsite='common/flows/deep-evidence.js:10: exactStudentResult parent submission.status assertion',
                          actual='SUBMITTED',previousExpected='GRADED',procedureSha256=summary['source']['procedureSha256'],
                          execution=f"{path.parent.name}/{case['id']}/execution.json",
                          limits='Unexecuted downstream audio/history is not PASS. Other failures, even in the same case ID, are not reclassified by this rule.'))
(root/'PARENT_ORACLE_TRIAGE.json').write_text(json.dumps(dict(issue='https://github.com/hotung9108/EnglishHub/issues/480',rawResultsUnchanged=True,items=items),ensure_ascii=False,indent=2),encoding='utf-8')
lines=['# Phân loại riêng assertion enum cha #480','','Chỉ đối chiếu sáu procedure đã review, đúng stack `exactStudentResult` tại assertion cũ dòng10 và đúng actual SUBMITTED/expected GRADED. Không đổi file execution, Qase result hoặc lịch sử FAIL. Phân loại này không xác nhận lỗi sản phẩm và không chuyển ca thành PASS.','','| Lượt | Case | Cấu hình | Raw | Phân loại | Bằng chứng |','|---|---|---|---|---|---|']
for x in items:lines.append(f"| {x['run']} | {x['caseId']} | {x['device']} | FAILED | ORACLE_REVIEW_REQUIRED | [execution]({x['execution']}) |")
lines+=['','Các bước chưa chạy sau assertion dừng sớm vẫn chưa được xác minh. Procedure mới ghi enum parent riêng, xác minh ID/điểm/lời phê/COMPLETED và reload rồi tiếp tục audio/lịch sử; runner giữ BLOCKED cuối ca nếu còn oracle, hoặc FAILED nếu một assertion sau đó thực sự thất bại.']
(root/'PARENT_ORACLE_TRIAGE.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
print(json.dumps(dict(historicalExecutionsClassified=len(items),rawResultsChanged=0)))
