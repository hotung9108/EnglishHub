"""Seed the review backlog from the historical semantic audit; never mark it covered."""
import json
import pathlib

root=pathlib.Path(__file__).resolve().parents[3]
folder=root/'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
source=root/'production_artifacts/test_reports/QASE_COVERAGE_AUDIT_20261130/uc-semantic-review.json'
target=folder/'semantic-gap-worklist.json'
if target.exists():
    old=json.loads(target.read_text(encoding='utf-8'))
    if any(i.get('currentEvidenceStatus')!='NOT_VERIFIED' or i.get('evidence') for i in old):
        raise RuntimeError('Review annotations exist; do not overwrite them')
items=[]
for uc in json.loads(source.read_text(encoding='utf-8'))['useCases']:
    for facet in uc['facets']:
        if facet['status'] not in ['partial','gap']:continue
        items.append(dict(id=uc['uc']+'-'+facet['facet'].upper(),uc=uc['uc'],facet=facet['facet'],historicalDesignAssessment=facet['status'],reason=facet['reason'],candidateCaseIds=[e['caseId'] for e in facet.get('evidence',[])],currentEvidenceStatus='NOT_VERIFIED',source=source.relative_to(root).as_posix()))
target.write_text(json.dumps(items,ensure_ascii=False,indent=2),encoding='utf-8')
lines=['# Khoảng trống cần đối chiếu trước khi kết luận mọi luồng','',
       'Nguồn: kiểm toán ngữ nghĩa30/11, cần review lại theo SRS cuối và các chốt PM03/12 ở `github-481-readback.json`. Case ứng viên hay ảnh cùngUC không tự xác minh một nhánh. Mỗi mục phải gắn assertion, ảnh theo bước, vai trò và ba cấu hình; thiếu điều kiện phải nêu BLOCKED cụ thể.','',
       '| Mục | Đánh giá thiết kế cũ | Khoảng trống cần kiểm | Case ứng viên | Bằng chứng hiện tại |',
       '|---|---|---|---|---|']
for i in items:
    lines.append('| '+i['id']+' | '+i['historicalDesignAssessment']+' | '+i['reason'].replace('|','/')+' | '+', '.join(i['candidateCaseIds'])+' | NOT_VERIFIED |')
(folder/'SEMANTIC_GAPS.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
print(json.dumps(dict(semanticGapsToReview=len(items))))
