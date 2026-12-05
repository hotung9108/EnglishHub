"""Create an evidence gallery across device runs; never infer all-flow acceptance."""
import csv
import html
import json
import pathlib
import re
import os
from datetime import datetime, timezone
from urllib.parse import urlsplit

def format_build_label(deployment):
    asset = (deployment or {}).get('asset') or 'unknown'
    if 'index-QPrIUpo4' in asset:
        return 'PR#490 (2d9ce2d) · index-QPrIUpo4.js'
    if 'index-0EoMi4FA' in asset:
        return 'Pre-PR#490 · index-0EoMi4FA.js'
    return asset

root = pathlib.Path(__file__).resolve().parents[3]
folder = root / 'production_artifacts/test_reports/UC35_VISUAL_REVIEW_20261203'
generated_at=datetime.now(timezone.utc).isoformat()
def atomic_write(path,text,encoding='utf-8'):
    temporary=path.with_name(path.name+f'.next-{os.getpid()}')
    temporary.write_text(text,encoding=encoding)
    temporary.replace(path)
mapping = json.loads((root/'test/selenium/integrations/qase/mapping.json').read_text(encoding='utf-8'))['cases']
for item in json.loads((root/'test/selenium/catalog/ui-audit-qase.json').read_text(encoding='utf-8'))['cases']:
    mapping[item['id']]=item['qaseId']
extra=folder/'visual-additions-qase.json'
if extra.exists():mapping.update(json.loads(extra.read_text(encoding='utf-8'))['cases'])
runs, cases = [], []
for path in sorted(folder.glob('*/summary.json')):
    run = json.loads(path.read_text(encoding='utf-8'))
    interrupted=path.parent/'interruption.json'
    interruption=json.loads(interrupted.read_text(encoding='utf-8')) if interrupted.exists() else None
    runs.append(dict(directory=path.parent.name,device=run['device'],finished=bool(run.get('finishedAt') or interruption),results=len(run['results']),status=interruption['status'] if interruption else run.get('status','RUNNING'),interruption=interruption))
    for result in run['results']:
        shots = []
        for image in result.get('screenshots',[]):
            file = path.parent/image
            if not file.exists():
                raise ValueError(f'Missing image {file}')
            shots.append(dict(path=file.relative_to(folder).as_posix(),kind='fullpage' if 'fullpage-' in image else 'settled' if 'settled-' in image else 'checkpoint',bytes=file.stat().st_size))
        deployment=run.get('deployment') or {}
        build_label=format_build_label(deployment)
        cases.append(dict(run=path.parent.name,device=run['device'],profile=run['profile'],deployment=deployment,buildLabel=build_label,uc=result['requirement'].split('/')[0],rawRequirement=result['requirement'],id=result['id'],title=result['title'],procedureStatus=result['status'],actual=result.get('reason','Các assertion của procedure hoàn tất; cần đối soát mọi luồng và quyết định mới.'),expected=result['expected'],qaseId=mapping.get(result['id']),images=shots,execution=(path.parent/result['id']/'execution.json').relative_to(folder).as_posix(),checkpoints=[dict(path=p.relative_to(folder).as_posix(),**json.loads(p.read_text(encoding='utf-8'))) for p in sorted((path.parent/result['id']).glob('checkpoint-*.json'))]))
matrix=[]
for i in range(1,36):
    uc=f'UC{i:03}'
    for device in ['pc','tablet','mobile']:
        entries=[c for c in cases if c['uc']==uc and c['device']==device]
        matrix.append(dict(uc=uc,device=device,caseExecutions=len(entries),images=sum(len(c['images']) for c in entries),allFlows='NOT_VERIFIED',review='EVIDENCE_AVAILABLE' if entries else 'NOT_EXECUTED'))
for c in cases:
    c['viewportMismatches']=[dict(path=p['path'],actual=p.get('viewport'),requested=c['profile']) for p in c['checkpoints'] if p.get('viewport',{}).get('width')!=c['profile']['width'] or p.get('viewport',{}).get('height')!=c['profile']['height']]
    if c['viewportMismatches']:
        c['geometryStatus']='VIEWPORT_MISMATCH_REQUIRES_RETEST'
    else:
        c['geometryStatus']='MATCHED' if c['checkpoints'] else 'NOT_VERIFIED'
    c['pageRoles']=sorted({(urlsplit(p.get('url','')).path.split('/')[1] if len(urlsplit(p.get('url','')).path.split('/'))>1 else 'public') for p in c['checkpoints']}&{'admin','teacher','student'}) or ['public']
    by_number={pathlib.Path(p['path']).stem.split('-')[-1]:p for p in c['checkpoints']}
    old_sequence=len(c['images'])==len(c['checkpoints'])+1 and not any(s['kind'] in ['settled','fullpage'] for s in c['images'])
    for i,shot in enumerate(c['images']):
        number=None; name=pathlib.Path(shot['path']).name
        explicit=re.search(r'(?:settled-|fullpage-)(\d+)\.png$',name)
        if explicit:number=explicit.group(1)
        elif i+1<len(c['images']):
            following=re.search(r'-settled-(\d+)\.png$',pathlib.Path(c['images'][i+1]['path']).name)
            if following and re.search(r'-(step|failure)\.png$',name):number=following.group(1)
        if not number and old_sequence and re.search(r'-(step|failure)\.png$',name):number=name.split('-')[0]
        if number in by_number:
            shot['checkpointNumber']=number;shot['description']=by_number[number].get('description','')
