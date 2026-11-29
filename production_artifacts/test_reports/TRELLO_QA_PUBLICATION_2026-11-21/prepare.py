import json, pathlib, re, zipfile, hashlib

root = pathlib.Path(__file__).resolve().parents[3]
out = pathlib.Path(__file__).resolve().parent
audit = root / 'production_artifacts/test_reports/PR_COMPLETION_AUDIT_2026-11-21'
reports = root / 'test/selenium/reports'
plan = json.loads((out/'plan.json').read_text(encoding='utf-8'))
def redact(value):
    if isinstance(value, dict):
        return {k: '[REDACTED]' if re.search(r'password|accessToken|refreshToken|authorization|cookie|secret|presigned', k, re.I) else redact(v) for k,v in value.items()}
    if isinstance(value, list): return [redact(v) for v in value]
    if isinstance(value, str):
        value = re.sub(r'Bearer\s+[A-Za-z0-9._~-]+', 'Bearer [REDACTED]', value)
        value = re.sub(r'eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+', '[REDACTED JWT]', value)
    return value
def read_json(p): return json.loads(p.read_text(encoding='utf-8-sig'))
for item in plan:
    if item['key']=='BE-83': item['summaries'][0][1]=['locked-teacher-create-update']
    if item['key']=='BE-85': item['summaries'][0][1]=['overall-endpoint']
    if item['key']=='BE-88': item['summaries'][0][1]=['own-progress-rbac']
    key=item['key']; folder=out/key;folder.mkdir(exist_ok=True)
    title='✅ [TESTER ACCEPTANCE] ĐÃ KIỂM THỬ LẠI & NGHIỆM THU ĐẠT' if item['pass'] else '❌ [QA RETEST REPORT - CHƯA ĐẠT TOÀN THẺ]'
    comment=(f"{title}\n\nTrạng thái: {'PASSED (phạm vi chức năng nêu dưới)' if item['pass'] else 'PARTIAL / CHƯA NGHIỆM THU'}\n"
      'Môi trường: Staging Live (https://staging.hotung9108.me); riêng OPS là đo Docker local đúng source Staging.\n'
      'Đợt kiểm thử và đối chiếu PR: 21/11/2026 (UTC+7).\n'
      'Bản đối chiếu Staging: 8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c.\n'
      f"PR đã đọc mô tả, diff cuối và đối chiếu runtime: https://github.com/hotung9108/EnglishHub/pull/{item['pr']}\n\n"
      f"### 1. Kết quả Expected vs Actual\n{item['findings']}\n\n"
      '### 2. Minh chứng kỹ thuật\nGói đính kèm QA-'+key+'-20261121.zip: báo cáo tiếng Việt, trích kết quả máy chạy đúng case, metadata/diff PR và ảnh tái hiện nếu có. Các số liệu là kết quả đợt kiểm nêu trên, không phải lần chạy mới khi đăng bình luận.\n'
      'Không suy trạng thái PR MERGED thành đã kiểm hết DoD; không xác nhận thay cho các quality gate/coverage hoặc đồng bộ Qase chưa có chứng cứ.\n\n'
      f"### 3. Kết luận & người phụ trách\n{item['tags']}\n"
      + ('Nghiệm thu ĐẠT phần chức năng đã kiểm; chuyển Done (Sprint 9) theo yêu cầu.\n' if item['pass'] else 'Giữ Testing; các phần PASS được ghi riêng ở trên, chưa đóng toàn thẻ.\n')
      +item['next']+'\n\n[qa-retest-20261121-pr-audit-v1]')
    item['comment']=comment
    (folder/'comment.md').write_text(comment,encoding='utf-8')
    files={}
    for d, ids in item['summaries']:
        source=reports/d/'summary.json'; data=read_json(source)
        if 'results' in data:
            rows=[r for r in data['results'] if (r.get('id') in ids if ids is not None else r.get('task') in (key,'PR326') or r.get('task') is None)]
            if not rows: raise RuntimeError(f'No selected evidence {key} {d}')
            data={k:v for k,v in data.items() if k not in ('results','counts','status','total','executed','complete')}
            data['results']=rows; data['selectionNote']='Chỉ trích case liên quan; xem comment.md để phân biệt PASS/FAIL, lỗi cũ và lệch yêu cầu.'
        files[f'evidence/{d}.json']=json.dumps(redact(data),ensure_ascii=False,indent=2).encode()
    for n in ['staging-inclusion.json',f"PR{item['pr']}.json"]+item['extra']:
        p=audit/'evidence'/n
        content=json.dumps(redact(read_json(p)),ensure_ascii=False,indent=2).encode() if p.suffix=='.json' else p.read_bytes()
        files['pr/'+n]=content
    for image in item['images']:
        p=reports/image
        if not p.is_file(): raise RuntimeError(str(p))
        files['screenshots/'+p.name]=p.read_bytes()
    # Include raw AI readback proving backend completion separately from the stale UI.
    if key=='FE-103':
        for case in ['GRD_008_ACCEPTED','GRD_008_REJECTED']:
            p=reports/'testing-regression-thorough-20261121'/case/'ai-suggestion.json'
            files[f'evidence/{case}-ai-suggestion.json']=json.dumps(redact(read_json(p)),ensure_ascii=False,indent=2).encode()
    files['BAO_CAO_TIENG_VIET.md']=(comment+'\n\nDanh sách bằng chứng:\n'+'\n'.join('- '+n for n in files)).encode()
    files['SHA256SUMS.txt']='\n'.join(hashlib.sha256(b).hexdigest()+'  '+n for n,b in files.items()).encode()
    pack=folder/f'QA-{key}-20261121.zip'
    with zipfile.ZipFile(pack,'w',zipfile.ZIP_DEFLATED) as z:
        for n,b in files.items():z.writestr(n,b)
    item['pack']=str(pack);item['packSha256']=hashlib.sha256(pack.read_bytes()).hexdigest();item['packBytes']=pack.stat().st_size
(out/'prepared.json').write_text(json.dumps(plan,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps([{'key':i['key'],'pass':i['pass'],'bytes':i['packBytes']} for i in plan],ensure_ascii=False))
