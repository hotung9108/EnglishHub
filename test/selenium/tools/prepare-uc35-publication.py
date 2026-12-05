"""Freeze completed run evidence for Qase; no remote writes."""
import argparse
import hashlib
import html
import json
import pathlib
import zipfile

root=pathlib.Path(__file__).resolve().parents[3]
parser=argparse.ArgumentParser();parser.add_argument('run',type=pathlib.Path);parser.add_argument('--only',nargs='*');parser.add_argument('--cloud-readback',type=pathlib.Path);parser.add_argument('--archives-only',action='store_true');args=parser.parse_args()
run=args.run.resolve();summary=json.loads((run/'summary.json').read_text(encoding='utf-8'))
assert summary.get('finishedAt'), 'Only publish a terminal run'
publication=run/'qase-publication';publication.mkdir(exist_ok=False)
mapping=json.loads((root/'test/selenium/integrations/qase/mapping.json').read_text(encoding='utf-8'))['cases']
for item in json.loads((root/'test/selenium/catalog/ui-audit-qase.json').read_text(encoding='utf-8'))['cases']:
    mapping[item['id']]=item['qaseId']
cloud=json.loads((run.parent/'qase-existing-35-readback.json').read_text(encoding='utf-8'))['entities']
extra_mapping=run.parent/'visual-additions-qase.json'
if extra_mapping.exists():mapping.update(json.loads(extra_mapping.read_text(encoding='utf-8'))['cases'])
extra_cloud=run.parent/'visual-additions-qase-readback.json'
if extra_cloud.exists():cloud.extend(json.loads(extra_cloud.read_text(encoding='utf-8'))['items'])
if args.cloud_readback:cloud.extend(json.loads(args.cloud_readback.read_text(encoding='utf-8'))['entities'])
by_id={c['id']:c for c in cloud}
files=[];results=[]
for result in summary['results']:
    if args.only and result['id'] not in args.only:continue
    case_id=mapping[result['id']];case=by_id[case_id]
    assert result['id'] in case['title'], 'Cloud case ID mismatch'
    paths=[]
    for p in sorted((run/result['id']).rglob('*')):
        if 'browser-profiles' in p.parts or 'browser-tmp' in p.parts:continue
        if p.is_file(): paths.append(p)
    name=f'UC35-{summary["device"]}-{result["requirement"]}-{result["id"]}.zip'
    target=publication/name
    with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED) as z:
        for p in paths:z.write(p,p.relative_to(run/result['id']))
        for name in ['procedure-files.json','procedure-source-manifest.json','runner-source-at-start.mjs']:
            if (run/name).exists():z.write(run/name,name)
        reviewed_paths=[result.get('sourceFile',''),'common/flows/deep-evidence.js','common/flows/grading.js','common/runner/core.js','common/ui/ui.js','common/flows/support/common/auth.js','common/flows/support/teacher/assignments.js']
        for name in dict.fromkeys(filter(None,reviewed_paths)):
            p=run/'procedure-source'/name
            if p.is_file():z.write(p,'procedure-source/'+name)
        page='<!doctype html><meta charset="utf-8"><title>'+html.escape(result['id'])+'</title><h1>'+html.escape(result['title'])+'</h1><pre>'+html.escape(result['expected'])+'</pre>'+''.join('<p>'+html.escape(pathlib.Path(s).name)+'</p><img style="max-width:100%" src="'+html.escape(pathlib.Path(s).name)+'">' for s in result['screenshots'])
        z.writestr('index.html',page)
    attachments=[]
    for p,kind in [(target,'case-archive')]+([] if args.archives_only else [(run/s,'screenshot') for s in result['screenshots']]):
        key=p.relative_to(run).as_posix();attachments.append(key)
        files.append(dict(key=key,caseId=case_id,filename=f'UC35-{summary["device"]}-{result["id"]}-{p.name}' if kind=='screenshot' else p.name,file_path=str(p),kind=kind,bytes=p.stat().st_size,sha256=hashlib.sha256(p.read_bytes()).hexdigest()))
    procedure_bug=summary['runId']=='2026-12-03T09-25-58-021Z' and result['status']=='FAILED' and result['id'] in ['GRD_008_ACCEPTED','RES_005']
    status='blocked' if procedure_bug else {'PASSED':'passed','FAILED':'failed','BLOCKED':'blocked','SKIPPED':'skipped'}[result['status']]
    note='Lỗi procedure đã xác định: định dạng 3/10 so với 3.0/10.0; chưa chạy đến hết nhánh duyệt AI.' if procedure_bug and result['id']=='GRD_008_ACCEPTED' else 'Lỗi procedure đã xác định: đòi câu toast cũ trong khi UI hiển thị lịch sử nhận xét đã lưu. Cần chạy lại để xác minh persistence/reload.' if procedure_bug and result['id']=='RES_005' else 'Các assertion đã triển khai hoàn tất trong phạm vi case; chưa nghiệm thu toàn bộ UC.' if result['status']=='PASSED' else 'Chưa đủ bằng chứng để phân loại lỗi sản phẩm từ timeout/assertion riêng; đọc actual, viewport và checkpoint.'
    capture_note='Có ảnh checkpoint/settled/fullpage; settled chỉ chứng minh trạng thái quan sát ổn định, không thay assertion nghiệp vụ.' if any('settled-' in s for s in result['screenshots']) else 'Lượt này chưa có ảnh settled/fullpage riêng; có ảnh loading trung gian. Không dùng ảnh loading để xác nhận dữ liệu đã nạp.'
    comment=f'''Bằng chứng giao diện thực tế — {result['requirement']} / {result['id']} / {summary['device']}.
Thực thi: {result['startedAt']} → {result['finishedAt']}.
Chrome: {summary.get('browser',{})}; viewport CSS: {summary['profile']}.
Triển khai: {summary['deployment']}. SHA triển khai NOT_VERIFIED.
Procedure SHA256: {summary['source']['procedureSha256']}; commit local: {summary['source']['commit']}, dirty.
Raw procedure: {result['status']}. Phân loại mới cho run này: {status}.
{note}
Actual: {result.get('reason','Các assertion được triển khai đã hoàn tất.')}
Ảnh: {len(result['screenshots'])}; ZIP có execution JSON, checkpoints, dữ liệu đã che bí mật và viewer HTML.
{capture_note}
Phạm vi mọi luồng của UC: NOT_VERIFIED. Lượt này gồm {len(summary['results'])} case, không phải kiểm thử đầy đủ 35 UC hoặc ba thiết bị.
Không sửa kết quả lịch sử; không sửa sản phẩm.'''
    results.append(dict(case_id=case_id,title=case['title'],status=status,comment=comment,time_ms=result['durationMs'],attachmentKeys=attachments))
(publication/'files.json').write_text(json.dumps(files,ensure_ascii=False,indent=2),encoding='utf-8')
(publication/'results-source.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(dict(cases=len(results),files=len(files),bytes=sum(f['bytes'] for f in files),classified={s:sum(r['status']==s for r in results) for s in ['passed','failed','blocked']})))