latest={}
for c in cases:latest[(c['uc'],c['id'],c['device'])]=c
for c in cases:c['isLatestExecution']=latest[(c['uc'],c['id'],c['device'])] is c
atomic_write(folder/'evidence-index.json',json.dumps(dict(generatedAt=generated_at,note='Procedure PASS does not establish complete UC acceptance. Mobile/tablet entries are emulation unless stated otherwise.',runs=runs,cases=cases,matrix=matrix),ensure_ascii=False,indent=2))
with (folder/'uc-device-matrix.csv').open('w',newline='',encoding='utf-8-sig') as f:
    w=csv.DictWriter(f,fieldnames=list(matrix[0]));w.writeheader();w.writerows(matrix)
e=html.escape
body=''
for c in cases:
    qase=f'<a href="https://app.qase.io/case/EAM-{c["qaseId"]}">Qase EAM-{c["qaseId"]}</a>' if c['qaseId'] else 'Qase: chưa đối soát ID'
    body+=f'<section data-uc="{c["uc"]}" data-device="{c["device"]}" data-roles="{" ".join(c["pageRoles"])}" data-status="{c["procedureStatus"]}" data-current="{1 if c["isLatestExecution"] else 0}"><h2>{c["uc"]} · {e(c["id"])} · {c["device"]}</h2><p>{e(c["title"])}</p><p>Lượt: {e(c["run"])}. Build: <b>{e(c["buildLabel"])}</b>. Procedure: <b>{c["procedureStatus"]}</b>. Toàn bộ luồng: NOT_VERIFIED. Viewport: <b>{c["geometryStatus"]}</b>.</p><p>{e(c["actual"])}</p><p>{qase} · <a href="{c["execution"]}">Log / expected / actual</a></p><details><summary>Expected của catalog đang kiểm</summary><pre>{e(c["expected"])}</pre></details><details><summary>Các checkpoint và URL thực tế</summary>'
    for cp in c['checkpoints']:
        body+=f'<p><a href="{e(cp["path"])}">{e(cp.get("description",""))}</a><br>{e(cp.get("url",""))} · {e(str(cp.get("viewport",{})))}</p>'
    body+='</details><div class="images">'
    for shot in c['images']:
        body+=f'<figure><a href="{shot["path"]}" target="_blank"><img loading="lazy" src="{shot["path"]}" alt="{c["uc"]} {e(c["id"])} {shot["kind"]}"></a><figcaption>{e(shot.get("description","Xem execution.json để đối chiếu bước"))}<br>{e(pathlib.Path(shot["path"]).name)} · {shot["kind"]}</figcaption></figure>'
    body+='</div></section>'
