"""Attach verified, narrowly scoped evidence without claiming complete UC coverage."""
import json
from pathlib import Path

root=Path(__file__).resolve().parents[3]
folder=root/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
publications=json.loads((folder/'visual-additions-publication-runs.json').read_text(encoding='utf-8'))
evidence=[]
for publication in publications:
    directory=folder/publication['folder']
    verification=json.loads((directory/'verification.json').read_text(encoding='utf-8'))
    assert verification['uniqueCases']==8 and verification['attachments']==106
    assert len(verification['results'])==106 and all(result['verified'] is True for result in verification['results'])
    # Preserve the complete verifier outcome alongside the links; don't infer a
    # release verdict from a cloud run status.
    evidence.append(dict(device=publication['device'],qaseRunId=publication['runId'],
        qaseUrl=f"https://app.qase.io/run/EAM/dashboard/{publication['runId']}",
        verification=(directory/'verification.json').relative_to(root).as_posix(),
        readback=(directory/'readback.json').relative_to(root).as_posix(),
        verificationOutcome=verification))

path=folder/'semantic-gap-worklist.json'
items=json.loads(path.read_text(encoding='utf-8'))
scopes={
 'UC008-PERMISSION':dict(caseIds=list(range(8049,8055)),
    verifiedScope='Teacher/Student × create/edit/close: exact browser identity, protected UI denial, same-endpoint Admin positive control, role API403 and unchanged owned class after readback.',
    remaining='Reopen permission and any additional endpoints are not verified by these six cases.'),
 'UC019-ALTERNATIVE':dict(caseIds=[8055,8056],
    verifiedScope='Listening4 questions: answer1/leave3 and answer3/leave1; exact warning count; cancel retains every entered answer and leaves one IN_PROGRESS attempt without submittedAt.',
    remaining='All-blank submission policy remains pending user decision Q7. Other alternatives need separate evidence.')
}
for item in items:
    if item['id'] not in scopes:continue
    item.update(currentEvidenceStatus='SCOPED_EVIDENCE_VERIFIED_ALL_3_PROFILES',
                scopedReview=scopes[item['id']],evidence=evidence,
                wholeFacetAcceptance='NOT_VERIFIED',deploymentCommit='NOT_VERIFIED')
path.write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

casepath=root/'test/manual/qase/uc35-visual-additions-20261203.json'
cases=json.loads(casepath.read_text(encoding='utf-8'))
for case in cases['cases']:
    case['executed']=True
    case['procedurePassedProfiles']=['pc','tablet','mobile']
    case['executionEvidence']=[{k:v for k,v in e.items() if k!='verificationOutcome'} for e in evidence]
    case['accepted']='PROCEDURE_SCOPE_PASSED; WHOLE_UC_AND_RELEASE_NOT_VERIFIED'
casepath.write_text(json.dumps(cases,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

lines=['# Khoảng trống cần đối chiếu trước khi kết luận mọi luồng','',
 'Giữ đánh giá lịch sử30/11; bằng chứng mới chỉ xác minh phạm vi nêu rõ. SCOPED_EVIDENCE không đồng nghĩa toàn bộ UC hoặc release đạt. SHA triển khai chưa xác minh.','',
 '| Mục | Đánh giá thiết kế cũ | Khoảng trống lịch sử | Bằng chứng hiện tại |',
 '|---|---|---|---|']
for item in items:
    status=item['currentEvidenceStatus']
    if item.get('scopedReview'):
        scope=item['scopedReview']
        status+='; Qase '+', '.join(map(str,scope['caseIds']))+'; '+scope['remaining']
    lines.append('| '+item['id']+' | '+item['historicalDesignAssessment']+' | '+item['reason'].replace('|','/')+' | '+status.replace('|','/')+' |')
lines+=['','Chi tiết assertion, phạm vi còn thiếu và liên kết readback/hash trong [semantic-gap-worklist.json](semantic-gap-worklist.json).']
(folder/'SEMANTIC_GAPS.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
print(json.dumps(dict(annotated=list(scopes),qaseRuns=[p['runId'] for p in publications])))
