import json, pathlib, subprocess

out=pathlib.Path(__file__).resolve().parent
prepared={x['key']:x for x in json.loads((out/'prepared.json').read_text(encoding='utf-8'))}
verification={x['key']:x for x in json.loads((out/'verification.json').read_text(encoding='utf-8'))}
mapping={342:'BE-83',362:'BE-85',346:'BE-86',347:'BE-86',344:'FE-100',345:'FE-100',365:'BE-88',373:'BE-88',364:'FE-104',367:'FE-104'}
ledger=[]
def gh(*args):
    r=subprocess.run(['gh',*args],capture_output=True,text=True,encoding='utf-8')
    if r.returncode: raise RuntimeError(r.stderr)
    return r.stdout
for n,key in mapping.items():
    state=json.loads(gh('issue','view',str(n),'--repo','hotung9108/EnglishHub','--json','state,url'))
    if state['state']=='CLOSED':
        ledger.append({'issue':n,'result':'already_closed'});continue
    p=prepared[key];v=verification[key]
    text=('✅ [QA RETEST & VERIFICATION - PASSED]\n\n'
          'Ngày cập nhật: 22/11/2026 (UTC+7). Kết quả kiểm thử sử dụng đợt Staging ngày21/11/2026; đây không phải lần chạy mới ngày22/11.\n'
          'Môi trường: https://staging.hotung9108.me\n'
          'Bản Staging đối chiếu: `8252cd6f5f5e85c1847d21a3cc6c4e66200eb33c`.\n\n'
          f"PR sửa lỗi: https://github.com/hotung9108/EnglishHub/pull/{p['pr']}\n\n"
          '### Kết quả kiểm thử liên quan\n'+p['findings']+'\n\n'
          f"### Minh chứng và thẻ liên quan\n- [Bình luận nghiệm thu {key}]({v['url']}#comment-{v['commentId']})\n"
          f"- [Gói minh chứng tiếng Việt, kết quả API/UI và ảnh liên quan]({v['attachmentUrl']}) — truy cập bằng tài khoản có quyền Trello Project1.\n\n"
          'Kết luận: đóng issue theo kết quả QA đã PASS và yêu cầu của người phụ trách. Phạm vi nghiệm thu là lỗi nêu trên; không chứng nhận thay các quality gate/coverage chưa được đo.\n\n'
          '<!-- qa-close-passed-20261122-v1 -->')
    file=out/f'issue-{n}-closure.md';file.write_text(text,encoding='utf-8')
    comment=gh('issue','comment',str(n),'--repo','hotung9108/EnglishHub','--body-file',str(file)).strip()
    ledger.append({'issue':n,'task':key,'commentUrl':comment,'result':'commented'})
    (out/'issue-closure-ledger.json').write_text(json.dumps(ledger,ensure_ascii=False,indent=2),encoding='utf-8')
    gh('issue','close',str(n),'--repo','hotung9108/EnglishHub','--reason','completed')
    final=json.loads(gh('issue','view',str(n),'--repo','hotung9108/EnglishHub','--json','state,stateReason,url'))
    if final['state']!='CLOSED':raise RuntimeError(f'Not closed {n}')
    ledger[-1].update(result='closed_verified',**final)
    (out/'issue-closure-ledger.json').write_text(json.dumps(ledger,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps(ledger[-1],ensure_ascii=False),flush=True)