table=''.join(f'<tr><td>{r["uc"]}</td><td>{r["device"]}</td><td>{r["caseExecutions"]}</td><td>{r["images"]}</td><td>{r["review"]}</td><td>{r["allFlows"]}</td></tr>' for r in matrix)
page=f'''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EnglishHub — 35 UC / bằng chứng giao diện</title><style>body{{font:16px system-ui;background:#f1f4f8;color:#18293b;margin:24px}}h1{{font-size:28px}}section,details{{background:white;border-radius:8px;padding:16px;margin:16px 0}}pre{{white-space:pre-wrap}}select{{font:inherit;padding:8px}}.images{{display:flex;flex-wrap:wrap;gap:16px}}figure{{width:min(420px,100%);margin:0}}img{{width:100%;border:1px solid #bac5d0}}figcaption{{overflow-wrap:anywhere;font-size:13px}}table{{border-collapse:collapse;background:white}}td,th{{border:1px solid #c6cdd4;padding:6px}}a{{color:#1456a0}}</style><h1>EnglishHub — rà soát 35 UC bằng ảnh thực tế</h1><p>Bản dựng triển khai chưa xác minh SHA. PC là Chrome desktop; mobile/tablet là viewport + touch giả lập khi có dữ liệu. Các ảnh loading là bằng chứng trạng thái trung gian; settled là trạng thái quan sát ổn định, chưa đồng nghĩa đúng nghiệp vụ.</p><p>Phủ ảnh, PASS procedure và đủ mọi luồng là ba kết luận khác nhau. Chưa tuyên bố hoàn thành toàn bộ phạm vi.</p><label>UC <select id="uc"><option value="">Tất cả</option>{''.join(f'<option>UC{i:03}</option>' for i in range(1,36))}</select></label> <label>Thiết bị <select id="device"><option value="">Tất cả</option><option>pc</option><option>tablet</option><option>mobile</option></select></label><details><summary>Ma trận 35 UC × 3 cấu hình</summary><table><tr><th>UC</th><th>Thiết bị</th><th>Lượt case</th><th>Ảnh</th><th>Bằng chứng</th><th>Mọi luồng</th></tr>{table}</table></details>{body}<script>function filter(){{document.querySelectorAll('section').forEach(s=>s.hidden=(uc.value&&s.dataset.uc!==uc.value)||(device.value&&s.dataset.device!==device.value));}}const uc=document.querySelector('#uc'),device=document.querySelector('#device');uc.onchange=device.onchange=filter;</script></html>'''
page=page.replace('<label>UC ', '<p><a href="compare.html">So sánh ba cấu hình theo cùng mô tả bước</a></p><label>UC ',1)
page=page.replace('<label>UC ', '<p><a href="PARENT_ORACLE_TRIAGE.md">Phân loại oracle parent #480 (giữ raw FAIL)</a> · <a href="named-state-integrity.json">Kiểm integrity state JSON</a> · <a href="DEEP_RETEST_20261204.md">Kiểm sâu và quyết định Q8</a></p><label>UC ',1)
page=page.replace('<label>UC ',f'<p>Cập nhật UTC: {generated_at}</p><label>UC ',1)
controls='''<p><label>Vai trò trang <select id="role"><option value="">Tất cả</option><option>admin</option><option>teacher</option><option>student</option><option>public</option></select></label> <label>Procedure <select id="status"><option value="">Tất cả</option><option>PASSED</option><option>FAILED</option><option>BLOCKED</option></select></label> <input id="query" aria-label="Tìm case hoặc mô tả" placeholder="Tìm case / mô tả"> <label><input type="checkbox" id="historyToggle">Hiện cả lịch sử</label></p><p>Mặc định hiện lượt mới nhất của từng case và cấu hình, kể cả FAIL/BLOCKED. Vai trò trang lấy từ URL, không thay bằng chứng xác thực. Bật lịch sử để xem các lượt trước.</p>'''
page=page.replace('<details><summary>Ma trận 35 UC',controls+'<details><summary>Ma trận 35 UC',1)
start=page.index('<script>function filter()');end=page.index('</script>',start)+len('</script>')
page=page[:start]+'''<script>const uc=document.querySelector('#uc'),device=document.querySelector('#device'),role=document.querySelector('#role'),status=document.querySelector('#status'),query=document.querySelector('#query'),historyToggle=document.querySelector('#historyToggle');function filter(){const q=query.value.toLocaleLowerCase('vi');document.querySelectorAll('section').forEach(s=>s.hidden=(!historyToggle.checked&&s.dataset.current!=='1')||(uc.value&&s.dataset.uc!==uc.value)||(device.value&&s.dataset.device!==device.value)||(role.value&&!s.dataset.roles.split(' ').includes(role.value))||(status.value&&s.dataset.status!==status.value)||(q&&!s.textContent.toLocaleLowerCase('vi').includes(q)));}for(const el of [uc,device,role,status,query,historyToggle])el.addEventListener('input',filter);for(const el of [uc,device,role,status,historyToggle])el.addEventListener('change',filter);filter();</script>'''+page[end:]
atomic_write(folder/'index.html',page)
comparison=''
for n in range(1,36):
    uc=f'UC{n:03}'
    ids=sorted({c['id'] for c in cases if c['uc']==uc})
    for case_id in ids:
        latest={}
        for c in cases:
            if c['uc']==uc and c['id']==case_id:
                # Prefer a run with matching geometry over a later invalid trial.
                if c['device'] not in latest or c['geometryStatus']=='MATCHED': latest[c['device']]=c
        # Match meaning, not ordinal: mobile can insert tab/menu steps that
        # have no counterpart on desktop. Never place unrelated steps together.
        checkpoints=list(dict.fromkeys(p.get('description','') for c in latest.values() for p in c['checkpoints']))
        has_issue = any(latest.get(d, {}).get('procedureStatus') in ('FAILED', 'BLOCKED') for d in ['pc', 'tablet', 'mobile'])
        missing_dev = any(d not in latest for d in ['pc', 'tablet', 'mobile'])
        comparison+=f'<section data-uc="{uc}" data-case="{e(case_id)}" data-has-issue="{1 if has_issue else 0}" data-missing="{1 if missing_dev else 0}"><h2>{uc} · {e(case_id)}</h2>'
        for key in checkpoints:
            comparison+='<div class="row">'
            for device in ['pc','tablet','mobile']:
                c=latest.get(device);comparison+=f'<article><h3>{device}</h3>'
                if not c:
                    comparison+='<p>Chưa chạy.</p></article>';continue
                point=next((p for p in c['checkpoints'] if p.get('description','')==key),None)
                if not point:
                    comparison+='<p>Không có checkpoint cùng mô tả trong lượt này; có thể không áp dụng hoặc chưa thực hiện. Xem log.</p></article>';continue
                number=pathlib.Path(point['path']).stem.split('-')[-1]
                settled=next((s for s in c['images'] if f'-settled-{number}.png' in s['path']),None) or next((s for s in c['images'] if s.get('checkpointNumber')==number and s.get('kind')!='fullpage'),None)
                fullpage=next((s for s in c['images'] if f'-fullpage-{number}.png' in s['path']),None) or next((s for s in c['images'] if s.get('checkpointNumber')==number and s.get('kind')=='fullpage'),None)
                comparison+=f'<p>{e(point.get("description",""))}</p><p><small>Build: {e(c["buildLabel"])} · <b>{c["procedureStatus"]}</b> · <a href="{c["execution"]}" target="_blank">execution.json</a></small><br><small>Viewport: {e(str(point.get("viewport",{})))} · {c["geometryStatus"]}</small></p>'
                if settled and fullpage:
                    comparison+=f'<div class="shot-settled"><a href="{settled["path"]}" target="_blank"><img loading="lazy" src="{settled["path"]}"></a></div><div class="shot-fullpage"><a href="{fullpage["path"]}" target="_blank"><img loading="lazy" src="{fullpage["path"]}"></a></div>'
                elif settled or fullpage:
                    img = settled or fullpage
                    comparison+=f'<div><a href="{img["path"]}" target="_blank"><img loading="lazy" src="{img["path"]}"></a></div>'
                else:comparison+='<p>Chưa đối soát được ảnh cho checkpoint.</p>'
                comparison+='</article>'
            comparison+='</div>'
        comparison+='</section>'
compare_controls='''<p><label>UC <select id="uc"><option value="">Tất cả</option>'''+''.join(f'<option{" selected" if i==1 else ""}>UC{i:03}</option>' for i in range(1,36))+'''</select></label> <label>Lọc trạng thái <select id="cmpStatus"><option value="">Tất cả</option><option value="issue">Có FAIL/BLOCKED</option><option value="missing">Thiếu thiết bị</option></select></label> <label>Loại ảnh <select id="imgKind"><option value="settled">Viewport (settled)</option><option value="fullpage">Toàn trang (fullpage)</option></select></label> <input id="caseQuery" aria-label="Tìm case" placeholder="Tìm Case ID / tiêu đề"></p>'''
compare_script='''<script>const uc=document.querySelector('#uc'),cmpStatus=document.querySelector('#cmpStatus'),imgKind=document.querySelector('#imgKind'),caseQuery=document.querySelector('#caseQuery');function applyCompare(){const q=caseQuery.value.toLowerCase();document.body.classList.toggle('mode-fullpage',imgKind.value==='fullpage');document.querySelectorAll('section').forEach(s=>{const okUc=!uc.value||s.dataset.uc===uc.value;const okSt=!cmpStatus.value||(cmpStatus.value==='issue'&&s.dataset.hasIssue==='1')||(cmpStatus.value==='missing'&&s.dataset.missing==='1');const okQ=!q||s.querySelector('h2').textContent.toLowerCase().includes(q);s.hidden=!(okUc&&okSt&&okQ);});}for(const el of [uc,cmpStatus,imgKind,caseQuery]){el.addEventListener('change',applyCompare);el.addEventListener('input',applyCompare);}applyCompare();</script>'''
atomic_write(folder/'compare.html','<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>So sánh 3 cấu hình / 35 UC</title><style>body{font:16px system-ui;margin:20px;background:#eef2f6}.row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:24px}article{background:white;padding:12px;border-radius:6px}img{width:100%;border:1px solid #cbd5e1}select,input{padding:8px;font:inherit}.shot-fullpage{display:none}body.mode-fullpage .shot-settled{display:none}body.mode-fullpage .shot-fullpage{display:block}</style><h1>So sánh từng checkpoint trên ba cấu hình</h1><p>Ảnh các lượt có fixture/build khác nhau. Thiếu ảnh hoặc sai viewport được ghi rõ; không ghép ảnh để giả lập việc đã chạy. <a href="index.html">Thư viện đầy đủ</a></p>'+compare_controls+comparison+compare_script+'</html>')
print(json.dumps(dict(runs=len(runs),caseExecutions=len(cases),images=sum(len(c['images']) for c in cases),ucWithImages=len({c['uc'] for c in cases if c['images']}))))
